"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { bestValue, GAMES, isNewBest, itemsFromSaved, type GameId, type GameItem, type GameResult } from "@/lib/games";
import { useProgress } from "../progress-provider";
import { ClozeGame } from "./cloze-game";
import { MatchGame } from "./match-game";
import { MissingGame } from "./missing-game";
import { PenaltyGame } from "./penalty-game";
import { RevealGame } from "./reveal-game";
import type { GameProps } from "./shared";

export interface LessonRef {
  id: string;
  label: string;
  moduleId: string;
}
export interface ModuleRef {
  id: string;
  label: string;
}

type SourceKind = "saved" | "module" | "lesson";

const BEST_KEY = "eng-major-games-v1";
const COMPONENTS: Record<GameId, (p: GameProps) => React.ReactNode> = {
  match: MatchGame,
  penalty: PenaltyGame,
  reveal: RevealGame,
  missing: MissingGame,
  cloze: ClozeGame,
};

function readBest(): Partial<Record<GameId, number>> {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY) ?? "{}") ?? {};
  } catch {
    return {};
  }
}
function writeBest(b: Partial<Record<GameId, number>>) {
  try {
    localStorage.setItem(BEST_KEY, JSON.stringify(b));
  } catch {
    /* chế độ riêng tư: bỏ qua */
  }
}

const formatBest = (game: GameId, v: number) => (game === "match" ? `${(v / 1000).toFixed(1)} giây` : `${v} điểm`);

export function GamesHub({ items, modules, lessons }: { items: GameItem[]; modules: ModuleRef[]; lessons: LessonRef[] }) {
  const { progress, ready } = useProgress();
  const moduleOfLesson = useMemo(() => Object.fromEntries(lessons.map((l) => [l.id, l.moduleId])), [lessons]);
  const saved = useMemo(() => (ready ? itemsFromSaved(Object.values(progress.terms), moduleOfLesson) : []), [ready, progress.terms, moduleOfLesson]);

  const [kind, setKind] = useState<SourceKind>("module");
  const [moduleId, setModuleId] = useState(modules[0]?.id ?? "");
  const [lessonId, setLessonId] = useState(lessons[0]?.id ?? "");
  const [chosenDefault, setChosenDefault] = useState(false);
  const [best, setBest] = useState<Partial<Record<GameId, number>>>({});
  const [play, setPlay] = useState<null | { game: GameId; targets: GameItem[]; seed: number }>(null);
  const [result, setResult] = useState<null | { r: GameResult; newBest: boolean }>(null);

  useEffect(() => setBest(readBest()), []);
  // Sổ từ đủ dài thì mặc định ôn sổ từ
  useEffect(() => {
    if (ready && !chosenDefault) {
      if (saved.length >= 8) setKind("saved");
      setChosenDefault(true);
    }
  }, [ready, chosenDefault, saved.length]);

  const targets = useMemo(() => {
    if (kind === "saved") return saved;
    if (kind === "module") return items.filter((i) => i.moduleId === moduleId);
    return items.filter((i) => i.lessonId === lessonId);
  }, [kind, saved, items, moduleId, lessonId]);

  const pool = useMemo(() => {
    const m = new Map(items.map((i) => [i.key, i]));
    for (const s of saved) if (!m.has(s.key)) m.set(s.key, s);
    return [...m.values()];
  }, [items, saved]);

  const start = (game: GameId, t: GameItem[]) => {
    setResult(null);
    setPlay({ game, targets: t, seed: Date.now() });
  };

  const finish = (r: GameResult) => {
    const prev = best[r.game];
    const newBest = isNewBest(r, prev) && r.correct > 0;
    if (newBest) {
      const b = { ...best, [r.game]: bestValue(r) };
      setBest(b);
      writeBest(b);
    }
    setResult({ r, newBest });
  };

  if (play && result) {
    const { r, newBest } = result;
    const info = GAMES.find((g) => g.id === r.game)!;
    return (
      <section className="review-start game-summary">
        <p className="fc-mode">{info.name}</p>
        <p className="big-number">{r.game === "match" ? `${((r.timeMs ?? 0) / 1000).toFixed(1)}s` : r.score}</p>
        <p>
          {r.game === "match" ? `${r.score} điểm · ` : ""}đúng ngay lần đầu {r.correct}/{r.total}
          {newBest ? " · kỷ lục mới" : best[r.game] !== undefined ? ` · kỷ lục ${formatBest(r.game, best[r.game]!)}` : ""}
        </p>
        {r.missed.length > 0 && (
          <div className="missed-list">
            <h2>Cần ôn lại ({r.missed.length})</h2>
            <ul>
              {r.missed.map((m) => (
                <li key={m.key}>
                  <strong lang="en">{m.term}</strong> — {m.meaningVi}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="actions">
          {r.missed.length > 0 && (
            <button type="button" className="btn" onClick={() => start(r.game, r.missed)}>
              Chơi lại các từ sai
            </button>
          )}
          <button type="button" className={`btn ${r.missed.length ? "ghost" : ""}`} onClick={() => start(r.game, targets)}>
            Chơi lại
          </button>
          <button type="button" className="btn ghost" onClick={() => setPlay(null)}>
            Chọn trò khác
          </button>
        </div>
      </section>
    );
  }

  if (play) {
    const Game = COMPONENTS[play.game];
    const info = GAMES.find((g) => g.id === play.game)!;
    return (
      <section className="flashcard-wrap">
        <div className="game-top">
          <h2>{info.name}</h2>
          <button type="button" className="btn ghost small" onClick={() => setPlay(null)}>
            Thoát
          </button>
        </div>
        <Game key={play.seed} targets={play.targets} pool={pool} seed={play.seed} onDone={finish} />
      </section>
    );
  }

  return (
    <>
      <fieldset className="game-source">
        <legend>Ôn từ nào?</legend>
        <div className="source-tabs" role="radiogroup">
          {(
            [
              ["saved", `Sổ từ của tôi (${saved.length})`],
              ["module", "Theo module"],
              ["lesson", "Theo bài"],
            ] as const
          ).map(([k, label]) => (
            <label key={k} className={kind === k ? "on" : ""}>
              <input type="radio" name="source" value={k} checked={kind === k} onChange={() => setKind(k)} />
              {label}
            </label>
          ))}
        </div>
        {kind === "module" && (
          <select value={moduleId} onChange={(e) => setModuleId(e.target.value)} aria-label="Module">
            {modules.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        )}
        {kind === "lesson" && (
          <select value={lessonId} onChange={(e) => setLessonId(e.target.value)} aria-label="Bài">
            {lessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </select>
        )}
        <p className="muted">
          {targets.length} thuật ngữ.{" "}
          {kind === "saved" && saved.length === 0 && (
            <>
              Sổ từ đang trống — lưu thuật ngữ khi học <Link href="/curriculum/">các bài</Link>, hoặc ôn theo module.
            </>
          )}
        </p>
      </fieldset>

      <ul className="game-list">
        {GAMES.map((g) => {
          const enough = targets.length >= g.minTargets && pool.length >= g.minPool;
          return (
            <li key={g.id}>
              <button type="button" className="game-card" disabled={!enough} onClick={() => start(g.id, targets)}>
                <span className="game-name">{g.name}</span>
                <span className="game-blurb">{g.blurb}</span>
                <span className="game-best">
                  {!enough ? `Cần ít nhất ${g.minTargets} thuật ngữ` : best[g.id] !== undefined ? `Kỷ lục: ${formatBest(g.id, best[g.id]!)}` : "Chưa chơi"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
