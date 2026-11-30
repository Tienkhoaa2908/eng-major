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

export const lesson54: Lesson = {
  id: "pairs-trading-cointegration",
  number: 54,
  moduleId: "m10",
  title: { en: "Statistical arbitrage: pairs trading and cointegration", vi: "Arbitrage thống kê: pairs trading, đồng liên kết" },
  readingSkill: "Điều kiện",
  objectivesVi: [
    "Định nghĩa đồng liên kết và phân biệt với tương quan.",
    "Thực hiện kiểm định Engle–Granger hai bước và đọc kết quả coint của statsmodels.",
    "Xây quy tắc vào/ra lệnh pairs trading bằng z-score và tính chu kỳ bán rã của spread.",
    "Đọc câu điều kiện lồng nhau: if …, but …, then …; even if; under the maintained assumption.",
  ],
  prerequisites: ["stationarity-autocorrelation", "momentum-mean-reversion", "linear-regression"],
  readingSkillDetail: {
    explanationVi: `Bài 49 đọc điều kiện trong hợp đồng. Ở đây điều kiện **lồng nhau** trong định nghĩa thống kê.

| Tín hiệu | Ví dụ rút gọn | Cách đọc |
|---|---|---|
| **if A … but B …, then C** | if series are integrated of order d but a combination is of a lower order, then they are cointegrated | cần **cả hai** điều kiện A và B |
| **even if** | a long-run relationship … even if the individual series are non-stationary | điều kiện **không** cản trở kết luận |
| **If the p-value is small, below …, then we can reject …** | | quy tắc quyết định |
| **under the maintained assumption that …** | the two series will be cointegrated under the maintained assumption that they are integrated | kết luận chỉ đúng khi giả định giữ nguyên |

Mẹo: viết điều kiện thành ký hiệu: "X, Y ~ I(1) **và** aX + bY ~ I(0) ⇒ đồng liên kết". Câu đề chỉ nêu một nửa điều kiện là bẫy.`,
    examples: [
      "More formally, if several time series are individually integrated of order d (meaning they require d differences to become stationary) but a linear combination of them is integrated of a lower order, then those time series are said to be cointegrated.",
      "In econometrics, cointegration is a statistical property that describes a long-run equilibrium relationship among two or more time series variables, even if the individual series are non-stationary (i.e., they contain stochastic trends).",
      "If the pvalue is small, below a critical size, then we can reject the hypothesis that there is no cointegrating relationship.",
      "However, the two series will be cointegrated under the maintained assumption that they are integrated.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: in a pairs trade, what do you do when one stock rises and the other falls?",
      choices: [
        "Short the outperforming stock and buy the underperforming one",
        "Buy the outperforming stock and short the underperforming one",
        "Sell both stocks and wait for the market to fall",
        "Buy both stocks and hold them for several years",
      ],
      answer: 0,
      explanationVi: "Bán con tăng, mua con giảm, đặt cược spread hội tụ. B là logic momentum — đảo.",
      evidence: "the pairs trade would be to short the outperforming stock and to long the underperforming one, betting that the \"spread\" between the two would eventually converge",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: two non-stationary price series can have a stationary linear combination.",
      answer: "true",
      explanationVi: "Đó chính là đồng liên kết.",
      evidence: "In such cases, the variables may drift in the short run, but their linear combination is stationary",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Pairs trade",
      level: "B2",
      source: wiki("Pairs trade", "Pairs_trade", 1376298840, "; bỏ câu tham chiếu chéo cuối"),
      text: `A pairs trade or pair trading is a market neutral trading strategy enabling traders to profit from virtually any market conditions: uptrend, downtrend, or sideways movement. This strategy is categorized as a statistical arbitrage and convergence trading strategy. Pair trading was pioneered by Gerry Bamberger and later led by Nunzio Tartaglia's quantitative group at Morgan Stanley in the 1980s.

The strategy monitors performance of two historically correlated securities. When the correlation between the two securities temporarily weakens, i.e. one stock moves up while the other moves down, the pairs trade would be to short the outperforming stock and to long the underperforming one, betting that the "spread" between the two would eventually converge. The divergence within a pair can be caused by temporary supply/demand changes, large buy/sell orders for one security, reaction for important news about one of the companies, and so on.

Pairs trading strategy demands good position sizing, market timing, and decision making skill. Although the strategy does not have much downside risk, there is a scarcity of opportunities, and, for profiting, the trader must be one of the first to capitalize on the opportunity.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Why can pairs trading profit in almost any market condition?",
          choices: [
            "It is a market neutral strategy",
            "It only trades in an uptrend",
            "It avoids all statistical models",
            "It holds a single stock long",
          ],
          answer: 0,
          explanationVi: "Trung tính thị trường: long một mã, short một mã.",
          evidence: "A pairs trade or pair trading is a market neutral trading strategy enabling traders to profit from virtually any market conditions",
        },
      ],
    },
    {
      id: "r2",
      title: "Cointegration",
      level: "C1",
      source: wiki("Cointegration", "Cointegration", 1388221569),
      text: `In econometrics, cointegration is a statistical property that describes a long-run equilibrium relationship among two or more time series variables, even if the individual series are non-stationary (i.e., they contain stochastic trends). In such cases, the variables may drift in the short run, but their linear combination is stationary, implying that they move together over time and remain bound by a stable equilibrium.

More formally, if several time series are individually integrated of order d (meaning they require d differences to become stationary) but a linear combination of them is integrated of a lower order, then those time series are said to be cointegrated. That is, if (X,Y,Z) are each integrated of order d, and there exist coefficients a,b,c such that aX + bY + cZ is integrated of order less than d, then X, Y, and Z are cointegrated.

Cointegration is a crucial concept in time series analysis, particularly when dealing with variables that exhibit trends, such as macroeconomic data. In an influential paper, Charles Nelson and Charles Plosser (1982) provided statistical evidence that many US macroeconomic time series (like GNP, wages, employment, etc.) have stochastic trends.`,
      guided: [
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "When are several series integrated of order d said to be cointegrated?",
          choices: [
            "When a linear combination of them is integrated of a lower order",
            "When each series becomes stationary after exactly one difference",
            "When their pairwise correlation is close to one in every period",
            "When none of them contains a stochastic trend at all",
          ],
          answer: 0,
          explanationVi: "Điều kiện: tổ hợp tuyến tính có bậc tích hợp thấp hơn. C là tương quan — khác đồng liên kết.",
          evidence: "if several time series are individually integrated of order d (meaning they require d differences to become stationary) but a linear combination of them is integrated of a lower order, then those time series are said to be cointegrated",
        },
      ],
    },
    {
      id: "r3",
      title: "Statistical arbitrage",
      level: "C1",
      source: wiki("Statistical arbitrage", "Statistical_arbitrage", 1378535949),
      text: `In finance, statistical arbitrage (Stat Arb or StatArb) is a class of short-term financial trading strategies that employ mean reversion models involving broadly diversified portfolios of securities (hundreds to thousands) held for short periods of time (generally seconds to days). These strategies are supported by substantial mathematical, computational, and trading platforms.`,
      guided: [
        {
          id: "g3",
          type: "true-false-not-given",
          prompt: "Statistical arbitrage portfolios are typically held for several years.",
          answer: "false",
          explanationVi: "Thường giữ từ vài giây đến vài ngày.",
          evidence: "held for short periods of time (generally seconds to days)",
        },
      ],
    },
    {
      id: "r4",
      title: "The coint test in statsmodels",
      level: "C1",
      source: {
        url: "https://www.statsmodels.org/stable/generated/statsmodels.tsa.stattools.coint.html",
        title: "statsmodels.tsa.stattools.coint — statsmodels documentation",
        author: "statsmodels developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích docstring hàm coint trong statsmodels/tsa/stattools/_stattools.py (BSD-3-Clause): ba câu đầu và mục Notes (bỏ đoạn TODO).",
      },
      text: `Test for no-cointegration of a univariate equation. The null hypothesis is no cointegration. Variables in y0 and y1 are assumed to be integrated of order 1, I(1). This uses the augmented Engle-Granger two-step cointegration test. Constant or trend is included in 1st stage regression, i.e., in cointegrating equation.

The Null hypothesis is that there is no cointegration, the alternative hypothesis is that there is cointegrating relationship. If the pvalue is small, below a critical size, then we can reject the hypothesis that there is no cointegrating relationship.

P-values and critical values are obtained through regression surface approximation from MacKinnon 1994 and 2010.

If the two series are almost perfectly collinear, then computing the test is numerically unstable. However, the two series will be cointegrated under the maintained assumption that they are integrated. In this case the t-statistic will be set to -inf and the pvalue to zero.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What is the null hypothesis of the coint test?",
          choices: [
            "There is no cointegration",
            "There is a cointegrating relationship",
            "Both series are stationary",
            "Both series are perfectly collinear",
          ],
          answer: 0,
          explanationVi: "H0 = KHÔNG đồng liên kết; p nhỏ → bác bỏ → có đồng liên kết. Ngược với trực giác như ADF.",
          evidence: "The null hypothesis is no cointegration.",
        },
      ],
    },
    {
      id: "r5",
      title: "PEP–KO pairs trade: from cointegration to failure (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2609.35359",
        title: "From Cointegration to Out-of-Sample Failure: A Pairs-Trading Case Study on PEP-KO — arXiv:2609.35359",
        author: "Davide Graziano",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn văn abstract.",
      },
      text: `This paper examines whether a cointegration-based pairs trading strategy between PepsiCo and The Coca-Cola Company is statistically robust and economically exploitable. We first test for cointegration and estimate the spread's mean-reversion dynamics over 2013-2018, then hold these statistical parameters fixed and optimise a threshold-based trading strategy in-sample over 2018-2023. Robustness is assessed through transaction-cost and parameter sensitivity tests, walk-forward validation, and Adjusted and Deflated Sharpe Ratios. The strategy is then evaluated out-of-sample from 2023 to the present, including an analysis of time-varying hedge ratios using rolling OLS and a Kalman filter. The results show that weakening mean-reversion dynamics in the spread undermine the effectiveness of the strategy out-of-sample.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "What undermined the PEP–KO strategy out of sample?",
          choices: [
            "Weakening mean-reversion dynamics in the spread",
            "Higher transaction costs on Coca-Cola shares",
            "A change in the Kalman filter software",
            "Too few trades during the in-sample period",
          ],
          answer: 0,
          explanationVi: "Spread mất dần tính quay về trung bình.",
          evidence: "The results show that weakening mean-reversion dynamics in the spread undermine the effectiveness of the strategy out-of-sample.",
        },
      ],
    },
    {
      id: "r6",
      title: "Ornstein–Uhlenbeck pairs trading (abstract)",
      level: "B2",
      source: {
        url: "https://arxiv.org/abs/2412.12458",
        title: "An Application of the Ornstein-Uhlenbeck Process to Pairs Trading — arXiv:2412.12458",
        author: "Jirat Suchato, Sean Wiryadi, Danran Chen, Ava Zhao, Michael Yue",
        license: "CC0 1.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn văn abstract.",
      },
      text: `We conduct a preliminary analysis of a pairs trading strategy using the Ornstein-Uhlenbeck (OU) process to model stock price spreads. We compare this approach to a naive pairs trading strategy that uses a rolling window to calculate mean and standard deviation parameters. Our findings suggest that the OU model captures signals and trends effectively but underperforms the naive model on a risk-return basis, likely due to non-stationary pairs and parameter tuning limitations.`,
      guided: [
        {
          id: "g6",
          type: "true-false-not-given",
          prompt: "The OU model outperformed the naive rolling-window model on a risk-return basis.",
          answer: "false",
          explanationVi: "OU bắt tín hiệu tốt nhưng THUA mô hình đơn giản về rủi ro–lợi nhuận.",
          evidence: "Our findings suggest that the OU model captures signals and trends effectively but underperforms the naive model on a risk-return basis",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Tương quan ≠ đồng liên kết

- **Tương quan** đo lợi suất cùng chiều trong ngắn hạn; hai giá vẫn có thể **trôi xa nhau mãi mãi**.
- **Đồng liên kết**: hai giá $X_t, Y_t$ đều $I(1)$ (có unit root, bài 46) nhưng spread $s_t = Y_t - \\beta X_t$ là $I(0)$ — **dừng**, quay về trung bình.

## Kiểm định Engle–Granger hai bước

1. Hồi quy OLS $Y_t = \\alpha + \\beta X_t + u_t$ → ước lượng tỷ lệ phòng hộ $\\hat\\beta$.
2. Chạy ADF trên phần dư $\\hat u_t$. Ngưỡng **khác** ADF thường (ví dụ ≈ −3.34 ở 5% cho 2 biến có hằng số), vì $\\hat\\beta$ được ước lượng.

**Ví dụ có lời giải 1.** Hai cổ phiếu ngân hàng: $\\hat\\beta = 1.5$, thống kê ADF trên phần dư $= -3.8 < -3.34$ → bác bỏ "không đồng liên kết" → cặp có thể giao dịch.

## Quy tắc giao dịch

$$z_t = \\frac{s_t - \\bar s}{\\sigma_s}$$

| Điều kiện | Hành động |
|---|---|
| $z > 2$ | bán khống 1 $Y$, mua $1.5$ $X$ |
| $z < -2$ | mua 1 $Y$, bán khống $1.5$ $X$ |
| $\\lvert z \\rvert< 0.5$ | đóng vị thế |
| $\\lvert z \\rvert> 4$ | cắt lỗ — quan hệ có thể đã gãy |

**Ví dụ có lời giải 2 (chu kỳ bán rã).** Ước lượng $\\Delta s_t = -0.05\\,s_{t-1} + \\varepsilon_t$ (dạng rời rạc của quá trình OU). Chu kỳ bán rã $= \\ln 2 / 0.05 \\approx 13.9$ ngày: sau khoảng 2 tuần, độ lệch giảm một nửa. Chu kỳ bán rã quá dài → vốn bị chôn; quá ngắn so với chi phí → lãi không đủ trả phí.

\`\`\`python
import numpy as np
from statsmodels.tsa.stattools import coint
import statsmodels.api as sm
rng = np.random.default_rng(7)
x = 100 + np.cumsum(rng.normal(0, 1, 750))
s = np.zeros(750)
for t in range(1, 750):
    s[t] = 0.95 * s[t - 1] + rng.normal(0, 1)
y = 10 + 1.5 * x + s
print(coint(y, x))                                   # (t-stat, p-value, critical values)
beta = sm.OLS(y, sm.add_constant(x)).fit().params[1]
spread = y - beta * x
z = (spread - spread.mean()) / spread.std()
dz = np.diff(spread); lag = spread[:-1] - spread.mean()
k = -sm.OLS(dz, lag).fit().params[0]
print(round(beta, 3), "half-life:", round(np.log(2) / k, 1))
\`\`\`

## Liên hệ dự án VN30F

Cặp tự nhiên: **VN30F tháng gần – tháng xa** (calendar spread), hoặc VN30F với rổ cổ phiếu VN30 (cơ sở, basis). Kiểm định đồng liên kết trên giai đoạn ước lượng, cố định tham số, rồi kiểm tra ngoài mẫu như paper PEP–KO — vì quan hệ có thể **yếu dần** theo thời gian.`,
    en: `## Correlation ≠ cointegration

- **Correlation** measures whether returns move together in the short run; two prices can still **drift apart forever**.
- **Cointegration**: two prices $X_t, Y_t$ are both $I(1)$ (they have a unit root, lesson 46) but the spread $s_t = Y_t - \\beta X_t$ is $I(0)$ — **stationary**, mean reverting.

## The Engle–Granger two-step test

1. Run OLS $Y_t = \\alpha + \\beta X_t + u_t$ → estimate the hedge ratio $\\hat\\beta$.
2. Run ADF on the residuals $\\hat u_t$. The critical values are **different** from the usual ADF (e.g. ≈ −3.34 at 5% for two variables with a constant), because $\\hat\\beta$ is estimated.

**Worked example 1.** Two bank stocks: $\\hat\\beta = 1.5$, ADF statistic on the residuals $= -3.8 < -3.34$ → reject "no cointegration" → the pair can be traded.

## Trading rules

$$z_t = \\frac{s_t - \\bar s}{\\sigma_s}$$

| Condition | Action |
|---|---|
| $z > 2$ | short 1 $Y$, buy $1.5$ $X$ |
| $z < -2$ | buy 1 $Y$, short $1.5$ $X$ |
| $\\lvert z \\rvert< 0.5$ | close the position |
| $\\lvert z \\rvert> 4$ | stop loss — the relationship may have broken |

**Worked example 2 (half-life).** Estimate $\\Delta s_t = -0.05\\,s_{t-1} + \\varepsilon_t$ (the discrete form of an OU process). Half-life $= \\ln 2 / 0.05 \\approx 13.9$ days: after about two weeks the deviation has halved. A half-life that is too long ties up capital; one that is too short relative to costs cannot pay the fees.

\`\`\`python
import numpy as np
from statsmodels.tsa.stattools import coint
import statsmodels.api as sm
rng = np.random.default_rng(7)
x = 100 + np.cumsum(rng.normal(0, 1, 750))
s = np.zeros(750)
for t in range(1, 750):
    s[t] = 0.95 * s[t - 1] + rng.normal(0, 1)
y = 10 + 1.5 * x + s
print(coint(y, x))                                   # (t-stat, p-value, critical values)
beta = sm.OLS(y, sm.add_constant(x)).fit().params[1]
spread = y - beta * x
z = (spread - spread.mean()) / spread.std()
dz = np.diff(spread); lag = spread[:-1] - spread.mean()
k = -sm.OLS(dz, lag).fit().params[0]
print(round(beta, 3), "half-life:", round(np.log(2) / k, 1))
\`\`\`

## Link to the VN30F project

Natural pairs: the **near-month and far-month VN30F** contracts (a calendar spread), or VN30F against the basket of VN30 stocks (the basis). Test for cointegration on the estimation period, fix the parameters, then test out of sample as in the PEP–KO paper — because the relationship can **weaken** over time.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Who pioneered pair trading?",
      choices: ["Gerry Bamberger", "Nunzio Tartaglia", "Charles Nelson", "Charles Plosser"],
      answer: 0,
      explanationVi: "Bamberger khởi xướng; nhóm của Tartaglia ở Morgan Stanley phát triển tiếp.",
      evidence: "Pair trading was pioneered by Gerry Bamberger and later led by Nunzio Tartaglia's quantitative group at Morgan Stanley in the 1980s.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Pairs trading offers plenty of opportunities, so speed does not matter.",
      answer: "false",
      explanationVi: "Cơ hội khan hiếm, phải là người đầu tiên tận dụng.",
      evidence: "there is a scarcity of opportunities, and, for profiting, the trader must be one of the first to capitalize on the opportunity",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "The coint function uses the augmented Engle-Granger ____-step cointegration test.",
      answer: "two",
      accept: ["2"],
      explanationVi: "Hai bước: hồi quy rồi ADF trên phần dư.",
      evidence: "This uses the augmented Engle-Granger two-step cointegration test.",
    },
    {
      id: "q4",
      type: "multiple-choice",
      prompt: "In the PEP–KO study, what was done with the statistical parameters estimated over 2013–2018?",
      choices: [
        "They were held fixed while the trading rule was optimised",
        "They were re-estimated every day of the test period",
        "They were replaced by a neural network in 2018",
        "They were ignored when the strategy was evaluated",
      ],
      answer: 0,
      explanationVi: "Cố định tham số thống kê, tối ưu ngưỡng giao dịch 2018–2023 — tách bạch các giai đoạn để tránh rò rỉ.",
      evidence: "then hold these statistical parameters fixed and optimise a threshold-based trading strategy in-sample over 2018-2023",
    },
    {
      id: "q5",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "cointegration", definition: "a stationary combination of non-stationary series" },
        { term: "hedge ratio", definition: "how many units of one asset offset one unit of the other" },
        { term: "market neutral", definition: "designed to have little exposure to the overall market" },
      ],
      explanationVi: "Ba khái niệm cốt lõi của pairs trading.",
      evidence: "including an analysis of time-varying hedge ratios using rolling OLS and a Kalman filter",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What happens when the two series in the coint test are almost perfectly collinear?",
      choices: [
        "The test is numerically unstable and the p-value is set to zero",
        "The test always rejects that both series are integrated of order one",
        "The test switches automatically to a regression with a quadratic trend",
        "The test returns a p-value equal to one and a t-statistic of zero",
      ],
      answer: 0,
      explanationVi: "Gần cộng tuyến hoàn hảo → tính toán không ổn định; t = −inf, p = 0.",
      evidence: "If the two series are almost perfectly collinear, then computing the test is numerically unstable.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The OU study suggests non-stationary pairs may explain its weaker risk-return results.",
      answer: "true",
      explanationVi: "'likely due to non-stationary pairs and parameter tuning limitations'.",
      evidence: "likely due to non-stationary pairs and parameter tuning limitations",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain why two highly correlated stocks are not automatically a good pair, and what test you would use.",
      answer:
        "High correlation only means that returns move together in the short run, while the prices can still drift apart permanently, so the spread may never come back. A good pair needs cointegration, which can be checked with the Engle–Granger test: regress one price on the other and test the residual spread for a unit root.",
      explanationVi: "Đủ ý: tương quan ≠ đồng liên kết; Engle–Granger.",
      evidence: "In such cases, the variables may drift in the short run, but their linear combination is stationary, implying that they move together over time and remain bound by a stable equilibrium.",
    },
  ],
  glossary: [
    {
      id: "pairs-trade",
      term: "pairs trade",
      pos: "noun",
      definitionEn: "Buying one asset and shorting a related one, betting their spread will converge.",
      meaningVi: "giao dịch cặp",
      exampleSentence:
        "A pairs trade or pair trading is a market neutral trading strategy enabling traders to profit from virtually any market conditions: uptrend, downtrend, or sideways movement.",
      kind: "technical",
    },
    {
      id: "market-neutral",
      term: "market neutral",
      pos: "adjective",
      definitionEn: "Built so that overall market moves have little effect on profit.",
      meaningVi: "trung tính thị trường",
      exampleSentence:
        "A pairs trade or pair trading is a market neutral trading strategy enabling traders to profit from virtually any market conditions: uptrend, downtrend, or sideways movement.",
      kind: "technical",
    },
    {
      id: "convergence",
      term: "convergence",
      pos: "noun",
      definitionEn: "Moving closer together over time.",
      meaningVi: "hội tụ",
      exampleSentence: "This strategy is categorized as a statistical arbitrage and convergence trading strategy.",
      kind: "academic",
    },
    {
      id: "divergence",
      term: "divergence",
      pos: "noun",
      definitionEn: "Moving further apart.",
      meaningVi: "phân kỳ",
      exampleSentence:
        "The divergence within a pair can be caused by temporary supply/demand changes, large buy/sell orders for one security, reaction for important news about one of the companies, and so on.",
      kind: "academic",
    },
    {
      id: "cointegration",
      term: "cointegration",
      pos: "noun",
      definitionEn: "A long-run equilibrium link between non-stationary series whose combination is stationary.",
      meaningVi: "đồng liên kết",
      exampleSentence:
        "Cointegration is a crucial concept in time series analysis, particularly when dealing with variables that exhibit trends, such as macroeconomic data.",
      kind: "technical",
    },
    {
      id: "long-run-equilibrium",
      term: "long-run equilibrium",
      pos: "noun",
      definitionEn: "A stable relationship that variables return to over time.",
      meaningVi: "cân bằng dài hạn",
      exampleSentence:
        "In econometrics, cointegration is a statistical property that describes a long-run equilibrium relationship among two or more time series variables, even if the individual series are non-stationary (i.e., they contain stochastic trends).",
      kind: "technical",
    },
    {
      id: "stochastic-trend",
      term: "stochastic trend",
      pos: "noun",
      definitionEn: "A trend made of accumulated random shocks, as in a random walk.",
      meaningVi: "xu hướng ngẫu nhiên",
      exampleSentence:
        "In an influential paper, Charles Nelson and Charles Plosser (1982) provided statistical evidence that many US macroeconomic time series (like GNP, wages, employment, etc.) have stochastic trends.",
      kind: "technical",
    },
    {
      id: "statistical-arbitrage",
      term: "statistical arbitrage",
      pos: "noun",
      definitionEn: "Short-term strategies that use mean reversion models across many securities.",
      meaningVi: "arbitrage thống kê",
      exampleSentence:
        "In finance, statistical arbitrage (Stat Arb or StatArb) is a class of short-term financial trading strategies that employ mean reversion models involving broadly diversified portfolios of securities (hundreds to thousands) held for short periods of time (generally seconds to days).",
      kind: "technical",
    },
    {
      id: "hedge-ratio",
      term: "hedge ratio",
      pos: "noun",
      definitionEn: "The number of units of one asset used to offset one unit of another.",
      meaningVi: "tỷ lệ phòng hộ",
      exampleSentence:
        "The strategy is then evaluated out-of-sample from 2023 to the present, including an analysis of time-varying hedge ratios using rolling OLS and a Kalman filter.",
      kind: "technical",
    },
    {
      id: "collinear",
      term: "collinear",
      pos: "adjective",
      definitionEn: "Moving in an exact or near-exact linear relationship.",
      meaningVi: "cộng tuyến",
      exampleSentence: "If the two series are almost perfectly collinear, then computing the test is numerically unstable.",
      kind: "technical",
    },
  ],
};
