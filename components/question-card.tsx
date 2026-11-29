"use client";

import { useMemo, useState } from "react";
import type { Question } from "@/lib/content-types";
import { gradeQuestion, seededShuffle, type Response } from "@/lib/grading";

const TFNG: { value: "true" | "false" | "not-given"; label: string }[] = [
  { value: "true", label: "True" },
  { value: "false", label: "False" },
  { value: "not-given", label: "Not given" },
];

const TYPE_LABEL: Record<Question["type"], string> = {
  "multiple-choice": "Trắc nghiệm",
  "true-false-not-given": "True / False / Not given",
  cloze: "Điền từ",
  "match-term": "Nối thuật ngữ",
  "short-summary": "Tóm tắt (tự chấm)",
};

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/**
 * Một câu hỏi: trả lời một lần, hiện đúng/sai, giải thích và câu bằng chứng.
 * `graded=false` cho câu đoán trước (không chấm điểm, chỉ hiện đáp án).
 */
export function QuestionCard({
  question,
  number,
  tag,
  graded = true,
  onAnswered,
}: {
  question: Question;
  number?: number;
  tag?: string;
  graded?: boolean;
  onAnswered?: (correct: boolean) => void;
}) {
  const [response, setResponse] = useState<Response | null>(null);
  const [draft, setDraft] = useState("");
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [revealSummary, setRevealSummary] = useState(false);
  const answered = response !== null;
  const correct = answered ? gradeQuestion(question, response) : false;

  const definitions = useMemo(
    () => (question.type === "match-term" ? seededShuffle(question.pairs.map((p) => p.definition), hash(question.id)) : []),
    [question],
  );

  // Thứ tự hiển thị phương án: xáo cố định theo id câu, để đáp án đúng không luôn nằm ở A
  const choiceOrder = useMemo(
    () => (question.type === "multiple-choice" ? seededShuffle(question.choices.map((_, i) => i), hash(question.id + question.prompt)) : []),
    [question],
  );

  const submit = (r: Response) => {
    if (answered) return;
    setResponse(r);
    onAnswered?.(gradeQuestion(question, r));
  };

  return (
    <section className={`question ${answered ? (correct || !graded ? "is-right" : "is-wrong") : ""}`}>
      <header className="question-head">
        {number !== undefined && <span className="q-num">{number}</span>}
        <span className="q-type">{TYPE_LABEL[question.type]}</span>
        {tag && <span className="q-tag">{tag}</span>}
      </header>
      <p className="q-prompt" lang="en">
        {question.prompt}
      </p>

      {question.type === "multiple-choice" && (
        <div className="choices" role="group" aria-label="Lựa chọn">
          {choiceOrder.map((i, pos) => {
            const picked = response?.type === "multiple-choice" && response.choice === i;
            const state = answered ? (i === question.answer ? "right" : picked ? "wrong" : "") : "";
            return (
              <button key={i} type="button" className={`choice ${state}`} disabled={answered} lang="en" onClick={() => submit({ type: "multiple-choice", choice: i })}>
                <span className="choice-key">{String.fromCharCode(65 + pos)}</span>
                {question.choices[i]}
              </button>
            );
          })}
        </div>
      )}

      {question.type === "true-false-not-given" && (
        <div className="choices row" role="group" aria-label="Lựa chọn">
          {TFNG.map((o) => {
            const picked = response?.type === "true-false-not-given" && response.value === o.value;
            const state = answered ? (o.value === question.answer ? "right" : picked ? "wrong" : "") : "";
            return (
              <button key={o.value} type="button" className={`choice ${state}`} disabled={answered} onClick={() => submit({ type: "true-false-not-given", value: o.value })}>
                {o.label}
              </button>
            );
          })}
        </div>
      )}

      {question.type === "cloze" && (
        <form
          className="cloze"
          onSubmit={(e) => {
            e.preventDefault();
            if (draft.trim()) submit({ type: "cloze", text: draft });
          }}
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            disabled={answered}
            placeholder="Gõ từ còn thiếu"
            aria-label="Từ còn thiếu"
            autoComplete="off"
            spellCheck={false}
            lang="en"
          />
          <button type="submit" className="btn" disabled={answered || !draft.trim()}>
            Kiểm tra
          </button>
        </form>
      )}

      {question.type === "match-term" && (
        <div className="match">
          {question.pairs.map((p) => (
            <label key={p.term} className="match-row">
              <span className="match-term" lang="en">
                {p.term}
              </span>
              <select
                value={mapping[p.term] ?? ""}
                disabled={answered}
                onChange={(e) => setMapping((m) => ({ ...m, [p.term]: e.target.value }))}
                lang="en"
              >
                <option value="">Chọn định nghĩa…</option>
                {definitions.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              {answered && mapping[p.term] !== p.definition && (
                <span className="match-fix" lang="en">
                  → {p.definition}
                </span>
              )}
            </label>
          ))}
          {!answered && (
            <button
              type="button"
              className="btn"
              disabled={question.pairs.some((p) => !mapping[p.term])}
              onClick={() => submit({ type: "match-term", mapping })}
            >
              Kiểm tra
            </button>
          )}
        </div>
      )}

      {question.type === "short-summary" && (
        <div className="summary">
          <textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={3} disabled={answered} placeholder="Viết 1–2 câu bằng tiếng Anh" lang="en" aria-label="Câu trả lời" />
          {!revealSummary ? (
            <button type="button" className="btn" disabled={!draft.trim()} onClick={() => setRevealSummary(true)}>
              Xem bài mẫu để tự chấm
            </button>
          ) : (
            <>
              <blockquote className="sample" lang="en">
                {question.answer}
              </blockquote>
              {!answered && (
                <div className="self-grade">
                  <span>Ý chính của bạn đã đủ chưa?</span>
                  <button type="button" className="btn" onClick={() => submit({ type: "short-summary", selfGrade: true })}>
                    Đã đủ ý
                  </button>
                  <button type="button" className="btn ghost" onClick={() => submit({ type: "short-summary", selfGrade: false })}>
                    Còn thiếu
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {answered && (
        <div className="feedback" role="status">
          {graded ? (
            <p className="verdict">{correct ? "Đúng." : question.type === "cloze" ? `Chưa đúng. Đáp án: ${question.answer}` : "Chưa đúng."}</p>
          ) : (
            <p className="verdict">{question.type === "cloze" ? `Đáp án: ${question.answer}. ` : ""}Giữ câu này trong đầu khi đọc.</p>
          )}
          <p>{question.explanationVi}</p>
          <blockquote className="evidence" lang="en">
            <span className="evidence-label">Bằng chứng trong bài</span>
            {question.evidence}
          </blockquote>
        </div>
      )}
    </section>
  );
}
