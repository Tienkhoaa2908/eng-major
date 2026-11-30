// Trò chơi ôn từ — logic thuần, không phụ thuộc React (test ở tests/games.test.ts).
// Trò chơi chỉ để luyện thêm: không ghi vào lịch FSRS.

import type { Lesson } from "./content-types";
import type { SavedTerm } from "./progress";
import { termKey } from "./progress";

export interface GameItem {
  key: string;
  term: string;
  meaningVi: string;
  definitionEn: string;
  sentence: string;
  lessonId?: string;
  moduleId?: string;
}

export type GameId = "match" | "penalty" | "reveal" | "missing" | "cloze";

export interface GameInfo {
  id: GameId;
  name: string;
  blurb: string;
  /** Số mục tối thiểu trong nguồn ôn (đích) */
  minTargets: number;
  /** Số mục tối thiểu trong kho đáp án nhiễu */
  minPool: number;
}

export const GAMES: GameInfo[] = [
  { id: "match", name: "Ghép cặp", blurb: "Nối thuật ngữ với nghĩa tiếng Việt nhanh nhất có thể.", minTargets: 3, minPool: 3 },
  { id: "penalty", name: "Sút penalty", blurb: "10 cú sút, mỗi cú là một câu 4 đáp án. Đúng liên tiếp được thưởng chuỗi.", minTargets: 1, minPool: 4 },
  { id: "reveal", name: "Lật chữ", blurb: "Chữ cái hiện dần — đoán nghĩa càng sớm càng nhiều điểm.", minTargets: 1, minPool: 4 },
  { id: "missing", name: "Cái gì biến mất?", blurb: "Nhớ 4 thuật ngữ trong 6 giây, rồi tìm từ đã biến mất.", minTargets: 1, minPool: 7 },
  { id: "cloze", name: "Điền vào câu", blurb: "Gõ thuật ngữ vào đúng câu gốc trong bài đọc.", minTargets: 1, minPool: 1 },
];

export const ROUNDS = 10;
export const MATCH_PAIRS = 6;

/* ---------- Nguồn từ ---------- */

export function itemsFromLessons(lessons: Pick<Lesson, "id" | "moduleId" | "glossary">[]): GameItem[] {
  const out = new Map<string, GameItem>();
  for (const l of lessons)
    for (const g of l.glossary) {
      const key = termKey(g.term);
      if (out.has(key)) continue;
      out.set(key, {
        key,
        term: g.term,
        meaningVi: g.meaningVi,
        definitionEn: g.definitionEn,
        sentence: g.exampleSentence,
        lessonId: l.id,
        moduleId: l.moduleId,
      });
    }
  return [...out.values()];
}

export function itemsFromSaved(terms: SavedTerm[], moduleOfLesson: Record<string, string>): GameItem[] {
  return terms
    .filter((t) => t.term && (t.meaningVi || t.definitionEn))
    .map((t) => ({
      key: t.key,
      term: t.term,
      meaningVi: t.meaningVi || t.definitionEn,
      definitionEn: t.definitionEn,
      sentence: t.sentence,
      lessonId: t.lessonId,
      moduleId: t.lessonId ? moduleOfLesson[t.lessonId] : undefined,
    }));
}

/* ---------- Ngẫu nhiên có seed ---------- */

export type Rng = () => number;

export function makeRng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(arr: readonly T[], rng: Rng): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Lấy n mục đích; nếu nguồn ít hơn n thì lặp lại theo vòng (đã xáo) */
export function pickTargets(items: GameItem[], n: number, rng: Rng): GameItem[] {
  if (items.length === 0) return [];
  const out: GameItem[] = [];
  while (out.length < n) out.push(...shuffle(items, rng));
  return out.slice(0, n);
}

/* ---------- Đáp án nhiễu kiểu IELTS ---------- */

const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");

export type ChoiceField = "term" | "meaningVi";

/**
 * Nghĩa tiếng Việt dùng làm đáp án: bỏ phần ngoặc chỉ toàn chữ Latin như "(prior)", "(CDF)"
 * vì nó lộ thuật ngữ tiếng Anh. Giữ ngoặc tiếng Việt như "(để so sánh)".
 */
export function viChoiceText(s: string): string {
  const out = s
    .replace(/\s*\(([^()]*)\)/g, (m, inner: string) => (/^[\x20-\x7E]+$/.test(inner) ? "" : m))
    .replace(/\s{2,}/g, " ")
    .trim();
  return out || s;
}

const display = (it: GameItem, field: ChoiceField) => (field === "meaningVi" ? viChoiceText(it.meaningVi) : it.term);

/**
 * Chọn n đáp án nhiễu hợp lý: ưu tiên cùng module (cùng chủ đề) và độ dài gần với đáp án đúng,
 * để đáp án đúng không lộ vì dài/ngắn hơn hẳn. Không trùng nhau, không trùng đáp án đúng.
 */
