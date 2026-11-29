"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Lesson, LessonOutline, Question } from "@/lib/content-types";
import { lessonMastery, MASTERY_LABEL, recordLessonResult, saveTerm, termStatus } from "@/lib/progress";
import { useProgress } from "./progress-provider";
import { Markdown } from "./markdown";
import { QuestionCard } from "./question-card";
import { ReadingText } from "./reading-text";

interface Props {
  lesson: Lesson;
  interleaved: { lessonId: string; lessonTitle: string; question: Question }[];
  prerequisites: LessonOutline[];
  next?: LessonOutline;
  nextAuthored: boolean;
}

export function LessonPlayer({ lesson, interleaved, prerequisites, next, nextAuthored }: Props) {
  const { progress, ready, update } = useProgress();
  const steps = useMemo(
    () => [
      { id: "warmup", label: "Khởi động" },
      ...lesson.readings.map((r, i) => ({ id: r.id, label: `Đọc ${i + 1}` })),
      { id: "lecture", label: "Bài giảng" },
      { id: "skill", label: "Kỹ năng đọc" },
      { id: "quiz", label: "Kiểm tra" },
      { id: "summary", label: "Tổng kết" },
    ],
    [lesson],
  );
  const [step, setStep] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const go = (i: number) => {
    setStep(i);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Kiểm tra cuối bài: tính lần trả lời đầu; ghi kết quả một lần khi trả lời đủ
  const quizItems = useMemo(
    () => [
      ...lesson.quiz.map((q) => ({ key: q.id, question: q, tag: undefined as string | undefined })),
      ...interleaved.map((x) => ({ key: `${x.lessonId}:${x.question.id}`, question: x.question, tag: `Ôn lại: ${x.lessonTitle}` })),
    ],
    [lesson, interleaved],
  );
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [attempt, setAttempt] = useState(0);
  const [recorded, setRecorded] = useState(false);
  const [retry, setRetry] = useState<{ key: string; round: number }[]>([]);
  const done = Object.keys(answers).length === quizItems.length;
  const score = done ? Object.values(answers).filter(Boolean).length / quizItems.length : 0;

  useEffect(() => {
    if (done && !recorded) {
      update((p) => recordLessonResult(p, lesson.id, score, new Date()));
      setRecorded(true);
      setRetry(Object.entries(answers).filter(([, ok]) => !ok).map(([key]) => ({ key, round: 0 })));
    }
  }, [done, recorded, score, answers, lesson.id, update]);

  const restartQuiz = () => {
    setAnswers({});
    setRecorded(false);
    setRetry([]);
    setAttempt((a) => a + 1);
  };

  const missingPrereqs = ready ? prerequisites.filter((p) => lessonMastery(progress, p.id, p.moduleId) === "none") : [];
  const known = lesson.glossary.filter((t) => termStatus(progress, t.term) === "known").length;
  const knownPct = lesson.glossary.length ? Math.round((known / lesson.glossary.length) * 100) : 0;
  const mastery = lessonMastery(progress, lesson.id, lesson.moduleId);
  const lang = progress.settings.lectureLang;
  const current = steps[step];
  const reading = lesson.readings.find((r) => r.id === current.id);
  const unsaved = lesson.glossary.filter((t) => termStatus(progress, t.term) === "new");

  const saveAll = () =>
    update((p) =>
      lesson.glossary.reduce(
        (acc, t) => saveTerm(acc, { term: t.term, definitionEn: t.definitionEn, meaningVi: t.meaningVi, sentence: t.exampleSentence, lessonId: lesson.id }, new Date()),
        p,
      ),
    );

  return (
    <article className="lesson" ref={top}>
      <header className="lesson-head">
        <p className="lesson-kicker">
          Bài {lesson.number} <span aria-hidden="true">/</span> 60
        </p>
        <h1 lang="en">{lesson.title.en}</h1>
        <p className="lesson-vi">{lesson.title.vi}</p>
        <div className="lesson-meta">
          <span className={`mastery m-${mastery}`}>{MASTERY_LABEL[mastery]}</span>
          <span>
            Thuật ngữ đã biết: <strong>{knownPct}%</strong> ({known}/{lesson.glossary.length})
          </span>
        </div>
        {missingPrereqs.length > 0 && (
          <p className="prereq-warn">
            Nên học trước:{" "}
            {missingPrereqs.map((p, i) => (
              <span key={p.id}>
                {i > 0 && ", "}
                <Link href={`/lesson/${p.id}/`}>
                  Bài {p.number}. {p.title.vi}
                </Link>
              </span>
            ))}
          </p>
        )}
      </header>

      <nav className="stepper" aria-label="Các bước của bài">
        {steps.map((s, i) => (
          <button key={s.id} type="button" className={i === step ? "on" : i < step ? "past" : ""} aria-current={i === step ? "step" : undefined} onClick={() => go(i)}>
            <span className="step-n">{i + 1}</span>
            {s.label}
          </button>
        ))}
      </nav>

      <div className="lesson-body">
        {current.id === "warmup" && (
          <section>
            <h2>Mục tiêu</h2>
            <ul className="objectives">
              {lesson.objectivesVi.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
            <h2>Đoán trước khi đọc</h2>
            <p className="muted">Trả lời theo phỏng đoán. Câu này không tính điểm; mục đích là để bạn đọc có chủ đích.</p>
            {lesson.warmup.map((q) => (
              <QuestionCard key={q.id} question={q} graded={false} />
            ))}
            <h2>Thuật ngữ sẽ gặp</h2>
            <ul className="term-preview">
              {lesson.glossary.map((t) => (
                <li key={t.id}>
                  <span lang="en" className={`chip st-${termStatus(progress, t.term)}`}>
                    {t.term}
                  </span>
                </li>
              ))}
            </ul>
            <p className="muted">Đoán nghĩa trước; trong bài đọc, chạm vào từ được tô để xem nghĩa.</p>
          </section>
        )}

        {reading && (
          <section>
            <div className="reading-head">
              <h2 lang="en">{reading.title}</h2>
              <span className="level" title="Độ khó tiếng Anh ước lượng (CEFR)">
                {reading.level}
              </span>
            </div>
            <p className="source-line">
              Nguồn: <a href={reading.source.url} target="_blank" rel="noreferrer">{reading.source.title}</a> · {reading.source.author} · {reading.source.license}
            </p>
            <div className="legend" aria-hidden="true">
              <span className="chip st-new">từ mới</span>
              <span className="chip st-learning">đang học</span>
              <span className="chip st-known">đã biết</span>
              <span className="muted">Chạm từ bất kỳ để tra nghĩa</span>
            </div>
            <ReadingText text={reading.text} glossary={lesson.glossary} lessonId={lesson.id} />
            {reading.guided.length > 0 && (
              <>
                <h3>Câu hỏi dẫn dắt</h3>
                {reading.guided.map((q) => (
                  <QuestionCard key={q.id} question={q} graded={false} />
                ))}
              </>
            )}
          </section>
        )}

        {current.id === "lecture" && (
          <section>
            <div className="lecture-head">
              <h2>Bài giảng</h2>
              <div className="lang-toggle" role="group" aria-label="Ngôn ngữ bài giảng">
                {(["vi", "en"] as const).map((l) => (
                  <button key={l} type="button" aria-pressed={lang === l} onClick={() => update((p) => ({ ...p, settings: { ...p.settings, lectureLang: l } }))}>
                    {l === "vi" ? "Tiếng Việt" : "English"}
                  </button>
                ))}
              </div>
            </div>
            <div lang={lang}>
              <Markdown className="prose lecture">{lesson.lecture[lang]}</Markdown>
            </div>
          </section>
        )}

        {current.id === "skill" && (
          <section>
            <h2>Kỹ năng đọc: {lesson.readingSkill}</h2>
            <Markdown>{lesson.readingSkillDetail.explanationVi}</Markdown>
            <h3>Ví dụ trong bài</h3>
            {lesson.readingSkillDetail.examples.map((e) => (
              <blockquote key={e} className="skill-example" lang="en">
                {e}
              </blockquote>
            ))}
          </section>
        )}

        {current.id === "quiz" && (
          <section key={attempt}>
            <h2>Kiểm tra cuối bài</h2>
            <p className="muted">
              {quizItems.length} câu. Điểm tính theo lần trả lời đầu; câu sai sẽ được hỏi lại ở cuối cho tới khi đúng.
            </p>
            {quizItems.map((it, i) => (
              <QuestionCard
                key={it.key}
                question={it.question}
                number={i + 1}
                tag={it.tag}
                onAnswered={(ok) => setAnswers((a) => (it.key in a ? a : { ...a, [it.key]: ok }))}
              />
            ))}
            {done && (
              <div className="result">
                <p className="score">
                  {Math.round(score * 100)}% <span>đúng lần đầu</span>
                </p>
                <p>Mức hiện tại: {MASTERY_LABEL[lessonMastery(progress, lesson.id, lesson.moduleId)]}</p>
                {retry.length > 0 && (
                  <>
                    <h3>Ôn lại câu sai</h3>
                    <p className="muted">Không đổi điểm. Câu sai lần nữa sẽ quay lại cuối danh sách.</p>
                    {retry.slice(0, 1).map((r) => {
                      const it = quizItems.find((x) => x.key === r.key)!;
                      return (
                        <QuestionCard
                          key={`${r.key}-${r.round}`}
                          question={it.question}
                          tag="Làm lại"
                          onAnswered={(ok) =>
                            window.setTimeout(() => setRetry((q) => (ok ? q.slice(1) : [...q.slice(1), { key: r.key, round: r.round + 1 }])), ok ? 900 : 1600)
                          }
                        />
                      );
                    })}
                  </>
                )}
                {retry.length === 0 && <p>Đã hoàn thành mọi câu.</p>}
                <div className="actions">
                  <button type="button" className="btn" onClick={() => go(steps.length - 1)}>
                    Sang tổng kết
                  </button>
                  <button type="button" className="btn ghost" onClick={restartQuiz}>
                    Làm lại bài kiểm tra
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {current.id === "summary" && (
          <section>
            <h2>Tổng kết</h2>
            <p>
              Mức: <span className={`mastery m-${mastery}`}>{MASTERY_LABEL[mastery]}</span>
              {progress.lessons[lesson.id] && <> · điểm lần đầu {Math.round(progress.lessons[lesson.id].firstScore * 100)}%</>}
            </p>
            <h3>Thuật ngữ của bài</h3>
            <table className="term-table">
              <thead>
                <tr>
                  <th>Thuật ngữ</th>
                  <th>Nghĩa</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {lesson.glossary.map((t) => {
                  const st = termStatus(progress, t.term);
                  return (
                    <tr key={t.id}>
                      <td lang="en">{t.term}</td>
                      <td>{t.meaningVi}</td>
                      <td>
                        <span className={`chip st-${st}`}>{st === "new" ? "chưa lưu" : st === "learning" ? "đang học" : "đã biết"}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="actions">
              <button type="button" className="btn" disabled={unsaved.length === 0} onClick={saveAll}>
                {unsaved.length ? `Lưu ${unsaved.length} thuật ngữ vào lịch ôn` : "Đã lưu mọi thuật ngữ"}
              </button>
              <Link className="btn ghost" href="/review/">
                Ôn tập
              </Link>
              {next && (
                <Link className="btn ghost" href={nextAuthored ? `/lesson/${next.id}/` : "/curriculum/"}>
                  Bài {next.number}: {next.title.vi}
                  {!nextAuthored && " (đang soạn)"}
                </Link>
              )}
            </div>
          </section>
        )}
      </div>

      <footer className="lesson-nav">
        <button type="button" className="btn ghost" disabled={step === 0} onClick={() => go(step - 1)}>
          Bước trước
        </button>
        <span className="muted">
          {step + 1}/{steps.length}
        </span>
        <button type="button" className="btn" disabled={step === steps.length - 1} onClick={() => go(step + 1)}>
          Bước tiếp
        </button>
      </footer>
    </article>
  );
}
