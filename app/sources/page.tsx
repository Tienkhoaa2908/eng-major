import type { Metadata } from "next";
import Link from "next/link";
import { lessons } from "@/content";

export const metadata: Metadata = { title: "Nguồn và giấy phép — eng-major" };

export default function SourcesPage() {
  return (
    <section className="page">
      <h1>Nguồn và giấy phép</h1>
      <p className="lede">
        Đoạn trích giữ nguyên giấy phép của nguồn. Câu hỏi, chú giải và bài giảng chuyển thể từ nguồn CC BY-SA được phát hành theo CC BY-SA 4.0. Tài liệu chính phủ Mỹ thuộc
        phạm vi công cộng. Tra từ dùng <a href="https://dictionaryapi.dev/">Free Dictionary API</a> (dữ liệu Wiktionary, CC BY-SA).
      </p>
      {lessons.length === 0 && <p className="muted">Chưa có bài nào được soạn.</p>}
      {lessons.map((l) => (
        <section key={l.id} className="source-group">
          <h2>
            <Link href={`/lesson/${l.id}/`}>
              Bài {l.number}. {l.title.vi}
            </Link>
          </h2>
          <table className="term-table full">
            <thead>
              <tr>
                <th>Đoạn đọc</th>
                <th>Nguồn</th>
                <th>Tác giả</th>
                <th>Giấy phép</th>
                <th>Ngày lấy</th>
              </tr>
            </thead>
            <tbody>
              {l.readings.map((r) => (
                <tr key={r.id}>
                  <td lang="en">{r.title}</td>
                  <td>
                    <a href={r.source.url}>{r.source.title}</a>
                    {r.source.note && <div className="muted">{r.source.note}</div>}
                  </td>
                  <td>{r.source.author}</td>
                  <td>{r.source.license}</td>
                  <td>{r.source.retrievedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </section>
  );
}
