import type { Passage } from "../../lib/content-types";

export const sharpeRatio: Passage = {
  id: "sharpe-ratio",
  title: "The Sharpe ratio",
  track: "quant",
  level: "B2",
  source: {
    url: "https://en.wikipedia.org/wiki/Sharpe_ratio",
    title: "Sharpe ratio — Wikipedia",
    author: "Wikipedia contributors",
    license: "CC BY-SA 4.0",
    usage: "A",
    retrievedAt: "2026-11-29",
    note: "Phần mở đầu, revision 1368876746. Câu hỏi, chú giải và ghi chú tiếng Việt là nội dung chuyển thể, phát hành theo CC BY-SA 4.0.",
  },
  text: `In finance, the Sharpe ratio (also known as the Sharpe index, the Sharpe measure, and the reward-to-variability ratio) measures the performance of an investment such as a security or portfolio compared to a risk-free asset, after adjusting for its risk. It is defined as the difference between the returns of the investment and the risk-free return, divided by the standard deviation of the investment returns. It represents the additional amount of return that an investor receives per unit of increase in risk.

It was named after William F. Sharpe, who developed it in 1966.`,
  glossary: [
    {
      id: "risk-free-asset",
      term: "risk-free asset",
      pos: "noun",
      definitionEn: "An asset whose return is treated as certain, such as a short-term government bill.",
      meaningVi: "tài sản phi rủi ro",
      exampleSentence:
        "In finance, the Sharpe ratio (also known as the Sharpe index, the Sharpe measure, and the reward-to-variability ratio) measures the performance of an investment such as a security or portfolio compared to a risk-free asset, after adjusting for its risk.",
      kind: "technical",
    },
    {
      id: "portfolio",
      term: "portfolio",
      pos: "noun",
      definitionEn: "A collection of investments held by a person or a fund.",
      meaningVi: "danh mục đầu tư",
      exampleSentence:
        "In finance, the Sharpe ratio (also known as the Sharpe index, the Sharpe measure, and the reward-to-variability ratio) measures the performance of an investment such as a security or portfolio compared to a risk-free asset, after adjusting for its risk.",
      kind: "technical",
    },
    {
      id: "standard-deviation",
      term: "standard deviation",
      pos: "noun",
      definitionEn: "A measure of how widely values spread around their mean; used here as a measure of risk.",
      meaningVi: "độ lệch chuẩn",
      exampleSentence:
        "It is defined as the difference between the returns of the investment and the risk-free return, divided by the standard deviation of the investment returns.",
      kind: "technical",
    },
    {
      id: "adjust-for",
      term: "adjust for",
      pos: "phrase",
      definitionEn: "To take a factor into account so that a comparison is fair.",
      meaningVi: "điều chỉnh theo, tính đến",
      exampleSentence:
        "In finance, the Sharpe ratio (also known as the Sharpe index, the Sharpe measure, and the reward-to-variability ratio) measures the performance of an investment such as a security or portfolio compared to a risk-free asset, after adjusting for its risk.",
      kind: "academic",
    },
    {
      id: "per-unit-of",
      term: "per unit of",
      pos: "phrase",
      definitionEn: "For each single amount of something; expresses a ratio.",
      meaningVi: "trên mỗi đơn vị",
      exampleSentence:
        "It represents the additional amount of return that an investor receives per unit of increase in risk.",
      kind: "academic",
    },
  ],
  questions: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What does the Sharpe ratio compare an investment against?",
      choices: ["Another portfolio", "A risk-free asset", "The market index", "Its own past returns"],
      answer: 1,
      explanationVi: "Bài viết nói Sharpe ratio đo hiệu quả của khoản đầu tư so với một tài sản phi rủi ro (risk-free asset).",
      evidence: "compared to a risk-free asset, after adjusting for its risk",
    },
    {
      id: "q2",
      type: "cloze",
      prompt: "The Sharpe ratio is the excess return divided by the ____ of the investment returns.",
      answer: "standard deviation",
      explanationVi: "Mẫu số là độ lệch chuẩn của lợi suất — đại diện cho rủi ro.",
      evidence: "divided by the standard deviation of the investment returns",
    },
    {
      id: "q3",
      type: "true-false-not-given",
      prompt: "William F. Sharpe developed the ratio in the 1990s.",
      answer: "false",
      explanationVi: "Bài viết ghi năm 1966, không phải thập niên 1990.",
      evidence: "It was named after William F. Sharpe, who developed it in 1966.",
    },
    {
      id: "q4",
      type: "true-false-not-given",
      prompt: "The Sharpe ratio is the best measure for comparing hedge funds.",
      answer: "not-given",
      explanationVi: "Đoạn văn không so sánh Sharpe ratio với thước đo khác hay nói gì về quỹ phòng hộ.",
      evidence: "measures the performance of an investment such as a security or portfolio",
    },
  ],
  conceptNote: {
    vi: `**Sharpe ratio** trả lời câu hỏi: *mỗi đơn vị rủi ro mình gánh thì được trả thêm bao nhiêu lợi suất?*

$$\\text{Sharpe} = \\frac{R_p - R_f}{\\sigma_p}$$

- $R_p$: lợi suất của khoản đầu tư hoặc danh mục.
- $R_f$: lợi suất phi rủi ro (ví dụ tín phiếu kho bạc).
- $\\sigma_p$: độ lệch chuẩn của lợi suất — dùng làm thước đo rủi ro.

Ví dụ: chiến lược A lãi 12%/năm, độ lệch chuẩn 10%; chiến lược B lãi 20%/năm, độ lệch chuẩn 25%; lãi suất phi rủi ro 4%. Sharpe A = (12−4)/10 = 0,8; Sharpe B = (20−4)/25 = 0,64. B lãi nhiều hơn nhưng A hiệu quả hơn trên mỗi đơn vị rủi ro.

Trong backtest (ví dụ dự án VN30F), Sharpe thường được tính trên lợi suất ngày rồi nhân $\\sqrt{252}$ để quy ra năm. Lưu ý: Sharpe coi biến động tăng và giảm như nhau và giả định lợi suất xấp xỉ phân phối chuẩn.`,
    keyIdeas: [
      "Sharpe = lợi suất vượt phi rủi ro / độ lệch chuẩn",
      "So sánh chiến lược theo hiệu quả trên mỗi đơn vị rủi ro, không chỉ lợi nhuận",
      "Do William F. Sharpe đề xuất năm 1966",
    ],
  },
};
