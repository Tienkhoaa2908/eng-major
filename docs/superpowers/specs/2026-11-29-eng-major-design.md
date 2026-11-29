# eng-major — thiết kế v1

Trạng thái: **chờ người dùng duyệt** · 29/11/2026

## 1. Mục đích

Người học (sinh viên KHDL, đang chuẩn bị apply thực tập quant trading/research) cần **đọc hiểu được tài liệu tiếng Anh chuyên ngành** — paper arXiv, README/docs thư viện, báo cáo tài chính — và **hiểu kiến thức** trong đó. Mục tiêu chính là tiếng Anh; kiến thức chuyên ngành đi kèm. Sau này mở rộng ôn IELTS (Reading trước).

Thành công = mỗi ngày học 15–25 phút: đọc 1 đoạn văn thật, trả lời được câu hỏi, hiểu khái niệm, và nhớ dần thuật ngữ nhờ lịch ôn.

## 2. Mục tiêu / không làm / thất bại

- **Mục tiêu**: đọc hiểu đoạn văn thật có nguồn; từ vựng chuyên ngành ôn bằng FSRS trong ngữ cảnh câu gốc; giải thích kiến thức bằng tiếng Việt; tiến độ lưu trên máy, xuất/nhập JSON.
- **Không làm ở v1**: đăng nhập, DB, đồng bộ nhiều máy, LLM lúc chạy, nghe/nói, IELTS Writing/Speaking, app desktop.
- **Thất bại dù chạy được**: nội dung sai kiến thức; vi phạm giấy phép nguồn; chỉ là flashcard từ rời không có ngữ cảnh; câu hỏi đọc hiểu trả lời được mà không cần đọc.

## 3. Ràng buộc

- Nội dung soạn trước (Claude soạn trong phiên, người dùng duyệt), lưu thành file trong repo. Không API key, không chi phí chạy.
- Mỗi passage bắt buộc có metadata nguồn + giấy phép + mức dùng A/B/C (`docs/research/sources.md`). Mức B chỉ trích ngắn (≤ ~120 từ) + link gốc.
- Mọi thao tác GitHub đứng tên `Tienkhoaa2908` (`CLAUDE.md`, `AGENTS.md`).
- Máy chưa có Node.js; cần cài Node 24+ trước khi chạy.

## 4. Các phương án đã cân nhắc

| Phương án | Đánh đổi |
|---|---|
| **Đoạn văn trước** ✅ (người dùng chọn) | Học tiếng Anh + kiến thức cùng lúc, gần cách đọc tài liệu thật, mở rộng IELTS Reading dễ. Tốn công soạn mỗi passage hơn deck từ. |
| Từ vựng trước (kiểu WordNest) | Làm nhanh, nhưng ít đọc hiểu và kiến thức rời rạc. |
| Lộ trình khoá học (kiểu quant-study) | Chặt chẽ nhưng phải soạn nhiều trước khi dùng được. Có thể thêm sau bằng cách nhóm passage thành "track". |

Hạ tầng (người dùng chọn): Next.js tĩnh + localStorage, deploy Vercel, không DB/đăng nhập.

## 5. Thiết kế

### 5.1 Stack (theo quant-study)
Next.js (App Router) + React + TypeScript, xuất tĩnh được; `react-markdown` + `remark-gfm` + KaTeX cho công thức; `ts-fsrs` (MIT) cho lịch ôn; Vitest/`tsx --test` cho logic, Playwright cho hành trình. Font Be Vietnam Pro / Source Serif 4 / JetBrains Mono. Giao diện theo ngôn ngữ thiết kế quant-study (giấy `#F7F8F2`, mực `#141414`, blueprint `#1947E5`, vàng `#FFE34A`, đỏ `#FF5639`, mint `#B7D6CB`, viền đen dày, bóng lệch cứng, không gradient, dòng đọc ≤72 ký tự), có dark mode.

### 5.2 Mô hình nội dung (`content/passages/*.ts`, có schema + audit)

