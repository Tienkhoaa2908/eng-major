# Quy trình soạn một bài học

Áp dụng cho mọi bài trong [chương trình 60 bài](curriculum.md). Bài mẫu chuẩn: `content/lessons/01-…` tới `06-…`.

## 1. Lấy nguồn (≥3, đều mức A)

```sh
python scripts/sources/fetch_sources.py wiki-batch "Title 1|Title 2|Title 3"   # phần mở đầu + revision id
python scripts/sources/fetch_sources.py wiki "Title" --section "Section name"  # một mục cụ thể
python scripts/sources/fetch_sources.py arxiv 'abs:"keyword" AND cat:q-fin.*' --max 25   # chỉ in bài CC BY / BY-SA / CC0
python scripts/sources/fetch_sources.py arxiv-id 2302.08829
```

Thứ tự đọc trong bài: (1) bách khoa — Wikipedia; (2) tài liệu ứng dụng — docs thư viện mã nguồn mở (xác minh LICENSE trong repo: BSD/MIT/Apache) hoặc tài liệu chính phủ Mỹ; (3) nghiên cứu — abstract arXiv có giấy phép CC. Có thể thêm reading thứ 4.

Quy tắc:

- **Không bao giờ** đoán tác giả, giấy phép, revision — chép từ dữ liệu script trả về.
- Paper arXiv giấy phép `nonexclusive-distrib` (phần lớn paper nổi tiếng, ví dụ "Attention Is All You Need") **không** dùng làm reading; chỉ nhắc tên và link trong bài giảng.
- Được: cắt đoạn, bỏ ký hiệu reStructuredText/markdown, bỏ ký tự vô hình (U+2060), viết công thức LaTeX thành chữ. Ghi việc đã làm vào `source.note`.
- Không được: viết lại câu chữ của đoạn trích.
- Wikipedia: `author: "Wikipedia contributors"`, `license: "CC BY-SA 4.0"`, ghi revision id trong `note`.

## 2. Viết bài (schema `lib/content-types.ts`)

| Phần | Yêu cầu |
|---|---|
| `objectivesVi` | 3–4 mục, động từ đo được |
| `prerequisites` | id các bài số nhỏ hơn mà bài này thực sự cần (dùng để nhắc và để lấy câu đan xen) |
| `readingSkill` + `readingSkillDetail` | đúng kỹ năng trong outline; giải thích VI có bảng/mẹo; 2–4 ví dụ **nguyên văn** từ readings |
| `warmup` | 2 câu đoán trước, không tính điểm |
| mỗi reading | `level` B1/B2/C1; 1–2 câu `guided` |
| `lecture.vi` / `lecture.en` | cùng nội dung, hai ngôn ngữ; có bảng hoặc công thức KaTeX, **ít nhất một ví dụ có lời giải bằng số**, đoạn code Python ngắn nếu hợp, liên hệ quant/dự án VN30F; số liệu phải tự tính lại và đúng |
| `quiz` | 6–8 câu, trộn dạng: multiple-choice, true-false-not-given, cloze, match-term, short-summary |
| `glossary` | 8–10 thuật ngữ; `exampleSentence` là một câu **nguyên văn** trong reading và chứa thuật ngữ |

### Câu trắc nghiệm (multiple-choice) theo kiểu IELTS

Đề IELTS không có phương án "vô lý". Phương án sai được dựng để **người đọc lướt chọn nhầm**, chỉ người hiểu đúng câu văn mới loại được. Mỗi câu có **đúng 4 phương án**, cùng dạng ngữ pháp, độ dài tương đương. Mỗi phương án sai dùng một trong các bẫy sau:

| Bẫy | Cách dựng | Ví dụ (bài 6) |
|---|---|---|
| **Trùng từ khoá** | dùng lại từ có trong bài nhưng sai quan hệ | "the philosophy of decision theory" (có trong bài, nhưng không phải chỗ Bayes updating quan trọng nhất) |
| **Đảo chiều / đảo quan hệ** | đổi nguyên nhân ↔ kết quả, A ↔ B | "The probability of an effect given its cause" |
| **Phóng đại / sai phạm vi** | some → all, often → always, may → will | "are always associated with …" |
| **Đúng nhưng không trả lời câu hỏi** | một ý có trong bài nhưng là bước khác, đối tượng khác | bước 1 của bootstrap khi câu hỏi hỏi bước 2 |
| **Nhầm thực thể / con số** | gán cho người, năm, con số khác xuất hiện trong bài | "Leo Breiman" thay vì "Tin Kam Ho" |
| **Hiểu lầm phổ biến** | lỗi sinh viên hay mắc trong lĩnh vực | "the probability that the null hypothesis is correct" cho p-value |

