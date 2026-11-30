import type { Metadata } from "next";
import Link from "next/link";
import { ReviewSession } from "@/components/review-session";

export const metadata: Metadata = { title: "Ôn tập — eng-major" };

export default function ReviewPage() {
  return (
    <section className="page narrow">
      <h1>Ôn tập</h1>
      <p className="lede">
        Lịch ôn dùng thuật toán FSRS: từ nhớ tốt sẽ cách xa dần, từ hay quên quay lại sớm. Mỗi thẻ luôn kèm câu gốc trong bài đọc.
      </p>
      <p className="games-link">
        Muốn luyện thêm? <Link href="/review/games/">Chơi 5 trò ôn từ</Link>: ghép cặp, sút penalty, lật chữ, tìm từ biến mất, điền vào câu.
      </p>
      <ReviewSession />
    </section>
  );
}
