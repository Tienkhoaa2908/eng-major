"use client";

import { useEffect, useState } from "react";
import { letterCount, makeChoiceRound, makeRng, pickTargets, revealMask, revealPoints, ROUNDS, type GameItem } from "@/lib/games";
import { ChoiceList, Feedback, RoundHeader, type GameProps } from "./shared";

const STEP_MS = 900;

export function RevealGame({ targets, pool, seed, onDone }: GameProps) {
  const [rounds] = useState(() => {
    const rng = makeRng(seed);
    return pickTargets(targets, ROUNDS, rng).map((item) => makeChoiceRound(item, pool, "meaningVi", rng));
  });
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(1);
  const [struck, setStruck] = useState<number[]>([]);
  const [done, setDone] = useState<null | { ok: boolean; points: number }>(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [missed, setMissed] = useState<GameItem[]>([]);

  const r = rounds[i];
  const total = letterCount(r.item.term);

  useEffect(() => {
    if (done) return;
    const id = window.setInterval(() => setShown((s) => Math.min(s + 1, total)), STEP_MS);
    return () => window.clearInterval(id);
  }, [i, done, total]);

  const miss = () => setMissed((m) => (m.some((x) => x.key === r.item.key) ? m : [...m, r.item]));

  const pick = (c: number) => {
    if (done || struck.includes(c)) return;
    if (c === r.answer) {
      const points = revealPoints(shown, total, struck.length);
      setScore((s) => s + points);
      if (struck.length === 0) setCorrect((n) => n + 1);
      else miss();
      setDone({ ok: true, points });
    } else {
      setStruck((s) => [...s, c]);
    }
  };

  const giveUp = () => {
    miss();
    setDone({ ok: false, points: 0 });
  };

  const next = () => {
    if (i + 1 >= rounds.length) {
      onDone({ game: "reveal", score, correct, total: rounds.length, missed });
      return;
    }
    setI(i + 1);
    setShown(1);
    setStruck([]);
    setDone(null);
  };

  const potential = revealPoints(shown, total, struck.length);

  return (
    <div className="flashcard game">
      <RoundHeader index={i} total={rounds.length} score={score} extra={!done ? <span className="game-streak">Đoán ngay: +{potential}</span> : null} />
      <p className="fc-mode">Chữ cái hiện dần. Thuật ngữ này nghĩa là gì?</p>
      <p className="reveal-word" lang="en" aria-label={done ? r.item.term : `Đã hiện ${Math.min(shown, total)} trên ${total} chữ cái`}>
        {(done ? r.item.term : revealMask(r.item.term, shown)).split(" ").map((word, w) => (
          <span key={w} className="reveal-chunk" aria-hidden="true">
            {[...word].map((ch, c) => (
              <span key={c} className={ch === "_" ? "slot" : "slot shown"}>
                {ch === "_" ? " " : ch}
              </span>
            ))}
          </span>
        ))}
      </p>
      <ChoiceList choices={r.choices} answer={r.answer} picked={done ? r.answer : null} struck={struck} onPick={pick} />
      {!done && (
        <div className="actions">
          <button type="button" className="btn ghost" onClick={giveUp}>
            Hiện đáp án
          </button>
        </div>
      )}
      {done && (
        <Feedback
          item={r.item}
          ok={done.ok && struck.length === 0}
          note={done.ok ? `+${done.points} điểm${struck.length ? `, sau ${struck.length} lần chọn sai` : ""}` : "đã xem đáp án"}
          onNext={next}
          last={i + 1 >= rounds.length}
        />
      )}
    </div>
  );
}