Không dùng: phương án hài hước hoặc rõ là sai ("Computers did not exist"), "all/none of the above", từ tuyệt đối (always, never) chỉ xuất hiện ở phương án sai, đáp án đúng chép nguyên văn từ bài trong khi phương án sai thì không. Đáp án đúng nên **diễn đạt lại** (paraphrase) bài đọc.

`npm run content:audit` kiểm tra tự động: đủ 4 phương án, không trùng, và với đáp án dài hơn 3 từ thì đáp án đúng không dài hơn trung bình phương án sai quá 35%, phương án sai ngắn nhất không ngắn hơn 60% đáp án đúng. Giao diện tự xáo thứ tự phương án (cố định theo từng câu), nên trong file cứ để đáp án đúng ở `answer: 0`.

Mọi `evidence` phải là đoạn **nguyên văn** trong readings (so khớp sau khi gộp khoảng trắng). Câu T/F/NG "not given" chỉ dùng khi đoạn văn thật sự không đề cập.

## 3. Kiểm tra

```sh
npm run content:audit   # bắt lỗi nguồn, evidence, câu ví dụ, số câu quiz, tiên quyết
npm test
npm run build
```

Thêm bài vào `content/lessons/index.ts`. Mở bài trong trình duyệt, đi hết 8 bước, kiểm tra công thức hiển thị và từ được tô màu.

## 4. Ghi chú

- Paper ứng viên đã tìm được cho các bài sau: xem mục "Paper ứng viên" bên dưới; cập nhật khi tìm thêm.
- Commit theo module: `content: module N lessons a-b`.

### Paper ứng viên (CC BY 4.0, đã xác minh qua OAI-PMH)

