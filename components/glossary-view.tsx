"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { removeTerm, setKnown, termStatus, type TermStatus } from "@/lib/progress";
import { useProgress } from "./progress-provider";
import { STATUS_LABEL } from "./reading-text";

export function GlossaryView({ lessonTitles }: { lessonTitles: Record<string, string> }) {
  const { progress, ready, update } = useProgress();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<TermStatus | "all">("all");

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return Object.values(progress.terms)
      .map((t) => ({ ...t, status: termStatus(progress, t.term) }))
      .filter((t) => filter === "all" || t.status === filter)
      .filter((t) => !needle || t.term.includes(needle) || t.meaningVi.toLowerCase().includes(needle))
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [progress, q, filter]);

  if (!ready) return <p className="muted">Đang tải…</p>;
  const total = Object.keys(progress.terms).length;
  if (total === 0)
    return (
      <p>
        Sổ từ trống. Khi đọc bài, chạm vào từ và chọn <em>Lưu vào sổ từ</em>, hoặc lưu cả danh sách ở bước Tổng kết.{" "}
        <Link href="/curriculum/">Mở chương trình học</Link>
      </p>
    );

  return (
    <>
      <div className="toolbar">
        <input type="search" placeholder="Tìm thuật ngữ hoặc nghĩa" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Tìm" />
        <div className="seg" role="group" aria-label="Lọc trạng thái">
          {(["all", "learning", "known"] as const).map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f === "all" ? `Tất cả (${total})` : STATUS_LABEL[f]}
            </button>
          ))}
        </div>
      </div>
      <table className="term-table full">
        <thead>
          <tr>
            <th>Thuật ngữ</th>
            <th>Nghĩa</th>
            <th>Câu gốc</th>
            <th>Lần ôn tới</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr key={t.key}>
              <td lang="en">
                <strong>{t.term}</strong>
                <span className={`chip st-${t.status}`}>{STATUS_LABEL[t.status]}</span>
              </td>
              <td>
                {t.meaningVi && <div>{t.meaningVi}</div>}
                <div className="muted" lang="en">
                  {t.definitionEn}
                </div>
              </td>
              <td lang="en" className="sentence">
                {t.sentence}
                {t.lessonId && lessonTitles[t.lessonId] && (
                  <div className="muted">
                    <Link href={`/lesson/${t.lessonId}/`}>{lessonTitles[t.lessonId]}</Link>
                  </div>
                )}
              </td>
              <td>{t.known ? "—" : new Date(t.card.due).toLocaleDateString("vi-VN")}</td>
              <td className="row-actions">
                <button type="button" className="link" onClick={() => update((p) => setKnown(p, t.key, !t.known))}>
                  {t.known ? "Học lại" : "Đã biết"}
                </button>
                <button
                  type="button"
                  className="link danger"
                  onClick={() => {
                    if (window.confirm(`Xoá "${t.term}" khỏi sổ từ? Lịch ôn của từ này sẽ mất.`)) update((p) => removeTerm(p, t.key));
                  }}
                >
                  Xoá
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && <p className="muted">Không có từ nào khớp bộ lọc.</p>}
    </>
  );
}
