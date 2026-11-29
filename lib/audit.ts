import type { Lesson, LessonOutline, Module, Question } from "./content-types";

export const MAX_WORDS_USAGE_B = 120;
export const MIN_READINGS = 3;
export const QUIZ_RANGE = [6, 8] as const;

export const normalize = (s: string) =>
  s
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, " ")
    .trim();
const wordCount = (s: string) => normalize(s).split(" ").filter(Boolean).length;

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Mẫu khớp một thuật ngữ kèm biến thể đơn giản: số nhiều, quá khứ, -ing, y → ies */
export function termSource(term: string): string {
  return escapeRe(term).replace(/y$/, "(?:y|ie)") + "(?:s|es|d|ed|ing)?";
}

export function termPattern(term: string, flags = ""): RegExp {
  return new RegExp(`\\b${termSource(term)}\\b`, flags);
}

/** Đáp án ngắn (≤ 3 từ: số, tên riêng, thuật ngữ) không cần so độ dài. */
export const SHORT_CHOICE_WORDS = 3;
/** Đáp án đúng không được dài hơn trung bình phương án sai quá 35%. */
export const MAX_CORRECT_TO_DISTRACTOR = 1.35;
/** Phương án sai ngắn nhất phải dài ít nhất 60% đáp án đúng. */
export const MIN_DISTRACTOR_TO_CORRECT = 0.6;

/**
 * Kiểm tra cấu trúc câu trắc nghiệm theo kiểu IELTS: đúng 4 phương án, không trùng,
 * và độ dài cân bằng để người học không đoán được đáp án nhờ "câu dài nhất".
 */
export function choiceBalanceProblems(choices: string[], answer: number): string[] {
  const out: string[] = [];
  if (choices.length !== 4) out.push(`needs exactly 4 choices (has ${choices.length})`);
  if (new Set(choices.map((c) => normalize(c).toLowerCase())).size !== choices.length) out.push("duplicate choices");
  const words = choices.map(wordCount);
  const correct = words[answer];
  const others = words.filter((_, i) => i !== answer);
  if (correct > SHORT_CHOICE_WORDS && others.length) {
    const mean = others.reduce((a, b) => a + b, 0) / others.length;
    if (correct > MAX_CORRECT_TO_DISTRACTOR * mean) out.push(`correct choice is much longer than the distractors (${correct} vs mean ${mean.toFixed(1)} words)`);
    if (Math.min(...others) < MIN_DISTRACTOR_TO_CORRECT * correct) out.push(`a distractor is much shorter than the correct choice`);
  }
  return out;
}

function auditQuestion(q: Question, at: string, corpus: string, errors: string[]) {
  if (!q.id) errors.push(`${at} question without id`);
  if (!q.prompt) errors.push(`${at} question ${q.id}: missing prompt`);
  if (!q.explanationVi) errors.push(`${at} question ${q.id}: missing explanationVi`);
  if (!q.evidence || !corpus.includes(normalize(q.evidence))) {
    errors.push(`${at} question ${q.id}: evidence not found in readings`);
  }
  if (q.type === "multiple-choice") {
    if (q.answer < 0 || q.answer >= q.choices.length) errors.push(`${at} question ${q.id}: answer index out of range`);
    for (const msg of choiceBalanceProblems(q.choices, q.answer)) errors.push(`${at} question ${q.id}: ${msg}`);
  }
  if (q.type === "cloze" && !q.prompt.includes("____")) {
    errors.push(`${at} question ${q.id}: cloze prompt needs ____`);
  }
  if (q.type === "match-term" && q.pairs.length < 2) {
    errors.push(`${at} question ${q.id}: match-term needs at least 2 pairs`);
  }
}

