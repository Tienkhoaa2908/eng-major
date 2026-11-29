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

export const lesson44: Lesson = {
  id: "brownian-motion-ito",
  number: 44,
  moduleId: "m8",
  title: { en: "Random walks, Brownian motion and an introduction to Itô calculus", vi: "Bước ngẫu nhiên, chuyển động Brown, giải tích Itô" },
  readingSkill: "Định nghĩa hình thức",
  objectivesVi: [
    "Định nghĩa bước ngẫu nhiên và chuyển động Brown; nêu các tính chất: gia số độc lập, phân phối chuẩn, phương sai tăng theo thời gian.",
    "Viết phương trình vi phân ngẫu nhiên của GBM và nghiệm của nó; tính trung vị, trung bình, khoảng giá trong một năm.",
    "Áp dụng bổ đề Itô cho ln S và giải thích số hạng −σ²/2 (liên hệ volatility drag).",
    "Đọc định nghĩa hình thức: tìm loại đối tượng (stochastic process), miền thời gian, tính chất xác định.",
  ],
  prerequisites: ["random-variables", "sampling-clt", "returns-compounding", "risk-volatility"],
  readingSkillDetail: {
    explanationVi: `Định nghĩa toán học có khuôn rất chặt: **tên — loại đối tượng — miền — tính chất xác định**.

| Phần | Ví dụ |
|---|---|
| Tên (và tên khác) | the Wiener process (or Brownian motion, …) |
| Loại đối tượng | is a … stochastic process / is a result |
| Miền, kiểu giá trị | real-valued, continuous-time |
| Tính chất xác định | in which the logarithm … follows a Brownian motion with drift |
| Dùng để làm gì | used in Itô calculus to find the differential of … |

Mẹo: chép định nghĩa thành dạng gạch đầu dòng: *GBM — stochastic process — continuous time — log follows BM with drift*. Đề hỏi "Which of the following is TRUE of a GBM?" sẽ kiểm tra đúng từng gạch đầu dòng này.`,
    examples: [
      "In mathematics, a random walk is a stochastic process that describes a path that consists of a succession of random steps on some mathematical space.",
      "In mathematics, the Wiener process (or Brownian motion, due to its historical connection with the physical process of the same name) is a real-valued continuous-time stochastic process named after Norbert Wiener.",
      "A geometric Brownian motion (GBM), also known as an exponential Brownian motion, is a continuous-time stochastic process in which the logarithm of the randomly varying quantity follows a Brownian motion with drift.",
      "In mathematics, Itô's lemma or Itô's formula is a result used in Itô calculus to find the differential of a time-dependent function of a stochastic process.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: in the simplest random walk on the integers, what happens at each step?",
      choices: [
        "It moves +1 or −1 with equal probability",
        "It always moves +1, then stops",
        "It jumps to a random integer anywhere",
        "It stays at 0 with probability one half",
      ],
      answer: 0,
      explanationVi: "Mỗi bước +1 hoặc −1, xác suất bằng nhau.",
      evidence: "An elementary example of a random walk is one on the integer number line ℤ which starts at 0, and at each step moves +1 or −1 with equal probability.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: geometric Brownian motion is used to model stock prices in the Black–Scholes model.",
      answer: "true",
      explanationVi: "GBM là mô hình giá cổ phiếu trong Black–Scholes (bài 50).",
      evidence: "in particular, it is used in mathematical finance to model stock prices in the Black–Scholes model",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Random walk",
      level: "B2",
      source: wiki("Random walk", "Random_walk", 1388561965),
      text: `In mathematics, a random walk is a stochastic process that describes a path that consists of a succession of random steps on some mathematical space.

An elementary example of a random walk is one on the integer number line ℤ which starts at 0, and at each step moves +1 or −1 with equal probability. Other examples include the path traced by a molecule as it travels in a liquid or a gas (see Brownian motion), the search path of a foraging animal, or the price of a fluctuating stock and the financial status of a gambler. Random walks have applications to engineering and many scientific fields including ecology, psychology, computer science, physics, chemistry, biology, economics, and sociology. The term random walk was first introduced by Karl Pearson in 1905.

Realizations of random walks can be obtained by Monte Carlo simulation.

In certain text, random walk is sometimes known as a drunkard's walk.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Who first introduced the term \"random walk\", and when?",
          choices: ["Karl Pearson, in 1905", "Norbert Wiener, in 1905", "Kiyosi Itô, in 1951", "Karl Pearson, in 1951"],
          answer: 0,
          explanationVi: "Pearson 1905. Wiener: quá trình Wiener; Itô: 1951.",
          evidence: "The term random walk was first introduced by Karl Pearson in 1905.",
        },
      ],
    },
    {
      id: "r2",
      title: "Wiener process",
      level: "C1",
      source: wiki("Wiener process", "Wiener_process", 1383450388, "; trích đoạn 1, bốn câu đầu đoạn 2 và câu cuối đoạn 3"),
      text: `In mathematics, the Wiener process (or Brownian motion, due to its historical connection with the physical process of the same name) is a real-valued continuous-time stochastic process named after Norbert Wiener. It is one of the best known Lévy processes (càdlàg stochastic processes with stationary independent increments). It occurs frequently in pure and applied mathematics, economics, quantitative finance, evolutionary biology, and physics.

The Wiener process plays an important role in both pure and applied mathematics. In pure mathematics, the Wiener process gave rise to the study of continuous time martingales. It is a key process in terms of which more complicated stochastic processes can be described. As such, it plays a vital role in stochastic calculus, diffusion processes and even potential theory.

The Wiener process is prominent in the mathematical theory of finance as well, in particular the Black–Scholes option pricing model.`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "The Wiener process is one of the best known Lévy processes, which have stationary independent ____.",
          answer: "increments",
          accept: ["increment"],
          explanationVi: "Gia số độc lập, dừng: thay đổi trên các đoạn không chồng nhau độc lập và chỉ phụ thuộc độ dài đoạn.",
          evidence: "It is one of the best known Lévy processes (càdlàg stochastic processes with stationary independent increments).",
        },
      ],
    },
    {
      id: "r3",
      title: "Geometric Brownian motion",
      level: "C1",
      source: wiki("Geometric Brownian motion", "Geometric_Brownian_motion", 1354252393),
      text: `A geometric Brownian motion (GBM), also known as an exponential Brownian motion, is a continuous-time stochastic process in which the logarithm of the randomly varying quantity follows a Brownian motion with drift. It is an important example of stochastic processes satisfying a stochastic differential equation (SDE); in particular, it is used in mathematical finance to model stock prices in the Black–Scholes model.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "In a GBM, what follows a Brownian motion with drift?",
          choices: [
            "The logarithm of the quantity",
            "The square of the quantity",
            "The quantity itself, unchanged",
            "The time between price changes",
          ],
          answer: 0,
          explanationVi: "ln S là Brownian motion có trôi → S luôn dương, phân phối log-chuẩn.",
          evidence: "in which the logarithm of the randomly varying quantity follows a Brownian motion with drift",
        },
      ],
    },
    {
      id: "r4",
      title: "Itô's lemma",
      level: "C1",
      source: wiki("Itô's lemma", "It%C3%B4%27s_lemma", 1386004521),
      text: `In mathematics, Itô's lemma or Itô's formula is a result used in Itô calculus to find the differential of a time-dependent function of a stochastic process. It serves as the stochastic calculus counterpart of the chain rule. It can be heuristically derived by forming the Taylor series expansion of the function up to its second derivatives, and retaining terms up to first order in the time increment and second order in the Wiener process increment. Itô's lemma is widely employed in mathematical finance, and its best known application is in the derivation of the Black–Scholes equation for option values.

This result was discovered by Japanese mathematician Kiyosi Itô in 1951.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What is Itô's lemma the stochastic calculus counterpart of?",
          choices: ["The chain rule", "The law of large numbers", "The central limit theorem", "Bayes' theorem"],
          answer: 0,
          explanationVi: "Quy tắc dây chuyền cho hàm của quá trình ngẫu nhiên (bài 18 dùng quy tắc dây chuyền thường).",
          evidence: "It serves as the stochastic calculus counterpart of the chain rule.",
        },
      ],
    },
    {
      id: "r5",
      title: "GBM for DeFi liquidation risk (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2505.08100",
        title: "DeFi Liquidation Risk Modeling Using Geometric Brownian Motion — arXiv:2505.08100",
        author: "Timofei Belenko, Georgii Vosorov",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn bộ abstract.",
      },
      text: `In this paper, we propose an analytical method to compute the collateral liquidation probability in decentralized finance (DeFi) stablecoin single-collateral lending. Our approach models the collateral exchange rate as a zero-drift geometric Brownian motion, and derives the probability of it crossing the liquidation threshold. Unlike most existing methods that rely on computationally intensive simulations such as Monte Carlo, our formula provides a lightweight, exact solution. This advancement offers a more efficient alternative for risk assessment in DeFi platforms.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "How does the authors' method differ from most existing methods?",
          choices: [
            "It gives an exact formula instead of relying on simulations",
            "It uses Monte Carlo simulations instead of a formula",
            "It assumes the exchange rate has a large positive drift",
            "It works only for lending with many types of collateral",
          ],
          answer: 0,
          explanationVi: "Công thức giải tích chính xác thay cho mô phỏng Monte Carlo (bài 45). B đảo ý.",
          evidence: "Unlike most existing methods that rely on computationally intensive simulations such as Monte Carlo, our formula provides a lightweight, exact solution.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Từ bước ngẫu nhiên đến chuyển động Brown

Bước ngẫu nhiên đơn giản: $S_n = X_1 + \\dots + X_n$, $X_i = \\pm 1$. $E[S_n] = 0$, $\\operatorname{Var}(S_n) = n$ → độ lệch chuẩn tăng như $\\sqrt n$. Thu nhỏ bước và thời gian (định lý giới hạn trung tâm, bài 4) → **chuyển động Brown** $W_t$:

1. $W_0 = 0$;
2. gia số độc lập: $W_t - W_s$ độc lập với quá khứ;
3. $W_t - W_s \\sim N(0,\\ t - s)$;
4. quỹ đạo liên tục (nhưng không khả vi ở đâu cả).

## Chuyển động Brown hình học (GBM)

$$dS_t = \\mu S_t\\,dt + \\sigma S_t\\,dW_t$$

Đọc: *the change in S equals mu S dt plus sigma S dW* — phần trôi (drift) và phần nhiễu, cả hai tỉ lệ với giá.

## Bổ đề Itô cho $\\ln S$

Với $f(S) = \\ln S$: $f' = 1/S$, $f'' = -1/S^2$, và quy tắc $(dW)^2 = dt$:

$$d\\ln S = \\frac{1}{S}dS - \\frac{1}{2}\\frac{1}{S^2}(dS)^2 = \\left(\\mu - \\frac{\\sigma^2}{2}\\right)dt + \\sigma\\,dW_t$$

$$\\Rightarrow\\quad S_t = S_0 \\exp\\!\\Big(\\big(\\mu - \\tfrac{\\sigma^2}{2}\\big)t + \\sigma W_t\\Big)$$

Số hạng $-\\sigma^2/2$ chính là **volatility drag** của bài 37 — xuất hiện vì đạo hàm bậc hai không bị bỏ qua như trong giải tích thường.

## Ví dụ có lời giải

VN30F ở $S_0 = 1300$; giả sử $\\mu = 8\\%$, $\\sigma = 20\\%$/năm, $t = 1$ năm.

- Trung vị: $1300\\, e^{(0.08 - 0.02)} = 1300\\, e^{0.06} \\approx 1380$.
- Trung bình: $1300\\, e^{0.08} \\approx 1408$ (trung bình > trung vị do phân phối log-chuẩn lệch phải).
- Khoảng 95%: $\\ln S_1 \\sim N(\\ln 1300 + 0.06,\\ 0.2^2)$ → $1300\\, e^{0.06 \\pm 1.96 \\times 0.2}$ ≈ **[933, 2043]**.

\`\`\`python
import numpy as np
rng = np.random.default_rng(0)
S0, mu, sigma, T, n = 1300, 0.08, 0.20, 1.0, 250
dt = T / n
Z = rng.standard_normal((10_000, n))
logS = np.log(S0) + np.cumsum((mu - 0.5 * sigma**2) * dt + sigma * np.sqrt(dt) * Z, axis=1)
S_T = np.exp(logS[:, -1])
print(np.median(S_T), S_T.mean())          # ≈ 1380, ≈ 1408
\`\`\`

## Giới hạn

GBM giả định biến động không đổi và lợi suất log phân phối chuẩn — trái với đuôi dày và biến động tụ cụm (bài 38). Vẫn là điểm khởi đầu chuẩn cho định giá quyền chọn (bài 50) và mô phỏng (bài 45).

## Liên hệ dự án VN30F

Khoảng giá một năm [933, 2043] cho thấy độ bất định rất lớn ngay cả với giả định "hiền". Mô phỏng GBM là cách nhanh để kiểm tra một quy tắc dừng lỗ hoặc quy mô vị thế trước khi dùng dữ liệu thật.`,
    en: `## From random walks to Brownian motion

A simple random walk: $S_n = X_1 + \\dots + X_n$, $X_i = \\pm 1$. $E[S_n] = 0$, $\\operatorname{Var}(S_n) = n$ → the standard deviation grows like $\\sqrt n$. Shrinking the steps and the time (the central limit theorem, lesson 4) → **Brownian motion** $W_t$:

1. $W_0 = 0$;
2. independent increments: $W_t - W_s$ is independent of the past;
3. $W_t - W_s \\sim N(0,\\ t - s)$;
4. continuous paths (but differentiable nowhere).

## Geometric Brownian motion (GBM)

$$dS_t = \\mu S_t\\,dt + \\sigma S_t\\,dW_t$$

Read: *the change in S equals mu S dt plus sigma S dW* — a drift part and a noise part, both proportional to the price.

## Itô's lemma for $\\ln S$

With $f(S) = \\ln S$: $f' = 1/S$, $f'' = -1/S^2$, and the rule $(dW)^2 = dt$:

$$d\\ln S = \\frac{1}{S}dS - \\frac{1}{2}\\frac{1}{S^2}(dS)^2 = \\left(\\mu - \\frac{\\sigma^2}{2}\\right)dt + \\sigma\\,dW_t$$

$$\\Rightarrow\\quad S_t = S_0 \\exp\\!\\Big(\\big(\\mu - \\tfrac{\\sigma^2}{2}\\big)t + \\sigma W_t\\Big)$$

The $-\\sigma^2/2$ term is exactly the **volatility drag** of lesson 37 — it appears because the second-derivative term is not negligible, unlike in ordinary calculus.

## Worked example

VN30F at $S_0 = 1300$; assume $\\mu = 8\\%$, $\\sigma = 20\\%$ a year, $t = 1$ year.

- Median: $1300\\, e^{(0.08 - 0.02)} = 1300\\, e^{0.06} \\approx 1380$.
- Mean: $1300\\, e^{0.08} \\approx 1408$ (mean > median because the lognormal is right-skewed).
- 95% range: $\\ln S_1 \\sim N(\\ln 1300 + 0.06,\\ 0.2^2)$ → $1300\\, e^{0.06 \\pm 1.96 \\times 0.2}$ ≈ **[933, 2043]**.

\`\`\`python
import numpy as np
rng = np.random.default_rng(0)
S0, mu, sigma, T, n = 1300, 0.08, 0.20, 1.0, 250
dt = T / n
Z = rng.standard_normal((10_000, n))
logS = np.log(S0) + np.cumsum((mu - 0.5 * sigma**2) * dt + sigma * np.sqrt(dt) * Z, axis=1)
S_T = np.exp(logS[:, -1])
print(np.median(S_T), S_T.mean())          # ≈ 1380, ≈ 1408
\`\`\`

## Limits

GBM assumes constant volatility and normally distributed log returns — at odds with fat tails and volatility clustering (lesson 38). It is still the standard starting point for option pricing (lesson 50) and simulation (lesson 45).

## Link to the VN30F project

A one-year range of [933, 2043] shows how large the uncertainty is even under "gentle" assumptions. Simulating GBM is a quick way to test a stop-loss rule or a position-sizing rule before using real data.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What is another name for the Wiener process?",
      choices: ["Brownian motion", "Random walk", "Geometric Brownian motion", "Itô's formula"],
      answer: 0,
      explanationVi: "Quá trình Wiener = chuyển động Brown.",
      evidence: "the Wiener process (or Brownian motion, due to its historical connection with the physical process of the same name)",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Itô's lemma was discovered by Kiyosi Itô in 1951.",
      answer: "true",
      explanationVi: "Đúng theo bài đọc 4.",
      evidence: "This result was discovered by Japanese mathematician Kiyosi Itô in 1951.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "In pure mathematics, the Wiener process gave rise to the study of continuous time ____.",
      answer: "martingales",
      accept: ["martingale"],
      explanationVi: "Martingale: quá trình mà kỳ vọng tương lai bằng giá trị hiện tại.",
      evidence: "In pure mathematics, the Wiener process gave rise to the study of continuous time martingales.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each concept with its definition.",
      pairs: [
        { term: "random walk", definition: "a path made of a succession of random steps" },
        { term: "geometric Brownian motion", definition: "a process whose logarithm is a Brownian motion with drift" },
        { term: "Itô's lemma", definition: "finds the differential of a function of a stochastic process" },
      ],
      explanationVi: "Ba định nghĩa hình thức của bài.",
      evidence: "In mathematics, a random walk is a stochastic process that describes a path that consists of a succession of random steps on some mathematical space.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "How can Itô's lemma be heuristically derived?",
      choices: [
        "From a Taylor expansion kept to second order in the Wiener increment",
        "From a Taylor expansion kept to first order in every increment",
        "From the law of large numbers applied to random walks",
        "From Monte Carlo simulation of many price paths",
      ],
      answer: 0,
      explanationVi: "Giữ bậc một theo dt nhưng bậc hai theo dW — vì (dW)² = dt. B là bẫy giải tích thường.",
      evidence: "It can be heuristically derived by forming the Taylor series expansion of the function up to its second derivatives, and retaining terms up to first order in the time increment and second order in the Wiener process increment.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "How do Belenko and Vosorov model the collateral exchange rate?",
      choices: [
        "As a zero-drift geometric Brownian motion",
        "As a random walk on the integers",
        "As a GBM with a large positive drift",
        "As a constant that never changes",
      ],
      answer: 0,
      explanationVi: "GBM không trôi, rồi tính xác suất chạm ngưỡng thanh lý.",
      evidence: "Our approach models the collateral exchange rate as a zero-drift geometric Brownian motion",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Realizations of random walks can be obtained by Monte Carlo simulation.",
      answer: "true",
      explanationVi: "Mô phỏng Monte Carlo (bài 45) tạo các quỹ đạo của bước ngẫu nhiên.",
      evidence: "Realizations of random walks can be obtained by Monte Carlo simulation.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain where the −σ²/2 term in the solution of a GBM comes from.",
      answer:
        "Applying Itô's lemma to ln S keeps the second-derivative term because (dW)² equals dt rather than zero. That term contributes −σ²/2 to the drift of the log price, which is why the median grows more slowly than the mean.",
      explanationVi: "Ý chính: Itô giữ số hạng bậc hai → −σ²/2 → trung vị < trung bình.",
      evidence: "It can be heuristically derived by forming the Taylor series expansion of the function up to its second derivatives",
    },
  ],
  glossary: [
    {
      id: "random-walk",
      term: "random walk",
      pos: "noun",
      definitionEn: "A path built from a sequence of random steps.",
      meaningVi: "bước ngẫu nhiên",
      exampleSentence: "In certain text, random walk is sometimes known as a drunkard's walk.",
      kind: "technical",
    },
    {
      id: "stochastic-process",
      term: "stochastic process",
      pos: "noun",
      definitionEn: "A collection of random variables indexed by time.",
      meaningVi: "quá trình ngẫu nhiên",
      exampleSentence: "In mathematics, a random walk is a stochastic process that describes a path that consists of a succession of random steps on some mathematical space.",
      kind: "technical",
    },
    {
      id: "wiener-process",
      term: "Wiener process",
      pos: "noun",
      definitionEn: "Brownian motion: continuous paths with independent, normally distributed increments.",
      meaningVi: "quá trình Wiener (chuyển động Brown)",
      exampleSentence: "The Wiener process plays an important role in both pure and applied mathematics.",
      kind: "technical",
    },
    {
      id: "independent-increments",
      term: "independent increments",
      pos: "noun",
      definitionEn: "Changes over non-overlapping time intervals that do not depend on each other.",
      meaningVi: "gia số độc lập",
      exampleSentence: "It is one of the best known Lévy processes (càdlàg stochastic processes with stationary independent increments).",
      kind: "technical",
    },
    {
      id: "drift",
      term: "drift",
      pos: "noun",
      definitionEn: "The deterministic trend part of a stochastic process.",
      meaningVi: "độ trôi (xu hướng)",
      exampleSentence:
        "A geometric Brownian motion (GBM), also known as an exponential Brownian motion, is a continuous-time stochastic process in which the logarithm of the randomly varying quantity follows a Brownian motion with drift.",
      kind: "technical",
    },
    {
      id: "geometric-brownian-motion",
      term: "geometric Brownian motion",
      pos: "noun",
      definitionEn: "A process whose log follows Brownian motion with drift; the standard model of stock prices.",
      meaningVi: "chuyển động Brown hình học (GBM)",
      exampleSentence:
        "A geometric Brownian motion (GBM), also known as an exponential Brownian motion, is a continuous-time stochastic process in which the logarithm of the randomly varying quantity follows a Brownian motion with drift.",
      kind: "technical",
    },
    {
      id: "sde",
      term: "stochastic differential equation",
      pos: "noun",
      definitionEn: "An equation describing how a random process changes, with a noise term dW.",
      meaningVi: "phương trình vi phân ngẫu nhiên (SDE)",
      exampleSentence:
        "It is an important example of stochastic processes satisfying a stochastic differential equation (SDE); in particular, it is used in mathematical finance to model stock prices in the Black–Scholes model.",
      kind: "technical",
    },
    {
      id: "itos-lemma",
      term: "Itô's lemma",
      pos: "noun",
      definitionEn: "The chain rule of stochastic calculus, with an extra second-order term.",
      meaningVi: "bổ đề Itô",
      exampleSentence:
        "Itô's lemma is widely employed in mathematical finance, and its best known application is in the derivation of the Black–Scholes equation for option values.",
      kind: "technical",
    },
    {
      id: "martingale",
      term: "martingale",
      pos: "noun",
      definitionEn: "A process whose expected future value, given the present, equals its present value.",
      meaningVi: "martingale",
      exampleSentence: "In pure mathematics, the Wiener process gave rise to the study of continuous time martingales.",
      kind: "technical",
    },
    {
      id: "heuristically",
      term: "heuristically",
      pos: "adverb",
      definitionEn: "In an informal, intuitive way rather than a rigorous proof.",
      meaningVi: "một cách trực quan (không chặt chẽ)",
      exampleSentence:
        "It can be heuristically derived by forming the Taylor series expansion of the function up to its second derivatives, and retaining terms up to first order in the time increment and second order in the Wiener process increment.",
      kind: "academic",
    },
  ],
};
