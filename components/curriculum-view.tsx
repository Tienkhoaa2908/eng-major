"use client";

import Link from "next/link";
import type { LessonOutline, Module } from "@/lib/content-types";
import { lessonMastery, MASTERY_LABEL } from "@/lib/progress";
import { useProgress } from "./progress-provider";

interface Props {
  parts: { part: number; title: string; modules: { module: Module; lessons: (LessonOutline & { authored: boolean })[]; testable: boolean }[] }[];
}

export function CurriculumView({ parts }: Props) {
  const { progress } = useProgress();
  const all = parts.flatMap((p) => p.modules.flatMap((m) => m.lessons));
  const studied = all.filter((l) => lessonMastery(progress, l.id, l.moduleId) !== "none").length;
  const authored = all.filter((l) => l.authored).length;

  return (
    <>
      <div className="curr-summary">
        <div>
          <strong>{studied}</strong>/{all.length} bài đã học
        </div>
        <div>
          <strong>{authored}</strong>/{all.length} bài đã soạn
        </div>
        <div className="bar" aria-hidden="true">
          <span style={{ width: `${(studied / all.length) * 100}%` }} />
        </div>
      </div>

      {parts.map((p) => (
        <section key={p.part} className="part">
          <h2 className="part-title">{p.title}</h2>
          {p.modules.map(({ module: m, lessons, testable }) => {
            const ms = progress.modules[m.id];
            return (
              <section key={m.id} className={`module d-${m.domain}`} aria-labelledby={`mod-${m.id}`}>
                <header className="module-head">
                  <h3 id={`mod-${m.id}`}>
                    <span className="mod-n">M{m.number}</span> {m.title.vi}
                  </h3>
                  <p lang="en" className="module-en">
                    {m.title.en}
                  </p>
                  <p className="muted">{m.summaryVi}</p>
                </header>
                <ol className="lesson-list">
                  {lessons.map((l) => {
                    const mastery = lessonMastery(progress, l.id, l.moduleId);
                    const body = (
                      <>
                        <span className="l-num">{l.number}</span>
                        <span className="l-title">
                          <span>{l.title.vi}</span>
                          <span lang="en" className="l-en">
                            {l.title.en}
                          </span>
                        </span>
                        <span className={`mastery m-${mastery}`}>{l.authored ? MASTERY_LABEL[mastery] : "Đang soạn"}</span>
                      </>
                    );
                    return (
                      <li key={l.id} className={l.authored ? "" : "pending"}>
                        {l.authored ? <Link href={`/lesson/${l.id}/`}>{body}</Link> : <div>{body}</div>}
                      </li>
                    );
                  })}
                </ol>
                {testable && (
                  <p className="module-test-link">
                    <Link href={`/module/${m.id}/`}>Kiểm tra module {m.number}</Link>
                    {ms && <span className="muted"> · tốt nhất {Math.round(ms.bestScore * 100)}%</span>}
                  </p>
                )}
              </section>
            );
          })}
        </section>
      ))}
    </>
  );
}
