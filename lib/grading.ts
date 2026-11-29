import type { Question } from "./content-types";

/** Câu trả lời của người học cho từng dạng câu hỏi */
export type Response =
  | { type: "multiple-choice"; choice: number }
  | { type: "true-false-not-given"; value: "true" | "false" | "not-given" }
  | { type: "cloze"; text: string }
  | { type: "match-term"; mapping: Record<string, string> }
  | { type: "short-summary"; selfGrade: boolean };

const clean = (s: string) =>
  s
    .toLowerCase()
    .replace(/[‐-―]/g, "-")
    .replace(/[^\p{L}\p{N}\- ]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

export function gradeQuestion(q: Question, r: Response): boolean {
  if (q.type !== r.type) return false;
  switch (q.type) {
    case "multiple-choice":
      return (r as Extract<Response, { type: "multiple-choice" }>).choice === q.answer;
    case "true-false-not-given":
      return (r as Extract<Response, { type: "true-false-not-given" }>).value === q.answer;
    case "cloze": {
      const given = clean((r as Extract<Response, { type: "cloze" }>).text);
      if (!given) return false;
      return [q.answer, ...(q.accept ?? [])].some((a) => clean(a) === given);
    }
    case "match-term": {
      const mapping = (r as Extract<Response, { type: "match-term" }>).mapping;
      return q.pairs.every((p) => mapping[p.term] === p.definition);
    }
    case "short-summary":
      return (r as Extract<Response, { type: "short-summary" }>).selfGrade;
  }
}

/** Xáo trộn có seed để kết quả lặp lại được (kiểm tra module, xáo đáp án) */
export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const out = [...items];
  let s = seed >>> 0 || 1;
  const rand = () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
