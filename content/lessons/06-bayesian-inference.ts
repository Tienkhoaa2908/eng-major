import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-29";

export const lesson06: Lesson = {
  id: "bayesian-inference",
  number: 6,
  moduleId: "m1",
  title: { en: "Bayesian inference", vi: "Suy luận Bayes" },
  readingSkill: "Nguyên nhân – kết quả",
  objectivesVi: [
    "Phát biểu định lý Bayes và dùng nó để đảo ngược xác suất có điều kiện.",
    "Phân biệt prior, likelihood, posterior; giải thích cách Bayes cập nhật niềm tin khi có dữ liệu mới.",
    "Tính posterior Beta–Binomial cho tỷ lệ thắng của một chiến lược và giải thích hiệu ứng co rút (shrinkage).",
    "Giải thích vì sao cần MCMC hoặc suy luận biến phân (variational inference) khi posterior không có dạng đóng.",
  ],
  prerequisites: ["hypothesis-testing"],
  readingSkillDetail: {
    explanationVi: `Văn bản khoa học liên kết ý bằng **quan hệ nhân quả**. Nhận ra chúng giúp bạn theo được *vì sao* một phương pháp ra đời.

| Tín hiệu | Chức năng |
|---|---|
| **because, since, as** | nêu nguyên nhân |
| **hence, thus, therefore, so** | nêu kết quả / hệ quả |
| **allowing / enabling X to …** | kết quả là có thể làm được X |
| **make it + tính từ** | gây ra tính chất (make it applicable) |
| **leading to, resulting in** | dẫn tới |

Mẹo: khi thấy *hence/thus*, quay lại câu trước để tìm **nguyên nhân** — thường là một hạn chế (ở đây: tính toán bất khả thi).`,
    examples: [
      "In probability theory, Bayes' theorem (alternatively Bayes' law or Bayes' rule), named after Thomas Bayes, gives a mathematical rule for inverting conditional probabilities, allowing the probability of a cause to be found given its effect.",
      "Its flexibility and extensibility make it applicable to a large suite of problems.",
      "Hence methods for Bayesian inference have historically either been significantly approximate, e.g., the Laplace approximation, or achieve samples from the exact solution at significant computational expense, e.g., Markov Chain Monte Carlo methods.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: a test for a rare disease comes back positive. What extra information matters most for how likely the patient is ill?",
      choices: ["How common the disease is in the population", "How expensive and widely used the test is", "How long the patient waited for the result", "How many times the test has been repeated"],
      answer: 0,
      explanationVi: "Cần tỷ lệ mắc bệnh (prior) và độ chính xác của xét nghiệm (likelihood). Bệnh càng hiếm, kết quả dương tính càng dễ là dương tính giả.",
      evidence:
        "For example, with Bayes' theorem, the probability that a patient has a disease given that they tested positive for that disease can be found using the probability that the test yields a positive result when the disease is present.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: Bayesian inference updates probabilities as new data arrive.",
      answer: "true",
      explanationVi: "Cập nhật niềm tin theo dữ liệu mới là tinh thần cốt lõi của Bayes.",
      evidence: "and update it as more information becomes available",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Bayes' theorem",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Bayes%27_theorem",
        title: "Bayes' theorem — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1381079899; bỏ cặp ngoặc rỗng sau tên Thomas Bayes.",
      },
      text: `In probability theory, Bayes' theorem (alternatively Bayes' law or Bayes' rule), named after Thomas Bayes, gives a mathematical rule for inverting conditional probabilities, allowing the probability of a cause to be found given its effect. For example, with Bayes' theorem, the probability that a patient has a disease given that they tested positive for that disease can be found using the probability that the test yields a positive result when the disease is present. The theorem was developed in the 18th century by Bayes and independently by Pierre-Simon Laplace.

One of Bayes' theorem's many applications is Bayesian inference, an approach to statistical inference, where it is used to invert the probability of observations given a model configuration (i.e., the likelihood function) to obtain the probability of the model configuration given the observations (i.e., the posterior probability).`,
      guided: [
        {
          id: "g1",
          type: "true-false-not-given",
          prompt: "Bayesian inference is one of the applications of Bayes' theorem.",
          answer: "true",
          explanationVi: "Đoạn 2 nói rõ suy luận Bayes là một ứng dụng của định lý.",
          evidence: "One of Bayes' theorem's many applications is Bayesian inference",
        },
      ],
    },
    {
      id: "r2",
      title: "Bayesian inference",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Bayesian_inference",
        title: "Bayesian inference — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1385049036; bỏ phần phiên âm.",
      },
      text: `Bayesian inference is a method of statistical inference in which Bayes' theorem is used to calculate a probability of a hypothesis, given prior evidence, and update it as more information becomes available. Fundamentally, Bayesian inference uses a prior distribution to estimate posterior probabilities. Bayesian inference is an important technique in statistics, and especially in mathematical statistics. Bayesian updating is particularly important in the dynamic analysis of a sequence of data. Bayesian inference has found application in a wide range of activities, including science, engineering, philosophy, medicine, sport, psychology, and law. In the philosophy of decision theory, Bayesian inference is closely related to subjective probability, often called "Bayesian probability".`,
      guided: [
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "Bayesian updating is particularly important for…",
          choices: ["the dynamic analysis of a sequence of data", "the analysis of a single fixed data set", "choosing between frequentist and Bayesian methods", "the philosophy of decision theory"],
          answer: 0,
          explanationVi: "Dữ liệu đến tuần tự (như giá thị trường) → cập nhật posterior liên tục.",
          evidence: "Bayesian updating is particularly important in the dynamic analysis of a sequence of data.",
        },
      ],
    },
    {
      id: "r3",
      title: "PyMC: Bayesian modelling in Python",
      level: "B2",
      source: {
        url: "https://github.com/pymc-devs/pymc",
        title: "PyMC README",
        author: "The PyMC developers",
        license: "Apache-2.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Đoạn giới thiệu và mục Features; bỏ liên kết và ký hiệu reStructuredText.",
      },
      text: `PyMC (formerly PyMC3) is a Python package for Bayesian statistical modeling focusing on advanced Markov chain Monte Carlo (MCMC) and variational inference (VI) algorithms. Its flexibility and extensibility make it applicable to a large suite of problems.

Features:
Intuitive model specification syntax, for example, x ~ N(0,1) translates to x = Normal('x',0,1)
Powerful sampling algorithms, such as the No U-Turn Sampler, allow complex models with thousands of parameters with little specialized knowledge of fitting algorithms.
Variational inference: ADVI for fast approximate posterior estimation as well as mini-batch ADVI for large data sets.
Transparent support for missing value imputation`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "In PyMC, x ~ N(0,1) translates to x = ____('x',0,1).",
          answer: "Normal",
          explanationVi: "Cú pháp mô hình gần với ký hiệu toán: x ~ N(0, 1) → pm.Normal.",
          evidence: "Intuitive model specification syntax, for example, x ~ N(0,1) translates to x = Normal('x',0,1)",
        },
      ],
    },
    {
      id: "r4",
      title: "Why approximate Bayesian inference? (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2007.02725",
        title: "The FMRIB Variational Bayesian Inference Tutorial II: Stochastic Variational Bayes — arXiv:2007.02725",
        author: "Michael A. Chappell, Mark W. Woolrich",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Sáu câu đầu của abstract.",
      },
      text: `Bayesian methods have proved powerful in many applications for the inference of model parameters from data. These methods are based on Bayes' theorem, which itself is deceptively simple. However, in practice the computations required are intractable even for simple cases. Hence methods for Bayesian inference have historically either been significantly approximate, e.g., the Laplace approximation, or achieve samples from the exact solution at significant computational expense, e.g., Markov Chain Monte Carlo methods. Since around the year 2000 so-called Variational approaches to Bayesian inference have been increasingly deployed. In its most general form Variational Bayes (VB) involves approximating the true posterior probability distribution via another more 'manageable' distribution, the aim being to achieve as good an approximation as possible.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "Why were approximate methods needed for Bayesian inference?",
          choices: ["The computations are intractable even for simple cases", "Bayes' theorem itself is too complex to apply directly", "Prior distributions cannot be chosen in an objective way", "The exact posterior has few practical applications"],
          answer: 0,
          explanationVi: "Định lý thì đơn giản, nhưng tích phân để tính posterior thường không tính được trực tiếp → phải xấp xỉ.",
          evidence: "However, in practice the computations required are intractable even for simple cases.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Định lý Bayes

$$P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}$$

Đọc là: *the probability of A given B equals the probability of B given A times the probability of A, divided by the probability of B.*

Trong suy luận, $A$ là tham số / giả thuyết $\\theta$, $B$ là dữ liệu $D$:

$$\\underbrace{p(\\theta \\mid D)}_{\\text{posterior}} \\propto \\underbrace{p(D \\mid \\theta)}_{\\text{likelihood}} \\times \\underbrace{p(\\theta)}_{\\text{prior}}$$

- **Prior**: niềm tin trước khi thấy dữ liệu.
- **Likelihood**: dữ liệu "hợp" với từng giá trị $\\theta$ đến đâu.
- **Posterior**: niềm tin đã cập nhật. Posterior hôm nay là prior của ngày mai.

## Ví dụ có lời giải 1: xét nghiệm bệnh hiếm

Tỷ lệ mắc 1%, xét nghiệm phát hiện đúng 99% người bệnh, dương tính giả 5% ở người khoẻ.

1. $P(+) = 0.99 \\times 0.01 + 0.05 \\times 0.99 = 0.0099 + 0.0495 = 0.0594$
2. $P(\\text{bệnh} \\mid +) = 0.0099 / 0.0594 \\approx 16.7\\%$

Chỉ 1/6! Vì bệnh hiếm, phần lớn ca dương tính là dương tính giả. Trong quant tương tự: tín hiệu "có alpha" từ một backtest đẹp vẫn nhiều khả năng là giả nếu alpha thật vốn hiếm (prior thấp).

## Ví dụ có lời giải 2: tỷ lệ thắng của một chiến lược (Beta–Binomial)

Prior $\\text{Beta}(10, 10)$: tin rằng tỷ lệ thắng quanh 50%, tương đương "đã thấy" 10 thắng 10 thua. Quan sát 30 thắng trong 50 lệnh.

1. Posterior: $\\text{Beta}(10 + 30,\\ 10 + 20) = \\text{Beta}(40, 30)$.
2. Trung bình posterior $= 40/70 \\approx 0.571$, thấp hơn tỷ lệ thô $30/50 = 0.60$ → **co rút** (*shrinkage*) về prior.
3. Khoảng tin cậy Bayes 95% (*credible interval*) xấp xỉ $[0.46, 0.68]$ — có thể nói "95% xác suất tỷ lệ thắng nằm trong khoảng này" (khác với khoảng tin cậy tần suất ở bài 4).

\`\`\`python
from scipy.stats import beta
post = beta(40, 30)
post.mean(), post.ppf([0.025, 0.975])
\`\`\`

## Khi không có công thức đóng

Prior Beta + likelihood Binomial cho posterior Beta (**liên hợp** — *conjugate*). Với mô hình thực tế (nhiều tham số, phân phối đuôi dày), tích phân ở mẫu số không tính được → *intractable*. Hai lối thoát:

- **MCMC** (ví dụ No U-Turn Sampler trong PyMC): rút mẫu từ posterior chính xác, tốn thời gian.
- **Suy luận biến phân (VI)**: xấp xỉ posterior bằng một phân phối dễ xử lý hơn, nhanh hơn nhưng có sai số.

Trong quant, Bayes xuất hiện ở ước lượng lợi suất kỳ vọng có co rút (Black–Litterman), mô hình trạng thái ẩn (Kalman filter) và cập nhật niềm tin về chiến lược khi có dữ liệu giao dịch mới.`,
    en: `## Bayes' theorem

$$P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}$$

Read it as: *the probability of A given B equals the probability of B given A times the probability of A, divided by the probability of B.*

In inference, $A$ is a parameter or hypothesis $\\theta$ and $B$ is the data $D$:

$$\\underbrace{p(\\theta \\mid D)}_{\\text{posterior}} \\propto \\underbrace{p(D \\mid \\theta)}_{\\text{likelihood}} \\times \\underbrace{p(\\theta)}_{\\text{prior}}$$

- **Prior**: belief before seeing the data.
- **Likelihood**: how well the data fit each value of $\\theta$.
- **Posterior**: the updated belief. Today's posterior is tomorrow's prior.

## Worked example 1: testing for a rare disease

Prevalence 1%; the test detects 99% of sick people; 5% false positives among healthy people.

1. $P(+) = 0.99 \\times 0.01 + 0.05 \\times 0.99 = 0.0099 + 0.0495 = 0.0594$
2. $P(\\text{disease} \\mid +) = 0.0099 / 0.0594 \\approx 16.7\\%$

Only one in six! Because the disease is rare, most positives are false positives. The quant analogue: an "alpha" signal from a beautiful backtest is still probably false if real alpha is rare (a low prior).

## Worked example 2: a strategy's win rate (Beta–Binomial)

Prior $\\text{Beta}(10, 10)$: we believe the win rate is around 50%, as if we had "seen" 10 wins and 10 losses. We observe 30 wins in 50 trades.

1. Posterior: $\\text{Beta}(10 + 30,\\ 10 + 20) = \\text{Beta}(40, 30)$.
2. Posterior mean $= 40/70 \\approx 0.571$, below the raw rate $30/50 = 0.60$ → **shrinkage** toward the prior.
3. The 95% Bayesian *credible interval* is about $[0.46, 0.68]$ — here we may say "there is a 95% probability that the win rate lies in this interval" (unlike the frequentist confidence interval of lesson 4).

\`\`\`python
from scipy.stats import beta
post = beta(40, 30)
post.mean(), post.ppf([0.025, 0.975])
\`\`\`

## When there is no closed form

A Beta prior with a Binomial likelihood gives a Beta posterior (a **conjugate** pair). In realistic models (many parameters, heavy tails) the integral in the denominator cannot be computed → *intractable*. Two ways out:

- **MCMC** (e.g. the No U-Turn Sampler in PyMC): draws samples from the exact posterior, slowly.
- **Variational inference (VI)**: approximates the posterior with a more manageable distribution; faster, but with approximation error.

In quant finance, Bayesian ideas appear in shrinkage estimates of expected returns (Black–Litterman), hidden-state models (the Kalman filter) and updating beliefs about a strategy as new trading data arrive.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What does Bayes' theorem allow us to find?",
      choices: ["The probability of a cause given its effect", "The probability of an effect given its cause", "The probability that two events occur together", "The prior probability of a hypothesis"],
      answer: 0,
      explanationVi: "Bayes đảo ngược xác suất có điều kiện: từ P(hệ quả | nguyên nhân) sang P(nguyên nhân | hệ quả).",
      evidence: "allowing the probability of a cause to be found given its effect",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Bayes' theorem was developed by Thomas Bayes alone.",
      answer: "false",
      explanationVi: "Laplace cũng phát triển độc lập.",
      evidence: "The theorem was developed in the 18th century by Bayes and independently by Pierre-Simon Laplace.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Fundamentally, Bayesian inference uses a ____ distribution to estimate posterior probabilities.",
      answer: "prior",
      explanationVi: "Prior + dữ liệu → posterior.",
      evidence: "Fundamentally, Bayesian inference uses a prior distribution to estimate posterior probabilities.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "prior", definition: "belief about a parameter before seeing the data" },
        { term: "likelihood", definition: "probability of the observations given a model configuration" },
        { term: "posterior", definition: "updated belief after seeing the data" },
      ],
      explanationVi: "Posterior ∝ likelihood × prior.",
      evidence:
        "where it is used to invert the probability of observations given a model configuration (i.e., the likelihood function) to obtain the probability of the model configuration given the observations (i.e., the posterior probability)",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "Which PyMC feature is meant for large data sets?",
      choices: ["Mini-batch ADVI", "The No U-Turn Sampler", "Model specification syntax", "Bootstrap resampling"],
      answer: 0,
      explanationVi: "ADVI mini-batch xử lý từng lô dữ liệu, phù hợp dữ liệu lớn.",
      evidence: "Variational inference: ADVI for fast approximate posterior estimation as well as mini-batch ADVI for large data sets.",
    },
    {
      id: "q6",
      type: "true-false-not-given",
      prompt: "Variational Bayes approximates the true posterior with a more manageable distribution.",
      answer: "true",
      explanationVi: "Đó chính là ý tưởng của VB.",
      evidence: "In its most general form Variational Bayes (VB) involves approximating the true posterior probability distribution via another more 'manageable' distribution",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "MCMC methods sample from the exact solution at little computational cost.",
      answer: "false",
      explanationVi: "MCMC cho mẫu từ nghiệm chính xác nhưng tốn chi phí tính toán đáng kể.",
      evidence: "or achieve samples from the exact solution at significant computational expense, e.g., Markov Chain Monte Carlo methods",
    },
  ],
  glossary: [
    {
      id: "conditional-probability",
      term: "conditional probability",
      pos: "noun",
      definitionEn: "The probability of an event given that another event has occurred, written P(A | B).",
      meaningVi: "xác suất có điều kiện",
      exampleSentence:
        "In probability theory, Bayes' theorem (alternatively Bayes' law or Bayes' rule), named after Thomas Bayes, gives a mathematical rule for inverting conditional probabilities, allowing the probability of a cause to be found given its effect.",
      kind: "technical",
    },
    {
      id: "likelihood",
      term: "likelihood",
      pos: "noun",
      definitionEn: "The probability of the observed data viewed as a function of the model parameters.",
      meaningVi: "hàm hợp lý (likelihood)",
      exampleSentence:
        "One of Bayes' theorem's many applications is Bayesian inference, an approach to statistical inference, where it is used to invert the probability of observations given a model configuration (i.e., the likelihood function) to obtain the probability of the model configuration given the observations (i.e., the posterior probability).",
      kind: "technical",
    },
    {
      id: "prior-distribution",
      term: "prior distribution",
      pos: "noun",
      definitionEn: "The distribution expressing belief about a parameter before seeing the data.",
      meaningVi: "phân phối tiên nghiệm (prior)",
      exampleSentence: "Fundamentally, Bayesian inference uses a prior distribution to estimate posterior probabilities.",
      kind: "technical",
    },
    {
      id: "posterior-probability",
      term: "posterior probability",
      pos: "noun",
      definitionEn: "The probability of a hypothesis or parameter after updating on the data.",
      meaningVi: "xác suất hậu nghiệm (posterior)",
      exampleSentence:
        "One of Bayes' theorem's many applications is Bayesian inference, an approach to statistical inference, where it is used to invert the probability of observations given a model configuration (i.e., the likelihood function) to obtain the probability of the model configuration given the observations (i.e., the posterior probability).",
      kind: "technical",
    },
    {
      id: "update",
      term: "update",
      pos: "verb",
      definitionEn: "To revise a belief or estimate when new information arrives.",
      meaningVi: "cập nhật",
      exampleSentence:
        "Bayesian inference is a method of statistical inference in which Bayes' theorem is used to calculate a probability of a hypothesis, given prior evidence, and update it as more information becomes available.",
      kind: "academic",
    },
    {
      id: "mcmc",
      term: "Markov chain Monte Carlo",
      pos: "noun",
      definitionEn: "A family of algorithms that draw samples from a distribution by running a random process.",
      meaningVi: "MCMC (Monte Carlo chuỗi Markov)",
      exampleSentence:
        "PyMC (formerly PyMC3) is a Python package for Bayesian statistical modeling focusing on advanced Markov chain Monte Carlo (MCMC) and variational inference (VI) algorithms.",
      kind: "technical",
    },
    {
      id: "variational-inference",
      term: "variational inference",
      pos: "noun",
      definitionEn: "Approximating a posterior by the closest member of a simpler family of distributions.",
      meaningVi: "suy luận biến phân",
      exampleSentence:
        "PyMC (formerly PyMC3) is a Python package for Bayesian statistical modeling focusing on advanced Markov chain Monte Carlo (MCMC) and variational inference (VI) algorithms.",
      kind: "technical",
    },
    {
      id: "intractable",
      term: "intractable",
      pos: "adjective",
      definitionEn: "Impossible or impractical to compute exactly.",
      meaningVi: "không tính được (bất khả thi về tính toán)",
      exampleSentence: "However, in practice the computations required are intractable even for simple cases.",
      kind: "academic",
    },
    {
      id: "approximation",
      term: "approximation",
      pos: "noun",
      definitionEn: "A value or method that is close to, but not exactly, the true one.",
      meaningVi: "phép xấp xỉ",
      exampleSentence:
        "Hence methods for Bayesian inference have historically either been significantly approximate, e.g., the Laplace approximation, or achieve samples from the exact solution at significant computational expense, e.g., Markov Chain Monte Carlo methods.",
      kind: "academic",
    },
    {
      id: "deceptively",
      term: "deceptively",
      pos: "adverb",
      definitionEn: "In a way that gives a false impression (e.g. looks simple but is not).",
      meaningVi: "trông thì (đơn giản) nhưng thực ra không",
      exampleSentence: "These methods are based on Bayes' theorem, which itself is deceptively simple.",
      kind: "general",
    },
  ],
};