export function pickDistractors(target: GameItem, pool: GameItem[], n: number, field: ChoiceField, rng: Rng, exclude: string[] = []): string[] {
  const tv = display(target, field);
  const seen = new Set([norm(tv), ...exclude.map(norm)]);
  const scored: { v: string; s: number }[] = [];
  for (const it of pool) {
    if (it.key === target.key) continue;
    if (!it[field]) continue;
    const v = display(it, field);
    const k = norm(v);
    if (seen.has(k)) continue;
    seen.add(k);
    const lenGap = Math.abs(v.length - tv.length) / Math.max(tv.length, 1);
    const topic = target.moduleId && it.moduleId === target.moduleId ? 0 : 0.35;
    scored.push({ v, s: lenGap + topic + rng() * 0.3 });
  }
  scored.sort((a, b) => a.s - b.s);
  return scored.slice(0, n).map((x) => x.v);
}

export interface ChoiceRound {
  item: GameItem;
  choices: string[];
  answer: number;
}

export function makeChoiceRound(item: GameItem, pool: GameItem[], field: ChoiceField, rng: Rng, n = 4, exclude: string[] = []): ChoiceRound {
  const right = display(item, field);
  const choices = shuffle([right, ...pickDistractors(item, pool, n - 1, field, rng, exclude)], rng);
  return { item, choices, answer: choices.indexOf(right) };
}

/* ---------- Câu điền từ ---------- */

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Regex khớp thuật ngữ và các biến thể s/es/d/ed/ing, y→ie (giống quy tắc audit) */
export function termPattern(term: string): RegExp {
  const t = term.trim();
  const base = /y$/i.test(t) ? `${esc(t.slice(0, -1))}(?:y|ie)` : esc(t);
  return new RegExp(`(?<![A-Za-z])${base}(?:s|es|d|ed|ing)?(?![A-Za-z])`, "i");
}

export interface BlankedSentence {
  before: string;
  after: string;
  /** Dạng xuất hiện trong câu, ví dụ "volatilities" */
  form: string;
}

export function blankSentence(sentence: string, term: string): BlankedSentence | null {
  const m = termPattern(term).exec(sentence);
  if (!m) return null;
  return { before: sentence.slice(0, m.index), after: sentence.slice(m.index + m[0].length), form: m[0] };
}

/** Che thuật ngữ trong định nghĩa để không lộ đáp án */
export function maskTerm(text: string, term: string): string {
  return text.replace(new RegExp(termPattern(term).source, "gi"), "___");
}

const normAnswer = (s: string) => s.trim().toLowerCase().replace(/[‐-―-]/g, "-").replace(/\s+/g, " ");

export function levenshtein(a: string, b: string): number {
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
      diag = tmp;
    }
  }
  return prev[b.length];
}

export type TypedVerdict = "right" | "typo" | "wrong";

/** Đúng nếu khớp thuật ngữ hoặc dạng trong câu; sai 1 ký tự với từ ≥ 6 chữ được tính là lỗi gõ (vẫn đúng) */
export function checkTyped(input: string, term: string, form?: string): TypedVerdict {
  const x = normAnswer(input);
  if (!x) return "wrong";
  const targets = [term, form].filter(Boolean).map((s) => normAnswer(s!));
  if (targets.includes(x)) return "right";
  if (targets.some((t) => t.length >= 6 && levenshtein(x, t) <= 1)) return "typo";
  return "wrong";
}

/* ---------- Điểm ---------- */

/** Điểm một câu trắc nghiệm: 100 + thưởng chuỗi 20/câu đúng liên tiếp, tối đa +100 (giống Quizizz) */
export function streakPoints(streakBefore: number): number {
  return 100 + Math.min(streakBefore, 5) * 20;
}

/** Lật chữ: đoán khi mới lộ ít chữ được nhiều điểm (100 → 30); mỗi lần chọn sai giảm một nửa */
export function revealPoints(shown: number, total: number, wrongTries: number): number {
  const frac = total > 0 ? Math.min(shown / total, 1) : 1;
  return Math.round((100 - 70 * frac) / 2 ** wrongTries);
}

/** Điền vào câu: 100 không gợi ý, 70 sau gợi ý nghĩa, 40 sau gợi ý chữ đầu */
export function clozePoints(hintsUsed: number): number {
  return [100, 70, 40][Math.min(hintsUsed, 2)];
}

/** Hiện thuật ngữ với `shown` chữ cái đầu, phần còn lại là "_"; khoảng trắng và dấu giữ nguyên */
export function revealMask(term: string, shown: number): string {
  let k = 0;
  return [...term]
    .map((ch) => {
      if (!/[A-Za-z0-9]/.test(ch)) return ch;
      k++;
      return k <= shown ? ch : "_";
    })
    .join("");
}

export const letterCount = (term: string) => [...term].filter((ch) => /[A-Za-z0-9]/.test(ch)).length;

/* ---------- Kết quả ---------- */

export interface GameResult {
  game: GameId;
  score: number;
  /** Số câu/cặp đúng ngay lần đầu */
  correct: number;
  total: number;
  /** Với Ghép cặp: thời gian ms */
  timeMs?: number;
  missed: GameItem[];
}

/** Kỷ lục: Ghép cặp lấy thời gian thấp nhất, các trò khác lấy điểm cao nhất */
export function isNewBest(result: GameResult, prev: number | undefined): boolean {
  if (prev === undefined) return true;
  return result.game === "match" ? (result.timeMs ?? Infinity) < prev : result.score > prev;
}

export const bestValue = (r: GameResult) => (r.game === "match" ? (r.timeMs ?? 0) : r.score);
