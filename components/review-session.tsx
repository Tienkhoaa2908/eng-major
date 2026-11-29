"use client";

import Link from "next/link";
import { useState } from "react";
import { applyReview, currentStreak, dayKey, dueTerms, type SavedTerm } from "@/lib/progress";
import { previewIntervals, Rating, type ReviewGrade } from "@/lib/srs";
import { useProgress } from "./progress-provider";

const MAX_PER_SESSION = 60;
type Mode = "meaning" | "cloze" | "term";

function modeFor(t: SavedTerm): Mode {
  const blankable = new RegExp(t.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i").test(t.sentence);
  const modes: Mode[] = [t.meaningVi || t.definitionEn ? "meaning" : null, blankable ? "cloze" : null, "term"].filter(Boolean) as Mode[];
  return modes[t.card.reps % modes.length];
}

function blank(sentence: string, term: string) {
  return sentence.replace(new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "_____");
}

export function ReviewSession() {
  const { progress, ready, update } = useProgress();
  const [queue, setQueue] = useState<{ key: string; repeat: boolean }[] | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [typed, setTyped] = useState("");
  const [doneCount, setDoneCount] = useState(0);

  const now = new Date();
  const due = ready ? dueTerms(progress, now) : [];
  const today = progress.days[dayKey(now)]?.reviews ?? 0;
  const goal = progress.settings.dailyGoalReviews;

  if (!ready) return <p className="muted">Đang tải…</p>;

  if (queue === null) {
    const total = Object.keys(progress.terms).length;
    return (
      <section className="review-start">
        <p className="big-number">{due.length}</p>
        <p>thẻ đến hạn hôm nay</p>
        <p className="muted">
          Hôm nay đã ôn {today}/{goal} thẻ · sổ từ có {total} từ
          {progress.settings.streakEnabled && <> · chuỗi {currentStreak(progress, now)} ngày</>}
        </p>
        {due.length > 0 ? (
          <button
            type="button"
            className="btn"
            onClick={() => {
              setQueue(due.slice(0, MAX_PER_SESSION).map((t) => ({ key: t.key, repeat: false })));
              setDoneCount(0);
            }}
          >
            Bắt đầu ôn {Math.min(due.length, MAX_PER_SESSION)} thẻ
          </button>
        ) : total === 0 ? (
          <p>
            Sổ từ đang trống. Vào <Link href="/curriculum/">chương trình học</Link>, đọc một bài và lưu thuật ngữ.
          </p>
        ) : (
          <p>Không có thẻ nào đến hạn. Quay lại sau, hoặc học bài mới.</p>
        )}
      </section>
    );
  }

  if (queue.length === 0) {
    return (
      <section className="review-start">
        <p className="big-number">{doneCount}</p>
        <p>thẻ đã ôn xong trong lượt này</p>
        <p className="muted">
          Hôm nay: {today}/{goal} thẻ{today >= goal ? " — đã đạt mục tiêu" : ""}
        </p>
        <div className="actions">
          <button type="button" className="btn" onClick={() => setQueue(null)}>
            Về màn ôn tập
          </button>
          <Link className="btn ghost" href="/">
            Về trang chủ
          </Link>
        </div>
      </section>
    );
  }

  const head = queue[0];
  const t = progress.terms[head.key];
  if (!t) {
    // Thẻ bị xoá ở tab khác giữa chừng
    return (
      <button type="button" className="btn" onClick={() => setQueue(queue.slice(1))}>
        Thẻ không còn trong sổ từ — bỏ qua
      </button>
    );
  }
  const mode = modeFor(t);
  const intervals = previewIntervals(t.card, new Date());

  const finish = (grade: ReviewGrade | null) => {
    if (!head.repeat && grade !== null) update((p) => applyReview(p, head.key, grade, new Date()));
    const again = grade === Rating.Again || grade === null;
    setQueue((q) => {
      const rest = q!.slice(1);
      return again ? [...rest, { key: head.key, repeat: true }] : rest;
    });
    if (!again) setDoneCount((n) => n + 1);
    setRevealed(false);
    setTyped("");
  };

  const typedRight = typed.trim().toLowerCase() === t.term.toLowerCase();

  return (
    <section className="flashcard-wrap">
      <p className="muted">
        Còn {queue.length} thẻ{head.repeat && " · làm lại (không tính vào lịch ôn)"}
      </p>
      <div className="flashcard">
        <p className="fc-mode">{mode === "meaning" ? "Nhớ lại thuật ngữ" : mode === "cloze" ? "Điền từ vào câu gốc" : "Nhớ lại nghĩa"}</p>
        {mode === "meaning" && (
          <>
            {t.meaningVi && <p className="fc-front">{t.meaningVi}</p>}
            <p className="fc-def" lang="en">
              {t.definitionEn}
            </p>
          </>
        )}
        {mode === "cloze" && (
          <p className="fc-sentence" lang="en">
            {blank(t.sentence, t.term)}
          </p>
        )}
        {mode === "term" && (
          <p className="fc-front" lang="en">
            {t.term}
          </p>
        )}

        {mode !== "term" && !revealed && (
          <form
            className="cloze"
            onSubmit={(e) => {
              e.preventDefault();
              setRevealed(true);
            }}
          >
            <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Gõ thuật ngữ (không bắt buộc)" aria-label="Thuật ngữ" lang="en" autoComplete="off" spellCheck={false} />
          </form>
        )}

        {revealed ? (
          <div className="fc-back">
            {typed.trim() && <p className={typedRight ? "ok" : "bad"}>{typedRight ? "Gõ đúng." : `Bạn gõ: ${typed}`}</p>}
            <p className="fc-answer" lang="en">
              {t.term}
            </p>
            {t.meaningVi && <p>{t.meaningVi}</p>}
            {mode !== "meaning" && t.definitionEn && (
              <p className="fc-def" lang="en">
                {t.definitionEn}
              </p>
            )}
            <blockquote lang="en">{t.sentence}</blockquote>
          </div>
        ) : (
          <button type="button" className="btn" onClick={() => setRevealed(true)}>
            Xem đáp án
          </button>
        )}
      </div>

      {revealed &&
        (head.repeat ? (
          <div className="grades">
            <button type="button" className="grade again" onClick={() => finish(null)}>
              Chưa nhớ
            </button>
            <button type="button" className="grade good" onClick={() => finish(Rating.Good)}>
              Nhớ rồi
            </button>
          </div>
        ) : (
          <div className="grades">
            <button type="button" className="grade again" onClick={() => finish(Rating.Again)}>
              Quên<span>{intervals.again}</span>
            </button>
            <button type="button" className="grade hard" onClick={() => finish(Rating.Hard)}>
              Khó<span>{intervals.hard}</span>
            </button>
            <button type="button" className="grade good" onClick={() => finish(Rating.Good)}>
              Nhớ<span>{intervals.good}</span>
            </button>
            <button type="button" className="grade easy" onClick={() => finish(Rating.Easy)}>
              Dễ<span>{intervals.easy}</span>
            </button>
          </div>
        ))}
    </section>
  );
}
