# Chương trình đào tạo eng-major

Trạng thái: **đã chốt quy mô 60 bài** (29/11/2026) · nguồn từng bài được xác minh khi soạn

## 1. Mục tiêu đầu ra

Học xong toàn bộ chương trình, người học:

1. **Đọc hiểu** được abstract, introduction và phần phương pháp của paper AI/ML/LLM và quant finance; README/docs của thư viện (pandas, scikit-learn, PyTorch, Hugging Face, statsmodels, QuantLib); tài liệu của cơ quan quản lý tài chính.
2. **Nắm vững kiến thức nền** ở mức môn đại học năm 2–4 của:
   - thống kê và xử lý dữ liệu;
   - học máy, học sâu, NLP và mô hình ngôn ngữ lớn (pretraining, fine-tuning, alignment, RAG, agent);
   - thị trường, rủi ro, danh mục, trái phiếu, quá trình ngẫu nhiên, chuỗi thời gian, phái sinh;
   - nghiên cứu chiến lược và ML cho tài chính.
3. **Dùng chính xác khoảng 1.800–2.000 thuật ngữ** chuyên ngành và học thuật.
4. **Đủ nền** để làm dự án backtest VN30F và trả lời phỏng vấn thực tập quant/AI bằng tiếng Anh.

## 2. Mô phỏng theo môn học nào

| Mảng | Môn tham chiếu (giáo trình công khai) |
|---|---|
| Xác suất, thống kê | Harvard Stat 110, MIT 18.05 |
| Khoa học dữ liệu | UC Berkeley Data 100 |
| Học máy | Stanford CS229, MIT 6.036 |
| Học sâu | Stanford CS231n, *Dive into Deep Learning* |
| NLP, LLM | Stanford CS224n, CS336 (Language Modeling from Scratch), Hugging Face LLM Course |
| Tài chính | MIT 15.401 Finance Theory, MIT 18.S096 Topics in Mathematics with Applications in Finance |
| Nghiên cứu quant | Chương trình MFE (Baruch, Berkeley); López de Prado, *Advances in Financial Machine Learning* |

Chỉ tham chiếu **trình tự và phạm vi**; không sao chép bài giảng của các trường.

## 3. Nguyên tắc sư phạm

- **Tiên quyết rõ ràng**, mọi bài đều mở; bài chưa học tiên quyết sẽ hiện cảnh báo và link. Trang chủ gợi ý bài tiếp theo.
- **Ba tầng đọc mỗi bài (≥3 nguồn)**: (1) định nghĩa — bách khoa/glossary; (2) ứng dụng — docs thư viện, tài liệu cơ quan quản lý; (3) nghiên cứu — abstract paper arXiv có giấy phép mở. Độ khó tiếng Anh tăng dần trong một bài.
- **Hỏi trước khi đọc** (pretesting) và **câu hỏi dẫn dắt** sau mỗi đoạn.
- **Bài giảng song ngữ** (bật/tắt EN ↔ VI): giải thích, công thức, ví dụ có lời giải, liên hệ dự án quant.
- **Truy hồi + giãn cách + đan xen**: kiểm tra cuối bài có câu của bài trước; từ vựng ôn bằng FSRS; kiểm tra cuối module.
- **Kỹ năng đọc tiếng Anh xoay vòng**: định nghĩa, từ nối, hedging, nguyên nhân–kết quả, so sánh–đối lập, mô tả số liệu, đọc công thức thành lời, danh từ hoá, câu bị động, cấu trúc abstract, đọc bảng kết quả, phần hạn chế, lập luận.

## 4. Cấu trúc một bài

1. **Mục tiêu** (2–4 mục, động từ đo được).
2. **Khởi động**: câu hỏi đoán trước + xem trước thuật ngữ.
3. **Đọc 1–3** có câu hỏi dẫn dắt.
4. **Bài giảng song ngữ**.
5. **Kỹ năng đọc**: ví dụ lấy từ chính các đoạn đọc.
6. **Kiểm tra cuối bài**: 6–8 câu đủ dạng, có câu đan xen.
7. **Thu từ** vào lịch ôn.

Mastery: Đã học → Hiểu (≥60% lần đầu) → Vững (≥80% lần đầu) → Thành thạo (vững + qua kiểm tra module ≥80%).

