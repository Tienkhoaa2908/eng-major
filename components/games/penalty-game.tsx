"use client";

import { useState } from "react";
import { makeChoiceRound, makeRng, maskTerm, pickTargets, ROUNDS, streakPoints, viChoiceText, type GameItem } from "@/lib/games";
import { ChoiceList, Feedback, RoundHeader, type GameProps } from "./shared";

type Kind = "term" | "meaning" | "definition";

export function PenaltyGame({ targets, pool, seed, onDone }: GameProps) {
  const [rounds] = useState(() => {
    const rng = makeRng(seed);
    return pickTargets(targets, ROUNDS, rng).map((item, i) => {
      const kind: Kind = (["term", "meaning", "definition"] as const)[i % 3];
      // Định nghĩa tiếng Anh trống thì quay về dạng hỏi nghĩa
      const k: Kind = kind === "definition" && !item.definitionEn ? "meaning" : kind;
      return { kind: k, ...makeChoiceRound(item, pool, k === "term" ? "meaningVi" : "term", rng) };
    });
  });
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [shots, setShots] = useState<boolean[]>([]);
  const [missed, setMissed] = useState<GameItem[]>([]);

  const r = rounds[i];
  const ok = picked === r.answer;

  const pick = (c: number) => {
    if (picked !== null) return;
    setPicked(c);
    const good = c === r.answer;
    setShots((s) => [...s, good]);
    if (good) {
      setScore((s) => s + streakPoints(streak));
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
      setMissed((m) => (m.some((x) => x.key === r.item.key) ? m : [...m, r.item]));
    }
  };

  const next = () => {
    if (i + 1 >= rounds.length) {
      onDone({ game: "penalty", score, correct: shots.filter(Boolean).length, total: rounds.length, missed });
      return;
    }
    setI(i + 1);
    setPicked(null);
  };

  return (
    <div className="flashcard game">
      <RoundHeader
        index={i}
        total={rounds.length}
        score={score}
        extra={streak >= 2 ? <span className="game-streak">Chuỗi {streak} · +{streakPoints(streak) - 100}</span> : null}
      />
      <ol className="scoreboard" aria-label="Kết quả các cú sút">
        {rounds.map((_, k) => (
          <li key={k} className={k < shots.length ? (shots[k] ? "goal" : "miss") : k === i ? "now" : ""}>
            <span className="sr-only">{k < shots.length ? (shots[k] ? "vào" : "trượt") : "chưa sút"}</span>
          </li>
        ))}
      </ol>

      <p className="fc-mode">{r.kind === "term" ? "Thuật ngữ này nghĩa là gì?" : r.kind === "meaning" ? "Thuật ngữ nào có nghĩa này?" : "Định nghĩa này nói về thuật ngữ nào?"}</p>
      {r.kind === "term" && (
        <p className="fc-front" lang="en">
          {r.item.term}
        </p>
      )}
      {r.kind === "meaning" && <p className="fc-front">{viChoiceText(r.item.meaningVi)}</p>}
      {r.kind === "definition" && (
        <p className="fc-sentence" lang="en">
          {maskTerm(r.item.definitionEn, r.item.term)}
        </p>
      )}

      <div className={`goal-frame ${picked === null ? "" : ok ? "scored" : "saved"}`}>
        <ChoiceList choices={r.choices} answer={r.answer} picked={picked} onPick={pick} lang={r.kind === "term" ? undefined : "en"} className="corners" />
        {picked !== null && <p className="goal-call" aria-hidden="true">{ok ? "VÀO!" : "Bị cản phá"}</p>}
      </div>

      {picked !== null && <Feedback item={r.item} ok={ok} onNext={next} last={i + 1 >= rounds.length} />}
    </div>
  );
}
