"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "questions.js"), "utf8");
const context = { window: {} };
vm.runInNewContext(source, context, { filename: "questions.js" });
vm.runInNewContext(
  fs.readFileSync(path.join(root, "exams.js"), "utf8"),
  context,
  { filename: "exams.js" }
);

const bank = context.window.C_LANGUAGE_QUIZ_BANK;
const exams = context.window.C_LANGUAGE_EXAM_TEMPLATES;
const errors = [];
const ids = new Set();
const categories = new Set();
const allowedTypes = new Set(["single", "fill", "coding", "reading", "programfill", "debug"]);

if (!Array.isArray(bank) || bank.length !== 202) {
  errors.push(`题库应恰好包含 202 道题，实际为 ${Array.isArray(bank) ? bank.length : "非数组"}。`);
}

for (const [index, question] of bank.entries()) {
  const label = question.id || `第 ${index + 1} 题`;
  if (!question.id) errors.push(`${label} 缺少 id。`);
  if (ids.has(question.id)) errors.push(`${label} 的 id 重复。`);
  ids.add(question.id);

  if (!question.category) errors.push(`${label} 缺少 category。`);
  categories.add(question.category);
  if (!question.source) errors.push(`${label} 缺少 source。`);
  if (!question.prompt) errors.push(`${label} 缺少 prompt。`);
  if (!question.explanation) errors.push(`${label} 缺少 explanation。`);
  if (!allowedTypes.has(question.type)) errors.push(`${label} 的 type 非法。`);
  if (![1, 2, 3].includes(question.difficulty)) errors.push(`${label} 的 difficulty 应为 1、2 或 3。`);

  if (question.type === "single") {
    if (!Array.isArray(question.options) || question.options.length < 2) {
      errors.push(`${label} 的选择题至少需要两个选项。`);
    }
    if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer >= question.options.length) {
      errors.push(`${label} 的选择题答案下标越界。`);
    }
  }

  if (question.type === "fill") {
    if (!Array.isArray(question.accept) || !question.accept.length) {
      errors.push(`${label} 的填空题缺少可接受答案。`);
    }
  }

  if (question.type === "coding" && !question.reference) {
    errors.push(`${label} 的编程题缺少参考实现。`);
  }

  if (question.type === "reading") {
    if (!question.code) errors.push(`${label} 的阅读题缺少 code。`);
    if (!Array.isArray(question.parts) || !question.parts.length) {
      errors.push(`${label} 的阅读题缺少 parts。`);
    } else {
      question.parts.forEach((part, partIndex) => {
        const partLabel = `${label} 的第 ${partIndex + 1} 小题`;
        if (!part.prompt) errors.push(`${partLabel} 缺少 prompt。`);
        if (!Array.isArray(part.options) || part.options.length < 2) {
          errors.push(`${partLabel} 至少需要两个选项。`);
        }
        if (!Number.isInteger(part.answer) || part.answer < 0 || part.answer >= (part.options || []).length) {
          errors.push(`${partLabel} 的答案下标越界。`);
        }
      });
    }
  }

  if (question.type === "programfill") {
    const blankCount = ((question.code || "").match(/【\?】/g) || []).length;
    if (!blankCount) errors.push(`${label} 的代码中没有【?】标记。`);
    if (!Array.isArray(question.spaces) || question.spaces.length !== blankCount) {
      errors.push(`${label} 的【?】数量与 spaces 数量不一致。`);
    }
    (question.spaces || []).forEach((space, spaceIndex) => {
      const spaceLabel = `${label} 的第 ${spaceIndex + 1} 空`;
      if (!space.label) errors.push(`${spaceLabel} 缺少 label。`);
      if (!Array.isArray(space.acceptable) || !space.acceptable.length) {
        errors.push(`${spaceLabel} 缺少可接受答案。`);
      }
    });
  }

  if (question.type === "debug") {
    const foundCount = ((question.code || "").match(/FOUND/g) || []).length;
    if (!foundCount) errors.push(`${label} 的代码中没有 FOUND 标记。`);
    if (!Array.isArray(question.slots) || question.slots.length !== foundCount) {
      errors.push(`${label} 的 FOUND 数量与 slots 数量不一致。`);
    }
    (question.slots || []).forEach((slot, slotIndex) => {
      const slotLabel = `${label} 的第 ${slotIndex + 1} 处`;
      if (!slot.label) errors.push(`${slotLabel} 缺少 label。`);
      if (!slot.original) errors.push(`${slotLabel} 缺少 original。`);
      if (!Array.isArray(slot.acceptable) || !slot.acceptable.length) {
        errors.push(`${slotLabel} 缺少可接受答案。`);
      }
    });
    if (!question.reference) errors.push(`${label} 的改错题缺少 reference。`);
  }
}

if (categories.size < 8) {
  errors.push("知识点分类数量不足，题库覆盖度不够。");
}

const examIds = new Set();
if (!Array.isArray(exams) || exams.length !== 10) {
  errors.push(`模拟测试卷型应恰好包含 10 套，实际为 ${Array.isArray(exams) ? exams.length : "非数组"}。`);
}

const knownKinds = new Set(["judge", "choice", "fill", "reading", "programfill", "debug", "coding"]);

function sectionPoints(section) {
  if (Array.isArray(section.points)) return section.points;
  return Array.from({ length: section.count }, () => section.points);
}

function isJudge(question) {
  return question.type === "single"
    && Array.isArray(question.options)
    && question.options.length === 2
    && question.options[0] === "正确"
    && question.options[1] === "错误";
}

function matchesKind(question, kind) {
  if (kind === "judge") return isJudge(question);
  if (kind === "choice") return question.type === "single" && !isJudge(question);
  if (kind === "fill") return question.type === "fill" && question.category !== "程序阅读";
  if (kind === "reading") return question.type === "reading";
  if (kind === "programfill") return question.type === "programfill";
  if (kind === "debug") return question.type === "debug";
  if (kind === "coding") return question.type === "coding" && question.category !== "程序改错";
  return false;
}

for (const exam of exams || []) {
  if (examIds.has(exam.id)) errors.push(`模拟卷 id 重复：${exam.id}`);
  examIds.add(exam.id);
  if (!exam.title || !exam.durationMinutes || !Array.isArray(exam.sections)) {
    errors.push(`模拟卷 ${exam.id || "(未命名)"} 信息不完整。`);
    continue;
  }
  const total = exam.sections.reduce((sum, section) => {
    if (!knownKinds.has(section.kind)) {
      errors.push(`模拟卷 ${exam.id} 的“${section.title}”使用了未知题型 ${section.kind}。`);
    }
    const points = sectionPoints(section);
    if (points.length !== section.count) {
      errors.push(`模拟卷 ${exam.id} 的“${section.title}”分值数量与题量不一致。`);
    }
    return sum + points.reduce((sectionSum, value) => sectionSum + value, 0);
  }, 0);
  if (total !== 100) errors.push(`模拟卷 ${exam.id} 总分应为 100，实际为 ${total}。`);
  for (const section of exam.sections) {
    const available = bank.filter((question) => matchesKind(question, section.kind)).length;
    if (available < section.count) {
      errors.push(`模拟卷 ${exam.id} 的“${section.title}”需要 ${section.count} 题，但题库只有 ${available} 题。`);
    }
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`题库校验通过：${bank.length} 道题，${categories.size} 个知识点分类。`);
