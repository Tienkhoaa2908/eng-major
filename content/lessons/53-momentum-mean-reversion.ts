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

export const lesson53: Lesson = {
  id: "momentum-mean-reversion",
  number: 53,
  moduleId: "m10",
  title: { en: "Momentum and mean reversion", vi: "Momentum và mean reversion" },
  readingSkill: "So sánh – đối lập",
  objectivesVi: [
    "So sánh chiến lược momentum (theo xu hướng) và mean reversion (đảo chiều về trung bình).",
    "Xây danh mục momentum 12 tháng và tín hiệu z-score mean reversion từ số liệu nhỏ.",
    "Giải thích hai cách lý giải momentum: phần bù rủi ro và thiên lệch hành vi.",
    "Đọc so sánh – đối lập: the former … the latter, while, in contrast, opposite characteristics.",
  ],
  prerequisites: ["efficient-markets-anomalies", "stationarity-autocorrelation", "risk-adjusted-performance"],
  readingSkillDetail: {
    explanationVi: `Bài 4 và 16 đã đọc so sánh. Ở đây có thêm **the former / the latter** — đề rất hay hỏi "Which strategy works better with trending assets?".

| Tín hiệu | Ví dụ rút gọn | Cách đọc |
|---|---|---|
| **have opposite characteristics** | Momentum and mean reversion … have opposite characteristics | báo trước một phép đối lập |
| **The former … the latter …** | The former is better with trending assets, and the latter … mean reverting | former = vật thứ nhất được nhắc, latter = vật thứ hai |
| **When …; when …** | When the price is less than the average … When the price is above … | hai nhánh đối xứng |
| **While X, Y** | While stock returns exhibit short-term reversals, LLM forecasts over-extrapolate | X và Y trái ngược nhau |

Mẹo: thay "the former / the latter" bằng tên thật ngay khi đọc. Gạch hai cột "giống / khác" trên giấy nháp.`,
    examples: [
      "Momentum and mean reversion trading strategies have opposite characteristics.",
      "The former is generally better with trending assets, and the latter is generally better with mean reverting assets.",
      "While stock returns exhibit short-term reversals, LLM forecasts over-extrapolate, placing excessive weight on recent performance similar to humans.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does a momentum strategy buy?",
      choices: [
        "Stocks that have had high returns over the past few months",
        "Stocks that have fallen most over the past few days",
        "Stocks whose price is far below their long-run average",
        "Stocks that pay the highest dividends each year",
      ],
      answer: 0,
      explanationVi: "Momentum mua cổ phiếu tăng mạnh 3–12 tháng qua. B, C là mean reversion — đối lập.",
      evidence: "Momentum investing is a system of buying stocks or other securities that have had high returns over the past three-to-twelve months",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: mean reversion assumes prices tend to return to their average over time.",
      answer: "true",
      explanationVi: "Đúng định nghĩa.",
      evidence: "Mean reversion is a financial term for the assumption that an asset's price will tend to converge to the average price over time.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Momentum investing",
      level: "C1",
      source: wiki("Momentum investing", "Momentum_investing", 1384426591),
      text: `Momentum investing is a system of buying stocks or other securities that have had high returns over the past three-to-twelve months, and selling those that have had poor returns over the same period.

While momentum investing is well-established as a phenomenon, no consensus exists about the explanation for this strategy, and economists have trouble reconciling momentum with the efficient market hypothesis and random walk hypothesis. Two main hypotheses have been submitted to explain the momentum effect in terms of an efficient market. In the first, it is assumed that momentum investors bear significant risk for assuming this strategy, and, therefore, the high returns are a compensation for the risk. Momentum strategies often involve disproportionately trading in stocks with high bid–ask spreads; thus, it is important to take transactions costs into account when evaluating momentum profitability. The second theory assumes that momentum investors are exploiting behavioral shortcomings in other investors, such as investor herding, investor over- and underreaction, disposition effects, and confirmation bias.

Seasonal or calendar effects may help to explain some of the reason for success in the momentum investing strategy. If a stock has performed poorly for months leading up to the end of the year, investors may decide to sell their holdings for tax purposes causing for example the January effect. Increased supply of shares in the market drive its price down, causing others to sell. Once the reason for tax selling is eliminated, the stock's price tends to recover.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Why is it important to include transaction costs when evaluating momentum?",
          choices: [
            "Momentum often trades stocks with high bid–ask spreads",
            "Momentum stocks are always held for many years",
            "Momentum returns are taxed more than other returns",
            "Momentum only works in the month of January",
          ],
          answer: 0,
          explanationVi: "Momentum giao dịch nhiều cổ phiếu có spread cao → chi phí lớn.",
          evidence: "Momentum strategies often involve disproportionately trading in stocks with high bid–ask spreads; thus, it is important to take transactions costs into account when evaluating momentum profitability.",
        },
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "What does the second theory say momentum investors exploit?",
          choices: [
            "Behavioral shortcomings of other investors",
            "Compensation for bearing extra risk",
            "Tax rules at the end of the year",
            "Lower trading costs than other investors",
          ],
          answer: 0,
          explanationVi: "Lý thuyết thứ hai: thiên lệch hành vi (bầy đàn, phản ứng thái quá…). B là lý thuyết thứ NHẤT — bẫy đúng nội dung, sai vị trí.",
          evidence: "The second theory assumes that momentum investors are exploiting behavioral shortcomings in other investors",
        },
      ],
    },
    {
      id: "r2",
      title: "Mean reversion (finance)",
      level: "C1",
      source: wiki("Mean reversion (finance)", "Mean_reversion_(finance)", 1354199064, "; trích đoạn 1, 2, 3, 6, 7, 8"),
      text: `Mean reversion is a financial term for the assumption that an asset's price will tend to converge to the average price over time.

Using mean reversion as a timing strategy involves both the identification of the trading range for a security and the computation of the average price using quantitative methods. Mean reversion is a phenomenon that can be exhibited in a host of financial time-series data, from price data, earnings data, and book value.

When the current market price is less than the average past price, the security is considered attractive for purchase, with the expectation that the price will rise. When the current market price is above the average past price, the market price is expected to fall. In other words, deviations from the average price are expected to revert to the average. This expectation serves as the cornerstone of multiple trading strategies.

Many asset classes, even exchange rates, are observed to be mean reverting; however, this process may last for years and thus is not of value to a short-term investor.

Mean reversion should demonstrate a form of symmetry since a stock may be above its historical average approximately as often as below.

A historical mean reversion model does not need to fully incorporate the actual behavior of a security's price. For example, new information may become available that permanently affects the long-term valuation of an underlying stock. In the case of bankruptcy, it may cease to trade completely and never recover to its former historical average.`,
      guided: [
        {
          id: "g3",
          type: "true-false-not-given",
          prompt: "Mean reversion in exchange rates is always fast enough to help short-term investors.",
          answer: "false",
          explanationVi: "Quá trình có thể kéo dài nhiều năm → vô ích cho nhà đầu tư ngắn hạn.",
          evidence: "however, this process may last for years and thus is not of value to a short-term investor",
        },
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What risk of mean reversion does the bankruptcy example show?",
          choices: [
            "A stock may never recover to its historical average",
            "A stock may recover faster than the model predicts",
            "A stock may stay exactly at its average forever",
            "A stock may switch to a momentum pattern each year",
          ],
          answer: 0,
          explanationVi: "Thông tin mới có thể làm giá đổi vĩnh viễn (như unit root, bài 46).",
          evidence: "In the case of bankruptcy, it may cease to trade completely and never recover to its former historical average.",
        },
      ],
    },
    {
      id: "r3",
      title: "Hurst exponent for momentum and mean reversion (abstract)",
      level: "B2",
      source: {
        url: "https://arxiv.org/abs/2205.11122",
        title: "Optimizing Returns Using the Hurst Exponent and Q Learning on Momentum and Mean Reversion Strategies — arXiv:2205.11122",
        author: "Y. Chang, C. Lizardi, R. Shah",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn văn abstract.",
      },
      text: `Momentum and mean reversion trading strategies have opposite characteristics. The former is generally better with trending assets, and the latter is generally better with mean reverting assets. Using the Hurst exponent, which classifies time series as trending or mean reverting, we attempt to trade with each strategy when it is advantageous to generate higher returns on average. We ultimately find that trading with the Hurst exponent can achieve higher returns, but it also comes at a higher risk. Finally, we consider limitations of our study and propose a method using Q-learning to improve our strategy and implementation of individual algorithms.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "In the abstract, which strategy does 'the latter' refer to?",
          choices: ["Mean reversion", "Momentum", "Q-learning", "The Hurst exponent"],
          answer: 0,
          explanationVi: "Câu trước: 'Momentum and mean reversion' → latter = mean reversion.",
          evidence: "The former is generally better with trending assets, and the latter is generally better with mean reverting assets.",
        },
      ],
    },
    {
      id: "r4",
      title: "How LLMs read past stock returns (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2409.11540",
        title: "What Does ChatGPT Make of Historical Stock Returns? Extrapolation and Miscalibration in LLM Stock Return Forecasts — arXiv:2409.11540",
        author: "Shuaiyu Chen, T. Clifton Green, Huseyin Gulen, Dexin Zhou",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn văn abstract.",
      },
      text: `We examine how large language models (LLMs) interpret historical stock returns and compare their forecasts with estimates from a crowd-sourced platform for ranking stocks. While stock returns exhibit short-term reversals, LLM forecasts over-extrapolate, placing excessive weight on recent performance similar to humans. LLM forecasts appear optimistic relative to historical and future realized returns. When prompted for 80% confidence interval predictions, LLM responses are better calibrated than survey evidence but are pessimistic about outliers, leading to skewed forecast distributions. The findings suggest LLMs manifest common behavioral biases when forecasting expected returns but are better at gauging risks than humans.`,
      guided: [
        {
          id: "g6",
          type: "true-false-not-given",
          prompt: "LLM return forecasts match the short-term reversals seen in stock returns.",
          answer: "false",
          explanationVi: "Ngược lại: lợi suất thực đảo chiều ngắn hạn, còn LLM ngoại suy quá mức.",
          evidence: "While stock returns exhibit short-term reversals, LLM forecasts over-extrapolate, placing excessive weight on recent performance similar to humans.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Hai chiến lược đối lập

| | Momentum | Mean reversion |
|---|---|---|
| Niềm tin | xu hướng **tiếp diễn** | lệch khỏi trung bình sẽ **quay lại** |
| Mua | cổ phiếu **tăng** mạnh 3–12 tháng | giá **thấp hơn** trung bình |
| Khung thời gian điển hình | 3–12 tháng (cổ phiếu), xu hướng (futures) | vài ngày–vài tuần (đảo chiều ngắn hạn) |
| Hurst exponent | $H > 0.5$ (có xu hướng) | $H < 0.5$ (quay về trung bình) |
| Rủi ro chính | **sụp đổ momentum** khi thị trường đảo chiều mạnh | giá **không quay lại** (thông tin mới, phá sản) |

## Momentum 12–1

Xếp hạng theo lợi suất 12 tháng **bỏ tháng gần nhất** (tránh hiệu ứng đảo chiều 1 tháng).

**Ví dụ có lời giải 1.** Năm cổ phiếu, lợi suất 12–1 tháng: A +35%, B +12%, C −4%, D +20%, E −18%. Mua top 1/5 (A), bán khống bottom 1/5 (E). Nếu tháng sau A +3%, E −1% → lợi nhuận long–short $= 3\\% - (-1\\%) = 4\\%$ (trước chi phí).

## Mean reversion bằng z-score

$$z_t = \\frac{P_t - \\text{MA}_n}{\\text{SD}_n}$$

**Ví dụ có lời giải 2.** VN30F: MA 20 phiên $= 1\\,300$, độ lệch chuẩn $= 12$ điểm, giá hiện tại $1\\,276$ → $z = -2$ → tín hiệu **mua**; thoát khi $z$ về 0. Với momentum, cùng $z = -2$ lại là tín hiệu **bán** — hai chiến lược cho tín hiệu ngược nhau trên cùng một dữ liệu.

\`\`\`python
import numpy as np, pandas as pd
rng = np.random.default_rng(5)
px = pd.Series(1300 + np.cumsum(rng.normal(0, 8, 500)))
ma, sd = px.rolling(20).mean(), px.rolling(20).std()
z = (px - ma) / sd
mr_pos = np.where(z < -2, 1, np.where(z > 2, -1, 0))        # mean reversion
mom_pos = np.sign(px - px.shift(60))                       # momentum 60 phiên
ret = px.diff().shift(-1)
print("MR :", (mr_pos * ret).sum(), " MOM:", (mom_pos * ret).sum())
\`\`\`

## Liên hệ dự án VN30F

VN30F trong ngày thường có đảo chiều ngắn (mean reversion), còn trên khung tuần–tháng có thể có xu hướng. Hãy kiểm định **riêng từng khung thời gian**, trừ chi phí (bài 51, 56), và cẩn thận: chọn khung thời gian "tốt nhất" sau khi thử nhiều khung là một dạng overfitting (bài 57).`,
    en: `## Two opposite strategies

| | Momentum | Mean reversion |
|---|---|---|
| Belief | trends **continue** | deviations from the average **revert** |
| Buys | stocks that **rose** strongly over 3–12 months | prices **below** their average |
| Typical horizon | 3–12 months (stocks), trends (futures) | days to weeks (short-term reversal) |
| Hurst exponent | $H > 0.5$ (trending) | $H < 0.5$ (mean reverting) |
| Main risk | **momentum crashes** when the market turns sharply | the price **never comes back** (new information, bankruptcy) |

## 12–1 momentum

Rank by the 12-month return **skipping the most recent month** (to avoid the one-month reversal effect).

**Worked example 1.** Five stocks, 12–1 month returns: A +35%, B +12%, C −4%, D +20%, E −18%. Buy the top fifth (A) and short the bottom fifth (E). If next month A is +3% and E is −1% → long–short profit $= 3\\% - (-1\\%) = 4\\%$ (before costs).

## Mean reversion with a z-score

$$z_t = \\frac{P_t - \\text{MA}_n}{\\text{SD}_n}$$

**Worked example 2.** VN30F: 20-session MA $= 1{,}300$, standard deviation $= 12$ points, current price $1{,}276$ → $z = -2$ → a **buy** signal; exit when $z$ returns to 0. For momentum, the same $z = -2$ is a **sell** signal — the two strategies give opposite signals on the same data.

\`\`\`python
import numpy as np, pandas as pd
rng = np.random.default_rng(5)
px = pd.Series(1300 + np.cumsum(rng.normal(0, 8, 500)))
ma, sd = px.rolling(20).mean(), px.rolling(20).std()
z = (px - ma) / sd
mr_pos = np.where(z < -2, 1, np.where(z > 2, -1, 0))        # mean reversion
mom_pos = np.sign(px - px.shift(60))                       # 60-session momentum
ret = px.diff().shift(-1)
print("MR :", (mr_pos * ret).sum(), " MOM:", (mom_pos * ret).sum())
\`\`\`

## Link to the VN30F project

Intraday VN30F often shows short reversals (mean reversion), while weekly to monthly horizons may show trends. Test **each horizon separately**, deduct costs (lessons 51, 56), and beware: picking the "best" horizon after trying many is a form of overfitting (lesson 57).`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "According to the first hypothesis, why do momentum investors earn high returns?",
      choices: [
        "The returns compensate them for bearing significant risk",
        "They exploit herding and confirmation bias in others",
        "They sell their holdings for tax reasons in December",
        "They trade only stocks with very low bid–ask spreads",
      ],
      answer: 0,
      explanationVi: "Giả thuyết 1: phần bù rủi ro. B là giả thuyết 2.",
      evidence: "In the first, it is assumed that momentum investors bear significant risk for assuming this strategy, and, therefore, the high returns are a compensation for the risk.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Economists easily reconcile momentum with the efficient market hypothesis.",
      answer: "false",
      explanationVi: "'have trouble reconciling' — khó dung hoà.",
      evidence: "economists have trouble reconciling momentum with the efficient market hypothesis and random walk hypothesis",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Tax selling at the end of the year can cause the ____ effect.",
      answer: "January",
      explanationVi: "Hiệu ứng tháng Giêng.",
      evidence: "investors may decide to sell their holdings for tax purposes causing for example the January effect",
    },
    {
      id: "q4",
      type: "multiple-choice",
      prompt: "What did trading with the Hurst exponent achieve?",
      choices: [
        "Higher returns, but at a higher risk",
        "Higher returns with lower risk",
        "Lower returns but much lower risk",
        "The same returns at the same risk",
      ],
      answer: 0,
      explanationVi: "Lợi nhuận cao hơn nhưng rủi ro cũng cao hơn — 'but it also comes at a higher risk'.",
      evidence: "We ultimately find that trading with the Hurst exponent can achieve higher returns, but it also comes at a higher risk.",
    },
    {
      id: "q5",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "momentum", definition: "buying recent winners and selling recent losers" },
        { term: "mean reversion", definition: "expecting prices to return to their average" },
        { term: "over-extrapolate", definition: "put too much weight on recent performance" },
      ],
      explanationVi: "Ba khái niệm đối lập của bài.",
      evidence: "LLM forecasts over-extrapolate, placing excessive weight on recent performance similar to humans",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "How are LLM 80% confidence intervals described compared with survey evidence?",
      choices: [
        "Better calibrated, but pessimistic about outliers",
        "Worse calibrated and optimistic about outliers",
        "Exactly the same as human survey answers",
        "Too narrow because they ignore all risk",
      ],
      answer: 0,
      explanationVi: "Hiệu chỉnh tốt hơn khảo sát nhưng bi quan về giá trị ngoại lai.",
      evidence: "LLM responses are better calibrated than survey evidence but are pessimistic about outliers, leading to skewed forecast distributions",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "A stock under mean reversion should be above its historical average about as often as below it.",
      answer: "true",
      explanationVi: "Tính đối xứng của mean reversion.",
      evidence: "Mean reversion should demonstrate a form of symmetry since a stock may be above its historical average approximately as often as below.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, contrast momentum and mean reversion and say when each tends to work.",
      answer:
        "Momentum buys assets that have risen and sells those that have fallen, betting that trends continue, while mean reversion buys assets that are below their average and sells those above it, betting that prices come back. Momentum generally works better with trending assets and mean reversion with mean-reverting assets, so a measure such as the Hurst exponent can help choose between them.",
      explanationVi: "Đủ ý: định nghĩa đối lập + điều kiện hiệu quả.",
      evidence: "The former is generally better with trending assets, and the latter is generally better with mean reverting assets.",
    },
  ],
  glossary: [
    {
      id: "momentum-investing",
      term: "momentum investing",
      pos: "noun",
      definitionEn: "Buying recent winners and selling recent losers.",
      meaningVi: "đầu tư theo đà (momentum)",
      exampleSentence:
        "Momentum investing is a system of buying stocks or other securities that have had high returns over the past three-to-twelve months, and selling those that have had poor returns over the same period.",
      kind: "technical",
    },
    {
      id: "mean-reversion",
      term: "mean reversion",
      pos: "noun",
      definitionEn: "The tendency of a price to move back towards its average.",
      meaningVi: "đảo chiều về trung bình",
      exampleSentence: "Mean reversion is a financial term for the assumption that an asset's price will tend to converge to the average price over time.",
      kind: "technical",
    },
    {
      id: "herding",
      term: "herding",
      pos: "noun",
      definitionEn: "Investors copying what other investors do.",
      meaningVi: "tâm lý bầy đàn",
      exampleSentence:
        "The second theory assumes that momentum investors are exploiting behavioral shortcomings in other investors, such as investor herding, investor over- and underreaction, disposition effects, and confirmation bias.",
      kind: "academic",
    },
    {
      id: "disposition-effect",
      term: "disposition effect",
      pos: "noun",
      definitionEn: "The habit of selling winners too early and holding losers too long.",
      meaningVi: "hiệu ứng tâm lý bán lời giữ lỗ",
      exampleSentence:
        "The second theory assumes that momentum investors are exploiting behavioral shortcomings in other investors, such as investor herding, investor over- and underreaction, disposition effects, and confirmation bias.",
      kind: "technical",
    },
    {
      id: "trading-range",
      term: "trading range",
      pos: "noun",
      definitionEn: "The band between the high and low prices an asset usually trades in.",
      meaningVi: "biên độ giao dịch",
      exampleSentence:
        "Using mean reversion as a timing strategy involves both the identification of the trading range for a security and the computation of the average price using quantitative methods.",
      kind: "technical",
    },
    {
      id: "deviation",
      term: "deviation",
      pos: "noun",
      definitionEn: "The amount by which a value differs from a reference such as the average.",
      meaningVi: "độ lệch",
      exampleSentence: "In other words, deviations from the average price are expected to revert to the average.",
      kind: "academic",
    },
    {
      id: "hurst-exponent",
      term: "Hurst exponent",
      pos: "noun",
      definitionEn: "A number that classifies a series as trending (above 0.5) or mean reverting (below 0.5).",
      meaningVi: "số mũ Hurst",
      exampleSentence:
        "Using the Hurst exponent, which classifies time series as trending or mean reverting, we attempt to trade with each strategy when it is advantageous to generate higher returns on average.",
      kind: "technical",
    },
    {
      id: "short-term-reversal",
      term: "short-term reversal",
      pos: "noun",
      definitionEn: "The tendency of very recent winners to fall back and losers to bounce.",
      meaningVi: "đảo chiều ngắn hạn",
      exampleSentence:
        "While stock returns exhibit short-term reversals, LLM forecasts over-extrapolate, placing excessive weight on recent performance similar to humans.",
      kind: "technical",
    },
    {
      id: "behavioral-bias",
      term: "behavioral bias",
      pos: "noun",
      definitionEn: "A systematic error in judgment, such as overconfidence.",
      meaningVi: "thiên lệch hành vi",
      exampleSentence:
        "The findings suggest LLMs manifest common behavioral biases when forecasting expected returns but are better at gauging risks than humans.",
      kind: "academic",
    },
    {
      id: "former-latter",
      term: "the former",
      pos: "phrase",
      definitionEn: "The first of two things just mentioned (the latter is the second).",
      meaningVi: "cái trước (the latter: cái sau)",
      exampleSentence: "The former is generally better with trending assets, and the latter is generally better with mean reverting assets.",
      kind: "academic",
    },
  ],
};
