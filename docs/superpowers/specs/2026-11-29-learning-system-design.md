# Hệ thống học tương tác — thiết kế v2

Trạng thái: **các quyết định đã được người dùng chọn** (29/11/2026). Bổ sung cho [thiết kế v1](2026-11-29-eng-major-design.md); chương trình ở [docs/curriculum.md](../../curriculum.md).

## Quyết định của người dùng

- 60 bài, 11 module; thêm nhiều AI/LLM/fine-tuning/NLP/DL và quant.
- Mọi bài đều mở, có cảnh báo tiên quyết và gợi ý bài tiếp theo.
- Tính năng: đọc có hướng dẫn + mastery; tô màu từ + % đã biết; mục tiêu ngày + streak.
- Bài giảng song ngữ, bật/tắt EN ↔ VI.
- Không chọn: đọc to (TTS), highlight + ghi chú cá nhân (để sau).

## Đơn vị nội dung: Lesson (thay Passage của v1)

```
Module  { id "m1".."m11", number, part 1..4, title {en, vi}, summaryVi }
Lesson  { id slug, number 1..60, moduleId, title {en, vi}, objectivesVi[], prerequisites[] (lesson id),
          readingSkill { name, explanationVi, examples[] (nguyên văn trong readings) },
          warmup Question[] (2 câu đoán trước, không tính điểm),
          readings Reading[] (≥3), lecture { en, vi } (markdown + KaTeX),
          quiz Question[] (6–8), glossary Term[] }
Reading { id, title, level B1|B2|C1, source SourceInfo, text, guided Question[] (1–2) }
```

`Term`, `Question`, `SourceInfo` giữ như v1. Audit: mọi `exampleSentence`, `evidence`, `readingSkill.examples` phải có nguyên văn trong một reading của bài; mỗi bài ≥3 reading, mỗi reading có giấy phép; quiz 6–8 câu; số thứ tự 1..60 duy nhất; tiên quyết trỏ tới bài có số nhỏ hơn.

**Kiểm tra module** sinh tự động: lấy câu quiz của các bài trong module + 1/3 từ module trước, xáo trộn (không phải soạn thêm). **Câu đan xen** cuối bài cũng lấy tự động từ quiz của bài tiên quyết.

## Nguồn chuẩn (đều mức A)

1. Wikipedia — phần mở đầu hoặc một mục, lấy qua API, ghi revision id (CC BY-SA 4.0).
2. Docs mã nguồn mở (BSD/MIT/Apache) hoặc tài liệu chính phủ Mỹ (phạm vi công cộng).
3. Abstract arXiv có giấy phép CC BY / CC BY-SA / CC0 — lọc bằng trường license trong arXiv API.

Script `scripts/sources/` lấy văn bản gốc + metadata vào `content/raw/` để soạn bài; không chỉnh sửa nội dung đoạn trích ngoài cắt đoạn.

## Trạng thái người học (localStorage, có version, xuất/nhập JSON)

- `lessons[id]`: điểm lần đầu, điểm tốt nhất, ngày hoàn thành → mastery: Đã học / Hiểu ≥60% / Vững ≥80% / Thành thạo (vững + module ≥80%).
- `modules[id]`: điểm kiểm tra module.
- `cards[termKey]`: thẻ FSRS (`ts-fsrs`), câu gốc, bài nguồn. Trạng thái từ: **mới** (chưa lưu) · **đang học** · **đã biết** (stability ≥ 21 ngày hoặc người học đánh dấu).
- `daily[yyyy-mm-dd]`: số thẻ ôn, số bài xong → streak; mục tiêu ngày (mặc định 20 thẻ hoặc 1 bài), có thể tắt streak.
- `settings`: ngôn ngữ bài giảng, mục tiêu ngày, bật/tắt streak.

## Trang

| Đường dẫn | Nội dung |
|---|---|
| `/` | Hôm nay: streak, tiến độ mục tiêu, số thẻ đến hạn, bài gợi ý tiếp theo |
| `/curriculum/` | 4 phần → 11 module → 60 bài, mastery từng bài, % hoàn thành |
| `/lesson/[id]/` | Luồng bài: Khởi động → Đọc 1–3 (câu dẫn dắt) → Bài giảng (EN/VI) → Kỹ năng đọc → Kiểm tra → Tổng kết + thu từ |
| `/module/[id]/` | Kiểm tra module |
| `/review/` | Ôn FSRS: thẻ nghĩa → từ, cloze câu gốc, từ → định nghĩa; Again/Hard/Good/Easy; câu sai quay lại cuối lượt |
| `/glossary/` | Sổ từ: tìm, lọc theo trạng thái/lĩnh vực, đánh dấu đã biết |
| `/progress/` | Thống kê, mục tiêu ngày, cài đặt, xuất/nhập JSON |
| `/sources/` | Mọi nguồn và giấy phép |

## Bài đọc

Thuật ngữ trong glossary được tô màu theo trạng thái (mới / đang học / đã biết), đầu bài hiện % thuật ngữ đã biết. Chạm thuật ngữ → popover EN/VI + lưu. Chạm từ khác → tra Free Dictionary API (dữ liệu Wiktionary, CC BY-SA) và cho lưu kèm câu gốc.

## Kiểm thử

Logic (audit, chấm câu, mastery, streak, FSRS wrapper, storage migrate) bằng `node:test`; hành trình chính kiểm bằng trình duyệt trước mỗi lần deploy.
