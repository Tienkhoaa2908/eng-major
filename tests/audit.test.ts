import { test } from "node:test";
import assert from "node:assert/strict";
import { auditCurriculum } from "../lib/audit";
import type { Lesson, LessonOutline, Module, Question, Reading } from "../lib/content-types";
import { lessons, modules, outline } from "../content";

const MOD: Module[] = [{ id: "m1", number: 1, part: 1, domain: "ds", title: { en: "M", vi: "M" }, summaryVi: "s" }];
const OUT: LessonOutline[] = [
  { id: "a", number: 1, moduleId: "m1", title: { en: "A", vi: "A" }, readingSkill: "x" },
  { id: "b", number: 2, moduleId: "m1", title: { en: "B", vi: "B" }, readingSkill: "x" },
];

const TEXT = "The Sharpe ratio measures excess return per unit of risk. A higher ratio means better risk-adjusted performance.";

const src = { url: "https://e.org", title: "E", author: "W", license: "CC BY-SA 4.0", usage: "A" as const, retrievedAt: "2026-11-29" };
const reading = (id: string, text = TEXT): Reading => ({ id, title: id, level: "B2", source: { ...src }, text, guided: [] });
const tf = (id: string, evidence = "A higher ratio means   better risk-adjusted performance."): Question => ({
  id,
  type: "true-false-not-given",
  prompt: "p",
  answer: "true",
  explanationVi: "e",
  evidence,
});

function make(overrides: Partial<Lesson> = {}): Lesson {
  return {
    ...OUT[1],
    objectivesVi: ["o"],
    prerequisites: ["a"],
    readingSkillDetail: { explanationVi: "x", examples: ["per unit of risk"] },
    warmup: [tf("w1")],
    readings: [reading("r1"), reading("r2"), reading("r3")],
    lecture: { en: "en", vi: "vi" },
    quiz: Array.from({ length: 6 }, (_, i) => tf(`q${i}`)),
    glossary: [
      {
        id: "excess-return",
        term: "excess return",
        pos: "noun",
        definitionEn: "d",
        meaningVi: "m",
        exampleSentence: "The Sharpe ratio measures excess return per unit of risk.",
        kind: "technical",
      },
    ],
    ...overrides,
  };
}

const run = (l: Lesson) => auditCurriculum(MOD, OUT, [l]);
const has = (errs: string[], s: string) => errs.some((e) => e.includes(s));

test("valid lesson has no errors", () => assert.deepEqual(run(make()), []));

test("fewer than 3 readings is reported", () => assert.ok(has(run(make({ readings: [reading("r1")] })), "at least 3")));

test("usage B longer than 120 words is too long", () => {
  const long = reading("r3", Array.from({ length: 121 }, () => "word").join(" ") + " " + TEXT);
  long.source.usage = "B";
  assert.ok(has(run(make({ readings: [reading("r1"), reading("r2"), long] })), "too long"));
});

test("usage C cannot be a reading", () => {
  const c = reading("r3");
  c.source.usage = "C";
  assert.ok(has(run(make({ readings: [reading("r1"), reading("r2"), c] })), "usage C"));
});

test("missing license is reported", () => {
  const r = reading("r3");
  r.source.license = "";
  assert.ok(has(run(make({ readings: [reading("r1"), reading("r2"), r] })), "license"));
});

test("evidence, example sentence and skill example must be verbatim", () => {
  assert.ok(has(run(make({ quiz: [...make().quiz.slice(1), tf("qx", "Not in the text.")] })), "evidence"));
  const l = make();
  l.glossary[0] = { ...l.glossary[0], exampleSentence: "Not in text excess return." };
  assert.ok(has(run(l), "exampleSentence"));
  assert.ok(has(run(make({ readingSkillDetail: { explanationVi: "x", examples: ["nope"] } })), "reading-skill"));
});

test("quiz size, duplicate ids and prerequisite order are checked", () => {
  assert.ok(has(run(make({ quiz: [tf("q1")] })), "quiz should have"));
  assert.ok(has(run(make({ warmup: [tf("q1")] })), "duplicate question id"));
  assert.ok(has(auditCurriculum(MOD, OUT, [{ ...make(), ...OUT[0], prerequisites: ["b"] }]), "must come earlier"));
  assert.ok(has(auditCurriculum(MOD, OUT, [make(), make()]), "duplicate lesson"));
});

test("lesson must match the outline", () => {
  assert.ok(has(run(make({ number: 7 })), "differs from outline"));
});

test("real curriculum passes audit and has 60 lessons in 11 modules", () => {
  assert.equal(outline.length, 60);
  assert.equal(modules.length, 11);
  assert.deepEqual(auditCurriculum(modules, outline, lessons), []);
});

test("multiple-choice: correct answer may not stand out by length", async () => {
  const { choiceBalanceProblems } = await import("../lib/audit");
  assert.deepEqual(
    choiceBalanceProblems(["The variance of the estimated coefficients is inflated", "Zero", "Nothing", "Error"], 0).length > 0,
    true,
  );
  assert.deepEqual(
    choiceBalanceProblems(
      [
        "The variance of the estimated coefficients is inflated",
        "The estimated coefficients are pushed exactly to zero",
        "The bias of the estimated coefficients grows large",
        "The residual sum of squares becomes much larger",
      ],
      0,
    ),
    [],
  );
  // đáp án ngắn (số, tên riêng) không bị so độ dài
  assert.deepEqual(choiceBalanceProblems(["5/12", "5/8", "7/12", "3/10"], 0), []);
  assert.ok(choiceBalanceProblems(["a", "b", "c"], 0).some((m) => m.includes("exactly 4")));
});
