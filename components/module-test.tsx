"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Question } from "@/lib/content-types";
import { seededShuffle } from "@/lib/grading";
import { recordModuleResult } from "@/lib/progress";
import { useProgress } from "./progress-provider";
import { QuestionCard } from "./question-card";

const MAX_QUESTIONS = 20;

export function ModuleTest({
  moduleId,
  pool,
}: {
  moduleId: string;
  pool: { key: string; lessonTitle: string; question: Question }[];
}) {
  const { progress, update } = useProgress();
  const [seed, setSeed] = useState(1);
  useEffect(() => setSeed(Date.now() % 100000), []);
  const items = useMemo(() => seededShuffle(pool, seed).slice(0, MAX_QUESTIONS), [pool, seed]);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [recorded, setRecorded] = useState(false);
  const done = items.length > 0 && Object.keys(answers).length === items.length;
  const score = done ? Object.values(answers).filter(Boolean).length / items.length : 0;

  useEffect(() => {
    if (done && !recorded) {
      update((p) => recordModuleResult(p, moduleId, score, new Date()));
      setRecorded(true);
    }
  }, [done, recorded, moduleId, score, update]);

  if (items.length === 0) return <p>Module này chưa có bài nào được soạn.</p>;

  const best = progress.modules[moduleId]?.bestScore;
  return (
    <div key={seed}>
      <p className="muted">
        {items.length} câu, trộn từ các bài trong module và module trước. Đạt từ 80% thì các bài Vững trong module lên mức Thành thạo.
        {best !== undefined && <> Kết quả tốt nhất: {Math.round(best * 100)}%.</>}
      </p>
      {items.map((it, i) => (
        <QuestionCard
          key={it.key}
          question={it.question}
          number={i + 1}
          tag={it.lessonTitle}
          onAnswered={(ok) => setAnswers((a) => (it.key in a ? a : { ...a, [it.key]: ok }))}
        />
      ))}
      {done && (
        <div className="result">
          <p className="score">
            {Math.round(score * 100)}% <span>đúng</span>
          </p>
          <p>{score >= 0.8 ? "Đạt. Các bài đã Vững trong module được nâng lên Thành thạo." : "Chưa đạt 80%. Xem lại các bài có câu sai rồi làm lại."}</p>
          <div className="actions">
            <button
              type="button"
              className="btn"
              onClick={() => {
                setAnswers({});
                setRecorded(false);
                setSeed((s) => s + 7919);
              }}
            >
              Làm đề khác
            </button>
            <Link className="btn ghost" href="/curriculum/">
              Về chương trình
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
