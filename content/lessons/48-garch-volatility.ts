import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";

export const lesson48: Lesson = {
  id: "garch-volatility",
  number: 48,
  moduleId: "m9",
  title: { en: "GARCH volatility models", vi: "Mô hình biến động GARCH" },
  readingSkill: "Đọc công thức",
  objectivesVi: [
    "Viết và giải thích mô hình GARCH(1,1): ω, α, β, độ bền (persistence), phương sai dài hạn.",
    "Tính phương sai có điều kiện ngày mai sau một cú sốc và dự báo biến động nhiều bước.",
    "Đọc bảng kết quả ước lượng GARCH (coef, std err, t, P>|t|).",
    "Đọc công thức: chỉ số dưới t−1, 'as a function of', 'conditional', 'specified as'.",
  ],
  prerequisites: ["risk-volatility", "arima-forecasting", "stationarity-autocorrelation"],
  readingSkillDetail: {
    explanationVi: `Bài 3 và 44 đã đọc công thức. Ở đây công thức **đệ quy theo thời gian**: chú ý chỉ số dưới.

| Ký hiệu / cụm từ | Đọc thành | Ý nghĩa |
|---|---|---|
| $\\sigma_t^2$ | "sigma t squared", conditional variance at time t | phương sai **có điều kiện** — đã biết thông tin đến t−1 |
| $\\epsilon_{t-1}^2$ | "the squared previous innovation" | cú sốc hôm qua, bình phương |
| **as a function of** | the variance … as a function of the … previous error terms | vế phải chứa gì |
| **specified as** | A basic GARCH model is specified as … | sắp có công thức |
| **is divided into three components** | mean model, volatility process, distribution | cấu trúc mô hình |

Mẹo: đọc từng số hạng ở vế phải và hỏi "số hạng này đến từ **quá khứ** hay **hiện tại**?". Câu hỏi "Which term captures yesterday's shock?" chỉ cần nhìn chỉ số $t-1$.`,
    examples: [
      "In econometrics, the autoregressive conditional heteroskedasticity (ARCH) model is a statistical model for time series data that describes the variance of the current error term or innovation as a function of the actual sizes of the previous time periods' error terms; often the variance is related to the squares of the previous innovations.",
      "ARCH models are a popular class of volatility models that use observed values of returns or residuals as volatility shocks.",
      "A complete ARCH model is divided into three components: a mean model, e.g., a constant mean or an ARX; a volatility process, e.g., a GARCH or an EGARCH process; and a distribution for the standardized residuals.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what kind of financial time series are ARCH models used for?",
      choices: [
        "Series with time-varying volatility and volatility clustering",
        "Series with a constant variance over the whole sample",
        "Series that contain a strong seasonal pattern each year",
        "Series that have many missing values in the middle",
      ],
      answer: 0,
      explanationVi: "ARCH/GARCH dành cho biến động thay đổi theo thời gian, dồn cụm. B ngược lại.",
      evidence: "ARCH models are commonly employed in modeling financial time series that exhibit time-varying volatility and volatility clustering",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: neural networks always predict volatility better than GARCH models.",
      answer: "false",
      explanationVi: "Theo Nybo: ANN tốt cho tài sản biến động thấp, GARCH tốt cho biến động trung bình và cao.",
      evidence: "The results indicate that the ANN model should be used for predicting volatility of assets with low volatility profiles, and GARCH models should be used when predicting volatility of medium and high volatility assets.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Autoregressive conditional heteroskedasticity",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Autoregressive_conditional_heteroskedasticity",
        title: "Autoregressive conditional heteroskedasticity — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1384691659.",
      },
      text: `In econometrics, the autoregressive conditional heteroskedasticity (ARCH) model is a statistical model for time series data that describes the variance of the current error term or innovation as a function of the actual sizes of the previous time periods' error terms; often the variance is related to the squares of the previous innovations. The ARCH model is appropriate when the error variance in a time series follows an autoregressive (AR) model; if an autoregressive moving average (ARMA) model is assumed for the error variance, the model is a generalized autoregressive conditional heteroskedasticity (GARCH) model.

ARCH models are commonly employed in modeling financial time series that exhibit time-varying volatility and volatility clustering, i.e. periods of swings interspersed with periods of relative calm (this is, when the time series exhibits heteroskedasticity). ARCH-type models are sometimes considered to be in the family of stochastic volatility models, although this is strictly incorrect since at time t the volatility is completely predetermined (deterministic) given previous values.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "When does an ARCH model become a GARCH model?",
          choices: [
            "When an ARMA model is assumed for the error variance",
            "When the error variance follows a pure AR model",
            "When the series is differenced to remove a trend",
            "When the volatility is treated as a random variable",
          ],
          answer: 0,
          explanationVi: "Phương sai sai số theo ARMA → GARCH. B mô tả ARCH. D bài nói là 'strictly incorrect'.",
          evidence: "if an autoregressive moving average (ARMA) model is assumed for the error variance, the model is a generalized autoregressive conditional heteroskedasticity (GARCH) model",
        },
      ],
    },
    {
      id: "r2",
      title: "Introduction to ARCH models (arch documentation)",
      level: "C1",
      source: {
        url: "https://bashtage.github.io/arch/univariate/introduction.html",
        title: "Introduction to ARCH Models — arch documentation",
        author: "Kevin Sheppard",
        license: "NCSA (University of Illinois/NCSA Open Source License)",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích doc/source/univariate/introduction.rst trong repo bashtage/arch: đoạn đầu và danh sách ba thành phần; công thức viết bằng ký tự thường, bỏ vai trò :ref:/:class:.",
      },
      text: `ARCH models are a popular class of volatility models that use observed values of returns or residuals as volatility shocks. A basic GARCH model is specified as

r_t = μ + ε_t
ε_t = σ_t e_t
σ²_t = ω + α ε²_{t−1} + β σ²_{t−1}

A complete ARCH model is divided into three components: a mean model, e.g., a constant mean or an ARX; a volatility process, e.g., a GARCH or an EGARCH process; and a distribution for the standardized residuals.`,
      guided: [
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "Which is NOT one of the three components of a complete ARCH model?",
          choices: [
            "A trading rule for the forecasts",
            "A mean model for the returns",
            "A volatility process such as GARCH",
            "A distribution for standardized residuals",
          ],
          answer: 0,
          explanationVi: "Ba thành phần: mô hình trung bình, quá trình biến động, phân phối phần dư chuẩn hoá.",
          evidence: "A complete ARCH model is divided into three components: a mean model, e.g., a constant mean or an ARX; a volatility process, e.g., a GARCH or an EGARCH process; and a distribution for the standardized residuals.",
        },
      ],
    },
    {
      id: "r3",
      title: "GARCH versus neural networks by sector (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2110.09489",
        title: "Sector Volatility Prediction Performance Using GARCH Models and Artificial Neural Networks — arXiv:2110.09489",
        author: "Curtis Nybo",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn văn abstract.",
      },
      text: `Recently artificial neural networks (ANNs) have seen success in volatility prediction, but the literature is divided on where an ANN should be used rather than the common GARCH model. The purpose of this study is to compare the volatility prediction performance of ANN and GARCH models when applied to stocks with low, medium, and high volatility profiles. This approach intends to identify which model should be used for each case. The volatility profiles comprise of five sectors that cover all stocks in the U.S stock market from 2005 to 2020. Three GARCH specifications and three ANN architectures are examined for each sector, where the most adequate model is chosen to move on to forecasting. The results indicate that the ANN model should be used for predicting volatility of assets with low volatility profiles, and GARCH models should be used when predicting volatility of medium and high volatility assets.`,
      guided: [
        {
          id: "g3",
          type: "true-false-not-given",
          prompt: "The study covers all stocks in the U.S. stock market from 2005 to 2020.",
          answer: "true",
          explanationVi: "Năm ngành bao phủ toàn bộ cổ phiếu Mỹ 2005–2020.",
          evidence: "The volatility profiles comprise of five sectors that cover all stocks in the U.S stock market from 2005 to 2020.",
        },
      ],
    },
    {
      id: "r4",
      title: "From GARCH to neural networks (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2402.06642",
        title: "From GARCH to Neural Network for Volatility Forecast — arXiv:2402.06642",
        author: "Pengfei Zhao, Haoren Zhu, Wilfred Siu Hung NG, Dik Lun Lee",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn văn abstract.",
      },
      text: `Volatility, as a measure of uncertainty, plays a crucial role in numerous financial activities such as risk management. The Econometrics and Machine Learning communities have developed two distinct approaches for financial volatility forecasting: the stochastic approach and the neural network (NN) approach. Despite their individual strengths, these methodologies have conventionally evolved in separate research trajectories with little interaction between them. This study endeavors to bridge this gap by establishing an equivalence relationship between models of the GARCH family and their corresponding NN counterparts. With the equivalence relationship established, we introduce an innovative approach, named GARCH-NN, for constructing NN-based volatility models. It obtains the NN counterparts of GARCH models and integrates them as components into an established NN architecture, thereby seamlessly infusing volatility stylized facts (SFs) inherent in the GARCH models into the neural network. We develop the GARCH-LSTM model to showcase the power of the GARCH-NN approach. Experiment results validate that amalgamating the NN counterparts of the GARCH family models into established NN models leads to enhanced outcomes compared to employing the stochastic and NN models in isolation.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What gap does the GARCH-NN study try to bridge?",
          choices: [
            "Econometric and neural approaches evolved separately",
            "GARCH models cannot be estimated on daily data",
            "Neural networks cannot be used for risk management",
            "Stylized facts of volatility were never documented",
          ],
          answer: 0,
          explanationVi: "Hai cộng đồng phát triển riêng rẽ, ít tương tác.",
          evidence: "Despite their individual strengths, these methodologies have conventionally evolved in separate research trajectories with little interaction between them.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## GARCH(1,1)

$$r_t = \\mu + \\varepsilon_t, \\quad \\varepsilon_t = \\sigma_t e_t, \\quad \\sigma_t^2 = \\omega + \\alpha\\,\\varepsilon_{t-1}^2 + \\beta\\,\\sigma_{t-1}^2$$

| Tham số | Đọc thành lời | Thường gặp (lợi suất ngày) |
|---|---|---|
| $\\omega$ | mức sàn của phương sai | rất nhỏ |
| $\\alpha$ | phản ứng với cú sốc **hôm qua** | 0.05–0.10 |
| $\\beta$ | độ "nhớ" phương sai **hôm qua** | 0.85–0.95 |
| $\\alpha + \\beta$ | **độ bền** (persistence), phải < 1 | 0.97–0.99 |
| $V_L = \\omega/(1-\\alpha-\\beta)$ | phương sai dài hạn | |

**Ví dụ có lời giải 1.** $\\omega = 0.000002$, $\\alpha = 0.08$, $\\beta = 0.90$:
- $V_L = 0.000002/0.02 = 0.0001$ → biến động ngày dài hạn $1\\%$, năm $\\approx 1\\% \\times \\sqrt{252} = 15.9\\%$.
- Hôm qua $\\sigma_{t-1} = 1\\%$, cú sốc $\\varepsilon_{t-1} = -3\\%$: $\\sigma_t^2 = 0.000002 + 0.08(0.0009) + 0.9(0.0001) = 0.000164$ → $\\sigma_t = 1.28\\%$.
- Dự báo: $\\sigma^2_{t+h} = V_L + (\\alpha+\\beta)^{h-1}(\\sigma^2_{t+1} - V_L)$ → sau 10 ngày $1.24\\%$, sau 50 ngày $1.11\\%$. Chu kỳ bán rã $= \\ln 0.5/\\ln 0.98 \\approx 34$ ngày.

## Đọc bảng kết quả

Docs của thư viện \`arch\` ước lượng GARCH(1,1) trên lợi suất S&P 500 (đơn vị %), 2000–2014:

| | coef | std err | t | P>\\|t\\| |
|---|---|---|---|---|
| omega | 0.0156 | 0.0049 | 3.155 | 0.0016 |
| alpha[1] | 0.0879 | 0.0114 | 7.710 | ≈ 0 |
| beta[1] | 0.9014 | 0.0118 | 76.163 | 0.000 |

Đọc: mọi hệ số có ý nghĩa ($t = \\text{coef}/\\text{std err}$ lớn); $\\alpha + \\beta = 0.989$ — rất bền; $V_L = 0.0156/0.0107 \\approx 1.46$ → biến động ngày $\\approx 1.21\\%$, năm $\\approx 19\\%$.

\`\`\`python
import numpy as np
from arch import arch_model
rng = np.random.default_rng(0)
# giả lập lợi suất VN30F (%) bằng GARCH rồi ước lượng lại
n, w, a, b = 2000, 0.02, 0.08, 0.90
r, s2 = np.zeros(n), np.full(n, w / (1 - a - b))
for t in range(1, n):
    s2[t] = w + a * r[t - 1] ** 2 + b * s2[t - 1]
    r[t] = np.sqrt(s2[t]) * rng.standard_normal()
res = arch_model(r, vol="GARCH", p=1, q=1, dist="t").fit(disp="off")
print(res.params)
print(res.forecast(horizon=5).variance.iloc[-1] ** 0.5)
\`\`\`

## Liên hệ dự án VN30F

GARCH cho dự báo biến động ngày mai → dùng để **định cỡ vị thế** theo mục tiêu biến động (bài 59): biến động dự báo tăng gấp đôi thì giảm số hợp đồng một nửa. Dùng phân phối $t$ cho phần dư vì lợi suất VN30F có đuôi dày.`,
    en: `## GARCH(1,1)

$$r_t = \\mu + \\varepsilon_t, \\quad \\varepsilon_t = \\sigma_t e_t, \\quad \\sigma_t^2 = \\omega + \\alpha\\,\\varepsilon_{t-1}^2 + \\beta\\,\\sigma_{t-1}^2$$

| Parameter | In words | Typical (daily returns) |
|---|---|---|
| $\\omega$ | the floor of the variance | very small |
| $\\alpha$ | reaction to **yesterday's** shock | 0.05–0.10 |
| $\\beta$ | memory of **yesterday's** variance | 0.85–0.95 |
| $\\alpha + \\beta$ | **persistence**, must be < 1 | 0.97–0.99 |
| $V_L = \\omega/(1-\\alpha-\\beta)$ | long-run variance | |

**Worked example 1.** $\\omega = 0.000002$, $\\alpha = 0.08$, $\\beta = 0.90$:
- $V_L = 0.000002/0.02 = 0.0001$ → long-run daily volatility $1\\%$, annual $\\approx 1\\% \\times \\sqrt{252} = 15.9\\%$.
- Yesterday $\\sigma_{t-1} = 1\\%$ and the shock was $\\varepsilon_{t-1} = -3\\%$: $\\sigma_t^2 = 0.000002 + 0.08(0.0009) + 0.9(0.0001) = 0.000164$ → $\\sigma_t = 1.28\\%$.
- Forecast: $\\sigma^2_{t+h} = V_L + (\\alpha+\\beta)^{h-1}(\\sigma^2_{t+1} - V_L)$ → after 10 days $1.24\\%$, after 50 days $1.11\\%$. Half-life $= \\ln 0.5/\\ln 0.98 \\approx 34$ days.

## Reading the results table

The \`arch\` library docs fit a GARCH(1,1) to S&P 500 returns (in %), 2000–2014:

| | coef | std err | t | P>\\|t\\| |
|---|---|---|---|---|
| omega | 0.0156 | 0.0049 | 3.155 | 0.0016 |
| alpha[1] | 0.0879 | 0.0114 | 7.710 | ≈ 0 |
| beta[1] | 0.9014 | 0.0118 | 76.163 | 0.000 |

Reading: every coefficient is significant ($t = \\text{coef}/\\text{std err}$ is large); $\\alpha + \\beta = 0.989$ — very persistent; $V_L = 0.0156/0.0107 \\approx 1.46$ → daily volatility $\\approx 1.21\\%$, annual $\\approx 19\\%$.

\`\`\`python
import numpy as np
from arch import arch_model
rng = np.random.default_rng(0)
# simulate VN30F-like returns (%) from a GARCH, then re-estimate
n, w, a, b = 2000, 0.02, 0.08, 0.90
r, s2 = np.zeros(n), np.full(n, w / (1 - a - b))
for t in range(1, n):
    s2[t] = w + a * r[t - 1] ** 2 + b * s2[t - 1]
    r[t] = np.sqrt(s2[t]) * rng.standard_normal()
res = arch_model(r, vol="GARCH", p=1, q=1, dist="t").fit(disp="off")
print(res.params)
print(res.forecast(horizon=5).variance.iloc[-1] ** 0.5)
\`\`\`

## Link to the VN30F project

GARCH gives tomorrow's volatility forecast → used for **position sizing** with a volatility target (lesson 59): if forecast volatility doubles, halve the number of contracts. Use a $t$ distribution for the residuals because VN30F returns have fat tails.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Why is it strictly incorrect to call ARCH-type models stochastic volatility models?",
      choices: [
        "At time t the volatility is fully determined by previous values",
        "At time t the volatility depends on a separate random shock",
        "ARCH models assume that volatility is constant over time",
        "ARCH models cannot describe periods of relative calm",
      ],
      answer: 0,
      explanationVi: "Biến động tại t đã xác định từ quá khứ — không có nguồn ngẫu nhiên riêng. B mô tả đúng mô hình stochastic volatility — nhầm đối tượng.",
      evidence: "at time t the volatility is completely predetermined (deterministic) given previous values",
    },
    {
      id: "q2",
      type: "cloze",
      prompt: "Volatility clustering means periods of swings interspersed with periods of relative ____.",
      answer: "calm",
      explanationVi: "Dao động mạnh xen kẽ những giai đoạn yên tĩnh.",
      evidence: "periods of swings interspersed with periods of relative calm",
    },
    {
      id: "q3",
      type: "true-false-not-given",
      prompt: "In the arch library, the GARCH volatility process can be replaced by an EGARCH process.",
      answer: "true",
      explanationVi: "Thành phần volatility process: ví dụ GARCH hoặc EGARCH.",
      evidence: "a volatility process, e.g., a GARCH or an EGARCH process",
    },
    {
      id: "q4",
      type: "multiple-choice",
      prompt: "According to Nybo, which model should be used for assets with low volatility profiles?",
      choices: [
        "An artificial neural network",
        "A GARCH model with t errors",
        "An EGARCH model with a mean",
        "A simple moving average",
      ],
      answer: 0,
      explanationVi: "Biến động thấp → ANN; trung bình và cao → GARCH. Bẫy: đảo nhóm.",
      evidence: "the ANN model should be used for predicting volatility of assets with low volatility profiles",
    },
    {
      id: "q5",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "conditional variance", definition: "the variance given information up to the previous period" },
        { term: "persistence", definition: "α + β: how slowly a volatility shock fades" },
        { term: "heteroskedasticity", definition: "a variance that is not constant over time" },
      ],
      explanationVi: "Ba khái niệm cốt lõi khi đọc GARCH.",
      evidence: "(this is, when the time series exhibits heteroskedasticity)",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What does the GARCH-NN approach infuse into the neural network?",
      choices: [
        "Volatility stylized facts inherent in GARCH models",
        "Price data from a much larger number of markets",
        "Trading costs estimated from the order book",
        "Expert forecasts collected from risk managers",
      ],
      answer: 0,
      explanationVi: "Đưa các 'stylized facts' của biến động (có trong GARCH) vào mạng nơ-ron.",
      evidence: "thereby seamlessly infusing volatility stylized facts (SFs) inherent in the GARCH models into the neural network",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The GARCH-LSTM model was tested on Vietnamese stock data.",
      answer: "not-given",
      explanationVi: "Abstract không nói dữ liệu của nước nào.",
      evidence: "We develop the GARCH-LSTM model to showcase the power of the GARCH-NN approach.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain what α and β in GARCH(1,1) mean and how a large negative return today affects tomorrow's volatility forecast.",
      answer:
        "Alpha measures how strongly the conditional variance reacts to yesterday's squared shock, while beta measures how much of yesterday's variance carries over, and their sum is the persistence. A large negative return raises the squared shock, so tomorrow's variance jumps above its long-run level and then decays back slowly at the rate alpha plus beta.",
      explanationVi: "Đủ ý: α = phản ứng cú sốc, β = trí nhớ; cú sốc lớn → σ² ngày mai tăng rồi giảm dần theo α+β.",
      evidence: "describes the variance of the current error term or innovation as a function of the actual sizes of the previous time periods' error terms",
    },
  ],
  glossary: [
    {
      id: "heteroskedasticity",
      term: "heteroskedasticity",
      pos: "noun",
      definitionEn: "A situation where the variance of errors changes over time or across observations.",
      meaningVi: "phương sai thay đổi",
      exampleSentence:
        "ARCH models are commonly employed in modeling financial time series that exhibit time-varying volatility and volatility clustering, i.e. periods of swings interspersed with periods of relative calm (this is, when the time series exhibits heteroskedasticity).",
      kind: "technical",
    },
    {
      id: "innovation",
      term: "innovation",
      pos: "noun",
      definitionEn: "In time series, the new unpredictable part of a value; the error term.",
      meaningVi: "cú sốc mới (innovation)",
      exampleSentence:
        "In econometrics, the autoregressive conditional heteroskedasticity (ARCH) model is a statistical model for time series data that describes the variance of the current error term or innovation as a function of the actual sizes of the previous time periods' error terms; often the variance is related to the squares of the previous innovations.",
      kind: "technical",
    },
    {
      id: "error-term",
      term: "error term",
      pos: "noun",
      definitionEn: "The part of a value that the model does not explain.",
      meaningVi: "sai số",
      exampleSentence:
        "In econometrics, the autoregressive conditional heteroskedasticity (ARCH) model is a statistical model for time series data that describes the variance of the current error term or innovation as a function of the actual sizes of the previous time periods' error terms; often the variance is related to the squares of the previous innovations.",
      kind: "technical",
    },
    {
      id: "time-varying-volatility",
      term: "time-varying volatility",
      pos: "noun",
      definitionEn: "Volatility that changes from period to period.",
      meaningVi: "biến động thay đổi theo thời gian",
      exampleSentence:
        "ARCH models are commonly employed in modeling financial time series that exhibit time-varying volatility and volatility clustering, i.e. periods of swings interspersed with periods of relative calm (this is, when the time series exhibits heteroskedasticity).",
      kind: "technical",
    },
    {
      id: "stochastic-volatility",
      term: "stochastic volatility",
      pos: "noun",
      definitionEn: "Models in which volatility has its own random shocks.",
      meaningVi: "biến động ngẫu nhiên",
      exampleSentence:
        "ARCH-type models are sometimes considered to be in the family of stochastic volatility models, although this is strictly incorrect since at time t the volatility is completely predetermined (deterministic) given previous values.",
      kind: "technical",
    },
    {
      id: "predetermined",
      term: "predetermined",
      pos: "adjective",
      definitionEn: "Fixed in advance by earlier information.",
      meaningVi: "đã xác định trước",
      exampleSentence:
        "ARCH-type models are sometimes considered to be in the family of stochastic volatility models, although this is strictly incorrect since at time t the volatility is completely predetermined (deterministic) given previous values.",
      kind: "academic",
    },
    {
      id: "standardized-residual",
      term: "standardized residual",
      pos: "noun",
      definitionEn: "A residual divided by its estimated standard deviation.",
      meaningVi: "phần dư chuẩn hoá",
      exampleSentence:
        "A complete ARCH model is divided into three components: a mean model, e.g., a constant mean or an ARX; a volatility process, e.g., a GARCH or an EGARCH process; and a distribution for the standardized residuals.",
      kind: "technical",
    },
    {
      id: "stylized-fact",
      term: "stylized fact",
      pos: "noun",
      definitionEn: "A broad empirical regularity seen across many markets, such as volatility clustering.",
      meaningVi: "đặc trưng thực nghiệm (stylized fact)",
      exampleSentence:
        "It obtains the NN counterparts of GARCH models and integrates them as components into an established NN architecture, thereby seamlessly infusing volatility stylized facts (SFs) inherent in the GARCH models into the neural network.",
      kind: "technical",
    },
    {
      id: "counterpart",
      term: "counterpart",
      pos: "noun",
      definitionEn: "Something that has the same role in a different system.",
      meaningVi: "phiên bản tương ứng",
      exampleSentence:
        "This study endeavors to bridge this gap by establishing an equivalence relationship between models of the GARCH family and their corresponding NN counterparts.",
      kind: "academic",
    },
    {
      id: "volatility-profile",
      term: "volatility profile",
      pos: "noun",
      definitionEn: "The typical level of volatility of an asset or group of assets.",
      meaningVi: "mức biến động đặc trưng",
      exampleSentence:
        "The purpose of this study is to compare the volatility prediction performance of ANN and GARCH models when applied to stocks with low, medium, and high volatility profiles.",
      kind: "technical",
    },
  ],
};
