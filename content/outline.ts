import type { LessonOutline } from "../lib/content-types";

// Khung 60 bài — nguồn sự thật cho số thứ tự, module và tên bài. Xem docs/curriculum.md.
const L = (number: number, moduleId: string, id: string, en: string, vi: string, readingSkill: string): LessonOutline => ({
  id,
  number,
  moduleId,
  title: { en, vi },
  readingSkill,
});

export const outline: LessonOutline[] = [
  L(1, "m1", "data-science-lifecycle", "What is data science? The data life cycle", "Data science là gì: vòng đời dữ liệu", "Nhận diện định nghĩa"),
  L(2, "m1", "random-variables", "Random variables and probability distributions", "Biến ngẫu nhiên và phân phối", "Đọc công thức thành lời"),
  L(3, "m1", "expectation-variance", "Expectation, variance, covariance and correlation", "Kỳ vọng, phương sai, hiệp phương sai, tương quan", "So sánh – đối lập"),
  L(4, "m1", "sampling-clt", "Sampling, the central limit theorem and confidence intervals", "Lấy mẫu, định lý giới hạn trung tâm, khoảng tin cậy", "Hedging"),
  L(5, "m1", "hypothesis-testing", "Hypothesis testing and p-values", "Kiểm định giả thuyết và p-value", "Cảnh báo, hạn chế"),
  L(6, "m1", "bayesian-inference", "Bayesian inference", "Suy luận Bayes", "Nguyên nhân – kết quả"),

  L(7, "m2", "tabular-data-pandas", "Tabular data, tidy data and pandas", "Dữ liệu dạng bảng, tidy data và pandas", "Đọc tài liệu API"),
  L(8, "m2", "data-cleaning", "Data cleaning and missing values", "Làm sạch dữ liệu, giá trị thiếu", "Câu bị động"),
  L(9, "m2", "exploratory-data-analysis", "Exploratory data analysis and visualization", "Phân tích khám phá và trực quan hoá", "Mô tả số liệu, xu hướng"),
  L(10, "m2", "linear-regression", "Linear regression and ordinary least squares", "Hồi quy tuyến tính (OLS)", "Đọc công thức"),
  L(11, "m2", "feature-engineering", "Feature engineering", "Kỹ thuật đặc trưng", "Từ nối, liệt kê"),

  L(12, "m3", "ml-problem-framing", "Framing a machine learning problem; train, validation and test sets", "Đặt bài toán ML; train/validation/test", "Định nghĩa"),
  L(13, "m3", "bias-variance", "Bias–variance trade-off, overfitting and regularization", "Bias–variance, overfitting, regularization", "Nguyên nhân – kết quả"),
  L(14, "m3", "cross-validation", "Cross-validation and model selection", "Cross-validation và chọn mô hình", "Câu bị động trong phương pháp"),
  L(15, "m3", "classification-metrics", "Logistic regression and classification metrics", "Hồi quy logistic và độ đo phân loại", "So sánh – đối lập"),
  L(16, "m3", "trees-ensembles", "Decision trees, random forests and gradient boosting", "Cây quyết định, random forest, gradient boosting", "Liệt kê, phân loại"),
  L(17, "m3", "clustering-pca", "Clustering and principal component analysis", "Phân cụm và PCA", "Mô tả quy trình"),

  L(18, "m4", "neural-networks-backprop", "Neural networks and backpropagation", "Mạng nơ-ron và lan truyền ngược", "Mô tả quy trình"),
  L(19, "m4", "optimization-sgd-adam", "Optimization: gradient descent, SGD and Adam", "Tối ưu: gradient descent, SGD, Adam", "Đọc công thức"),
  L(20, "m4", "deep-learning-regularization", "Regularization in deep learning: dropout, batch normalization, early stopping", "Regularization trong học sâu", "Mục đích (in order to, so that)"),
  L(21, "m4", "convolutional-networks", "Convolutional neural networks", "Mạng tích chập (CNN)", "Danh từ hoá"),
  L(22, "m4", "recurrent-networks", "Sequence models: RNN and LSTM", "Mô hình chuỗi: RNN, LSTM", "So sánh – đối lập"),
  L(23, "m4", "attention-transformer", "Attention and the Transformer", "Attention và Transformer", "Cấu trúc abstract"),

  L(24, "m5", "tokenization", "Tokenization and subword units", "Tokenization và subword (BPE, WordPiece)", "Ví dụ minh hoạ"),
  L(25, "m5", "word-embeddings", "Word embeddings: word2vec and GloVe", "Word embeddings: word2vec, GloVe", "Định nghĩa bằng mệnh đề quan hệ"),
  L(26, "m5", "nlp-tasks", "NLP tasks: text classification, NER and machine translation", "Các bài toán NLP", "Liệt kê, phân loại"),
  L(27, "m5", "pretraining-bert-gpt", "Self-supervised pretraining: BERT and GPT", "Pretraining tự giám sát: BERT và GPT", "So sánh – đối lập"),
  L(28, "m5", "llm-scaling-laws", "Large language models and scaling laws", "Mô hình ngôn ngữ lớn và scaling laws", "Mô tả số liệu, xu hướng"),
  L(29, "m5", "prompting-in-context-learning", "Prompting and in-context learning", "Prompting và in-context learning", "Chỉ dẫn, mệnh lệnh"),

  L(30, "m6", "fine-tuning-instruction", "Fine-tuning: supervised and instruction tuning", "Fine-tuning: supervised và instruction tuning", "Mô tả quy trình"),
  L(31, "m6", "peft-lora-qlora", "Parameter-efficient fine-tuning: LoRA, adapters and QLoRA", "Fine-tuning hiệu quả tham số: LoRA, QLoRA", "Đọc bảng kết quả"),
  L(32, "m6", "alignment-rlhf-dpo", "Alignment: RLHF and DPO", "Alignment: RLHF, DPO", "Nguyên nhân – kết quả"),
  L(33, "m6", "rag-vector-search", "Retrieval-augmented generation and vector search", "RAG và tìm kiếm vector", "Mô tả kiến trúc hệ thống"),
  L(34, "m6", "agents-tool-use", "LLM agents and tool use", "Agent và gọi công cụ", "Điều kiện (if/when/unless)"),
  L(35, "m6", "evaluation-hallucination", "Evaluation, hallucination and reproducibility", "Đánh giá mô hình, hallucination, tái lập thí nghiệm", "Phần hạn chế"),

  L(36, "m7", "financial-markets", "Financial markets and instruments", "Thị trường và công cụ tài chính", "Định nghĩa"),
  L(37, "m7", "returns-compounding", "Returns: simple, logarithmic and compounding", "Lợi suất: đơn giản, log, lãi kép", "Đọc công thức"),
  L(38, "m7", "risk-volatility", "Risk and volatility", "Rủi ro và biến động", "Hedging"),
  L(39, "m7", "risk-adjusted-performance", "Risk-adjusted performance: Sharpe, Sortino and drawdown", "Hiệu quả điều chỉnh rủi ro: Sharpe, Sortino, drawdown", "So sánh – đối lập"),
  L(40, "m7", "portfolio-theory", "Modern portfolio theory and diversification", "Lý thuyết danh mục Markowitz, đa dạng hoá", "Nguyên nhân – kết quả"),
  L(41, "m7", "capm-factor-models", "CAPM and factor models", "CAPM và mô hình nhân tố", "Đọc bảng kết quả"),

  L(42, "m8", "bonds-duration", "Bonds: yield to maturity, duration and convexity", "Trái phiếu: YTM, duration, convexity", "Đọc công thức"),
  L(43, "m8", "interest-rates-yield-curve", "Interest rates and the yield curve", "Lãi suất và đường cong lợi suất", "Mô tả xu hướng"),
  L(44, "m8", "brownian-motion-ito", "Random walks, Brownian motion and an introduction to Itô calculus", "Bước ngẫu nhiên, chuyển động Brown, giải tích Itô", "Định nghĩa hình thức"),
  L(45, "m8", "monte-carlo", "Monte Carlo simulation in finance", "Mô phỏng Monte Carlo trong tài chính", "Mô tả quy trình"),

  L(46, "m9", "stationarity-autocorrelation", "Time series: stationarity and autocorrelation", "Chuỗi thời gian: tính dừng, tự tương quan", "Định nghĩa có điều kiện"),
  L(47, "m9", "arima-forecasting", "ARIMA models and forecasting", "ARIMA và dự báo", "Mô tả quy trình"),
  L(48, "m9", "garch-volatility", "GARCH volatility models", "Mô hình biến động GARCH", "Đọc công thức"),
  L(49, "m9", "futures-options", "Futures and options", "Hợp đồng tương lai và quyền chọn", "Điều kiện"),
  L(50, "m9", "black-scholes-greeks", "The Black–Scholes model and the Greeks", "Black–Scholes và Greeks", "Đọc công thức thành lời"),
  L(51, "m9", "market-microstructure", "Market microstructure: order books, bid–ask spread and liquidity", "Vi cấu trúc thị trường", "Mô tả cơ chế"),

  L(52, "m10", "efficient-markets-anomalies", "Efficient markets and anomalies", "Thị trường hiệu quả và các bất thường", "Lập luận, phản biện"),
  L(53, "m10", "momentum-mean-reversion", "Momentum and mean reversion", "Momentum và mean reversion", "So sánh – đối lập"),
  L(54, "m10", "pairs-trading-cointegration", "Statistical arbitrage: pairs trading and cointegration", "Arbitrage thống kê: pairs trading, đồng liên kết", "Điều kiện"),
  L(55, "m10", "alpha-research-factors", "Alpha research: factor investing and the information coefficient", "Nghiên cứu alpha: factor investing, IC", "Đọc bảng kết quả"),
  L(56, "m10", "backtesting-costs", "Backtesting methodology and transaction costs", "Backtest: phương pháp và chi phí giao dịch", "Câu bị động"),
  L(57, "m10", "backtest-overfitting", "Backtest overfitting and multiple testing", "Overfitting trong backtest, kiểm định bội", "Phần hạn chế"),

  L(58, "m11", "ml-for-finance-leakage", "Machine learning for finance: labeling, leakage and purged cross-validation", "ML cho tài chính: gán nhãn, rò rỉ, purged CV", "Cảnh báo"),
  L(59, "m11", "risk-management-var-kelly", "Risk management: VaR, expected shortfall and position sizing", "Quản trị rủi ro: VaR, ES, Kelly", "Hedging, định lượng"),
  L(60, "m11", "execution-capstone", "Execution, algorithmic trading and reading a full research paper", "Thực thi lệnh, giao dịch thuật toán và capstone", "Cấu trúc paper IMRaD"),
];
