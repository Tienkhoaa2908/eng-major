import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-29";

export const lesson02: Lesson = {
  id: "random-variables",
  number: 2,
  moduleId: "m1",
  title: { en: "Random variables and probability distributions", vi: "Biến ngẫu nhiên và phân phối" },
  readingSkill: "Đọc công thức thành lời",
  objectivesVi: [
    "Định nghĩa biến ngẫu nhiên, phân phối xác suất; phân biệt biến rời rạc và liên tục.",
    "Phân biệt PMF, PDF, CDF, survival function và hàm phân vị (ppf) — và dùng được chúng trong scipy.stats.",
    "Tính xác suất một lợi suất cực đoan dưới giả định phân phối chuẩn, và giải thích vì sao lợi suất thực tế có đuôi dày.",
    "Đọc to các ký hiệu xác suất cơ bản bằng tiếng Anh.",
  ],
  prerequisites: ["data-science-lifecycle"],
  readingSkillDetail: {
    explanationVi: `Tài liệu kỹ thuật đầy ký hiệu. Biết **đọc ký hiệu thành lời** giúp bạn đọc trôi, nghe giảng và phỏng vấn bằng tiếng Anh.

| Ký hiệu | Đọc là |
|---|---|
| $X = 1$ | *X equals one* |
| $1/2$ | *one half* (hoặc *one over two*) |
| $P(X \\le x)$ | *the probability that X is less than or equal to x* |
| $f(x)$ | *f of x* |
| $1 - F(x)$ | *one minus F of x* |
| $F^{-1}(p)$ | *F inverse of p* / *the inverse of F evaluated at p* |
| $\\sigma^2$ | *sigma squared* |
| $\\mu$ | *mu* |
| $X \\sim N(\\mu, \\sigma^2)$ | *X is normally distributed with mean mu and variance sigma squared* |

Mẹo: chữ in hoa ($X$) là **biến ngẫu nhiên**, chữ thường ($x$) là **một giá trị cụ thể**.`,
    examples: [
      "If the coin is fair, this distribution assigns probability 1/2 to X = 1 and probability 1/2 to X = 0.",
      "sf: Survival Function (1-CDF)",
      "ppf: Percent Point Function (Inverse of CDF)",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: which of these is a discrete random variable?",
      choices: ["The number of heads in ten coin tosses", "The exact temperature at noon tomorrow in Hanoi", "The exact return of a stock over next year", "The exact time in seconds until the next trade"],
      answer: 0,
      explanationVi: "Số lần ra mặt ngửa chỉ nhận các giá trị đếm được 0, 1, …, 10 → rời rạc. Ba ví dụ còn lại nhận giá trị trên một khoảng số thực → liên tục.",
      evidence: "For example, the result of a coin toss can be represented by a random variable X that equals 1 for heads and 0 for tails.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: the distributions of financial returns have thinner tails than the normal distribution.",
      answer: "false",
      explanationVi: "Ngược lại: lợi suất tài chính có **đuôi dày** — biến động cực đoan xảy ra thường hơn mô hình chuẩn dự đoán.",
      evidence: "Returns distributions are heavy-tailed across asset classes.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Probability distribution",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Probability_distribution",
        title: "Probability distribution — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1388199451; lược một câu ký hiệu tập hợp.",
      },
      text: `In probability theory and statistics, a probability distribution describes how probabilities are assigned to the possible results of a random phenomenon—more precisely, to events, which are sets of possible outcomes of a probabilistic experiment. Informally, a probability distribution tells us how likely different results are. Formally, it is a probability measure: a function that assigns probabilities to events in a way that satisfies the axioms of probability.

Probability distributions are closely linked to random variables. A random variable is a function that assigns a value to each outcome of a probabilistic experiment; it induces a probability distribution on the set of values it can take. For example, the result of a coin toss can be represented by a random variable X that equals 1 for heads and 0 for tails. If the coin is fair, this distribution assigns probability 1/2 to X = 1 and probability 1/2 to X = 0.

In practice, probability distributions are often described by functions such as cumulative distribution functions, probability mass functions, or probability density functions. Which description is used depends on the nature of the distribution: probability mass functions are used for discrete distributions, while probability density functions are used for many continuous distributions.`,
      guided: [
        {
          id: "g1",
          type: "cloze",
          prompt: "Informally, a probability distribution tells us how ____ different results are.",
          answer: "likely",
          explanationVi: "Likely = có khả năng xảy ra. Đây là định nghĩa “đời thường” đi sau định nghĩa chặt chẽ.",
          evidence: "Informally, a probability distribution tells us how likely different results are.",
        },
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "For a fair coin, what probability does the distribution assign to X = 1?",
          choices: ["0", "1/2", "1", "2"],
          answer: 1,
          explanationVi: "Đồng xu cân đối: mỗi mặt có xác suất 1/2 (*one half*).",
          evidence: "If the coin is fair, this distribution assigns probability 1/2 to X = 1 and probability 1/2 to X = 0.",
        },
      ],
    },
    {
      id: "r2",
      title: "Probability distributions in scipy.stats",
      level: "B2",
      source: {
        url: "https://docs.scipy.org/doc/scipy/tutorial/stats/probability_distributions.html",
        title: "SciPy User Guide — Probability distributions",
        author: "SciPy Developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích hai đoạn mở đầu và mục Common methods; bỏ ký hiệu reStructuredText.",
      },
      text: `There are two general distribution classes that have been implemented for encapsulating continuous random variables and discrete random variables. Over 100 continuous random variables (RVs) and 20 discrete random variables have been implemented using these classes.

All of the statistics functions are located in the sub-package scipy.stats and a fairly complete listing of these functions and random variables available can also be obtained from the docstring for the stats sub-package.

The main public methods for continuous RVs are:
rvs: Random Variates
pdf: Probability Density Function
cdf: Cumulative Distribution Function
sf: Survival Function (1-CDF)
ppf: Percent Point Function (Inverse of CDF)
isf: Inverse Survival Function (Inverse of SF)
stats: Return mean, variance, (Fisher's) skew, or (Fisher's) kurtosis
moment: non-central moments of the distribution`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "Which SciPy method draws random samples from a distribution?",
          choices: ["pdf", "cdf", "rvs", "moment"],
          answer: 2,
          explanationVi: "rvs = random variates: các giá trị ngẫu nhiên rút ra từ phân phối (dùng để mô phỏng).",
          evidence: "rvs: Random Variates",
        },
      ],
    },
    {
      id: "r3",
      title: "Great year, bad Sharpe? (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2302.08829",
        title: "Great year, bad Sharpe? A note on the joint distribution of performance and risk-adjusted return — arXiv:2302.08829",
        author: "Matteo Smerlak",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Abstract nguyên văn.",
      },
      text: `Returns distributions are heavy-tailed across asset classes. In this note, I examine the implications of this well-known stylized fact for the joint statistics of performance (absolute return) and Sharpe ratio (risk-adjusted return). Using both synthetic and real data, I show that, all other things being equal, the investments with the best in-sample performance are never associated with the best in-sample Sharpe ratios (and vice versa). This counter-intuitive effect is unrelated to the risk-return tradeoff familiar from portfolio theory: it is, rather, a consequence of asymptotic correlations between the sample mean and sample standard deviation of heavy-tailed variables. In addition to its large sample noise, this non-monotonic association of the Sharpe ratio with performance puts into question its status as the gold standard metric of investment quality.`,
      guided: [
        {
          id: "g4",
          type: "true-false-not-given",
          prompt: "The author uses only synthetic data.",
          answer: "false",
          explanationVi: "Tác giả dùng cả dữ liệu mô phỏng (synthetic) lẫn dữ liệu thật (real).",
          evidence: "Using both synthetic and real data",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Biến ngẫu nhiên

**Biến ngẫu nhiên** $X$ là một *hàm* gán một con số cho mỗi kết quả của một phép thử ngẫu nhiên. Tung đồng xu: ngửa → $X = 1$, sấp → $X = 0$. Lợi suất ngày mai của VN30F cũng là một biến ngẫu nhiên: hôm nay ta chưa biết giá trị, nhưng có thể mô tả **các giá trị có thể xảy ra và khả năng của chúng**.

- **Rời rạc** (*discrete*): nhận giá trị đếm được — số lần khớp lệnh trong 1 phút, số ngày giảm liên tiếp.
- **Liên tục** (*continuous*): nhận giá trị trên một khoảng số thực — lợi suất, thời gian chờ.

## Phân phối xác suất được mô tả bằng các hàm

| Hàm | Ký hiệu | Ý nghĩa | scipy.stats |
|---|---|---|---|
| PMF (rời rạc) | $p(x) = P(X = x)$ | xác suất đúng bằng $x$ | \`pmf\` |
| PDF (liên tục) | $f(x)$ | mật độ; xác suất là **diện tích** dưới $f$ | \`pdf\` |
| CDF | $F(x) = P(X \\le x)$ | xác suất không vượt quá $x$ | \`cdf\` |
| Survival | $S(x) = 1 - F(x)$ | xác suất vượt $x$ (đuôi phải) | \`sf\` |
| Phân vị | $F^{-1}(p)$ | giá trị $x$ sao cho $F(x) = p$ | \`ppf\` |

Lưu ý: với biến liên tục, $P(X = x) = 0$ với mọi $x$; chỉ có xác suất trên **khoảng**: $P(a < X \\le b) = F(b) - F(a)$.

## Phân phối chuẩn

$X \\sim N(\\mu, \\sigma^2)$ có PDF hình chuông, đối xứng quanh $\\mu$. Hai mốc nên thuộc: khoảng $\\mu \\pm 1.96\\sigma$ chứa 95% xác suất; $F(0) = 0.5$ với $N(0,1)$.

\`\`\`python
from scipy.stats import norm
norm.cdf(0)        # 0.5
norm.ppf(0.975)    # 1.959963...  (phân vị 97.5%)
norm.sf(3)         # 0.00135  (xác suất vượt 3 độ lệch chuẩn)
\`\`\`

## Ví dụ có lời giải: một ngày giảm 3% hiếm đến mức nào?

Giả sử lợi suất ngày $R \\sim N(0.05\\%, (1.2\\%)^2)$.

1. Chuẩn hoá: $z = \\dfrac{-3 - 0.05}{1.2} \\approx -2.54$.
2. $P(R < -3\\%) = \\Phi(-2.54) \\approx 0.0055$ (\`norm.cdf(-2.54)\`).
3. Một năm có 252 phiên → kỳ vọng $252 \\times 0.0055 \\approx 1.4$ ngày như vậy mỗi năm.

Trên dữ liệu thật, các ngày giảm ≥ 3% thường xuất hiện **nhiều hơn** thế. Đó là **đuôi dày** (*heavy tails*): mô hình chuẩn đánh giá thấp rủi ro cực đoan. Đây là một *stylized fact* — quy luật thực nghiệm lặp lại ở mọi loại tài sản.

## Đọc paper: vì sao đuôi dày làm Sharpe "lạ"?

Smerlak (2023) chỉ ra: khi lợi suất có đuôi dày, **trung bình mẫu** và **độ lệch chuẩn mẫu** tương quan với nhau. Năm lãi lớn thường đi kèm vài cú nhảy lớn → độ lệch chuẩn cũng lớn → Sharpe không cao nhất. Bài học cho backtest: đừng chỉ tối ưu một chỉ số; luôn xem phân phối lợi suất (histogram, kurtosis) trước khi tin vào Sharpe.`,
    en: `## Random variables

A **random variable** $X$ is a *function* that assigns a number to each outcome of a random experiment. Toss a coin: heads → $X = 1$, tails → $X = 0$. Tomorrow's return on VN30F futures is also a random variable: we do not know its value today, but we can describe **which values may occur and how likely they are**.

- **Discrete**: takes countable values — the number of trades in a minute, the number of consecutive down days.
- **Continuous**: takes values in an interval of real numbers — returns, waiting times.

## Functions that describe a distribution

| Function | Notation | Meaning | scipy.stats |
|---|---|---|---|
| PMF (discrete) | $p(x) = P(X = x)$ | probability of exactly $x$ | \`pmf\` |
| PDF (continuous) | $f(x)$ | density; probability is the **area** under $f$ | \`pdf\` |
| CDF | $F(x) = P(X \\le x)$ | probability of at most $x$ | \`cdf\` |
| Survival | $S(x) = 1 - F(x)$ | probability of exceeding $x$ (right tail) | \`sf\` |
| Quantile | $F^{-1}(p)$ | the $x$ with $F(x) = p$ | \`ppf\` |

Note: for a continuous variable $P(X = x) = 0$ for every $x$; only **intervals** have probability: $P(a < X \\le b) = F(b) - F(a)$.

## The normal distribution

$X \\sim N(\\mu, \\sigma^2)$ has a bell-shaped PDF, symmetric around $\\mu$. Two landmarks to remember: the interval $\\mu \\pm 1.96\\sigma$ holds 95% of the probability; $F(0) = 0.5$ for $N(0,1)$.

\`\`\`python
from scipy.stats import norm
norm.cdf(0)        # 0.5
norm.ppf(0.975)    # 1.959963...  (97.5% quantile)
norm.sf(3)         # 0.00135  (probability of exceeding 3 standard deviations)
\`\`\`

## Worked example: how rare is a 3% down day?

Assume the daily return $R \\sim N(0.05\\%, (1.2\\%)^2)$.

1. Standardize: $z = \\dfrac{-3 - 0.05}{1.2} \\approx -2.54$.
2. $P(R < -3\\%) = \\Phi(-2.54) \\approx 0.0055$ (\`norm.cdf(-2.54)\`).
3. With 252 trading days a year → about $252 \\times 0.0055 \\approx 1.4$ such days per year.

In real data, days with falls of 3% or more usually occur **more often** than that. These are **heavy tails**: the normal model underestimates extreme risk. It is a *stylized fact* — an empirical regularity seen across asset classes.

## Reading the paper: why do heavy tails make the Sharpe ratio behave oddly?

Smerlak (2023) shows that with heavy-tailed returns the **sample mean** and the **sample standard deviation** become correlated. A great year usually contains a few big jumps → a large standard deviation too → not the highest Sharpe ratio. Lesson for backtesting: never optimize a single metric; always look at the return distribution (histogram, kurtosis) before trusting a Sharpe ratio.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What does a random variable assign?",
      choices: ["A value to each outcome of a probabilistic experiment", "A probability to each value of a measured quantity", "An outcome to each trial of a random experiment", "A distribution to each possible random experiment"],
      answer: 0,
      explanationVi: "Biến ngẫu nhiên là một hàm: mỗi kết quả của phép thử → một giá trị số.",
      evidence: "A random variable is a function that assigns a value to each outcome of a probabilistic experiment",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Probability density functions are used for discrete distributions.",
      answer: "false",
      explanationVi: "Rời rạc dùng PMF (probability mass function); PDF dùng cho phân phối liên tục.",
      evidence: "probability mass functions are used for discrete distributions, while probability density functions are used for many continuous distributions",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "In SciPy, the ____ function (ppf) is the inverse of the CDF.",
      answer: "percent point",
      accept: ["percent point function", "ppf"],
      explanationVi: "ppf = Percent Point Function, hàm phân vị: nghịch đảo của CDF.",
      evidence: "ppf: Percent Point Function (Inverse of CDF)",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each SciPy method with what it returns.",
      pairs: [
        { term: "cdf", definition: "the probability that the variable is at most a given value" },
        { term: "sf", definition: "one minus the CDF: the probability of exceeding a value" },
        { term: "rvs", definition: "random draws from the distribution" },
      ],
      explanationVi: "cdf: F(x) = P(X ≤ x); sf = 1 − F(x); rvs: rút mẫu ngẫu nhiên.",
      evidence: "sf: Survival Function (1-CDF)",
    },
    {
      id: "q5",
      type: "true-false-not-given",
      prompt: "SciPy implements more continuous random variables than discrete ones.",
      answer: "true",
      explanationVi: "Hơn 100 phân phối liên tục so với 20 phân phối rời rạc.",
      evidence: "Over 100 continuous random variables (RVs) and 20 discrete random variables have been implemented using these classes.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "According to Smerlak, investments with the best in-sample performance…",
      choices: ["are never associated with the best in-sample Sharpe ratios", "are always associated with the best in-sample Sharpe ratios", "are usually associated with the best out-of-sample Sharpe ratios", "are only associated with thin-tailed return distributions"],
      answer: 0,
      explanationVi: "Kết quả phản trực giác: hiệu quả tuyệt đối tốt nhất không bao giờ đi cùng Sharpe tốt nhất (và ngược lại).",
      evidence: "the investments with the best in-sample performance are never associated with the best in-sample Sharpe ratios (and vice versa)",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The author explains the effect with the usual risk–return trade-off from portfolio theory.",
      answer: "false",
      explanationVi: "Tác giả nói rõ hiệu ứng *không liên quan* đến đánh đổi rủi ro–lợi suất; nó đến từ tương quan giữa trung bình mẫu và độ lệch chuẩn mẫu khi có đuôi dày.",
      evidence: "This counter-intuitive effect is unrelated to the risk-return tradeoff familiar from portfolio theory",
    },
  ],
  glossary: [
    {
      id: "random-variable",
      term: "random variable",
      pos: "noun",
      definitionEn: "A function that assigns a number to each outcome of a random experiment.",
      meaningVi: "biến ngẫu nhiên",
      exampleSentence:
        "A random variable is a function that assigns a value to each outcome of a probabilistic experiment; it induces a probability distribution on the set of values it can take.",
      kind: "technical",
    },
    {
      id: "outcome",
      term: "outcome",
      pos: "noun",
      definitionEn: "A single possible result of an experiment.",
      meaningVi: "kết quả (của phép thử)",
      exampleSentence:
        "A random variable is a function that assigns a value to each outcome of a probabilistic experiment; it induces a probability distribution on the set of values it can take.",
      kind: "academic",
    },
    {
      id: "probability-distribution",
      term: "probability distribution",
      pos: "noun",
      definitionEn: "A description of how probabilities are spread over the possible values of a random variable.",
      meaningVi: "phân phối xác suất",
      exampleSentence:
        "In probability theory and statistics, a probability distribution describes how probabilities are assigned to the possible results of a random phenomenon—more precisely, to events, which are sets of possible outcomes of a probabilistic experiment.",
      kind: "technical",
    },
    {
      id: "discrete",
      term: "discrete",
      pos: "adjective",
      definitionEn: "Taking separate, countable values.",
      meaningVi: "rời rạc",
      exampleSentence:
        "Which description is used depends on the nature of the distribution: probability mass functions are used for discrete distributions, while probability density functions are used for many continuous distributions.",
      kind: "technical",
    },
    {
      id: "continuous",
      term: "continuous",
      pos: "adjective",
      definitionEn: "Taking any value in an interval of real numbers.",
      meaningVi: "liên tục",
      exampleSentence:
        "Which description is used depends on the nature of the distribution: probability mass functions are used for discrete distributions, while probability density functions are used for many continuous distributions.",
      kind: "technical",
    },
    {
      id: "pdf",
      term: "probability density function",
      pos: "noun",
      definitionEn: "A function whose area over an interval gives the probability of that interval.",
      meaningVi: "hàm mật độ xác suất (PDF)",
      exampleSentence:
        "In practice, probability distributions are often described by functions such as cumulative distribution functions, probability mass functions, or probability density functions.",
      kind: "technical",
    },
    {
      id: "cdf",
      term: "cumulative distribution function",
      pos: "noun",
      definitionEn: "F(x) = P(X ≤ x): the probability that the variable is at most x.",
      meaningVi: "hàm phân phối tích luỹ (CDF)",
      exampleSentence:
        "In practice, probability distributions are often described by functions such as cumulative distribution functions, probability mass functions, or probability density functions.",
      kind: "technical",
    },
    {
      id: "survival-function",
      term: "survival function",
      pos: "noun",
      definitionEn: "S(x) = 1 − F(x): the probability that the variable exceeds x.",
      meaningVi: "hàm sống sót (xác suất đuôi phải)",
      exampleSentence: "sf: Survival Function (1-CDF)",
      kind: "technical",
    },
    {
      id: "heavy-tailed",
      term: "heavy-tailed",
      pos: "adjective",
      definitionEn: "Having extreme values more often than a normal distribution would predict.",
      meaningVi: "đuôi dày",
      exampleSentence: "Returns distributions are heavy-tailed across asset classes.",
      kind: "technical",
    },
    {
      id: "stylized-fact",
      term: "stylized fact",
      pos: "noun",
      definitionEn: "An empirical regularity observed so often that it is widely accepted.",
      meaningVi: "quy luật thực nghiệm (stylized fact)",
      exampleSentence:
        "In this note, I examine the implications of this well-known stylized fact for the joint statistics of performance (absolute return) and Sharpe ratio (risk-adjusted return).",
      kind: "technical",
    },
  ],
};
