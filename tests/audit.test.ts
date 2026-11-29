import { test } from "node:test";
import assert from "node:assert/strict";
import { auditPassages } from "../lib/audit";
import type { Passage } from "../lib/content-types";
import { passages } from "../content/passages";

const TEXT =
  "The Sharpe ratio measures the excess return of an investment per unit of risk. A higher ratio means better risk-adjusted performance.";

function make(overrides: Partial<Passage> = {}): Passage {
  return {
    id: "demo",
    title: "Demo",
    track: "quant",
    level: "B2",
    source: {
      url: "https://example.org",
      title: "Example",
      author: "Someone",
      license: "CC BY-SA 4.0",
      usage: "A",
      retrievedAt: "2026-11-29",
    },
    text: TEXT,
    glossary: [
      {
        id: "excess-return",
        term: "excess return",
        pos: "noun",
        definitionEn: "Return above a benchmark or risk-free rate.",
        meaningVi: "lợi suất vượt trội",
        exampleSentence: "The Sharpe ratio measures the excess return of an investment per unit of risk.",
        kind: "technical",
      },
    ],
    questions: [
      {
        id: "q1",
        type: "true-false-not-given",
        prompt: "A higher Sharpe ratio indicates better risk-adjusted performance.",
        answer: "true",
        explanationVi: "Câu thứ hai nói tỉ lệ cao hơn nghĩa là hiệu quả điều chỉnh rủi ro tốt hơn.",
        evidence: "A higher ratio means better   risk-adjusted performance.",
      },
    ],
    conceptNote: { vi: "Ghi chú.", keyIdeas: ["Ý chính"] },
    ...overrides,
  };
}

test("valid passage has no errors", () => {
  assert.deepEqual(auditPassages([make()]), []);
});

test("usage B longer than 120 words is too long", () => {
  const long = Array.from({ length: 121 }, () => "word").join(" ");
  const p = make({ text: long, glossary: [], questions: [] });
  p.source = { ...p.source, usage: "B" };
  assert.ok(auditPassages([p]).some((e) => e.includes("too long")));
});

test("evidence missing from text is reported", () => {
  const p = make();
  p.questions = [{ ...p.questions[0], evidence: "This sentence is not in the text." }];
  assert.ok(auditPassages([p]).some((e) => e.includes("evidence")));
});

test("example sentence missing from text is reported", () => {
  const p = make();
  p.glossary = [{ ...p.glossary[0], exampleSentence: "Not in text." }];
  assert.ok(auditPassages([p]).some((e) => e.includes("exampleSentence")));
});

test("duplicate ids are reported", () => {
  assert.ok(auditPassages([make(), make()]).some((e) => e.includes("duplicate")));
});

test("usage C must not carry text", () => {
  const p = make();
  p.source = { ...p.source, usage: "C" };
  assert.ok(auditPassages([p]).some((e) => e.includes("usage C")));
});

test("missing license is reported", () => {
  const p = make();
  p.source = { ...p.source, license: "" };
  assert.ok(auditPassages([p]).some((e) => e.includes("license")));
});

test("real content passes audit", () => {
  assert.ok(passages.length > 0);
  assert.deepEqual(auditPassages(passages), []);
});
