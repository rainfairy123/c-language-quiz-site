(function () {
  "use strict";

  const BANK = Array.isArray(window.C_LANGUAGE_QUIZ_BANK)
    ? window.C_LANGUAGE_QUIZ_BANK
    : [];
  const EXAM_TEMPLATES = Array.isArray(window.C_LANGUAGE_EXAM_TEMPLATES)
    ? window.C_LANGUAGE_EXAM_TEMPLATES
    : [];
  const STORAGE_KEY = "clang-quiz-progress-v1";

  const categoryDescriptions = {
    "程序基础与预处理": "main、结构化设计、标识符与宏",
    "数据类型与表达式": "类型转换、优先级与逻辑运算",
    "选择与循环": "if、switch、循环与短路",
    "数组": "一维、二维、下标、初始化与遍历",
    "字符串": "字符、ASCII、转义与字符串函数",
    "函数与作用域": "调用、返回值、static 与生命周期",
    "指针": "解引用、指针运算与数组访问",
    "结构体": "成员访问与结构体指针",
    "程序阅读": "多行代码执行过程与输出结果",
    "程序填空": "根据程序逻辑补全空缺表达式",
    "程序改错": "定位语法、逻辑与边界错误",
    "综合编程": "完整程序设计与函数实现"
  };

  const defaultStore = {
    records: {},
    wrongIds: [],
    history: []
  };

  const state = {
    view: "home",
    selectedOption: null,
    selectedParts: [],
    answered: false,
    revealed: false,
    selfAssessment: null,
    session: null,
    toastTimer: null
  };

  const els = {};

  function cacheElements() {
    [
      "wrong-nav-count", "view-home", "view-quiz", "view-summary", "view-wrong", "view-progress",
      "view-exam", "exam-template-grid", "exam-history-list", "exam-result-panel",
      "exam-total-score", "exam-score-max", "exam-score-note", "exam-section-breakdown",
      "exam-selfgrade-list",
      "ai-assistant", "assistant-status", "assistant-context", "assistant-actions",
      "assistant-messages", "assistant-form", "assistant-input",
      "home-ring", "home-accuracy", "home-recommendation", "home-recommendation-detail",
      "stat-total", "stat-mastered", "stat-wrong", "stat-covered",
      "filter-category", "filter-source", "filter-type", "filter-count", "match-count",
      "category-grid", "question-meta", "question-title", "question-code", "question-helper",
      "answer-area", "feedback", "question-actions", "quiz-progress-label", "quiz-timer",
      "quiz-progress-bar", "summary-kicker", "summary-title", "summary-subtitle", "summary-correct",
      "summary-wrong", "summary-accuracy", "summary-time", "summary-wrong-list",
      "wrong-summary", "wrong-list", "mastery-list", "history-list", "toast",
      "submit-answer", "next-question"
    ].forEach((id) => {
      els[id] = document.getElementById(id);
    });
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneSafe(defaultStore);
      const parsed = JSON.parse(raw);
      return {
        records: parsed.records && typeof parsed.records === "object" ? parsed.records : {},
        wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
        history: Array.isArray(parsed.history) ? parsed.history : []
      };
    } catch (error) {
      console.warn("读取本机学习记录失败，将使用空记录。", error);
      return structuredCloneSafe(defaultStore);
    }
  }

  function structuredCloneSafe(value) {
    return JSON.parse(JSON.stringify(value));
  }

  let store = loadStore();

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (error) {
      console.warn("保存本机学习记录失败。", error);
      showToast("浏览器未能保存学习记录，请检查本地存储权限。");
    }
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2600);
  }

  function uniqueValues(key) {
    return [...new Set(BANK.map((item) => item[key]).filter(Boolean))];
  }

  function populateFilters() {
    uniqueValues("category").forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      els["filter-category"].appendChild(option);
    });
    uniqueValues("source").forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      els["filter-source"].appendChild(option);
    });
  }

  function getFilteredQuestions() {
    const category = els["filter-category"].value;
    const source = els["filter-source"].value;
    const type = els["filter-type"].value;
    return BANK.filter((item) => {
      return (category === "all" || item.category === category)
        && (source === "all" || item.source === source)
        && (type === "all" || item.type === type);
    });
  }

  function refreshMatchCount() {
    els["match-count"].textContent = String(getFilteredQuestions().length);
  }

  function shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function limitQuestions(items, countValue) {
    if (countValue === "all") return items;
    const count = Number.parseInt(countValue, 10);
    return items.slice(0, Number.isFinite(count) ? count : items.length);
  }

  function isJudgeQuestion(question) {
    return question.type === "single"
      && Array.isArray(question.options)
      && question.options.length === 2
      && question.options[0] === "正确"
      && question.options[1] === "错误";
  }

  function questionMatchesKind(question, kind) {
    if (kind === "judge") return isJudgeQuestion(question);
    if (kind === "choice") return question.type === "single" && !isJudgeQuestion(question);
    if (kind === "fill") return question.type === "fill" && question.category !== "程序阅读";
    if (kind === "reading") return question.type === "reading";
    if (kind === "debug") return question.type === "debug";
    if (kind === "programfill") return question.type === "programfill";
    if (kind === "coding") return question.type === "coding" && question.category !== "程序改错";
    return false;
  }

  function sectionPointList(section) {
    if (Array.isArray(section.points)) return [...section.points];
    return Array.from({ length: section.count }, () => section.points);
  }

  function templateMaxScore(template) {
    return template.sections.reduce((sum, section) => {
      return sum + sectionPointList(section).reduce((sectionSum, points) => sectionSum + points, 0);
    }, 0);
  }

  function buildExam(template) {
    const usedIds = new Set();
    const questions = [];
    const entries = [];
    const fixedIds = Array.isArray(template.questionIds) && template.questionIds.length
      ? template.questionIds
      : null;

    if (fixedIds) {
      let cursor = 0;
      template.sections.forEach((section, sectionIndex) => {
        const pointsList = sectionPointList(section);
        for (let questionIndex = 0; questionIndex < section.count; questionIndex += 1) {
          const id = fixedIds[cursor];
          cursor += 1;
          const question = BANK.find((item) => item.id === id);
          if (!question) throw new Error(`卷型“${template.title}”引用了不存在的题目：${id}`);
          if (!questionMatchesKind(question, section.kind)) {
            throw new Error(`卷型“${template.title}”的“${section.title}”与题目 ${id} 的类型不匹配。`);
          }
          if (usedIds.has(question.id)) throw new Error(`卷型“${template.title}”重复引用了题目：${id}`);
          usedIds.add(question.id);
          questions.push(question);
          entries.push({
            sectionIndex,
            sectionTitle: section.title,
            instruction: section.instruction,
            kind: section.kind,
            points: pointsList[questionIndex]
          });
        }
      });
      if (cursor < fixedIds.length) {
        throw new Error(`卷型“${template.title}”的固定题号多于各题型合计。`);
      }
    } else {
      template.sections.forEach((section, sectionIndex) => {
        const pointsList = sectionPointList(section);
        const candidates = shuffle(BANK.filter((question) => {
          return !usedIds.has(question.id) && questionMatchesKind(question, section.kind);
        })).slice(0, section.count);

        if (candidates.length < section.count) {
          throw new Error(`卷型“${template.title}”的“${section.title}”题量不足。`);
        }

        candidates.forEach((question, questionIndex) => {
          usedIds.add(question.id);
          questions.push(question);
          entries.push({
            sectionIndex,
            sectionTitle: section.title,
            instruction: section.instruction,
            kind: section.kind,
            points: pointsList[questionIndex]
          });
        });
      });
    }

    return {
      template,
      questions,
      entries,
      totalPoints: templateMaxScore(template),
      remainingSeconds: template.durationMinutes * 60,
      expiresAt: Date.now() + template.durationMinutes * 60 * 1000,
      submitting: false,
      attemptId: `exam-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    };
  }

  function recordsArray() {
    return Object.values(store.records);
  }

  function getStats() {
    const records = recordsArray();
    const attempts = records.reduce((sum, item) => sum + (item.attempts || 0), 0);
    const correct = records.reduce((sum, item) => sum + (item.correct || 0), 0);
    const mastered = records.filter((item) => item.lastCorrect).length;
    const accuracy = attempts ? Math.round((correct / attempts) * 100) : 0;
    const covered = Math.round((records.length / Math.max(BANK.length, 1)) * 100);
    return {
      attempts,
      correct,
      accuracy,
      mastered,
      covered,
      coveredCount: records.length,
      wrong: store.wrongIds.length
    };
  }

  function renderHome() {
    const stats = getStats();
    els["stat-total"].textContent = String(BANK.length);
    els["stat-mastered"].textContent = String(stats.mastered);
    els["stat-wrong"].textContent = String(stats.wrong);
    els["stat-covered"].textContent = `${stats.covered}%`;
    els["wrong-nav-count"].textContent = String(stats.wrong);
    els["home-accuracy"].textContent = `${stats.accuracy}%`;
    els["home-ring"].style.setProperty("--progress", `${stats.accuracy * 3.6}deg`);

    if (stats.wrong > 0) {
      els["home-recommendation"].textContent = `先清掉 ${stats.wrong} 道错题`;
      els["home-recommendation-detail"].textContent = "错题连续答对后会移出错题本，复习收益最高。";
    } else if (stats.coveredCount < BANK.length) {
      els["home-recommendation"].textContent = `还有 ${BANK.length - stats.coveredCount} 道题没做过`;
      els["home-recommendation-detail"].textContent = "从没做过的题开始，最容易扩大覆盖范围。";
    } else {
      els["home-recommendation"].textContent = "完成一套 120 分钟模拟卷";
      els["home-recommendation-detail"].textContent = "按原试卷题型和分值训练完整作答节奏。";
    }

    renderCategoryGrid();
    refreshMatchCount();
  }

  function renderCategoryGrid() {
    els["category-grid"].replaceChildren();
    const grouped = new Map();
    BANK.forEach((item) => {
      grouped.set(item.category, (grouped.get(item.category) || 0) + 1);
    });
    [...grouped.entries()]
      .sort((a, b) => b[1] - a[1])
      .forEach(([category, count]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "category-card";
        button.dataset.category = category;

        const title = document.createElement("strong");
        title.textContent = category;
        const description = document.createElement("p");
        description.textContent = categoryDescriptions[category] || "专项练习";
        const number = document.createElement("span");
        number.textContent = String(count);
        button.append(title, description, number);
        els["category-grid"].appendChild(button);
      });
  }

  function renderExamOptions() {
    els["exam-template-grid"].replaceChildren();
    EXAM_TEMPLATES.forEach((template) => {
      const card = document.createElement("article");
      card.className = "exam-template-card";

      const top = document.createElement("div");
      top.className = "exam-template-top";
      const badge = document.createElement("span");
      badge.className = "exam-template-badge";
      badge.textContent = template.badge;
      const time = document.createElement("span");
      time.className = "exam-template-time";
      time.textContent = `${template.durationMinutes} 分钟 · ${templateMaxScore(template)} 分`;
      top.append(badge, time);

      const title = document.createElement("h2");
      title.textContent = template.title;
      const description = document.createElement("p");
      description.textContent = template.description;

      const structure = document.createElement("ol");
      structure.className = "exam-structure-list";
      template.sections.forEach((section) => {
        const item = document.createElement("li");
        const sectionName = document.createElement("span");
        sectionName.textContent = section.title;
        const sectionDetail = document.createElement("strong");
        sectionDetail.textContent = `${section.count} 题 · ${sectionPointList(section).reduce((sum, value) => sum + value, 0)} 分`;
        item.append(sectionName, sectionDetail);
        structure.appendChild(item);
      });

      const footer = document.createElement("div");
      footer.className = "exam-template-footer";
      const info = document.createElement("span");
      info.textContent = `及格线 ${template.passScore} 分 · 统一交卷`;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "button button-primary";
      button.dataset.examId = template.id;
      button.textContent = "开始模拟";
      footer.append(info, button);

      card.append(top, title, description, structure, footer);
      els["exam-template-grid"].appendChild(card);
    });
    renderExamHistory();
  }

  function renderExamHistory() {
    const entries = store.history.filter((entry) => entry.kind === "exam").slice(0, 10);
    els["exam-history-list"].replaceChildren();
    if (!entries.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "还没有完成过模拟测试。";
      els["exam-history-list"].appendChild(empty);
      return;
    }
    entries.forEach((entry) => {
      const item = document.createElement("article");
      item.className = "history-item";
      const title = document.createElement("strong");
      title.textContent = `${entry.title} · ${entry.score}/${entry.maxScore} 分`;
      const detail = document.createElement("p");
      detail.textContent = entry.scorePending
        ? `当前 ${entry.score}/${entry.maxScore} 分 · 编程题待自评 · ${formatTime(entry.duration)}`
        : `总分 ${entry.score}/${entry.maxScore} · ${Math.round((entry.score / entry.maxScore) * 100)}% · ${formatTime(entry.duration)} · ${new Date(entry.completedAt).toLocaleString("zh-CN")}`;
      item.append(title, detail);
      els["exam-history-list"].appendChild(item);
    });
  }

  function showView(viewName) {
    const targetId = `view-${viewName}`;
    document.querySelectorAll(".view").forEach((view) => {
      view.classList.toggle("is-visible", view.id === targetId);
    });
    document.querySelectorAll(".nav-tab").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.view === viewName);
    });
    state.view = viewName;
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (viewName === "home") renderHome();
    if (viewName === "exam") renderExamOptions();
    if (viewName === "wrong") renderWrongBook();
    if (viewName === "progress") renderProgress();
  }

  function attemptLeaveQuiz() {
    if (!state.session) return true;
    if (state.session.exam) {
      return window.confirm("模拟测试尚未交卷，退出后本次作答和计时将作废。确定退出吗？");
    }
    const answered = state.session.results.length;
    if (!answered) return true;
    return window.confirm("本次练习尚未结算，确定退出吗？已提交题目的对错仍会保存在学习记录中。");
  }

  function startSession(questions, title, mode, examConfig = null) {
    if (!questions.length) {
      showToast("当前条件下没有题目，请调整筛选。");
      return;
    }
    stopTimer();
    state.session = {
      items: questions,
      title,
      mode,
      index: 0,
      results: [],
      startedAt: Date.now(),
      timerId: null,
      exam: examConfig
    };
    state.selectedOption = null;
    state.answered = false;
    state.revealed = false;
    state.selfAssessment = null;
    state.selectedParts = [];
    showView("quiz");
    renderQuestion();
    startTimer();
  }

  function startExam(templateId) {
    const template = EXAM_TEMPLATES.find((item) => item.id === templateId);
    if (!template) {
      showToast("没有找到对应的模拟试卷。");
      return;
    }
    try {
      const exam = buildExam(template);
      startSession(exam.questions, template.title, "mock-exam", exam);
    } catch (error) {
      console.error(error);
      showToast(error.message || "组卷失败。");
    }
  }

  function startTimer() {
    updateTimer();
    if (!state.session) return;
    state.session.timerId = window.setInterval(updateTimer, 1000);
  }

  function stopTimer() {
    if (state.session && state.session.timerId) {
      window.clearInterval(state.session.timerId);
      state.session.timerId = null;
    }
  }

  function updateTimer() {
    if (!state.session) return;
    if (state.session.exam) {
      const remaining = Math.max(0, Math.ceil((state.session.exam.expiresAt - Date.now()) / 1000));
      state.session.exam.remainingSeconds = remaining;
      els["quiz-timer"].textContent = `剩余 ${formatTime(remaining)}`;
      if (remaining <= 0 && !state.session.exam.submitting) {
        state.session.exam.submitting = true;
        finishSession();
      }
      return;
    }
    const seconds = Math.floor((Date.now() - state.session.startedAt) / 1000);
    els["quiz-timer"].textContent = formatTime(seconds);
  }

  function formatTime(totalSeconds) {
    const safe = Math.max(0, Math.floor(totalSeconds));
    const minutes = String(Math.floor(safe / 60)).padStart(2, "0");
    const seconds = String(safe % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  }

  function renderQuestion() {
    if (!state.session) return;
    const current = state.session.items[state.session.index];
    const examEntry = state.session.exam ? state.session.exam.entries[state.session.index] : null;
    const total = state.session.items.length;
    const position = state.session.index + 1;

    state.selectedOption = null;
    state.answered = false;
    state.revealed = false;
    state.selfAssessment = null;
    state.selectedParts = [];

    els["quiz-progress-label"].textContent = state.session.exam
      ? `模拟测试 · 第 ${position} / ${total} 题`
      : `第 ${position} / ${total} 题`;
    els["quiz-progress-bar"].style.width = `${((position - 1) / total) * 100}%`;
    els["question-code"].hidden = true;
    els["question-code"].textContent = "";
    els["question-helper"].hidden = true;
    els["question-helper"].textContent = "";
    els.feedback.hidden = true;
    els.feedback.className = "feedback";
    els.feedback.replaceChildren();
    els["question-actions"].hidden = false;
    els["submit-answer"].hidden = false;
    els["submit-answer"].textContent = state.session.exam
      ? "保存并下一题"
      : (current.type === "coding" ? "展开参考实现" : "提交答案");
    els["next-question"].hidden = true;

    els["question-title"].textContent = current.prompt;
    if (current.code) {
      els["question-code"].hidden = false;
      els["question-code"].textContent = current.code;
    }
    if (state.session.exam && examEntry) {
      els["question-helper"].hidden = false;
      els["question-helper"].textContent = `${examEntry.sectionTitle} · ${examEntry.instruction} · 本题 ${examEntry.points} 分`;
    } else if (current.helper) {
      els["question-helper"].hidden = false;
      els["question-helper"].textContent = current.helper;
    }

    renderQuestionMeta(current, examEntry);
    renderAnswerArea(current);
    renderAssistant(current);
  }

  function typeLabel(type) {
    return {
      single: "单项选择",
      fill: "填空 / 写结果",
      reading: "阅读理解",
      programfill: "程序填空",
      debug: "程序改错",
      coding: "编程题"
    }[type] || type;
  }

  function renderQuestionMeta(question, examEntry) {
    els["question-meta"].replaceChildren();
    const category = document.createElement("span");
    category.className = "chip category";
    category.textContent = question.category;
    const source = document.createElement("span");
    source.className = "chip";
    source.textContent = question.source;
    const type = document.createElement("span");
    type.className = "chip";
    type.textContent = typeLabel(question.type);
    const difficulty = document.createElement("span");
    difficulty.className = "chip difficulty";
    difficulty.textContent = `难度 ${"●".repeat(question.difficulty || 1)}${"○".repeat(3 - (question.difficulty || 1))}`;
    els["question-meta"].append(category, source, type, difficulty);
    if (examEntry) {
      const section = document.createElement("span");
      section.className = "chip exam-section-chip";
      section.textContent = examEntry.sectionTitle;
      const points = document.createElement("span");
      points.className = "chip difficulty";
      points.textContent = `${examEntry.points} 分`;
      els["question-meta"].append(section, points);
    }
  }

  function renderAnswerArea(question) {
    els["answer-area"].replaceChildren();

    if (question.type === "single") {
      question.options.forEach((optionText, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "option";
        button.dataset.option = String(index);

        const key = document.createElement("span");
        key.className = "option-key";
        key.textContent = String(index + 1);
        const text = document.createElement("span");
        text.textContent = optionText;
        button.append(key, text);
        els["answer-area"].appendChild(button);
      });
      return;
    }

    if (question.type === "reading") {
      (question.parts || []).forEach((part, partIndex) => {
        const partBox = document.createElement("div");
        partBox.className = "reading-part";
        partBox.dataset.part = String(partIndex);

        const prompt = document.createElement("p");
        prompt.className = "reading-part-prompt";
        prompt.textContent = part.prompt;
        const options = document.createElement("div");
        options.className = "part-options";

        (part.options || []).forEach((optionText, optionIndex) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "part-option";
          button.dataset.part = String(partIndex);
          button.dataset.option = String(optionIndex);

          const key = document.createElement("span");
          key.className = "option-key";
          key.textContent = String.fromCharCode(65 + optionIndex);
          const text = document.createElement("span");
          text.textContent = optionText;
          button.append(key, text);
          options.appendChild(button);
        });

        partBox.append(prompt, options);
        els["answer-area"].appendChild(partBox);
      });
      return;
    }

    if (question.type === "programfill") {
      const list = document.createElement("div");
      list.className = "blank-list";
      (question.spaces || []).forEach((space, index) => {
        const item = document.createElement("label");
        item.className = "blank-item";

        const label = document.createElement("span");
        label.className = "blank-label";
        label.textContent = space.label || `第${index + 1}空`;

        const input = document.createElement("input");
        input.type = "text";
        input.className = "blank-input";
        input.dataset.index = String(index);
        input.autocomplete = "off";
        input.spellcheck = false;
        input.placeholder = "填写这一空的内容";

        item.append(label, input);
        list.appendChild(item);
      });
      els["answer-area"].appendChild(list);
      return;
    }

    if (question.type === "debug") {
      const list = document.createElement("div");
      list.className = "blank-list";
      (question.slots || []).forEach((slot, index) => {
        const item = document.createElement("div");
        item.className = "blank-item blank-debug-item";

        const head = document.createElement("div");
        head.className = "blank-head";
        const label = document.createElement("span");
        label.className = "blank-label";
        label.textContent = slot.label || `第${index + 1}处`;
        const original = document.createElement("code");
        original.className = "blank-original";
        original.textContent = slot.original || "";
        head.append(label, original);

        const input = document.createElement("input");
        input.type = "text";
        input.className = "blank-input";
        input.dataset.index = String(index);
        input.autocomplete = "off";
        input.spellcheck = false;
        input.placeholder = "输入改正后的这一行";

        item.append(head, input);
        list.appendChild(item);
      });
      els["answer-area"].appendChild(list);
      return;
    }

    const wrapper = document.createElement("label");
    wrapper.className = "text-answer";
    const label = document.createElement("span");
    label.textContent = question.type === "coding"
      ? (state.session.exam ? "答题区（交卷前不会显示参考代码）" : "草稿区（不会评判代码正确性）")
      : "填写答案";

    const input = document.createElement(question.type === "coding" ? "textarea" : "input");
    input.id = "answer-input";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.placeholder = question.type === "coding"
      ? (state.session.exam
        ? "在这里写出函数或完整程序，交卷后再查看参考实现……"
        : "可以在这里写出函数或完整程序，展开参考实现后自行对照……")
      : "输入结果，换行、大小写或全半角标点会做兼容处理";
    wrapper.append(label, input);
    els["answer-area"].appendChild(wrapper);
  }

  const assistantStrategies = {
    "程序基础与预处理": "先判断题目考查程序执行入口、结构化设计还是预处理替换，再逐项核对概念表述。",
    "数据类型与表达式": "先标出运算符优先级和结合方向，再判断是否发生整除、截断、自增或逻辑短路。",
    "选择与循环": "把条件表达式的当前值写出来，按真实执行顺序逐轮记录变量；遇到 switch 时检查是否有 break。",
    "数组": "先写出行列下标和连续存储顺序，检查初始化是否越界，再代入具体下标计算。",
    "字符串": "先找字符串结尾的 '\\0'，再区分字符数组长度、字符串长度和库函数比较规则。",
    "函数与作用域": "先看函数声明和返回类型，再跟踪实参传到形参的值；遇到 static 要保留上次调用的结果。",
    "指针": "先确定指针当前指向谁，再做解引用或移动；数组名在表达式中通常表示首元素地址。",
    "结构体": "先确认使用的是变量本身还是结构体指针，再选择 . 或 -> 访问成员。",
    "程序阅读": "按语句顺序记录变量表，每进入循环或分支都更新一次，尤其注意后置 ++、switch 穿透和静态变量。",
    "程序填空": "先看循环变量和边界条件，再对照输出/判定式确定空缺位置应填的表达式或数值。",
    "程序改错": "按预处理、声明、输入地址、条件判断、函数定义和输出格式六类逐行扫描。",
    "综合编程": "先写输入和边界，再拆出循环条件、累加变量与最终输出；函数题先确定参数和返回值。"
  };

  function renderAssistant(question) {
    const locked = Boolean(state.session && state.session.exam);
    els["assistant-status"].textContent = locked ? "考试中" : "在线";
    els["assistant-status"].classList.toggle("is-locked", locked);
    els["assistant-context"].textContent = `${question.category} · ${question.source} · ${typeLabel(question.type)}`;
    els["assistant-actions"].querySelectorAll("button").forEach((button) => {
      button.disabled = locked;
    });
    els["assistant-input"].disabled = locked;
    els["assistant-form"].querySelector("button").disabled = locked;
    els["assistant-messages"].replaceChildren();

    if (locked) {
      appendAssistantMessage(
        "assistant",
        "当前是整卷模拟测试，AI 助教已锁定。请先独立作答，交卷后可通过错题或单题重练继续使用讲解功能。"
      );
    } else {
      appendAssistantMessage(
        "assistant",
        `我只会根据当前题目和本地题库给出提示，不会上传数据。你可以先试“给个提示”。`
      );
    }
  }

  function appendAssistantMessage(role, text) {
    const message = document.createElement("div");
    message.className = `assistant-message ${role}`;
    message.textContent = text;
    els["assistant-messages"].appendChild(message);
    els["assistant-messages"].scrollTop = els["assistant-messages"].scrollHeight;
  }

  function currentQuestion() {
    if (!state.session) return null;
    return state.session.items[state.session.index] || null;
  }

  function assistantHint(question) {
    const strategy = assistantStrategies[question.category] || "先圈出题目要求，再按程序实际执行顺序逐行跟踪变量。";
    const sourceHint = question.code
      ? "先不要运行程序，给每个变量标出第一轮结束后的值。"
      : "先读完整道题的限定词，再判断它问的是“正确”“错误”还是“输出结果”。";
    return `${strategy}\n${sourceHint}`;
  }

  function assistantAnswerCheck(question) {
    if (question.type === "single") {
      if (state.selectedOption === null) return "你还没有选择选项。先排除明显不成立的表述，再提交答案。";
      return state.selectedOption === question.answer
        ? `你当前选择的是第 ${state.selectedOption + 1} 项，判断正确。`
        : `你当前选择的是第 ${state.selectedOption + 1} 项，这与正确答案不一致，请重新检查运算顺序或边界条件。`;
    }
    if (question.type === "fill") {
      const input = document.getElementById("answer-input");
      const value = input ? input.value : "";
      if (!normalizeAnswer(value)) return "还没有填写答案。可以只写最终结果，不必抄写解释。";
      return fillAnswerIsCorrect(value, question.accept || [])
        ? "按题库的可接受答案规则，你填写的结果正确。"
        : "按题库的可接受答案规则，当前结果还不能匹配，请检查空格、符号或计算过程。";
    }
    if (question.type === "reading") {
      const parts = question.parts || [];
      const missing = parts.findIndex((part, index) => state.selectedParts[index] === undefined || state.selectedParts[index] === null);
      if (missing >= 0) return `还有第 ${missing + 1} 小题没有选择。先完成所有小题再检查。`;
      const wrong = [];
      parts.forEach((part, index) => {
        if (state.selectedParts[index] !== part.answer) wrong.push(`第 ${index + 1} 小题`);
      });
      return wrong.length
        ? `${wrong.join("、")}的选择与正确答案不一致，请回到对应代码片段重新推导。`
        : "各小题当前选择均与正确答案一致。";
    }
    if (question.type === "programfill" || question.type === "debug") {
      const inputs = [...els["answer-area"].querySelectorAll(".blank-input")];
      const items = question.type === "programfill" ? (question.spaces || []) : (question.slots || []);
      const empty = inputs.findIndex((input) => !normalizeAnswer(input.value));
      if (empty >= 0) return `第 ${empty + 1} 空还没有填写。`;
      const wrong = [];
      inputs.forEach((input, index) => {
        const item = items[index] || {};
        if (!fillAnswerIsCorrect(input.value, item.acceptable || [])) wrong.push(`第 ${index + 1} 空`);
      });
      return wrong.length
        ? `${wrong.join("、")}与可接受答案不一致，请检查运算符、分号或变量名。`
        : "各空填写的内容都在可接受答案范围内。";
    }
    const input = document.getElementById("answer-input");
    const value = input ? input.value.trim() : "";
    const checks = [
      "输入输出格式是否与题目一致",
      "循环边界是 `<` 还是 `<=`",
      "累加变量是否初始化为 0",
      "整数除法和强制类型转换是否正确",
      "函数参数与返回值是否齐全"
    ];
    return `${value ? `已记录 ${value.length} 个字符。` : "草稿区还是空的。"}我无法在本机编译代码，请按下面清单自查：\n${checks.map((item) => `· ${item}`).join("\n")}`;
  }

  function localAssistantAnswer(question, input) {
    const query = input.trim();
    if (!query) return "请输入你想了解的知识点或当前步骤。";
    const keywordGroups = [
      ["指针", ["指针", "解引用", "地址", "->"]],
      ["数组", ["数组", "下标", "二维", "行列"]],
      ["字符串", ["字符串", "strcmp", "strlen", "ascii", "\\0"]],
      ["选择与循环", ["循环", "for", "while", "switch", "break", "短路", "else"]],
      ["函数与作用域", ["函数", "static", "作用域", "返回值", "形参", "实参"]],
      ["数据类型与表达式", ["优先级", "逗号", "%", "整除", "类型转换", "自增"]],
      ["程序基础与预处理", ["main", "宏", "define", "预处理", "结构化"]]
    ];
    const matched = keywordGroups.find(([, words]) => {
      return words.some((word) => query.toLowerCase().includes(word));
    });
    if (matched) {
      const related = BANK.find((item) => item.category === matched[0] && item.id !== question.id);
      return related
        ? `这属于“${matched[0]}”。可参考题库中的相关结论：${related.explanation}`
        : `这属于“${matched[0]}”。${assistantStrategies[matched[0]]}`;
    }
    return `当前题考查“${question.category}”。${question.explanation || assistantStrategies[question.category]}`;
  }

  function handleAssistantAction(action) {
    const question = currentQuestion();
    if (!question || (state.session && state.session.exam)) return;
    const responses = {
      hint: () => assistantHint(question),
      steps: () => `思路拆解：${question.explanation || assistantStrategies[question.category]}`,
      eliminate: () => {
        if (question.type !== "single") return "排除法主要用于选择题；当前题请按执行顺序或答案规则逐项核对。";
        const correct = question.options[question.answer];
        return `正确选项是“${correct}”。排除其他项时可重点核对：${question.explanation}`;
      },
      knowledge: () => {
        const count = BANK.filter((item) => item.category === question.category).length;
        return `“${question.category}”在本题库中共有 ${count} 题。核心方法：${assistantStrategies[question.category]}`;
      },
      check: () => assistantAnswerCheck(question)
    };
    if (responses[action]) appendAssistantMessage("assistant", responses[action]());
  }

  function selectOption(index) {
    if (state.answered || state.revealed) return;
    const options = [...els["answer-area"].querySelectorAll(".option")];
    if (!options[index]) return;
    state.selectedOption = index;
    options.forEach((option, optionIndex) => {
      option.classList.toggle("is-selected", optionIndex === index);
    });
  }

  function selectReadingPart(partIndex, optionIndex) {
    if (state.answered || state.revealed) return;
    const buttons = [
      ...els["answer-area"].querySelectorAll(`.part-option[data-part="${partIndex}"]`)
    ];
    if (!buttons[optionIndex]) return;
    state.selectedParts[partIndex] = optionIndex;
    buttons.forEach((button, index) => {
      button.classList.toggle("is-selected", index === optionIndex);
    });
  }

  function normalizeAnswer(value) {
    return String(value ?? "")
      .replace(/\r\n?/g, "\n")
      .replace(/[，；：]/g, (char) => ({ "，": ",", "；": ";", "：": ":" }[char]))
      .split("\n")
      .map((line) => line.trim().replace(/\s+/g, " "))
      .join("\n")
      .replace(/\s*([,;])\s*/g, "$1")
      .trim()
      .toLowerCase();
  }

  function answerCandidates(value) {
    const normalized = normalizeAnswer(value);
    const noWhitespace = normalized.replace(/\s+/g, "");
    const noPunctuation = noWhitespace.replace(/[,;]+/g, "");
    return new Set([normalized, noWhitespace, noPunctuation]);
  }

  function fillAnswerIsCorrect(input, accepted) {
    const actual = answerCandidates(input);
    return accepted.some((answer) => {
      const expected = answerCandidates(answer);
      return [...expected].some((candidate) => actual.has(candidate));
    });
  }

  function submitCurrentAnswer() {
    if (state.session && state.session.exam) {
      saveExamAnswer();
      return;
    }
    if (!state.session || state.answered || state.revealed) return;
    const question = state.session.items[state.session.index];

    if (question.type === "single") {
      if (state.selectedOption === null) {
        showToast("请先选择一个答案。");
        return;
      }
      const correct = state.selectedOption === question.answer;
      markObjectiveAnswer(question, correct);
      return;
    }

    if (question.type === "fill") {
      const input = document.getElementById("answer-input");
      const value = input ? input.value : "";
      if (!normalizeAnswer(value)) {
        showToast("请先填写答案。");
        return;
      }
      const correct = fillAnswerIsCorrect(value, question.accept || []);
      markObjectiveAnswer(question, correct);
      return;
    }

    if (question.type === "reading") {
      const parts = question.parts || [];
      const missing = parts.findIndex((part, index) => state.selectedParts[index] === undefined || state.selectedParts[index] === null);
      if (missing >= 0) {
        showToast(`请先完成第 ${missing + 1} 小题的选择。`);
        return;
      }
      const correct = parts.every((part, index) => state.selectedParts[index] === part.answer);
      markObjectiveAnswer(question, correct);
      return;
    }

    if (question.type === "programfill" || question.type === "debug") {
      const inputs = [...els["answer-area"].querySelectorAll(".blank-input")];
      const items = question.type === "programfill" ? (question.spaces || []) : (question.slots || []);
      if (inputs.some((input) => !normalizeAnswer(input.value))) {
        showToast("请先填完所有空。");
        return;
      }
      const correct = inputs.every((input, index) => {
        const item = items[index] || {};
        return fillAnswerIsCorrect(input.value, item.acceptable || []);
      });
      markObjectiveAnswer(question, correct);
      return;
    }

    if (question.type === "coding") {
      revealCodingReference(question);
    }
  }

  function saveExamAnswer() {
    if (!state.session || !state.session.exam || state.session.exam.submitting) return;
    const question = state.session.items[state.session.index];
    const entry = state.session.exam.entries[state.session.index];
    const input = document.getElementById("answer-input");
    let response = "";
    let answered = false;
    let correct = null;
    let earnedPoints = 0;

    if (question.type === "single") {
      response = state.selectedOption === null ? "" : String(state.selectedOption);
      answered = state.selectedOption !== null;
      correct = state.selectedOption === null ? false : state.selectedOption === question.answer;
      earnedPoints = correct ? entry.points : 0;
    } else if (question.type === "fill") {
      response = input ? input.value : "";
      answered = Boolean(normalizeAnswer(response));
      correct = answered ? fillAnswerIsCorrect(response, question.accept || []) : false;
      earnedPoints = correct ? entry.points : 0;
    } else if (question.type === "reading") {
      const parts = question.parts || [];
      response = parts.map((part, index) => (
        state.selectedParts[index] === undefined ? null : state.selectedParts[index]
      ));
      answered = parts.length > 0 && response.every((value) => value !== null);
      const correctParts = parts.filter((part, index) => state.selectedParts[index] === part.answer).length;
      correct = parts.length > 0 && correctParts === parts.length;
      earnedPoints = parts.length ? Math.round((entry.points * correctParts) / parts.length) : 0;
    } else if (question.type === "programfill" || question.type === "debug") {
      const inputs = [...els["answer-area"].querySelectorAll(".blank-input")];
      const items = question.type === "programfill" ? (question.spaces || []) : (question.slots || []);
      response = inputs.map((blank) => blank.value);
      answered = response.some((value) => Boolean(normalizeAnswer(value)));
      const correctBlanks = inputs.filter((blank, index) => {
        const item = items[index] || {};
        return Boolean(normalizeAnswer(blank.value)) && fillAnswerIsCorrect(blank.value, item.acceptable || []);
      }).length;
      correct = inputs.length > 0 && correctBlanks === inputs.length;
      earnedPoints = inputs.length ? Math.round((entry.points * correctBlanks) / inputs.length) : 0;
    } else {
      response = input ? input.value : "";
      answered = Boolean(String(response).trim());
    }

    if (!answered) {
      const shouldSkip = window.confirm("本题尚未作答，确定跳过吗？跳过将按未作答处理。");
      if (!shouldSkip) return;
    }

    state.session.results.push({
      id: question.id,
      correct,
      response,
      answered,
      points: entry.points,
      earnedPoints,
      sectionIndex: entry.sectionIndex,
      selfScoreRatio: question.type === "coding" ? null : undefined
    });

    if (state.session.index >= state.session.items.length - 1) {
      finishSession();
      return;
    }
    state.session.index += 1;
    renderQuestion();
  }

  function markObjectiveAnswer(question, correct) {
    state.answered = true;
    const input = document.getElementById("answer-input");
    if (input) input.disabled = true;

    let response;
    if (question.type === "fill") {
      response = input ? input.value : "";
    } else if (question.type === "programfill" || question.type === "debug") {
      response = [...els["answer-area"].querySelectorAll(".blank-input")].map((blank) => blank.value);
    } else if (question.type === "reading") {
      response = [...state.selectedParts];
    }

    if (question.type === "single") {
      const options = [...els["answer-area"].querySelectorAll(".option")];
      options.forEach((button, index) => {
        button.disabled = true;
        if (index === question.answer) button.classList.add("is-correct");
        if (index === state.selectedOption && !correct) button.classList.add("is-wrong");
      });
    } else if (question.type === "reading") {
      (question.parts || []).forEach((part, partIndex) => {
        const selected = state.selectedParts[partIndex];
        els["answer-area"].querySelectorAll(`.part-option[data-part="${partIndex}"]`).forEach((button) => {
          const optionIndex = Number.parseInt(button.dataset.option, 10);
          button.disabled = true;
          if (optionIndex === part.answer) button.classList.add("is-correct");
          if (optionIndex === selected && selected !== part.answer) button.classList.add("is-wrong");
        });
      });
    } else if (question.type === "programfill" || question.type === "debug") {
      const inputs = [...els["answer-area"].querySelectorAll(".blank-input")];
      const items = question.type === "programfill" ? (question.spaces || []) : (question.slots || []);
      inputs.forEach((blank, index) => {
        const item = items[index] || {};
        blank.disabled = true;
        blank.classList.add(fillAnswerIsCorrect(blank.value, item.acceptable || []) ? "is-correct" : "is-wrong");
      });
    }

    registerResult(question, correct, response);
    showObjectiveFeedback(question, correct);
    finishQuestionActions();
  }

  function showObjectiveFeedback(question, correct) {
    els.feedback.hidden = false;
    els.feedback.className = `feedback ${correct ? "is-correct" : "is-wrong"}`;
    els.feedback.replaceChildren();

    const heading = document.createElement("strong");
    heading.textContent = correct ? "回答正确" : "回答错误";
    const explanation = document.createElement("p");
    explanation.textContent = question.explanation || "";
    els.feedback.append(heading, explanation);

    if (!correct && question.type === "fill") {
      const reference = document.createElement("p");
      reference.textContent = `可接受答案：${(question.accept || []).slice(0, 3).join(" / ")}`;
      reference.style.marginTop = "8px";
      els.feedback.appendChild(reference);
    }

    if (!correct && question.type === "reading") {
      const reference = document.createElement("p");
      reference.style.marginTop = "8px";
      reference.textContent = `正确答案：${(question.parts || []).map((part, index) => `${index + 1}.${String.fromCharCode(65 + part.answer)}`).join("  ")}`;
      els.feedback.appendChild(reference);
    }

    if (!correct && (question.type === "programfill" || question.type === "debug")) {
      const items = question.type === "programfill" ? (question.spaces || []) : (question.slots || []);
      const reference = document.createElement("p");
      reference.style.marginTop = "8px";
      reference.textContent = `参考答案：${items.map((item, index) => `${index + 1}. ${(item.acceptable || []).slice(0, 2).join(" / ")}`).join("；")}`;
      els.feedback.appendChild(reference);
      if (question.type === "debug" && question.reference) {
        const code = document.createElement("pre");
        code.textContent = question.reference;
        els.feedback.appendChild(code);
      }
    }
  }

  function revealCodingReference(question) {
    state.revealed = true;
    const input = document.getElementById("answer-input");
    if (input) input.disabled = true;
    els["submit-answer"].hidden = true;
    els.feedback.hidden = false;
    els.feedback.className = "feedback is-reference";
    els.feedback.replaceChildren();

    const heading = document.createElement("strong");
    heading.textContent = "参考实现";
    const explanation = document.createElement("p");
    explanation.textContent = question.explanation || "对照参考实现，检查循环边界、变量初值和输出格式。";
    const code = document.createElement("pre");
    code.textContent = question.reference || "";

    const check = document.createElement("div");
    check.className = "self-check";
    const correctButton = document.createElement("button");
    correctButton.type = "button";
    correctButton.className = "button button-primary";
    correctButton.dataset.self = "correct";
    correctButton.textContent = "能独立写出";
    const wrongButton = document.createElement("button");
    wrongButton.type = "button";
    wrongButton.className = "button button-secondary";
    wrongButton.dataset.self = "wrong";
    wrongButton.textContent = "仍需复习";
    check.append(correctButton, wrongButton);

    els.feedback.append(heading, explanation, code, check);
  }

  function markCodingSelfAssessment(correct) {
    if (!state.session || !state.revealed || state.selfAssessment !== null) return;
    const question = state.session.items[state.session.index];
    state.selfAssessment = correct;
    state.answered = true;

    els.feedback.querySelectorAll("[data-self]").forEach((button) => {
      button.disabled = true;
    });
    const note = document.createElement("p");
    note.style.marginTop = "12px";
    note.textContent = correct
      ? "已记为掌握。"
      : "已加入错题本，建议稍后不看答案重写一次。";
    els.feedback.appendChild(note);

    registerResult(question, correct);
    finishQuestionActions();
  }

  function registerResult(question, correct, response) {
    const result = { id: question.id, correct, response };
    state.session.results.push(result);
    updateRecord(question.id, correct);
    saveStore();
    renderHome();
  }

  function updateRecord(id, correct) {
    const previous = store.records[id] || {
      attempts: 0,
      correct: 0,
      streak: 0,
      lastCorrect: false,
      lastAt: 0
    };
    previous.attempts += 1;
    if (correct) {
      previous.correct += 1;
      previous.streak += 1;
    } else {
      previous.streak = 0;
    }
    previous.lastCorrect = correct;
    previous.lastAt = Date.now();
    store.records[id] = previous;

    const wrongSet = new Set(store.wrongIds);
    if (!correct) wrongSet.add(id);
    if (correct && previous.streak >= 2) wrongSet.delete(id);
    store.wrongIds = [...wrongSet];
  }

  function finishQuestionActions() {
    els["submit-answer"].hidden = true;
    els["next-question"].hidden = false;
    const isLast = state.session.index === state.session.items.length - 1;
    els["next-question"].textContent = isLast ? "查看本次结果 →" : "下一题 →";
    const total = state.session.items.length;
    const position = state.session.index + 1;
    els["quiz-progress-bar"].style.width = `${(position / total) * 100}%`;
  }

  function nextQuestion() {
    if (!state.session || !state.answered) return;
    if (state.session.index >= state.session.items.length - 1) {
      finishSession();
      return;
    }
    state.session.index += 1;
    renderQuestion();
  }

  function finishSession() {
    if (!state.session) return;
    if (state.session.exam) {
      finishExamSession();
      return;
    }
    stopTimer();
    const total = state.session.results.length;
    const correct = state.session.results.filter((item) => item.correct).length;
    const wrong = total - correct;
    const accuracy = total ? Math.round((correct / total) * 100) : 0;
    const duration = Math.floor((Date.now() - state.session.startedAt) / 1000);

    els["summary-correct"].textContent = String(correct);
    els["summary-wrong"].textContent = String(wrong);
    els["summary-accuracy"].textContent = `${accuracy}%`;
    els["summary-time"].textContent = formatTime(duration);
    els["exam-result-panel"].hidden = true;
    els["summary-kicker"].textContent = "本次练习完成";
    els["summary-title"].textContent = accuracy >= 80
      ? "这组题已经比较稳了"
      : wrong > 0
        ? "把刚才的错题再处理一遍"
        : "继续扩大题目覆盖";
    els["summary-subtitle"].textContent = `本次完成 ${total} 题，正确 ${correct} 题。答错的题已经加入错题本。`;

    const wrongQuestions = state.session.results
      .filter((item) => !item.correct)
      .map((item) => BANK.find((question) => question.id === item.id))
      .filter(Boolean);
    renderReviewList(els["summary-wrong-list"], wrongQuestions, "本次没有错题，可以继续挑战综合测验。");

    store.history.unshift({
      title: state.session.title,
      total,
      correct,
      accuracy,
      duration,
      completedAt: Date.now()
    });
    store.history = store.history.slice(0, 20);
    saveStore();
    showView("summary");
  }

  function completeExamResults() {
    const session = state.session;
    while (session.results.length < session.items.length) {
      const index = session.results.length;
      const question = session.items[index];
      const entry = session.exam.entries[index];
      session.results.push({
        id: question.id,
        correct: question.type === "coding" ? null : false,
        response: "",
        answered: false,
        points: entry.points,
        earnedPoints: 0,
        sectionIndex: entry.sectionIndex,
        selfScoreRatio: question.type === "coding" ? null : undefined
      });
    }
  }

  function finishExamSession() {
    const session = state.session;
    if (session.exam.finished) return;
    session.exam.finished = true;
    stopTimer();
    completeExamResults();

    const objectiveResults = session.results.filter((result) => result.selfScoreRatio === undefined);
    const correct = objectiveResults.filter((result) => result.correct).length;
    const wrong = objectiveResults.length - correct;
    const accuracy = objectiveResults.length ? Math.round((correct / objectiveResults.length) * 100) : 0;
    const duration = Math.min(
      session.exam.template.durationMinutes * 60,
      Math.floor((Date.now() - session.startedAt) / 1000)
    );
    const objectiveScore = objectiveResults.reduce((sum, result) => sum + (result.earnedPoints || 0), 0);
    const pendingPoints = session.results
      .filter((result) => result.selfScoreRatio === null)
      .reduce((sum, result) => sum + result.points, 0);

    objectiveResults.forEach((result) => updateRecord(result.id, Boolean(result.correct)));

    els["summary-correct"].textContent = String(correct);
    els["summary-wrong"].textContent = String(wrong);
    els["summary-accuracy"].textContent = `${accuracy}%`;
    els["summary-time"].textContent = formatTime(duration);
    els["summary-kicker"].textContent = "模拟测试交卷";
    els["summary-title"].textContent = "模拟测试已完成，统一复盘";
    els["summary-subtitle"].textContent = `客观题自动得分 ${objectiveScore} 分；编程题共 ${pendingPoints} 分，请在下方对照参考实现完成自评。`;
    els["exam-result-panel"].hidden = false;

    const wrongQuestions = session.results
      .filter((result) => result.correct === false)
      .map((result) => BANK.find((question) => question.id === result.id))
      .filter(Boolean);
    renderReviewList(els["summary-wrong-list"], wrongQuestions, "客观题全部正确，请在下方完成编程题自评。");

    store.history.unshift({
      id: session.exam.attemptId,
      kind: "exam",
      templateId: session.exam.template.id,
      title: session.exam.template.title,
      total: objectiveResults.length,
      correct,
      accuracy,
      duration,
      objectiveScore,
      objectiveMax: session.exam.totalPoints - pendingPoints,
      pendingPoints,
      score: objectiveScore,
      maxScore: session.exam.totalPoints,
      scorePending: pendingPoints > 0,
      completedAt: Date.now()
    });
    store.history = store.history.slice(0, 30);
    saveStore();
    renderExamResult();
    showView("summary");
  }

  function examScoreSummary() {
    const session = state.session;
    const totalScore = session.results.reduce((sum, result) => sum + (result.earnedPoints || 0), 0);
    const pendingCount = session.results.filter((result) => result.selfScoreRatio === null).length;
    const objectiveResults = session.results.filter((result) => result.selfScoreRatio === undefined);
    const objectiveScore = objectiveResults.reduce((sum, result) => sum + (result.earnedPoints || 0), 0);
    const objectiveMax = objectiveResults.reduce((sum, result) => sum + result.points, 0);
    return {
      totalScore,
      pendingCount,
      objectiveScore,
      objectiveMax,
      pendingPoints: session.exam.totalPoints - objectiveMax
    };
  }

  function renderExamResult() {
    const session = state.session;
    if (!session || !session.exam) return;
    const summary = examScoreSummary();
    els["exam-total-score"].textContent = String(summary.totalScore);
    els["exam-score-max"].textContent = String(session.exam.totalPoints);
    els["exam-score-note"].textContent = summary.pendingCount
      ? `客观题已自动计分：${summary.objectiveScore}/${summary.objectiveMax} 分。仍有 ${summary.pendingCount} 道编程题待自评，共 ${summary.pendingPoints} 分。`
      : summary.totalScore >= session.exam.template.passScore
        ? `本次总分 ${summary.totalScore} 分，已达到 ${session.exam.template.passScore} 分及格线。`
        : `本次总分 ${summary.totalScore} 分，距离 ${session.exam.template.passScore} 分及格线还差 ${session.exam.template.passScore - summary.totalScore} 分。`;

    els["exam-section-breakdown"].replaceChildren();
    session.exam.template.sections.forEach((section, sectionIndex) => {
      const results = session.results.filter((result) => result.sectionIndex === sectionIndex);
      const earned = results.reduce((sum, result) => sum + (result.earnedPoints || 0), 0);
      const max = results.reduce((sum, result) => sum + result.points, 0);
      const pending = results.filter((result) => result.selfScoreRatio === null).length;
      const row = document.createElement("div");
      row.className = "exam-breakdown-row";
      const copy = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = section.title;
      const detail = document.createElement("span");
      detail.textContent = pending ? `${pending} 题待自评` : `${section.count} 题已结算`;
      copy.append(title, detail);
      const score = document.createElement("strong");
      score.textContent = `${earned} / ${max}`;
      row.append(copy, score);
      els["exam-section-breakdown"].appendChild(row);
    });

    els["exam-selfgrade-list"].replaceChildren();
    const pendingResults = session.results
      .map((result, resultIndex) => ({ result, resultIndex }))
      .filter(({ result }) => result.selfScoreRatio === null);

    if (!pendingResults.length) {
      const finished = document.createElement("div");
      finished.className = "empty-state";
      finished.textContent = "编程题已完成自评，卷面总分已更新。";
      els["exam-selfgrade-list"].appendChild(finished);
      return;
    }

    pendingResults.forEach(({ result, resultIndex }) => {
      const question = BANK.find((item) => item.id === result.id);
      if (!question) return;
      const card = document.createElement("article");
      card.className = "exam-selfgrade-card";
      const heading = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = question.prompt;
      const points = document.createElement("span");
      points.textContent = `${result.points} 分`;
      heading.append(title, points);
      const answerState = document.createElement("p");
      answerState.textContent = result.answered
        ? "已作答。请对照参考答案判断完成程度。"
        : "本题未作答，可直接记为未完成。";
      const code = document.createElement("pre");
      code.textContent = question.reference || "";
      const explanation = document.createElement("p");
      explanation.textContent = question.explanation || "";
      const actions = document.createElement("div");
      actions.className = "exam-selfgrade-actions";
      [
        ["完整达到", 1],
        ["基本完成", 0.6],
        ["未完成", 0]
      ].forEach(([label, ratio]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.examSelfgrade = String(resultIndex);
        button.dataset.ratio = String(ratio);
        button.textContent = label;
        actions.appendChild(button);
      });
      card.append(heading, answerState, code, explanation, actions);
      els["exam-selfgrade-list"].appendChild(card);
    });
  }

  function gradeExamCoding(resultIndex, ratio) {
    if (!state.session || !state.session.exam) return;
    const result = state.session.results[resultIndex];
    if (!result || result.selfScoreRatio !== null) return;
    result.selfScoreRatio = ratio;
    result.earnedPoints = Math.round(result.points * ratio);
    result.correct = ratio === 1;
    updateRecord(result.id, result.correct);

    const historyEntry = store.history.find((entry) => entry.id === state.session.exam.attemptId);
    if (historyEntry) {
      const summary = examScoreSummary();
      historyEntry.score = summary.totalScore;
      historyEntry.scorePending = summary.pendingCount > 0;
      historyEntry.objectiveScore = summary.objectiveScore;
    }
    saveStore();
    renderExamResult();
  }

  function renderReviewList(container, questions, emptyText) {
    container.replaceChildren();
    if (!questions.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = emptyText;
      container.appendChild(empty);
      return;
    }
    questions.forEach((question) => {
      const item = document.createElement("article");
      item.className = "review-item";
      const copy = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = question.prompt;
      const detail = document.createElement("p");
      detail.textContent = `${question.category} · ${question.source} · ${typeLabel(question.type)}`;
      copy.append(title, detail);
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.reviewId = question.id;
      button.textContent = "单题重练";
      item.append(copy, button);
      container.appendChild(item);
    });
  }

  function renderWrongBook() {
    const questions = store.wrongIds
      .map((id) => BANK.find((question) => question.id === id))
      .filter(Boolean);
    els["wrong-summary"].textContent = questions.length
      ? `错题本中共有 ${questions.length} 题；连续答对两次会自动移出。`
      : "暂无错题";
    els["wrong-nav-count"].textContent = String(questions.length);
    renderReviewList(els["wrong-list"], questions, "当前没有错题。完成一组练习后，答错的题会自动出现在这里。");
  }

  function renderProgress() {
    els["mastery-list"].replaceChildren();
    const categoryStats = new Map();
    BANK.forEach((question) => {
      if (!categoryStats.has(question.category)) {
        categoryStats.set(question.category, { attempts: 0, correct: 0, total: 0 });
      }
      categoryStats.get(question.category).total += 1;
      const record = store.records[question.id];
      if (record) {
        categoryStats.get(question.category).attempts += record.attempts || 0;
        categoryStats.get(question.category).correct += record.correct || 0;
      }
    });

    [...categoryStats.entries()]
      .map(([category, data]) => ({
        category,
        ...data,
        accuracy: data.attempts ? Math.round((data.correct / data.attempts) * 100) : 0
      }))
      .sort((a, b) => {
        if (a.attempts === 0 && b.attempts > 0) return 1;
        if (a.attempts > 0 && b.attempts === 0) return -1;
        return a.accuracy - b.accuracy;
      })
      .forEach((data) => {
        const row = document.createElement("div");
        row.className = "mastery-row";
        const copy = document.createElement("div");
        copy.className = "mastery-copy";
        const name = document.createElement("span");
        name.textContent = data.category;
        const value = document.createElement("span");
        value.textContent = data.attempts ? `${data.accuracy}% · ${data.attempts} 次` : `未练 · 共 ${data.total} 题`;
        copy.append(name, value);
        const bar = document.createElement("div");
        bar.className = "mastery-bar";
        const fill = document.createElement("div");
        fill.style.width = `${data.accuracy}%`;
        bar.appendChild(fill);
        row.append(copy, bar);
        els["mastery-list"].appendChild(row);
      });

    els["history-list"].replaceChildren();
    if (!store.history.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "还没有完成的练习记录。";
      els["history-list"].appendChild(empty);
      return;
    }
    store.history.slice(0, 10).forEach((entry) => {
      const item = document.createElement("article");
      item.className = "history-item";
      const title = document.createElement("strong");
      title.textContent = entry.kind === "exam"
        ? `${entry.title} · ${entry.score}/${entry.maxScore} 分`
        : `${entry.title} · ${entry.accuracy}%`;
      const detail = document.createElement("p");
      detail.textContent = entry.kind === "exam"
        ? `${entry.scorePending ? "编程题待自评" : "已完成自评"} · ${formatTime(entry.duration)} · ${new Date(entry.completedAt).toLocaleString("zh-CN")}`
        : `${entry.correct}/${entry.total} 题 · ${formatTime(entry.duration)} · ${new Date(entry.completedAt).toLocaleString("zh-CN")}`;
      item.append(title, detail);
      els["history-list"].appendChild(item);
    });
  }

  function startFromFilter(randomize) {
    const selectedCount = els["filter-count"].value;
    const sourceQuestions = getFilteredQuestions();
    const ordered = randomize ? shuffle(sourceQuestions) : sourceQuestions;
    const questions = limitQuestions(ordered, selectedCount);
    const category = els["filter-category"].value;
    const source = els["filter-source"].value;
    const titleParts = [];
    if (category !== "all") titleParts.push(category);
    if (source !== "all") titleParts.push(source);
    const title = titleParts.length ? titleParts.join(" · ") : (randomize ? "随机练习" : "顺序练习");
    startSession(questions, title, randomize ? "random" : "ordered");
  }

  function startWrongSession(ids) {
    const questions = ids
      .map((id) => BANK.find((question) => question.id === id))
      .filter(Boolean);
    startSession(shuffle(questions), "错题复习", "wrong");
  }

  function startUnseen() {
    const questions = BANK.filter((question) => !store.records[question.id]);
    if (!questions.length) {
      showToast("所有题目都已经练过，可以选择一套整卷模拟测试。");
      showView("exam");
      return;
    }
    startSession(shuffle(questions).slice(0, 20), "未练题专项", "unseen");
  }

  function resetProgress() {
    const shouldReset = window.confirm("确定清空全部学习记录、错题本和练习历史吗？此操作不可撤销。");
    if (!shouldReset) return;
    store = structuredCloneSafe(defaultStore);
    saveStore();
    renderHome();
    renderWrongBook();
    renderProgress();
    showToast("本机学习记录已清空。");
  }

  function bindEvents() {
    document.querySelectorAll(".nav-tab").forEach((button) => {
      button.addEventListener("click", () => {
        const target = button.dataset.view;
        if (state.view === "quiz" && target !== "quiz" && !attemptLeaveQuiz()) return;
        stopTimer();
        showView(target);
      });
    });

    document.querySelector('[data-action="go-home"]').addEventListener("click", () => {
      if (state.view === "quiz" && !attemptLeaveQuiz()) return;
      stopTimer();
      showView("home");
    });

    ["filter-category", "filter-source", "filter-type", "filter-count"].forEach((id) => {
      els[id].addEventListener("change", refreshMatchCount);
    });

    document.getElementById("quick-start").addEventListener("click", () => {
      startSession(shuffle(BANK).slice(0, 10), "随机练 10 题", "random");
    });
    document.getElementById("mode-exam").addEventListener("click", () => {
      showView("exam");
    });
    document.getElementById("mode-code").addEventListener("click", () => {
      const questions = BANK.filter((question) => question.category === "程序阅读");
      startSession(shuffle(questions).slice(0, 15), "读程序专项", "code-reading");
    });
    document.getElementById("mode-unseen").addEventListener("click", startUnseen);
    document.getElementById("start-filtered").addEventListener("click", () => startFromFilter(false));
    document.getElementById("start-random-filtered").addEventListener("click", () => startFromFilter(true));
    document.getElementById("continue-wrong").addEventListener("click", () => {
      if (!store.wrongIds.length) {
        showView("wrong");
        return;
      }
      startWrongSession(store.wrongIds);
    });

    document.getElementById("exit-quiz").addEventListener("click", () => {
      if (!attemptLeaveQuiz()) return;
      stopTimer();
      showView("home");
    });

    els["answer-area"].addEventListener("click", (event) => {
      const partOption = event.target.closest(".part-option");
      if (partOption) {
        selectReadingPart(
          Number.parseInt(partOption.dataset.part, 10),
          Number.parseInt(partOption.dataset.option, 10)
        );
        return;
      }
      const option = event.target.closest(".option");
      if (option) selectOption(Number.parseInt(option.dataset.option, 10));
    });

    els.feedback.addEventListener("click", (event) => {
      const selfButton = event.target.closest("[data-self]");
      if (selfButton) markCodingSelfAssessment(selfButton.dataset.self === "correct");
    });

    els["submit-answer"].addEventListener("click", submitCurrentAnswer);
    els["next-question"].addEventListener("click", nextQuestion);

    els["exam-template-grid"].addEventListener("click", (event) => {
      const button = event.target.closest("[data-exam-id]");
      if (!button) return;
      const template = EXAM_TEMPLATES.find((item) => item.id === button.dataset.examId);
      if (!template) return;
      const shouldStart = window.confirm(
        `即将开始“${template.title}”：\n${template.durationMinutes} 分钟，满分 ${templateMaxScore(template)} 分。\n\n确定开始计时吗？`
      );
      if (shouldStart) startExam(template.id);
    });

    els["exam-selfgrade-list"].addEventListener("click", (event) => {
      const button = event.target.closest("[data-exam-selfgrade]");
      if (!button) return;
      gradeExamCoding(
        Number.parseInt(button.dataset.examSelfgrade, 10),
        Number.parseFloat(button.dataset.ratio)
      );
    });

    els["assistant-actions"].addEventListener("click", (event) => {
      const button = event.target.closest("[data-assistant-action]");
      if (button) handleAssistantAction(button.dataset.assistantAction);
    });

    els["assistant-form"].addEventListener("submit", (event) => {
      event.preventDefault();
      const question = currentQuestion();
      if (!question || (state.session && state.session.exam)) return;
      const query = els["assistant-input"].value.trim();
      if (!query) return;
      appendAssistantMessage("user", query);
      appendAssistantMessage("assistant", localAssistantAnswer(question, query));
      els["assistant-input"].value = "";
    });

    ["summary-wrong-list", "wrong-list"].forEach((id) => {
      els[id].addEventListener("click", (event) => {
        const button = event.target.closest("[data-review-id]");
        if (!button) return;
        const question = BANK.find((item) => item.id === button.dataset.reviewId);
        if (question) startSession([question], "单题复习", "review");
      });
    });

    document.getElementById("start-wrong-book").addEventListener("click", () => startWrongSession(store.wrongIds));
    document.getElementById("retry-wrong").addEventListener("click", () => {
      if (!state.session) return;
      const ids = state.session.results
        .filter((result) => result.correct === false || (result.selfScoreRatio !== null && result.selfScoreRatio !== undefined && result.selfScoreRatio < 1))
        .map((result) => result.id);
      startWrongSession(ids);
    });
    document.getElementById("summary-home").addEventListener("click", () => showView("home"));
    document.getElementById("reset-progress").addEventListener("click", resetProgress);

    els["category-grid"].addEventListener("click", (event) => {
      const card = event.target.closest("[data-category]");
      if (!card) return;
      const questions = BANK.filter((question) => question.category === card.dataset.category);
      startSession(shuffle(questions).slice(0, Math.min(20, questions.length)), `${card.dataset.category}专项`, "category");
    });

    document.addEventListener("keydown", (event) => {
      if (state.view !== "quiz" || !state.session || state.answered || state.revealed) return;
      if (event.target.closest && event.target.closest(".ai-assistant")) return;
      const current = state.session.items[state.session.index];
      const activeTag = document.activeElement ? document.activeElement.tagName : "";
      if (current.type === "single" && ["1", "2", "3", "4"].includes(event.key)) {
        event.preventDefault();
        selectOption(Number.parseInt(event.key, 10) - 1);
      }
      if (event.key === "Enter" && current.type !== "coding") {
        event.preventDefault();
        submitCurrentAnswer();
      }
      if (event.key === "Enter" && current.type === "coding" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        submitCurrentAnswer();
      }
      if (activeTag === "TEXTAREA" && event.key === "Enter" && !event.ctrlKey && !event.metaKey) {
        event.stopPropagation();
      }
    });
  }

  function init() {
    cacheElements();
    if (!BANK.length) {
      document.body.textContent = "题库加载失败：questions.js 中没有可用题目。";
      return;
    }
    populateFilters();
    bindEvents();
    renderHome();
    renderExamOptions();
    renderWrongBook();
    renderProgress();
    registerServiceWorker();
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    if (window.location.protocol === "file:") return;
    try {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    } catch (error) {
      // 非安全上下文（如局域网 http）下无法注册，忽略即可。
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
