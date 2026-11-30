"use client";

import { useEffect, useState } from "react";
import { makeRng, MATCH_PAIRS, shuffle, viChoiceText, type GameItem } from "@/lib/games";
import type { GameProps } from "./shared";

interface Tile {
  id: string;
  key: string;
  text: string;
  side: "term" | "meaning";
}

export function MatchGame({ targets, pool, seed, onDone }: GameProps) {
  const [{ pairs, tiles }] = useState(() => {
    const rng = makeRng(seed);
    const uniq = [...new Map(targets.map((t) => [t.key, t])).values()];
    // Nguồn ít hơn 3 từ (ví dụ chơi lại từ sai): bù thêm từ trong kho
    const extra = shuffle(pool.filter((p) => !uniq.some((u) => u.key === p.key)), rng);
    const chosen = shuffle(uniq, rng).slice(0, MATCH_PAIRS);
    while (chosen.length < 3 && extra.length) chosen.push(extra.shift()!);
    const tiles: Tile[] = shuffle(
      chosen.flatMap((p) => [
        { id: `t-${p.key}`, key: p.key, text: p.term, side: "term" as const },
        { id: `m-${p.key}`, key: p.key, text: viChoiceText(p.meaningVi), side: "meaning" as const },
      ]),
      rng,
    );
    return { pairs: chosen, tiles };
  });
  const [start] = useState(() => Date.now());
  const [now, setNow] = useState(start);
  const [sel, setSel] = useState<Tile | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string[]>([]);
  const [errors, setErrors] = useState(0);
  const [missedKeys, setMissedKeys] = useState<string[]>([]);
  const finished = matched.length === pairs.length;

  useEffect(() => {
    if (finished) return;
    const id = window.setInterval(() => setNow(Date.now()), 100);
    return () => window.clearInterval(id);
  }, [finished]);

  useEffect(() => {
    if (!finished) return;
    const timeMs = Date.now() - start;
    const missed: GameItem[] = pairs.filter((p) => missedKeys.includes(p.key));
    const score = Math.max(0, Math.round(1000 - timeMs / 100 - errors * 50));
    onDone({ game: "match", score, correct: pairs.length - missed.length, total: pairs.length, timeMs, missed });
    // onDone chỉ gọi một lần khi xong
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  const click = (t: Tile) => {
    if (matched.includes(t.key) || wrong.length) return;
    if (!sel) return setSel(t);
    if (sel.id === t.id) return setSel(null);
    if (sel.side === t.side) return setSel(t);
    if (sel.key === t.key) {
      setMatched((m) => [...m, t.key]);
      setSel(null);
    } else {
      setErrors((e) => e + 1);
      setMissedKeys((m) => [...new Set([...m, sel.key, t.key])]);
      setWrong([sel.id, t.id]);
      setSel(null);
      window.setTimeout(() => setWrong([]), 600);
    }
  };

  return (
    <div className="flashcard game">
      <div className="game-header">
        <span>
          {matched.length}/{pairs.length} cặp
        </span>
        <span>{errors} lần sai</span>
        <span className="game-score">{((now - start) / 1000).toFixed(1)} giây</span>
      </div>
      <p className="fc-mode">Chọn một thuật ngữ rồi chọn nghĩa của nó (hoặc ngược lại).</p>
      <div className="match-grid">
        {tiles.map((t) => {
          const done = matched.includes(t.key);
          const cls = done ? "done" : wrong.includes(t.id) ? "bad" : sel?.id === t.id ? "selected" : "";
          return (
            <button
              key={t.id}
              type="button"
              className={`match-tile ${t.side} ${cls}`}
              onClick={() => click(t)}
              disabled={done}
              aria-pressed={sel?.id === t.id}
              lang={t.side === "term" ? "en" : undefined}
            >
              {t.text}
            </button>
          );
        })}
      </div>
    </div>
  );
}
