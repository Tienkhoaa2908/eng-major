import type { Passage } from "./content-types";

export const MAX_WORDS_USAGE_B = 120;

const normalize = (s: string) => s.replace(/\s+/g, " ").trim();
const wordCount = (s: string) => normalize(s).split(" ").filter(Boolean).length;

/** Kiểm nội dung trước build. Trả về danh sách lỗi; rỗng = hợp lệ. */
export function auditPassages(passages: Passage[]): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();

  for (const p of passages) {
    const at = `[${p.id || "<no id>"}]`;
    if (!p.id) errors.push(`${at} missing id`);
    if (seen.has(p.id)) errors.push(`${at} duplicate passage id`);
    seen.add(p.id);
    if (!p.title) errors.push(`${at} missing title`);

    const s = p.source;
    for (const key of ["url", "title", "author", "license", "retrievedAt"] as const) {
      if (!s?.[key]) errors.push(`${at} source.${key} missing${key === "license" ? " (license required)" : ""}`);
    }

    const text = normalize(p.text ?? "");
    if (s?.usage === "C" && text) errors.push(`${at} usage C must link only, text must be empty`);
    if (s?.usage === "B" && wordCount(text) > MAX_WORDS_USAGE_B) {
      errors.push(`${at} usage B text too long: ${wordCount(text)} > ${MAX_WORDS_USAGE_B} words`);
    }

    const ids = new Set<string>();
    for (const t of p.glossary ?? []) {
      if (ids.has(t.id)) errors.push(`${at} duplicate term id ${t.id}`);
      ids.add(t.id);
      if (!text.includes(normalize(t.exampleSentence))) {
        errors.push(`${at} term ${t.id}: exampleSentence not found in text`);
      }
    }

    const qids = new Set<string>();
    for (const q of p.questions ?? []) {
      if (qids.has(q.id)) errors.push(`${at} duplicate question id ${q.id}`);
      qids.add(q.id);
      if (!text.includes(normalize(q.evidence))) {
        errors.push(`${at} question ${q.id}: evidence not found in text`);
      }
      if (q.type === "multiple-choice" && (q.answer < 0 || q.answer >= q.choices.length)) {
        errors.push(`${at} question ${q.id}: answer index out of range`);
      }
      if (!q.explanationVi) errors.push(`${at} question ${q.id}: missing explanationVi`);
    }

    if (!p.conceptNote?.vi) errors.push(`${at} missing conceptNote.vi`);
  }
  return errors;
}
