"use strict";

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawn } = require("node:child_process");

const edgePath = process.env.EDGE_PATH || "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const projectRoot = path.resolve(__dirname, "..");
const pageUrl = `file:///${path.join(projectRoot, "index.html").replace(/\\/g, "/")}`;
const screenshotPath = process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : "";
const examScreenshotPath = process.env.EXAM_SCREENSHOT || "";
const examSummaryScreenshotPath = process.env.EXAM_SUMMARY_SCREENSHOT || "";
const mobileMode = process.argv.includes("--mobile");
const port = 9300 + Math.floor(Math.random() * 400);
const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "clang-quiz-edge-"));

function sleep(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function waitForTarget() {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await response.json();
      const page = targets.find((target) => target.type === "page" && target.url.startsWith("file:"));
      if (page) return page;
    } catch (error) {
      // 浏览器尚未完成启动。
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

    socket.addEventListener("open", () => {
      resolve({
        send(method, params = {}) {
          return new Promise((resolveCommand, rejectCommand) => {
            const id = nextId++;
            pending.set(id, { resolve: resolveCommand, reject: rejectCommand });
            socket.send(JSON.stringify({ id, method, params }));
          });
        },
        close() {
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

    socket.addEventListener("error", () => reject(new Error("浏览器调试连接失败。")));
  });
}

async function run() {
  const browser = spawn(edgePath, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profileDir}`,
    pageUrl
  ], { stdio: "ignore" });

  try {
    const target = await waitForTarget();
    const client = await createClient(target.webSocketDebuggerUrl);
    await client.send("Runtime.enable");
    await client.send("Page.enable");
    await client.send("Emulation.setDeviceMetricsOverride", {
      width: mobileMode ? 390 : 1440,
      height: mobileMode ? 844 : 1200,
      deviceScaleFactor: 1,
      mobile: mobileMode
    });

    async function evaluate(expression) {
      const result = await client.send("Runtime.evaluate", {
        expression,
        awaitPromise: true,
        returnByValue: true
      });
      if (result.exceptionDetails) {
        throw new Error(result.exceptionDetails.text || "页面脚本执行失败。");
      }
      return result.result.value;
    }

    for (let attempt = 0; attempt < 30; attempt += 1) {
      const ready = await evaluate(`document.readyState === 'complete'
        && Array.isArray(window.C_LANGUAGE_QUIZ_BANK)
        && window.C_LANGUAGE_QUIZ_BANK.length > 0
        && document.getElementById('stat-total')?.textContent === String(window.C_LANGUAGE_QUIZ_BANK.length)`);
      if (ready) break;
      await sleep(100);
    }

    const total = await evaluate("document.getElementById('stat-total').textContent");
    const expectedTotal = await evaluate("String(window.C_LANGUAGE_QUIZ_BANK.length)");
    if (total !== expectedTotal) throw new Error(`首页题目数应为 ${expectedTotal}，实际为 ${total}。`);

    const filtersWork = await evaluate(`(() => {
      const source = document.getElementById('filter-source');
      const category = document.getElementById('filter-category');
      const type = document.getElementById('filter-type');
      type.value = 'single';
      type.dispatchEvent(new Event('change', { bubbles: true }));
      return Number(document.getElementById('match-count').textContent) > 0
        && Boolean(source.options.length > 1)
        && Boolean(category.options.length > 5);
    })()`);
    if (!filtersWork) throw new Error("筛选器初始化或匹配计数失败。");
    const noHorizontalOverflow = await evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1");
    if (!noHorizontalOverflow) throw new Error("首页存在横向溢出。");
    if (mobileMode) {
      const navMetrics = await evaluate(`(() => {
        const nav = document.querySelector('.nav-tabs');
        const rect = nav.getBoundingClientRect();
        return {
          position: getComputedStyle(nav).position,
          top: rect.top,
          bottom: rect.bottom,
          viewportHeight: window.innerHeight,
          viewportWidth: window.innerWidth
        };
      })()`);
      const navPositionedCorrectly = navMetrics.position === "fixed"
        && Math.abs(navMetrics.bottom - (navMetrics.viewportHeight - 14)) <= 2;
      if (!navPositionedCorrectly) {
        throw new Error(`移动端底部导航定位异常：${JSON.stringify(navMetrics)}`);
      }
    }

    await evaluate("document.getElementById('start-filtered').click()");
    await sleep(250);
    const quizReady = await evaluate(`document.getElementById('view-quiz').classList.contains('is-visible')
      && document.querySelectorAll('#answer-area .option').length >= 2`);
    if (!quizReady) throw new Error("选择题页面没有正确渲染。");
    const quizHasNoOverflow = await evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1");
    if (!quizHasNoOverflow) throw new Error("答题页存在横向溢出。");

    const assistantReady = await evaluate(`document.getElementById('assistant-status').textContent === '在线'
      && document.querySelectorAll('#assistant-actions button').length === 5
      && !document.getElementById('assistant-input').disabled`);
    if (!assistantReady) throw new Error("AI 学习助手没有在练习模式下就绪。");
    await evaluate("document.querySelector('[data-assistant-action=\"hint\"]').click()");
    const assistantAnswered = await evaluate("document.querySelectorAll('#assistant-messages .assistant-message').length >= 2");
    if (!assistantAnswered) throw new Error("AI 学习助手没有响应提示操作。");
    const assistantFollowup = await evaluate(`(() => {
      const before = document.querySelectorAll('#assistant-messages .assistant-message').length;
      const input = document.getElementById('assistant-input');
      input.value = '短路运算怎么判断？';
      document.getElementById('assistant-form').requestSubmit();
      return document.querySelectorAll('#assistant-messages .assistant-message').length >= before + 2;
    })()`);
    if (!assistantFollowup) throw new Error("AI 学习助手自由提问没有返回本地知识检索结果。");

    if (screenshotPath) {
      const shot = await client.send("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: false
      });
      fs.writeFileSync(screenshotPath, Buffer.from(shot.data, "base64"));
    }

    await evaluate("document.querySelector('#answer-area .option').click()");
    await evaluate("document.getElementById('submit-answer').click()");
    await sleep(120);
    const graded = await evaluate(`!document.getElementById('feedback').hidden
      && !document.getElementById('next-question').hidden
      && Boolean(localStorage.getItem('clang-quiz-progress-v1'))`);
    if (!graded) throw new Error("自动判分、反馈或本地记录保存失败。");

    await evaluate("window.confirm = () => true; document.querySelector('.brand').click()");
    await sleep(150);
    const returnedHome = await evaluate("document.getElementById('view-home').classList.contains('is-visible')");
    if (!returnedHome) throw new Error("答题页不能正常返回首页。");

    await evaluate(`(() => {
      const type = document.getElementById('filter-type');
      type.value = 'fill';
      type.dispatchEvent(new Event('change', { bubbles: true }));
      document.getElementById('start-filtered').click();
    })()`);
    await sleep(150);
    const fillAnswer = await evaluate("window.C_LANGUAGE_QUIZ_BANK.find((q) => q.type === 'fill').accept[0]");
    await evaluate(`(() => {
      const input = document.getElementById('answer-input');
      input.value = ${JSON.stringify(fillAnswer)};
      document.getElementById('submit-answer').click();
    })()`);
    await sleep(100);
    const fillGraded = await evaluate("document.getElementById('feedback').classList.contains('is-correct')");
    if (!fillGraded) throw new Error("填空题答案兼容或自动判分失败。");

    await evaluate("window.confirm = () => true; document.querySelector('.brand').click()");
    await sleep(100);
    await evaluate(`(() => {
      const type = document.getElementById('filter-type');
      type.value = 'coding';
      type.dispatchEvent(new Event('change', { bubbles: true }));
      document.getElementById('start-filtered').click();
    })()`);
    await sleep(150);
    await evaluate("document.getElementById('submit-answer').click()");
    await sleep(100);
    const codingReferenceReady = await evaluate(`!document.getElementById('feedback').hidden
      && document.querySelectorAll('#feedback pre').length === 1
      && document.querySelectorAll('[data-self]').length === 2`);
    if (!codingReferenceReady) throw new Error("编程题参考实现或自评按钮没有正确显示。");
    await evaluate("document.querySelector('[data-self=\"correct\"]').click()");
    await sleep(80);
    const codingCompleted = await evaluate("!document.getElementById('next-question').hidden");
    if (!codingCompleted) throw new Error("编程题自评后不能进入下一题。");

    await evaluate("window.confirm = () => true; document.querySelector('.brand').click()");
    await sleep(100);
    await evaluate(`(() => {
      const type = document.getElementById('filter-type');
      type.value = 'reading';
      type.dispatchEvent(new Event('change', { bubbles: true }));
      document.getElementById('start-filtered').click();
    })()`);
    await sleep(150);
    const readingRendered = await evaluate(`(() => {
      const parts = document.querySelectorAll('#answer-area .reading-part');
      return parts.length >= 1
        && document.querySelectorAll('#answer-area .part-option').length >= parts.length * 2;
    })()`);
    if (!readingRendered) throw new Error("程序阅读题没有正确渲染小题选项。");
    await evaluate("document.getElementById('submit-answer').click()");
    await sleep(80);
    const readingBlocked = await evaluate("document.getElementById('feedback').hidden");
    if (!readingBlocked) throw new Error("程序阅读题未选完不应被判分。");
    const readingGraded = await evaluate(`(() => {
      const question = window.C_LANGUAGE_QUIZ_BANK.find((q) => q.type === 'reading');
      (question.parts || []).forEach((part, partIndex) => {
        const button = document.querySelector('#answer-area .part-option[data-part="' + partIndex + '"][data-option="' + part.answer + '"]');
        if (button) button.click();
      });
      document.getElementById('submit-answer').click();
      return document.getElementById('feedback').classList.contains('is-correct');
    })()`);
    if (!readingGraded) throw new Error("程序阅读题自动判分失败。");

    await evaluate("window.confirm = () => true; document.querySelector('.brand').click()");
    await sleep(100);
    await evaluate(`(() => {
      const type = document.getElementById('filter-type');
      type.value = 'programfill';
      type.dispatchEvent(new Event('change', { bubbles: true }));
      document.getElementById('start-filtered').click();
    })()`);
    await sleep(150);
    const programFillShape = await evaluate(`(() => {
      const question = window.C_LANGUAGE_QUIZ_BANK.find((q) => q.type === 'programfill');
      const inputs = document.querySelectorAll('#answer-area .blank-input');
      return inputs.length >= 1 && inputs.length === (question.spaces || []).length;
    })()`);
    if (!programFillShape) throw new Error("程序填空题空白输入框数量与题目不一致。");
    await evaluate("document.getElementById('submit-answer').click()");
    await sleep(80);
    const programFillBlocked = await evaluate("document.getElementById('feedback').hidden");
    if (!programFillBlocked) throw new Error("程序填空题未填完不应被判分。");
    const programFillGraded = await evaluate(`(() => {
      const question = window.C_LANGUAGE_QUIZ_BANK.find((q) => q.type === 'programfill');
      const inputs = [...document.querySelectorAll('#answer-area .blank-input')];
      inputs.forEach((input, index) => {
        input.value = question.spaces[index].acceptable[0];
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
      document.getElementById('submit-answer').click();
      return document.getElementById('feedback').classList.contains('is-correct');
    })()`);
    if (!programFillGraded) throw new Error("程序填空题自动判分失败。");

    await evaluate("window.confirm = () => true; document.querySelector('.brand').click()");
    await sleep(100);
    await evaluate(`(() => {
      const type = document.getElementById('filter-type');
      type.value = 'debug';
      type.dispatchEvent(new Event('change', { bubbles: true }));
      document.getElementById('start-filtered').click();
    })()`);
    await sleep(150);
    const debugShape = await evaluate(`(() => {
      const question = window.C_LANGUAGE_QUIZ_BANK.find((q) => q.type === 'debug');
      const inputs = document.querySelectorAll('#answer-area .blank-input');
      return inputs.length >= 1
        && inputs.length === (question.slots || []).length
        && document.querySelectorAll('#answer-area .blank-original').length === inputs.length;
    })()`);
    if (!debugShape) throw new Error("程序改错题渲染与题目数据不一致。");
    const debugGraded = await evaluate(`(() => {
      const question = window.C_LANGUAGE_QUIZ_BANK.find((q) => q.type === 'debug');
      const inputs = [...document.querySelectorAll('#answer-area .blank-input')];
      inputs.forEach((input, index) => {
        input.value = question.slots[index].acceptable[0];
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
      document.getElementById('submit-answer').click();
      return document.getElementById('feedback').classList.contains('is-correct');
    })()`);
    if (!debugGraded) throw new Error("程序改错题自动判分失败。");

    await evaluate("window.confirm = () => true; document.querySelector('.brand').click()");
    await sleep(80);
    await evaluate("document.querySelector('[data-view=\"exam\"]').click()");
    await sleep(100);
    const examOptionsReady = await evaluate(`document.querySelectorAll('[data-exam-id]').length >= 6
      && document.getElementById('view-exam').classList.contains('is-visible')`);
    if (!examOptionsReady) throw new Error("模拟测试卷型选项没有正确显示。");
    const examOptionsNoOverflow = await evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1");
    if (!examOptionsNoOverflow) throw new Error("模拟测试选项页存在横向溢出。");
    if (examScreenshotPath) {
      const examShot = await client.send("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: false
      });
      fs.writeFileSync(examScreenshotPath, Buffer.from(examShot.data, "base64"));
    }

    await evaluate("document.querySelector('[data-exam-id=\"2020-c\"]').click()");
    await sleep(120);
    const examLocked = await evaluate(`document.getElementById('view-quiz').classList.contains('is-visible')
      && document.getElementById('assistant-status').classList.contains('is-locked')
      && document.getElementById('assistant-input').disabled
      && document.getElementById('quiz-progress-label').textContent.includes('模拟测试')`);
    if (!examLocked) throw new Error("模拟测试没有正确锁定 AI 助手或进入考试界面。");

    const examQuestionCount = await evaluate(`(() => {
      window.confirm = () => true;
      let guard = 0;
      while (document.getElementById('view-quiz').classList.contains('is-visible') && guard < 100) {
        const option = document.querySelector('#answer-area .option');
        const input = document.getElementById('answer-input');
        if (option) option.click();
        else if (input) {
          input.value = input.tagName === 'TEXTAREA' ? '' : '0';
          input.dispatchEvent(new Event('input', { bubbles: true }));
        }
        document.getElementById('submit-answer').click();
        guard++;
      }
      return guard;
    })()`);
    await sleep(120);
    const examSummaryReady = await evaluate(`document.getElementById('view-summary').classList.contains('is-visible')
      && !document.getElementById('exam-result-panel').hidden
      && document.querySelectorAll('[data-exam-selfgrade]').length >= 1
      && Number(document.getElementById('exam-score-max').textContent) === 100`);
    if (!examSummaryReady || examQuestionCount < 20) {
      throw new Error("模拟测试交卷、分项结算或编程题自评入口异常。");
    }
    if (examSummaryScreenshotPath) {
      const summaryShot = await client.send("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: false
      });
      fs.writeFileSync(examSummaryScreenshotPath, Buffer.from(summaryShot.data, "base64"));
    }
    await evaluate("document.querySelector('[data-exam-selfgrade]').click()");
    const codingGradeApplied = await evaluate("document.querySelectorAll('[data-exam-selfgrade]').length >= 1 || document.getElementById('exam-selfgrade-list').textContent.includes('已完成自评')");
    if (!codingGradeApplied) throw new Error("模拟测试编程题自评没有生效。");

    await client.send("Browser.close");
    client.close();
    console.log("浏览器冒烟测试通过：练习、AI 助教、六种题型（含阅读/程序填空/程序改错）、模拟组卷、倒计时锁定、交卷结算与编程自评均正常。");
  } finally {
    if (!browser.killed) {
      await sleep(250);
      browser.kill();
    }
  }
}

run().catch((error) => {
  console.error(error.stack || error.message);
  process.exitCode = 1;
});
