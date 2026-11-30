"use client";

import { useState } from "react";
import { blankSentence, checkTyped, clozePoints, letterCount, makeRng, pickTargets, ROUNDS, type GameItem, type TypedVerdict } from "@/lib/games";
import { Feedback, RoundHeader, type GameProps } from "./shared";

export function ClozeGame({ targets, seed, onDone }: GameProps) {
  const [rounds] = useState(() => {
    const rng = makeRng(seed);
    const blankable = targets.filter((t) => blankSentence(t.sentence, t.term));
    return pickTargets(blankable, ROUNDS, rng).map((item) => ({ item, blank: blankSentence(item.sentence, item.term)! }));
  });
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [hints, setHints] = useState(0);
  const [verdict, setVerdict] = useState<TypedVerdict | null>(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [missed, setMissed] = useState<GameItem[]>([]);

  if (rounds.length === 0) {
    return <p className="muted">Không có câu nào điền được từ nguồn này. Chọn nguồn khác.</p>;
  }

  const r = rounds[i];
  const ok = verdict === "right" || verdict === "typo";

  const submit = (skip = false) => {
    if (verdict) return;
    const v = skip ? "wrong" : checkTyped(typed, r.item.term, r.blank.form);
    setVerdict(v);
    if (v === "wrong") setMissed((m) => (m.some((x) => x.key === r.item.key) ? m : [...m, r.item]));
    else {
      setScore((s) => s + clozePoints(hints));
      if (hints === 0) setCorrect((n) => n + 1);
    }
  };

  const next = () => {
    if (i + 1 >= rounds.length) {
      onDone({ game: "cloze", score, correct, total: rounds.length, missed });
      return;
    }
    setI(i + 1);
    setTyped("");
    setHints(0);
    setVerdict(null);
  };

  return (
    <div className="flashcard game">
      <RoundHeader index={i} total={rounds.length} score={score} extra={!verdict ? <span className="game-streak">Đúng được +{clozePoints(hints)}</span> : null} />
      <p className="fc-mode">Điền thuật ngữ vào câu gốc</p>
      <p className="fc-sentence" lang="en">
        {r.blank.before}
        <span className="blank">{verdict ? r.blank.form : "_____"}</span>
        {r.blank.after}
      </p>
      {hints >= 1 && <p className="hint">Nghĩa: {r.item.meaningVi}</p>}
      {hints >= 2 && (
        <p className="hint" lang="en">
          Bắt đầu bằng “{r.item.term[0]}”, {letterCount(r.item.term)} chữ cái
          {/\s/.test(r.item.term.trim()) ? `, ${r.item.term.trim().split(/\s+/).length} từ` : ""}
        </p>
      )}
      {!verdict && (
        <form
          className="cloze"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Gõ thuật ngữ" aria-label="Thuật ngữ cần điền" lang="en" autoComplete="off" spellCheck={false} autoFocus key={i} />
          <button type="submit" className="btn" disabled={!typed.trim()}>
            Kiểm tra
          </button>
          <button type="button" className="btn ghost" onClick={() => setHints((h) => h + 1)} disabled={hints >= 2}>
            Gợi ý {hints < 2 ? `(${hints === 0 ? "nghĩa" : "chữ đầu"})` : ""}
          </button>
          <button type="button" className="btn ghost" onClick={() => submit(true)}>
            Bỏ qua
          </button>
        </form>
      )}
      {verdict && (
        <Feedback
          item={r.item}
          ok={ok}
          note={verdict === "typo" ? `gần đúng, bạn gõ “${typed.trim()}”` : verdict === "wrong" && typed.trim() ? `bạn gõ “${typed.trim()}”` : undefined}
          onNext={next}
          last={i + 1 >= rounds.length}
        />
      )}
    </div>
  );
}
