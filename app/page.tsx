import Link from "next/link";

// Một câu thật từ bài "The Sharpe ratio" (Wikipedia, CC BY-SA 4.0), chú giải như trong bài học.
const SPECIMEN: { text: string; gloss?: string }[] = [
  { text: "It is defined as the difference between the returns of the investment and the " },
  { text: "risk-free return", gloss: "lợi suất phi rủi ro" },
  { text: ", divided by the " },
  { text: "standard deviation", gloss: "độ lệch chuẩn" },
  { text: " of the investment returns." },
];

const STEPS = [
  { title: "Xem trước", body: "Đoán nghĩa 5–8 thuật ngữ chính trước khi đọc." },
  { title: "Đọc", body: "Đọc đoạn văn gốc, chạm vào từ để xem nghĩa Anh và Việt." },
  { title: "Kiểm tra", body: "Trả lời câu hỏi; mỗi đáp án chỉ ra câu chứng minh trong bài." },
  { title: "Hiểu", body: "Đọc ghi chú tiếng Việt về kiến thức đằng sau đoạn văn." },
  { title: "Ôn", body: "Từ đã lưu vào lịch ôn, luôn kèm câu gốc." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Đọc tài liệu thật. Hiểu cả tiếng Anh lẫn kiến thức.</h1>
          <p className="lede">
            Mỗi bài là một đoạn trích có nguồn từ paper, docs thư viện hoặc báo cáo tài chính,
            kèm câu hỏi đọc hiểu và giải thích tiếng Việt cho AI, Data Science và Quant Finance.
          </p>
          <Link className="button" href="/library/">
            Mở thư viện bài đọc
          </Link>
        </div>

        <figure className="specimen" aria-label="Ví dụ một câu đã chú giải">
          <blockquote lang="en">
            {SPECIMEN.map((part, i) =>
              part.gloss ? (
                <span className="term" key={i}>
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
          <figcaption>
            Trích từ bài <Link href="/library/">The Sharpe ratio</Link>, Wikipedia, CC BY-SA 4.0
          </figcaption>
        </figure>
      </section>

      <section className="steps" aria-labelledby="steps-title">
        <h2 id="steps-title">Một bài học gồm năm bước</h2>
        <ol>
          {STEPS.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
