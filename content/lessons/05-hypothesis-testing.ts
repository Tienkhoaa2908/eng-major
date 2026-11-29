import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-29";

export const lesson05: Lesson = {
  id: "hypothesis-testing",
  number: 5,
  moduleId: "m1",
  title: { en: "Hypothesis testing and p-values", vi: "Kiểm định giả thuyết và p-value" },
  readingSkill: "Cảnh báo, hạn chế",
  objectivesVi: [
    "Mô tả các bước của một kiểm định giả thuyết: H0, thống kê kiểm định, giá trị tới hạn, p-value, mức ý nghĩa.",
    "Diễn giải đúng p-value và tránh các cách hiểu sai phổ biến (theo tuyên bố của ASA).",
    "Dùng t-test một mẫu để kiểm tra lợi suất trung bình của chiến lược có khác 0 không.",
    "Giải thích vì sao thử nhiều chiến lược làm tăng nguy cơ phát hiện giả (data snooping).",
  ],
  prerequisites: ["sampling-clt"],
  readingSkillDetail: {
    explanationVi: `Văn bản khoa học dùng nhiều câu **cảnh báo** để giới hạn cách hiểu một công cụ. Đây thường là thông tin quan trọng nhất cho người làm thực tế.

Tín hiệu cần để ý:

- **Even though / Although X, Y** — X đúng, nhưng Y là điểm cần chú ý.
- **does not measure / does not imply / is not sufficient** — phủ định khả năng của công cụ.
- **frequently misused / misinterpretation is widespread** — cảnh báo lỗi phổ biến.
- **That said, …** — đưa ra quan điểm cân bằng sau một chuỗi phê phán.
- **cannot reject** — không phải "chấp nhận" H0, chỉ là chưa đủ bằng chứng bác bỏ.`,
    examples: [
      "Even though reporting p-values of statistical tests is common practice in academic publications of many quantitative fields, misinterpretation and misuse of p-values is widespread and has been a major topic in mathematics and metascience.",
      "Statistical significance, a key concept in classical statistics, and its primary metric, the p-value, are frequently misused.",
      "As expected, the p-value of 0.017 is not below our threshold of 0.01, so we cannot reject the null hypothesis.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "true-false-not-given",
      prompt: "Guess: a p-value of 0.03 means there is a 3% chance that the null hypothesis is true.",
      answer: "false",
      explanationVi: "Đây là cách hiểu sai phổ biến nhất. p-value giả định H0 đúng rồi hỏi dữ liệu có “lạ” không; nó không phải xác suất H0 đúng.",
      evidence: "p-values do not measure the probability that the studied hypothesis is true",
    },
    {
      id: "w2",
      type: "multiple-choice",
      prompt: "Guess: roughly how many specialized statistical tests are in use?",
      choices: ["About 100", "About 10", "About 1,000", "About 30"],
      answer: 0,
      explanationVi: "Khoảng 100 kiểm định chuyên biệt — nhưng logic chung của chúng giống nhau.",
      evidence: "Roughly 100 specialized statistical tests are in use.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Statistical hypothesis test",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Statistical_hypothesis_test",
        title: "Statistical hypothesis test — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1388377671.",
      },
      text: `A statistical hypothesis test is a method of statistical inference used to decide whether the data provides sufficient evidence to reject a particular hypothesis. A statistical hypothesis test typically involves a calculation of a test statistic. Then a decision is made, either by comparing the test statistic to a critical value or equivalently by evaluating a p-value computed from the test statistic. Roughly 100 specialized statistical tests are in use.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "How is the decision made in a hypothesis test?",
          choices: ["By comparing the test statistic to a critical value, or by evaluating a p-value", "By comparing the sample mean with the population mean directly, without a statistic", "By checking whether the sample is large enough for the chosen statistical test", "By estimating the probability that the null hypothesis is true from the data"],
          answer: 0,
          explanationVi: "Hai cách tương đương: so thống kê với giá trị tới hạn, hoặc so p-value với mức ý nghĩa.",
          evidence: "Then a decision is made, either by comparing the test statistic to a critical value or equivalently by evaluating a p-value computed from the test statistic.",
        },
      ],
    },
    {
      id: "r2",
      title: "p-value",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/P-value",
        title: "p-value — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1387591828.",
      },
      text: `In null-hypothesis significance testing, the p-value is the probability of obtaining test results at least as extreme as the result actually observed, under the assumption that the null hypothesis is correct. A very small p-value means that such an extreme observed outcome would be very unlikely under the null hypothesis. Even though reporting p-values of statistical tests is common practice in academic publications of many quantitative fields, misinterpretation and misuse of p-values is widespread and has been a major topic in mathematics and metascience.

In 2016, the American Statistical Association (ASA) made a formal statement that "p-values do not measure the probability that the studied hypothesis is true, or the probability that the data were produced by random chance alone" and that "a p-value, or statistical significance, does not measure the size of an effect or the importance of a result", and "does not provide a good measure of evidence regarding a model or hypothesis" without "context or other evidence". That said, a 2019 task force by ASA has issued a statement on statistical significance and replicability, concluding with: "p-values and significance tests, when properly applied and interpreted, increase the rigor of the conclusions drawn from data".`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "The 2019 ASA task force concluded that p-values, properly applied and interpreted, increase the rigor of conclusions.",
          answer: "true",
          explanationVi: "Sau phê phán năm 2016, nhóm công tác 2019 đưa ra quan điểm cân bằng: dùng đúng thì p-value có ích.",
          evidence: "p-values and significance tests, when properly applied and interpreted, increase the rigor of the conclusions drawn from data",
        },
      ],
    },
    {
      id: "r3",
      title: "scipy.stats.ttest_1samp — a one-sample t-test",
      level: "B2",
      source: {
        url: "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ttest_1samp.html",
        title: "SciPy API reference — scipy.stats.ttest_1samp",
        author: "SciPy Developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích mô tả, Notes và phần đầu Examples của docstring; bỏ ký hiệu reStructuredText.",
      },
      text: `Calculate the T-test for the mean of ONE group of scores.

This is a test for the null hypothesis that the expected value (mean) of a sample of independent observations a is equal to the given population mean, popmean.

The statistic is calculated as (np.mean(a) - popmean)/se, where se is the standard error. Therefore, the statistic will be positive when the sample mean is greater than the population mean and negative when the sample mean is less than the population mean.

Suppose we wish to test the null hypothesis that the mean of a population is equal to 0.5. We choose a confidence level of 99%; that is, we will reject the null hypothesis in favor of the alternative if the p-value is less than 0.01.

When testing random variates from the standard uniform distribution, which has a mean of 0.5, we expect the data to be consistent with the null hypothesis most of the time.
stats.ttest_1samp(rvs, popmean=0.5)
TtestResult(statistic=2.456308468440, pvalue=0.017628209047638, df=49)
As expected, the p-value of 0.017 is not below our threshold of 0.01, so we cannot reject the null hypothesis.`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "In the example, we reject the null hypothesis if the p-value is less than ____.",
          answer: "0.01",
          accept: [".01", "1%"],
          explanationVi: "Mức tin cậy 99% tương ứng mức ý nghĩa α = 0.01.",
          evidence: "we will reject the null hypothesis in favor of the alternative if the p-value is less than 0.01",
        },
      ],
    },
    {
      id: "r4",
      title: "Reexamining statistical significance and p-values (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2311.13701",
        title: "Reexamining Statistical Significance and P-Values in Nursing Research — arXiv:2311.13701",
        author: "Christopher Holmberg",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Mười câu đầu của abstract.",
      },
      text: `Nurses should rely on the best evidence, but tend to struggle with statistics, impeding research integration into clinical practice. Statistical significance, a key concept in classical statistics, and its primary metric, the p-value, are frequently misused. This topic has been debated in many disciplines but rarely in nursing. The aim is to present key arguments in the debate surrounding the misuse of p-values, discuss their relevance to nursing, and offer recommendations to address them. The literature indicates that the concept of probability in classical statistics is not easily understood, leading to misinterpretations of statistical significance. Much of the critique concerning p-values arises from such misunderstandings and imprecise terminology. Thus, some scholars have argued for the complete abandonment of p-values. Instead of discarding p-values, this article provides a comprehensive account of their historical context and the information they convey. This will clarify why they are widely used yet often misunderstood. The article also offers recommendations for accurate interpretation of statistical significance by incorporating other key metrics. To mitigate publication bias resulting from p-value misuse, pre-registering the analysis plan is recommended.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "Who is this article mainly written for?",
          choices: ["Nurses and nursing researchers", "Medical doctors and clinicians", "Statistics students and teachers", "Journal editors and reviewers"],
          answer: 0,
          explanationVi: "Bối cảnh là ngành điều dưỡng — nhưng vấn đề p-value giống hệt trong tài chính.",
          evidence: "Nurses should rely on the best evidence, but tend to struggle with statistics, impeding research integration into clinical practice.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Khung kiểm định

1. **Giả thuyết không** $H_0$: "không có hiệu ứng" — ví dụ lợi suất kỳ vọng của chiến lược bằng 0.
2. **Giả thuyết đối** $H_1$: lợi suất kỳ vọng khác 0 (hai phía) hoặc lớn hơn 0 (một phía).
3. **Thống kê kiểm định**: một con số đo dữ liệu lệch khỏi $H_0$ bao xa, ví dụ $t = \\dfrac{\\bar x - \\mu_0}{s/\\sqrt n}$.
4. **p-value**: nếu $H_0$ đúng, xác suất thấy thống kê **ít nhất cực đoan như** giá trị quan sát.
5. **Quyết định**: chọn trước mức ý nghĩa $\\alpha$ (thường 0.05); $p < \\alpha$ → bác bỏ $H_0$; ngược lại → **chưa đủ bằng chứng** để bác bỏ (không phải "chứng minh $H_0$ đúng").

| | $H_0$ đúng | $H_0$ sai |
|---|---|---|
| Bác bỏ $H_0$ | **Lỗi loại I** (dương tính giả), xác suất $\\alpha$ | Đúng — xác suất này là **power** |
| Không bác bỏ | Đúng | **Lỗi loại II** (âm tính giả), xác suất $\\beta$ |

## p-value KHÔNG phải là gì (ASA 2016)

- Không phải xác suất $H_0$ đúng.
- Không phải xác suất "kết quả do may mắn".
- Không đo **độ lớn** hay **tầm quan trọng** của hiệu ứng: với dữ liệu đủ lớn, hiệu ứng nhỏ vô nghĩa cũng cho $p$ rất nhỏ. Luôn báo kèm **độ lớn hiệu ứng** và khoảng tin cậy (bài 4).

## Ví dụ có lời giải: t-test cho lợi suất chiến lược

Dùng lại số liệu bài 4: $n = 250$, $\\bar x = 0.08\\%$, $s = 1.5\\%$.

1. $t = \\dfrac{0.08 - 0}{1.5/\\sqrt{250}} \\approx 0.84$.
2. Với 249 bậc tự do, p-value hai phía $\\approx 0.40$.
3. $0.40 > 0.05$ → không bác bỏ $H_0$: chưa có bằng chứng chiến lược có lợi suất dương.

Liên hệ đẹp: $t \\approx SR_{\\text{năm}} \\times \\sqrt{\\text{số năm}}$. Sharpe 0.85 qua 1 năm → $t \\approx 0.85$. Muốn $t \\ge 2$ với Sharpe 0.85, cần khoảng $(2/0.85)^2 \\approx 5.5$ năm dữ liệu.

\`\`\`python
import numpy as np
from scipy import stats
r = np.random.default_rng(1).normal(0.0008, 0.015, 250)
stats.ttest_1samp(r, popmean=0.0)            # hai phía
stats.ttest_1samp(r, 0.0, alternative="greater")  # một phía: H1 là mean > 0
\`\`\`

## Cái bẫy lớn nhất trong quant: thử nhiều lần

Nếu thử 20 chiến lược **vô dụng**, mỗi cái ở mức $\\alpha = 0.05$, xác suất có ít nhất một cái "có ý nghĩa thống kê" là $1 - 0.95^{20} \\approx 64\\%$. Đây là **data snooping / p-hacking** — nguyên nhân hàng đầu khiến backtest đẹp nhưng giao dịch thật thua lỗ. Cách phòng: ghi trước kế hoạch phân tích (**pre-registration**, như paper ở đọc 4 khuyến nghị), hiệu chỉnh kiểm định bội và giữ dữ liệu out-of-sample (bài 57).`,
    en: `## The testing framework

1. **Null hypothesis** $H_0$: "no effect" — e.g. the strategy's expected return is zero.
2. **Alternative hypothesis** $H_1$: the expected return is not zero (two-sided) or is greater than zero (one-sided).
3. **Test statistic**: a number measuring how far the data are from $H_0$, e.g. $t = \\dfrac{\\bar x - \\mu_0}{s/\\sqrt n}$.
4. **p-value**: if $H_0$ is true, the probability of a statistic **at least as extreme as** the observed one.
5. **Decision**: fix a significance level $\\alpha$ in advance (often 0.05); $p < \\alpha$ → reject $H_0$; otherwise → **not enough evidence** to reject it (not "proof that $H_0$ is true").

| | $H_0$ true | $H_0$ false |
|---|---|---|
| Reject $H_0$ | **Type I error** (false positive), probability $\\alpha$ | Correct — this probability is the **power** |
| Do not reject | Correct | **Type II error** (false negative), probability $\\beta$ |

## What a p-value is NOT (ASA 2016)

- Not the probability that $H_0$ is true.
- Not the probability that "the result is due to luck".
- Not a measure of the **size** or **importance** of an effect: with enough data a tiny, meaningless effect gives a very small $p$. Always report the **effect size** and a confidence interval (lesson 4).

## Worked example: a t-test for a strategy's returns

Reuse lesson 4's numbers: $n = 250$, $\\bar x = 0.08\\%$, $s = 1.5\\%$.

1. $t = \\dfrac{0.08 - 0}{1.5/\\sqrt{250}} \\approx 0.84$.
2. With 249 degrees of freedom, the two-sided p-value is $\\approx 0.40$.
3. $0.40 > 0.05$ → do not reject $H_0$: no evidence yet that the strategy earns a positive return.

A neat link: $t \\approx SR_{\\text{annual}} \\times \\sqrt{\\text{years}}$. A Sharpe ratio of 0.85 over 1 year → $t \\approx 0.85$. To reach $t \\ge 2$ with a Sharpe ratio of 0.85 you need about $(2/0.85)^2 \\approx 5.5$ years of data.

\`\`\`python
import numpy as np
from scipy import stats
r = np.random.default_rng(1).normal(0.0008, 0.015, 250)
stats.ttest_1samp(r, popmean=0.0)                 # two-sided
stats.ttest_1samp(r, 0.0, alternative="greater")  # one-sided: H1 is mean > 0
\`\`\`

## The biggest trap in quant: testing many times

If you test 20 **useless** strategies, each at $\\alpha = 0.05$, the probability that at least one looks "statistically significant" is $1 - 0.95^{20} \\approx 64\\%$. This is **data snooping / p-hacking** — the main reason a beautiful backtest loses money in live trading. Defences: write the analysis plan down first (**pre-registration**, as the paper in reading 4 recommends), correct for multiple testing, and keep out-of-sample data (lesson 57).`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Which statement defines the p-value?",
      choices: ["The probability of results at least as extreme as those observed, assuming the null hypothesis is correct", "The probability that the null hypothesis is correct, given the results that were actually observed", "The probability of obtaining exactly the observed results, assuming the alternative hypothesis is true", "The probability that the observed results were produced by random chance alone, without any real effect"],
      answer: 0,
      explanationVi: "p-value được tính khi giả định H0 đúng; hai lựa chọn cuối chính là các cách hiểu sai mà ASA cảnh báo.",
      evidence:
        "the p-value is the probability of obtaining test results at least as extreme as the result actually observed, under the assumption that the null hypothesis is correct",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "According to the 2016 ASA statement, a p-value measures the size of an effect.",
      answer: "false",
      explanationVi: "ASA: p-value không đo độ lớn hay tầm quan trọng của hiệu ứng.",
      evidence: "a p-value, or statistical significance, does not measure the size of an effect or the importance of a result",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "A statistical hypothesis test typically involves the calculation of a test ____.",
      answer: "statistic",
      explanationVi: "Test statistic = thống kê kiểm định (ví dụ t).",
      evidence: "A statistical hypothesis test typically involves a calculation of a test statistic.",
    },
    {
      id: "q4",
      type: "true-false-not-given",
      prompt: "In the SciPy example, the null hypothesis is rejected at the 1% level.",
      answer: "false",
      explanationVi: "p = 0.017 không nhỏ hơn 0.01 nên không bác bỏ H0.",
      evidence: "As expected, the p-value of 0.017 is not below our threshold of 0.01, so we cannot reject the null hypothesis.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "In ttest_1samp, the statistic is negative when…",
      choices: ["the sample mean is less than the population mean", "the sample mean is greater than the population mean", "the p-value is smaller than the significance level", "the sample variance is larger than the population variance"],
      answer: 0,
      explanationVi: "t = (trung bình mẫu − popmean)/se, nên âm khi trung bình mẫu nhỏ hơn.",
      evidence: "negative when the sample mean is less than the population mean",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What does Holmberg recommend to mitigate publication bias?",
      choices: ["Pre-registering the analysis plan", "Lowering the significance level to 0.01", "Publishing only statistically significant results", "Abandoning p-values completely"],
      answer: 0,
      explanationVi: "Đăng ký trước kế hoạch phân tích giúp tránh chọn lọc kết quả đẹp.",
      evidence: "To mitigate publication bias resulting from p-value misuse, pre-registering the analysis plan is recommended.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Holmberg argues that p-values should be abandoned completely.",
      answer: "false",
      explanationVi: "Một số học giả đề nghị bỏ hẳn, nhưng bài viết chọn giải thích và dùng đúng p-value thay vì bỏ.",
      evidence: "Instead of discarding p-values, this article provides a comprehensive account of their historical context and the information they convey.",
    },
  ],
  glossary: [
    {
      id: "null-hypothesis",
      term: "null hypothesis",
      pos: "noun",
      definitionEn: "The default claim of no effect that a test tries to find evidence against.",
      meaningVi: "giả thuyết không (H0)",
      exampleSentence:
        "In null-hypothesis significance testing, the p-value is the probability of obtaining test results at least as extreme as the result actually observed, under the assumption that the null hypothesis is correct.",
      kind: "technical",
    },
    {
      id: "test-statistic",
      term: "test statistic",
      pos: "noun",
      definitionEn: "A number computed from data that measures how far the data are from the null hypothesis.",
      meaningVi: "thống kê kiểm định",
      exampleSentence: "A statistical hypothesis test typically involves a calculation of a test statistic.",
      kind: "technical",
    },
    {
      id: "critical-value",
      term: "critical value",
      pos: "noun",
      definitionEn: "The cut-off that the test statistic must exceed to reject the null hypothesis.",
      meaningVi: "giá trị tới hạn",
      exampleSentence: "Then a decision is made, either by comparing the test statistic to a critical value or equivalently by evaluating a p-value computed from the test statistic.",
      kind: "technical",
    },
    {
      id: "p-value",
      term: "p-value",
      pos: "noun",
      definitionEn: "The probability, assuming the null hypothesis, of a result at least as extreme as the one observed.",
      meaningVi: "giá trị p",
      exampleSentence: "A very small p-value means that such an extreme observed outcome would be very unlikely under the null hypothesis.",
      kind: "technical",
    },
    {
      id: "reject",
      term: "reject",
      pos: "verb",
      definitionEn: "In testing, to decide that the data are inconsistent with the null hypothesis.",
      meaningVi: "bác bỏ",
      exampleSentence: "A statistical hypothesis test is a method of statistical inference used to decide whether the data provides sufficient evidence to reject a particular hypothesis.",
      kind: "academic",
    },
    {
      id: "statistical-significance",
      term: "statistical significance",
      pos: "noun",
      definitionEn: "The status of a result whose p-value is below a chosen threshold.",
      meaningVi: "ý nghĩa thống kê",
      exampleSentence:
        "That said, a 2019 task force by ASA has issued a statement on statistical significance and replicability, concluding with: \"p-values and significance tests, when properly applied and interpreted, increase the rigor of the conclusions drawn from data\".",
      kind: "technical",
    },
    {
      id: "replicability",
      term: "replicability",
      pos: "noun",
      definitionEn: "Whether a study's findings are obtained again when the study is repeated with new data.",
      meaningVi: "khả năng lặp lại (kết quả)",
      exampleSentence:
        "That said, a 2019 task force by ASA has issued a statement on statistical significance and replicability, concluding with: \"p-values and significance tests, when properly applied and interpreted, increase the rigor of the conclusions drawn from data\".",
      kind: "academic",
    },
    {
      id: "threshold",
      term: "threshold",
      pos: "noun",
      definitionEn: "A cut-off value at which a decision changes.",
      meaningVi: "ngưỡng",
      exampleSentence: "As expected, the p-value of 0.017 is not below our threshold of 0.01, so we cannot reject the null hypothesis.",
      kind: "academic",
    },
    {
      id: "misuse",
      term: "misuse",
      pos: "noun",
      definitionEn: "Using something wrongly or for the wrong purpose.",
      meaningVi: "sự lạm dụng, dùng sai",
      exampleSentence:
        "The aim is to present key arguments in the debate surrounding the misuse of p-values, discuss their relevance to nursing, and offer recommendations to address them.",
      kind: "academic",
    },
    {
      id: "publication-bias",
      term: "publication bias",
      pos: "noun",
      definitionEn: "The tendency for significant results to be published more often than null results.",
      meaningVi: "thiên lệch công bố",
      exampleSentence: "To mitigate publication bias resulting from p-value misuse, pre-registering the analysis plan is recommended.",
      kind: "academic",
    },
  ],
};
