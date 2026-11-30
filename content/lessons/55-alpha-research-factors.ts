import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";
const wiki = (title: string, slug: string, rev: number, extra = "") => ({
  url: `https://en.wikipedia.org/wiki/${slug}`,
  title: `${title} — Wikipedia`,
  author: "Wikipedia contributors",
  license: "CC BY-SA 4.0",
  usage: "A" as const,
  retrievedAt: RETRIEVED,
  note: `Phần mở đầu, revision ${rev}${extra}.`,
});

export const lesson55: Lesson = {
  id: "alpha-research-factors",
  number: 55,
  moduleId: "m10",
  title: { en: "Alpha research: factor investing and the information coefficient", vi: "Nghiên cứu alpha: factor investing, information coefficient" },
  readingSkill: "Đọc bảng kết quả",
  objectivesVi: [
    "Giải thích factor investing và các nhân tố phổ biến (size, value, momentum, quality, low volatility).",
    "Tính information coefficient (IC) dạng hạng từ số liệu nhỏ và dùng 'định luật cơ bản' IR ≈ IC × √N.",
    "Đọc bảng kết quả hồi quy nhân tố: hệ số, p-value, alpha, beta, Sharpe và kiểm định chênh lệch Sharpe.",
    "Đọc báo cáo kết quả: 'statistically significant', 'remains significant', 'is not significant', 'exceeds … but the difference is not'.",
  ],
  prerequisites: ["capm-factor-models", "risk-adjusted-performance", "momentum-mean-reversion"],
  readingSkillDetail: {
    explanationVi: `Phần kết quả của paper thường là **bảng số được kể lại bằng lời**. Mỗi con số đi kèm một **phán quyết thống kê**.

| Cụm từ | Ví dụ trong bài | Nghĩa |
|---|---|---|
| **positive and statistically significant … (p = 0.005)** | Jensen alpha of 1.11% per month | p < 0.05 → có ý nghĩa |
| **remains significant** | alpha remains significant (0.98% p.m.; p = 0.009) | kết quả **bền** khi thêm biến |
| **is not significant (p = 0.409)** | momentum is not significant | không phân biệt được với 0 |
| **X exceeds Y, … the difference is not statistically significant** | Sharpe 0.443 vs 0.039, p = 0.154 | lớn hơn **trên giấy**, chưa chắc thật |

Mẹo: lập bảng 3 cột "đại lượng — giá trị — có ý nghĩa?". Câu đề "The portfolio's Sharpe ratio was significantly higher" là FALSE dù 0.443 > 0.039.`,
    examples: [
      "In the four-factor model with momentum, alpha remains significant (0.98% p.m.; p = 0.009), while momentum is not significant (p = 0.409).",
      "Although the descriptive Sharpe ratio of the portfolio (0.443) exceeds that of the Ibovespa (0.039), the difference is not statistically significant under the Jobson-Korkie test (Z = 1.427; p = 0.154).",
      "By contrast, the SMB factor is highly significant (beta_s = 0.38; p = 0.000), and the portfolio displays a defensive profile (market beta approximately 0.58).",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what is an information coefficient of 0 for a stock analyst?",
      choices: [
        "No linear relationship between predictions and actual returns",
        "A perfect linear relationship between predictions and returns",
        "Predictions that are always the opposite of actual returns",
        "Predictions that are correct for exactly half of the stocks",
      ],
      answer: 0,
      explanationVi: "IC = 0: không có quan hệ tuyến tính → không có kỹ năng dự báo.",
      evidence: "with 0 denoting no linear relationship between predictions and actual values (poor forecasting skills)",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: factor investing is only used for stocks.",
      answer: "false",
      explanationVi: "Còn có trái phiếu doanh nghiệp, trái phiếu chính phủ, tiền tệ, hàng hoá.",
      evidence: "Factor investing has been documented not only in equities but also in corporate bonds, government bonds, currencies, and commodities.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Factor investing",
      level: "C1",
      source: wiki("Factor investing", "Factor_investing", 1388283995),
      text: `Factor investing is an investment approach that targets measurable characteristics of securities, known as factors, which help explain differences in risk and return. Commonly studied equity factors include size, value, momentum, quality, and low volatility. Other characteristics sometimes used in factor-based strategies include asset growth, leverage, term, carry, and liquidity.

A factor-based investment strategy typically involves tilting portfolios toward or away from these characteristics in an attempt to capture long-term return premia or reduce downside risk. This can be implemented through quantitative active strategies, multi-factor models, or index-based products such as smart beta exchange-traded funds (ETFs). Factor investing has been documented not only in equities but also in corporate bonds, government bonds, currencies, and commodities.

Critics argue that some factors may reflect statistical data mining, rather than persistent economic effects, that their performance can deteriorate as strategies become crowded, and that trading costs may reduce or eliminate the return premiums.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Which criticism of factor investing is mentioned?",
          choices: [
            "Some factors may reflect statistical data mining",
            "Factors cannot be used in index-based products",
            "Factors explain nothing about differences in risk",
            "Factor strategies have no trading costs at all",
          ],
          answer: 0,
          explanationVi: "Ba phê phán: data mining, đông người làm (crowded), chi phí giao dịch.",
          evidence: "Critics argue that some factors may reflect statistical data mining, rather than persistent economic effects",
        },
      ],
    },
    {
      id: "r2",
      title: "Information coefficient",
      level: "B2",
      source: wiki("Information coefficient", "Information_coefficient", 1124577830),
      text: `The information coefficient (IC) is a measure of the merit of a predicted value. In finance, the information coefficient is used as a performance metric for the predictive skill of a financial analyst. The information coefficient is close to correlation in that it can be seen to measure the linear relationship between two random variables, e.g. predicted stock returns and the actualized returns. The information coefficient ranges from -1 to 1, with 0 denoting no linear relationship between predictions and actual values (poor forecasting skills) and 1 denoting a perfect linear relationship (good forecasting skills). Similarly, -1 reflects a negative linear relationship, i.e. the analyst always fails to make an accurate prediction.`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "The information coefficient ranges from -1 to ____.",
          answer: "1",
          accept: ["one"],
          explanationVi: "Giống hệ số tương quan: từ −1 đến 1.",
          evidence: "The information coefficient ranges from -1 to 1",
        },
      ],
    },
    {
      id: "r3",
      title: "Alphalens",
      level: "B2",
      source: {
        url: "https://github.com/quantopian/alphalens",
        title: "Alphalens README — quantopian/alphalens",
        author: "Quantopian, Inc. and alphalens contributors",
        license: "Apache-2.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích README.rst: câu đầu và mục 'main function'; bỏ liên kết và câu quảng bá nền tảng Quantopian.",
      },
      text: `Alphalens is a Python Library for performance analysis of predictive (alpha) stock factors. Alphalens works great with the Zipline open source backtesting library, and Pyfolio which provides performance and risk analysis of financial portfolios.

The main function of Alphalens is to surface the most relevant statistics and plots about an alpha factor, including:

Returns Analysis
Information Coefficient Analysis
Turnover Analysis
Grouped Analysis`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "Which analysis is NOT listed as a main function of Alphalens?",
          choices: ["Order execution analysis", "Returns analysis", "Turnover analysis", "Grouped analysis"],
          answer: 0,
          explanationVi: "Bốn mục: lợi suất, IC, vòng quay, nhóm. Thực thi lệnh không có.",
          evidence: "The main function of Alphalens is to surface the most relevant statistics and plots about an alpha factor, including:",
        },
      ],
    },
    {
      id: "r4",
      title: "Return decomposition in the Brazilian market (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2611.06919",
        title: "Return Decomposition of Hybrid Strategies in the Brazilian Market: Evidence of Genuine Alpha and Factor Exposure — arXiv:2611.06919",
        author: "Francisco Robson do Nascimento de Freitas, Felipe Macedo Zumba, Lucio Marassi, Jian Vingthor Souza Luna de Azevedo",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn văn abstract.",
      },
      text: `This paper decomposes the return sources of a hybrid portfolio combining a fundamentalist screen - based on P/E, ROE, Net Margin, Current Ratio, and P/BV - with a moving-average crossover system (SMA 9/46), applied to the Brazilian stock exchange (B3) from January 2000 to December 2025 (300 monthly observations). CAPM and Fama-French three- and four-factor models estimated by OLS with heteroskedasticity-robust standard errors identify a positive and statistically significant Jensen alpha of 1.11% per month (p = 0.005) in the three-factor model. In the four-factor model with momentum, alpha remains significant (0.98% p.m.; p = 0.009), while momentum is not significant (p = 0.409). The central - and unexpected - finding is the non-significance of the HML factor (beta_h = 0.1266; p = 0.544): despite explicit value criteria, returns do not load on the value premium, likely because ROE and Net Margin tilt selection toward quality firms. By contrast, the SMB factor is highly significant (beta_s = 0.38; p = 0.000), and the portfolio displays a defensive profile (market beta approximately 0.58). Although the descriptive Sharpe ratio of the portfolio (0.443) exceeds that of the Ibovespa (0.039), the difference is not statistically significant under the Jobson-Korkie test (Z = 1.427; p = 0.154). These findings advance the debate on semi-strong efficiency in the Brazilian market and carry direct implications for active strategy pricing and disclosure.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What was the central and unexpected finding?",
          choices: [
            "The HML value factor was not significant",
            "The SMB size factor was not significant",
            "The alpha disappeared in the four-factor model",
            "The market beta was much greater than one",
          ],
          answer: 0,
          explanationVi: "Bất ngờ: HML không có ý nghĩa dù có tiêu chí giá trị. B, C, D đều ngược với số liệu.",
          evidence: "The central - and unexpected - finding is the non-significance of the HML factor (beta_h = 0.1266; p = 0.544)",
        },
        {
          id: "g5",
          type: "true-false-not-given",
          prompt: "The portfolio's Sharpe ratio was significantly higher than that of the Ibovespa.",
          answer: "false",
          explanationVi: "Cao hơn trên giấy (0.443 vs 0.039) nhưng p = 0.154 → không có ý nghĩa thống kê.",
          evidence: "the difference is not statistically significant under the Jobson-Korkie test (Z = 1.427; p = 0.154)",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Từ tín hiệu đến alpha

1. **Tín hiệu (factor)**: một con số cho mỗi tài sản mỗi kỳ (ví dụ momentum 12–1, P/E, ROE).
2. **IC**: tương quan **hạng** (Spearman) giữa tín hiệu hôm nay và lợi suất kỳ sau, tính cho từng kỳ rồi lấy trung bình.
3. **Phân vị**: chia tài sản thành 5 nhóm theo tín hiệu; lợi suất nhóm 5 − nhóm 1 phải **đơn điệu** và dương.
4. **Hồi quy nhân tố**: kiểm tra lợi nhuận có phải chỉ là phơi nhiễm với nhân tố đã biết (bài 41).

**Ví dụ có lời giải 1 (IC hạng).** Năm cổ phiếu: hạng dự báo $1, 2, 3, 4, 5$; hạng lợi suất thực $2, 1, 4, 3, 5$. Chênh lệch $d = -1, 1, -1, 1, 0$, $\\sum d^2 = 4$:
$$\\rho_s = 1 - \\frac{6\\sum d^2}{n(n^2-1)} = 1 - \\frac{24}{120} = 0.8$$
Trong thực tế, IC trung bình **0.03–0.08** đã là tốt.

**Ví dụ có lời giải 2 ("định luật cơ bản" của quản lý chủ động, Grinold).** $\\text{IR} \\approx \\text{IC} \\times \\sqrt{N}$, với $N$ là số lần đặt cược độc lập mỗi năm. IC = 0.05 và 400 cược độc lập → IR $\\approx 0.05 \\times 20 = 1.0$. IC nhỏ vẫn có giá trị nếu áp dụng **rộng**.

## Đọc bảng kết quả (paper về thị trường Brazil)

| Đại lượng | Giá trị | p | Kết luận |
|---|---|---|---|
| Alpha (3 nhân tố) | 1.11%/tháng | 0.005 | có ý nghĩa |
| Alpha (4 nhân tố) | 0.98%/tháng | 0.009 | vẫn có ý nghĩa |
| Momentum | — | 0.409 | không |
| HML (value) | 0.1266 | 0.544 | **không** — bất ngờ |
| SMB (size) | 0.38 | 0.000 | rất có ý nghĩa |
| Beta thị trường | ≈ 0.58 | — | phòng thủ |
| Sharpe: 0.443 vs 0.039 | Z = 1.427 | 0.154 | chênh lệch **không** có ý nghĩa |

\`\`\`python
import numpy as np, pandas as pd
from scipy.stats import spearmanr
rng = np.random.default_rng(11)
T, N = 60, 30                                    # 60 tháng, 30 mã VN30
signal = rng.normal(size=(T, N))
fwd_ret = 0.05 * signal + rng.normal(size=(T, N))  # tín hiệu yếu: IC ≈ 0.05
ic = [spearmanr(signal[t], fwd_ret[t])[0] for t in range(T)]
print("IC mean:", np.mean(ic).round(3), " t:", (np.mean(ic) / np.std(ic) * np.sqrt(T)).round(2))
q = pd.DataFrame(signal).rank(axis=1, pct=True).apply(lambda r: np.ceil(r * 5))
print(pd.Series(fwd_ret.ravel()).groupby(q.values.ravel()).mean())
\`\`\`

## Liên hệ dự án VN30F

Với VN30F chỉ có **một** tài sản nên không xếp hạng chéo được; dùng **IC theo thời gian** (tương quan giữa tín hiệu hôm nay và lợi suất ngày mai). Theo định luật cơ bản, một tài sản nghĩa là $N$ nhỏ — cần IC cao hơn hẳn để đạt cùng IR, hoặc mở rộng sang rổ VN30.`,
    en: `## From signal to alpha

1. **Signal (factor)**: one number per asset per period (e.g. 12–1 momentum, P/E, ROE).
2. **IC**: the **rank** (Spearman) correlation between today's signal and next period's returns, computed each period and then averaged.
3. **Quantiles**: split assets into 5 groups by the signal; the return of group 5 minus group 1 should be **monotonic** and positive.
4. **Factor regression**: check whether the profit is just exposure to known factors (lesson 41).

**Worked example 1 (rank IC).** Five stocks: forecast ranks $1, 2, 3, 4, 5$; realized return ranks $2, 1, 4, 3, 5$. Differences $d = -1, 1, -1, 1, 0$, $\\sum d^2 = 4$:
$$\\rho_s = 1 - \\frac{6\\sum d^2}{n(n^2-1)} = 1 - \\frac{24}{120} = 0.8$$
In practice, an average IC of **0.03–0.08** is already good.

**Worked example 2 (Grinold's "fundamental law" of active management).** $\\text{IR} \\approx \\text{IC} \\times \\sqrt{N}$, where $N$ is the number of independent bets per year. IC = 0.05 with 400 independent bets → IR $\\approx 0.05 \\times 20 = 1.0$. A small IC is still valuable if it is applied **broadly**.

## Reading a results table (the Brazilian market paper)

| Quantity | Value | p | Verdict |
|---|---|---|---|
| Alpha (3 factors) | 1.11%/month | 0.005 | significant |
| Alpha (4 factors) | 0.98%/month | 0.009 | still significant |
| Momentum | — | 0.409 | no |
| HML (value) | 0.1266 | 0.544 | **no** — unexpected |
| SMB (size) | 0.38 | 0.000 | highly significant |
| Market beta | ≈ 0.58 | — | defensive |
| Sharpe: 0.443 vs 0.039 | Z = 1.427 | 0.154 | difference **not** significant |

\`\`\`python
import numpy as np, pandas as pd
from scipy.stats import spearmanr
rng = np.random.default_rng(11)
T, N = 60, 30                                    # 60 months, 30 VN30 stocks
signal = rng.normal(size=(T, N))
fwd_ret = 0.05 * signal + rng.normal(size=(T, N))  # weak signal: IC ≈ 0.05
ic = [spearmanr(signal[t], fwd_ret[t])[0] for t in range(T)]
print("IC mean:", np.mean(ic).round(3), " t:", (np.mean(ic) / np.std(ic) * np.sqrt(T)).round(2))
q = pd.DataFrame(signal).rank(axis=1, pct=True).apply(lambda r: np.ceil(r * 5))
print(pd.Series(fwd_ret.ravel()).groupby(q.values.ravel()).mean())
\`\`\`

## Link to the VN30F project

VN30F is a **single** asset, so there is no cross-sectional ranking; use a **time-series IC** (the correlation between today's signal and tomorrow's return). By the fundamental law, one asset means a small $N$ — you need a much higher IC for the same IR, or you can extend to the VN30 basket.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Which is NOT listed as a commonly studied equity factor?",
      choices: ["Dividend frequency", "Size", "Momentum", "Low volatility"],
      answer: 0,
      explanationVi: "Năm nhân tố: size, value, momentum, quality, low volatility.",
      evidence: "Commonly studied equity factors include size, value, momentum, quality, and low volatility.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "An information coefficient of -1 means the analyst always fails to make an accurate prediction.",
      answer: "true",
      explanationVi: "IC = −1: quan hệ tuyến tính âm hoàn toàn.",
      evidence: "Similarly, -1 reflects a negative linear relationship, i.e. the analyst always fails to make an accurate prediction.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Factor performance can deteriorate as strategies become ____.",
      answer: "crowded",
      explanationVi: "Quá nhiều người dùng cùng chiến lược → lợi nhuận giảm.",
      evidence: "that their performance can deteriorate as strategies become crowded",
    },
    {
      id: "q4",
      type: "multiple-choice",
      prompt: "Why do the authors think the Brazilian portfolio did not load on the value premium?",
      choices: [
        "ROE and Net Margin tilt selection toward quality firms",
        "The sample period of 300 months was too short",
        "The moving-average system removed all value stocks",
        "The SMB factor absorbed the whole market beta",
      ],
      answer: 0,
      explanationVi: "Tiêu chí ROE, biên lợi nhuận nghiêng về doanh nghiệp chất lượng.",
      evidence: "likely because ROE and Net Margin tilt selection toward quality firms",
    },
    {
      id: "q5",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "information coefficient", definition: "correlation between forecasts and realized returns" },
        { term: "smart beta", definition: "index products that tilt toward chosen factors" },
        { term: "turnover", definition: "how much of the portfolio is traded each period" },
      ],
      explanationVi: "Ba khái niệm dùng khi đánh giá nhân tố.",
      evidence: "This can be implemented through quantitative active strategies, multi-factor models, or index-based products such as smart beta exchange-traded funds (ETFs).",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "In the four-factor model, what happened to alpha?",
      choices: [
        "It remained significant at 0.98% per month",
        "It became insignificant once momentum was added",
        "It turned negative and highly significant",
        "It doubled to more than 2% per month",
      ],
      answer: 0,
      explanationVi: "Alpha vẫn có ý nghĩa (p = 0.009) sau khi thêm momentum.",
      evidence: "In the four-factor model with momentum, alpha remains significant (0.98% p.m.; p = 0.009)",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The Brazilian study used heteroskedasticity-robust standard errors.",
      answer: "true",
      explanationVi: "OLS với sai số chuẩn bền vững với phương sai thay đổi (bài 48).",
      evidence: "estimated by OLS with heteroskedasticity-robust standard errors",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain why a Sharpe ratio of 0.443 versus 0.039 does not prove the strategy is better.",
      answer:
        "The two Sharpe ratios are estimates from a limited sample, so the gap may be due to chance rather than skill. The Jobson-Korkie test gives a p-value of 0.154, which is above 0.05, so the difference is not statistically significant.",
      explanationVi: "Đủ ý: ước lượng có sai số + p = 0.154 > 0.05.",
      evidence: "the difference is not statistically significant under the Jobson-Korkie test (Z = 1.427; p = 0.154)",
    },
  ],
  glossary: [
    {
      id: "factor-investing",
      term: "factor investing",
      pos: "noun",
      definitionEn: "Investing by targeting measurable characteristics that explain risk and return.",
      meaningVi: "đầu tư theo nhân tố",
      exampleSentence:
        "Factor investing is an investment approach that targets measurable characteristics of securities, known as factors, which help explain differences in risk and return.",
      kind: "technical",
    },
    {
      id: "tilt",
      term: "tilting",
      pos: "noun",
      definitionEn: "Shifting portfolio weights toward or away from a characteristic.",
      meaningVi: "nghiêng tỷ trọng",
      exampleSentence:
        "A factor-based investment strategy typically involves tilting portfolios toward or away from these characteristics in an attempt to capture long-term return premia or reduce downside risk.",
      kind: "academic",
    },
    {
      id: "return-premium",
      term: "premia",
      pos: "noun",
      definitionEn: "Plural of premium: extra expected returns for holding a factor.",
      meaningVi: "phần bù lợi suất",
      exampleSentence:
        "A factor-based investment strategy typically involves tilting portfolios toward or away from these characteristics in an attempt to capture long-term return premia or reduce downside risk.",
      kind: "technical",
    },
    {
      id: "smart-beta",
      term: "smart beta",
      pos: "noun",
      definitionEn: "Index funds that weight securities by factors instead of market value.",
      meaningVi: "smart beta",
      exampleSentence:
        "This can be implemented through quantitative active strategies, multi-factor models, or index-based products such as smart beta exchange-traded funds (ETFs).",
      kind: "technical",
    },
    {
      id: "information-coefficient",
      term: "information coefficient",
      pos: "noun",
      definitionEn: "The correlation between predicted and realized returns.",
      meaningVi: "hệ số thông tin (IC)",
      exampleSentence:
        "In finance, the information coefficient is used as a performance metric for the predictive skill of a financial analyst.",
      kind: "technical",
    },
    {
      id: "predictive-skill",
      term: "predictive skill",
      pos: "noun",
      definitionEn: "The ability to forecast better than chance.",
      meaningVi: "năng lực dự báo",
      exampleSentence:
        "In finance, the information coefficient is used as a performance metric for the predictive skill of a financial analyst.",
      kind: "academic",
    },
    {
      id: "alpha-factor",
      term: "alpha factor",
      pos: "noun",
      definitionEn: "A signal intended to predict which assets will outperform.",
      meaningVi: "nhân tố alpha",
      exampleSentence:
        "The main function of Alphalens is to surface the most relevant statistics and plots about an alpha factor, including:",
      kind: "technical",
    },
    {
      id: "jensen-alpha",
      term: "Jensen alpha",
      pos: "noun",
      definitionEn: "The intercept of a factor regression: return not explained by factor exposures.",
      meaningVi: "alpha Jensen",
      exampleSentence:
        "CAPM and Fama-French three- and four-factor models estimated by OLS with heteroskedasticity-robust standard errors identify a positive and statistically significant Jensen alpha of 1.11% per month (p = 0.005) in the three-factor model.",
      kind: "technical",
    },
    {
      id: "load-on",
      term: "load on",
      pos: "verb",
      definitionEn: "To have exposure to a factor, shown by a significant coefficient.",
      meaningVi: "có phơi nhiễm với (nhân tố)",
      exampleSentence:
        "The central - and unexpected - finding is the non-significance of the HML factor (beta_h = 0.1266; p = 0.544): despite explicit value criteria, returns do not load on the value premium, likely because ROE and Net Margin tilt selection toward quality firms.",
      kind: "technical",
    },
    {
      id: "defensive",
      term: "defensive",
      pos: "adjective",
      definitionEn: "Moving less than the market; having a beta below one.",
      meaningVi: "phòng thủ",
      exampleSentence:
        "By contrast, the SMB factor is highly significant (beta_s = 0.38; p = 0.000), and the portfolio displays a defensive profile (market beta approximately 0.58).",
      kind: "academic",
    },
  ],
};
