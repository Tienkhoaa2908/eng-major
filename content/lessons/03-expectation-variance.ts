import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-29";

export const lesson03: Lesson = {
  id: "expectation-variance",
  number: 3,
  moduleId: "m1",
  title: { en: "Expectation, variance, covariance and correlation", vi: "Kỳ vọng, phương sai, hiệp phương sai, tương quan" },
  readingSkill: "So sánh – đối lập",
  objectivesVi: [
    "Định nghĩa và tính kỳ vọng, phương sai, độ lệch chuẩn, hiệp phương sai, hệ số tương quan.",
    "Phân biệt phương sai tổng thể và phương sai mẫu (hiệu chỉnh Bessel, tham số ddof).",
    "Tính độ lệch chuẩn của danh mục hai tài sản và giải thích vì sao đa dạng hoá giảm rủi ro.",
    "Giải thích vì sao tương quan không suy ra nhân quả và không tương quan không có nghĩa là độc lập.",
  ],
  prerequisites: ["random-variables"],
  readingSkillDetail: {
    explanationVi: `Văn bản kỹ thuật hay **so sánh hai khái niệm gần nhau** để làm rõ từng cái. Các tín hiệu cần để ý:

- **unlike X, Y …** — Y khác X ở điểm sau đó.
- **X is not the same as Y** — cảnh báo hai khái niệm hay bị nhầm.
- **…, but … / however …** — đảo chiều lập luận.
- **while / whereas** — đặt hai vế song song để đối chiếu.
- **differently**, **in contrast**, **on the other hand**.

Khi gặp tín hiệu đối lập, hãy viết nhanh hai cột "X | Y" — đó thường chính là ý bài kiểm tra sẽ hỏi.`,
    examples: [
      "A disadvantage of the variance for practical applications is that, unlike the standard deviation, its units differ from the random variable, which is why the standard deviation is more commonly reported as a measure of dispersion once the calculation is finished.",
      "Furthermore, the concept of correlation is not the same as dependence: if two variables are independent, then they are uncorrelated, but the opposite is not necessarily true – even if two variables are uncorrelated, they might be dependent on each other.",
      "Many other libraries define the variance of an array differently, e.g.:",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "true-false-not-given",
      prompt: "Guess: if two variables are uncorrelated, they must be independent.",
      answer: "false",
      explanationVi: "Độc lập ⇒ không tương quan, nhưng chiều ngược lại không đúng. Ví dụ: X chuẩn tắc và Y = X² có tương quan 0 nhưng Y phụ thuộc hoàn toàn vào X.",
      evidence: "even if two variables are uncorrelated, they might be dependent on each other",
    },
    {
      id: "w2",
      type: "multiple-choice",
      prompt: "Guess: by default, NumPy's np.var divides the sum of squared deviations by…",
      choices: ["N", "N − 1", "N + 1", "√N"],
      answer: 0,
      explanationVi: "NumPy mặc định ddof=0 → chia cho N. pandas .var() mặc định ddof=1 → chia cho N − 1. Hai thư viện cho kết quả khác nhau trên cùng dữ liệu!",
      evidence: "NumPy's default ddof=0 corresponds with the expression:",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Variance",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Variance",
        title: "Variance — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Ba đoạn đầu, revision 1368633150; ký hiệu toán được chuẩn hoá.",
      },
      text: `In probability theory and statistics, variance is a measure of dispersion, meaning it is a measure of how far a set of numbers are spread out from their average value. It is defined as the expected value of the squared deviation from the mean of a random variable. The standard deviation is the square root of the variance. Technically, it is the second central moment of a distribution, and the covariance of the random variable with itself, and it is often represented by σ², s², Var(X), V(X), or 𝕍(X).

An advantage of variance as a measure of dispersion is that it is more amenable to algebraic manipulation than other measures of dispersion such as the expected absolute deviation; for example, the variance of a sum of uncorrelated random variables is equal to the sum of their variances. A disadvantage of the variance for practical applications is that, unlike the standard deviation, its units differ from the random variable, which is why the standard deviation is more commonly reported as a measure of dispersion once the calculation is finished. Another disadvantage is that the variance is not finite for many distributions.

There are two distinct concepts that are both called "variance". One, as discussed above, is part of a theoretical probability distribution and is defined by an equation. The other variance is a characteristic of a set of observations. When variance is calculated from observations, those observations are typically measured from a real-world system. If all possible observations of the system are present, then the calculated variance is called the population variance. Normally, however, only a subset is available, and the variance calculated from this is called the sample variance. The variance calculated from a sample is considered an estimate of the full population variance.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Why is the standard deviation usually reported instead of the variance?",
          choices: ["Its units are the same as those of the random variable", "It is always larger than the variance of the variable", "It is easier to compute than the variance from sample data", "It is defined for every probability distribution, unlike variance"],
          answer: 0,
          explanationVi: "Phương sai có đơn vị bình phương (%² nếu dữ liệu là %), còn độ lệch chuẩn cùng đơn vị với dữ liệu nên dễ diễn giải.",
          evidence:
            "A disadvantage of the variance for practical applications is that, unlike the standard deviation, its units differ from the random variable, which is why the standard deviation is more commonly reported as a measure of dispersion once the calculation is finished.",
        },
      ],
    },
    {
      id: "r2",
      title: "numpy.var — the ddof argument",
      level: "B2",
      source: {
        url: "https://numpy.org/doc/stable/reference/generated/numpy.var.html",
        title: "NumPy API reference — numpy.var",
        author: "NumPy Developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích docstring (phần mô tả và Notes); công thức LaTeX viết lại dạng chữ, bỏ ký hiệu reStructuredText.",
      },
      text: `Compute the variance along the specified axis.

Returns the variance of the array elements, a measure of the spread of a distribution. The variance is computed for the flattened array by default, otherwise over the specified axis.

There are several common variants of the array variance calculation. Different values of the argument ddof are useful in different contexts. NumPy's default ddof=0 corresponds with the expression:
sum of |a_i − mean(a)|² divided by N
which is sometimes called the "population variance" in the field of statistics because it applies the definition of variance to a as if a were a complete population of possible observations.

Many other libraries define the variance of an array differently, e.g.:
sum of |a_i − mean(a)|² divided by (N − 1)
In statistics, the resulting quantity is sometimes called the "sample variance" because if a is a random sample from a larger population, this calculation provides an unbiased estimate of the variance of the population. The use of N-1 in the denominator is often called "Bessel's correction" because it corrects for bias (toward lower values) in the variance estimate introduced when the sample mean of a is used in place of the true mean of the population. For this quantity, use ddof=1.`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "To get the sample variance (divide by N − 1) in NumPy, use ddof=____.",
          answer: "1",
          accept: ["one"],
          explanationVi: "ddof = delta degrees of freedom: mẫu số là N − ddof.",
          evidence: "For this quantity, use ddof=1.",
        },
      ],
    },
    {
      id: "r3",
      title: "Correlation",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Correlation",
        title: "Correlation — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Năm đoạn đầu, revision 1388232070.",
      },
      text: `In statistics, correlation is a type of statistical relationship between two random variables or bivariate data. It usually refers to the extent to which a pair of quantities are linearly related. More generally, an arbitrary relationship between variables is called an association, meaning the degree to which the variability in one can be accounted for by the other.

The presence of a correlation is not sufficient to infer the presence of a causal relationship, and this is often stated as "correlation does not imply causation".

Furthermore, the concept of correlation is not the same as dependence: if two variables are independent, then they are uncorrelated, but the opposite is not necessarily true – even if two variables are uncorrelated, they might be dependent on each other.

Correlations are useful because they can indicate a predictive relationship that can be exploited in practice. For example, an electrical utility may produce less power on a mild day based on the correlation between electricity demand and weather. In this example, there is a causal relationship because extreme weather causes people to use more electricity for heating or cooling.

There are several correlation coefficients that may be used to measure correlation, often denoted ρ or r. The most common of these is the Pearson correlation coefficient, which is sensitive only to a linear relationship between two variables (which in turn may be present even when one variable is a nonlinear function of the other). Other correlation coefficients, such as Spearman's rank correlation coefficient, have been developed to be more robust than Pearson's and to detect less structured relationships between variables.`,
      guided: [
        {
          id: "g3",
          type: "true-false-not-given",
          prompt: "A correlation alone is enough to prove a causal relationship.",
          answer: "false",
          explanationVi: "“Correlation does not imply causation” — tương quan không đủ để kết luận nhân quả.",
          evidence: "The presence of a correlation is not sufficient to infer the presence of a causal relationship",
        },
      ],
    },
    {
      id: "r4",
      title: "Stock return correlations as a network (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2408.11759",
        title: "Dynamical analysis of financial stocks network: improving forecasting using network properties — arXiv:2408.11759",
        author: "Ixandra Achitouv",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Abstract nguyên văn.",
      },
      text: `Applying a network analysis to stock return correlations, we study the dynamical properties of the network and how they correlate with the market return, finding meaningful variables that partially capture the complex dynamical processes of stock interactions and the market structure. We then use the individual properties of stocks within the network along with the global ones, to find correlations with the future returns of individual S&P 500 stocks. Applying these properties as input variables for forecasting, we find a 50% improvement on the R2score in the prediction of stock returns on long time scales (per year), and 3% on short time scales (2 days), relative to baseline models without network variables.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "How much did network variables improve yearly forecasts, compared with baseline models?",
          choices: ["50% on the R2 score", "3% on the R2 score", "50% on forecast accuracy", "5% on mean squared error"],
          answer: 0,
          explanationVi: "50% cải thiện R² ở thang thời gian dài (năm); chỉ 3% ở thang 2 ngày.",
          evidence: "we find a 50% improvement on the R2score in the prediction of stock returns on long time scales (per year)",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Bốn con số tóm tắt một hoặc hai biến ngẫu nhiên

| Đại lượng | Công thức | Ý nghĩa |
|---|---|---|
| Kỳ vọng | $\\mathbb{E}[X] = \\sum_x x\\,p(x)$ hoặc $\\int x f(x)\\,dx$ | trung bình dài hạn (luật số lớn) |
| Phương sai | $\\operatorname{Var}(X) = \\mathbb{E}[(X - \\mu)^2]$ | độ phân tán, đơn vị bình phương |
| Độ lệch chuẩn | $\\sigma = \\sqrt{\\operatorname{Var}(X)}$ | phân tán, cùng đơn vị với $X$ |
| Hiệp phương sai | $\\operatorname{Cov}(X,Y) = \\mathbb{E}[(X-\\mu_X)(Y-\\mu_Y)]$ | cùng biến động (dấu + / −) |
| Tương quan | $\\rho = \\dfrac{\\operatorname{Cov}(X,Y)}{\\sigma_X \\sigma_Y} \\in [-1, 1]$ | cùng biến động, **không đơn vị** |

Hiệp phương sai phụ thuộc đơn vị đo (đổi % sang điểm cơ bản làm nó nhân lên), nên để so sánh mức độ liên hệ ta chuẩn hoá thành **hệ số tương quan**.

## Tổng thể hay mẫu? — cái bẫy ddof

Với dữ liệu $a_1, \\dots, a_N$:

- **Phương sai tổng thể**: chia cho $N$ (\`np.var(a)\`, mặc định \`ddof=0\`).
- **Phương sai mẫu**: chia cho $N - 1$ (\`np.var(a, ddof=1)\`, \`pandas.Series.var()\` mặc định). Đây là ước lượng **không chệch** vì dùng trung bình mẫu thay cho trung bình thật làm phương sai bị kéo thấp — **hiệu chỉnh Bessel**.

Với $N = 20$ ngày, chênh lệch là $\\sqrt{20/19} \\approx 1.026$ — 2.6% trên độ lệch chuẩn. Trong backtest, hãy thống nhất một quy ước và ghi rõ.

## Ví dụ có lời giải: rủi ro của danh mục hai tài sản

$\\operatorname{Var}(aX + bY) = a^2\\sigma_X^2 + b^2\\sigma_Y^2 + 2ab\\,\\rho\\,\\sigma_X\\sigma_Y$

Tài sản A: $\\sigma_A = 20\\%$; tài sản B: $\\sigma_B = 30\\%$; $\\rho = 0.2$; tỷ trọng 50/50.

1. $0.25 \\times 0.04 = 0.0100$
2. $0.25 \\times 0.09 = 0.0225$
3. $2 \\times 0.5 \\times 0.5 \\times 0.2 \\times 0.2 \\times 0.3 = 0.0060$
4. Tổng $= 0.0385$ → $\\sigma_P = \\sqrt{0.0385} \\approx 19.6\\%$.

Danh mục **ít rủi ro hơn cả tài sản an toàn hơn** (20%) — nhờ tương quan thấp. Đây là hạt giống của lý thuyết danh mục (bài 40). Nếu $\\rho = 1$, $\\sigma_P = 25\\%$: không còn lợi ích đa dạng hoá.

\`\`\`python
import numpy as np
w = np.array([0.5, 0.5]); s = np.array([0.2, 0.3]); rho = 0.2
cov = np.array([[s[0]**2, rho*s[0]*s[1]], [rho*s[0]*s[1], s[1]**2]])
np.sqrt(w @ cov @ w)   # 0.196
\`\`\`

## Hai cảnh báo

1. **Tương quan ≠ nhân quả.** Hai cổ phiếu cùng tăng có thể vì cùng chịu một nhân tố thị trường, không phải vì cái này gây ra cái kia.
2. **Không tương quan ≠ độc lập.** Pearson chỉ đo quan hệ **tuyến tính**. $X \\sim N(0,1)$, $Y = X^2$: $\\rho = 0$ nhưng $Y$ phụ thuộc hoàn toàn vào $X$. Spearman (dựa trên thứ hạng) bắt được quan hệ đơn điệu phi tuyến và bền hơn với ngoại lai.

## Đọc paper: tương quan giữa nhiều cổ phiếu

Với 500 cổ phiếu ta có ma trận tương quan $500 \\times 500$. Paper ở đọc 4 coi ma trận này như một **mạng lưới** và dùng thuộc tính mạng để dự báo lợi suất. Chú ý cách tác giả báo cáo kết quả **so với baseline** — thói quen cần có khi đọc mọi paper.`,
    en: `## Four numbers that summarize one or two random variables

| Quantity | Formula | Meaning |
|---|---|---|
| Expectation | $\\mathbb{E}[X] = \\sum_x x\\,p(x)$ or $\\int x f(x)\\,dx$ | long-run average (law of large numbers) |
| Variance | $\\operatorname{Var}(X) = \\mathbb{E}[(X - \\mu)^2]$ | spread, in squared units |
| Standard deviation | $\\sigma = \\sqrt{\\operatorname{Var}(X)}$ | spread, in the units of $X$ |
| Covariance | $\\operatorname{Cov}(X,Y) = \\mathbb{E}[(X-\\mu_X)(Y-\\mu_Y)]$ | joint variability (sign + / −) |
| Correlation | $\\rho = \\dfrac{\\operatorname{Cov}(X,Y)}{\\sigma_X \\sigma_Y} \\in [-1, 1]$ | joint variability, **unit-free** |

Covariance depends on the units (switching from percent to basis points scales it up), so to compare strength we normalize it into the **correlation coefficient**.

## Population or sample? — the ddof trap

For data $a_1, \\dots, a_N$:

- **Population variance**: divide by $N$ (\`np.var(a)\`, default \`ddof=0\`).
- **Sample variance**: divide by $N - 1$ (\`np.var(a, ddof=1)\`, the default of \`pandas.Series.var()\`). It is **unbiased** because using the sample mean instead of the true mean pulls the variance down — **Bessel's correction**.

With $N = 20$ days the difference is $\\sqrt{20/19} \\approx 1.026$ — 2.6% on the standard deviation. In a backtest, pick one convention and state it.

## Worked example: risk of a two-asset portfolio

$\\operatorname{Var}(aX + bY) = a^2\\sigma_X^2 + b^2\\sigma_Y^2 + 2ab\\,\\rho\\,\\sigma_X\\sigma_Y$

Asset A: $\\sigma_A = 20\\%$; asset B: $\\sigma_B = 30\\%$; $\\rho = 0.2$; weights 50/50.

1. $0.25 \\times 0.04 = 0.0100$
2. $0.25 \\times 0.09 = 0.0225$
3. $2 \\times 0.5 \\times 0.5 \\times 0.2 \\times 0.2 \\times 0.3 = 0.0060$
4. Total $= 0.0385$ → $\\sigma_P = \\sqrt{0.0385} \\approx 19.6\\%$.

The portfolio is **less risky than even the safer asset** (20%) — thanks to low correlation. This is the seed of portfolio theory (lesson 40). With $\\rho = 1$, $\\sigma_P = 25\\%$: no diversification benefit.

\`\`\`python
import numpy as np
w = np.array([0.5, 0.5]); s = np.array([0.2, 0.3]); rho = 0.2
cov = np.array([[s[0]**2, rho*s[0]*s[1]], [rho*s[0]*s[1], s[1]**2]])
np.sqrt(w @ cov @ w)   # 0.196
\`\`\`

## Two warnings

1. **Correlation ≠ causation.** Two stocks rising together may both be driven by a market factor; neither causes the other.
2. **Uncorrelated ≠ independent.** Pearson measures only **linear** relationships. $X \\sim N(0,1)$, $Y = X^2$: $\\rho = 0$, yet $Y$ depends entirely on $X$. Spearman (rank-based) captures monotonic non-linear relationships and is more robust to outliers.

## Reading the paper: correlations among many stocks

With 500 stocks we get a $500 \\times 500$ correlation matrix. The paper in reading 4 treats this matrix as a **network** and uses network properties to forecast returns. Notice how the authors report results **relative to a baseline** — a habit to look for in every paper.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Variance is defined as…",
      choices: ["the expected value of the squared deviation from the mean", "the square root of the expected squared deviation from the mean", "the expected value of the absolute deviation from the mean", "the average of the squared values of the random variable"],
      answer: 0,
      explanationVi: "Var(X) = E[(X − μ)²].",
      evidence: "It is defined as the expected value of the squared deviation from the mean of a random variable.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "The variance of a sum of uncorrelated random variables equals the sum of their variances.",
      answer: "true",
      explanationVi: "Khi Cov = 0, số hạng 2ab·Cov biến mất: Var(X + Y) = Var(X) + Var(Y).",
      evidence: "the variance of a sum of uncorrelated random variables is equal to the sum of their variances",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Dividing by N − 1 instead of N is called ____ correction.",
      answer: "Bessel's",
      accept: ["Bessel", "Bessels"],
      explanationVi: "Hiệu chỉnh Bessel bù cho việc dùng trung bình mẫu thay trung bình thật.",
      evidence: "The use of N-1 in the denominator is often called \"Bessel's correction\"",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each term with its description.",
      pairs: [
        { term: "population variance", definition: "computed as if the data were the whole population (divide by N)" },
        { term: "sample variance", definition: "an unbiased estimate of the population variance (divide by N − 1)" },
        { term: "standard deviation", definition: "the square root of the variance" },
      ],
      explanationVi: "Tổng thể: chia N. Mẫu: chia N − 1. Độ lệch chuẩn: căn bậc hai của phương sai.",
      evidence: "The standard deviation is the square root of the variance.",
    },
    {
      id: "q5",
      type: "true-false-not-given",
      prompt: "The Pearson correlation coefficient is sensitive only to linear relationships.",
      answer: "true",
      explanationVi: "Pearson chỉ đo quan hệ tuyến tính; quan hệ phi tuyến có thể cho ρ ≈ 0.",
      evidence: "The most common of these is the Pearson correlation coefficient, which is sensitive only to a linear relationship between two variables",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "Why were coefficients such as Spearman's developed?",
      choices: ["To be more robust than Pearson's and detect less structured relationships", "To measure linear relationships more precisely than Pearson's coefficient does", "To show that a correlation between two variables implies a causal link", "To replace covariance with a measure that keeps the variables' original units"],
      answer: 0,
      explanationVi: "Spearman dựa trên thứ hạng nên bền với ngoại lai và bắt được quan hệ đơn điệu phi tuyến.",
      evidence:
        "Other correlation coefficients, such as Spearman's rank correlation coefficient, have been developed to be more robust than Pearson's and to detect less structured relationships between variables.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The network study evaluated forecasts only on short time scales.",
      answer: "false",
      explanationVi: "Nghiên cứu đánh giá cả thang dài (năm) và ngắn (2 ngày).",
      evidence: "on long time scales (per year), and 3% on short time scales (2 days)",
    },
  ],
  glossary: [
    {
      id: "dispersion",
      term: "dispersion",
      pos: "noun",
      definitionEn: "How widely values are spread out.",
      meaningVi: "độ phân tán",
      exampleSentence:
        "In probability theory and statistics, variance is a measure of dispersion, meaning it is a measure of how far a set of numbers are spread out from their average value.",
      kind: "technical",
    },
    {
      id: "expected-value",
      term: "expected value",
      pos: "noun",
      definitionEn: "The probability-weighted average of a random variable; its long-run mean.",
      meaningVi: "giá trị kỳ vọng",
      exampleSentence: "It is defined as the expected value of the squared deviation from the mean of a random variable.",
      kind: "technical",
    },
    {
      id: "standard-deviation",
      term: "standard deviation",
      pos: "noun",
      definitionEn: "The square root of the variance; spread measured in the data's own units.",
      meaningVi: "độ lệch chuẩn",
      exampleSentence: "The standard deviation is the square root of the variance.",
      kind: "technical",
    },
    {
      id: "sample-variance",
      term: "sample variance",
      pos: "noun",
      definitionEn: "Variance computed from a sample, used to estimate the population variance.",
      meaningVi: "phương sai mẫu",
      exampleSentence: "Normally, however, only a subset is available, and the variance calculated from this is called the sample variance.",
      kind: "technical",
    },
    {
      id: "unbiased",
      term: "unbiased",
      pos: "adjective",
      definitionEn: "Describes an estimator whose average value equals the true quantity.",
      meaningVi: "không chệch",
      exampleSentence:
        "In statistics, the resulting quantity is sometimes called the \"sample variance\" because if a is a random sample from a larger population, this calculation provides an unbiased estimate of the variance of the population.",
      kind: "technical",
    },
    {
      id: "bessels-correction",
      term: "Bessel's correction",
      pos: "noun",
      definitionEn: "Using N − 1 instead of N in the denominator of the sample variance to remove bias.",
      meaningVi: "hiệu chỉnh Bessel",
      exampleSentence:
        "The use of N-1 in the denominator is often called \"Bessel's correction\" because it corrects for bias (toward lower values) in the variance estimate introduced when the sample mean of a is used in place of the true mean of the population.",
      kind: "technical",
    },
    {
      id: "correlation-coefficient",
      term: "correlation coefficient",
      pos: "noun",
      definitionEn: "A unit-free number between −1 and 1 measuring how strongly two variables move together.",
      meaningVi: "hệ số tương quan",
      exampleSentence: "There are several correlation coefficients that may be used to measure correlation, often denoted ρ or r.",
      kind: "technical",
    },
    {
      id: "causal-relationship",
      term: "causal relationship",
      pos: "noun",
      definitionEn: "A relationship in which one variable directly causes changes in another.",
      meaningVi: "quan hệ nhân quả",
      exampleSentence:
        "The presence of a correlation is not sufficient to infer the presence of a causal relationship, and this is often stated as \"correlation does not imply causation\".",
      kind: "academic",
    },
    {
      id: "independent",
      term: "independent",
      pos: "adjective",
      definitionEn: "Describes variables where knowing one gives no information about the other.",
      meaningVi: "độc lập",
      exampleSentence:
        "Furthermore, the concept of correlation is not the same as dependence: if two variables are independent, then they are uncorrelated, but the opposite is not necessarily true – even if two variables are uncorrelated, they might be dependent on each other.",
      kind: "technical",
    },
    {
      id: "baseline",
      term: "baseline",
      pos: "noun",
      definitionEn: "A simple reference model used to judge whether a new method is better.",
      meaningVi: "mô hình cơ sở (để so sánh)",
      exampleSentence:
        "Applying these properties as input variables for forecasting, we find a 50% improvement on the R2score in the prediction of stock returns on long time scales (per year), and 3% on short time scales (2 days), relative to baseline models without network variables.",
      kind: "academic",
    },
  ],
};
