import { createEmptyCard, fsrs, Rating, State, type Card, type Grade } from "ts-fsrs";

// FSRS qua API cổ điển (đồng bộ) của ts-fsrs 6. Mục tiêu nhớ 90%, trần 3 năm.
const scheduler = fsrs({ request_retention: 0.9, maximum_interval: 1095, enable_fuzz: false });

/** Thẻ lưu trong localStorage: ngày dạng ISO string */
export interface StoredCard {
  due: string;
  stability: number;
  difficulty: number;
  scheduled_days: number;
  learning_steps: number;
  reps: number;
  lapses: number;
  state: number;
  last_review?: string;
}

export { Rating };
export type ReviewGrade = Grade;

/** Ngưỡng stability (ngày) để coi một từ là "đã biết" */
export const KNOWN_STABILITY_DAYS = 21;

const toStored = (c: Card): StoredCard => ({
  due: c.due.toISOString(),
  stability: c.stability,
  difficulty: c.difficulty,
  scheduled_days: c.scheduled_days,
  learning_steps: c.learning_steps,
  reps: c.reps,
  lapses: c.lapses,
  state: c.state,
  last_review: c.last_review ? c.last_review.toISOString() : undefined,
});

const fromStored = (s: StoredCard): Card => ({
  due: new Date(s.due),
  stability: s.stability,
  difficulty: s.difficulty,
  scheduled_days: s.scheduled_days,
  learning_steps: s.learning_steps,
  reps: s.reps,
  lapses: s.lapses,
  state: s.state as State,
  last_review: s.last_review ? new Date(s.last_review) : undefined,
});

export function newCard(now: Date): StoredCard {
  return toStored(createEmptyCard(now));
}

export function reviewCard(card: StoredCard, grade: Grade, now: Date): StoredCard {
  return toStored(scheduler.next(fromStored(card), now, grade).card);
}

export function isDue(card: StoredCard, now: Date): boolean {
  return new Date(card.due).getTime() <= now.getTime();
}

export function isKnownCard(card: StoredCard): boolean {
  return card.state === State.Review && card.stability >= KNOWN_STABILITY_DAYS;
}

/** Khoảng cách tới lần ôn tiếp theo cho mỗi mức đánh giá, để hiện trên nút */
export function previewIntervals(card: StoredCard, now: Date): Record<"again" | "hard" | "good" | "easy", string> {
  const preview = scheduler.repeat(fromStored(card), now);
  const fmt = (d: Date) => {
    const mins = Math.max(1, Math.round((d.getTime() - now.getTime()) / 60000));
    if (mins < 60) return `${mins} phút`;
    const hours = Math.round(mins / 60);
    if (hours < 24) return `${hours} giờ`;
    const days = Math.round(hours / 24);
    if (days < 31) return `${days} ngày`;
    const months = Math.round(days / 30);
    return months < 12 ? `${months} tháng` : `${(days / 365).toFixed(1)} năm`;
  };
  return {
    again: fmt(preview[Rating.Again].card.due),
    hard: fmt(preview[Rating.Hard].card.due),
    good: fmt(preview[Rating.Good].card.due),
    easy: fmt(preview[Rating.Easy].card.due),
  };
}
