import { test } from "node:test";
import assert from "node:assert/strict";
import { gradeQuestion, seededShuffle } from "../lib/grading";

const base = { id: "q", prompt: "p ____", explanationVi: "e", evidence: "e" };

test("multiple choice and TFNG", () => {
  const mc = { ...base, type: "multiple-choice" as const, choices: ["a", "b"], answer: 1 };
  assert.equal(gradeQuestion(mc, { type: "multiple-choice", choice: 1 }), true);
  assert.equal(gradeQuestion(mc, { type: "multiple-choice", choice: 0 }), false);
  const tf = { ...base, type: "true-false-not-given" as const, answer: "not-given" as const };
  assert.equal(gradeQuestion(tf, { type: "true-false-not-given", value: "not-given" }), true);
  assert.equal(gradeQuestion(tf, { type: "true-false-not-given", value: "false" }), false);
});

test("cloze ignores case, punctuation, extra spaces and accepts alternatives", () => {
  const q = { ...base, type: "cloze" as const, answer: "standard deviation", accept: ["volatility"] };
  assert.equal(gradeQuestion(q, { type: "cloze", text: "  Standard   Deviation. " }), true);
  assert.equal(gradeQuestion(q, { type: "cloze", text: "volatility" }), true);
  assert.equal(gradeQuestion(q, { type: "cloze", text: "" }), false);
  assert.equal(gradeQuestion(q, { type: "cloze", text: "variance" }), false);
});

test("match-term needs every pair right", () => {
  const q = {
    ...base,
    type: "match-term" as const,
    pairs: [
      { term: "a", definition: "1" },
      { term: "b", definition: "2" },
    ],
  };
  assert.equal(gradeQuestion(q, { type: "match-term", mapping: { a: "1", b: "2" } }), true);
  assert.equal(gradeQuestion(q, { type: "match-term", mapping: { a: "1" } }), false);
});

test("mismatched response type is wrong", () => {
  const q = { ...base, type: "cloze" as const, answer: "x" };
  assert.equal(gradeQuestion(q, { type: "multiple-choice", choice: 0 }), false);
});

test("seeded shuffle is deterministic permutation", () => {
  const a = seededShuffle([1, 2, 3, 4, 5], 42);
  assert.deepEqual(a, seededShuffle([1, 2, 3, 4, 5], 42));
  assert.deepEqual([...a].sort(), [1, 2, 3, 4, 5]);
});