/** Kiểm nội dung trước build. Trả về danh sách lỗi; rỗng = hợp lệ. */
export function auditCurriculum(
  modules: Module[],
  outline: LessonOutline[],
  lessons: Lesson[],
): string[] {
  const errors: string[] = [];
  const moduleIds = new Set(modules.map((m) => m.id));
  const outlineById = new Map<string, LessonOutline>();
  const numbers = new Set<number>();

  for (const o of outline) {
    if (outlineById.has(o.id)) errors.push(`[${o.id}] duplicate lesson id in outline`);
    outlineById.set(o.id, o);
    if (numbers.has(o.number)) errors.push(`[${o.id}] duplicate lesson number ${o.number}`);
    numbers.add(o.number);
    if (!moduleIds.has(o.moduleId)) errors.push(`[${o.id}] unknown module ${o.moduleId}`);
  }

  const seenLessons = new Set<string>();
  for (const l of lessons) {
    const at = `[${l.id}]`;
    if (seenLessons.has(l.id)) errors.push(`${at} duplicate lesson`);
    seenLessons.add(l.id);
    const o = outlineById.get(l.id);
    if (!o) errors.push(`${at} lesson not in outline`);
    else if (o.number !== l.number || o.moduleId !== l.moduleId) {
      errors.push(`${at} number/module differs from outline`);
    }

    for (const p of l.prerequisites) {
      const po = outlineById.get(p);
      if (!po) errors.push(`${at} unknown prerequisite ${p}`);
      else if (po.number >= l.number) errors.push(`${at} prerequisite ${p} must come earlier`);
    }

    if (l.readings.length < MIN_READINGS) {
      errors.push(`${at} needs at least ${MIN_READINGS} readings (has ${l.readings.length})`);
    }
    const readingIds = new Set<string>();
    for (const r of l.readings) {
      const rat = `${at}{${r.id}}`;
      if (readingIds.has(r.id)) errors.push(`${rat} duplicate reading id`);
      readingIds.add(r.id);
      const s = r.source;
      for (const key of ["url", "title", "author", "license", "retrievedAt"] as const) {
        if (!s?.[key]) errors.push(`${rat} source.${key} missing${key === "license" ? " (license required)" : ""}`);
      }
      const text = normalize(r.text);
      if (s.usage === "C") errors.push(`${rat} usage C cannot be a reading (link only)`);
      if (!text) errors.push(`${rat} empty text`);
      if (s.usage === "B" && wordCount(text) > MAX_WORDS_USAGE_B) {
        errors.push(`${rat} usage B text too long: ${wordCount(text)} > ${MAX_WORDS_USAGE_B} words`);
      }
      for (const q of r.guided) auditQuestion(q, rat, text, errors);
    }

    const corpus = l.readings.map((r) => normalize(r.text)).join(" \u0000 ");
    const qids = new Set<string>();
    for (const q of [...l.warmup, ...l.quiz, ...l.readings.flatMap((r) => r.guided)]) {
      if (qids.has(q.id)) errors.push(`${at} duplicate question id ${q.id}`);
      qids.add(q.id);
    }
    for (const q of l.warmup) auditQuestion(q, `${at}(warmup)`, corpus, errors);
    for (const q of l.quiz) auditQuestion(q, `${at}(quiz)`, corpus, errors);
    if (l.quiz.length < QUIZ_RANGE[0] || l.quiz.length > QUIZ_RANGE[1]) {
      errors.push(`${at} quiz should have ${QUIZ_RANGE[0]}-${QUIZ_RANGE[1]} questions (has ${l.quiz.length})`);
    }

    const termIds = new Set<string>();
    for (const t of l.glossary) {
      if (termIds.has(t.id)) errors.push(`${at} duplicate term id ${t.id}`);
      termIds.add(t.id);
      if (!corpus.includes(normalize(t.exampleSentence))) {
        errors.push(`${at} term ${t.id}: exampleSentence not found in readings`);
      }
      if (!termPattern(t.term, "i").test(normalize(t.exampleSentence))) {
        errors.push(`${at} term ${t.id}: exampleSentence does not contain the term`);
      }
      if (!t.meaningVi || !t.definitionEn) errors.push(`${at} term ${t.id}: missing meaning`);
    }
    for (const ex of l.readingSkillDetail.examples) {
      if (!corpus.includes(normalize(ex))) errors.push(`${at} reading-skill example not found in readings`);
    }
    if (!l.lecture.en || !l.lecture.vi) errors.push(`${at} lecture needs both en and vi`);
    if (l.objectivesVi.length === 0) errors.push(`${at} missing objectives`);
  }
  return errors;
}
