import type { Metadata } from "next";
import { isAuthored, lessonsOfModule, modules, outlineOfModule } from "@/content";
import { PARTS } from "@/content/modules";
import { CurriculumView } from "@/components/curriculum-view";

export const metadata: Metadata = { title: "Chương trình — eng-major" };

export default function CurriculumPage() {
  const parts = ([1, 2, 3, 4] as const).map((part) => ({
    part,
    title: PARTS[part],
    modules: modules
      .filter((m) => m.part === part)
      .map((m) => ({
        module: m,
        lessons: outlineOfModule(m.id).map((o) => ({ ...o, authored: isAuthored(o.id) })),
        testable: lessonsOfModule(m.id).length > 0,
      })),
  }));
  return (
    <section className="page">
      <h1>Chương trình học</h1>
      <p className="lede">
        60 bài, 11 module, đi từ nền tảng thống kê tới nghiên cứu quant. Mọi bài đều mở; bài nào cần học trước sẽ có nhắc ở đầu bài. Mức thành thạo: Đã học → Hiểu (≥60%
        lần đầu) → Vững (≥80%) → Thành thạo (Vững và qua kiểm tra module).
      </p>
      <CurriculumView parts={parts} />
    </section>
  );
}
