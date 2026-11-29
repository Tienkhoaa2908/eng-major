import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";

export const lesson38: Lesson = {
  id: "risk-volatility",
  number: 38,
  moduleId: "m7",
  title: { en: "Risk and volatility", vi: "Rủi ro và biến động" },
  readingSkill: "Hedging",
  objectivesVi: [
    "Ước lượng biến động lịch sử từ chuỗi lợi suất và quy đổi về năm; cập nhật biến động bằng EWMA.",
    "Mô tả hiện tượng biến động tụ cụm và đuôi dày; giải thích vì sao biến động không cố định.",
    "Phân tách rủi ro của một cổ phiếu thành phần hệ thống (beta) và phần riêng; giải thích đa dạng hoá loại bỏ phần nào.",
    "Nhận ra ngôn ngữ rào đón (tend to, often, may, suggests, generally) trong văn bản về rủi ro.",
  ],
  prerequisites: ["expectation-variance", "returns-compounding", "linear-regression"],
  readingSkillDetail: {
    explanationVi: `Bài 4 đã học hedging (rào đón) trong thống kê. Văn bản về rủi ro tài chính **gần như luôn** rào đón, vì thị trường không có quy luật chắc chắn.

| Mức độ chắc chắn | Từ / cụm | Ví dụ rút gọn |
|---|---|---|
| Xu hướng | **tend to** | large changes tend to be followed by large changes |
| Thường xuyên | **often** | crashes are often followed by … |
| Khả năng | **may**, **may simply** | the volatility may simply go back down again |
| Phủ định một quy luật | **does not always** | an increase does not always presage a further increase |
| Bằng chứng nghiên cứu | **suggests**, **generally** | research … suggests that minimum variance portfolios … |

Mẹo: trong câu hỏi T/F/NG, câu khẳng định tuyệt đối ("always", "will") trong khi bài chỉ nói "tend to / often" → thường là **False**.`,
    examples: [
      "In finance, volatility clustering refers to the observation, first noted by Mandelbrot (1963), that \"large changes tend to be followed by large changes, of either sign, and small changes tend to be followed by small changes.\"",
      "Periods when prices fall quickly (a crash) are often followed by prices going down even more, or going up by an unusual amount.",
      "And an increase in volatility does not always presage a further increase—the volatility may simply go back down again.",
      "In fact, research by Kritzman et al. (2010) suggests that minimum variance portfolios, formed by optimising without providing expected returns, actually perform much better out of sample.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: how is volatility usually measured?",
      choices: [
        "By the standard deviation of log returns",
        "By the highest price reached in a year",
        "By the number of trades per day",
        "By the average price over a month",
      ],
      answer: 0,
      explanationVi: "Biến động = độ lệch chuẩn của lợi suất log.",
      evidence: "In finance, volatility (usually denoted by \"σ\") is the degree of variation of a trading price series over time, usually measured by the standard deviation of logarithmic returns.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: the volatility of real markets stays constant over time.",
      answer: "false",
      explanationVi: "Thị trường có giai đoạn biến động mạnh và giai đoạn yên ắng.",
      evidence: "It is common knowledge that many types of assets experience periods of high and low volatility.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Volatility (finance)",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Volatility_(finance)",
        title: "Volatility (finance) — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu và đoạn 2–4 mục Volatility over time, revision 1372481846.",
      },
      text: `In finance, volatility (usually denoted by "σ") is the degree of variation of a trading price series over time, usually measured by the standard deviation of logarithmic returns.

Historic volatility measures a time series of past market prices. Implied volatility looks forward in time, being derived from the market price of a market-traded derivative (in particular, an option).

It is common knowledge that many types of assets experience periods of high and low volatility. That is, during some periods, prices go up and down quickly, while during other times they barely move at all. In foreign exchange market, price changes are seasonally heteroskedastic with periods of one day and one week.

Periods when prices fall quickly (a crash) are often followed by prices going down even more, or going up by an unusual amount. Also, a time when prices rise quickly (a possible bubble) may often be followed by prices going up even more, or going down by an unusual amount.

Most typically, extreme movements do not appear 'out of nowhere'; they are presaged by larger movements than usual or by known uncertainty in specific future events. This is termed autoregressive conditional heteroskedasticity. Whether such large movements have the same direction, or the opposite, is more difficult to say. And an increase in volatility does not always presage a further increase—the volatility may simply go back down again.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "How does implied volatility differ from historic volatility?",
          choices: [
            "It looks forward and is derived from option prices",
            "It looks backward and uses past market prices",
            "It is always lower than historic volatility",
            "It is measured only on the foreign exchange market",
          ],
          answer: 0,
          explanationVi: "Lịch sử: nhìn lại giá quá khứ; ngầm định: nhìn tới, suy ra từ giá quyền chọn (bài 50).",
          evidence: "Implied volatility looks forward in time, being derived from the market price of a market-traded derivative (in particular, an option).",
        },
      ],
    },
    {
      id: "r2",
      title: "Volatility clustering",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Volatility_clustering",
        title: "Volatility clustering — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1363625109; lược hai câu cuối đoạn 1 (tham chiếu các nghiên cứu); công thức corr viết bằng ký tự thường.",
      },
      text: `In finance, volatility clustering refers to the observation, first noted by Mandelbrot (1963), that "large changes tend to be followed by large changes, of either sign, and small changes tend to be followed by small changes." A quantitative manifestation of this fact is that, while returns themselves are uncorrelated, absolute returns |rt| or their squares display a positive, significant and slowly decaying autocorrelation function: corr(|rt|, |rt+τ|) > 0 for τ ranging from a few minutes to several weeks.

Observations of this type in financial time series go against simple random walk models and have led to the use of GARCH models and mean-reverting stochastic volatility models in financial forecasting and derivatives pricing. The ARCH (Engle, 1982) and GARCH (Bollerslev, 1986) models aim to more accurately describe the phenomenon of volatility clustering and related effects such as kurtosis. The main idea behind these two models is that volatility is dependent upon past realizations of the asset process and related volatility process. This is a more precise formulation of the intuition that asset volatility tends to revert to some mean rather than remaining constant or moving in monotonic fashion over time.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "According to the text, returns themselves are strongly autocorrelated.",
          answer: "false",
          explanationVi: "Lợi suất gần như không tương quan; chính |lợi suất| hoặc bình phương mới tự tương quan dương.",
          evidence: "while returns themselves are uncorrelated, absolute returns |rt| or their squares display a positive, significant and slowly decaying autocorrelation function",
        },
      ],
    },
    {
      id: "r3",
      title: "Financial risk",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Financial_risk",
        title: "Financial risk — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1387525907.",
      },
      text: `Financial risk is any of various types of risk associated with financing, including financial transactions that include company loans in risk of default. Often it is understood to include only downside risk, meaning the potential for financial loss and uncertainty about its extent.

Modern portfolio theory initiated by Harry Markowitz in 1952 under his thesis titled "Portfolio Selection" is the discipline and study which pertains to managing market and financial risk. In modern portfolio theory, the variance (or standard deviation) of a portfolio is used as the definition of risk.`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "Financial risk is often understood to include only ____ risk, meaning the potential for financial loss.",
          answer: "downside",
          explanationVi: "Rủi ro giảm giá — phía thua lỗ (bài 39 dùng cho chỉ số Sortino).",
          evidence: "Often it is understood to include only downside risk, meaning the potential for financial loss and uncertainty about its extent.",
        },
      ],
    },
    {
      id: "r4",
      title: "Risk models in portfolio optimization",
      level: "C1",
      source: {
        url: "https://pyportfolioopt.readthedocs.io/en/latest/RiskModels.html",
        title: "Risk Models — PyPortfolioOpt documentation",
        author: "Robert Andrew Martin",
        license: "MIT",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích docs/RiskModels.rst trong repo robertmartin8/PyPortfolioOpt (MIT): ba đoạn đầu; bỏ ký hiệu reStructuredText, chữ đậm, hình và dấu chú thích [1]_.",
      },
      text: `In addition to the expected returns, mean-variance optimization requires a risk model, some way of quantifying asset risk. The most commonly-used risk model is the covariance matrix, which describes asset volatilities and their co-dependence. This is important because one of the principles of diversification is that risk can be reduced by making many uncorrelated bets (correlation is just normalised covariance).

In many ways, the subject of risk models is far more important than that of expected returns because historical variance is generally a much more persistent statistic than mean historical returns. In fact, research by Kritzman et al. (2010) suggests that minimum variance portfolios, formed by optimising without providing expected returns, actually perform much better out of sample.

The problem, however, is that in practice we do not have access to the covariance matrix (in the same way that we don't have access to expected returns) – the only thing we can do is to make estimates based on past data. The most straightforward approach is to just calculate the sample covariance matrix based on historical returns, but relatively recent (post-2000) research indicates that there are much more robust statistical estimators of the covariance matrix.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "Why does the author consider risk models more important than expected returns?",
          choices: [
            "Historical variance is generally much more persistent than mean returns",
            "Expected returns can always be calculated exactly from past prices",
            "The covariance matrix is known in advance by every investor",
            "Minimum variance portfolios need accurate expected returns",
          ],
          answer: 0,
          explanationVi: "Phương sai lịch sử ổn định hơn nhiều so với trung bình lợi suất — dự báo rủi ro dễ hơn dự báo lợi nhuận.",
          evidence: "because historical variance is generally a much more persistent statistic than mean historical returns",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Ước lượng biến động

$$\\hat\\sigma = \\sqrt{\\frac{1}{n-1}\\sum (r_t - \\bar r)^2}, \\qquad \\sigma_{\\text{năm}} = \\hat\\sigma_{\\text{ngày}} \\sqrt{250}$$

**Ví dụ có lời giải 1.** Lợi suất 5 ngày (%): $1,\\ -2,\\ 0.5,\\ 1.5,\\ -1$. Trung bình $= 0$. Tổng bình phương $= 1 + 4 + 0.25 + 2.25 + 1 = 8.5$; phương sai $= 8.5/4 = 2.125$; $\\hat\\sigma \\approx 1.458\\%$/ngày → năm $\\approx 1.458\\% \\times 15.81 \\approx 23.1\\%$.

## Biến động thay đổi theo thời gian

Biến động **tụ cụm**: ngày biến động mạnh hay theo sau ngày biến động mạnh. Ước lượng EWMA (kiểu RiskMetrics, $\\lambda = 0.94$) phản ứng nhanh hơn trung bình đều:

$$\\sigma_t^2 = \\lambda\\, \\sigma_{t-1}^2 + (1 - \\lambda)\\, r_{t-1}^2$$

**Ví dụ có lời giải 2.** Hôm qua $\\sigma^2 = 1.0\\ (\\%^2)$, lợi suất hôm qua $-3\\%$: $\\sigma_t^2 = 0.94 \\times 1 + 0.06 \\times 9 = 1.48$ → $\\sigma_t \\approx 1.22\\%$. Một cú sốc lớn đẩy biến động dự báo lên ngay. GARCH (bài 48) tổng quát hoá ý này.

## Rủi ro hệ thống và rủi ro riêng

Theo mô hình thị trường (bài 10): $r_i = \\alpha + \\beta r_m + \\varepsilon_i$ ⇒

$$\\sigma_i^2 = \\underbrace{\\beta^2 \\sigma_m^2}_{\\text{hệ thống}} + \\underbrace{\\sigma_\\varepsilon^2}_{\\text{riêng}}$$

**Ví dụ có lời giải 3.** $\\beta = 1.2$, $\\sigma_m = 20\\%$, $\\sigma_\\varepsilon = 25\\%$: hệ thống $= 1.44 \\times 0.04 = 0.0576$; riêng $= 0.0625$; tổng $= 0.1201$ → $\\sigma_i \\approx 34.7\\%$. Phần hệ thống chiếm $0.0576/0.1201 \\approx 48\\%$.

- **Đa dạng hoá** (bài 40) loại bỏ dần rủi ro riêng.
- Rủi ro hệ thống chỉ giảm bằng **phòng hộ** (ví dụ bán VN30F theo beta, bài 10) — hoặc chấp nhận nó.

## Đuôi dày

Lợi suất có nhiều ngày cực đoan hơn phân phối chuẩn dự đoán (bài 2): độ nhọn (kurtosis) lớn. Độ lệch chuẩn đánh giá **thấp** rủi ro đuôi → cần thêm VaR/ES (bài 59).

\`\`\`python
import numpy as np, pandas as pd
r = np.log(prices).diff().dropna()
vol_20d = r.rolling(20).std() * np.sqrt(250)                 # biến động trượt 20 phiên, quy năm
vol_ewma = np.sqrt((r**2).ewm(alpha=1 - 0.94).mean() * 250)   # EWMA lambda = 0.94
print(r.kurt())                                               # > 0: đuôi dày hơn phân phối chuẩn
\`\`\`

## Liên hệ dự án VN30F

Biến động VN30F tụ cụm rõ quanh các sự kiện (tin vĩ mô, đáo hạn hợp đồng). Quy mô vị thế nên **giảm khi biến động dự báo tăng** (volatility targeting) để rủi ro mỗi ngày tương đối ổn định.`,
    en: `## Estimating volatility

$$\\hat\\sigma = \\sqrt{\\frac{1}{n-1}\\sum (r_t - \\bar r)^2}, \\qquad \\sigma_{\\text{annual}} = \\hat\\sigma_{\\text{daily}} \\sqrt{250}$$

**Worked example 1.** Five daily returns (%): $1,\\ -2,\\ 0.5,\\ 1.5,\\ -1$. Mean $= 0$. Sum of squares $= 1 + 4 + 0.25 + 2.25 + 1 = 8.5$; variance $= 8.5/4 = 2.125$; $\\hat\\sigma \\approx 1.458\\%$ a day → annual $\\approx 1.458\\% \\times 15.81 \\approx 23.1\\%$.

## Volatility changes over time

Volatility **clusters**: volatile days tend to follow volatile days. An EWMA estimate (RiskMetrics style, $\\lambda = 0.94$) reacts faster than an equal-weight average:

$$\\sigma_t^2 = \\lambda\\, \\sigma_{t-1}^2 + (1 - \\lambda)\\, r_{t-1}^2$$

**Worked example 2.** Yesterday $\\sigma^2 = 1.0\\ (\\%^2)$, yesterday's return $-3\\%$: $\\sigma_t^2 = 0.94 \\times 1 + 0.06 \\times 9 = 1.48$ → $\\sigma_t \\approx 1.22\\%$. One large shock immediately pushes forecast volatility up. GARCH (lesson 48) generalises this idea.

## Systematic and idiosyncratic risk

Under the market model (lesson 10): $r_i = \\alpha + \\beta r_m + \\varepsilon_i$ ⇒

$$\\sigma_i^2 = \\underbrace{\\beta^2 \\sigma_m^2}_{\\text{systematic}} + \\underbrace{\\sigma_\\varepsilon^2}_{\\text{idiosyncratic}}$$

**Worked example 3.** $\\beta = 1.2$, $\\sigma_m = 20\\%$, $\\sigma_\\varepsilon = 25\\%$: systematic $= 1.44 \\times 0.04 = 0.0576$; idiosyncratic $= 0.0625$; total $= 0.1201$ → $\\sigma_i \\approx 34.7\\%$. The systematic part is $0.0576/0.1201 \\approx 48\\%$.

- **Diversification** (lesson 40) gradually removes idiosyncratic risk.
- Systematic risk is reduced only by **hedging** (e.g. selling VN30F according to beta, lesson 10) — or accepted.

## Fat tails

Returns have more extreme days than a normal distribution predicts (lesson 2): high kurtosis. The standard deviation **understates** tail risk → VaR/ES are needed too (lesson 59).

\`\`\`python
import numpy as np, pandas as pd
r = np.log(prices).diff().dropna()
vol_20d = r.rolling(20).std() * np.sqrt(250)                 # 20-session rolling volatility, annualised
vol_ewma = np.sqrt((r**2).ewm(alpha=1 - 0.94).mean() * 250)   # EWMA with lambda = 0.94
print(r.kurt())                                               # > 0: fatter tails than the normal
\`\`\`

## Link to the VN30F project

VN30F volatility clusters clearly around events (macro news, contract expiry). Position size should **shrink when forecast volatility rises** (volatility targeting) so that daily risk stays roughly stable.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Who first noted volatility clustering, according to the text?",
      choices: ["Mandelbrot, in 1963", "Engle, in 1982", "Bollerslev, in 1986", "Markowitz, in 1952"],
      answer: 0,
      explanationVi: "Mandelbrot 1963; Engle (ARCH) 1982; Bollerslev (GARCH) 1986; Markowitz là lý thuyết danh mục.",
      evidence: "In finance, volatility clustering refers to the observation, first noted by Mandelbrot (1963)",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "A crash is always followed by prices going down even more.",
      answer: "false",
      explanationVi: "Bài chỉ nói \"often\", và có thể giảm thêm *hoặc* tăng bất thường — không phải \"always\".",
      evidence: "Periods when prices fall quickly (a crash) are often followed by prices going down even more, or going up by an unusual amount.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Extreme movements presaged by larger movements than usual are described by autoregressive conditional ____.",
      answer: "heteroskedasticity",
      accept: ["heteroscedasticity"],
      explanationVi: "ARCH: phương sai có điều kiện thay đổi theo quá khứ.",
      evidence: "This is termed autoregressive conditional heteroskedasticity.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "historic volatility", definition: "measured from a time series of past prices" },
        { term: "implied volatility", definition: "derived from the market price of an option" },
        { term: "downside risk", definition: "the potential for financial loss" },
      ],
      explanationVi: "Hai cách đo biến động và một khái niệm rủi ro một phía.",
      evidence: "Historic volatility measures a time series of past market prices.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "What do the ARCH and GARCH models aim to describe?",
      choices: [
        "Volatility clustering and related effects such as kurtosis",
        "The expected return of each stock in a portfolio",
        "The exact direction of the next large price movement",
        "The constant volatility assumed by Black-Scholes",
      ],
      answer: 0,
      explanationVi: "ARCH/GARCH mô tả biến động tụ cụm và độ nhọn. Hướng đi của biến động lớn thì \"khó nói hơn\".",
      evidence: "The ARCH (Engle, 1982) and GARCH (Bollerslev, 1986) models aim to more accurately describe the phenomenon of volatility clustering and related effects such as kurtosis.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What is the most commonly used risk model in mean-variance optimization?",
      choices: ["The covariance matrix", "The expected return vector", "The Sharpe ratio", "The implied volatility"],
      answer: 0,
      explanationVi: "Ma trận hiệp phương sai mô tả biến động và sự phụ thuộc giữa các tài sản.",
      evidence: "The most commonly-used risk model is the covariance matrix, which describes asset volatilities and their co-dependence.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "In modern portfolio theory, risk is defined as the variance or standard deviation of a portfolio.",
      answer: "true",
      explanationVi: "Đúng định nghĩa trong Financial risk.",
      evidence: "In modern portfolio theory, the variance (or standard deviation) of a portfolio is used as the definition of risk.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain why a trader might reduce position size when volatility rises.",
      answer:
        "Volatility tends to cluster, so a period of high volatility is likely to continue for a while. Reducing position size when forecast volatility rises keeps the expected size of daily gains and losses roughly constant.",
      explanationVi: "Ý chính: biến động tụ cụm → dự báo biến động cao → giảm vị thế để rủi ro ổn định.",
      evidence: "\"large changes tend to be followed by large changes, of either sign, and small changes tend to be followed by small changes.\"",
    },
  ],
  glossary: [
    {
      id: "volatility",
      term: "volatility",
      pos: "noun",
      definitionEn: "How much a price varies over time, usually the standard deviation of returns.",
      meaningVi: "độ biến động",
      exampleSentence:
        "In finance, volatility (usually denoted by \"σ\") is the degree of variation of a trading price series over time, usually measured by the standard deviation of logarithmic returns.",
      kind: "technical",
    },
    {
      id: "implied-volatility",
      term: "implied volatility",
      pos: "noun",
      definitionEn: "The volatility implied by an option's market price.",
      meaningVi: "biến động ngầm định",
      exampleSentence: "Implied volatility looks forward in time, being derived from the market price of a market-traded derivative (in particular, an option).",
      kind: "technical",
    },
    {
      id: "volatility-clustering",
      term: "volatility clustering",
      pos: "noun",
      definitionEn: "The tendency of large price moves to be followed by large moves, and small by small.",
      meaningVi: "biến động tụ cụm",
      exampleSentence:
        "The ARCH (Engle, 1982) and GARCH (Bollerslev, 1986) models aim to more accurately describe the phenomenon of volatility clustering and related effects such as kurtosis.",
      kind: "technical",
    },
    {
      id: "heteroskedasticity",
      term: "heteroskedasticity",
      pos: "noun",
      definitionEn: "A variance that changes over time or across observations.",
      meaningVi: "phương sai thay đổi",
      exampleSentence: "This is termed autoregressive conditional heteroskedasticity.",
      kind: "technical",
    },
    {
      id: "presage",
      term: "presage",
      pos: "verb",
      definitionEn: "To be a sign that something is going to happen.",
      meaningVi: "báo trước",
      exampleSentence: "And an increase in volatility does not always presage a further increase—the volatility may simply go back down again.",
      kind: "academic",
    },
    {
      id: "kurtosis",
      term: "kurtosis",
      pos: "noun",
      definitionEn: "A measure of how heavy the tails of a distribution are.",
      meaningVi: "độ nhọn (độ dày đuôi)",
      exampleSentence:
        "The ARCH (Engle, 1982) and GARCH (Bollerslev, 1986) models aim to more accurately describe the phenomenon of volatility clustering and related effects such as kurtosis.",
      kind: "technical",
    },
    {
      id: "downside-risk",
      term: "downside risk",
      pos: "noun",
      definitionEn: "The risk of losses, as opposed to all variation.",
      meaningVi: "rủi ro giảm giá",
      exampleSentence: "Often it is understood to include only downside risk, meaning the potential for financial loss and uncertainty about its extent.",
      kind: "technical",
    },
    {
      id: "covariance-matrix",
      term: "covariance matrix",
      pos: "noun",
      definitionEn: "A table of the variances and covariances of several assets' returns.",
      meaningVi: "ma trận hiệp phương sai",
      exampleSentence: "The most commonly-used risk model is the covariance matrix, which describes asset volatilities and their co-dependence.",
      kind: "technical",
    },
    {
      id: "persistent",
      term: "persistent",
      pos: "adjective",
      definitionEn: "Continuing for a long time without much change.",
      meaningVi: "bền vững, ổn định theo thời gian",
      exampleSentence:
        "In many ways, the subject of risk models is far more important than that of expected returns because historical variance is generally a much more persistent statistic than mean historical returns.",
      kind: "academic",
    },
    {
      id: "mean-revert",
      term: "revert",
      pos: "verb",
      definitionEn: "To go back towards an earlier or average level.",
      meaningVi: "quay về (mức trung bình)",
      exampleSentence:
        "This is a more precise formulation of the intuition that asset volatility tends to revert to some mean rather than remaining constant or moving in monotonic fashion over time.",
      kind: "academic",
    },
  ],
};