```
Passage {
  id, title, track: "ai" | "ds" | "quant",
  level: "B1" | "B2" | "C1",           // độ khó tiếng Anh (ước lượng)
  source: { url, title, author, license, usage: "A"|"B"|"C", retrievedAt },
  text: string (markdown, đoạn trích),
  glossary: Term[],                    // thuật ngữ xuất hiện trong text
  questions: Question[],               // 4–6 câu
  conceptNote: { vi: markdown, keyIdeas: string[] },  // giải thích kiến thức
  prerequisites?: PassageId[]
}
Term { id, term, pos, ipa?, definitionEn, meaningVi, exampleSentence (trích từ text), kind: "technical"|"academic"|"general" }
Question = MultipleChoice | TrueFalseNotGiven | Cloze | MatchTermDefinition | ShortSummary(tự chấm)
  mỗi câu có: prompt, answer, explanationVi, evidence (đoạn trong text chứng minh đáp án)
```

Script `content:audit` chạy trước build: đủ trường, có giấy phép, mức B không quá dài, mọi `exampleSentence` có thật trong `text`, mọi `evidence` có thật trong `text`, không trùng id.

### 5.3 Luồng một bài (Lesson)
1. **Preview**: 5–8 thuật ngữ chính, đoán nghĩa trước.
2. **Read**: đọc passage; chạm từ → popover nghĩa EN/VI; nút "lưu từ".
3. **Check**: câu hỏi đọc hiểu; sau mỗi câu hiện đáp án + giải thích VI + đoạn bằng chứng được tô sáng trong bài.
4. **Understand**: concept note tiếng Việt + ý chính.
5. **Collect**: thuật ngữ đã lưu vào hàng ôn.

### 5.4 Ôn tập (Review)
Mỗi thẻ = thuật ngữ + câu gốc. Dạng thẻ luân phiên: nghĩa → từ, cloze trong câu gốc, từ → định nghĩa EN. Chấm Again/Hard/Good/Easy qua `ts-fsrs`. Quy tắc từ WordNest: lịch ôn tính theo **lần trả lời đầu**; câu sai quay lại cuối lượt cho tới khi đúng nhưng không nâng điểm.

### 5.5 Trang
`/` hôm nay (thẻ đến hạn, bài gợi ý) · `/library` danh sách passage lọc theo track/level · `/read/[id]` bài học · `/review` ôn · `/glossary` sổ từ đã lưu · `/progress` thống kê + xuất/nhập JSON · `/sources` ghi nguồn và giấy phép mọi passage.

### 5.6 Lưu trữ
`localStorage` có version + kiểm tra schema khi đọc; xuất/nhập JSON. Lớp `lib/storage.ts` tách riêng để sau này thay bằng đồng bộ server mà không sửa UI.

### 5.7 Mở rộng IELTS (sau v1)
Thêm `track: "ielts"`, dạng câu Matching Headings / Sentence Completion; đoạn văn dài hơn, hẹn giờ. Không đổi schema lõi.

## 6. Nội dung khởi đầu (đề xuất)
6 passage mẫu, 2 mỗi track: AI (abstract arXiv có CC BY; README thư viện MIT), DS (scikit-learn user guide — cross-validation; pandas docs), Quant (Wikipedia — Sharpe ratio; 10-K risk factors trên EDGAR). Dùng làm chuẩn để người dùng duyệt chất lượng trước khi soạn hàng loạt.

## 7. Để lại cho người xây
Chi tiết component, bố cục từng màn, cấu trúc thư mục, cách tô sáng evidence, thuật toán chọn bài gợi ý — tự quyết, giữ đúng các mục trên.

## 8. Khung dự án đầu tiên (push sau khi duyệt)
Next.js + TS chạy được, trang `/` và `/library` khung, schema `lib/content-types.ts`, 1 passage mẫu, script audit, README, CLAUDE.md/AGENTS.md, `docs/research/*`, spec này.
