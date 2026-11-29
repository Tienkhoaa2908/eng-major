import Link from "next/link";
import { lessons, outline } from "@/content";
import { HomeToday } from "@/components/home-today";

// Một câu thật từ Wikipedia "Sharpe ratio" (CC BY-SA 4.0), chú giải như trong bài học.
const SPECIMEN: { text: string; gloss?: string }[] = [
  { text: "It is defined as the difference between the returns of the investment and the " },
  { text: "risk-free return", gloss: "lợi suất phi rủi ro" },
  { text: ", divided by the " },
  { text: "standard deviation", gloss: "độ lệch chuẩn" },
  { text: " of the investment returns." },
];

export default function Home() {
  const authored = outline.filter((o) => lessons.some((l) => l.id === o.id));
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Đọc tài liệu thật. Hiểu cả tiếng Anh lẫn kiến thức.</h1>
          <p className="lede">
            60 bài từ thống kê, học máy, LLM tới tài chính định lượng. Mỗi bài có ba đoạn trích có nguồn — bách khoa, tài liệu thư viện, paper — kèm câu hỏi đọc hiểu,
            bài giảng song ngữ và lịch ôn từ vựng.
          </p>
          <Link className="button" href="/curriculum/">
            Xem chương trình học
          </Link>
        </div>

        <figure className="specimen" aria-label="Ví dụ một câu đã chú giải">
          <blockquote lang="en">
            {SPECIMEN.map((part, i) =>
              part.gloss ? (
                <span className="term-spec" key={i}>
                  <span className="term-word">{part.text}</span>
                  <span className="term-gloss" lang="vi">
                    {part.gloss}
                  </span>
                </span>
              ) : (
                <span key={i}>{part.text}</span>
              ),
            )}
          </blockquote>
          <figcaption>Trích Wikipedia, “Sharpe ratio”, CC BY-SA 4.0</figcaption>
        </figure>
      </section>

      <HomeToday authored={authored} />
    </>
  );
}
