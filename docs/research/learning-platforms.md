# Tính năng của các nền tảng học tập công khai

Ngày khảo sát: 29/11/2026. Mục đích: chọn tính năng giúp việc học dễ hơn để đưa vào eng-major. Nguồn chủ yếu là trang trợ giúp chính thức; một số là bài đánh giá của bên thứ ba (ghi rõ).

| Nền tảng | Tính năng | Bài học cho eng-major |
|---|---|---|
| **Readlang** | Chạm/kéo chọn từ hoặc cụm → dịch ngay trong bài; từ đã tra tự thành flashcard **kèm câu gốc**; lịch ôn có tính tần suất từ | Popover nghĩa EN/VI + nút lưu; thẻ ôn luôn kèm câu gốc |
| **LingQ** | Học từ trong ngữ cảnh; theo dõi từ đã biết; dịch theo ngữ cảnh câu | Tô màu từ theo trạng thái (mới / đang học / đã biết) ngay trong bài đọc |
| **Lute v3 / LWT** (mã nguồn mở) | Trạng thái từ 1–5 tô màu trong văn bản; ôn trong câu gốc | Như trên; hiển thị % thuật ngữ đã biết của mỗi bài |
| **CommonLit** | *Guided Reading Mode*: dừng giữa bài để trả lời câu hỏi trắc nghiệm ngắn; công cụ highlight + ghi chú | Câu hỏi dẫn dắt chèn sau từng đoạn; highlight + ghi chú cá nhân |
| **Newsela** | Mỗi bài có 5 mức độ khó (Lexile); hệ thống tự chỉnh mức sau 8–10 bài quiz | Mỗi bài có 3 bài đọc tăng dần độ khó (dễ → docs → paper) |
| **Khan Academy** | Mastery theo **kỹ năng**: Attempted → Familiar → Proficient → Mastered; % mastery của khoá học; kiểm tra tổng hợp theo unit | Trạng thái mastery cho từng bài; bài kiểm tra cuối module |
| **Brilliant** | Học bằng giải bài, không xem thụ động; tương tác ngay trong bài | Câu hỏi trước khi đọc (pre-question), ví dụ có lời giải trong bài giảng |
| **Quizlet** | *Learn*: hỏi lại thứ còn yếu "đến khi thuộc"; *Write*: gõ đáp án; spaced repetition trên flashcard; chuỗi trả lời đúng | Vòng ôn lỗi sai cuối bài; dạng gõ từ |
| **Duolingo** | Practice dùng spaced repetition + độ chính xác để chọn nội dung ôn; ôn lỗi cuối bài; streak theo ngày, streak freeze | Mục tiêu hằng ngày + streak (tuỳ chọn) |
| **Cambridge Write & Improve** | Chấm bài viết, tô sai chính tả/ngữ pháp/từ vựng | Chưa làm (cần chấm tự động); để giai đoạn IELTS Writing |
| **British Council LearnEnglish / Take IELTS** | Bài đọc theo trình độ; đề IELTS Reading Academic | Dạng câu IELTS: T/F/NG, Matching Headings, Sentence Completion |
| **AWL/NAWL highlighters** (Nottingham, EAP Foundation, AntQuickTools) | Dán văn bản → tô từ học thuật theo cấp | Tô 3 lớp: thuật ngữ chuyên ngành / từ học thuật (NAWL) / từ thông dụng (NGSL) |
| **Academic Phrasebank** (Manchester) | Cụm từ mẫu cho văn học thuật theo chức năng (định nghĩa, so sánh, hedging…) | Ý tưởng "kỹ năng đọc" mỗi bài. **Không chép nội dung**: tài sản trí tuệ của University of Manchester |

## Đề xuất tích hợp (ưu tiên)

1. **Đọc có hướng dẫn**: câu hỏi chèn sau từng đoạn (CommonLit) + câu hỏi trước khi đọc (pretesting).
2. **Từ trong ngữ cảnh**: chạm từ xem nghĩa, lưu kèm câu gốc, tô màu theo trạng thái, % từ đã biết (Readlang, LingQ, Lute).
3. **Ba tầng độ khó trong một bài**: định nghĩa → tài liệu ứng dụng → paper (Newsela).
4. **Mastery theo bài + kiểm tra cuối module** (Khan).
5. **Ôn lỗi sai cuối bài + FSRS hằng ngày** (Quizlet, Duolingo, WordNest).
6. **Đọc to thuật ngữ** bằng Web Speech API của trình duyệt (miễn phí, không cần server).
7. **Highlight + ghi chú cá nhân** trong bài (CommonLit).
8. **Mục tiêu hằng ngày + streak** (Duolingo) — tuỳ chọn, có thể tắt.

## Nguồn

[Readlang features](https://readlang.com/features) · [LingQ context translations](https://lingq.com/tr/news/lingq-launches-ai-context-based-translations) · [Lute v3](https://github.com/LuteOrg/lute-v3) · [CommonLit text features](https://support.commonlit.org/category/39-commonlits-text-features) · [Newsela (Fordham Institute)](https://edexcellence.net/articles/why-are-61-million-students-using-newsela) · [Khan Academy mastery](https://support.khanacademy.org/hc/en-us/sections/18411186533517-Understanding-the-Khan-Academy-Mastery-system) · [Brilliant vs Khan](https://brilliant.org/help/why-brilliant/brilliant-vs-khan-academy/) · [Quizlet spaced repetition](https://help.quizlet.com/hc/en-au/articles/48324742264077-Studying-with-Spaced-Repetition) · [Quizlet answer streaks](https://help.quizlet.com/hc/en-au/articles/40011154960653-Studying-with-Answer-Streaks) · [Duolingo spaced repetition](https://blog.duolingo.com/spaced-repetition-for-learning) · [Duolingo 101](https://blog.duolingo.com/duolingo-101-how-to-learn-a-language-on-duolingo) · [Write & Improve](https://www.cambridgeenglish.org/learning-english/free-resources/write-and-improve/) · [Nottingham AWL highlighter](https://nottingham.ac.uk/alzsh3/acvocab/awlhighlighter.htm) · [EAP Foundation highlighter](https://www.eapfoundation.com/vocab/academic/highlighter/) · [Academic Phrasebank](https://www.phrasebank.manchester.ac.uk/)