## 5. Danh sách 60 bài (11 module, 4 phần)

Nguồn chuẩn cho mỗi bài: **Wikipedia** (CC BY-SA 4.0) · **docs thư viện mã nguồn mở** (BSD/MIT/Apache) hoặc **tài liệu chính phủ Mỹ** (Investor.gov, SEC, NIST — phạm vi công cộng) · **abstract arXiv có giấy phép CC BY / CC BY-SA / CC0**. Nguồn cụ thể ghi trong từng bài.

### Phần I — Nền tảng dữ liệu và thống kê

**M1. Xác suất và suy luận thống kê** (Stat 110, 18.05)

| # | Bài | Kỹ năng đọc |
|---|---|---|
| 1 | Data science là gì: vòng đời dữ liệu | Nhận diện định nghĩa |
| 2 | Biến ngẫu nhiên và phân phối | Đọc công thức thành lời |
| 3 | Kỳ vọng, phương sai, hiệp phương sai, tương quan | So sánh – đối lập |
| 4 | Lấy mẫu, định lý giới hạn trung tâm, khoảng tin cậy | Hedging |
| 5 | Kiểm định giả thuyết và p-value | Cảnh báo, hạn chế |
| 6 | Suy luận Bayes | Nguyên nhân – kết quả |

**M2. Làm việc với dữ liệu** (Data 100)

| # | Bài | Kỹ năng đọc |
|---|---|---|
| 7 | Dữ liệu dạng bảng, tidy data và pandas | Đọc tài liệu API |
| 8 | Làm sạch dữ liệu, giá trị thiếu | Câu bị động |
| 9 | Phân tích khám phá và trực quan hoá | Mô tả số liệu, xu hướng |
| 10 | Hồi quy tuyến tính (OLS) | Đọc công thức |
| 11 | Kỹ thuật đặc trưng | Từ nối, liệt kê |

### Phần II — AI: học máy, học sâu, NLP và LLM

**M3. Học máy cổ điển** (CS229, 6.036)

| # | Bài | Kỹ năng đọc |
|---|---|---|
| 12 | Đặt bài toán ML; train/validation/test | Định nghĩa |
| 13 | Bias–variance, overfitting, regularization | Nguyên nhân – kết quả |
| 14 | Cross-validation và chọn mô hình | Câu bị động trong phương pháp |
| 15 | Hồi quy logistic và độ đo phân loại | So sánh – đối lập |
| 16 | Cây quyết định, random forest, gradient boosting | Liệt kê, phân loại |
| 17 | Phân cụm và PCA | Mô tả quy trình |

**M4. Học sâu** (CS231n, D2L)

| # | Bài | Kỹ năng đọc |
|---|---|---|
| 18 | Mạng nơ-ron và lan truyền ngược | Mô tả quy trình |
| 19 | Tối ưu: gradient descent, SGD, Adam | Đọc công thức |
| 20 | Regularization trong học sâu: dropout, batch norm, early stopping | Mục đích (in order to, so that) |
| 21 | Mạng tích chập (CNN) | Danh từ hoá |
| 22 | Mô hình chuỗi: RNN, LSTM | So sánh – đối lập |
| 23 | Attention và Transformer | Cấu trúc abstract |

**M5. NLP và mô hình ngôn ngữ** (CS224n, CS336)

| # | Bài | Kỹ năng đọc |
|---|---|---|
| 24 | Tokenization và subword (BPE, WordPiece) | Ví dụ minh hoạ (e.g., such as) |
| 25 | Word embeddings: word2vec, GloVe | Định nghĩa bằng mệnh đề quan hệ |
| 26 | Các bài toán NLP: phân loại văn bản, NER, dịch máy | Liệt kê, phân loại |
| 27 | Pretraining tự giám sát: BERT và GPT | So sánh – đối lập |
| 28 | Mô hình ngôn ngữ lớn và scaling laws | Mô tả số liệu, xu hướng |
| 29 | Prompting và in-context learning | Chỉ dẫn, mệnh lệnh |

**M6. Tinh chỉnh và triển khai LLM** (HF LLM Course, CS336)

