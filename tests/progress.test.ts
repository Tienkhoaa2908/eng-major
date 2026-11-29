import { test } from "node:test";
import assert from "node:assert/strict";
import {
  applyReview,
  currentStreak,
  dayKey,
  dueTerms,
  emptyProgress,
  lessonMastery,
  migrateProgress,
  recordLessonResult,
  recordModuleResult,
  saveTerm,
  setKnown,
  termStatus,
} from "../lib/progress";
import { Rating } from "../lib/srs";

const NOW = new Date("2026-11-29T09:00:00");
const term = { term: "Standard deviation", definitionEn: "spread", meaningVi: "độ lệch chuẩn", sentence: "s" };

test("first attempt score is kept, best score rises", () => {
  let s = recordLessonResult(emptyProgress(), "l1", 0.5, NOW);
  s = recordLessonResult(s, "l1", 0.9, NOW);
  assert.equal(s.lessons.l1.firstScore, 0.5);
  assert.equal(s.lessons.l1.bestScore, 0.9);
  assert.equal(s.lessons.l1.attempts, 2);
});

test("mastery levels follow thresholds", () => {
  const s0 = emptyProgress();
  assert.equal(lessonMastery(s0, "l1", "m1"), "none");
  assert.equal(lessonMastery(recordLessonResult(s0, "l1", 0.4, NOW), "l1", "m1"), "learned");
  assert.equal(lessonMastery(recordLessonResult(s0, "l1", 0.6, NOW), "l1", "m1"), "understood");
  const solid = recordLessonResult(s0, "l1", 0.8, NOW);
  assert.equal(lessonMastery(solid, "l1", "m1"), "solid");
  assert.equal(lessonMastery(recordModuleResult(solid, "m1", 0.85, NOW), "l1", "m1"), "mastered");
  assert.equal(lessonMastery(recordModuleResult(solid, "m1", 0.7, NOW), "l1", "m1"), "solid");
});

test("saved term is due immediately, shared across lessons by lowercase key", () => {
  let s = saveTerm(emptyProgress(), term, NOW);
  s = saveTerm(s, { ...term, term: "standard  deviation" }, NOW);
  assert.equal(Object.keys(s.terms).length, 1);
  assert.equal(termStatus(s, "STANDARD DEVIATION"), "learning");
  assert.equal(termStatus(s, "variance"), "new");
  assert.equal(dueTerms(s, NOW).length, 1);
});

test("review pushes due date forward and logs the day", () => {
  let s = saveTerm(emptyProgress(), term, NOW);
  s = applyReview(s, "standard deviation", Rating.Good, NOW);
  assert.ok(new Date(s.terms["standard deviation"].card.due) > NOW);
  assert.equal(s.days[dayKey(NOW)].reviews, 1);
});

test("marking known removes from due list", () => {
  let s = saveTerm(emptyProgress(), term, NOW);
  s = setKnown(s, "standard deviation", true);
  assert.equal(termStatus(s, "standard deviation"), "known");
  assert.equal(dueTerms(s, NOW).length, 0);
});

test("streak counts consecutive goal days and tolerates today not done yet", () => {
  const s = emptyProgress();
  s.days["2026-11-27"] = { reviews: 25, lessons: 0 };
  s.days["2026-11-28"] = { reviews: 0, lessons: 1 };
  assert.equal(currentStreak(s, NOW), 2);
  s.days["2026-11-29"] = { reviews: 5, lessons: 0 };
  assert.equal(currentStreak(s, NOW), 2, "5 reviews < goal 20 does not count yet");
  s.days["2026-11-29"] = { reviews: 20, lessons: 0 };
  assert.equal(currentStreak(s, NOW), 3);
  s.days["2026-11-26"] = { reviews: 0, lessons: 0 };
  assert.equal(currentStreak(s, NOW), 3);
});

test("migrate drops broken entries and clamps settings", () => {
  const s = migrateProgress({
    lessons: { ok: { firstScore: 1, bestScore: 1, attempts: 1, completedAt: "x" }, bad: { firstScore: "x" } },
    terms: { broken: { term: 1 } },
    settings: { lectureLang: "fr", dailyGoalReviews: 9999, streakEnabled: false },
  });
  assert.deepEqual(Object.keys(s.lessons), ["ok"]);
  assert.deepEqual(s.terms, {});
  assert.equal(s.settings.lectureLang, "vi");
  assert.equal(s.settings.dailyGoalReviews, 20);
  assert.equal(s.settings.streakEnabled, false);
  assert.deepEqual(migrateProgress("garbage").lessons, {});
});
