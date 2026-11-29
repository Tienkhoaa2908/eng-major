# eng-major

Web app học **tiếng Anh chuyên ngành AI, Data Science và Quant Finance** qua tài liệu thật — abstract paper, docs thư viện, báo cáo tài chính — đồng thời hiểu kiến thức chuyên ngành đằng sau. Sau này mở rộng ôn IELTS Reading.

Mỗi bài học là một đoạn văn có nguồn và giấy phép rõ ràng:

1. Xem trước thuật ngữ → 2. Đọc, chạm từ xem nghĩa Anh/Việt → 3. Câu hỏi đọc hiểu, đáp án chỉ ra câu chứng minh → 4. Ghi chú kiến thức tiếng Việt → 5. Từ vào lịch ôn FSRS, luôn kèm câu gốc.

Không đăng nhập, không database, không gọi LLM lúc chạy: nội dung được soạn trước, kiểm tra tự động rồi build tĩnh; tiến độ lưu trên trình duyệt.

## Trạng thái

Khung đầu tiên: schema nội dung, script audit, 1 bài mẫu (Sharpe ratio), trang chủ và thư viện. Trang đọc, câu hỏi, ôn tập FSRS và sổ từ là các bước tiếp theo — xem [thiết kế](docs/superpowers/specs/2026-11-29-eng-major-design.md).

## Chạy trên máy

Cần Node.js 24+.

```sh
npm ci
npm test               # kiểm thử logic audit
npm run content:audit  # kiểm nội dung
npm run dev            # http://localhost:3000
npm run build          # xuất tĩnh vào out/ (tự chạy audit trước)
```

## Thêm bài đọc

1. Tạo `content/passages/<id>.ts` theo kiểu `Passage` trong [`lib/content-types.ts`](lib/content-types.ts), thêm vào `content/passages/index.ts`.
2. Ghi đủ `source` (url, tác giả, giấy phép, mức dùng A/B/C, ngày lấy). Xem quy tắc ở [docs/research/sources.md](docs/research/sources.md): mức B tối đa 120 từ, mức C chỉ để link.
3. `exampleSentence` của thuật ngữ và `evidence` của câu hỏi phải chép nguyên văn từ `text`.
4. `npm run content:audit` phải báo `OK`.

## Tài liệu

- [Nguồn tài liệu và giấy phép](docs/research/sources.md)
- [Repo tham khảo](docs/research/reference-repos.md)
- [Thiết kế v1](docs/superpowers/specs/2026-11-29-eng-major-design.md) · [Kế hoạch khung](docs/superpowers/plans/2026-11-29-scaffold.md)
- Quy tắc cho agent: [CLAUDE.md](CLAUDE.md), [AGENTS.md](AGENTS.md) — mọi thao tác GitHub đứng tên `Tienkhoaa2908`.

## Giấy phép nội dung

Đoạn trích giữ giấy phép của nguồn gốc (ghi trong từng bài và trang thư viện). Nội dung chuyển thể từ nguồn CC BY-SA (câu hỏi, chú giải, ghi chú) phát hành theo CC BY-SA 4.0. Giấy phép cho mã nguồn chưa chọn.
