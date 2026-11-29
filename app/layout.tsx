import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/800.css";
import "@fontsource/source-serif-4/400.css";
import "@fontsource/source-serif-4/400-italic.css";
import "katex/dist/katex.min.css";
import "./globals.css";
import { ProgressProvider } from "@/components/progress-provider";

export const metadata: Metadata = {
  title: "eng-major",
  description: "Học tiếng Anh chuyên ngành AI, Data Science và Quant Finance qua tài liệu thật.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <ProgressProvider>
          <a className="skip" href="#main">
            Bỏ qua tới nội dung
          </a>
          <header className="masthead">
            <Link href="/" className="brand">
              eng<span aria-hidden="true">/</span>major
            </Link>
            <nav aria-label="Chính">
              <Link href="/curriculum/">Chương trình</Link>
              <Link href="/review/">Ôn tập</Link>
              <Link href="/glossary/">Sổ từ</Link>
              <Link href="/progress/">Tiến độ</Link>
            </nav>
          </header>
          <main id="main">{children}</main>
          <footer className="footer">
            <p>
              Mỗi đoạn đọc ghi rõ nguồn và giấy phép — xem <Link href="/sources/">trang nguồn</Link>. Tiến độ chỉ lưu trong trình duyệt này.
            </p>
          </footer>
        </ProgressProvider>
      </body>
    </html>
  );
}
