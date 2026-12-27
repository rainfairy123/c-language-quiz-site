"use strict";

const fs = require("node:fs");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const { spawn } = require("node:child_process");

const edgePath = process.env.EDGE_PATH || "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const projectRoot = path.resolve(__dirname, "..");
const httpPort = 8600 + Math.floor(Math.random() * 300);
const debugPort = 9300 + Math.floor(Math.random() * 300);
const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "clang-quiz-pwa-"));
const pageUrl = `http://127.0.0.1:${httpPort}/index.html`;
const hardLimitMs = 120000;

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png"
};

const requiredCachedPaths = [
  "/index.html",
  "/styles.css",
  "/questions.js",
  "/exams.js",
  "/app.js",
  "/manifest.webmanifest",
  "/icons/icon-180.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
  "/icons/favicon-32.png"
];

function sleep(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function log(message) {
  process.stdout.write(`[pwa-check] ${message}\n`);
}

function startServer() {
  const server = http.createServer((request, response) => {
    const pathname = decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname);
    const filePath = path.join(projectRoot, pathname === "/" ? "index.html" : pathname);
    if (!filePath.startsWith(projectRoot)) {
      response.writeHead(403);
      response.end();
      return;
    }
    fs.readFile(filePath, (error, data) => {
      if (error) {
        response.writeHead(404);
        response.end("not found");
        return;
      }
      response.writeHead(200, { "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream" });
      response.end(data);
    });
  });
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(httpPort, "127.0.0.1", () => resolve(server));
  });
}

async function waitForTarget() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
      const targets = await response.json();
      const page = targets.find((target) => target.type === "page" && target.url.startsWith("http://127.0.0.1"));
      if (page) return page;
    } catch (error) {
      // 浏览器尚未就绪。
    }
    await sleep(150);
  }
  throw new Error("无法连接到无头浏览器调试端口。");
}

function createClient(url) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(url);
    const pending = new Map();
    let nextId = 1;
    let closed = false;

    function failAll(reason) {
      closed = true;
      for (const handlers of pending.values()) handlers.reject(new Error(reason));
      pending.clear();
    }

    socket.addEventListener("open", () => {
      resolve({
        send(method, params = {}, timeoutMs = 15000) {
          if (closed) return Promise.reject(new Error("浏览器调试连接已关闭。"));
          return new Promise((resolveCommand, rejectCommand) => {
            const id = nextId++;
            const timer = setTimeout(() => {
              pending.delete(id);
              rejectCommand(new Error(`CDP 命令超时：${method}`));
            }, timeoutMs);
            pending.set(id, {
              resolve(value) {
                clearTimeout(timer);
                resolveCommand(value);
              },
              reject(error) {
                clearTimeout(timer);
                rejectCommand(error);
              }
            });
            socket.send(JSON.stringify({ id, method, params }));
          });
        },
        close() {
          closed = true;
          socket.close();
        }
      });
    });

    socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (!message.id || !pending.has(message.id)) return;
      const handlers = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) handlers.reject(new Error(message.error.message));
      else handlers.resolve(message.result);
    });

    socket.addEventListener("close", () => failAll("浏览器调试连接已关闭。"));
    socket.addEventListener("error", () => {
      failAll("浏览器调试连接失败。");
      reject(new Error("浏览器调试连接失败。"));
    });
  });
}

