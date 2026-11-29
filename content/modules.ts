import type { Module } from "../lib/content-types";

export const modules: Module[] = [
  { id: "m1", number: 1, part: 1, domain: "ds", title: { en: "Probability and statistical inference", vi: "Xác suất và suy luận thống kê" }, summaryVi: "Biến ngẫu nhiên, kỳ vọng, phương sai, định lý giới hạn trung tâm, kiểm định và suy luận Bayes — ngôn ngữ chung của mọi phần sau." },
  { id: "m2", number: 2, part: 1, domain: "ds", title: { en: "Working with data", vi: "Làm việc với dữ liệu" }, summaryVi: "Dữ liệu dạng bảng, làm sạch, phân tích khám phá, hồi quy tuyến tính và kỹ thuật đặc trưng." },
  { id: "m3", number: 3, part: 2, domain: "ai", title: { en: "Classical machine learning", vi: "Học máy cổ điển" }, summaryVi: "Đặt bài toán, bias–variance, cross-validation, phân loại, mô hình cây và học không giám sát." },
  { id: "m4", number: 4, part: 2, domain: "ai", title: { en: "Deep learning", vi: "Học sâu" }, summaryVi: "Mạng nơ-ron, lan truyền ngược, tối ưu, regularization, CNN, RNN và Transformer." },
  { id: "m5", number: 5, part: 2, domain: "ai", title: { en: "NLP and language models", vi: "NLP và mô hình ngôn ngữ" }, summaryVi: "Tokenization, embedding, các bài toán NLP, pretraining, LLM, scaling laws và prompting." },
  { id: "m6", number: 6, part: 2, domain: "ai", title: { en: "Adapting and deploying LLMs", vi: "Tinh chỉnh và triển khai LLM" }, summaryVi: "Fine-tuning, LoRA/QLoRA, alignment, RAG, agent và đánh giá mô hình." },
  { id: "m7", number: 7, part: 3, domain: "quant", title: { en: "Markets, returns, risk and portfolios", vi: "Thị trường, lợi suất, rủi ro, danh mục" }, summaryVi: "Công cụ tài chính, lợi suất, biến động, Sharpe/drawdown, Markowitz, CAPM và mô hình nhân tố." },
  { id: "m8", number: 8, part: 3, domain: "quant", title: { en: "Fixed income and stochastic processes", vi: "Trái phiếu và quá trình ngẫu nhiên" }, summaryVi: "Trái phiếu, đường cong lợi suất, chuyển động Brown, giải tích Itô và Monte Carlo." },
  { id: "m9", number: 9, part: 3, domain: "quant", title: { en: "Time series and derivatives", vi: "Chuỗi thời gian và phái sinh" }, summaryVi: "Tính dừng, ARIMA, GARCH, hợp đồng tương lai, quyền chọn, Black–Scholes và vi cấu trúc thị trường." },
  { id: "m10", number: 10, part: 4, domain: "quant", title: { en: "Strategy research", vi: "Nghiên cứu chiến lược" }, summaryVi: "Thị trường hiệu quả, momentum, mean reversion, pairs trading, alpha, backtest và overfitting." },
  { id: "m11", number: 11, part: 4, domain: "quant", title: { en: "ML for finance, risk and execution", vi: "ML cho tài chính, rủi ro, thực thi" }, summaryVi: "Gán nhãn, rò rỉ dữ liệu, purged CV, VaR/ES, Kelly, thực thi lệnh và đọc trọn một paper." },
];

export const PARTS: Record<1 | 2 | 3 | 4, string> = {
  1: "Phần I — Nền tảng dữ liệu và thống kê",
  2: "Phần II — AI: học máy, học sâu, NLP và LLM",
  3: "Phần III — Tài chính định lượng",
  4: "Phần IV — Nghiên cứu quant và ML cho tài chính",
};
