import type { Lesson, LessonOutline, Module, Question } from "../lib/content-types";
import { modules } from "./modules";
import { outline } from "./outline";
import { lessons } from "./lessons";

export { modules, outline, lessons };

const lessonById = new Map(lessons.map((l) => [l.id, l]));
const outlineById = new Map(outline.map((o) => [o.id, o]));
const moduleById = new Map(modules.map((m) => [m.id, m]));

export const getLesson = (id: string): Lesson | undefined => lessonById.get(id);
export const getOutline = (id: string): LessonOutline | undefined => outlineById.get(id);
export const getModule = (id: string): Module | undefined => moduleById.get(id);
export const isAuthored = (id: string) => lessonById.has(id);

export const outlineOfModule = (moduleId: string) => outline.filter((o) => o.moduleId === moduleId);
export const lessonsOfModule = (moduleId: string) => lessons.filter((l) => l.moduleId === moduleId);

export interface TaggedQuestion {
  lessonId: string;
  question: Question;
}

/** Câu đan xen cuối bài: tối đa `max` câu quiz từ các bài tiên quyết đã soạn */
export function interleavedQuestions(lesson: Lesson, max = 2): TaggedQuestion[] {
  const pool = lesson.prerequisites
    .map((id) => lessonById.get(id))
    .filter((l): l is Lesson => !!l)
    .flatMap((l) => l.quiz.filter((q) => q.type !== "short-summary").map((q) => ({ lessonId: l.id, question: q })));
  return pool.slice(-max);
}

/** Bộ câu kiểm tra module: quiz của module + khoảng 1/3 từ module trước */
export function moduleTestPool(moduleId: string): TaggedQuestion[] {
  const m = moduleById.get(moduleId);
  if (!m) return [];
  const own = lessonsOfModule(moduleId).flatMap((l) =>
    l.quiz.filter((q) => q.type !== "short-summary").map((q) => ({ lessonId: l.id, question: q })),
  );
  const prev = modules.find((x) => x.number === m.number - 1);
  const prevPool = prev
    ? lessonsOfModule(prev.id).flatMap((l) =>
        l.quiz.filter((q) => q.type !== "short-summary").map((q) => ({ lessonId: l.id, question: q })),
      )
    : [];
  return [...own, ...prevPool.slice(0, Math.ceil(own.length / 3))];
}
