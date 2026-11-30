"use client";

import { useEffect, useRef } from "react";
import { blankSentence, type GameItem, type GameResult } from "@/lib/games";

export interface GameProps {
  targets: GameItem[];
  pool: GameItem[];
  seed: number;
  onDone: (r: GameResult) => void;
}

/** Phím 1–n chọn đáp án (bỏ qua khi đang gõ trong ô nhập) */
export function useNumberKeys(n: number, onPick: (i: number) => void, enabled: boolean) {
  const cb = useRef(onPick);
  cb.current = onPick;
  useEffect(() => {
    if (!enabled) return;
    const h = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = Number(e.key);
      if (Number.isInteger(k) && k >= 1 && k <= n) {
        e.preventDefault();
        cb.current(k - 1);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [n, enabled]);
}

export function ChoiceList({
  choices,
  answer,
  picked,
  struck = [],
  onPick,
  lang,
  className = "",
}: {
  choices: string[];
  answer: number;
  /** đã chốt: hiện đúng/sai */
  picked: number | null;
  /** đáp án sai đã bị loại (Lật chữ) */
  struck?: number[];
  onPick: (i: number) => void;
  lang?: string;
  className?: string;
}) {
  const locked = picked !== null;
  useNumberKeys(choices.length, (i) => !locked && !struck.includes(i) && onPick(i), !locked);
  return (
    <div className={`choices game-choices ${className}`}>
      {choices.map((c, i) => {
        const cls = locked ? (i === answer ? "right" : i === picked ? "wrong" : "") : struck.includes(i) ? "wrong struck" : "";
        return (
          <button key={i} type="button" className={`choice ${cls}`} disabled={locked || struck.includes(i)} onClick={() => onPick(i)} lang={lang}>
            <span className="choice-key">{i + 1}</span> {c}
          </button>
        );
      })}
    </div>
  );
}

/** Câu gốc, thuật ngữ được tô đậm */
export function SourceSentence({ item }: { item: GameItem }) {
  const b = blankSentence(item.sentence, item.term);
  return (
    <blockquote lang="en">
      {b ? (
        <>
          {b.before}
          <mark>{b.form}</mark>
          {b.after}
        </>
      ) : (
        item.sentence
      )}
    </blockquote>
  );
}

export function Feedback({ item, ok, note, onNext, last }: { item: GameItem; ok: boolean; note?: string; onNext: () => void; last: boolean }) {
  return (
    <div className="fc-back game-feedback" role="status">
      <p className={ok ? "ok" : "bad"}>{ok ? "Chính xác" : "Chưa đúng"}{note ? ` — ${note}` : ""}</p>
      <p className="fc-answer" lang="en">
        {item.term}
      </p>
      <p>{item.meaningVi}</p>
      <SourceSentence item={item} />
      <button type="button" className="btn" onClick={onNext} autoFocus>
        {last ? "Xem kết quả" : "Câu tiếp"}
      </button>
    </div>
  );
}

export function RoundHeader({ index, total, score, extra }: { index: number; total: number; score: number; extra?: React.ReactNode }) {
  return (
    <div className="game-header">
      <span>
        Câu {index + 1}/{total}
      </span>
      {extra}
      <span className="game-score">{score} điểm</span>
    </div>
  );
}
