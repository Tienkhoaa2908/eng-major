import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-29";

export const lesson04: Lesson = {
  id: "sampling-clt",
  number: 4,
  moduleId: "m1",
  title: { en: "Sampling, the central limit theorem and confidence intervals", vi: "Lấy mẫu, định lý giới hạn trung tâm, khoảng tin cậy" },
  readingSkill: "Hedging",
  objectivesVi: [
    "Phát biểu định lý giới hạn trung tâm và điều kiện của nó (i.i.d., phương sai hữu hạn).",
    "Tính sai số chuẩn của trung bình mẫu và khoảng tin cậy 95%.",
    "Diễn giải đúng khoảng tin cậy theo trường phái tần suất.",
    "Mô tả quy trình bootstrap và dùng nó để đánh giá độ bất định của Sharpe ratio trong backtest.",
  ],
  prerequisites: ["expectation-variance"],
  readingSkillDetail: {
    explanationVi: `**Hedging** là cách người viết học thuật *giảm mức chắc chắn* của câu: họ chỉ khẳng định đúng mức bằng chứng cho phép. Đọc kỹ hedging giúp bạn không hiểu sai một kết quả "gần đúng" thành "luôn đúng".

| Loại | Ví dụ |
|---|---|
| Điều kiện | *under appropriate conditions*, *if the sample size is large enough* |
| Xấp xỉ | *approximately*, *closely approximate*, *roughly* |
| Khả năng | *may*, *can*, *likely*, *would be expected to* |
| Tần suất | *typically*, *rarely*, *often*, *usually* |

Khi dịch, giữ nguyên mức độ: *likely to contain* là "nhiều khả năng chứa", không phải "chứa".`,
    examples: [
      "In probability theory, the central limit theorem (CLT) states that, under appropriate conditions, the distribution of a normalized version of the sample mean converges to a standard normal distribution.",
      "In other words, if the same sampling procedure were repeated 100 times from the same population, approximately 95 of the resulting intervals would be expected to contain the true population mean.",
      "While the 'percentile' method is the most intuitive, it is rarely used in practice.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "true-false-not-given",
      prompt: "Guess: averages of many observations are roughly normally distributed even when the individual observations are not.",
      answer: "true",
      explanationVi: "Đó chính là nội dung định lý giới hạn trung tâm.",
      evidence: "This holds even if the original variables themselves are not normally distributed.",
    },
    {
      id: "w2",
      type: "multiple-choice",
      prompt: "Guess: if you repeat a 95% confidence-interval procedure 100 times, about how many intervals contain the true mean?",
      choices: ["5", "50", "95", "100"],
      answer: 2,
      explanationVi: "Mức tin cậy 95% nói về tần suất dài hạn của phương pháp: khoảng 95/100 khoảng chứa giá trị thật.",
      evidence: "approximately 95 of the resulting intervals would be expected to contain the true population mean",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Central limit theorem",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Central_limit_theorem",
        title: "Central limit theorem — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Đoạn 1, 2, 5, 6 phần mở đầu, revision 1383643841 (lược đoạn lịch sử và công thức).",
      },
      text: `In probability theory, the central limit theorem (CLT) states that, under appropriate conditions, the distribution of a normalized version of the sample mean converges to a standard normal distribution. This holds even if the original variables themselves are not normally distributed. There are several versions of the CLT, each applying in the context of different conditions.

The theorem is a key concept in probability theory because it implies that probabilistic and statistical methods that work for normal distributions can be applicable to many problems involving other types of distributions.

In other words, suppose that a large sample of observations is obtained, each observation being randomly produced in a way that does not depend on the values of the other observations, and the average (arithmetic mean) of the observed values is computed. If this procedure is performed many times, resulting in a collection of observed averages, the central limit theorem says that if the sample size is large enough, the probability distribution of these averages will closely approximate a normal distribution.

The central limit theorem has several variants. In its common form, the random variables must be independent and identically distributed (i.i.d.). This requirement can be weakened; convergence of the mean to the normal distribution also occurs for non-identical distributions or for non-independent observations if they comply with certain conditions.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "In its common form, what does the CLT require of the random variables?",
          choices: ["They are independent and identically distributed", "They are each normally distributed with the same mean", "They are positive and drawn from the same population", "They are discrete and have a finite variance"],
          answer: 0,
          explanationVi: "Dạng phổ biến cần i.i.d.; điều kiện này có thể nới lỏng ở các phiên bản khác.",
          evidence: "In its common form, the random variables must be independent and identically distributed (i.i.d.).",
        },
      ],
    },
    {
      id: "r2",
      title: "Confidence interval",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Confidence_interval",
        title: "Confidence interval — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1388086620.",
      },
      text: `In frequentist inference, a confidence interval (CI) determines lower and upper bounds likely to contain (in repeated sampling) the true value of an unknown statistical parameter, such as a population mean. Rather than reporting a single point estimate, e.g. "the average screen time is 3 hours per day", a confidence interval provides an interval, such as "from 2 hours to 4 hours".

A confidence interval is based on a pre-defined coverage probability, called confidence level, typically 95%. A 95% confidence level does not imply a 95% probability that the true parameter lies within a particular CI calculated from a sample (such interpretation would be associated with the credible interval in Bayesian inference). The confidence level instead reflects the long-run performance of the method used to generate the interval. In other words, if the same sampling procedure were repeated 100 times from the same population, approximately 95 of the resulting intervals would be expected to contain the true population mean. The frequentist approach sees the true population mean as a fixed unknown constant, while the confidence interval is calculated using data from a random sample. Because the sample is random, the interval endpoints are random variables.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "In the frequentist approach, the true population mean is treated as a random variable.",
          answer: "false",
          explanationVi: "Trường phái tần suất coi tham số thật là hằng số cố định chưa biết; cái ngẫu nhiên là hai đầu mút của khoảng.",
          evidence: "The frequentist approach sees the true population mean as a fixed unknown constant",
        },
      ],
    },
    {
      id: "r3",
      title: "scipy.stats.bootstrap — how the percentile interval is built",
      level: "B2",
      source: {
        url: "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html",
        title: "SciPy API reference — scipy.stats.bootstrap",
        author: "SciPy Developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích phần mô tả của docstring; bỏ ký hiệu reStructuredText.",
      },
      text: `Compute a two-sided bootstrap confidence interval of a statistic.

When method is 'percentile' and alternative is 'two-sided', a bootstrap confidence interval is computed according to the following procedure.
1. Resample the data: for each sample in data and for each of n_resamples, take a random sample of the original sample (with replacement) of the same size as the original sample.
2. Compute the bootstrap distribution of the statistic: for each set of resamples, compute the test statistic.
3. Determine the confidence interval: find the interval of the bootstrap distribution that is symmetric about the median and contains confidence_level of the resampled statistic values.

While the 'percentile' method is the most intuitive, it is rarely used in practice. Two more common methods are available, 'basic' ('reverse percentile') and 'BCa' ('bias-corrected and accelerated'); they differ in how step 3 is performed.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "What happens in step 2 of the percentile bootstrap?",
          choices: ["The statistic is computed on every resample to form the bootstrap distribution", "The original sample is resampled with replacement many times to create new samples", "The percentiles of the bootstrap distribution are used as the interval limits", "The statistic is computed once on the original sample to get a point estimate"],
          answer: 0,
          explanationVi: "Mỗi lần lấy lại mẫu ta tính thống kê một lần → được cả một phân phối bootstrap.",
          evidence: "2. Compute the bootstrap distribution of the statistic: for each set of resamples, compute the test statistic.",
        },
      ],
    },
    {
      id: "r4",
      title: "Forecast-to-Fill: alpha in gold futures (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2511.08571",
        title: "Forecast-to-Fill: Benchmark-Neutral Alpha and Billion-Dollar Capacity in Gold Futures (2015-2025) — arXiv:2511.08571",
        author: "Mainak Singha, Jose Aguilera-Toste, Vinayak Lahiri",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Abstract nguyên văn.",
      },
      text: `We test whether simple, interpretable state variables-trend and momentum-can generate durable out-of-sample alpha in one of the world's most liquid assets, gold. Using a rolling 10-year training and 6-month testing walk-forward from 2015 to 2025 (2,793 trading days), we convert a smoothed trend-momentum regime signal into volatility-targeted, friction-aware positions through fractional, impact-adjusted Kelly sizing and ATR-based exits. Out of sample, the strategy delivers a Sharpe ratio of 2.88 and a maximum drawdown of 0.52 percent, net of 0.7 basis-point linear cost and a square-root impact term (gamma = 0.02). A regression on spot-gold returns yields a 43 percent annualized return (CAGR approximately 43 percent) and a 37 percent alpha (Sharpe = 2.88, IR = 2.09) at a 15 percent volatility target with beta approximately 0.03, confirming benchmark-neutral performance. Bootstrap confidence intervals ([2.49, 3.27]) and SPA tests (p = 0.000) confirm statistical significance and robustness to latency, reversal, and cost stress. We conclude that forecast-to-fill engineering-linking transparent signals to executable trades with explicit risk, cost, and impact control-can transform modest predictability into allocator-grade, billion-dollar-scalable alpha.`,
      guided: [
        {
          id: "g4",
          type: "true-false-not-given",
          prompt: "The strategy's results are reported before transaction costs.",
          answer: "false",
          explanationVi: "Kết quả là *net of* (sau khi trừ) chi phí 0.7 điểm cơ bản và tác động giá.",
          evidence: "net of 0.7 basis-point linear cost",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Từ một mẫu tới tổng thể

Ta không bao giờ thấy *toàn bộ* lợi suất tương lai của một chiến lược; ta chỉ có **một mẫu** — vài năm backtest. Câu hỏi cốt lõi của thống kê: *con số tính từ mẫu dao động bao nhiêu nếu ta có một mẫu khác?*

## Định lý giới hạn trung tâm (CLT)

Nếu $X_1, \\dots, X_n$ i.i.d. với trung bình $\\mu$ và phương sai hữu hạn $\\sigma^2$, thì với $n$ đủ lớn:

$$\\bar X_n \\approx N\\!\\left(\\mu, \\frac{\\sigma^2}{n}\\right) \\quad\\Longleftrightarrow\\quad \\frac{\\bar X_n - \\mu}{\\sigma/\\sqrt n} \\xrightarrow{d} N(0, 1)$$

Đại lượng $\\sigma/\\sqrt n$ gọi là **sai số chuẩn** (*standard error*, SE). Muốn SE giảm một nửa, cần **gấp bốn** lượng dữ liệu.

Cẩn thận với tài chính: lợi suất có đuôi dày và biến động thay đổi theo thời gian → không hẳn i.i.d.; CLT vẫn thường dùng được nhưng hội tụ chậm hơn.

## Khoảng tin cậy 95%

$$\\bar x \\pm 1.96\\,\\frac{s}{\\sqrt n}$$

Diễn giải **đúng**: phương pháp này, lặp lại nhiều lần, cho các khoảng chứa $\\mu$ khoảng 95% số lần. Diễn giải **sai**: "có 95% xác suất $\\mu$ nằm trong khoảng [a, b] này" — đó là *credible interval* của Bayes (bài 6).

## Ví dụ có lời giải: chiến lược có thật sự lãi?

Backtest 250 ngày: trung bình lợi suất ngày $\\bar x = 0.08\\%$, độ lệch chuẩn $s = 1.5\\%$.

1. $SE = 1.5 / \\sqrt{250} \\approx 0.095\\%$.
2. CI 95%: $0.08 \\pm 1.96 \\times 0.095 = 0.08 \\pm 0.186$ → $[-0.11\\%, 0.27\\%]$.
3. Khoảng chứa 0 → **chưa đủ bằng chứng** rằng chiến lược có lợi suất kỳ vọng dương.

Sharpe năm hoá: $0.08/1.5 \\times \\sqrt{252} \\approx 0.85$. Với lợi suất i.i.d., sai số chuẩn xấp xỉ của Sharpe năm hoá ước lượng từ $T$ năm dữ liệu là $\\sqrt{(1 + SR^2/2)/T}$ → với $T = 1$: $\\approx 1.17$. Một năm dữ liệu gần như **không nói được gì** về Sharpe!

## Bootstrap: khi không có công thức

Với thống kê phức tạp (Sharpe, max drawdown) ta dùng **bootstrap**: lấy lại mẫu **có hoàn lại** cùng kích thước, tính thống kê, lặp hàng nghìn lần, rồi lấy phân vị 2.5% và 97.5%.

\`\`\`python
import numpy as np
from scipy.stats import bootstrap
r = np.random.default_rng(0).normal(0.0008, 0.015, 250)   # lợi suất ngày mô phỏng
sharpe = lambda x, axis: x.mean(axis=axis) / x.std(axis=axis, ddof=1) * np.sqrt(252)
res = bootstrap((r,), sharpe, n_resamples=5000, method="BCa", random_state=0)
res.confidence_interval
\`\`\`

Lưu ý: bootstrap thường giả định quan sát độc lập. Với chuỗi thời gian có phụ thuộc, dùng **block bootstrap** (lấy lại theo khối liên tiếp).

## Đọc paper: một kết quả "quá đẹp"?

Paper vàng (đọc 4) báo cáo Sharpe 2.88 với CI bootstrap [2.49, 3.27] và p = 0.000. Khi đọc, hãy tự hỏi: CI có tính với block bootstrap không? Có bao nhiêu biến thể chiến lược đã được thử trước khi chọn cái này (bài 57)? Ngôn ngữ hedging ở câu cuối (*can transform*) cũng cho thấy tác giả biết đây là kết quả cần kiểm chứng thêm.`,
    en: `## From one sample to the population

We never see *all* future returns of a strategy; we only have **one sample** — a few years of backtest. The core question of statistics: *how much would a number computed from the sample move if we had another sample?*

## The central limit theorem (CLT)

If $X_1, \\dots, X_n$ are i.i.d. with mean $\\mu$ and finite variance $\\sigma^2$, then for large enough $n$:

$$\\bar X_n \\approx N\\!\\left(\\mu, \\frac{\\sigma^2}{n}\\right) \\quad\\Longleftrightarrow\\quad \\frac{\\bar X_n - \\mu}{\\sigma/\\sqrt n} \\xrightarrow{d} N(0, 1)$$

The quantity $\\sigma/\\sqrt n$ is the **standard error** (SE). To halve the SE you need **four times** as much data.

Caution in finance: returns are heavy-tailed and volatility changes over time → not quite i.i.d.; the CLT is still often usable but converges more slowly.

## The 95% confidence interval

$$\\bar x \\pm 1.96\\,\\frac{s}{\\sqrt n}$$

The **correct** reading: this method, repeated many times, produces intervals that contain $\\mu$ about 95% of the time. The **wrong** reading: "there is a 95% probability that $\\mu$ lies in this interval [a, b]" — that is a Bayesian *credible interval* (lesson 6).

## Worked example: does the strategy really make money?

A 250-day backtest: mean daily return $\\bar x = 0.08\\%$, standard deviation $s = 1.5\\%$.

1. $SE = 1.5 / \\sqrt{250} \\approx 0.095\\%$.
2. 95% CI: $0.08 \\pm 1.96 \\times 0.095 = 0.08 \\pm 0.186$ → $[-0.11\\%, 0.27\\%]$.
3. The interval contains 0 → **not enough evidence** that the expected return is positive.

Annualized Sharpe: $0.08/1.5 \\times \\sqrt{252} \\approx 0.85$. For i.i.d. returns, the approximate standard error of an annualized Sharpe ratio estimated from $T$ years of data is $\\sqrt{(1 + SR^2/2)/T}$ → with $T = 1$: $\\approx 1.17$. One year of data says almost **nothing** about the Sharpe ratio!

## Bootstrap: when there is no formula

For complicated statistics (Sharpe ratio, maximum drawdown) we use the **bootstrap**: resample **with replacement** at the same size, compute the statistic, repeat thousands of times, and take the 2.5% and 97.5% quantiles.

\`\`\`python
import numpy as np
from scipy.stats import bootstrap
r = np.random.default_rng(0).normal(0.0008, 0.015, 250)   # simulated daily returns
sharpe = lambda x, axis: x.mean(axis=axis) / x.std(axis=axis, ddof=1) * np.sqrt(252)
res = bootstrap((r,), sharpe, n_resamples=5000, method="BCa", random_state=0)
res.confidence_interval
\`\`\`

Note: the bootstrap usually assumes independent observations. For dependent time series, use a **block bootstrap** (resample consecutive blocks).

## Reading the paper: a result that looks too good?

The gold paper (reading 4) reports a Sharpe ratio of 2.88 with a bootstrap CI of [2.49, 3.27] and p = 0.000. As you read, ask: was the CI computed with a block bootstrap? How many strategy variants were tried before this one was chosen (lesson 57)? The hedging in the last sentence (*can transform*) also shows the authors know the result needs further confirmation.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Under appropriate conditions, the distribution of the normalized sample mean converges to…",
      choices: ["a standard normal distribution", "the distribution of the original variables", "a uniform distribution on [0, 1]", "a Student's t distribution"],
      answer: 0,
      explanationVi: "Trung bình mẫu chuẩn hoá hội tụ về N(0, 1).",
      evidence: "the distribution of a normalized version of the sample mean converges to a standard normal distribution",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "The CLT only works when the original variables are normally distributed.",
      answer: "false",
      explanationVi: "Điểm mạnh của CLT là không cần dữ liệu gốc phân phối chuẩn.",
      evidence: "This holds even if the original variables themselves are not normally distributed.",
    },
    {
      id: "q3",
      type: "true-false-not-given",
      prompt: "A 95% confidence level means a 95% probability that the true parameter lies inside one particular computed interval.",
      answer: "false",
      explanationVi: "Mức tin cậy nói về hiệu năng dài hạn của phương pháp, không phải xác suất cho một khoảng cụ thể.",
      evidence: "A 95% confidence level does not imply a 95% probability that the true parameter lies within a particular CI calculated from a sample",
    },
    {
      id: "q4",
      type: "cloze",
      prompt: "In the bootstrap, each resample is drawn from the original sample ____ replacement.",
      answer: "with",
      explanationVi: "Có hoàn lại (with replacement): một quan sát có thể được chọn nhiều lần.",
      evidence: "(with replacement)",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "Which bootstrap method does the SciPy documentation say is rarely used in practice?",
      choices: ["percentile", "basic", "BCa", "bootstrap-t"],
      answer: 0,
      explanationVi: "Percentile trực quan nhất nhưng hiếm dùng; basic và BCa phổ biến hơn.",
      evidence: "While the 'percentile' method is the most intuitive, it is rarely used in practice.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "Which bootstrap confidence interval does the gold-futures paper report?",
      choices: ["[0.7, 2.88]", "[2.49, 3.27]", "[0.03, 0.52]", "[15, 43]"],
      answer: 1,
      explanationVi: "Khoảng tin cậy bootstrap của Sharpe là [2.49, 3.27].",
      evidence: "Bootstrap confidence intervals ([2.49, 3.27])",
    },
    {
      id: "q7",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "point estimate", definition: "a single number used as a guess for a parameter" },
        { term: "confidence interval", definition: "a range of plausible values for a parameter" },
        { term: "confidence level", definition: "the long-run coverage rate of the method, such as 95%" },
      ],
      explanationVi: "Ước lượng điểm: một số. Khoảng tin cậy: một khoảng. Mức tin cậy: tỷ lệ bao phủ dài hạn.",
      evidence: "Rather than reporting a single point estimate",
    },
  ],
  glossary: [
    {
      id: "central-limit-theorem",
      term: "central limit theorem",
      pos: "noun",
      definitionEn: "The result that sample means are approximately normally distributed for large samples.",
      meaningVi: "định lý giới hạn trung tâm",
      exampleSentence:
        "In probability theory, the central limit theorem (CLT) states that, under appropriate conditions, the distribution of a normalized version of the sample mean converges to a standard normal distribution.",
      kind: "technical",
    },
    {
      id: "sample-mean",
      term: "sample mean",
      pos: "noun",
      definitionEn: "The average of the observed values in a sample.",
      meaningVi: "trung bình mẫu",
      exampleSentence:
        "In probability theory, the central limit theorem (CLT) states that, under appropriate conditions, the distribution of a normalized version of the sample mean converges to a standard normal distribution.",
      kind: "technical",
    },
    {
      id: "converge",
      term: "converge",
      pos: "verb",
      definitionEn: "To approach a limit as something (such as sample size) grows.",
      meaningVi: "hội tụ",
      exampleSentence:
        "In probability theory, the central limit theorem (CLT) states that, under appropriate conditions, the distribution of a normalized version of the sample mean converges to a standard normal distribution.",
      kind: "academic",
    },
    {
      id: "identically-distributed",
      term: "identically distributed",
      pos: "phrase",
      definitionEn: "Having the same probability distribution.",
      meaningVi: "cùng phân phối",
      exampleSentence: "In its common form, the random variables must be independent and identically distributed (i.i.d.).",
      kind: "technical",
    },
    {
      id: "confidence-interval",
      term: "confidence interval",
      pos: "noun",
      definitionEn: "An interval produced by a method that contains the true parameter in a stated share of repeated samples.",
      meaningVi: "khoảng tin cậy",
      exampleSentence:
        "In frequentist inference, a confidence interval (CI) determines lower and upper bounds likely to contain (in repeated sampling) the true value of an unknown statistical parameter, such as a population mean.",
      kind: "technical",
    },
    {
      id: "point-estimate",
      term: "point estimate",
      pos: "noun",
      definitionEn: "A single value used as the best guess of an unknown parameter.",
      meaningVi: "ước lượng điểm",
      exampleSentence:
        "Rather than reporting a single point estimate, e.g. \"the average screen time is 3 hours per day\", a confidence interval provides an interval, such as \"from 2 hours to 4 hours\".",
      kind: "technical",
    },
    {
      id: "confidence-level",
      term: "confidence level",
      pos: "noun",
      definitionEn: "The long-run share of intervals from the method that contain the true value.",
      meaningVi: "mức tin cậy",
      exampleSentence: "A confidence interval is based on a pre-defined coverage probability, called confidence level, typically 95%.",
      kind: "technical",
    },
    {
      id: "resample",
      term: "resample",
      pos: "verb",
      definitionEn: "To draw new samples from the observed data, as in the bootstrap.",
      meaningVi: "lấy mẫu lại",
      exampleSentence:
        "1. Resample the data: for each sample in data and for each of n_resamples, take a random sample of the original sample (with replacement) of the same size as the original sample.",
      kind: "technical",
    },
    {
      id: "with-replacement",
      term: "with replacement",
      pos: "phrase",
      definitionEn: "Sampling in which a chosen item is put back and can be chosen again.",
      meaningVi: "có hoàn lại",
      exampleSentence:
        "1. Resample the data: for each sample in data and for each of n_resamples, take a random sample of the original sample (with replacement) of the same size as the original sample.",
      kind: "technical",
    },
    {
      id: "out-of-sample",
      term: "out-of-sample",
      pos: "adjective",
      definitionEn: "Measured on data that was not used to build or tune the model.",
      meaningVi: "ngoài mẫu",
      exampleSentence:
        "We test whether simple, interpretable state variables-trend and momentum-can generate durable out-of-sample alpha in one of the world's most liquid assets, gold.",
      kind: "technical",
    },
  ],
};
