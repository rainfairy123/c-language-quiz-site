# C 语言试卷刷题站

基于提供的 9 套独立 C 语言相关试卷整理，共收录 163 道综合题，支持离线运行。

## 使用

直接双击 `index.html`，即可在 Edge、Chrome 等现代浏览器中使用。

也可以在项目目录启动本地静态服务器：

```powershell
python -m http.server 8080
```

然后访问 `http://localhost:8080`。

想在 iPhone 上装成主屏幕 App，见下面「安装到 iPhone / iPad」一节。

## 安装到 iPhone / iPad

本项目已做成 PWA（`manifest.webmanifest` + `sw.js` + 多尺寸图标），可以添加到主屏幕、独立全屏运行并离线刷题。但 iPhone 的 Safari 不能直接打开本地 `index.html` 安装，必须先把站点放到 HTTPS 上：

1. 把整个目录原样部署到任意 HTTPS 静态托管（GitHub Pages、Cloudflare Pages、Vercel、Netlify 均可，保持目录结构不变）。
2. 用 iPhone 的 Safari 打开部署后的网址，等首页加载完。
3. 点 Safari 的「分享」按钮（方框加向上箭头）→「添加到主屏幕」→「添加」。
4. 首次联网打开后资源已缓存，之后从主屏幕图标进入，断网也能正常刷题。

注意：

- 直接双击 `index.html`（`file://`）或不带 HTTPS 的局域网地址（如 `http://192.168.1.5:8080`）无法注册 service worker，只能当普通网页用，不能离线安装。
- 学习记录仍只保存在该浏览器的 `localStorage` 里，删除主屏幕 App 或清除 Safari 网站数据会一并清除。
- 桌面 Chrome / Edge 打开 HTTPS 站点时，地址栏也会出现安装入口。

## 功能

- 按知识点、来源试卷、题型和题目数量组合筛选
- 随机练习、20 题综合测验、读程序专项、未练题专项
- 6 种整卷模拟测试：按原卷题型顺序、分值配比和 120 分钟时限组卷
- 模拟测试统一交卷、倒计时自动交卷、分题型得分和编程题自评
- 题目右侧 AI 学习助手：提示、思路、排除法、知识点、答案检查和自由提问
- AI 助手在模拟测试期间自动锁定，避免作答时直接看到答案
- 单项选择自动判分
- 填空题和读程序写结果题兼容大小写、空格与常见标点
- 编程题提供参考实现，由学习者自行评估是否掌握
- 自动维护错题本；自动判分题连续答对两次后移出
- 本地保存答题记录、正确率、知识点掌握度和最近练习历史
- 支持数字键 `1`–`4` 选择选项，回车提交

## 数据与隐私

- 题库位于 `questions.js`
- 整卷模板位于 `exams.js`
- 站点逻辑位于 `app.js`
- 所有学习记录仅保存在当前浏览器的 `localStorage`
- 不需要账号，不上传数据，不依赖第三方 CDN 或网络请求
- AI 助手采用本地题库检索与规则讲解，不调用云端大模型，也不发送作答内容

## 验证

```powershell
node --check .\app.js
node --check .\sw.js
node --check .\questions.js
node --check .\exams.js
npm test
npm run test:browser
npm run test:pwa
```

## 题库口径

- `2020C语言.doc` 与 `2020CKSA.doc` 是同一套题的轻微不同版本，只计一套。
- `2013年C语言答案(A).doc` 实际包含一整套 2013—2014 年 C 语言试卷，因此作为独立试卷。
- 题库以常考知识点综合改编，保留原题核心条件，并对有歧义或依赖旧式实现的表述补充说明。

## 开源参考

交互流程参考了 MIT 许可证项目 [Build-A-Quiz-App-With-HTML-CSS-and-JavaScript](https://github.com/jamesqquick/Build-A-Quiz-App-With-HTML-CSS-and-JavaScript)，本项目使用原生 HTML/CSS/JavaScript 重写，并扩展了筛选、错题本和学习统计。详见 `THIRD_PARTY_NOTICES.md`。