| arXiv | Nội dung | Gợi ý bài |
|---|---|---|
| 2102.12736 | Blanchet et al. — điền giá trị thiếu cho lợi suất, look-ahead bias, posterior Bayes (đã dùng ở bài 8) | 8 |
| 2504.12266 | Pareek & Ghosh — copula động cho tối ưu danh mục, đuôi dày | 40 |
| 2404.11722 | He et al. — bid–ask spread, đuôi dày, ARMA-GARCH (đã dùng ở bài 51) | 48, 51 |
| 2511.08571 | Singha et al. — trend/momentum trên futures vàng, walk-forward, Kelly, chi phí (đã dùng ở bài 4 và capstone bài 60) | 4, 60 |
| 2608.27734 | Gençay — đánh giá trung thực chiến lược do LLM tìm, look-ahead, deflated Sharpe (đã dùng ở bài 57) | 35, 57 |
| 2611.14539 | Gençay — deflation trong vòng tìm kiếm, overfitting backtest (đã dùng ở bài 57) | 57 |
| 2603.02357 | Liu & Luger — VaR và ES dựa trên phân vị (đã dùng ở bài 59) | 59 |
| 2302.08829 | Smerlak — Sharpe và đuôi dày (đã dùng ở bài 2) | 39 |
| 2105.00121 | Lee et al. — Lux, trực quan hoá trong dataframe (đã dùng ở bài 7) | 7, 9 |
| 1904.02101 | Staniak & Biecek — autoEDA (đã dùng ở bài 9) | 9 |
| 2305.04838 | Kai Ren — kiểm định CAPM, Fama–French trên A-share; CC0 (đã dùng ở bài 10) | 10, 41 |
| 2601.07131 | Kang — feature engineering thắng học sâu khi dự báo dòng tiền (đã dùng ở bài 11) | 11, 55 |
| 2512.06932 | Albelali & Ahmed — rò rỉ dữ liệu khi tạo cửa sổ chuỗi thời gian; CC0 (đã dùng ở bài 12) | 12, 14 |
| 2501.03938 | Jacquier et al. — Sharpe trong mẫu và ngoài mẫu, overfitting (đã dùng ở bài 13) | 13, 57 |
| 2512.12924 | Deep et al. — walk-forward 34 giai đoạn, p = 0.34 (đã dùng ở bài 14) | 14, 56 |
| 2506.02703 | Hayat & Magnier — rò rỉ và thao túng recall trong phát hiện gian lận; CC0 (đã dùng ở bài 15) | 15 |
| 2212.12051 | Alanis et al. — dự báo phá sản, gradient boosted trees (đã dùng ở bài 16) | 16 |
| 1803.09514 | Sharma et al. — phân cụm cổ phiếu bằng KPCA/FPCA (đã dùng ở bài 17) | 17, 54 |
| 2602.00080 | Sheppert — GT-Score chống overfitting chiến lược (đã dùng ở bài 57) | 57 |
| 2608.26106 | Chen — dự báo hướng SPY, walk-forward, XGBoost vs logistic (đã dùng ở bài 56) | 15, 56 |
| 2506.12543 | Srećković et al. — khoảng cách Adam–SGD và batch size (đã dùng ở bài 19) | 19 |
| 2302.06112 | Kim et al. — vị trí đặt dropout với batch norm (đã dùng ở bài 20) | 20 |
| 2611.23723 | Chen et al. — truy xuất biểu đồ giá tương tự, dự báo lợi suất (đã dùng ở bài 21) | 21 |
| 2507.01964 | Ojo & Okafor — LSTM "90% accuracy" trên NSE, dùng để đọc phản biện (đã dùng ở bài 22) | 22 |
| 2605.23962 | Coolsaet et al. — pre-train Transformer trên chỉ số rồi fine-tune từng mã (đã dùng ở bài 23) | 23, 30 |
| 2405.12990 | Sharkey & Treleaven — BERT vs GPT cho tín hiệu hàng hoá | 27 |
| 2109.12621 | Ramos-Pérez et al. — Multi-Transformer dự báo biến động S&P | 48 |
| 2601.13260 | Alqahtani et al. — tokenizer là quyết định thiết kế cốt lõi (đã dùng ở bài 24) | 24 |
| 2108.00480 | Rahimikia et al. — embedding tin tài chính dự báo biến động (đã dùng ở bài 25) | 25, 48 |
| 2410.00024 | Arshad et al. — tin đa ngôn ngữ, NER, cảm xúc trên sàn Pakistan (đã dùng ở bài 26) | 26 |
| 2412.19245 | Kirtac & Germano — LLM chấm cảm xúc tin, Sharpe long-short; CC0 (đã dùng ở bài 27) | 27, 55 |
| 2408.00724 | Wu et al. — inference scaling laws (đã dùng ở bài 28) | 28 |
| 2505.00985 | Goel et al. — lập luận cho downscaling (đã dùng ở bài 28) | 28 |
| 2510.13157 | Khatuya et al. — FINDER, program-of-thought cho FinQA (đã dùng ở bài 29) | 29, 34 |
| 2306.17519 | Rajpoot & Parikh — in-context learning trích quan hệ tài chính | 33 |
| 2511.08621 | Caillaut et al. — LLM Pro Finance, instruction-tuned cho tài chính (đã dùng ở bài 30) | 30 |
| 2611.17072 | Ashkboos et al. — LoRA, giữ năng lực chung khi thích nghi lĩnh vực (đã dùng ở bài 31) | 31 |
| 2607.03248 | Wang et al. — alignment với dữ liệu ưu tiên nhiễu (đã dùng ở bài 32) | 32 |
| 2611.03747 | Thai et al. (nhóm tác giả Việt Nam) — RAG cho thông tin chứng khoán (đã dùng ở bài 33) | 33 |
| 2504.06293 | Haeri et al. — RiskEmbed, embedding fine-tune cho văn bản quản trị rủi ro (đã dùng ở bài 33) | 33, 59 |
| 2602.00133 | Arora & Malpani — PredictionMarketBench, backtest agent có phí (đã dùng ở bài 34) | 34, 56 |
| 2408.06361 | Ding et al. — khảo sát LLM agent trong giao dịch (đã dùng ở bài 34) | 34 |
| 2609.04806 | Li & Liu — ảo giác con số sau fine-tune tài chính; CC BY-SA (đã dùng ở bài 35) | 35 |
| 2605.29523 | Cho et al. — K-FinHallu, phát hiện hallucination RAG tài chính (đã dùng ở bài 35) | 35 |
| 2601.08896 | Malla et al. — XGBoost dự báo lợi suất log chỉ số NEPSE, walk-forward (đã dùng ở bài 37) | 37, 47 |
| 2503.23221 | Rubilar-Torrealba et al. — mô hình hoá kỷ lục maximum drawdown (đã dùng ở bài 39) | 39 |
| 2202.09939 | Uchiyama & Nakagawa — danh mục đa dạng hoá rủi ro theo nhân tố (đã dùng ở bài 40) | 40 |
| 2112.03170 | Zhang et al. — FF năm nhân tố trên A-share (đã dùng ở bài 41) | 41, 55 |
| 2408.12863 | Bie, Diebold, He & Li — cây hồi quy, chuyển chế độ vĩ mô cho đường cong lợi suất (đã dùng ở bài 43) | 43 |
| 2505.08100 | Belenko & Vosorov — rủi ro thanh lý DeFi bằng GBM (đã dùng ở bài 44) | 44 |
| 2305.02446 | Olofsson, Grafström & Lundström — local pivotal method giảm phương sai; CC0 (đã dùng ở bài 45) | 45, 59 |
| 2009.12129 | Chen, Chen & Härdle — ARIMA-GARCH cho họ chỉ số CRIX (đã dùng ở bài 47) | 47, 48 |
| 2012.01160 | Jain et al. — hiệu quả dạng yếu của thị trường Ấn Độ (đã dùng ở bài 52) | 52 |
| 2205.11122 | Chang et al. — Hurst exponent, momentum và mean reversion (đã dùng ở bài 53) | 53 |
| 2409.11540 | Chen et al. — LLM ngoại suy lợi suất quá khứ (đã dùng ở bài 53) | 53 |
| 2609.35359 | Graziano — pairs trading PEP–KO thất bại ngoài mẫu (đã dùng ở bài 54) | 54 |
| 2412.12458 | Suchato et al. — quá trình Ornstein–Uhlenbeck cho pairs trading; CC0 (đã dùng ở bài 54) | 54 |
| 2611.06919 | de Freitas et al. — phân rã lợi suất, alpha trên thị trường Brazil (đã dùng ở bài 55) | 55 |
| 2611.18934 | Zhang — kiểm toán bằng chứng của 91 paper giao dịch bằng LLM (đã dùng ở bài 56) | 56, 60 |
| 2609.28090 | Ulesov et al. — LLM có phát hiện được backtest gian lận không | 57, 60 |
| 2508.18868 | Lillo, Mazzarisi & Tsaknaki — rủi ro ước lượng trong Kelly (đã dùng ở bài 59) | 59 |
| 2110.09489 | Nybo — GARCH hay ANN theo mức biến động của ngành (đã dùng ở bài 48) | 48 |
| 2402.06642 | Zhao et al. — GARCH-NN, đưa stylized facts vào mạng nơ-ron (đã dùng ở bài 48) | 48 |
| 2512.12420 | Lucius et al. — deep hedging bằng RL, có chi phí giao dịch (đã dùng ở bài 50) | 50, 60 |
| 2307.08853 | Ampountolas — ARIMA, ETS-ANN, kNN trên thị trường châu Âu và Bitcoin | 47, 53 |
| 2404.16449 | Liu & Zhu — hiệu quả thị trường bằng bộ lọc Kalman, có Việt Nam (đã dùng ở bài 52) | 52 |

