import type { Metadata } from "next";
import { passages } from "@/content/passages";
import { PassageCard } from "@/components/passage-card";
import { TRACKS } from "@/lib/tracks";
import type { Track } from "@/lib/content-types";

export const metadata: Metadata = { title: "Thư viện — eng-major" };

export default function Library() {
  const order = Object.keys(TRACKS) as Track[];
  return (
    <section className="library">
      <h1>Thư viện bài đọc</h1>
      <p className="lede">
        Chọn một đoạn văn theo lĩnh vực. Trang đọc và câu hỏi sẽ có ở bản tiếp theo.
      </p>

      {passages.length === 0 ? (
        <p className="empty">
          Chưa có bài đọc. Thêm passage vào <code>content/passages/</code> rồi chạy{" "}
          <code>npm run content:audit</code>.
        </p>
      ) : (
        order.map((track) => {
          const items = passages.filter((p) => p.track === track);
          return (
            <section key={track} className={`track track-${track}`} aria-labelledby={`t-${track}`}>
              <div className="track-head">
                <h2 id={`t-${track}`}>{TRACKS[track].name}</h2>
                <p>{TRACKS[track].blurb}</p>
              </div>
              {items.length === 0 ? (
                <p className="track-empty">Chưa có bài trong lĩnh vực này.</p>
              ) : (
                <div className="grid">
                  {items.map((p) => (
                    <PassageCard key={p.id} passage={p} />
                  ))}
                </div>
              )}
            </section>
          );
        })
      )}
    </section>
  );
}
