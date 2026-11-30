import { test } from "node:test";
import assert from "node:assert/strict";
import { lessons } from "../content";
import {
  blankSentence,
  checkTyped,
  clozePoints,
  isNewBest,
  itemsFromLessons,
  makeChoiceRound,
  makeRng,
  maskTerm,
  pickDistractors,
  pickTargets,
  revealMask,
  revealPoints,
  streakPoints,
  viChoiceText,
  type GameItem,
} from "../lib/games";

test("viChoiceText bỏ ngoặc tiếng Anh, giữ ngoặc tiếng Việt", () => {
  assert.equal(viChoiceText("phân phối tiên nghiệm (prior)"), "phân phối tiên nghiệm");
  assert.equal(viChoiceText("mô hình cơ sở (để so sánh)"), "mô hình cơ sở (để so sánh)");
  assert.equal(viChoiceText("(CDF)"), "(CDF)");
});

const all = itemsFromLessons(lessons);

test("mọi thuật ngữ trong bài đều điền được vào câu gốc", () => {
  assert.ok(all.length >= 500);
  const fails = all.filter((i) => !blankSentence(i.sentence, i.term)).map((i) => i.term);
  assert.deepEqual(fails, []);
});

test("blankSentence nhận biến thể số nhiều và y→ie", () => {
  assert.deepEqual(blankSentence("Two volatilities differ.", "volatility"), { before: "Two ", after: " differ.", form: "volatilities" });
  assert.equal(blankSentence("Hedged positions", "hedge")?.form, "Hedged");
  assert.equal(blankSentence("The hedgehog", "hedge"), null);
});

test("maskTerm che thuật ngữ trong định nghĩa", () => {
  assert.equal(maskTerm("A forward is a contract; forwards trade OTC.", "forward"), "A ___ is a contract; ___ trade OTC.");
});

test("checkTyped: đúng, lỗi gõ, sai", () => {
  assert.equal(checkTyped("  Volatility ", "volatility"), "right");
  assert.equal(checkTyped("volatilities", "volatility", "volatilities"), "right");
  assert.equal(checkTyped("volatilty", "volatility"), "typo");
  assert.equal(checkTyped("vol", "volatility"), "wrong");
  assert.equal(checkTyped("", "volatility"), "wrong");
  assert.equal(checkTyped("bia", "bias"), "wrong");
});

test("đáp án nhiễu: đủ số, không trùng, không chứa đáp án đúng, ưu tiên cùng module", () => {
  const rng = makeRng(42);
  for (const target of all.slice(0, 200)) {
    const d = pickDistractors(target, all, 3, "meaningVi", rng);
    assert.equal(d.length, 3);
    assert.equal(new Set(d.map((x) => x.toLowerCase())).size, 3);
    assert.ok(!d.some((x) => x.toLowerCase() === viChoiceText(target.meaningVi).toLowerCase()));
  }
  const sameModule = all.filter((i) => i.moduleId === all[0].moduleId);
  const d = pickDistractors(all[0], all, 3, "term", makeRng(1));
  const fromModule = d.filter((v) => sameModule.some((i) => i.term === v)).length;
  assert.ok(fromModule >= 2, `chỉ ${fromModule}/3 cùng module`);
});

test("độ dài đáp án đúng không lệch hẳn so với đáp án nhiễu", () => {
  const rng = makeRng(7);
  let outliers = 0;
  for (const target of all) {
    const r = makeChoiceRound(target, all, "meaningVi", rng);
    const right = r.choices[r.answer].length;
    const others = r.choices.filter((_, i) => i !== r.answer).map((c) => c.length);
    const mean = others.reduce((a, b) => a + b, 0) / others.length;
    if (right > 12 && right > 1.6 * mean) outliers++;
  }
  assert.ok(outliers / all.length < 0.05, `${outliers} câu có đáp án đúng dài lộ`);
});

test("makeChoiceRound: đáp án đúng nằm trong choices", () => {
  const r = makeChoiceRound(all[3], all, "term", makeRng(3));
  assert.equal(r.choices.length, 4);
  assert.equal(r.choices[r.answer], all[3].term);
});

test("pickTargets lặp vòng khi nguồn ít", () => {
  const few: GameItem[] = all.slice(0, 3);
  const t = pickTargets(few, 10, makeRng(5));
  assert.equal(t.length, 10);
  assert.deepEqual(pickTargets([], 10, makeRng(5)), []);
});

test("điểm số", () => {
  assert.equal(streakPoints(0), 100);
  assert.equal(streakPoints(9), 200);
  assert.equal(revealPoints(0, 10, 0), 100);
  assert.equal(revealPoints(10, 10, 0), 30);
  assert.equal(revealPoints(0, 10, 1), 50);
  assert.deepEqual([0, 1, 2, 3].map(clozePoints), [100, 70, 40, 40]);
  assert.equal(revealMask("bid-ask spread", 4), "bid-a__ ______");
});

test("kỷ lục: Ghép cặp lấy thời gian thấp nhất", () => {
  assert.ok(isNewBest({ game: "match", score: 0, correct: 6, total: 6, timeMs: 20000, missed: [] }, 25000));
  assert.ok(!isNewBest({ game: "penalty", score: 500, correct: 5, total: 10, missed: [] }, 900));
  assert.ok(isNewBest({ game: "penalty", score: 500, correct: 5, total: 10, missed: [] }, undefined));
});
