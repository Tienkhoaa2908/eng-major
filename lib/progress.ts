import { isKnownCard, newCard, reviewCard, type ReviewGrade, type StoredCard } from "./srs";

// Trạng thái người học. Hàm thuần (nhận state, trả state mới) để dễ kiểm thử.

export const PROGRESS_VERSION = 1;

export interface LessonProgress {
  /** Tỉ lệ đúng lần đầu của bài kiểm tra cuối bài, 0..1 */
  firstScore: number;
  bestScore: number;
  attempts: number;
  completedAt: string;
}

export interface ModuleProgress {
  firstScore: number;
  bestScore: number;
  attempts: number;
  completedAt: string;
}

export interface SavedTerm {
  /** Khoá chung theo chữ thường của thuật ngữ, dùng lại giữa các bài */
  key: string;
  term: string;
  definitionEn: string;
  meaningVi: string;
  sentence: string;
  lessonId?: string;
  addedAt: string;
  known: boolean;
  card: StoredCard;
}

export interface DayLog {
  reviews: number;
  lessons: number;
}

export interface Settings {
  lectureLang: "vi" | "en";
  dailyGoalReviews: number;
  streakEnabled: boolean;
}

export interface ProgressState {
  version: number;
  lessons: Record<string, LessonProgress>;
  modules: Record<string, ModuleProgress>;
  terms: Record<string, SavedTerm>;
  days: Record<string, DayLog>;
  settings: Settings;
}

export const DEFAULT_SETTINGS: Settings = { lectureLang: "vi", dailyGoalReviews: 20, streakEnabled: true };

export const emptyProgress = (): ProgressState => ({
  version: PROGRESS_VERSION,
  lessons: {},
  modules: {},
  terms: {},
  days: {},
  settings: { ...DEFAULT_SETTINGS },
});

export const termKey = (term: string) => term.trim().toLowerCase().replace(/\s+/g, " ");

/** Ngày theo giờ máy, dạng yyyy-mm-dd */
export function dayKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** Đọc dữ liệu từ localStorage/JSON nhập vào; bỏ phần hỏng thay vì làm sập app */
export function migrateProgress(raw: unknown): ProgressState {
  const base = emptyProgress();
  if (!isObj(raw)) return base;
  const pick = <T>(v: unknown, ok: (x: Record<string, unknown>) => boolean): Record<string, T> => {
    const out: Record<string, T> = {};
    if (isObj(v)) for (const [k, x] of Object.entries(v)) if (isObj(x) && ok(x)) out[k] = x as T;
    return out;
  };
  const scoreOk = (x: Record<string, unknown>) => typeof x.firstScore === "number" && typeof x.bestScore === "number";
  base.lessons = pick<LessonProgress>(raw.lessons, scoreOk);
  base.modules = pick<ModuleProgress>(raw.modules, scoreOk);
  base.terms = pick<SavedTerm>(raw.terms, (x) => typeof x.term === "string" && isObj(x.card) && typeof x.card.due === "string");
  base.days = pick<DayLog>(raw.days, (x) => typeof x.reviews === "number" && typeof x.lessons === "number");
  if (isObj(raw.settings)) {
    const s = raw.settings;
    base.settings = {
      lectureLang: s.lectureLang === "en" ? "en" : "vi",
      dailyGoalReviews:
        typeof s.dailyGoalReviews === "number" && s.dailyGoalReviews >= 1 && s.dailyGoalReviews <= 500
          ? Math.round(s.dailyGoalReviews)
          : DEFAULT_SETTINGS.dailyGoalReviews,
      streakEnabled: s.streakEnabled !== false,
    };
  }
  return base;
}

function bumpDay(state: ProgressState, now: Date, field: keyof DayLog): Record<string, DayLog> {
  const k = dayKey(now);
  const prev = state.days[k] ?? { reviews: 0, lessons: 0 };
  return { ...state.days, [k]: { ...prev, [field]: prev[field] + 1 } };
}

