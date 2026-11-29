"use client";

import { useRef, useState } from "react";
import type { LessonOutline } from "@/lib/content-types";
import { currentStreak, dayKey, lessonMastery, MASTERY_LABEL, migrateProgress, termStatus, type Mastery } from "@/lib/progress";
import { useProgress } from "./progress-provider";

export function ProgressView({ outline }: { outline: LessonOutline[] }) {
  const { progress, ready, update, replace, saveFailed } = useProgress();
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");
  if (!ready) return <p className="muted">Đang tải…</p>;

  const now = new Date();
  const counts = outline.reduce<Record<Mastery, number>>(
    (acc, l) => {
      acc[lessonMastery(progress, l.id, l.moduleId)]++;
      return acc;
    },
    { none: 0, learned: 0, understood: 0, solid: 0, mastered: 0 },
  );
  const terms = Object.values(progress.terms);
  const known = terms.filter((t) => termStatus(progress, t.term) === "known").length;
  const last14 = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (13 - i));
    const k = dayKey(d);
    return { k, label: `${d.getDate()}/${d.getMonth() + 1}`, reviews: progress.days[k]?.reviews ?? 0, lessons: progress.days[k]?.lessons ?? 0 };
  });
  const maxReviews = Math.max(progress.settings.dailyGoalReviews, ...last14.map((d) => d.reviews));

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `eng-major-progress-${dayKey(now)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importJson = async (f: File) => {
    try {
      const data = migrateProgress(JSON.parse(await f.text()));
      if (!window.confirm(`Thay tiến độ hiện tại bằng file này? (${Object.keys(data.lessons).length} bài, ${Object.keys(data.terms).length} từ)`)) return;
      replace(data);
      setMsg(saveFailed() ? "Đã đọc file nhưng trình duyệt không cho lưu (bộ nhớ đầy hoặc chế độ riêng tư)." : "Đã nhập tiến độ.");
    } catch {
      setMsg("File không phải JSON tiến độ hợp lệ.");
    }
  };

  return (
    <>
      <section className="stats">
        <div>
          <p className="today-label">Bài học</p>
          <ul className="mastery-counts">
            {(["mastered", "solid", "understood", "learned", "none"] as const).map((m) => (
              <li key={m}>
                <span className={`mastery m-${m}`}>{MASTERY_LABEL[m]}</span> {counts[m]}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="today-label">Sổ từ</p>
          <p className="today-big">{terms.length}</p>
          <p className="muted">{known} từ đã biết</p>
        </div>
        <div>
          <p className="today-label">Chuỗi ngày</p>
          <p className="today-big">{currentStreak(progress, now)}</p>
        </div>
      </section>

      <section>
        <h2>14 ngày gần nhất</h2>
        <div className="chart" role="img" aria-label="Số thẻ ôn mỗi ngày trong 14 ngày">
          {last14.map((d) => (
            <div key={d.k} className="chart-col" title={`${d.label}: ${d.reviews} thẻ, ${d.lessons} bài`}>
              <span className="chart-bar" style={{ height: `${(d.reviews / maxReviews) * 100}%` }} />
              {d.lessons > 0 && <span className="chart-dot" aria-hidden="true" />}
              <span className="chart-label">{d.label}</span>
            </div>
          ))}
        </div>
        <p className="muted">Cột: số thẻ ôn. Chấm: có hoàn thành bài học.</p>
      </section>

      <section>
        <h2>Cài đặt</h2>
        <label className="setting">
          <span>Mục tiêu ôn mỗi ngày (thẻ)</span>
          <input
            type="number"
            min={1}
            max={500}
            value={progress.settings.dailyGoalReviews}
            onChange={(e) => {
              const v = Math.round(Number(e.target.value));
              if (v >= 1 && v <= 500) update((p) => ({ ...p, settings: { ...p.settings, dailyGoalReviews: v } }));
            }}
          />
        </label>
        <label className="setting">
          <input type="checkbox" checked={progress.settings.streakEnabled} onChange={(e) => update((p) => ({ ...p, settings: { ...p.settings, streakEnabled: e.target.checked } }))} />
          <span>Hiện chuỗi ngày học</span>
        </label>
        <label className="setting">
          <span>Ngôn ngữ bài giảng mặc định</span>
          <select value={progress.settings.lectureLang} onChange={(e) => update((p) => ({ ...p, settings: { ...p.settings, lectureLang: e.target.value === "en" ? "en" : "vi" } }))}>
            <option value="vi">Tiếng Việt</option>
            <option value="en">English</option>
          </select>
        </label>
      </section>

      <section>
        <h2>Sao lưu</h2>
        <p className="muted">Tiến độ chỉ lưu trong trình duyệt này. Xuất file để chuyển sang máy khác hoặc phòng khi xoá dữ liệu trình duyệt.</p>
        <div className="actions">
          <button type="button" className="btn" onClick={exportJson}>
            Xuất tiến độ (JSON)
          </button>
          <button type="button" className="btn ghost" onClick={() => file.current?.click()}>
            Nhập từ file
          </button>
          <input ref={file} type="file" accept="application/json,.json" hidden onChange={(e) => e.target.files?.[0] && importJson(e.target.files[0])} />
        </div>
        {msg && <p role="status">{msg}</p>}
      </section>
    </>
  );
}
