// Schema nội dung — xem docs/superpowers/specs/2026-11-29-eng-major-design.md §5.2

export type Track = "ai" | "ds" | "quant";
export type Level = "B1" | "B2" | "C1";

/** A: nhúng nguyên văn (giấy phép mở) · B: trích ngắn + link · C: chỉ link. Xem docs/research/sources.md */
export type Usage = "A" | "B" | "C";

export interface SourceInfo {
  url: string;
  title: string;
  author: string;
  license: string;
  usage: Usage;
  /** ISO date, ví dụ "2026-11-29" */
  retrievedAt: string;
  /** Ghi chú thêm: phiên bản, revision id, phần được trích */
  note?: string;
}

export interface Term {
  id: string;
  term: string;
  pos: "noun" | "verb" | "adjective" | "adverb" | "phrase";
  ipa?: string;
  definitionEn: string;
  meaningVi: string;
  /** Câu chứa thuật ngữ, phải có nguyên văn trong Passage.text */
  exampleSentence: string;
  kind: "technical" | "academic" | "general";
}

interface QuestionBase {
  id: string;
  prompt: string;
  explanationVi: string;
  /** Đoạn trong Passage.text chứng minh đáp án */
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
}

export interface MatchTermQuestion extends QuestionBase {
  type: "match-term";
  pairs: { term: string; definition: string }[];
  answer?: never;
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

export interface Passage {
  id: string;
  title: string;
  track: Track;
  level: Level;
  source: SourceInfo;
  /** Markdown. Rỗng nếu usage = "C" */
  text: string;
  glossary: Term[];
  questions: Question[];
  conceptNote: { vi: string; keyIdeas: string[] };
  prerequisites?: string[];
}
