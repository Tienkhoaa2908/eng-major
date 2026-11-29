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

export const lesson47: Lesson = {
  id: "arima-forecasting",
  number: 47,
  moduleId: "m9",
  title: { en: "ARIMA models and forecasting", vi: "ARIMA và dự báo" },
  readingSkill: "Mô tả quy trình",
  objectivesVi: [
    "Giải thích ba thành phần AR, I, MA và ý nghĩa của (p, d, q).",
    "Thực hiện quy trình Box–Jenkins: nhận dạng, ước lượng, kiểm tra chẩn đoán, dự báo.",
    "Tính dự báo AR(1) nhiều bước và so sánh mô hình bằng AIC.",
    "Đọc mô tả quy trình có bước lặp: iterative, key steps include, resulted in, therefore a further refinement.",
  ],
  prerequisites: ["stationarity-autocorrelation", "linear-regression"],
  readingSkillDetail: {
    explanationVi: `Bài 45 đọc quy trình hai tầng. Bài này đọc **quy trình lặp**: làm, kiểm tra, nếu chưa đạt thì sửa và làm lại.

| Tín hiệu | Ví dụ rút gọn | Vai trò |
|---|---|---|
| **an iterative process used to A, B, C, and D** | identify, estimate, diagnostic-check, and forecast | liệt kê các bước theo thứ tự |
| **The key steps … include** | model selection, estimation and testing | khung quy trình |
| **X resulted in Y** | the diagnostic checking resulted in an ARIMA(2,0,2) model | kết quả của một bước |
| **… showed …. Therefore a further refinement lead us to …** | residuals showed volatility clustering → ARIMA-GARCH | vòng lặp: phát hiện vấn đề → sửa mô hình |

Mẹo: vẽ sơ đồ mũi tên cho đoạn văn, đánh dấu chỗ "therefore / so / as a result" — đó là chỗ quy trình quay lại bước trước.`,
    examples: [
      "In time series analysis, the Box-Jenkins method, named after the statisticians George Box and Gwilym Jenkins, is an iterative process used to identify, estimate, diagnostic-check, and forecast time series data using Autoregressive Integrated Moving Average (ARIMA) models.",
      "The key steps of our analysis include model selection, estimation and testing.",
      "The model residuals showed the well known phenomenon of volatility clustering. Therefore a further refinement lead us to an ARIMA(2,0,2)-t-GARCH(1,1) process.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does the 'I' (integrated) part of ARIMA do?",
      choices: [
        "It removes a trend by differencing the series",
        "It adds the past errors of the model as inputs",
        "It regresses the series on its own past values",
        "It removes seasonal effects using a calendar",
      ],
      answer: 0,
      explanationVi: "I = lấy sai phân để khử xu hướng. B là MA, C là AR — đúng khái niệm nhưng sai thành phần.",
      evidence: "If instead the series has a trend (but a constant variance/autocovariance), the trend is removed by \"differencing\", leaving a stationary series.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: a model with more parameters is always preferred because it fits the data better.",
      answer: "false",
      explanationVi: "AIC cân bằng độ khớp và độ đơn giản — quá nhiều tham số dễ overfit.",
      evidence: "In estimating the amount of information lost by a model, AIC deals with the trade-off between the goodness of fit of the model and the simplicity of the model, balancing the risk of overfitting with the risk of underfitting.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Autoregressive integrated moving average",
      level: "C1",
      source: wiki("Autoregressive integrated moving average", "Autoregressive_integrated_moving_average", 1376654709),
      text: `In time series analysis used in statistics and econometrics, autoregressive integrated moving average (ARIMA) and seasonal ARIMA (SARIMA) models are generalizations of the autoregressive moving average (ARMA) model to non-stationary series and periodic variation, respectively. All these models are fitted to time series in order to better understand it and predict future values. The purpose of these generalizations is to fit the data as well as possible. Specifically, ARMA assumes that the series is stationary, that is, its expected value is constant in time. If instead the series has a trend (but a constant variance/autocovariance), the trend is removed by "differencing", leaving a stationary series. This operation generalizes ARMA and corresponds to the "integrated" part of ARIMA. Analogously, periodic variation is removed by "seasonal differencing".`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "What does SARIMA add to ARIMA?",
          choices: [
            "Handling of periodic variation",
            "Handling of time-varying volatility",
            "Handling of several series at once",
            "Handling of missing observations",
          ],
          answer: 0,
          explanationVi: "S = seasonal: biến động theo chu kỳ. B là việc của GARCH (bài 48).",
          evidence: "are generalizations of the autoregressive moving average (ARMA) model to non-stationary series and periodic variation, respectively",
        },
      ],
    },
    {
      id: "r2",
      title: "Box–Jenkins method",
      level: "B2",
      source: wiki("Box–Jenkins method", "Box%E2%80%93Jenkins_method", 1388549192),
      text: `In time series analysis, the Box-Jenkins method, named after the statisticians George Box and Gwilym Jenkins, is an iterative process used to identify, estimate, diagnostic-check, and forecast time series data using Autoregressive Integrated Moving Average (ARIMA) models.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "The Box–Jenkins method is carried out once in a single pass.",
          answer: "false",
          explanationVi: "'iterative process' — lặp lại các bước.",
          evidence: "is an iterative process used to identify, estimate, diagnostic-check, and forecast time series data",
        },
      ],
    },
    {
      id: "r3",
      title: "Moving-average model",
      level: "C1",
      source: wiki("Moving-average model", "Moving-average_model", 1360710870),
      text: `In time series analysis, the moving-average model (MA model), also called the moving-average process, is a standard approach for modeling univariate time series.

An MA model expresses the current value of a time series as a linear function of current and past random shocks (error terms) with finite lag length. In contrast to an autoregressive model, which regresses the variable on its past values, the moving-average model relies solely on the dependency structure of the error terms.

Together with the autoregressive (AR) model, the moving-average model is a special case and key component of the more general ARMA and ARIMA models of time series, which have a more complicated stochastic structure. Contrary to the AR model, the finite MA model is always stationary.

The moving-average model should not be confused with the moving average, a distinct concept despite some similarities.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "How does an MA model differ from an AR model?",
          choices: [
            "It uses past random shocks, not past values of the variable",
            "It uses past values of the variable, not past random shocks",
            "It is the same as a moving average used on price charts",
            "It can become non-stationary when the lag length is finite",
          ],
          answer: 0,
          explanationVi: "MA dựa trên sai số quá khứ; AR dựa trên giá trị quá khứ. B đảo; C bài nói rõ là khác; D sai — MA hữu hạn luôn dừng.",
          evidence: "In contrast to an autoregressive model, which regresses the variable on its past values, the moving-average model relies solely on the dependency structure of the error terms.",
        },
      ],
    },
    {
      id: "r4",
      title: "Partial autocorrelation function",
      level: "C1",
      source: wiki("Partial autocorrelation function", "Partial_autocorrelation_function", 1367030277),
      text: `In time series analysis, the partial autocorrelation function (PACF) gives the partial correlation of a stationary time series with its own lagged values, regressed the values of the time series at all shorter lags. It contrasts with the autocorrelation function, which does not control for other lags.

This function plays an important role in data analysis aimed at identifying the extent of the lag in an autoregressive (AR) model. The use of this function was introduced as part of the Box–Jenkins approach to time series modelling, whereby plotting the partial autocorrelative functions one could determine the appropriate lags p in an AR (p) model or in an extended ARIMA (p,d,q) model.`,
      guided: [
        {
          id: "g4",
          type: "cloze",
          prompt: "Plotting the PACF helps determine the appropriate lags ____ in an AR model.",
          answer: "p",
          explanationVi: "PACF → chọn p (bậc AR); ACF thường dùng để gợi ý q (bậc MA).",
          evidence: "one could determine the appropriate lags p in an AR (p) model or in an extended ARIMA (p,d,q) model",
        },
      ],
    },
    {
      id: "r5",
      title: "Akaike information criterion",
      level: "C1",
      source: wiki("Akaike information criterion", "Akaike_information_criterion", 1385986120),
      text: `The Akaike information criterion (AIC) is an estimator of prediction error and thereby relative quality of statistical models for a given set of data. Given a collection of models for the data, AIC estimates the quality of each model, relative to each of the other models. Thus, AIC provides a means for model selection.

AIC is founded on information theory. When a statistical model is used to represent the process that generated the data, the representation will almost never be exact; so some information will be lost by using the model to represent the process. AIC estimates the relative amount of information lost by a given model: the less information a model loses, the higher the quality of that model.

In estimating the amount of information lost by a model, AIC deals with the trade-off between the goodness of fit of the model and the simplicity of the model, balancing the risk of overfitting with the risk of underfitting.

The Akaike information criterion is named after the Japanese statistician Hirotugu Akaike, who formulated it. It now forms the basis of a paradigm for the foundations of statistics and is also widely used for statistical inference.`,
      guided: [
        {
          id: "g5",
          type: "true-false-not-given",
          prompt: "AIC gives the absolute quality of a single model on its own.",
          answer: "false",
          explanationVi: "AIC chỉ so sánh TƯƠNG ĐỐI giữa các mô hình.",
          evidence: "Given a collection of models for the data, AIC estimates the quality of each model, relative to each of the other models.",
        },
      ],
    },
    {
      id: "r6",
      title: "An econometric analysis of the CRIX family (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2009.12129",
        title: "A first econometric analysis of the CRIX family — arXiv:2009.12129",
        author: "Shi Chen, Cathy Yi-Hsuan Chen, Wolfgang Karl Härdle",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn văn abstract.",
      },
      text: `In order to price contingent claims one needs to first understand the dynamics of these indices. Here we provide a first econometric analysis of the CRIX family within a time-series framework. The key steps of our analysis include model selection, estimation and testing. Linear dependence is removed by an ARIMA model, the diagnostic checking resulted in an ARIMA(2,0,2) model for the available sample period from Aug 1st, 2014 to April 6th, 2016. The model residuals showed the well known phenomenon of volatility clustering. Therefore a further refinement lead us to an ARIMA(2,0,2)-t-GARCH(1,1) process. This specification conveniently takes care of fat-tail properties that are typical for financial markets. The multivariate GARCH models are implemented on the CRIX index family to explore the interaction.`,
      guided: [
        {
          id: "g6",
          type: "multiple-choice",
          prompt: "Why did the authors refine the ARIMA(2,0,2) model?",
          choices: [
            "Its residuals showed volatility clustering",
            "Its forecasts were worse than a random walk",
            "Its residuals still had a unit root",
            "Its sample period was considered too short",
          ],
          answer: 0,
          explanationVi: "Phần dư có volatility clustering → thêm GARCH. d = 0 nghĩa là không cần sai phân, nên C sai.",
          evidence: "The model residuals showed the well known phenomenon of volatility clustering. Therefore a further refinement lead us to an ARIMA(2,0,2)-t-GARCH(1,1) process.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## ARIMA(p, d, q)

$$\\Delta^d y_t = c + \\underbrace{\\phi_1 \\Delta^d y_{t-1} + \\dots + \\phi_p \\Delta^d y_{t-p}}_{\\text{AR}(p)} + \\underbrace{\\theta_1 \\varepsilon_{t-1} + \\dots + \\theta_q \\varepsilon_{t-q}}_{\\text{MA}(q)} + \\varepsilon_t$$

| Thành phần | Tham số | Nhận dạng bằng |
|---|---|---|
| AR — hồi quy trên giá trị quá khứ | $p$ | PACF tắt sau độ trễ $p$ |
| I — lấy sai phân | $d$ | ADF (bài 46): giá cần $d = 1$, lợi suất $d = 0$ |
| MA — hồi quy trên sai số quá khứ | $q$ | ACF tắt sau độ trễ $q$ |

## Quy trình Box–Jenkins

1. **Nhận dạng**: ADF → chọn $d$; ACF/PACF → gợi ý $p, q$.
2. **Ước lượng**: hợp lý cực đại cho vài ứng viên.
3. **Kiểm tra chẩn đoán**: phần dư phải giống nhiễu trắng (Ljung–Box); nếu không → quay lại bước 1.
4. **Chọn và dự báo**: chọn theo AIC $= 2k - 2\\ln L$ (nhỏ hơn là tốt hơn), kiểm tra ngoài mẫu.

**Ví dụ có lời giải 1 (AIC).** Mô hình A: $k = 3$, $\\ln L = 1520$ → AIC $= 6 - 3040 = -3034$. Mô hình B: $k = 5$, $\\ln L = 1521$ → AIC $= 10 - 3042 = -3032$. Chọn **A**: thêm 2 tham số chỉ tăng $\\ln L$ thêm 1 — không đáng.

**Ví dụ có lời giải 2 (dự báo AR(1)).** Lợi suất ngày $r_t = 0.0005 + 0.1\\,r_{t-1} + \\varepsilon_t$. Trung bình dài hạn $\\mu = 0.0005/(1 - 0.1) = 0.000556$. Hôm nay $r_t = 2\\%$:
- 1 ngày tới: $\\mu + 0.1(0.02 - \\mu) = 0.25\\%$
- 2 ngày tới: $\\mu + 0.1^2(0.02 - \\mu) = 0.075\\%$
Dự báo **quay về trung bình rất nhanh** — với lợi suất, ARIMA hiếm khi thắng xa dự báo "bằng trung bình".

\`\`\`python
import numpy as np
from statsmodels.tsa.arima.model import ARIMA
rng = np.random.default_rng(1)
r = np.zeros(1000)
for t in range(1, 1000):
    r[t] = 0.0005 + 0.1 * r[t - 1] + rng.normal(0, 0.012)
for order in [(1, 0, 0), (2, 0, 2)]:
    res = ARIMA(r, order=order).fit()
    print(order, round(res.aic, 1))
print(ARIMA(r, order=(1, 0, 0)).fit().forecast(steps=3))
\`\`\`

## Liên hệ dự án VN30F

ARIMA trên lợi suất VN30F là **đường cơ sở** (baseline) bắt buộc: mọi mô hình ML (bài 22, 58) phải thắng nó ngoài mẫu (walk-forward, bài 14). Nếu phần dư ARIMA vẫn có volatility clustering — gần như chắc chắn — chuyển sang ARIMA-GARCH (bài 48), giống paper về CRIX.`,
    en: `## ARIMA(p, d, q)

$$\\Delta^d y_t = c + \\underbrace{\\phi_1 \\Delta^d y_{t-1} + \\dots + \\phi_p \\Delta^d y_{t-p}}_{\\text{AR}(p)} + \\underbrace{\\theta_1 \\varepsilon_{t-1} + \\dots + \\theta_q \\varepsilon_{t-q}}_{\\text{MA}(q)} + \\varepsilon_t$$

| Component | Parameter | Identified by |
|---|---|---|
| AR — regression on past values | $p$ | the PACF cuts off after lag $p$ |
| I — differencing | $d$ | ADF (lesson 46): prices need $d = 1$, returns $d = 0$ |
| MA — regression on past errors | $q$ | the ACF cuts off after lag $q$ |

## The Box–Jenkins procedure

1. **Identify**: ADF → choose $d$; ACF/PACF → suggest $p, q$.
2. **Estimate**: maximum likelihood for a few candidates.
3. **Diagnostic check**: residuals should look like white noise (Ljung–Box); if not → back to step 1.
4. **Select and forecast**: choose by AIC $= 2k - 2\\ln L$ (lower is better) and test out of sample.

**Worked example 1 (AIC).** Model A: $k = 3$, $\\ln L = 1520$ → AIC $= 6 - 3040 = -3034$. Model B: $k = 5$, $\\ln L = 1521$ → AIC $= 10 - 3042 = -3032$. Choose **A**: two extra parameters raise $\\ln L$ by only 1 — not worth it.

**Worked example 2 (AR(1) forecasts).** Daily returns $r_t = 0.0005 + 0.1\\,r_{t-1} + \\varepsilon_t$. Long-run mean $\\mu = 0.0005/(1 - 0.1) = 0.000556$. Today $r_t = 2\\%$:
- 1 day ahead: $\\mu + 0.1(0.02 - \\mu) = 0.25\\%$
- 2 days ahead: $\\mu + 0.1^2(0.02 - \\mu) = 0.075\\%$
The forecast **reverts to the mean very quickly** — for returns, ARIMA rarely beats a "use the mean" forecast by much.

\`\`\`python
import numpy as np
from statsmodels.tsa.arima.model import ARIMA
rng = np.random.default_rng(1)
r = np.zeros(1000)
for t in range(1, 1000):
    r[t] = 0.0005 + 0.1 * r[t - 1] + rng.normal(0, 0.012)
for order in [(1, 0, 0), (2, 0, 2)]:
    res = ARIMA(r, order=order).fit()
    print(order, round(res.aic, 1))
print(ARIMA(r, order=(1, 0, 0)).fit().forecast(steps=3))
\`\`\`

## Link to the VN30F project

ARIMA on VN30F returns is a required **baseline**: every ML model (lessons 22, 58) must beat it out of sample (walk-forward, lesson 14). If the ARIMA residuals still show volatility clustering — almost certain — move to ARIMA-GARCH (lesson 48), as in the CRIX paper.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Which assumption does ARMA make that ARIMA relaxes?",
      choices: [
        "That the series is stationary",
        "That the errors are normally distributed",
        "That the series has no seasonality",
        "That the variance changes over time",
      ],
      answer: 0,
      explanationVi: "ARMA giả định dừng; ARIMA xử lý chuỗi không dừng bằng sai phân.",
      evidence: "Specifically, ARMA assumes that the series is stationary, that is, its expected value is constant in time.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "A finite MA model is always stationary.",
      answer: "true",
      explanationVi: "Khác AR, MA hữu hạn luôn dừng.",
      evidence: "Contrary to the AR model, the finite MA model is always stationary.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "AIC balances the risk of overfitting with the risk of ____.",
      answer: "underfitting",
      explanationVi: "Cân bằng overfit và underfit.",
      evidence: "balancing the risk of overfitting with the risk of underfitting",
    },
    {
      id: "q4",
      type: "multiple-choice",
      prompt: "What did the diagnostic checking in the CRIX study result in?",
      choices: [
        "An ARIMA(2,0,2) model for the sample period",
        "A random walk model with no parameters",
        "A seasonal ARIMA model for daily data",
        "An ARIMA(0,1,0) model after differencing",
      ],
      answer: 0,
      explanationVi: "Kết quả: ARIMA(2,0,2), sau đó tinh chỉnh thành ARIMA-GARCH.",
      evidence: "the diagnostic checking resulted in an ARIMA(2,0,2) model for the available sample period from Aug 1st, 2014 to April 6th, 2016",
    },
    {
      id: "q5",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "differencing", definition: "removes a trend to make the series stationary" },
        { term: "partial autocorrelation", definition: "correlation with a lag after controlling for shorter lags" },
        { term: "model selection", definition: "choosing among candidate models, e.g. by AIC" },
      ],
      explanationVi: "Ba bước của quy trình Box–Jenkins.",
      evidence: "It contrasts with the autocorrelation function, which does not control for other lags.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "According to AIC, which model has the higher quality?",
      choices: [
        "The model that loses less information",
        "The model with the most parameters",
        "The model with the longest lag length",
        "The model that fits the sample exactly",
      ],
      answer: 0,
      explanationVi: "Mất ít thông tin hơn → chất lượng cao hơn. D là bẫy overfit.",
      evidence: "the less information a model loses, the higher the quality of that model",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The moving-average model is the same concept as the moving average used to smooth data.",
      answer: "false",
      explanationVi: "Hai khái niệm khác nhau dù có điểm giống.",
      evidence: "The moving-average model should not be confused with the moving average, a distinct concept despite some similarities.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, describe the Box–Jenkins steps you would apply to VN30F daily returns.",
      answer:
        "First identify the model by checking stationarity with the ADF test and reading the ACF and PACF, then estimate a few candidate ARIMA models and compare them with AIC. Next check that the residuals look like white noise with a Ljung–Box test, go back and refine the model if they do not, and finally forecast and test the forecasts out of sample.",
      explanationVi: "Đủ bốn bước: nhận dạng → ước lượng → kiểm tra (lặp) → dự báo.",
      evidence: "is an iterative process used to identify, estimate, diagnostic-check, and forecast time series data using Autoregressive Integrated Moving Average (ARIMA) models",
    },
  ],
  glossary: [
    {
      id: "arima",
      term: "ARIMA",
      pos: "noun",
      definitionEn: "Autoregressive integrated moving average: a time series model with AR, differencing and MA parts.",
      meaningVi: "mô hình ARIMA",
      exampleSentence: "This operation generalizes ARMA and corresponds to the \"integrated\" part of ARIMA.",
      kind: "technical",
    },
    {
      id: "seasonal-differencing",
      term: "seasonal differencing",
      pos: "noun",
      definitionEn: "Subtracting the value from one season earlier to remove periodic variation.",
      meaningVi: "sai phân mùa vụ",
      exampleSentence: "Analogously, periodic variation is removed by \"seasonal differencing\".",
      kind: "technical",
    },
    {
      id: "iterative",
      term: "iterative",
      pos: "adjective",
      definitionEn: "Repeated in cycles, each step refining the previous result.",
      meaningVi: "lặp",
      exampleSentence:
        "In time series analysis, the Box-Jenkins method, named after the statisticians George Box and Gwilym Jenkins, is an iterative process used to identify, estimate, diagnostic-check, and forecast time series data using Autoregressive Integrated Moving Average (ARIMA) models.",
      kind: "academic",
    },
    {
      id: "random-shock",
      term: "random shock",
      pos: "noun",
      definitionEn: "An unpredictable error term that hits the series at a point in time.",
      meaningVi: "cú sốc ngẫu nhiên",
      exampleSentence:
        "An MA model expresses the current value of a time series as a linear function of current and past random shocks (error terms) with finite lag length.",
      kind: "technical",
    },
    {
      id: "univariate",
      term: "univariate",
      pos: "adjective",
      definitionEn: "Involving only one variable.",
      meaningVi: "đơn biến",
      exampleSentence: "In time series analysis, the moving-average model (MA model), also called the moving-average process, is a standard approach for modeling univariate time series.",
      kind: "academic",
    },
    {
      id: "partial-autocorrelation",
      term: "partial autocorrelation",
      pos: "noun",
      definitionEn: "The correlation with a given lag after removing the effect of shorter lags.",
      meaningVi: "tự tương quan riêng phần",
      exampleSentence:
        "In time series analysis, the partial autocorrelation function (PACF) gives the partial correlation of a stationary time series with its own lagged values, regressed the values of the time series at all shorter lags.",
      kind: "technical",
    },
    {
      id: "model-selection",
      term: "model selection",
      pos: "noun",
      definitionEn: "Choosing the best model from a set of candidates.",
      meaningVi: "lựa chọn mô hình",
      exampleSentence: "Thus, AIC provides a means for model selection.",
      kind: "academic",
    },
    {
      id: "goodness-of-fit",
      term: "goodness of fit",
      pos: "noun",
      definitionEn: "How closely a model matches the observed data.",
      meaningVi: "độ phù hợp",
      exampleSentence:
        "In estimating the amount of information lost by a model, AIC deals with the trade-off between the goodness of fit of the model and the simplicity of the model, balancing the risk of overfitting with the risk of underfitting.",
      kind: "academic",
    },
    {
      id: "residual",
      term: "residual",
      pos: "noun",
      definitionEn: "The difference between an observed value and the model's fitted value.",
      meaningVi: "phần dư",
      exampleSentence: "The model residuals showed the well known phenomenon of volatility clustering.",
      kind: "technical",
    },
    {
      id: "diagnostic-check",
      term: "diagnostic-check",
      pos: "verb",
      definitionEn: "To test whether a fitted model's assumptions hold, e.g. by examining residuals.",
      meaningVi: "kiểm tra chẩn đoán",
      exampleSentence:
        "In time series analysis, the Box-Jenkins method, named after the statisticians George Box and Gwilym Jenkins, is an iterative process used to identify, estimate, diagnostic-check, and forecast time series data using Autoregressive Integrated Moving Average (ARIMA) models.",
      kind: "technical",
    },
  ],
};