async function run() {
  let server = await startServer();
  log(`静态服务器已启动：${pageUrl}`);

  const browser = spawn(edgePath, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${profileDir}`,
    pageUrl
  ], { stdio: "ignore" });

  let client = null;

  try {
    const target = await waitForTarget();
    client = await createClient(target.webSocketDebuggerUrl);
    await client.send("Runtime.enable");
    await client.send("Page.enable");
    await client.send("Network.enable");
    log("已连接到无头浏览器。");

    async function evaluate(expression) {
      const result = await client.send("Runtime.evaluate", {
        expression,
        awaitPromise: true,
        returnByValue: true
      });
      if (result.exceptionDetails) {
        const detail = result.exceptionDetails.exception && result.exceptionDetails.exception.description;
        throw new Error(detail || result.exceptionDetails.text || "页面脚本执行失败。");
      }
      return result.result.value;
    }

    let ready = false;
    for (let attempt = 0; attempt < 80; attempt += 1) {
      try {
        ready = await evaluate("document.readyState === 'complete' && Boolean(window.C_LANGUAGE_QUIZ_BANK)");
      } catch (error) {
        ready = false;
      }
      if (ready) break;
      await sleep(100);
    }
    if (!ready) throw new Error("页面未能在预期时间内加载完成。");

    const registration = await evaluate(`Promise.race([
      navigator.serviceWorker.ready.then((reg) => ({
        scope: reg.scope,
        active: Boolean(reg.active),
        state: reg.active ? reg.active.state : null
      })),
      new Promise((resolve) => setTimeout(() => resolve({ timeout: true }), 8000))
    ])`);
    if (registration.timeout || !registration.active) {
      throw new Error(`service worker 未激活：${JSON.stringify(registration)}`);
    }
    log(`service worker 已激活（${registration.state}）：${registration.scope}`);

    let controlled = false;
    for (let attempt = 0; attempt < 60; attempt += 1) {
      controlled = await evaluate("Boolean(navigator.serviceWorker.controller)");
      if (controlled) break;
      await sleep(150);
    }
    if (!controlled) throw new Error("页面没有被 service worker 接管。");
    log("页面已被 service worker 接管。");

    const cacheInfo = await evaluate(`caches.keys().then(async (keys) => {
      const out = {};
      for (const key of keys) {
        const cache = await caches.open(key);
        const requests = await cache.keys();
        out[key] = requests.map((request) => new URL(request.url).pathname);
      }
      return out;
    })`);
    const cacheNames = Object.keys(cacheInfo);
    if (!cacheNames.length) throw new Error("没有找到任何缓存空间。");
    const cachedPaths = new Set(Object.values(cacheInfo).flat());
    const missing = requiredCachedPaths.filter((item) => !cachedPaths.has(item));
    if (missing.length) throw new Error(`预缓存缺少文件：${missing.join(", ")}`);
    log(`预缓存完整：${cachedPaths.size} 个资源（${cacheNames.join(", ")}）。`);

    // 关掉本地服务器并模拟断网，验证从主屏幕再次打开时仍能进入。
    await new Promise((resolve) => {
      server.close(resolve);
      if (typeof server.closeAllConnections === "function") server.closeAllConnections();
    });
    server = null;
    try {
      await client.send("Network.emulateNetworkConditions", {
        offline: true,
        latency: 0,
        downloadThroughput: -1,
        uploadThroughput: -1
      });
    } catch (error) {
      log("Network.emulateNetworkConditions 不可用，改为只关闭本地服务器。");
    }
    log("本地服务器已关闭，开始离线重载……");
    await client.send("Page.reload", { ignoreCache: false });

    let offlineReady = false;
    for (let attempt = 0; attempt < 80; attempt += 1) {
      try {
        offlineReady = await evaluate("document.readyState === 'complete' && Boolean(window.C_LANGUAGE_QUIZ_BANK)");
      } catch (error) {
        offlineReady = false;
      }
      if (offlineReady) break;
      await sleep(150);
    }
    if (!offlineReady) throw new Error("离线重载后页面未能加载。");

    const summary = await evaluate(`({
      title: document.title,
      bankSize: window.C_LANGUAGE_QUIZ_BANK.length,
      statTotal: document.getElementById("stat-total") ? document.getElementById("stat-total").textContent : null,
      styleSheets: document.styleSheets.length,
      controlled: Boolean(navigator.serviceWorker.controller)
    })`);
    if (summary.bankSize !== 202) throw new Error(`离线题库数量异常：${summary.bankSize}`);
    if (summary.statTotal !== String(summary.bankSize)) throw new Error(`离线首页题量显示异常：${summary.statTotal}`);
    if (!summary.styleSheets) throw new Error("离线重载后样式表没有加载。");
    if (!summary.controlled) throw new Error("离线重载后页面没有被 service worker 接管。");
    log(`离线重载成功：${JSON.stringify(summary)}`);
    console.log("PWA 离线校验通过：service worker 注册、预缓存完整、断网重载可用。");

    await client.send("Browser.close", {}, 5000).catch(() => {});
    client.close();
  } finally {
    if (browser && !browser.killed) browser.kill();
    if (server) server.close();
  }
}

const hardTimer = setTimeout(() => {
  console.error("[pwa-check] 超过硬性时限，强制退出。");
  process.exit(1);
}, hardLimitMs);

run()
  .then(() => {
    clearTimeout(hardTimer);
    process.exit(0);
  })
  .catch((error) => {
    clearTimeout(hardTimer);
    console.error(error.stack || error.message);
    process.exit(1);
  });