| # | Bài | Kỹ năng đọc |
|---|---|---|
| 30 | Fine-tuning: supervised và instruction tuning | Mô tả quy trình |
| 31 | Fine-tuning hiệu quả tham số: LoRA, adapter, lượng tử hoá (QLoRA) | Đọc bảng kết quả |
| 32 | Alignment: RLHF, DPO | Nguyên nhân – kết quả |
| 33 | Retrieval-augmented generation và tìm kiếm vector | Mô tả kiến trúc hệ thống |
| 34 | Agent và gọi công cụ | Điều kiện (if/when/unless) |
| 35 | Đánh giá mô hình, hallucination, tái lập thí nghiệm | Phần hạn chế |

### Phần III — Tài chính định lượng

**M7. Thị trường, lợi suất, rủi ro, danh mục** (15.401)

| # | Bài | Kỹ năng đọc |
|---|---|---|
| 36 | Thị trường và công cụ tài chính | Định nghĩa |
| 37 | Lợi suất: đơn giản, log, lãi kép | Đọc công thức |
| 38 | Rủi ro và biến động | Hedging |
| 39 | Hiệu quả điều chỉnh rủi ro: Sharpe, Sortino, drawdown | So sánh – đối lập |
| 40 | Lý thuyết danh mục Markowitz, đa dạng hoá | Nguyên nhân – kết quả |
| 41 | CAPM và mô hình nhân tố | Đọc bảng kết quả |

**M8. Trái phiếu và quá trình ngẫu nhiên** (18.S096)

| # | Bài | Kỹ năng đọc |
|---|---|---|
| 42 | Trái phiếu: lợi suất đáo hạn, duration, convexity | Đọc công thức |
| 43 | Lãi suất và đường cong lợi suất | Mô tả xu hướng |
| 44 | Bước ngẫu nhiên, chuyển động Brown, giới thiệu giải tích Itô | Định nghĩa hình thức |
| 45 | Mô phỏng Monte Carlo trong tài chính | Mô tả quy trình |

**M9. Chuỗi thời gian và phái sinh** (18.S096)

| # | Bài | Kỹ năng đọc |
|---|---|---|
| 46 | Chuỗi thời gian: tính dừng, tự tương quan | Định nghĩa có điều kiện |
| 47 | ARIMA và dự báo | Mô tả quy trình |
| 48 | Mô hình biến động GARCH | Đọc công thức |
| 49 | Hợp đồng tương lai và quyền chọn | Điều kiện |
| 50 | Black–Scholes và Greeks | Đọc công thức thành lời |
| 51 | Vi cấu trúc thị trường: sổ lệnh, bid–ask, thanh khoản | Mô tả cơ chế |

### Phần IV — Nghiên cứu quant và ML cho tài chính

**M10. Nghiên cứu chiến lược**

| # | Bài | Kỹ năng đọc |
|---|---|---|
| 52 | Thị trường hiệu quả và các bất thường | Lập luận, phản biện |
| 53 | Momentum và mean reversion | So sánh – đối lập |
| 54 | Arbitrage thống kê: pairs trading, đồng liên kết | Điều kiện |
| 55 | Nghiên cứu alpha: factor investing, information coefficient | Đọc bảng kết quả |
| 56 | Backtest: phương pháp và chi phí giao dịch | Câu bị động |
| 57 | Overfitting trong backtest, kiểm định bội | Phần hạn chế |

**M11. ML cho tài chính, rủi ro, thực thi**

| # | Bài | Kỹ năng đọc |
|---|---|---|
| 58 | ML cho tài chính: gán nhãn, rò rỉ dữ liệu, purged CV | Cảnh báo |
| 59 | Quản trị rủi ro: VaR, Expected Shortfall, khối lượng vị thế (Kelly) | Hedging, định lượng |
| 60 | Thực thi lệnh, giao dịch thuật toán và capstone đọc trọn một paper | Cấu trúc paper IMRaD |

**Kiểm tra module**: sau mỗi module, 15–20 câu đan xen các bài trong module và module trước.

## 6. Nhịp học gợi ý

4 bài/tuần, mỗi bài 40–60 phút + 10–15 phút ôn FSRS mỗi ngày → khoảng 15–16 tuần.

## 7. Mở rộng IELTS (sau)

Phần V: IELTS Academic Reading theo dạng câu (Matching Headings, Sentence Completion, T/F/NG), dùng lại hệ thống tương tác.
