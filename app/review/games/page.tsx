import type { Metadata } from "next";
import Link from "next/link";
import { lessons, modules } from "@/content";
import { GamesHub } from "@/components/games/games-hub";
import { itemsFromLessons } from "@/lib/games";

export const metadata: Metadata = { title: "Trò chơi ôn từ — eng-major" };

export default function GamesPage() {
  const items = itemsFromLessons(lessons);
  const moduleRefs = modules.map((m) => ({ id: m.id, label: `Module ${m.number}. ${m.title.vi}` }));
  const lessonRefs = [...lessons].sort((a, b) => a.number - b.number).map((l) => ({ id: l.id, label: `Bài ${l.number}. ${l.title.vi}`, moduleId: l.moduleId }));
  return (
    <section className="page narrow">
      <h1>Trò chơi ôn từ</h1>
      <p className="lede">
        Năm cách luyện nhanh với thuật ngữ trong các bài đọc. Trò chơi không thay đổi lịch ôn — thẻ đến hạn vẫn ở <Link href="/review/">trang Ôn tập</Link>.
      </p>
      <GamesHub items={items} modules={moduleRefs} lessons={lessonRefs} />
    </section>
  );
}
