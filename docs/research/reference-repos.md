# Repo tham khảo: cách tổ chức nội dung học

Ngày khảo sát: 29/11/2026.

## Hai repo người dùng gợi ý

### WordNest — `dakiemdarktharr/WordNest` (bạn người dùng)
- **Stack**: Vite + React 19 + TypeScript, Tailwind 4, shadcn/ui, Electron cho bản desktop; lưu trạng thái ở `localStorage`, xuất/nhập JSON. Không backend, không LLM.
- **Tổ chức nội dung**: giáo viên soạn file TXT (`docs/TXT-FORMAT.md`) → parser TypeScript kiểm lỗi → một bộ (deck) dùng cho nhiều chế độ: flashcard, quiz trắc nghiệm, gõ từ (writing), match game, test.
- **Spaced repetition**: tự viết trong `lib/learning.ts` — `Review {due, interval}`; sai → ~10 phút/×1.2, đúng → ×2, dễ → ×2.8, trần 3.650 ngày. Điểm SRS chỉ tính **lần trả lời đầu**; câu sai bị đưa về cuối hàng đợi tới khi đúng ("learn until correct"), nhưng không làm đẹp điểm.
- **Đáng học**: một nguồn nội dung → nhiều kiểu luyện; tách điểm "lần đầu" và "hoàn thành"; người học chọn số từ mỗi lượt; kiểm thử hành trình (journey test) bằng Playwright; trung thực trong README (ghi rõ không có AI).

### quant-study — `Tienkhoaa2908/quant-study` (của người dùng; **tham khảo frontend**)
- **Stack**: Next.js 16 App Router, React 19, TypeScript, KaTeX + react-markdown, `motion`, font Be Vietnam Pro / Source Serif 4 / JetBrains Mono. MongoDB + OAuth là tuỳ chọn; mặc định chạy không cần DB, tiến độ ở trình duyệt.
- **Tổ chức nội dung**: nội dung là file TypeScript có schema (`lib/finance-types.ts`, `content/finance/*`), có tiên quyết, lộ trình, bài tập + gợi ý + lời giải, nguồn đọc theo mục. Script audit chạy trước build (`finance:audit`) để kiểm cấu trúc, song ngữ VI/EN.
- **Thiết kế giao diện** (`docs/design.md`): nền giấy `#F7F8F2`, mực `#141414`, xanh blueprint `#1947E5`, vàng `#FFE34A`, đỏ `#FF5639`, mint `#B7D6CB`; viền đen 2–3px, bóng đổ lệch cứng, không gradient; chữ Swiss đậm, dòng đọc ≤72 ký tự; tôn trọng reduced-motion.
- **Đáng học**: nội dung dạng dữ liệu có kiểu + audit; reader yên tĩnh cho đọc dài; lịch ôn hằng ngày; VI/EN.

## Repo mã nguồn mở khác

| Repo | Giấy phép | Điều đáng học |
|---|---|---|
| [open-spaced-repetition/ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) | MIT | Thuật toán FSRS (v6) cho TypeScript — chính xác hơn SM-2, dùng được trực tiếp thay cho lịch ôn tự viết |
| [awesome-fsrs](https://github.com/open-spaced-repetition/awesome-fsrs) | — | Danh mục các app dùng FSRS để tìm thêm mẫu |
| [Anki](https://github.com/ankitects/anki) | AGPL-3.0 | Mô hình note → nhiều card, 4 nút đánh giá (Again/Hard/Good/Easy), FSRS tích hợp. **Chỉ học ý tưởng, không chép code** (AGPL) |
| [LuteOrg/lute-v3](https://github.com/LuteOrg/lute-v3) | MIT | Học qua đọc: click từ trong văn bản → lưu thuật ngữ kèm ngữ cảnh, trạng thái từ 1–5 tô màu ngay trong bài đọc |
| [simjanos-dev/LinguaCafe](https://github.com/simjanos-dev/LinguaCafe) | GPL-3.0 | Đọc + tra từ + ôn từ trong ngữ cảnh câu gốc; chỉ học ý tưởng |
| [hugofara/lwt](https://github.com/hugofara/lwt) (Learning with Texts) | Unlicense/public domain (cần xác minh) | Mô hình gốc của "học qua văn bản": từ luôn được ôn trong câu gốc |
| Vocapp (Codeberg, LucApon) | xem repo | Self-host, dùng py-fsrs cho từ vựng |

## Kết luận cho eng-major

1. **Đơn vị nội dung = đoạn văn (passage) có nguồn**, không phải từ rời. Từ vựng được trích từ đoạn văn và luôn ôn cùng câu gốc (ý tưởng từ LWT/Lute).
2. **Một passage → nhiều bài tập**: trắc nghiệm đọc hiểu, điền từ (cloze), nối thuật ngữ–định nghĩa, True/False/Not Given (sẵn cho IELTS sau này), tóm tắt (ý tưởng WordNest: một nguồn, nhiều chế độ).
3. **Mỗi passage kèm "concept note" tiếng Việt** giải thích kiến thức chuyên ngành, để học tiếng Anh song song hiểu kiến thức.
4. **SRS dùng ts-fsrs (MIT)**; giữ quy tắc của WordNest: điểm lịch ôn chỉ tính lần đầu.
5. **Nội dung là dữ liệu có schema + script audit** (học quant-study), kèm metadata giấy phép bắt buộc (xem `sources.md`).
6. **Giao diện theo ngôn ngữ thiết kế quant-study** để hai web của người dùng nhìn cùng một hệ.
