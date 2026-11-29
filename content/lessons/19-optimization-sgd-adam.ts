import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";
const D2L_AUTHORS = "Aston Zhang, Zachary C. Lipton, Mu Li, Alexander J. Smola";

export const lesson19: Lesson = {
  id: "optimization-sgd-adam",
  number: 19,
  moduleId: "m4",
  title: { en: "Optimization: gradient descent, SGD and Adam", vi: "Tối ưu: gradient descent, SGD, Adam" },
  readingSkill: "Đọc công thức",
  objectivesVi: [
    "Viết và đọc thành lời quy tắc cập nhật của gradient descent, SGD, momentum và Adam.",
    "Chạy tay vài bước gradient descent; chỉ ra learning rate nào hội tụ, learning rate nào phân kỳ.",
    "So sánh gradient descent toàn bộ, SGD và minibatch SGD về chi phí và độ nhiễu.",
    "Tính bước đầu tiên của Adam và giải thích bias correction.",
  ],
  prerequisites: ["linear-regression", "neural-networks-backprop"],
  readingSkillDetail: {
    explanationVi: `Bài 10 đọc công thức hồi quy. Ở đây là công thức **cập nhật lặp** — đọc theo "giá trị mới = giá trị cũ ± bước".

| Ký hiệu | Đọc là |
|---|---|
| $x_{t+1} = x_t - \\eta \\nabla f(x_t)$ | *x at step t plus one equals x at step t minus eta times the gradient of f at x t* |
| $\\eta$ | *eta*, the learning rate |
| $\\nabla f$ | *nabla f* / *the gradient of f* |
| $\\beta_1 = 0.9$ | *beta one equals zero point nine* |
| $v_0 = s_0 = 0$ | *v nought equals s nought equals zero* |
| $\\hat m_t$ | *m hat at step t* (đã hiệu chỉnh bias) |
| $\\sqrt{\\hat v_t} + \\epsilon$ | *the square root of v hat t, plus epsilon* |

Trong văn bản, công thức thường đi kèm **lý do** ("because this is the direction of steepest descent") hoặc **giá trị mặc định** ("Common choices for them are …"). Đọc phần chữ để biết *vì sao* công thức có dạng đó.`,
    examples: [
      "The idea is to take repeated steps in the opposite direction of the gradient (or approximate gradient) of the function at the current point, because this is the direction of steepest descent.",
      "It can be regarded as a stochastic approximation of gradient descent optimization, since it replaces the actual gradient (calculated from the entire data set) by an estimate thereof, calculated from a randomly selected subset of the data.",
      "Common choices for them are β1 = 0.9 and β2 = 0.999.",
      "Note that if we initialize v0 = s0 = 0 we have a significant amount of bias initially towards smaller values.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: to make a loss smaller, in which direction should the parameters move?",
      choices: [
        "Opposite to the gradient of the loss",
        "In the same direction as the gradient",
        "At right angles to the gradient",
        "Towards the largest single parameter",
      ],
      answer: 0,
      explanationVi: "Gradient chỉ hướng tăng nhanh nhất; đi ngược gradient là giảm nhanh nhất.",
      evidence: "The idea is to take repeated steps in the opposite direction of the gradient (or approximate gradient) of the function at the current point",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: stochastic gradient descent computes the gradient on a random subset of the data instead of the whole data set.",
      answer: "true",
      explanationVi: "\"Stochastic\" = dùng ước lượng gradient từ một phần dữ liệu chọn ngẫu nhiên.",
      evidence: "since it replaces the actual gradient (calculated from the entire data set) by an estimate thereof, calculated from a randomly selected subset of the data",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Gradient descent",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Gradient_descent",
        title: "Gradient descent — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1388312335.",
      },
      text: `Gradient descent is a method for unconstrained mathematical optimization. It is a first-order iterative algorithm for minimizing a differentiable multivariate function.

The idea is to take repeated steps in the opposite direction of the gradient (or approximate gradient) of the function at the current point, because this is the direction of steepest descent. Conversely, stepping in the direction of the gradient will lead to a trajectory that maximizes that function; the procedure is then known as gradient ascent.

Gradient descent should not be confused with local search algorithms, although both are iterative methods for optimization.

Gradient descent is particularly useful in machine learning and artificial intelligence for minimizing the cost or loss function.

Gradient descent is generally attributed to Augustin-Louis Cauchy, who first suggested it in 1847. Jacques Hadamard independently proposed a similar method in 1907. Its convergence properties for non-linear optimization problems were first studied by Haskell Curry in 1944, with the method becoming increasingly well-studied and used in the following decades.

A simple extension of gradient descent, stochastic gradient descent, serves as the most basic algorithm used for training most deep networks today.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Who first suggested gradient descent, and when?",
          choices: ["Augustin-Louis Cauchy, in 1847", "Jacques Hadamard, in 1907", "Haskell Curry, in 1944", "Herbert Robbins, in the 1950s"],
          answer: 0,
          explanationVi: "Cauchy 1847; Hadamard đề xuất độc lập năm 1907; Curry nghiên cứu tính hội tụ năm 1944.",
          evidence: "Gradient descent is generally attributed to Augustin-Louis Cauchy, who first suggested it in 1847.",
        },
      ],
    },
    {
      id: "r2",
      title: "Stochastic gradient descent",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Stochastic_gradient_descent",
        title: "Stochastic gradient descent — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1383580804.",
      },
      text: `Stochastic gradient descent (often abbreviated SGD) is an iterative method for optimizing an objective function with suitable smoothness properties (e.g. differentiable or subdifferentiable). It can be regarded as a stochastic approximation of gradient descent optimization, since it replaces the actual gradient (calculated from the entire data set) by an estimate thereof, calculated from a randomly selected subset of the data. Especially in high-dimensional optimization problems this reduces the computational burden, achieving faster iterations in exchange for a lower convergence rate.

The basic idea behind stochastic approximation can be traced back to the Robbins–Monro algorithm of the 1950s. Today, stochastic gradient descent has become an important optimization method in machine learning.`,
      guided: [
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "What does SGD trade for faster iterations?",
          choices: ["A lower convergence rate", "A higher memory requirement", "A need for second derivatives", "A smaller training data set"],
          answer: 0,
          explanationVi: "Mỗi bước rẻ hơn nhưng nhiễu hơn → hội tụ chậm hơn tính theo số bước.",
          evidence: "achieving faster iterations in exchange for a lower convergence rate",
        },
      ],
    },
    {
      id: "r3",
      title: "Minibatch stochastic gradient descent",
      level: "C1",
      source: {
        url: "https://d2l.ai/chapter_optimization/minibatch-sgd.html",
        title: "Minibatch Stochastic Gradient Descent — Dive into Deep Learning",
        author: D2L_AUTHORS,
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu đầu chương và mục Summary trong chapter_optimization/minibatch-sgd.md của repo d2l-ai/d2l-en (CC BY-SA 4.0); bỏ tham chiếu :numref: trong câu đầu (thay bằng tên phương pháp) và ký hiệu markdown.",
      },
      text: `So far we encountered two extremes in the approach to gradient-based learning: gradient descent uses the full dataset to compute gradients and to update parameters, one pass at a time. Conversely stochastic gradient descent processes one training example at a time to make progress. Either of them has its own drawbacks. Gradient descent is not particularly data efficient whenever data is very similar. Stochastic gradient descent is not particularly computationally efficient since CPUs and GPUs cannot exploit the full power of vectorization.

There is a trade-off between statistical efficiency arising from stochastic gradient descent and computational efficiency arising from processing large batches of data at a time.
Minibatch stochastic gradient descent offers the best of both worlds: computational and statistical efficiency.
In minibatch stochastic gradient descent we process batches of data obtained by a random permutation of the training data (i.e., each observation is processed only once per epoch, albeit in random order).
It is advisable to decay the learning rates during training.`,
      guided: [
        {
          id: "g3",
          type: "true-false-not-given",
          prompt: "In minibatch SGD, each observation is processed only once per epoch.",
          answer: "true",
          explanationVi: "Xáo trộn dữ liệu rồi chia thành các lô; một epoch đi qua mỗi mẫu đúng một lần.",
          evidence: "each observation is processed only once per epoch, albeit in random order",
        },
      ],
    },
    {
      id: "r4",
      title: "Adam",
      level: "C1",
      source: {
        url: "https://d2l.ai/chapter_optimization/adam.html",
        title: "Adam — Dive into Deep Learning",
        author: D2L_AUTHORS,
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích chapter_optimization/adam.md (CC BY-SA 4.0): ba câu đầu đoạn giới thiệu Adam (bỏ trích dẫn :cite:), câu đầu đoạn \"key components\" và bốn câu đầu đoạn về β; ký hiệu LaTeX viết lại thành chữ thường (β1, v0).",
      },
      text: `Adam combines all these techniques into one efficient learning algorithm. As expected, this is an algorithm that has become rather popular as one of the more robust and effective optimization algorithms to use in deep learning. It is not without issues, though.

One of the key components of Adam is that it uses exponential weighted moving averages (also known as leaky averaging) to obtain an estimate of both the momentum and also the second moment of the gradient.

Here β1 and β2 are nonnegative weighting parameters. Common choices for them are β1 = 0.9 and β2 = 0.999. That is, the variance estimate moves much more slowly than the momentum term. Note that if we initialize v0 = s0 = 0 we have a significant amount of bias initially towards smaller values.`,
      guided: [
        {
          id: "g4",
          type: "cloze",
          prompt: "Adam uses exponential weighted moving averages, also known as ____ averaging.",
          answer: "leaky",
          explanationVi: "Trung bình \"rò rỉ\": giá trị cũ mờ dần theo hệ số β.",
          evidence: "it uses exponential weighted moving averages (also known as leaky averaging)",
        },
      ],
    },
    {
      id: "r5",
      title: "Is the Adam–SGD gap about batch size? (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2506.12543",
        title: "Is your batch size the problem? Revisiting the Adam-SGD gap in language modeling — arXiv:2506.12543",
        author: "Teodora Srećković, Jonas Geiping, Antonio Orvieto",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Bốn câu đầu của abstract.",
      },
      text: `Adam is known to perform significantly better than Stochastic Gradient Descent (SGD) in language models, a phenomenon for which a number of explanations have been proposed. In this work, we revisit this "optimizer gap" through a series of comprehensively tuned baseline training runs for language modeling with Transformers. We exhaustively study how momentum, gradient clipping, and batch size affect the gap between SGD and Adam. Our empirical findings show that SGD with momentum can actually perform similarly to Adam in small-batch settings, if tuned correctly.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "Under what condition can SGD with momentum perform similarly to Adam?",
          choices: [
            "In small-batch settings, if it is tuned correctly",
            "In large-batch settings, with no tuning at all",
            "Only when gradient clipping is switched off",
            "Only for models that are not Transformers",
          ],
          answer: 0,
          explanationVi: "Kết quả: SGD có momentum, chỉnh tốt, theo kịp Adam khi batch nhỏ.",
          evidence: "Our empirical findings show that SGD with momentum can actually perform similarly to Adam in small-batch settings, if tuned correctly.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Gradient descent

$$x_{t+1} = x_t - \\eta\\, \\nabla f(x_t)$$

$\\eta$ là **learning rate**. Quá nhỏ → chậm; quá lớn → dao động hoặc phân kỳ.

**Ví dụ có lời giải 1.** $f(x) = x^2$, $\\nabla f = 2x$, $x_0 = 1$.

- $\\eta = 0.1$: $x_{t+1} = x_t - 0.2 x_t = 0.8\\,x_t$ → $1,\\ 0.8,\\ 0.64,\\ 0.512, \\dots$ hội tụ về 0.
- $\\eta = 1.1$: $x_{t+1} = x_t - 2.2\\,x_t = -1.2\\,x_t$ → $1,\\ -1.2,\\ 1.44,\\ -1.728, \\dots$ **phân kỳ**.
- Tổng quát với $f = x^2$: hội tụ khi $|1 - 2\\eta| < 1$, tức $0 < \\eta < 1$.

## Ba cách dùng dữ liệu

| | Gradient descent | SGD | Minibatch SGD |
|---|---|---|---|
| Gradient tính trên | toàn bộ $n$ mẫu | 1 mẫu | $B$ mẫu (32–512) |
| Chi phí mỗi bước | cao, $O(n)$ | rất thấp | vừa, tận dụng GPU |
| Độ nhiễu | không | rất nhiễu | vừa |

$n = 1000$ mẫu, $B = 32$ → mỗi epoch $\\lceil 1000/32 \\rceil = 32$ bước cập nhật.

## Momentum và Adam

**Momentum**: cộng dồn gradient quá khứ để đi nhanh theo hướng ổn định, giảm dao động:
$m_t = \\beta m_{t-1} + (1-\\beta) g_t$, $x_{t+1} = x_t - \\eta\\, m_t$.

**Adam** = momentum (mô-men bậc 1) + chia theo độ lớn gradient từng tọa độ (mô-men bậc 2):

$$m_t = \\beta_1 m_{t-1} + (1-\\beta_1) g_t,\\quad v_t = \\beta_2 v_{t-1} + (1-\\beta_2) g_t^2$$
$$\\hat m_t = \\frac{m_t}{1-\\beta_1^t},\\quad \\hat v_t = \\frac{v_t}{1-\\beta_2^t},\\quad x_{t+1} = x_t - \\eta\\,\\frac{\\hat m_t}{\\sqrt{\\hat v_t} + \\epsilon}$$

**Ví dụ có lời giải 2: bước đầu của Adam.** $\\beta_1 = 0.9$, $\\beta_2 = 0.999$, $m_0 = v_0 = 0$, gradient đầu $g_1 = 0.5$.

1. $m_1 = 0.1 \\times 0.5 = 0.05$; $v_1 = 0.001 \\times 0.25 = 0.00025$ — rất nhỏ vì khởi tạo bằng 0 (bias về 0).
2. Hiệu chỉnh: $\\hat m_1 = 0.05/0.1 = 0.5$; $\\hat v_1 = 0.00025/0.001 = 0.25$.
3. Bước $= \\eta \\times 0.5/\\sqrt{0.25} = \\eta$. Với $g_1 = 50$ kết quả vẫn là $\\eta$: Adam **không phụ thuộc thang đo gradient** ở bước đầu.

\`\`\`python
import torch
model = torch.nn.Linear(10, 1)
opt = torch.optim.Adam(model.parameters(), lr=1e-3, betas=(0.9, 0.999))
sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=100)   # giảm dần learning rate
for X, y in loader:                     # minibatch
    loss = torch.nn.functional.mse_loss(model(X), y)
    opt.zero_grad(); loss.backward(); opt.step()
sched.step()
\`\`\`

## Liên hệ dự án VN30F

Dữ liệu giá nhiễu: learning rate nhỏ, giảm dần theo epoch, theo dõi loss validation để dừng sớm (bài 20). Không xáo trộn **giữa** train và validation theo thời gian (bài 14); trong tập train thì xáo các minibatch là bình thường.`,
    en: `## Gradient descent

$$x_{t+1} = x_t - \\eta\\, \\nabla f(x_t)$$

$\\eta$ is the **learning rate**. Too small → slow; too large → oscillation or divergence.

**Worked example 1.** $f(x) = x^2$, $\\nabla f = 2x$, $x_0 = 1$.

- $\\eta = 0.1$: $x_{t+1} = x_t - 0.2 x_t = 0.8\\,x_t$ → $1,\\ 0.8,\\ 0.64,\\ 0.512, \\dots$ converges to 0.
- $\\eta = 1.1$: $x_{t+1} = x_t - 2.2\\,x_t = -1.2\\,x_t$ → $1,\\ -1.2,\\ 1.44,\\ -1.728, \\dots$ **diverges**.
- In general for $f = x^2$: it converges when $|1 - 2\\eta| < 1$, i.e. $0 < \\eta < 1$.

## Three ways to use the data

| | Gradient descent | SGD | Minibatch SGD |
|---|---|---|---|
| Gradient computed on | all $n$ examples | 1 example | $B$ examples (32–512) |
| Cost per step | high, $O(n)$ | very low | moderate, uses the GPU well |
| Noise | none | very noisy | moderate |

$n = 1000$ examples, $B = 32$ → each epoch has $\\lceil 1000/32 \\rceil = 32$ update steps.

## Momentum and Adam

**Momentum** accumulates past gradients to move quickly along a stable direction and damp oscillation:
$m_t = \\beta m_{t-1} + (1-\\beta) g_t$, $x_{t+1} = x_t - \\eta\\, m_t$.

**Adam** = momentum (first moment) + per-coordinate scaling by gradient size (second moment):

$$m_t = \\beta_1 m_{t-1} + (1-\\beta_1) g_t,\\quad v_t = \\beta_2 v_{t-1} + (1-\\beta_2) g_t^2$$
$$\\hat m_t = \\frac{m_t}{1-\\beta_1^t},\\quad \\hat v_t = \\frac{v_t}{1-\\beta_2^t},\\quad x_{t+1} = x_t - \\eta\\,\\frac{\\hat m_t}{\\sqrt{\\hat v_t} + \\epsilon}$$

**Worked example 2: Adam's first step.** $\\beta_1 = 0.9$, $\\beta_2 = 0.999$, $m_0 = v_0 = 0$, first gradient $g_1 = 0.5$.

1. $m_1 = 0.1 \\times 0.5 = 0.05$; $v_1 = 0.001 \\times 0.25 = 0.00025$ — tiny because of the zero initialisation (a bias towards 0).
2. Correction: $\\hat m_1 = 0.05/0.1 = 0.5$; $\\hat v_1 = 0.00025/0.001 = 0.25$.
3. Step $= \\eta \\times 0.5/\\sqrt{0.25} = \\eta$. With $g_1 = 50$ the result is still $\\eta$: Adam's first step **does not depend on the scale of the gradient**.

\`\`\`python
import torch
model = torch.nn.Linear(10, 1)
opt = torch.optim.Adam(model.parameters(), lr=1e-3, betas=(0.9, 0.999))
sched = torch.optim.lr_scheduler.CosineAnnealingLR(opt, T_max=100)   # decay the learning rate
for X, y in loader:                     # minibatches
    loss = torch.nn.functional.mse_loss(model(X), y)
    opt.zero_grad(); loss.backward(); opt.step()
sched.step()
\`\`\`

## Link to the VN30F project

Price data are noisy: use a small learning rate, decay it over epochs, and watch the validation loss to stop early (lesson 20). Never shuffle **between** train and validation in time (lesson 14); shuffling minibatches inside the training period is fine.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What kind of algorithm is gradient descent?",
      choices: [
        "A first-order iterative algorithm for minimizing a differentiable function",
        "A second-order exact method for solving a system of linear equations",
        "A local search algorithm that needs no derivatives of the function",
        "A random sampling method for estimating a probability distribution",
      ],
      answer: 0,
      explanationVi: "\"First-order\" = chỉ dùng đạo hàm bậc 1. Bài đọc còn nhấn mạnh không nên nhầm nó với local search.",
      evidence: "It is a first-order iterative algorithm for minimizing a differentiable multivariate function.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Stepping in the direction of the gradient is called gradient ascent.",
      answer: "true",
      explanationVi: "Đi theo gradient → cực đại hoá → gradient ascent.",
      evidence: "Conversely, stepping in the direction of the gradient will lead to a trajectory that maximizes that function; the procedure is then known as gradient ascent.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "The idea behind stochastic approximation can be traced back to the Robbins–____ algorithm of the 1950s.",
      answer: "Monro",
      explanationVi: "Thuật toán Robbins–Monro là gốc của xấp xỉ ngẫu nhiên.",
      evidence: "The basic idea behind stochastic approximation can be traced back to the Robbins–Monro algorithm of the 1950s.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each method with how it computes the gradient.",
      pairs: [
        { term: "gradient descent", definition: "uses the full dataset for every update" },
        { term: "stochastic gradient descent", definition: "uses one training example at a time" },
        { term: "minibatch SGD", definition: "uses a small random batch of examples" },
      ],
      explanationVi: "Ba mức: toàn bộ – một mẫu – một lô.",
      evidence:
        "So far we encountered two extremes in the approach to gradient-based learning: gradient descent uses the full dataset to compute gradients and to update parameters, one pass at a time.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "Why is pure stochastic gradient descent not computationally efficient?",
      choices: [
        "CPUs and GPUs cannot exploit the full power of vectorization",
        "It must compute the gradient on the whole dataset at each step",
        "It needs second derivatives in addition to the gradient itself",
        "It has to store every past gradient in the computer's memory",
      ],
      answer: 0,
      explanationVi: "Một mẫu mỗi lần thì không tận dụng được phép tính véc-tơ song song. Phương án B là nhược điểm của gradient descent toàn bộ.",
      evidence: "Stochastic gradient descent is not particularly computationally efficient since CPUs and GPUs cannot exploit the full power of vectorization.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "In Adam, how does the variance (second-moment) estimate change compared with the momentum term?",
      choices: [
        "It moves much more slowly, because β2 = 0.999",
        "It moves much faster, because β2 = 0.999",
        "It moves at the same speed, because both use β1",
        "It does not change after the first step",
      ],
      answer: 0,
      explanationVi: "β2 gần 1 hơn β1 → trung bình \"nhớ lâu\" hơn → thay đổi chậm hơn.",
      evidence: "That is, the variance estimate moves much more slowly than the momentum term.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "According to the d2l summary, the learning rate should be kept constant throughout training.",
      answer: "false",
      explanationVi: "Nên giảm dần learning rate trong quá trình huấn luyện.",
      evidence: "It is advisable to decay the learning rates during training.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In one or two sentences, explain why Adam needs bias correction at the start of training.",
      answer:
        "Adam's moving averages are initialized at zero, so in the first steps they are biased towards small values; dividing by 1 − β^t rescales them to unbiased estimates of the gradient's moments.",
      explanationVi: "Ý chính: khởi tạo 0 → ước lượng bị kéo về 0 → chia cho (1 − β^t).",
      evidence: "Note that if we initialize v0 = s0 = 0 we have a significant amount of bias initially towards smaller values.",
    },
  ],
  glossary: [
    {
      id: "gradient-descent",
      term: "gradient descent",
      pos: "noun",
      definitionEn: "Minimising a function by repeatedly stepping against its gradient.",
      meaningVi: "giảm theo gradient",
      exampleSentence: "Gradient descent is a method for unconstrained mathematical optimization.",
      kind: "technical",
    },
    {
      id: "differentiable",
      term: "differentiable",
      pos: "adjective",
      definitionEn: "Having a derivative at every point considered.",
      meaningVi: "khả vi",
      exampleSentence: "It is a first-order iterative algorithm for minimizing a differentiable multivariate function.",
      kind: "technical",
    },
    {
      id: "steepest-descent",
      term: "steepest descent",
      pos: "noun",
      definitionEn: "The direction in which a function decreases fastest: minus the gradient.",
      meaningVi: "hướng giảm nhanh nhất",
      exampleSentence:
        "The idea is to take repeated steps in the opposite direction of the gradient (or approximate gradient) of the function at the current point, because this is the direction of steepest descent.",
      kind: "technical",
    },
    {
      id: "sgd",
      term: "stochastic gradient descent",
      pos: "noun",
      definitionEn: "Gradient descent that uses a gradient estimated from a random subset of the data.",
      meaningVi: "giảm gradient ngẫu nhiên (SGD)",
      exampleSentence: "A simple extension of gradient descent, stochastic gradient descent, serves as the most basic algorithm used for training most deep networks today.",
      kind: "technical",
    },
    {
      id: "convergence-rate",
      term: "convergence rate",
      pos: "noun",
      definitionEn: "How quickly an iterative method approaches the solution.",
      meaningVi: "tốc độ hội tụ",
      exampleSentence:
        "Especially in high-dimensional optimization problems this reduces the computational burden, achieving faster iterations in exchange for a lower convergence rate.",
      kind: "technical",
    },
    {
      id: "minibatch",
      term: "minibatch",
      pos: "noun",
      definitionEn: "A small random subset of training examples used for one update.",
      meaningVi: "lô nhỏ (minibatch)",
      exampleSentence: "Minibatch stochastic gradient descent offers the best of both worlds: computational and statistical efficiency.",
      kind: "technical",
    },
    {
      id: "epoch",
      term: "epoch",
      pos: "noun",
      definitionEn: "One full pass through the training data.",
      meaningVi: "một lượt qua toàn bộ dữ liệu (epoch)",
      exampleSentence:
        "In minibatch stochastic gradient descent we process batches of data obtained by a random permutation of the training data (i.e., each observation is processed only once per epoch, albeit in random order).",
      kind: "technical",
    },
    {
      id: "learning-rate",
      term: "learning rate",
      pos: "noun",
      definitionEn: "The step size η that scales each gradient update.",
      meaningVi: "tốc độ học (bước nhảy)",
      exampleSentence: "It is advisable to decay the learning rates during training.",
      kind: "technical",
    },
    {
      id: "momentum",
      term: "momentum",
      pos: "noun",
      definitionEn: "A running average of past gradients used to smooth and speed up updates.",
      meaningVi: "quán tính (momentum)",
      exampleSentence:
        "One of the key components of Adam is that it uses exponential weighted moving averages (also known as leaky averaging) to obtain an estimate of both the momentum and also the second moment of the gradient.",
      kind: "technical",
    },
    {
      id: "moving-average",
      term: "moving average",
      pos: "noun",
      definitionEn: "An average updated over time, giving more weight to recent values in the exponential form.",
      meaningVi: "trung bình trượt",
      exampleSentence:
        "One of the key components of Adam is that it uses exponential weighted moving averages (also known as leaky averaging) to obtain an estimate of both the momentum and also the second moment of the gradient.",
      kind: "technical",
    },
  ],
};
