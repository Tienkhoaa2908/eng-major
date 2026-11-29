import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/800.css";
import "@fontsource/source-serif-4/400.css";
import "@fontsource/source-serif-4/400-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "eng-major",
  description: "Học tiếng Anh chuyên ngành AI, Data Science và Quant Finance qua tài liệu thật.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <a className="skip" href="#main">
          Bỏ qua tới nội dung
        </a>
        <header className="masthead">
          <Link href="/" className="brand">
            eng<span aria-hidden="true">/</span>major
          </Link>
          <nav aria-label="Chính">
            <Link href="/library/">Thư viện</Link>
            <span className="nav-soon" aria-disabled="true" title="Sắp có">
              Ôn tập
            </span>
            <span className="nav-soon" aria-disabled="true" title="Sắp có">
              Sổ từ
            </span>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="footer">
          <p>
            Mỗi bài đọc ghi rõ nguồn và giấy phép. Nội dung trích từ Wikipedia theo CC BY-SA 4.0.
          </p>
        </footer>
      </body>
    </html>
  );
}
