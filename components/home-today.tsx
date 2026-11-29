"use client";

import Link from "next/link";
import type { LessonOutline } from "@/lib/content-types";
import { currentStreak, dayKey, dueTerms, lessonMastery } from "@/lib/progress";
import { useProgress } from "./progress-provider";

/** Bảng "Hôm nay": streak, mục tiêu, thẻ đến hạn, bài gợi ý */
export function HomeToday({ authored }: { authored: LessonOutline[] }) {
  const { progress, ready } = useProgress();
  const now = new Date();
  const log = progress.days[dayKey(now)] ?? { reviews: 0, lessons: 0 };
  const goal = progress.settings.dailyGoalReviews;
  const due = ready ? dueTerms(progress, now).length : 0;
  const streak = currentStreak(progress, now);
  const goalPct = Math.min(100, Math.round((Math.max(log.reviews / goal, log.lessons > 0 ? 1 : 0)) * 100));
  const next =
    authored.find((l) => ["none", "learned"].includes(lessonMastery(progress, l.id, l.moduleId))) ?? authored[0];
  const nextStarted = next && lessonMastery(progress, next.id, next.moduleId) !== "none";

  return (
    <section className="today" aria-label="Hôm nay">
      <div className="today-cell">
        <p className="today-label">Mục tiêu hôm nay</p>
        <div className="meter" aria-label={`${goalPct}% mục tiêu`}>
          <span style={{ width: `${ready ? goalPct : 0}%` }} />
        </div>
        <p>
          {log.reviews}/{goal} thẻ ôn hoặc 1 bài học {goalPct >= 100 && "— đã đạt"}
        </p>
      </div>
      {progress.settings.streakEnabled && (
        <div className="today-cell">
          <p className="today-label">Chuỗi ngày học</p>
          <p className="today-big">{ready ? streak : "–"}</p>
          <p className="muted">ngày liên tiếp đạt mục tiêu</p>
        </div>
      )}
      <div className="today-cell">
        <p className="today-label">Thẻ đến hạn</p>
        <p className="today-big">{ready ? due : "–"}</p>
        <Link href="/review/">Ôn ngay</Link>
      </div>
      <div className="today-cell wide">
        <p className="today-label">{nextStarted ? "Học tiếp" : "Bài gợi ý"}</p>
        {next ? (
          <>
            <p className="today-lesson">
              Bài {next.number}. {next.title.vi}
            </p>
            <Link className="btn" href={`/lesson/${next.id}/`}>
              {nextStarted ? "Làm lại để lên mức Hiểu" : "Bắt đầu bài"}
            </Link>
          </>
        ) : (
          <p className="muted">Chưa có bài nào được soạn.</p>
        )}
      </div>
    </section>
  );
}
