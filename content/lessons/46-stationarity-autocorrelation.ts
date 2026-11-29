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

export const lesson46: Lesson = {
  id: "stationarity-autocorrelation",
  number: 46,
  moduleId: "m9",
  title: { en: "Time series: stationarity and autocorrelation", vi: "Chuỗi thời gian: tính dừng, tự tương quan" },
  readingSkill: "Định nghĩa có điều kiện",
  objectivesVi: [
    "Định nghĩa chuỗi dừng; phân biệt chuỗi có nghiệm đơn vị (unit root) với chuỗi dừng quanh xu hướng.",
    "Tính hệ số tự tương quan bậc 1 và thống kê Ljung–Box từ số liệu nhỏ.",
    "Đọc kết quả kiểm định ADF: giả thuyết gốc là gì, thống kê âm hơn nghĩa là gì.",
    "Đọc định nghĩa có điều kiện: if … then …, unless, only when, depends on.",
  ],
  prerequisites: ["hypothesis-testing", "brownian-motion-ito", "returns-compounding"],
  readingSkillDetail: {
    explanationVi: `Định nghĩa trong thống kê chuỗi thời gian thường **có điều kiện**: một khái niệm chỉ đúng khi một điều kiện được thoả. Bỏ qua điều kiện là sai nghĩa.

| Tín hiệu | Ví dụ rút gọn | Cách đọc |
|---|---|---|
| **contains X if …** | contains a unit root if 1 is a solution | X xảy ra **khi và chỉ khi** điều kiện đúng |
| **If …, then …; otherwise …** | If the other roots lie inside the unit circle, then the first difference will be stationary; otherwise … | hai nhánh — đề hay hỏi nhánh "otherwise" |
| **If there are d …, … d times** | d unit roots → differenced d times | điều kiện định lượng |
| **depends on** | The alternative hypothesis depends on which version … | không có một đáp án duy nhất |

Mẹo: khi đọc định nghĩa, gạch dưới **if / otherwise / depends on** và tự hỏi "nếu điều kiện **không** đúng thì sao?".`,
    examples: [
      "A linear stochastic process contains a unit root if 1 is a solution to its characteristic equation.",
      "If there are d unit roots, the process will have to be differenced d times in order to make it stationary.",
      "The alternative hypothesis depends on which version of the test is used, but is usually stationarity or trend-stationarity.",
      "If the other roots of the characteristic equation lie inside the unit circle—that is, have a modulus (absolute value) less than one—then the first difference of the process will be stationary; otherwise, the process will need to be differenced multiple times to become stationary.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does it mean for a time series to be stationary?",
      choices: [
        "Its statistical properties, like mean and variance, stay the same over time",
        "Its values never change from one period to the next",
        "Its values always rise steadily along a fixed trend",
        "Its future values can be predicted without any error",
      ],
      answer: 0,
      explanationVi: "Dừng = tính chất thống kê không đổi theo thời gian, không phải giá trị không đổi.",
      evidence: "is a stochastic process whose statistical properties, such as mean and variance, do not change over time",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: autocorrelation measures how a series is correlated with a delayed copy of itself.",
      answer: "true",
      explanationVi: "Tự tương quan = tương quan giữa chuỗi và chính nó bị trễ.",
      evidence: "Autocorrelation, sometimes known as serial correlation in the discrete time case, measures the correlation of a signal with a delayed copy of itself.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Stationary process",
      level: "C1",
      source: wiki("Stationary process", "Stationary_process", 1372425643, "; trích hai đoạn đầu"),
      text: `In mathematics and statistics, a stationary process (also called a strict/strictly stationary process or strong/strongly stationary process) is a stochastic process whose statistical properties, such as mean and variance, do not change over time. More formally, the joint probability distribution of the process remains the same when shifted in time. This implies that the process is statistically consistent across different time periods. Because many statistical procedures in time series analysis assume stationarity, non-stationary data are frequently transformed to achieve stationarity before analysis.

A common cause of non-stationarity is a trend in the mean, which can be due to either a unit root or a deterministic trend. In the case of a unit root, stochastic shocks have permanent effects, and the process is not mean-reverting. With a deterministic trend, the process is called trend-stationary, and shocks have only transitory effects, with the variable tending towards a deterministically evolving mean. A trend-stationary process is not strictly stationary but can be made stationary by removing the trend. Similarly, processes with unit roots can be made stationary through differencing.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "How do shocks behave in a process with a unit root?",
          choices: [
            "They have permanent effects and the process is not mean-reverting",
            "They have only transitory effects and then fade away",
            "They push the variable back towards a deterministic mean",
            "They disappear once the trend is removed from the data",
          ],
          answer: 0,
          explanationVi: "Unit root: cú sốc vĩnh viễn. B, C, D mô tả chuỗi dừng quanh xu hướng — đảo quan hệ.",
          evidence: "In the case of a unit root, stochastic shocks have permanent effects, and the process is not mean-reverting.",
        },
      ],
    },
    {
      id: "r2",
      title: "Autocorrelation",
      level: "B2",
      source: wiki("Autocorrelation", "Autocorrelation", 1386169009),
      text: `Autocorrelation, sometimes known as serial correlation in the discrete time case, measures the correlation of a signal with a delayed copy of itself. Essentially, it quantifies the similarity between observations of a random variable at different points in its domain (commonly, time, as in temporal correlation). The analysis of autocorrelation is a mathematical tool for identifying repeating patterns or hidden periodicities within a signal obscured by noise. Autocorrelation is widely used in signal processing, time domain and time series analysis to understand the behavior of data over time.

Different fields of study define autocorrelation differently, and not all of these definitions are equivalent. In some fields, the term is used interchangeably with autocovariance.

Various time series models incorporate autocorrelation, such as unit root processes, trend-stationary processes, autoregressive processes, and moving average processes.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "All fields of study use exactly the same definition of autocorrelation.",
          answer: "false",
          explanationVi: "Các ngành định nghĩa khác nhau, không phải định nghĩa nào cũng tương đương.",
          evidence: "Different fields of study define autocorrelation differently, and not all of these definitions are equivalent.",
        },
      ],
    },
    {
      id: "r3",
      title: "Unit root",
      level: "C1",
      source: wiki("Unit root", "Unit_root", 1374374982, "; trích ba đoạn đầu"),
      text: `In probability theory and statistics, a unit root is a property of certain stochastic processes (such as a random walk) that can create challenges for statistical inference in time series models. A linear stochastic process contains a unit root if 1 is a solution to its characteristic equation. Processes with a unit root are non-stationary, because they do not necessarily exhibit a deterministic trend.

If the other roots of the characteristic equation lie inside the unit circle—that is, have a modulus (absolute value) less than one—then the first difference of the process will be stationary; otherwise, the process will need to be differenced multiple times to become stationary. If there are d unit roots, the process will have to be differenced d times in order to make it stationary. Due to this characteristic, unit root processes are also called difference stationary.

Unit root processes may sometimes be confused with trend-stationary processes; while they share many properties, they are different in many aspects. It is possible for a time series to be non-stationary, yet have no unit root and be trend-stationary. In both unit root and trend-stationary processes, the mean can be growing or decreasing over time; however, in the presence of a shock, trend-stationary processes are mean-reverting (i.e. transitory, the time series will converge again towards the growing mean, which was not affected by the shock) while unit-root processes have a permanent impact on the mean (i.e. no convergence over time).`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "Because they become stationary after differencing, unit root processes are also called difference ____.",
          answer: "stationary",
          explanationVi: "Lấy sai phân thì thành dừng → 'difference stationary'.",
          evidence: "Due to this characteristic, unit root processes are also called difference stationary.",
        },
      ],
    },
    {
      id: "r4",
      title: "Augmented Dickey–Fuller test",
      level: "C1",
      source: wiki("Augmented Dickey–Fuller test", "Augmented_Dickey%E2%80%93Fuller_test", 1383105581),
      text: `In statistics, an augmented Dickey–Fuller test (ADF) tests the null hypothesis that a unit root is present in a time series sample. The alternative hypothesis depends on which version of the test is used, but is usually stationarity or trend-stationarity. It is an augmented version of the Dickey–Fuller test for a larger and more complicated set of time series models.

The augmented Dickey–Fuller (ADF) statistic, used in the test, is a negative number. The more negative it is, the stronger the rejection of the hypothesis that there is a unit root at some level of confidence.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What is the null hypothesis of the ADF test?",
          choices: [
            "A unit root is present in the series",
            "The series is stationary around a trend",
            "The series has no autocorrelation at any lag",
            "The series follows a normal distribution",
          ],
          answer: 0,
          explanationVi: "H0 của ADF: có unit root (không dừng). B là giả thuyết đối thường gặp — bẫy đảo.",
          evidence: "an augmented Dickey–Fuller test (ADF) tests the null hypothesis that a unit root is present in a time series sample",
        },
      ],
    },
    {
      id: "r5",
      title: "Ljung–Box test",
      level: "C1",
      source: wiki("Ljung–Box test", "Ljung%E2%80%93Box_test", 1322912568, "; trích đoạn 1 và 3"),
      text: `The Ljung–Box test (named for Greta M. Ljung and George E. P. Box) is a type of statistical test of whether any of a group of autocorrelations of a time series are different from zero. Instead of testing randomness at each distinct lag, it tests the "overall" randomness based on a number of lags, and is therefore a portmanteau test.

The Ljung–Box test is widely applied in econometrics and other applications of time series analysis. A similar assessment can be also carried out with the Breusch–Godfrey test and the Durbin–Watson test.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "Why is the Ljung–Box test called a portmanteau test?",
          choices: [
            "It tests overall randomness across a number of lags together",
            "It tests the randomness at each distinct lag separately",
            "It was designed only for econometrics applications",
            "It replaces the Durbin–Watson test in every case",
          ],
          answer: 0,
          explanationVi: "Portmanteau = gộp nhiều độ trễ vào một kiểm định. B là cách nó KHÔNG làm.",
          evidence: "Instead of testing randomness at each distinct lag, it tests the \"overall\" randomness based on a number of lags, and is therefore a portmanteau test.",
        },
      ],
    },
    {
      id: "r6",
      title: "Time series analysis in statsmodels",
      level: "C1",
      source: {
        url: "https://www.statsmodels.org/stable/tsa.html",
        title: "Time Series analysis tsa — statsmodels documentation",
        author: "statsmodels developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích docs/source/tsa.rst trong repo statsmodels/statsmodels (BSD-3-Clause): hai đoạn đầu; bỏ vai trò :mod:.",
      },
      text: `statsmodels.tsa contains model classes and functions that are useful for time series analysis. Basic models include univariate autoregressive models (AR), vector autoregressive models (VAR) and univariate autoregressive moving average models (ARMA). Non-linear models include Markov switching dynamic regression and autoregression. It also includes descriptive statistics for time series, for example autocorrelation, partial autocorrelation function and periodogram, as well as the corresponding theoretical properties of ARMA or related processes. It also includes methods to work with autoregressive and moving average lag-polynomials. Additionally, related statistical tests and some useful helper functions are available.

Estimation is either done by exact Maximum Likelihood (using the Kalman filter or the innovations algorithm), by conditional Maximum Likelihood or least-squares (using regressions, for example in AutoReg), or by other regression-based and moment-based estimators such as Hannan-Rissanen and Yule-Walker.`,
      guided: [
        {
          id: "g6",
          type: "true-false-not-given",
          prompt: "statsmodels.tsa includes descriptive statistics such as the partial autocorrelation function.",
          answer: "true",
          explanationVi: "Có: autocorrelation, PACF, periodogram.",
          evidence: "It also includes descriptive statistics for time series, for example autocorrelation, partial autocorrelation function and periodogram",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Vì sao cần tính dừng

Hầu hết công cụ thống kê (hồi quy, dự báo ARIMA, khoảng tin cậy) giả định chuỗi **dừng**: trung bình, phương sai và tự hiệp phương sai không đổi theo thời gian. Giá cổ phiếu và giá VN30F **không dừng** (gần như bước ngẫu nhiên, bài 44); **lợi suất** thì gần dừng. Vì vậy ta mô hình hoá lợi suất, không phải giá.

| | Có unit root | Dừng quanh xu hướng |
|---|---|---|
| Cú sốc | vĩnh viễn | tạm thời |
| Quay về trung bình | không | có (về đường xu hướng) |
| Cách làm cho dừng | lấy sai phân $\\Delta y_t = y_t - y_{t-1}$ | trừ xu hướng |
| Ví dụ | giá cổ phiếu | sản lượng có xu hướng tuyến tính |

## Tự tương quan

$$\\rho_k = \\frac{\\sum_{t}(y_t-\\bar y)(y_{t+k}-\\bar y)}{\\sum_t (y_t-\\bar y)^2}$$

**Ví dụ có lời giải 1.** Chuỗi $2, 4, 3, 5, 4, 6$: $\\bar y = 4$, độ lệch $-2, 0, -1, 1, 0, 2$, tổng bình phương $10$. Tích trễ 1: $0 + 0 - 1 + 0 + 0 = -1$ → $\\rho_1 = -0.1$: gần như không tự tương quan bậc 1.

## Ljung–Box: kiểm định gộp

$$Q = n(n+2)\\sum_{k=1}^{h}\\frac{\\hat\\rho_k^2}{n-k} \\sim \\chi^2_h \\text{ dưới } H_0$$

**Ví dụ có lời giải 2.** $n = 250$ ngày, $\\hat\\rho_1 = 0.15$, $\\hat\\rho_2 = 0.05$, $h = 2$: $Q = 250 \\cdot 252 \\cdot (0.0225/249 + 0.0025/248) \\approx 6.33 > 5.99$ (ngưỡng $\\chi^2_2$ ở 5%) → bác bỏ "không tự tương quan".

## ADF: kiểm định nghiệm đơn vị

- $H_0$: **có** unit root (không dừng). $H_1$: dừng (hoặc dừng quanh xu hướng).
- Thống kê **càng âm** → bác bỏ $H_0$ càng mạnh.
- Ngưỡng 5% (có hằng số) ≈ $-2.86$. Giá VN30F thường cho ADF ≈ $-1.5$ (không bác bỏ); lợi suất cho ≈ $-15$ (bác bỏ mạnh → dừng).

\`\`\`python
import numpy as np
from statsmodels.tsa.stattools import adfuller, acf
from statsmodels.stats.diagnostic import acorr_ljungbox
rng = np.random.default_rng(0)
price = 1200 + np.cumsum(rng.normal(0, 10, 1000))   # giống giá VN30F: bước ngẫu nhiên
ret = np.diff(np.log(price))
print(adfuller(price)[0:2])    # thống kê gần 0, p lớn → không dừng
print(adfuller(ret)[0:2])      # rất âm, p ≈ 0 → dừng
print(acf(ret, nlags=5))
print(acorr_ljungbox(ret, lags=[10]))
\`\`\`

## Liên hệ dự án VN30F

Trước khi mô hình hoá: (1) chạy ADF cho giá và lợi suất; (2) xem ACF của lợi suất (thường gần 0) và ACF của **bình phương** lợi suất (thường dương — volatility clustering, bài 48); (3) Ljung–Box trên phần dư của mô hình — phần dư tốt phải giống nhiễu trắng.`,
    en: `## Why stationarity matters

Most statistical tools (regression, ARIMA forecasting, confidence intervals) assume the series is **stationary**: its mean, variance and autocovariance do not change over time. Stock prices and VN30F futures prices are **not stationary** (close to a random walk, lesson 44); **returns** are close to stationary. That is why we model returns, not prices.

| | Unit root | Trend-stationary |
|---|---|---|
| Shocks | permanent | transitory |
| Mean reversion | no | yes (to the trend line) |
| Making it stationary | difference $\\Delta y_t = y_t - y_{t-1}$ | remove the trend |
| Example | a stock price | output with a linear trend |

## Autocorrelation

$$\\rho_k = \\frac{\\sum_{t}(y_t-\\bar y)(y_{t+k}-\\bar y)}{\\sum_t (y_t-\\bar y)^2}$$

**Worked example 1.** The series $2, 4, 3, 5, 4, 6$: $\\bar y = 4$, deviations $-2, 0, -1, 1, 0, 2$, sum of squares $10$. Lag-1 products: $0 + 0 - 1 + 0 + 0 = -1$ → $\\rho_1 = -0.1$: almost no lag-1 autocorrelation.

## Ljung–Box: a joint test

$$Q = n(n+2)\\sum_{k=1}^{h}\\frac{\\hat\\rho_k^2}{n-k} \\sim \\chi^2_h \\text{ under } H_0$$

**Worked example 2.** $n = 250$ days, $\\hat\\rho_1 = 0.15$, $\\hat\\rho_2 = 0.05$, $h = 2$: $Q = 250 \\cdot 252 \\cdot (0.0225/249 + 0.0025/248) \\approx 6.33 > 5.99$ (the 5% $\\chi^2_2$ critical value) → reject "no autocorrelation".

## ADF: testing for a unit root

- $H_0$: a unit root **is** present (non-stationary). $H_1$: stationary (or trend-stationary).
- The **more negative** the statistic, the stronger the rejection of $H_0$.
- The 5% critical value (with a constant) ≈ $-2.86$. VN30F prices typically give ADF ≈ $-1.5$ (no rejection); returns give ≈ $-15$ (strong rejection → stationary).

\`\`\`python
import numpy as np
from statsmodels.tsa.stattools import adfuller, acf
from statsmodels.stats.diagnostic import acorr_ljungbox
rng = np.random.default_rng(0)
price = 1200 + np.cumsum(rng.normal(0, 10, 1000))   # like a VN30F price: a random walk
ret = np.diff(np.log(price))
print(adfuller(price)[0:2])    # statistic near 0, large p → non-stationary
print(adfuller(ret)[0:2])      # very negative, p ≈ 0 → stationary
print(acf(ret, nlags=5))
print(acorr_ljungbox(ret, lags=[10]))
\`\`\`

## Link to the VN30F project

Before modelling: (1) run ADF on prices and on returns; (2) look at the ACF of returns (usually near 0) and the ACF of **squared** returns (usually positive — volatility clustering, lesson 48); (3) run Ljung–Box on the model residuals — good residuals should look like white noise.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "How can a trend-stationary process be made stationary?",
      choices: [
        "By removing the trend from the series",
        "By differencing it d times in a row",
        "By adding more lags to the ADF test",
        "By switching to a unit root model instead",
      ],
      answer: 0,
      explanationVi: "Dừng quanh xu hướng → trừ xu hướng. Sai phân là cách cho chuỗi unit root — nhầm đối tượng.",
      evidence: "A trend-stationary process is not strictly stationary but can be made stationary by removing the trend.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "A time series can be non-stationary without having a unit root.",
      answer: "true",
      explanationVi: "Có thể không dừng nhưng dừng quanh xu hướng, không có unit root.",
      evidence: "It is possible for a time series to be non-stationary, yet have no unit root and be trend-stationary.",
    },
    {
      id: "q3",
      type: "true-false-not-given",
      prompt: "A less negative ADF statistic gives stronger evidence against a unit root.",
      answer: "false",
      explanationVi: "Ngược lại: càng ÂM càng bác bỏ mạnh.",
      evidence: "The more negative it is, the stronger the rejection of the hypothesis that there is a unit root at some level of confidence.",
    },
    {
      id: "q4",
      type: "cloze",
      prompt: "If there are d unit roots, the process will have to be ____ d times in order to make it stationary.",
      answer: "differenced",
      explanationVi: "d nghiệm đơn vị → lấy sai phân d lần (chữ d trong ARIMA(p,d,q), bài 47).",
      evidence: "If there are d unit roots, the process will have to be differenced d times in order to make it stationary.",
    },
    {
      id: "q5",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "unit root", definition: "makes shocks permanent; removed by differencing" },
        { term: "trend-stationary", definition: "stationary after removing a deterministic trend" },
        { term: "portmanteau test", definition: "tests several lags together rather than one by one" },
      ],
      explanationVi: "Ba khái niệm cốt lõi của bài.",
      evidence: "Similarly, processes with unit roots can be made stationary through differencing.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "Why are non-stationary data often transformed before analysis?",
      choices: [
        "Many statistical procedures in time series analysis assume stationarity",
        "Non-stationary data cannot be stored in standard software",
        "Transformed data always produce more profitable forecasts",
        "Stationary data never contain any autocorrelation at all",
      ],
      answer: 0,
      explanationVi: "Lý do: nhiều thủ tục thống kê giả định tính dừng. C phóng đại; D sai — chuỗi dừng vẫn có thể tự tương quan.",
      evidence: "Because many statistical procedures in time series analysis assume stationarity, non-stationary data are frequently transformed to achieve stationarity before analysis.",
    },
    {
      id: "q7",
      type: "multiple-choice",
      prompt: "Which estimation method does the statsmodels text list as using the Kalman filter?",
      choices: [
        "Exact Maximum Likelihood",
        "Conditional least-squares",
        "Yule-Walker estimation",
        "Hannan-Rissanen estimation",
      ],
      answer: 0,
      explanationVi: "Kalman filter / innovations algorithm → exact ML.",
      evidence: "Estimation is either done by exact Maximum Likelihood (using the Kalman filter or the innovations algorithm)",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain why we usually model VN30F returns instead of prices, and which test checks this.",
      answer:
        "Prices behave like a random walk with a unit root, so shocks are permanent and the series is not stationary, while returns are the first difference of log prices and are close to stationary. The augmented Dickey–Fuller test checks this: its null hypothesis is a unit root, and a very negative statistic rejects it.",
      explanationVi: "Đủ ý: giá có unit root, lợi suất = sai phân → dừng; ADF với H0 = unit root.",
      evidence: "Similarly, processes with unit roots can be made stationary through differencing.",
    },
  ],
  glossary: [
    {
      id: "stationary-process",
      term: "stationary process",
      pos: "noun",
      definitionEn: "A random process whose statistical properties do not change over time.",
      meaningVi: "quá trình dừng",
      exampleSentence:
        "In mathematics and statistics, a stationary process (also called a strict/strictly stationary process or strong/strongly stationary process) is a stochastic process whose statistical properties, such as mean and variance, do not change over time.",
      kind: "technical",
    },
    {
      id: "unit-root",
      term: "unit root",
      pos: "noun",
      definitionEn: "A property of a process, such as a random walk, that makes shocks permanent.",
      meaningVi: "nghiệm đơn vị",
      exampleSentence: "Processes with a unit root are non-stationary, because they do not necessarily exhibit a deterministic trend.",
      kind: "technical",
    },
    {
      id: "trend-stationary",
      term: "trend-stationary",
      pos: "adjective",
      definitionEn: "Stationary once a deterministic trend is removed.",
      meaningVi: "dừng quanh xu hướng",
      exampleSentence: "With a deterministic trend, the process is called trend-stationary, and shocks have only transitory effects, with the variable tending towards a deterministically evolving mean.",
      kind: "technical",
    },
    {
      id: "differencing",
      term: "differencing",
      pos: "noun",
      definitionEn: "Replacing a series with the changes between consecutive values.",
      meaningVi: "lấy sai phân",
      exampleSentence: "Similarly, processes with unit roots can be made stationary through differencing.",
      kind: "technical",
    },
    {
      id: "mean-reverting",
      term: "mean-reverting",
      pos: "adjective",
      definitionEn: "Tending to return to an average level after a shock.",
      meaningVi: "quay về trung bình",
      exampleSentence: "In the case of a unit root, stochastic shocks have permanent effects, and the process is not mean-reverting.",
      kind: "technical",
    },
    {
      id: "autocorrelation",
      term: "autocorrelation",
      pos: "noun",
      definitionEn: "The correlation of a series with a lagged copy of itself.",
      meaningVi: "tự tương quan",
      exampleSentence: "Autocorrelation is widely used in signal processing, time domain and time series analysis to understand the behavior of data over time.",
      kind: "technical",
    },
    {
      id: "serial-correlation",
      term: "serial correlation",
      pos: "noun",
      definitionEn: "Another name for autocorrelation in discrete time.",
      meaningVi: "tương quan chuỗi",
      exampleSentence:
        "Autocorrelation, sometimes known as serial correlation in the discrete time case, measures the correlation of a signal with a delayed copy of itself.",
      kind: "technical",
    },
    {
      id: "null-hypothesis",
      term: "null hypothesis",
      pos: "noun",
      definitionEn: "The default claim a statistical test tries to reject.",
      meaningVi: "giả thuyết gốc (H0)",
      exampleSentence:
        "In statistics, an augmented Dickey–Fuller test (ADF) tests the null hypothesis that a unit root is present in a time series sample.",
      kind: "academic",
    },
    {
      id: "transitory",
      term: "transitory",
      pos: "adjective",
      definitionEn: "Lasting only a short time; temporary.",
      meaningVi: "tạm thời",
      exampleSentence: "With a deterministic trend, the process is called trend-stationary, and shocks have only transitory effects, with the variable tending towards a deterministically evolving mean.",
      kind: "academic",
    },
    {
      id: "portmanteau-test",
      term: "portmanteau test",
      pos: "noun",
      definitionEn: "A test that checks several lags or conditions jointly.",
      meaningVi: "kiểm định gộp",
      exampleSentence:
        "Instead of testing randomness at each distinct lag, it tests the \"overall\" randomness based on a number of lags, and is therefore a portmanteau test.",
      kind: "technical",
    },
  ],
};
