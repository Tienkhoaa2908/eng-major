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

export const lesson45: Lesson = {
  id: "monte-carlo",
  number: 45,
  moduleId: "m8",
  title: { en: "Monte Carlo simulation in finance", vi: "Mô phỏng Monte Carlo trong tài chính" },
  readingSkill: "Mô tả quy trình",
  objectivesVi: [
    "Mô tả các bước định giá bằng Monte Carlo: mô hình, mô phỏng, tính payoff, lấy trung bình, chiết khấu.",
    "Tính sai số chuẩn của ước lượng Monte Carlo và số mô phỏng cần để đạt độ chính xác mong muốn.",
    "Giải thích kỹ thuật giảm phương sai (antithetic, phân tầng) và quasi-Monte Carlo.",
    "Đọc mô tả quy trình có các bước lồng nhau và điều kiện (so that, then, from … then …).",
  ],
  prerequisites: ["sampling-clt", "brownian-motion-ito"],
  readingSkillDetail: {
    explanationVi: `Bài 17, 18, 30 đã đọc quy trình. Tài liệu về mô phỏng thường mô tả **quy trình hai tầng**: làm gì với từng mẫu, rồi làm gì với tập kết quả.

| Tín hiệu | Ví dụ rút gọn | Vai trò |
|---|---|---|
| **by simulating …, and then determining …** | by simulating the sources of uncertainty, and then determining the distribution | hai bước chính |
| **constructed so that each … while collectively …** | each point is individually uniform while collectively they keep low discrepancy | điều kiện cho từng phần tử và cho cả tập |
| **One can make R … to see …** | make R independent replications to see how stable | bước kiểm tra |
| **From R values, X then gives Y** | a t-test then gives confidence intervals | bước suy luận cuối |

Mẹo: gạch dưới **then** — nó tách "tạo dữ liệu" với "tóm tắt dữ liệu". Đề thi hay hỏi "What is done after the replications?".`,
    examples: [
      "Monte Carlo methods are used in corporate finance and mathematical finance to value and analyze (complex) instruments, portfolios and investments by simulating the various sources of uncertainty affecting their value, and then determining the distribution of their value over the range of resultant outcomes.",
      "Randomized QMC (RQMC) points are constructed so that each point is individually U([0,1]^d) while collectively the n points retain their low discrepancy.",
      "One can make R independent replications of RQMC points to see how stable a computation is.",
      "From R independent values, a t-test (or bootstrap t-test) then gives approximate confidence intervals on the mean value.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what is the basic idea of a Monte Carlo method?",
      choices: [
        "Using repeated random sampling to get numerical results",
        "Solving every equation exactly with a formula",
        "Asking experts to guess the most likely outcome",
        "Testing a strategy only on historical prices",
      ],
      answer: 0,
      explanationVi: "Lấy mẫu ngẫu nhiên lặp lại để tính gần đúng — kể cả cho bài toán tất định.",
      evidence: "Monte Carlo methods, also called the Monte Carlo experiments or Monte Carlo simulations, are a broad class of computational algorithms based on repeated random sampling for obtaining numerical results",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: averaging more random samples gives a result closer to the true value.",
      answer: "true",
      explanationVi: "Luật số lớn: trung bình mẫu hội tụ về giá trị thật.",
      evidence: "In probability theory, the law of large numbers is a mathematical law which states that the average of the results obtained from a large number of independent random samples converges to the true value, if it exists.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Monte Carlo method",
      level: "B2",
      source: wiki("Monte Carlo method", "Monte_Carlo_method", 1388488957),
      text: `Monte Carlo methods, also called the Monte Carlo experiments or Monte Carlo simulations, are a broad class of computational algorithms based on repeated random sampling for obtaining numerical results, conceptualized by Polish mathematician Stanisław Ulam. The underlying concept is to use randomness to solve deterministic problems.

Monte Carlo methods are mainly used in three distinct problem classes: optimization, numerical integration, and non-uniform random variate generation, available for modeling phenomena with significant input uncertainties, e.g. risk assessments for nuclear power plants. Monte Carlo methods are often implemented using computer simulations. They can provide approximate solutions to problems too complex for mathematical analysis.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Which is NOT one of the three main problem classes for Monte Carlo methods?",
          choices: ["Data compression", "Optimization", "Numerical integration", "Random variate generation"],
          answer: 0,
          explanationVi: "Ba lớp: tối ưu, tích phân số, sinh biến ngẫu nhiên không đều.",
          evidence: "Monte Carlo methods are mainly used in three distinct problem classes: optimization, numerical integration, and non-uniform random variate generation",
        },
      ],
    },
    {
      id: "r2",
      title: "Monte Carlo methods in finance",
      level: "C1",
      source: wiki("Monte Carlo methods in finance", "Monte_Carlo_methods_in_finance", 1362663476),
      text: `Monte Carlo methods are used in corporate finance and mathematical finance to value and analyze (complex) instruments, portfolios and investments by simulating the various sources of uncertainty affecting their value, and then determining the distribution of their value over the range of resultant outcomes. This is usually done by help of stochastic asset models. The advantage of Monte Carlo methods over other techniques increases as the dimensions (sources of uncertainty) of the problem increase.

Monte Carlo methods were first introduced to finance in 1964 by David B. Hertz through his Harvard Business Review article, discussing their application in Corporate Finance. In 1977, Phelim Boyle pioneered the use of simulation in derivative valuation in his seminal Journal of Financial Economics paper.

This article discusses typical financial problems in which Monte Carlo methods are used. It also touches on the use of so-called "quasi-random" methods such as the use of Sobol sequences.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "The advantage of Monte Carlo methods grows as the number of sources of uncertainty increases.",
          answer: "true",
          explanationVi: "Số chiều càng lớn, phương pháp lưới càng bất khả thi, Monte Carlo càng có lợi.",
          evidence: "The advantage of Monte Carlo methods over other techniques increases as the dimensions (sources of uncertainty) of the problem increase.",
        },
      ],
    },
    {
      id: "r3",
      title: "Law of large numbers",
      level: "B2",
      source: wiki("Law of large numbers", "Law_of_large_numbers", 1381282046, "; trích hai đoạn đầu, bỏ tham chiếu \"(see: Gambler's fallacy)\""),
      text: `In probability theory, the law of large numbers is a mathematical law which states that the average of the results obtained from a large number of independent random samples converges to the true value, if it exists. More formally, the law of large numbers states that given a sample of independent and identically distributed values, the sample mean converges to the true mean.

The law of large numbers is important because it guarantees stable long-term results for the averages of some random events. For example, while a casino may lose money in a single spin of the roulette wheel, its earnings will tend towards a predictable percentage over a large number of spins. Any winning streak by a player will eventually be overcome by the parameters of the game. Importantly, the law applies (as the name indicates) only when a large number of observations are considered. There is no principle that a small number of observations will coincide with the expected value or that a streak of one value will immediately be "balanced" by the others.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "What does the casino example illustrate?",
          choices: [
            "Averages become predictable over a large number of trials",
            "A casino never loses money on any single spin",
            "A player's winning streak is balanced immediately",
            "Small samples always match the expected value",
          ],
          answer: 0,
          explanationVi: "Từng lượt có thể lỗ, nhưng trung bình nhiều lượt thì ổn định. C, D là ngộ nhận mà bài bác bỏ.",
          evidence: "its earnings will tend towards a predictable percentage over a large number of spins",
        },
      ],
    },
    {
      id: "r4",
      title: "Quasi-Monte Carlo",
      level: "C1",
      source: {
        url: "https://docs.scipy.org/doc/scipy/reference/stats.qmc.html",
        title: "Quasi-Monte Carlo submodule (scipy.stats.qmc) — SciPy documentation",
        author: "The SciPy developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích docstring của scipy/stats/qmc.py (BSD-3-Clause): đoạn đầu mục Introduction to Quasi-Monte Carlo và năm câu đầu đoạn về RQMC; bỏ dấu chú thích [n]_, ký hiệu reStructuredText; công thức viết bằng ký tự thường (n × d, U([0,1]^d), O(1/n)).",
      },
      text: `Quasi-Monte Carlo (QMC) methods provide an n × d array of numbers in [0,1]. They can be used in place of n points from the U([0,1]^d) distribution. Compared to random points, QMC points are designed to have fewer gaps and clumps. This is quantified by discrepancy measures. From the Koksma-Hlawka inequality, we know that low discrepancy reduces a bound on integration error. Averaging a function f over n QMC points can achieve an integration error close to O(1/n) for well-behaved functions.

QMC points are deterministic. That makes it hard to estimate the accuracy of integrals estimated by averages over QMC points. Randomized QMC (RQMC) points are constructed so that each point is individually U([0,1]^d) while collectively the n points retain their low discrepancy. One can make R independent replications of RQMC points to see how stable a computation is. From R independent values, a t-test (or bootstrap t-test) then gives approximate confidence intervals on the mean value.`,
      guided: [
        {
          id: "g4",
          type: "cloze",
          prompt: "Compared to random points, QMC points are designed to have fewer gaps and ____.",
          answer: "clumps",
          accept: ["clump"],
          explanationVi: "Điểm QMC phủ đều hơn: ít lỗ hổng, ít cụm dồn.",
          evidence: "Compared to random points, QMC points are designed to have fewer gaps and clumps.",
        },
      ],
    },
    {
      id: "r5",
      title: "Variance reduction with the local pivotal method (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2305.02446",
        title: "Enhancing Precision with the Local Pivotal Method: A General Variance Reduction Approach — arXiv:2305.02446",
        author: "Marcus Olofsson, Anton Grafström, Niklas L. P. Lundström",
        license: "CC0 1.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 1–5 của abstract; dấu ``…\" viết thành \"…\".",
      },
      text: `The local pivotal method (LPM) is a successful sampling method for taking well-spread samples from discrete populations. We show how the LPM can be utilized to sample from arbitrary continuous distributions and thereby give powerful variance reduction in general cases. The method creates an "automatic stratification" on any continuous distribution, of any dimension, and selects a "thin" well-spread sample. We demonstrate the simplicity, generality and effectiveness of the LPM with various examples, including Monte Carlo estimation of integrals, option pricing and stability estimation in non-linear dynamical systems. Additionally, we show how the LPM can be combined with other variance reduction techniques, such as importance sampling, to achieve even greater variance reduction.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "Which application of the LPM is mentioned in the abstract?",
          choices: ["Option pricing", "Credit scoring", "Portfolio rebalancing", "Text classification"],
          answer: 0,
          explanationVi: "Ví dụ: ước lượng tích phân, định giá quyền chọn, ổn định hệ động lực.",
          evidence: "including Monte Carlo estimation of integrals, option pricing and stability estimation in non-linear dynamical systems",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Quy trình định giá bằng Monte Carlo

1. **Mô hình** nguồn bất định (ví dụ GBM dưới độ đo rủi ro trung tính: trôi $= r$).
2. **Mô phỏng** $N$ kịch bản giá.
3. **Tính payoff** của công cụ trên mỗi kịch bản.
4. **Lấy trung bình** và **chiết khấu** về hiện tại.
5. **Báo cáo sai số chuẩn** $\\text{SE} = s/\\sqrt N$ và khoảng tin cậy.

**Ví dụ có lời giải 1 (tay, 4 kịch bản).** Quyền chọn mua giá thực hiện $K = 100$, $r = 5\\%$, $T = 1$. Bốn giá mô phỏng cuối kỳ: $120, 95, 110, 80$ → payoff $20, 0, 10, 0$ → trung bình $7.5$ → chiết khấu $7.5\\,e^{-0.05} \\approx 7.13$. Với 4 kịch bản, ước lượng còn rất thô.

## Sai số giảm theo $1/\\sqrt N$

**Ví dụ có lời giải 2.** Quyền chọn mua $S_0 = K = 100$, $r = 5\\%$, $\\sigma = 20\\%$, $T = 1$: giá Black–Scholes ≈ $10.45$ (bài 50). Độ lệch chuẩn của payoff đã chiết khấu ≈ $14.7$.

| $N$ | SE $= 14.7/\\sqrt N$ | Khoảng 95% ≈ |
|---|---|---|
| 100 | 1.47 | ±2.9 |
| 10 000 | 0.147 | ±0.29 |
| 1 000 000 | 0.0147 | ±0.03 |

Muốn **giảm sai số một nửa** cần **gấp 4 lần** số mô phỏng. Vì vậy cần kỹ thuật giảm phương sai.

## Giảm phương sai và quasi-Monte Carlo

| Kỹ thuật | Ý tưởng |
|---|---|
| Antithetic | dùng cả $Z$ và $-Z$ → hai kết quả tương quan âm, sai số giảm |
| Biến điều khiển | trừ một đại lượng có giá trị đã biết (ví dụ giá cổ phiếu chiết khấu) |
| Phân tầng / LPM | rải mẫu đều trên các vùng của phân phối |
| Importance sampling | lấy mẫu nhiều hơn ở vùng quan trọng (đuôi — hữu ích cho VaR) |
| Quasi-MC (Sobol) | điểm phủ đều, sai số gần $O(1/N)$ thay vì $O(1/\\sqrt N)$ với hàm "trơn" |

\`\`\`python
import numpy as np
from scipy.stats import norm, qmc
S0, K, r, sigma, T, N = 100, 100, 0.05, 0.2, 1.0, 2**14
def price(Z):
    ST = S0 * np.exp((r - 0.5 * sigma**2) * T + sigma * np.sqrt(T) * Z)
    pay = np.exp(-r * T) * np.maximum(ST - K, 0)
    return pay.mean(), pay.std(ddof=1) / np.sqrt(len(pay))
Z = np.random.default_rng(0).standard_normal(N)
print(price(Z))                                          # ≈ (10.4, 0.11)
print(price(np.concatenate([Z[: N // 2], -Z[: N // 2]])))  # antithetic
Zq = norm.ppf(qmc.Sobol(d=1, seed=0).random(N).ravel())   # quasi-Monte Carlo
print(price(Zq)[0])                                      # rất gần 10.45
\`\`\`

## Liên hệ dự án VN30F

Monte Carlo dùng để: ước lượng phân phối lãi/lỗ của chiến lược VN30F khi biến động thay đổi; tính VaR/ES khi không có công thức (bài 59); kiểm tra độ bền của quy tắc quản lý vốn trên hàng nghìn kịch bản. Luôn báo kèm sai số Monte Carlo.`,
    en: `## The Monte Carlo pricing procedure

1. **Model** the sources of uncertainty (e.g. GBM under the risk-neutral measure: drift $= r$).
2. **Simulate** $N$ price scenarios.
3. **Compute the payoff** of the instrument in each scenario.
4. **Average** and **discount** to today.
5. **Report the standard error** $\\text{SE} = s/\\sqrt N$ and a confidence interval.

**Worked example 1 (by hand, 4 scenarios).** A call option with strike $K = 100$, $r = 5\\%$, $T = 1$. Four simulated final prices: $120, 95, 110, 80$ → payoffs $20, 0, 10, 0$ → mean $7.5$ → discounted $7.5\\,e^{-0.05} \\approx 7.13$. With 4 scenarios the estimate is still very rough.

## The error falls like $1/\\sqrt N$

**Worked example 2.** A call with $S_0 = K = 100$, $r = 5\\%$, $\\sigma = 20\\%$, $T = 1$: the Black–Scholes price ≈ $10.45$ (lesson 50). The standard deviation of the discounted payoff ≈ $14.7$.

| $N$ | SE $= 14.7/\\sqrt N$ | 95% interval ≈ |
|---|---|---|
| 100 | 1.47 | ±2.9 |
| 10,000 | 0.147 | ±0.29 |
| 1,000,000 | 0.0147 | ±0.03 |

To **halve the error** you need **four times** as many simulations. Hence variance-reduction techniques.

## Variance reduction and quasi-Monte Carlo

| Technique | Idea |
|---|---|
| Antithetic | use both $Z$ and $-Z$ → two negatively correlated results, lower error |
| Control variate | subtract a quantity with a known value (e.g. the discounted stock price) |
| Stratification / LPM | spread samples evenly over regions of the distribution |
| Importance sampling | sample more in the important region (the tail — useful for VaR) |
| Quasi-MC (Sobol) | evenly spread points, error close to $O(1/N)$ instead of $O(1/\\sqrt N)$ for "smooth" functions |

\`\`\`python
import numpy as np
from scipy.stats import norm, qmc
S0, K, r, sigma, T, N = 100, 100, 0.05, 0.2, 1.0, 2**14
def price(Z):
    ST = S0 * np.exp((r - 0.5 * sigma**2) * T + sigma * np.sqrt(T) * Z)
    pay = np.exp(-r * T) * np.maximum(ST - K, 0)
    return pay.mean(), pay.std(ddof=1) / np.sqrt(len(pay))
Z = np.random.default_rng(0).standard_normal(N)
print(price(Z))                                          # ≈ (10.4, 0.11)
print(price(np.concatenate([Z[: N // 2], -Z[: N // 2]])))  # antithetic
Zq = norm.ppf(qmc.Sobol(d=1, seed=0).random(N).ravel())   # quasi-Monte Carlo
print(price(Zq)[0])                                      # very close to 10.45
\`\`\`

## Link to the VN30F project

Monte Carlo is used to estimate the profit-and-loss distribution of a VN30F strategy when volatility changes; to compute VaR/ES when there is no formula (lesson 59); and to test a money-management rule over thousands of scenarios. Always report the Monte Carlo error alongside the result.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Who conceptualized Monte Carlo methods?",
      choices: ["Stanisław Ulam", "David B. Hertz", "Phelim Boyle", "Karl Pearson"],
      answer: 0,
      explanationVi: "Ulam đặt nền móng; Hertz đưa vào tài chính doanh nghiệp 1964; Boyle dùng cho phái sinh 1977.",
      evidence: "conceptualized by Polish mathematician Stanisław Ulam",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Phelim Boyle pioneered simulation for derivative valuation in 1964.",
      answer: "false",
      explanationVi: "Boyle: 1977. Năm 1964 là Hertz, cho tài chính doanh nghiệp.",
      evidence: "In 1977, Phelim Boyle pioneered the use of simulation in derivative valuation in his seminal Journal of Financial Economics paper.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "The underlying concept of Monte Carlo is to use randomness to solve ____ problems.",
      answer: "deterministic",
      explanationVi: "Dùng ngẫu nhiên để giải bài toán tất định (như tích phân, giá quyền chọn).",
      evidence: "The underlying concept is to use randomness to solve deterministic problems.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "quasi-Monte Carlo", definition: "uses evenly spread deterministic points instead of random ones" },
        { term: "variance reduction", definition: "techniques that lower the error of a simulation for the same N" },
        { term: "law of large numbers", definition: "the sample mean converges to the true mean" },
      ],
      explanationVi: "Ba khái niệm nền tảng của mô phỏng.",
      evidence: "More formally, the law of large numbers states that given a sample of independent and identically distributed values, the sample mean converges to the true mean.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "Why are randomized QMC points used instead of plain QMC points?",
      choices: [
        "Plain QMC points are deterministic, so their accuracy is hard to estimate",
        "Plain QMC points have many more gaps and clumps than random points",
        "Randomized points remove the need for any confidence intervals",
        "Randomized points always give an exact value of the integral",
      ],
      answer: 0,
      explanationVi: "QMC tất định → khó ước lượng sai số; RQMC cho phép lặp lại và dùng t-test.",
      evidence: "QMC points are deterministic. That makes it hard to estimate the accuracy of integrals estimated by averages over QMC points.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What does the law of large numbers NOT promise?",
      choices: [
        "That a small number of observations will match the expected value",
        "That the sample mean converges to the true mean",
        "That long-run averages of some random events are stable",
        "That a casino's earnings tend towards a predictable percentage",
      ],
      answer: 0,
      explanationVi: "Luật chỉ áp dụng cho số lượng lớn; mẫu nhỏ không có đảm bảo nào.",
      evidence: "There is no principle that a small number of observations will coincide with the expected value",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The LPM can be combined with importance sampling for even greater variance reduction.",
      answer: "true",
      explanationVi: "Kết hợp với các kỹ thuật khác như importance sampling.",
      evidence: "Additionally, we show how the LPM can be combined with other variance reduction techniques, such as importance sampling, to achieve even greater variance reduction.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, describe how to price an option by Monte Carlo and how to judge the accuracy of the result.",
      answer:
        "Simulate many risk-neutral price paths, compute the option payoff on each, then average the payoffs and discount them to today. The accuracy is measured by the standard error, the sample standard deviation divided by the square root of the number of simulations, which gives a confidence interval for the price.",
      explanationVi: "Đủ: mô phỏng → payoff → trung bình → chiết khấu; sai số chuẩn s/√N.",
      evidence:
        "Monte Carlo methods are used in corporate finance and mathematical finance to value and analyze (complex) instruments, portfolios and investments by simulating the various sources of uncertainty affecting their value, and then determining the distribution of their value over the range of resultant outcomes.",
    },
  ],
  glossary: [
    {
      id: "monte-carlo-method",
      term: "Monte Carlo method",
      pos: "noun",
      definitionEn: "Estimating quantities by repeated random sampling.",
      meaningVi: "phương pháp Monte Carlo",
      exampleSentence: "Monte Carlo methods are often implemented using computer simulations.",
      kind: "technical",
    },
    {
      id: "random-sampling",
      term: "random sampling",
      pos: "noun",
      definitionEn: "Drawing values at random from a distribution.",
      meaningVi: "lấy mẫu ngẫu nhiên",
      exampleSentence:
        "Monte Carlo methods, also called the Monte Carlo experiments or Monte Carlo simulations, are a broad class of computational algorithms based on repeated random sampling for obtaining numerical results, conceptualized by Polish mathematician Stanisław Ulam.",
      kind: "technical",
    },
    {
      id: "numerical-integration",
      term: "numerical integration",
      pos: "noun",
      definitionEn: "Computing an integral approximately with numbers rather than a formula.",
      meaningVi: "tích phân số",
      exampleSentence:
        "Monte Carlo methods are mainly used in three distinct problem classes: optimization, numerical integration, and non-uniform random variate generation, available for modeling phenomena with significant input uncertainties, e.g. risk assessments for nuclear power plants.",
      kind: "technical",
    },
    {
      id: "law-of-large-numbers",
      term: "law of large numbers",
      pos: "noun",
      definitionEn: "The result that the average of many independent samples approaches the true mean.",
      meaningVi: "luật số lớn",
      exampleSentence: "The law of large numbers is important because it guarantees stable long-term results for the averages of some random events.",
      kind: "technical",
    },
    {
      id: "stochastic-asset-model",
      term: "stochastic asset model",
      pos: "noun",
      definitionEn: "A random model of how asset prices evolve, used to simulate scenarios.",
      meaningVi: "mô hình tài sản ngẫu nhiên",
      exampleSentence: "This is usually done by help of stochastic asset models.",
      kind: "technical",
    },
    {
      id: "quasi-random",
      term: "quasi-random",
      pos: "adjective",
      definitionEn: "Evenly spread, deterministic numbers that imitate random sampling.",
      meaningVi: "tựa ngẫu nhiên",
      exampleSentence: "It also touches on the use of so-called \"quasi-random\" methods such as the use of Sobol sequences.",
      kind: "technical",
    },
    {
      id: "discrepancy",
      term: "discrepancy",
      pos: "noun",
      definitionEn: "A measure of how unevenly points cover a space.",
      meaningVi: "độ lệch phân bố (discrepancy)",
      exampleSentence: "From the Koksma-Hlawka inequality, we know that low discrepancy reduces a bound on integration error.",
      kind: "technical",
    },
    {
      id: "replication",
      term: "replication",
      pos: "noun",
      definitionEn: "Here, an independent repeat of a randomized computation.",
      meaningVi: "lần lặp độc lập",
      exampleSentence: "One can make R independent replications of RQMC points to see how stable a computation is.",
      kind: "academic",
    },
    {
      id: "variance-reduction",
      term: "variance reduction",
      pos: "noun",
      definitionEn: "Techniques that make a simulation estimate less noisy for the same number of samples.",
      meaningVi: "giảm phương sai",
      exampleSentence:
        "We show how the LPM can be utilized to sample from arbitrary continuous distributions and thereby give powerful variance reduction in general cases.",
      kind: "technical",
    },
    {
      id: "stratification",
      term: "stratification",
      pos: "noun",
      definitionEn: "Dividing a distribution into regions and sampling from each one.",
      meaningVi: "phân tầng",
      exampleSentence:
        "The method creates an \"automatic stratification\" on any continuous distribution, of any dimension, and selects a \"thin\" well-spread sample.",
      kind: "technical",
    },
  ],
};
