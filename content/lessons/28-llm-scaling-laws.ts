import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";
const D2L_AUTHORS = "Aston Zhang, Zachary C. Lipton, Mu Li, Alexander J. Smola";

export const lesson28: Lesson = {
  id: "llm-scaling-laws",
  number: 28,
  moduleId: "m5",
  title: { en: "Large language models and scaling laws", vi: "Mô hình ngôn ngữ lớn và scaling laws" },
  readingSkill: "Mô tả số liệu, xu hướng",
  objectivesVi: [
    "Giải thích luật lũy thừa (power law) giữa loss và số tham số, số token, lượng tính toán.",
    "Ước lượng lượng tính toán huấn luyện ≈ 6·N·D và so sánh Gopher với Chinchilla.",
    "Giải thích scaling khi suy luận (test-time compute) và vì sao mô hình nhỏ + thuật toán tốt có thể thắng mô hình lớn.",
    "Mô tả xu hướng bằng tiếng Anh: scales as, in tandem, substantially smaller, can be more … than …",
  ],
  prerequisites: ["pretraining-bert-gpt", "optimization-sgd-adam"],
  readingSkillDetail: {
    explanationVi: `Bài 9 đã luyện mô tả số liệu của **một** chuỗi. Bài này luyện mô tả **quan hệ giữa các đại lượng** khi chúng cùng tăng — văn phong của các paper về scaling.

| Cấu trúc | Ý nghĩa | Ví dụ rút gọn |
|---|---|---|
| **X scales as a power law with Y** | X đổi theo Y theo hàm lũy thừa | performance scales as a power law with parameters, tokens, compute |
| **increasing A, B and C in tandem leads to …** | tăng đồng thời | increasing all three factors in tandem leads to better performance |
| **substantially smaller (70 billion) … much longer (1.4 trillion)** | so sánh có số kèm trong ngoặc | Chinchilla is substantially smaller … trains for much longer |
| **can be more efficient than …** | so sánh có rào đón | scaling inference compute can be more computationally efficient than scaling parameters |
| **consistently outperforms … across all …** | xu hướng ổn định | Llemma-7B consistently outperforms Llemma-34B |

Mẹo: luôn gắn **con số** với **đơn vị** (parameters, tokens, FLOPs) khi tóm tắt — "70 billion" là tham số hay token? Đề hỏi đúng chỗ này.`,
    examples: [
      "Specifically, performance of Transformer-based language models scales as a power law with the amount of model parameters, training tokens, and training compute.",
      "In general, increasing all these three factors in tandem leads to better performance.",
      "Inheriting the same architecture and using the same compute budget of Gopher, Chinchilla is a substantially smaller (70 billion parameters) model that trains for much longer (1.4 trillion training tokens), outperforming Gopher on many tasks and with more emphasis on the number of tokens than on the number of parameters.",
      "Our findings suggest that scaling inference compute with inference strategies can be more computationally efficient than scaling model parameters.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: which three factors do neural scaling laws usually relate to model performance?",
      choices: [
        "Parameters, training data size and training cost",
        "Parameters, learning rate and batch size",
        "Training data size, tokenizer and context length",
        "Training cost, number of GPUs and electricity price",
      ],
      answer: 0,
      explanationVi: "Ba yếu tố: số tham số, lượng dữ liệu huấn luyện, chi phí (tính toán) huấn luyện.",
      evidence: "These factors typically include the number of parameters, training dataset size, and training cost.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: a smaller model that \"thinks longer\" at inference time can sometimes beat a much larger model.",
      answer: "true",
      explanationVi: "Wu et al.: Llemma-7B + tìm kiếm cây thắng Llemma-34B trên MATH.",
      evidence: "For example, the Llemma-7B model, when paired with our novel tree search algorithm, consistently outperforms the Llemma-34B model across all tested inference strategies on the MATH benchmark.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Large language model",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Large_language_model",
        title: "Large language model — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1388418533.",
      },
      text: `A large language model (LLM) is a machine learning model (typically a neural network) trained on a vast amount of text for natural language processing tasks, especially language generation. LLMs can typically generate, summarize, translate, and analyze text in many contexts. They are the basis for many modern chatbots, such as ChatGPT, Claude, Vibe, Gemini, Grok, Qwen, DeepSeek and writing assistants such as Grammarly.

LLMs are typically based on the transformer neural network architecture. Generative pre-trained transformers (GPTs) are a type of LLM that is pre-trained to predict the next word. GPTs are then often fine-tuned to follow instructions and to behave as assistants.

Biased or inaccurate training data can make an LLM's output less reliable. A software harness can provide LLMs with memory and access to tools such as web search. Benchmark evaluations for LLMs attempt to measure model reasoning, factual accuracy, alignment, and safety.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "What can a software harness give an LLM, according to the text?",
          choices: [
            "Memory and access to tools such as web search",
            "More parameters and a larger training data set",
            "Fine-tuning to follow instructions as an assistant",
            "Benchmark scores for reasoning and factual accuracy",
          ],
          answer: 0,
          explanationVi: "\"Harness\" = lớp phần mềm bao quanh mô hình: bộ nhớ, công cụ (bài 33–34).",
          evidence: "A software harness can provide LLMs with memory and access to tools such as web search.",
        },
      ],
    },
    {
      id: "r2",
      title: "Neural scaling law",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Neural_scaling_law",
        title: "Neural scaling law — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1385242056.",
      },
      text: `In machine learning, a neural scaling law is an empirical scaling law that describes how neural network performance changes as key factors are scaled up or down. These factors typically include the number of parameters, training dataset size, and training cost. Some models also exhibit performance gains by scaling inference through increased test-time compute (TTC), extending neural scaling laws beyond training to the deployment phase.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "Neural scaling laws are derived purely from theory, without experiments.",
          answer: "false",
          explanationVi: "\"empirical\" = rút ra từ thực nghiệm.",
          evidence: "In machine learning, a neural scaling law is an empirical scaling law that describes how neural network performance changes as key factors are scaled up or down.",
        },
      ],
    },
    {
      id: "r3",
      title: "Scaling up Transformers",
      level: "C1",
      source: {
        url: "https://d2l.ai/chapter_attention-mechanisms-and-transformers/large-pretraining-transformers.html",
        title: "Large-Scale Pretraining with Transformers — Dive into Deep Learning",
        author: D2L_AUTHORS,
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích chapter_attention-mechanisms-and-transformers/large-pretraining-transformers.md (CC BY-SA 4.0): hai câu đầu đoạn về scaling, hai câu cuối đoạn power-law, câu đầu đoạn sample efficiency, bốn câu đầu đoạn về các LLM kế tiếp; bỏ các trích dẫn :cite:/:citet: và ký hiệu markdown.",
      },
      text: `Given larger data for pretraining, the Transformer architecture performs better with an increased model size and training compute, demonstrating superior scaling behavior. Specifically, performance of Transformer-based language models scales as a power law with the amount of model parameters, training tokens, and training compute.

In general, increasing all these three factors in tandem leads to better performance. However, how to increase them in tandem still remains a matter of debate.

As well as increased performance, large models also enjoy better sample efficiency than small models.

The scalability of Transformers in the GPT series has inspired subsequent large language models. The GPT-2 Transformer decoder was used for training the 530-billion-parameter Megatron-Turing NLG with 270 billion training tokens. Following the GPT-2 design, the 280-billion-parameter Gopher pretrained with 300 billion tokens, performed competitively across diverse tasks. Inheriting the same architecture and using the same compute budget of Gopher, Chinchilla is a substantially smaller (70 billion parameters) model that trains for much longer (1.4 trillion training tokens), outperforming Gopher on many tasks and with more emphasis on the number of tokens than on the number of parameters.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "How did Chinchilla differ from Gopher?",
          choices: [
            "Fewer parameters but many more training tokens, with the same compute",
            "More parameters but fewer training tokens, with the same compute",
            "The same parameters and tokens, but a different architecture",
            "Fewer parameters and fewer tokens, with a much smaller budget",
          ],
          answer: 0,
          explanationVi: "Chinchilla 70 tỷ tham số, 1.4 nghìn tỷ token; Gopher 280 tỷ tham số, 300 tỷ token — cùng ngân sách tính toán.",
          evidence: "Chinchilla is a substantially smaller (70 billion parameters) model that trains for much longer (1.4 trillion training tokens)",
        },
      ],
    },
    {
      id: "r4",
      title: "Inference scaling laws (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2408.00724",
        title: "Inference Scaling Laws: An Empirical Analysis of Compute-Optimal Inference for Problem-Solving with Language Models — arXiv:2408.00724",
        author: "Yangzhen Wu, Zhiqing Sun, Shanda Li, Sean Welleck, Yiming Yang",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 1–2 và 4–6 của abstract (bỏ câu 3 có ký hiệu LaTeX best-of-$n$).",
      },
      text: `While the scaling laws of large language models (LLMs) training have been extensively studied, optimal inference configurations of LLMs remain underexplored. We study inference scaling laws (aka test-time scaling laws) and compute-optimal inference, focusing on the trade-offs between model sizes and generating additional tokens with different inference strategies. Our findings suggest that scaling inference compute with inference strategies can be more computationally efficient than scaling model parameters. Additionally, smaller models combined with advanced inference algorithms offer Pareto-optimal trade-offs in cost and performance. For example, the Llemma-7B model, when paired with our novel tree search algorithm, consistently outperforms the Llemma-34B model across all tested inference strategies on the MATH benchmark.`,
      guided: [
        {
          id: "g4",
          type: "cloze",
          prompt: "Smaller models combined with advanced inference algorithms offer ____-optimal trade-offs in cost and performance.",
          answer: "Pareto",
          explanationVi: "Pareto-optimal: không thể cải thiện chất lượng mà không tăng chi phí, và ngược lại.",
          evidence: "Additionally, smaller models combined with advanced inference algorithms offer Pareto-optimal trade-offs in cost and performance.",
        },
      ],
    },
    {
      id: "r5",
      title: "A case for downscaling (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2505.00985",
        title: "Position: Enough of Scaling LLMs! Lets Focus on Downscaling — arXiv:2505.00985",
        author: "Yash Goel, Ayan Sengupta, Tanmoy Chakraborty",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Ba câu đầu của abstract.",
      },
      text: `We challenge the dominant focus on neural scaling laws and advocate for a paradigm shift toward downscaling in the development of large language models (LLMs). While scaling laws have provided critical insights into performance improvements through increasing model and dataset size, we emphasize the significant limitations of this approach, particularly in terms of computational inefficiency, environmental impact, and deployment constraints. To address these challenges, we propose a holistic framework for downscaling LLMs that seeks to maintain performance while drastically reducing resource demands.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "Which limitation of scaling is NOT mentioned by Goel et al.?",
          choices: [
            "Lower accuracy on reasoning benchmarks",
            "Inefficient use of computing resources",
            "Damage to the natural environment",
            "Constraints on deploying the models",
          ],
          answer: 0,
          explanationVi: "Ba hạn chế được nêu: kém hiệu quả tính toán, tác động môi trường, ràng buộc triển khai.",
          evidence: "particularly in terms of computational inefficiency, environmental impact, and deployment constraints",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Luật lũy thừa

Thực nghiệm cho thấy loss giảm theo **luật lũy thừa** khi tăng số tham số $N$, số token $D$ hoặc lượng tính toán $C$ (khi hai yếu tố kia không bị nghẽn):

$$L(N) \\approx \\left(\\frac{N_c}{N}\\right)^{\\alpha} \\quad\\Longleftrightarrow\\quad \\log L = \\alpha \\log N_c - \\alpha \\log N$$

Trên đồ thị log–log là **đường thẳng** dốc $-\\alpha$.

**Ví dụ có lời giải 1 (số minh hoạ, $\\alpha = 0.1$).** Tăng $N$ gấp đôi → loss nhân $2^{-0.1} \\approx 0.933$ (giảm ~6.7%). Tăng gấp 10 → $10^{-0.1} \\approx 0.794$ (giảm ~20.6%). Lợi ích **giảm dần**: mỗi lần giảm loss thêm một lượng như nhau đòi hỏi tăng quy mô theo cấp số nhân.

## Ngân sách tính toán

Xấp xỉ quen dùng: huấn luyện tốn $C \\approx 6ND$ phép tính dấu phẩy động (FLOPs).

**Ví dụ có lời giải 2: Gopher và Chinchilla.**

| | $N$ (tham số) | $D$ (token) | $C \\approx 6ND$ |
|---|---|---|---|
| Gopher | $280 \\times 10^9$ | $300 \\times 10^9$ | $\\approx 5.0 \\times 10^{23}$ |
| Chinchilla | $70 \\times 10^9$ | $1.4 \\times 10^{12}$ | $\\approx 5.9 \\times 10^{23}$ |

Cùng cỡ ngân sách, Chinchilla nhỏ hơn 4 lần nhưng học gần 5 lần nhiều token hơn — và thắng. Tỉ lệ $D/N = 1.4 \\times 10^{12} / 7 \\times 10^{10} = 20$ token cho mỗi tham số là quy tắc kinh nghiệm hay được trích.

## Scaling khi suy luận

Sinh một token tốn khoảng $2N$ FLOPs. Mô hình 7B: $1.4 \\times 10^{10}$ FLOPs/token; 34B: $6.8 \\times 10^{10}$. Cùng ngân sách, mô hình 7B sinh được gần **5 lần** nhiều token hơn → dùng cho bỏ phiếu đa số, tìm kiếm cây… Wu et al.: Llemma-7B + tìm kiếm cây thắng Llemma-34B trên MATH.

## Hai luồng quan điểm

- Mở rộng quy mô (Kaplan, Chinchilla): lớn hơn + nhiều dữ liệu hơn → tốt hơn, theo luật dự đoán được.
- Thu nhỏ (Goel et al.): chi phí tính toán, môi trường, triển khai là giới hạn thật → giữ hiệu năng với ít tài nguyên hơn.

\`\`\`python
import numpy as np
N = np.array([1e8, 1e9, 1e10, 1e11]); L = 3.0 * (N / 1e8) ** -0.1     # dữ liệu minh hoạ
alpha, logk = np.polyfit(np.log(N), np.log(L), 1)                      # khớp đường thẳng log-log
print(-alpha)                                                           # 0.1
\`\`\`

## Liên hệ dự án VN30F

Bài học thực tế cho người dùng LLM: với một ngân sách cố định, mô hình **nhỏ hơn + nhiều lượt suy luận** (tự kiểm tra, bỏ phiếu) có thể rẻ và tốt hơn mô hình lớn gọi một lần. Khi chấm cảm xúc hàng nghìn bản tin VN30 mỗi ngày, chi phí suy luận quan trọng hơn kích cỡ mô hình.`,
    en: `## Power laws

Experiments show that the loss falls as a **power law** as the number of parameters $N$, tokens $D$ or compute $C$ grows (when the other two are not the bottleneck):

$$L(N) \\approx \\left(\\frac{N_c}{N}\\right)^{\\alpha} \\quad\\Longleftrightarrow\\quad \\log L = \\alpha \\log N_c - \\alpha \\log N$$

On a log–log plot this is a **straight line** with slope $-\\alpha$.

**Worked example 1 (illustrative, $\\alpha = 0.1$).** Doubling $N$ → the loss is multiplied by $2^{-0.1} \\approx 0.933$ (about 6.7% lower). Ten times $N$ → $10^{-0.1} \\approx 0.794$ (about 20.6% lower). Returns **diminish**: each equal reduction in loss needs a multiplicative increase in scale.

## The compute budget

A common approximation: training costs $C \\approx 6ND$ floating-point operations (FLOPs).

**Worked example 2: Gopher and Chinchilla.**

| | $N$ (parameters) | $D$ (tokens) | $C \\approx 6ND$ |
|---|---|---|---|
| Gopher | $280 \\times 10^9$ | $300 \\times 10^9$ | $\\approx 5.0 \\times 10^{23}$ |
| Chinchilla | $70 \\times 10^9$ | $1.4 \\times 10^{12}$ | $\\approx 5.9 \\times 10^{23}$ |

With a similar budget, Chinchilla is 4 times smaller but sees almost 5 times more tokens — and wins. The ratio $D/N = 1.4 \\times 10^{12} / 7 \\times 10^{10} = 20$ tokens per parameter is the often-quoted rule of thumb.

## Scaling at inference time

Generating one token costs about $2N$ FLOPs. A 7B model: $1.4 \\times 10^{10}$ FLOPs/token; 34B: $6.8 \\times 10^{10}$. For the same budget the 7B model can generate almost **5 times** as many tokens → used for majority voting, tree search… Wu et al.: Llemma-7B + tree search beats Llemma-34B on MATH.

## Two schools of thought

- Scale up (Kaplan, Chinchilla): bigger + more data → better, following predictable laws.
- Scale down (Goel et al.): compute cost, environmental impact and deployment are real limits → keep performance with fewer resources.

\`\`\`python
import numpy as np
N = np.array([1e8, 1e9, 1e10, 1e11]); L = 3.0 * (N / 1e8) ** -0.1     # illustrative data
alpha, logk = np.polyfit(np.log(N), np.log(L), 1)                      # fit a straight line in log-log
print(-alpha)                                                           # 0.1
\`\`\`

## Link to the VN30F project

A practical lesson for LLM users: with a fixed budget, a **smaller model + several inference passes** (self-checking, voting) can be cheaper and better than one call to a large model. When scoring the sentiment of thousands of VN30 news items every day, inference cost matters more than model size.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "How does the performance of Transformer language models change with parameters, tokens and compute?",
      choices: [
        "It scales as a power law with each of them",
        "It grows linearly with each of them",
        "It stops improving after a fixed model size",
        "It depends only on the number of parameters",
      ],
      answer: 0,
      explanationVi: "Luật lũy thừa — đường thẳng trên đồ thị log–log.",
      evidence: "Specifically, performance of Transformer-based language models scales as a power law with the amount of model parameters, training tokens, and training compute.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Researchers agree on exactly how to increase model size, data and compute together.",
      answer: "false",
      explanationVi: "\"still remains a matter of debate\".",
      evidence: "However, how to increase them in tandem still remains a matter of debate.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "As well as increased performance, large models also enjoy better ____ efficiency than small models.",
      answer: "sample",
      explanationVi: "Mô hình lớn cần ít mẫu (token) hơn để đạt cùng mức hiệu năng.",
      evidence: "As well as increased performance, large models also enjoy better sample efficiency than small models.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each model with its size.",
      pairs: [
        { term: "Gopher", definition: "280 billion parameters, 300 billion tokens" },
        { term: "Chinchilla", definition: "70 billion parameters, 1.4 trillion tokens" },
        { term: "Megatron-Turing NLG", definition: "530 billion parameters, 270 billion tokens" },
      ],
      explanationVi: "Gắn số với đơn vị: tham số hay token.",
      evidence: "The GPT-2 Transformer decoder was used for training the 530-billion-parameter Megatron-Turing NLG with 270 billion training tokens.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "What do Wu et al. suggest is often more computationally efficient?",
      choices: [
        "Scaling inference compute with better inference strategies",
        "Scaling the number of model parameters as far as possible",
        "Training every model on far fewer tokens than usual",
        "Using greedy search instead of voting or tree search",
      ],
      answer: 0,
      explanationVi: "Tăng tính toán lúc suy luận (bằng chiến lược tốt) có thể hiệu quả hơn tăng tham số.",
      evidence: "Our findings suggest that scaling inference compute with inference strategies can be more computationally efficient than scaling model parameters.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "According to Wikipedia, what can make an LLM's output less reliable?",
      choices: [
        "Biased or inaccurate training data",
        "Access to tools such as web search",
        "Fine-tuning to follow instructions",
        "Benchmark evaluations of safety",
      ],
      answer: 0,
      explanationVi: "Dữ liệu thiên lệch hoặc sai → đầu ra kém tin cậy (bài 35).",
      evidence: "Biased or inaccurate training data can make an LLM's output less reliable.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Goel et al. argue that downscaling should keep performance while greatly reducing resource demands.",
      answer: "true",
      explanationVi: "Mục tiêu khung downscaling của họ.",
      evidence: "we propose a holistic framework for downscaling LLMs that seeks to maintain performance while drastically reducing resource demands",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, describe what the Chinchilla result shows about how to spend a fixed training budget.",
      answer:
        "With the same compute budget as Gopher, Chinchilla used a model four times smaller but trained it on about five times more tokens. It outperformed Gopher on many tasks, which suggests that earlier large models were undertrained and that tokens matter as much as parameters.",
      explanationVi: "Ý chính: cùng ngân sách, ít tham số + nhiều token hơn → tốt hơn.",
      evidence:
        "Inheriting the same architecture and using the same compute budget of Gopher, Chinchilla is a substantially smaller (70 billion parameters) model that trains for much longer (1.4 trillion training tokens), outperforming Gopher on many tasks and with more emphasis on the number of tokens than on the number of parameters.",
    },
  ],
  glossary: [
    {
      id: "large-language-model",
      term: "large language model",
      pos: "noun",
      definitionEn: "A very large neural network trained on huge amounts of text to understand and generate language.",
      meaningVi: "mô hình ngôn ngữ lớn (LLM)",
      exampleSentence:
        "A large language model (LLM) is a machine learning model (typically a neural network) trained on a vast amount of text for natural language processing tasks, especially language generation.",
      kind: "technical",
    },
    {
      id: "scaling-law",
      term: "scaling law",
      pos: "noun",
      definitionEn: "An empirical rule describing how performance changes as model, data or compute grows.",
      meaningVi: "luật mở rộng quy mô",
      exampleSentence:
        "In machine learning, a neural scaling law is an empirical scaling law that describes how neural network performance changes as key factors are scaled up or down.",
      kind: "technical",
    },
    {
      id: "empirical",
      term: "empirical",
      pos: "adjective",
      definitionEn: "Based on observation and experiment rather than theory.",
      meaningVi: "thực nghiệm",
      exampleSentence:
        "In machine learning, a neural scaling law is an empirical scaling law that describes how neural network performance changes as key factors are scaled up or down.",
      kind: "academic",
    },
    {
      id: "power-law",
      term: "power law",
      pos: "noun",
      definitionEn: "A relation y = a·x^k; a straight line on a log–log plot.",
      meaningVi: "luật lũy thừa",
      exampleSentence: "Specifically, performance of Transformer-based language models scales as a power law with the amount of model parameters, training tokens, and training compute.",
      kind: "technical",
    },
    {
      id: "test-time-compute",
      term: "test-time compute",
      pos: "noun",
      definitionEn: "Computation spent when a trained model answers, e.g. thinking longer or sampling many answers.",
      meaningVi: "tính toán lúc suy luận",
      exampleSentence:
        "Some models also exhibit performance gains by scaling inference through increased test-time compute (TTC), extending neural scaling laws beyond training to the deployment phase.",
      kind: "technical",
    },
    {
      id: "in-tandem",
      term: "in tandem",
      pos: "phrase",
      definitionEn: "Together, at the same time.",
      meaningVi: "đồng thời, song song",
      exampleSentence: "In general, increasing all these three factors in tandem leads to better performance.",
      kind: "general",
    },
    {
      id: "sample-efficiency",
      term: "sample efficiency",
      pos: "noun",
      definitionEn: "How much a model learns from each training example.",
      meaningVi: "hiệu quả mẫu",
      exampleSentence: "As well as increased performance, large models also enjoy better sample efficiency than small models.",
      kind: "technical",
    },
    {
      id: "compute-optimal",
      term: "compute-optimal",
      pos: "adjective",
      definitionEn: "Giving the best performance for a given amount of computation.",
      meaningVi: "tối ưu theo ngân sách tính toán",
      exampleSentence:
        "We study inference scaling laws (aka test-time scaling laws) and compute-optimal inference, focusing on the trade-offs between model sizes and generating additional tokens with different inference strategies.",
      kind: "technical",
    },
    {
      id: "pareto-optimal",
      term: "Pareto-optimal",
      pos: "adjective",
      definitionEn: "Impossible to improve one goal without making another worse.",
      meaningVi: "tối ưu Pareto",
      exampleSentence: "Additionally, smaller models combined with advanced inference algorithms offer Pareto-optimal trade-offs in cost and performance.",
      kind: "technical",
    },
    {
      id: "paradigm-shift",
      term: "paradigm shift",
      pos: "noun",
      definitionEn: "A fundamental change in the usual way of thinking or working.",
      meaningVi: "sự thay đổi mô thức",
      exampleSentence:
        "We challenge the dominant focus on neural scaling laws and advocate for a paradigm shift toward downscaling in the development of large language models (LLMs).",
      kind: "academic",
    },
  ],
};
