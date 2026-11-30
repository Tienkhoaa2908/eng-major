# eng-major

Web app học **tiếng Anh chuyên ngành AI, Data Science và Quant Finance** qua tài liệu thật — abstract paper, docs thư viện, báo cáo tài chính — đồng thời hiểu kiến thức chuyên ngành đằng sau. Sau này mở rộng ôn IELTS Reading.

Mỗi bài học là một đoạn văn có nguồn và giấy phép rõ ràng:

1. Xem trước thuật ngữ → 2. Đọc, chạm từ xem nghĩa Anh/Việt → 3. Câu hỏi đọc hiểu, đáp án chỉ ra câu chứng minh → 4. Ghi chú kiến thức tiếng Việt → 5. Từ vào lịch ôn FSRS, luôn kèm câu gốc.

Không đăng nhập, không database, không gọi LLM lúc chạy: nội dung được soạn trước, kiểm tra tự động rồi build tĩnh; tiến độ lưu trên trình duyệt.

## Trạng thái

Đủ **60 bài / 11 module** (AI–ML, NLP–LLM, Quant Finance), mỗi bài có: mục tiêu, khởi động, 3–7 bài đọc có nguồn và giấy phép, bài giảng song ngữ Việt/Anh (ví dụ số có lời giải, code Python, liên hệ dự án VN30F), kỹ năng đọc, 8 câu kiểm tra và 10 thuật ngữ đưa vào ôn tập FSRS. Câu trắc nghiệm theo kiểu IELTS: 4 phương án dài tương đương, phương án sai là bẫy có lý (đảo quan hệ, phóng đại, đúng nhưng không liên quan…) và được audit tự động kiểm độ dài. Xem [chương trình](docs/curriculum.md) và [quy trình soạn bài](docs/content-authoring.md).

Ngoài thẻ FSRS, trang `/review/games` có 5 trò ôn từ (Ghép cặp, Sút penalty, Lật chữ, Cái gì biến mất?, Điền vào câu). Có thể chọn ôn từ trong sổ từ, theo module hoặc theo bài. Đáp án nhiễu ưu tiên từ cùng chủ đề, độ dài gần với đáp án đúng. Sau mỗi lượt có nút chơi lại các từ sai, và kỷ lục được lưu trong trình duyệt. Trò chơi không ghi vào lịch FSRS.

## Chạy trên máy

Cần Node.js 24+.

```sh
npm ci
npm test               # kiểm thử logic audit
npm run content:audit  # kiểm nội dung
npm run dev            # http://localhost:3000
npm run build          # xuất tĩnh vào out/ (tự chạy audit trước)
```

## Thêm hoặc sửa bài

1. Bài nằm ở `content/lessons/NN-<id>.ts` theo kiểu `Lesson` trong [`lib/content-types.ts`](lib/content-types.ts); đăng ký trong `content/lessons/index.ts`.
2. Mỗi bài đọc ghi đủ `source` (url, tác giả, giấy phép, mức dùng A/B/C, ngày lấy). Quy tắc ở [docs/research/sources.md](docs/research/sources.md) và [docs/content-authoring.md](docs/content-authoring.md).
3. `exampleSentence` của thuật ngữ và `evidence` của câu hỏi phải chép nguyên văn từ bài đọc.
4. `npm run content:audit` phải báo `OK`.

## Tài liệu

- [Nguồn tài liệu và giấy phép](docs/research/sources.md)
- [Repo tham khảo](docs/research/reference-repos.md)
- [Thiết kế v1](docs/superpowers/specs/2026-11-29-eng-major-design.md) · [Kế hoạch khung](docs/superpowers/plans/2026-11-29-scaffold.md)
- Quy tắc cho agent: [CLAUDE.md](CLAUDE.md), [AGENTS.md](AGENTS.md) — mọi thao tác GitHub đứng tên `Tienkhoaa2908`.

## Giấy phép nội dung

Đoạn trích giữ giấy phép của nguồn gốc (ghi trong từng bài và trang thư viện). Nội dung chuyển thể từ nguồn CC BY-SA (câu hỏi, chú giải, ghi chú) phát hành theo CC BY-SA 4.0. Giấy phép cho mã nguồn chưa chọn.