Sách **Dive into Deep Learning** (d2l-ai/d2l-en, văn bản CC BY-SA 4.0; tác giả Aston Zhang, Zachary C. Lipton, Mu Li, Alexander J. Smola) dùng làm nguồn mức A thứ hai cho các bài học sâu và NLP: lấy file markdown trong repo, bỏ khối code, `:cite:` và `:numref:`, ghi rõ việc đã làm vào `note`.

Tài liệu **Hugging Face Transformers** (huggingface/transformers, Apache-2.0) dùng cho các bài NLP/LLM: lấy file trong `docs/source/en/`, bỏ liên kết, khối code, thẻ `<Youtube>`, khung TIP/WARNING.

Tài liệu **PEFT**, **TRL** và **smolagents** (huggingface/peft, huggingface/trl, huggingface/smolagents — đều Apache-2.0) dùng cho module 6. Một số trang docs trích lại abstract của paper gốc (LoRA, DPO): **không** dùng phần trích đó, vì giấy phép của paper không đi theo giấy phép của docs.

Module 7 dùng thêm tài liệu **PyPortfolioOpt** (robertmartin8/PyPortfolioOpt, MIT, tác giả Robert Andrew Martin) và README **QuantStats** (ranaroussi/quantstats, Apache-2.0). Trang investor.gov không dùng vì chưa xác minh được tuyên bố bản quyền.

Module 8 dùng phương pháp luận đường cong lợi suất của **Bộ Tài chính Mỹ** (tác phẩm của chính phủ Mỹ, public domain) và docstring **scipy.stats.qmc** (scipy/scipy, BSD-3-Clause).

Module 9 dùng `docs/source/tsa.rst` của **statsmodels** (BSD-3-Clause) và trang giới thiệu của thư viện **arch** (bashtage/arch, giấy phép NCSA / University of Illinois, tác giả Kevin Sheppard). Module 11 dùng lại mục 'A note on shuffling' trong tài liệu cross-validation của **scikit-learn** (BSD-3-Clause) cho bài 58; bài 60 đọc lại trọn abstract 2511.08571 (bài 4) để phản biện theo IMRaD.

Module 10 dùng README **Alphalens** (quantopian/alphalens, Apache-2.0) và docstring hàm `coint` của **statsmodels** (BSD-3-Clause). Bài 49 và 50 chỉ dùng Wikipedia vì không tìm được paper CC về hợp đồng tương lai phù hợp trình độ; bài 50 thêm abstract 2512.12420.
