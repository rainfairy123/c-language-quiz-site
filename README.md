# C 语言试卷刷题站

基于 2019—2020 学年之后（含 2019 年）的 3 套 C 语言 / 软件开发基础试卷与 7 套上机考试题整理的 202 题离线刷题站，共 10 套整卷模板，支持 PWA 安装到 iPhone / iPad 与 Android APK 安装包离线刷题。

- 线上 PWA：<https://rainfairy123.github.io/c-language-quiz-site/>
- Android APK：<https://github.com/rainfairy123/c-language-quiz-site/releases/latest>
- 源码仓库：<https://github.com/rainfairy123/c-language-quiz-site>

## 在手机上使用

### iPhone / iPad

1. 用 Safari 打开 <https://rainfairy123.github.io/c-language-quiz-site/>，等首页加载完。
2. 点 Safari 的「分享」按钮（方框加向上箭头）→「添加到主屏幕」→「添加」。
3. 之后从主屏幕图标进入，全屏运行；首次联网打开后资源已缓存，断网也能刷题。

注意：

- 必须用 Safari，微信 / QQ 内置浏览器不支持「添加到主屏幕」。
- 学习记录只保存在该浏览器的 `localStorage`，删除主屏幕 App 或清除 Safari 网站数据会一并清除。

### Android

1. 打开 <https://github.com/rainfairy123/c-language-quiz-site/releases/latest>。
2. 下载 `c-language-quiz-v2.apk` 并安装；系统提示「未知来源」时允许本次安装即可。
3. App 把整站打包在本地，完全离线，不申请任何权限。

## 在电脑上使用

直接双击 `index.html`，即可在 Edge、Chrome 等现代浏览器中使用。

也可以在项目目录启动本地静态服务器：

```powershell
python -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 功能

- 按知识点、来源试卷、题型和题目数量组合筛选
- 六种题型：单项选择、填空、程序阅读（一段代码多个小题）、程序填空（代码中多空）、程序改错（按标注行改错）、编程
- 随机练习、20 题综合测验、读程序专项、未练题专项
- 10 套整卷模拟测试：2020、2019 C 语言卷、2019 软件基础卷与机考 125 / 130 / 132 / 136 / 137 / 138 / 139，按原卷题型顺序、分值配比和 120 分钟时限组卷
- 模拟测试统一交卷、倒计时自动交卷、分题型得分和编程题自评
- 题目右侧 AI 学习助手：提示、思路、排除法、知识点、答案检查和自由提问
- AI 助手在模拟测试期间自动锁定，避免作答时直接看到答案
- 单项选择、填空、程序阅读、程序填空、程序改错自动判分，兼容大小写、空格与常见标点
- 编程题提供参考实现，由学习者自行评估是否掌握
- 自动维护错题本；自动判分题连续答对两次后移出
- 本地保存答题记录、正确率、知识点掌握度和最近练习历史
- 支持数字键 `1`–`4` 选择选项，回车提交

## 数据与隐私

- 题库位于 `questions.js`（202 题，11 个知识点分类）
- 整卷模板位于 `exams.js`（10 套）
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

- 只收录 2019 年及之后的试卷，2010 年前的旧题已全部删除。
- 2020—2021 C 语言 A 卷、2019—2020 C 语言 A 卷、2019—2020 软件开发基础 A 卷各计一套整卷。
- 机考 125 / 130 / 132 / 136 / 137 / 138 / 139 为 7 套上机考试题，按原题题型与分值整理成整卷模板。
- 题库以常考知识点综合改编，保留原题核心条件，并对有歧义或依赖旧式实现的表述补充说明。

## 开源参考

交互流程参考了 MIT 许可证项目 [Build-A-Quiz-App-With-HTML-CSS-and-JavaScript](https://github.com/jamesqquick/Build-A-Quiz-App-With-HTML-CSS-and-JavaScript)，本项目使用原生 HTML/CSS/JavaScript 重写，并扩展了筛选、错题本和学习统计。详见 `THIRD_PARTY_NOTICES.md`。
