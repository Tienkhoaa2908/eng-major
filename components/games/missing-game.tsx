"use client";

import { useEffect, useState } from "react";
import { makeRng, pickDistractors, pickTargets, ROUNDS, shuffle, streakPoints, type GameItem } from "@/lib/games";
import { ChoiceList, Feedback, RoundHeader, type GameProps } from "./shared";

const SHOW_MS = 6000;

export function MissingGame({ targets, pool, seed, onDone }: GameProps) {
  const [rounds] = useState(() => {
    const rng = makeRng(seed);
    return pickTargets(targets, ROUNDS, rng).map((item) => {
      // 3 từ đi cùng: gần chủ đề, gần độ dài để dễ nhầm
      const companions = pickDistractors(item, pool, 3, "term", rng);
      const board = shuffle([item.term, ...companions], rng);
      const others = pickDistractors(item, pool, 3, "term", rng, board);
      const choices = shuffle([item.term, ...others], rng);
      return { item, board, gap: board.indexOf(item.term), choices, answer: choices.indexOf(item.term) };
    });
  });
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"look" | "recall">("look");
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [missed, setMissed] = useState<GameItem[]>([]);

  const r = rounds[i];

  useEffect(() => {
    if (phase !== "look") return;
    const id = window.setTimeout(() => setPhase("recall"), SHOW_MS);
    return () => window.clearTimeout(id);
  }, [phase, i]);

  const pick = (c: number) => {
    if (picked !== null) return;
    setPicked(c);
    if (c === r.answer) {
      setScore((s) => s + streakPoints(streak));
      setStreak((s) => s + 1);
      setCorrect((n) => n + 1);
    } else {
      setStreak(0);
      setMissed((m) => (m.some((x) => x.key === r.item.key) ? m : [...m, r.item]));
    }
  };

  const next = () => {
    if (i + 1 >= rounds.length) {
      onDone({ game: "missing", score, correct, total: rounds.length, missed });
      return;
    }
    setI(i + 1);
    setPhase("look");
    setPicked(null);
  };

  return (
    <div className="flashcard game">
      <RoundHeader index={i} total={rounds.length} score={score} extra={streak >= 2 ? <span className="game-streak">Chuỗi {streak}</span> : null} />
      <p className="fc-mode">{phase === "look" ? "Ghi nhớ 4 thuật ngữ này" : "Từ nào đã biến mất?"}</p>
      {phase === "look" && <div className="countdown" key={i} style={{ animationDuration: `${SHOW_MS}ms` }} aria-hidden="true" />}
      <ul className="missing-board" lang="en">
        {r.board.map((t, k) => (
          <li key={k} className={phase === "recall" && k === r.gap ? (picked === null ? "gap" : "gap revealed") : ""}>
            {phase === "recall" && k === r.gap ? (picked === null ? "?" : t) : t}
          </li>
        ))}
      </ul>
      {phase === "look" ? (
        <div className="actions">
          <button type="button" className="btn ghost" onClick={() => setPhase("recall")}>
            Tôi nhớ rồi
          </button>
        </div>
      ) : (
        <ChoiceList choices={r.choices} answer={r.answer} picked={picked} onPick={pick} lang="en" />
      )}
      {picked !== null && <Feedback item={r.item} ok={picked === r.answer} onNext={next} last={i + 1 >= rounds.length} />}
    </div>
  );
}
