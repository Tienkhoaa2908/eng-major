// Schema nội dung — docs/superpowers/specs/2026-11-29-learning-system-design.md

export type Domain = "ds" | "ai" | "quant";
export type Level = "B1" | "B2" | "C1";

/** A: nhúng nguyên văn (giấy phép mở) · B: trích ngắn + link · C: chỉ link. Xem docs/research/sources.md */
export type Usage = "A" | "B" | "C";

export interface Bilingual {
  en: string;
  vi: string;
}

export interface SourceInfo {
  url: string;
  title: string;
  author: string;
  license: string;
  usage: Usage;
  /** ISO date, ví dụ "2026-11-29" */
  retrievedAt: string;
  /** Phiên bản, revision id, phần được trích */
  note?: string;
}

export interface Term {
  id: string;
  term: string;
  pos: "noun" | "verb" | "adjective" | "adverb" | "phrase";
  definitionEn: string;
  meaningVi: string;
  /** Câu chứa thuật ngữ, phải có nguyên văn trong một reading của bài */
  exampleSentence: string;
  kind: "technical" | "academic" | "general";
}

interface QuestionBase {
  id: string;
  prompt: string;
  explanationVi: string;
  /** Đoạn nguyên văn trong reading chứng minh đáp án */
  evidence: string;
}

export interface MultipleChoiceQuestion extends QuestionBase {
  type: "multiple-choice";
  choices: string[];
  /** index trong choices */
  answer: number;
}

export interface TrueFalseNotGivenQuestion extends QuestionBase {
  type: "true-false-not-given";
  answer: "true" | "false" | "not-given";
}

export interface ClozeQuestion extends QuestionBase {
  type: "cloze";
  /** prompt chứa "____" ở chỗ cần điền */
  answer: string;
  /** Các đáp án khác cũng chấp nhận */
  accept?: string[];
}

export interface MatchTermQuestion extends QuestionBase {
  type: "match-term";
  pairs: { term: string; definition: string }[];
}

export interface ShortSummaryQuestion extends QuestionBase {
  type: "short-summary";
  /** Bài mẫu để người học tự đối chiếu */
  answer: string;
}

export type Question =
  | MultipleChoiceQuestion
  | TrueFalseNotGivenQuestion
  | ClozeQuestion
  | MatchTermQuestion
  | ShortSummaryQuestion;

export interface Reading {
  id: string;
  title: string;
  level: Level;
  source: SourceInfo;
  /** Markdown; đoạn trích nguyên văn */
  text: string;
  /** Câu hỏi dẫn dắt ngay sau đoạn đọc */
  guided: Question[];
}

export interface Module {
  id: string;
  number: number;
  part: 1 | 2 | 3 | 4;
  domain: Domain;
  title: Bilingual;
  summaryVi: string;
}

/** Khung chương trình: có cho cả 60 bài, kể cả bài chưa soạn */
export interface LessonOutline {
  id: string;
  number: number;
  moduleId: string;
  title: Bilingual;
  readingSkill: string;
}

export interface Lesson extends LessonOutline {
  objectivesVi: string[];
  prerequisites: string[];
  readingSkillDetail: {
    explanationVi: string;
    /** Ví dụ nguyên văn lấy từ readings */
    examples: string[];
  };
  /** Câu đoán trước khi đọc, không tính điểm */
  warmup: Question[];
  readings: Reading[];
  /** Markdown + KaTeX */
  lecture: Bilingual;
  quiz: Question[];
  glossary: Term[];
}