export function recordLessonResult(state: ProgressState, lessonId: string, score: number, now: Date): ProgressState {
  const prev = state.lessons[lessonId];
  const entry: LessonProgress = prev
    ? { ...prev, bestScore: Math.max(prev.bestScore, score), attempts: prev.attempts + 1, completedAt: now.toISOString() }
    : { firstScore: score, bestScore: score, attempts: 1, completedAt: now.toISOString() };
  return { ...state, lessons: { ...state.lessons, [lessonId]: entry }, days: bumpDay(state, now, "lessons") };
}

export function recordModuleResult(state: ProgressState, moduleId: string, score: number, now: Date): ProgressState {
  const prev = state.modules[moduleId];
  const entry: ModuleProgress = prev
    ? { ...prev, bestScore: Math.max(prev.bestScore, score), attempts: prev.attempts + 1, completedAt: now.toISOString() }
    : { firstScore: score, bestScore: score, attempts: 1, completedAt: now.toISOString() };
  return { ...state, modules: { ...state.modules, [moduleId]: entry } };
}

export function saveTerm(
  state: ProgressState,
  t: { term: string; definitionEn: string; meaningVi: string; sentence: string; lessonId?: string },
  now: Date,
): ProgressState {
  const key = termKey(t.term);
  if (state.terms[key]) return state;
  const saved: SavedTerm = { ...t, key, addedAt: now.toISOString(), known: false, card: newCard(now) };
  return { ...state, terms: { ...state.terms, [key]: saved } };
}

export function removeTerm(state: ProgressState, key: string): ProgressState {
  const terms = { ...state.terms };
  delete terms[key];
  return { ...state, terms };
}

export function setKnown(state: ProgressState, key: string, known: boolean): ProgressState {
  const t = state.terms[key];
  if (!t) return state;
  return { ...state, terms: { ...state.terms, [key]: { ...t, known } } };
}

export function applyReview(state: ProgressState, key: string, grade: ReviewGrade, now: Date): ProgressState {
  const t = state.terms[key];
  if (!t) return state;
  const card = reviewCard(t.card, grade, now);
  return { ...state, terms: { ...state.terms, [key]: { ...t, card } }, days: bumpDay(state, now, "reviews") };
}

export type TermStatus = "new" | "learning" | "known";

export function termStatus(state: ProgressState, term: string): TermStatus {
  const t = state.terms[termKey(term)];
  if (!t) return "new";
  return t.known || isKnownCard(t.card) ? "known" : "learning";
}

export function dueTerms(state: ProgressState, now: Date): SavedTerm[] {
  return Object.values(state.terms)
    .filter((t) => !t.known && new Date(t.card.due).getTime() <= now.getTime())
    .sort((a, b) => a.card.due.localeCompare(b.card.due));
}

export function goalMet(state: ProgressState, day: string): boolean {
  const log = state.days[day];
  if (!log) return false;
  return log.reviews >= state.settings.dailyGoalReviews || log.lessons >= 1;
}

/** Chuỗi ngày đạt mục tiêu liên tiếp, tính tới hôm nay; hôm nay chưa đạt thì tính tới hôm qua */
export function currentStreak(state: ProgressState, now: Date): number {
  const d = new Date(now);
  if (!goalMet(state, dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (goalMet(state, dayKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export type Mastery = "none" | "learned" | "understood" | "solid" | "mastered";

export const MASTERY_LABEL: Record<Mastery, string> = {
  none: "Chưa học",
  learned: "Đã học",
  understood: "Hiểu",
  solid: "Vững",
  mastered: "Thành thạo",
};

export function lessonMastery(state: ProgressState, lessonId: string, moduleId: string): Mastery {
  const p = state.lessons[lessonId];
  if (!p) return "none";
  const m = state.modules[moduleId];
  if (p.firstScore >= 0.8 || p.bestScore >= 0.8) {
    if (m && m.bestScore >= 0.8) return "mastered";
    return "solid";
  }
  if (p.firstScore >= 0.6 || p.bestScore >= 0.6) return "understood";
  return "learned";
}
