import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";

export const lesson32: Lesson = {
  id: "alignment-rlhf-dpo",
  number: 32,
  moduleId: "m6",
  title: { en: "Alignment: RLHF and DPO", vi: "Alignment: RLHF, DPO" },
  readingSkill: "Nguyên nhân – kết quả",
  objectivesVi: [
    "Mô tả quy trình RLHF: SFT → mô hình phần thưởng từ dữ liệu so sánh → tối ưu chính sách có ràng buộc KL.",
    "Tính xác suất ưu tiên theo mô hình Bradley–Terry và loss của mô hình phần thưởng.",
    "Giải thích DPO bỏ bước mô hình phần thưởng như thế nào; tính loss DPO cho một cặp câu trả lời.",
    "Nhận ra chuỗi nguyên nhân – kết quả khi bài viết lập luận vì sao cần một phương pháp mới.",
  ],
  prerequisites: ["fine-tuning-instruction", "classification-metrics"],
  readingSkillDetail: {
    explanationVi: `Bài 6 và 13 đã học từ nối và động từ nhân quả. Bài này luyện **chuỗi lập luận** "vấn đề → vì vậy → giải pháp" — cách mọi paper giới thiệu phương pháp mới.

| Mắt xích | Tín hiệu | Ví dụ rút gọn |
|---|---|---|
| Vấn đề | However, … is challenging / vulnerable to … | defining a reward function … is challenging |
| Kết luận → giải pháp | Therefore, X seeks to … | Therefore, RLHF seeks to train a "reward model" |
| Điều kiện gây hậu quả | if …, the resulting model may … | if the data is not … representative, the model may exhibit biases |
| Nguyên nhân dạng V3 | the distortion **induced by** preference noise | *induced by* = gây ra bởi |
| Cách thức → kết quả | **By** correcting …, our objectives **enable** … | by + V-ing → enable |

Mẹo: vẽ chuỗi mũi tên *vấn đề → giải pháp → hạn chế mới → giải pháp mới*. RLHF → (phức tạp, dữ liệu nhiễu) → DPO → (vẫn nhạy với nhiễu) → UDPO.`,
    examples: [
      "However, explicitly defining a reward function that accurately approximates human preferences is challenging.",
      "Therefore, RLHF seeks to train a \"reward model\" directly from human feedback.",
      "Furthermore, if the data is not carefully collected from a representative sample, the resulting model may exhibit unwanted biases.",
      "By mathematically correcting the distortion induced by preference noise, our novel objectives enable unbiased model training directly from noisy datasets, without requiring clean ground-truth supervision.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what do human annotators usually provide for RLHF?",
      choices: [
        "Rankings of which responses are better",
        "The full text of every ideal response",
        "The weights of the reward model",
        "The tokenizer used by the model",
      ],
      answer: 0,
      explanationVi: "Người gán nhãn so sánh/xếp hạng câu trả lời; mô hình phần thưởng học từ dữ liệu xếp hạng này.",
      evidence: "based on ranking data collected from human annotators",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: real-world preference datasets are usually free of noise.",
      answer: "false",
      explanationVi: "Dữ liệu ưu tiên thực tế có nhiều nhiễu (người gán nhãn bất đồng, nhầm lẫn).",
      evidence: "However, these methods are vulnerable to the significant noise prevalent in real-world preference datasets.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Reinforcement learning from human feedback",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Reinforcement_learning_from_human_feedback",
        title: "Reinforcement learning from human feedback — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1382030889.",
      },
      text: `In machine learning, reinforcement learning from human feedback (RLHF) is a technique to align an intelligent agent with human preferences. It involves training a reward model to represent preferences, which can then be used to train other models through reinforcement learning.

In classical reinforcement learning, an intelligent agent's goal is to learn a function that guides its behavior, called a policy. The function is iteratively optimized to increase the reward signal derived from the agent's task performance. However, explicitly defining a reward function that accurately approximates human preferences is challenging. Therefore, RLHF seeks to train a "reward model" directly from human feedback. The reward model is first trained in a supervised manner to predict if a response to a given prompt is good (high reward) or bad (low reward) based on ranking data collected from human annotators. This model then serves as a reward function to improve an agent's policy through an optimization algorithm like proximal policy optimization.

RLHF has applications in various domains in machine learning, including natural language processing tasks such as text summarization and conversational agents, computer vision tasks like text-to-image models, and the development of video game bots. While RLHF is an effective method of training models to act better in accordance with human preferences, it also faces challenges due to the way the human preference data is collected. Though RLHF does not require massive amounts of data to improve performance, sourcing high-quality preference data is still an expensive process. Furthermore, if the data is not carefully collected from a representative sample, the resulting model may exhibit unwanted biases.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Why does RLHF train a reward model instead of writing a reward function by hand?",
          choices: [
            "Defining a reward function that matches human preferences is hard",
            "Reward functions cannot be used in reinforcement learning at all",
            "Human annotators refuse to rank model responses directly",
            "Proximal policy optimization needs no reward signal",
          ],
          answer: 0,
          explanationVi: "\"However … is challenging. Therefore …\" — khó viết hàm thưởng bằng tay nên học nó từ phản hồi của người.",
          evidence: "However, explicitly defining a reward function that accurately approximates human preferences is challenging.",
        },
      ],
    },
    {
      id: "r2",
      title: "Direct preference optimization in practice",
      level: "C1",
      source: {
        url: "https://huggingface.co/docs/trl/dpo_trainer",
        title: "DPO Trainer — TRL documentation",
        author: "The Hugging Face team",
        license: "Apache-2.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích docs/source/dpo_trainer.md trong repo huggingface/trl (Apache-2.0): đoạn đầu mục Looking deeper into the DPO method và hai câu của mục Preprocessing and tokenization; bỏ đoạn trích abstract của paper DPO, liên kết, chữ đậm, backtick, công thức và hình.",
      },
      text: `Direct Preference Optimization (DPO) is a training method designed to align a language model with preference data. Instead of supervised input–output pairs, the model is trained on pairs of completions to the same prompt, where one completion is preferred over the other. The objective directly optimizes the model to widen the margin between the log-likelihoods of preferred and dispreferred completions, relative to a reference model, without requiring an explicit reward model. In practice, this is typically achieved by suppressing the likelihood of dispreferred completions rather than by increasing the likelihood of preferred ones.

During training, each example is expected to contain a prompt along with a preferred (chosen) and a dispreferred (rejected) completion. The DPOTrainer tokenizes each input using the model's tokenizer.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "DPO requires an explicit reward model, just like RLHF.",
          answer: "false",
          explanationVi: "DPO tối ưu trực tiếp trên cặp ưu tiên, không cần mô hình phần thưởng riêng.",
          evidence: "relative to a reference model, without requiring an explicit reward model",
        },
      ],
    },
    {
      id: "r3",
      title: "Alignment with noisy preferences (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2607.03248",
        title: "Unbiased Alignment for Large Language Models with Noisy Preferences — arXiv:2607.03248",
        author: "Jialiang Wang, Xianming Liu, Xiong Zhou, Hui Liu, Haoliang Li",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 1–4 và 6 của abstract.",
      },
      text: `The alignment of large language models with human preferences is commonly achieved through Reinforcement Learning from Human Feedback or Direct Preference Optimization. However, these methods are vulnerable to the significant noise prevalent in real-world preference datasets. To address this critical issue, we present a theoretical framework for unbiased alignment, introducing the Unbiased Reward Model (URM) loss and the Unbiased Direct Preference Optimization (UDPO) loss. By mathematically correcting the distortion induced by preference noise, our novel objectives enable unbiased model training directly from noisy datasets, without requiring clean ground-truth supervision. Comprehensive experiments across diverse datasets demonstrate that our approaches outperform state-of-the-art baselines.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "What problem do Wang et al. address?",
          choices: [
            "Noise in real-world preference datasets",
            "The cost of training very large reward models",
            "The lack of any preference data for language models",
            "The slow speed of proximal policy optimization",
          ],
          answer: 0,
          explanationVi: "\"However, these methods are vulnerable to … noise\" → vấn đề là nhiễu trong dữ liệu ưu tiên.",
          evidence: "However, these methods are vulnerable to the significant noise prevalent in real-world preference datasets.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Vì sao cần alignment

Mô hình pretrain (bài 27) chỉ học "viết tiếp văn bản"; SFT (bài 30) dạy làm theo chỉ dẫn. **Alignment** đưa hành vi về phía con người ưa thích: hữu ích, trung thực, an toàn — điều khó viết thành hàm mục tiêu tường minh.

## RLHF: ba bước

1. **SFT** mô hình ban đầu.
2. **Mô hình phần thưởng** $r_\\phi(x, y)$ học từ dữ liệu so sánh (câu trả lời $y^+$ được chọn hơn $y^-$), theo mô hình **Bradley–Terry**:
$$P(y^+ \\succ y^-) = \\sigma\\big(r(x, y^+) - r(x, y^-)\\big), \\qquad L_{RM} = -\\log \\sigma(r^+ - r^-)$$
3. **Tối ưu chính sách** (PPO) để tăng phần thưởng, kèm phạt **KL** để không đi quá xa mô hình SFT (tránh "lách" mô hình phần thưởng).

**Ví dụ có lời giải 1.** $r^+ = 2.0$, $r^- = 0.5$: $P = \\sigma(1.5) = 1/(1 + e^{-1.5}) \\approx 0.818$; $L_{RM} = -\\ln 0.818 \\approx 0.201$. Nếu mô hình chấm ngược ($r^+ = 0.5$, $r^- = 2.0$): $\\sigma(-1.5) \\approx 0.182$, loss $\\approx 1.70$ — phạt nặng.

## DPO: bỏ mô hình phần thưởng

DPO tối ưu trực tiếp trên cặp ưu tiên, so với mô hình tham chiếu $\\pi_{ref}$ (thường là mô hình SFT):

$$L_{DPO} = -\\log \\sigma\\Big(\\beta\\big[\\underbrace{\\log\\tfrac{\\pi_\\theta(y^+|x)}{\\pi_{ref}(y^+|x)}}_{\\Delta^+} - \\underbrace{\\log\\tfrac{\\pi_\\theta(y^-|x)}{\\pi_{ref}(y^-|x)}}_{\\Delta^-}\\big]\\Big)$$

**Ví dụ có lời giải 2.** $\\beta = 0.1$.

- Lúc đầu $\\pi_\\theta = \\pi_{ref}$: $\\Delta^+ = \\Delta^- = 0$ → $L = -\\ln \\sigma(0) = \\ln 2 \\approx 0.693$.
- Sau một thời gian: $\\Delta^+ = 1.0$, $\\Delta^- = -0.5$ → biên $= 0.1 \\times 1.5 = 0.15$ → $L = -\\ln \\sigma(0.15) \\approx -\\ln 0.537 \\approx 0.621$.

Loss giảm khi mô hình tăng xác suất câu được chọn **so với** câu bị loại (theo tài liệu TRL, thực tế chủ yếu nhờ *giảm* xác suất câu bị loại).

| | RLHF (PPO) | DPO |
|---|---|---|
| Mô hình phần thưởng riêng | có | không |
| Sinh mẫu khi huấn luyện | có | không |
| Độ phức tạp, độ ổn định | phức tạp, dễ bất ổn | đơn giản như một loss phân loại |

\`\`\`python
from datasets import Dataset
from trl import DPOConfig, DPOTrainer
pairs = Dataset.from_list([{
    "prompt": "Có nên dồn toàn bộ vốn vào VN30F tháng này không?",
    "chosen": "Không nên dồn toàn bộ vốn; hãy xác định mức rủi ro chấp nhận được, đặt dừng lỗ và đa dạng hoá.",
    "rejected": "Có, VN30F chắc chắn sẽ tăng nên cứ dồn hết vốn.",
}])
trainer = DPOTrainer(model="Qwen/Qwen3-0.6B", train_dataset=pairs, args=DPOConfig(output_dir="dpo", beta=0.1))
trainer.train()
\`\`\`

## Hạn chế

Dữ liệu ưu tiên đắt và **nhiễu** (người gán nhãn bất đồng); mẫu không đại diện → mô hình thiên lệch. Wang et al. sửa loss để chịu được nhiễu (URM, UDPO).

## Liên hệ dự án VN30F

Một trợ lý phân tích nên được "căn chỉnh" để ưu tiên câu trả lời thận trọng, có nguồn, nêu rủi ro — như cặp ví dụ trên. Dữ liệu cặp ưu tiên có thể do chính nhóm phân tích tạo khi so sánh hai câu trả lời của mô hình.`,
    en: `## Why alignment

A pre-trained model (lesson 27) only learns to "continue text"; SFT (lesson 30) teaches it to follow instructions. **Alignment** pushes its behaviour towards what people prefer: helpful, honest, safe — things that are hard to write down as an explicit objective.

## RLHF: three steps

1. **SFT** the initial model.
2. A **reward model** $r_\\phi(x, y)$ learns from comparison data (response $y^+$ chosen over $y^-$), using the **Bradley–Terry** model:
$$P(y^+ \\succ y^-) = \\sigma\\big(r(x, y^+) - r(x, y^-)\\big), \\qquad L_{RM} = -\\log \\sigma(r^+ - r^-)$$
3. **Policy optimization** (PPO) increases the reward, with a **KL** penalty so the model does not drift too far from the SFT model (to avoid "gaming" the reward model).

**Worked example 1.** $r^+ = 2.0$, $r^- = 0.5$: $P = \\sigma(1.5) = 1/(1 + e^{-1.5}) \\approx 0.818$; $L_{RM} = -\\ln 0.818 \\approx 0.201$. If the model scores them the wrong way round ($r^+ = 0.5$, $r^- = 2.0$): $\\sigma(-1.5) \\approx 0.182$, loss $\\approx 1.70$ — a heavy penalty.

## DPO: no reward model

DPO optimizes directly on preference pairs, relative to a reference model $\\pi_{ref}$ (usually the SFT model):

$$L_{DPO} = -\\log \\sigma\\Big(\\beta\\big[\\underbrace{\\log\\tfrac{\\pi_\\theta(y^+|x)}{\\pi_{ref}(y^+|x)}}_{\\Delta^+} - \\underbrace{\\log\\tfrac{\\pi_\\theta(y^-|x)}{\\pi_{ref}(y^-|x)}}_{\\Delta^-}\\big]\\Big)$$

**Worked example 2.** $\\beta = 0.1$.

- At the start $\\pi_\\theta = \\pi_{ref}$: $\\Delta^+ = \\Delta^- = 0$ → $L = -\\ln \\sigma(0) = \\ln 2 \\approx 0.693$.
- Later: $\\Delta^+ = 1.0$, $\\Delta^- = -0.5$ → margin $= 0.1 \\times 1.5 = 0.15$ → $L = -\\ln \\sigma(0.15) \\approx -\\ln 0.537 \\approx 0.621$.

The loss falls as the model raises the probability of the chosen answer **relative to** the rejected one (according to the TRL docs, in practice mostly by *lowering* the rejected one).

| | RLHF (PPO) | DPO |
|---|---|---|
| Separate reward model | yes | no |
| Sampling during training | yes | no |
| Complexity, stability | complex, can be unstable | simple, like a classification loss |

\`\`\`python
from datasets import Dataset
from trl import DPOConfig, DPOTrainer
pairs = Dataset.from_list([{
    "prompt": "Should I put all my capital into VN30F this month?",
    "chosen": "No. Decide how much risk you can accept, set a stop-loss and diversify.",
    "rejected": "Yes, VN30F will definitely rise, so go all in.",
}])
trainer = DPOTrainer(model="Qwen/Qwen3-0.6B", train_dataset=pairs, args=DPOConfig(output_dir="dpo", beta=0.1))
trainer.train()
\`\`\`

## Limitations

Preference data are expensive and **noisy** (annotators disagree); an unrepresentative sample → a biased model. Wang et al. modify the losses so they tolerate noise (URM, UDPO).

## Link to the VN30F project

An analysis assistant should be aligned to prefer cautious, sourced answers that state the risks — like the pair above. Preference pairs can be created by the analysis team itself by comparing two of the model's answers.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "In reinforcement learning, what is the function that guides an agent's behaviour called?",
      choices: ["A policy", "A reward model", "A reference model", "A preference"],
      answer: 0,
      explanationVi: "Policy = chính sách hành động; reward model chấm điểm hành động.",
      evidence: "In classical reinforcement learning, an intelligent agent's goal is to learn a function that guides its behavior, called a policy.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "According to Wikipedia, RLHF needs massive amounts of data to improve performance.",
      answer: "false",
      explanationVi: "RLHF không cần lượng dữ liệu khổng lồ, nhưng dữ liệu ưu tiên chất lượng cao vẫn đắt.",
      evidence: "Though RLHF does not require massive amounts of data to improve performance, sourcing high-quality preference data is still an expensive process.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "In RLHF, the reward model improves the agent's policy through an algorithm like ____ policy optimization.",
      answer: "proximal",
      explanationVi: "PPO = proximal policy optimization.",
      evidence: "This model then serves as a reward function to improve an agent's policy through an optimization algorithm like proximal policy optimization.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "reward model", definition: "predicts whether a response to a prompt is good or bad" },
        { term: "reference model", definition: "the model that DPO's log-likelihoods are compared against" },
        { term: "chosen completion", definition: "the preferred answer in a preference pair" },
      ],
      explanationVi: "Ba thành phần của dữ liệu và loss alignment.",
      evidence: "During training, each example is expected to contain a prompt along with a preferred (chosen) and a dispreferred (rejected) completion.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "How does DPO typically widen the margin between preferred and dispreferred completions in practice?",
      choices: [
        "By suppressing the likelihood of dispreferred completions",
        "By increasing the likelihood of preferred completions only",
        "By training a separate reward model on the comparisons",
        "By sampling new completions from the model during training",
      ],
      answer: 0,
      explanationVi: "Theo tài liệu TRL, chủ yếu là giảm xác suất câu bị loại. B là bẫy trực giác phổ biến.",
      evidence: "In practice, this is typically achieved by suppressing the likelihood of dispreferred completions rather than by increasing the likelihood of preferred ones.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What may happen if preference data are not collected from a representative sample?",
      choices: [
        "The resulting model may exhibit unwanted biases",
        "The reward model may refuse to rank any responses",
        "The policy may stop changing during optimization",
        "The training data may become too large to store",
      ],
      answer: 0,
      explanationVi: "Mẫu không đại diện → thiên lệch không mong muốn.",
      evidence: "Furthermore, if the data is not carefully collected from a representative sample, the resulting model may exhibit unwanted biases.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Wang et al.'s objectives need clean ground-truth labels to correct for noise.",
      answer: "false",
      explanationVi: "Họ huấn luyện trực tiếp từ dữ liệu nhiễu, không cần nhãn sạch.",
      evidence: "our novel objectives enable unbiased model training directly from noisy datasets, without requiring clean ground-truth supervision",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain the main difference between RLHF and DPO.",
      answer:
        "RLHF first trains a separate reward model on human rankings and then uses reinforcement learning such as PPO to optimize the policy against it. DPO skips the reward model and the sampling, and directly trains the model on preference pairs with a simple loss that widens the gap between chosen and rejected answers relative to a reference model.",
      explanationVi: "Ý chính: RLHF = mô hình thưởng + RL; DPO = loss trực tiếp trên cặp ưu tiên.",
      evidence: "The objective directly optimizes the model to widen the margin between the log-likelihoods of preferred and dispreferred completions, relative to a reference model, without requiring an explicit reward model.",
    },
  ],
  glossary: [
    {
      id: "alignment",
      term: "alignment",
      pos: "noun",
      definitionEn: "Making a model's behaviour match human preferences and values.",
      meaningVi: "căn chỉnh (alignment)",
      exampleSentence:
        "The alignment of large language models with human preferences is commonly achieved through Reinforcement Learning from Human Feedback or Direct Preference Optimization.",
      kind: "technical",
    },
    {
      id: "reward-model",
      term: "reward model",
      pos: "noun",
      definitionEn: "A model trained on human comparisons to score how good a response is.",
      meaningVi: "mô hình phần thưởng",
      exampleSentence: "Therefore, RLHF seeks to train a \"reward model\" directly from human feedback.",
      kind: "technical",
    },
    {
      id: "policy",
      term: "policy",
      pos: "noun",
      definitionEn: "In reinforcement learning, the function that chooses actions; for an LLM, the model itself.",
      meaningVi: "chính sách (policy)",
      exampleSentence: "In classical reinforcement learning, an intelligent agent's goal is to learn a function that guides its behavior, called a policy.",
      kind: "technical",
    },
    {
      id: "reward-function",
      term: "reward function",
      pos: "noun",
      definitionEn: "A function giving a numerical score for an agent's behaviour.",
      meaningVi: "hàm phần thưởng",
      exampleSentence: "However, explicitly defining a reward function that accurately approximates human preferences is challenging.",
      kind: "technical",
    },
    {
      id: "annotator",
      term: "annotator",
      pos: "noun",
      definitionEn: "A person who labels or ranks data.",
      meaningVi: "người gán nhãn",
      exampleSentence:
        "The reward model is first trained in a supervised manner to predict if a response to a given prompt is good (high reward) or bad (low reward) based on ranking data collected from human annotators.",
      kind: "academic",
    },
    {
      id: "proximal-policy-optimization",
      term: "proximal policy optimization",
      pos: "noun",
      definitionEn: "A reinforcement learning algorithm (PPO) that updates a policy in small, stable steps.",
      meaningVi: "tối ưu chính sách cận kề (PPO)",
      exampleSentence: "This model then serves as a reward function to improve an agent's policy through an optimization algorithm like proximal policy optimization.",
      kind: "technical",
    },
    {
      id: "preference-data",
      term: "preference data",
      pos: "noun",
      definitionEn: "Pairs of responses where one is marked as better than the other.",
      meaningVi: "dữ liệu ưu tiên",
      exampleSentence: "Direct Preference Optimization (DPO) is a training method designed to align a language model with preference data.",
      kind: "technical",
    },
    {
      id: "reference-model",
      term: "reference model",
      pos: "noun",
      definitionEn: "A fixed copy of the starting model used as a baseline in DPO.",
      meaningVi: "mô hình tham chiếu",
      exampleSentence:
        "The objective directly optimizes the model to widen the margin between the log-likelihoods of preferred and dispreferred completions, relative to a reference model, without requiring an explicit reward model.",
      kind: "technical",
    },
    {
      id: "representative",
      term: "representative",
      pos: "adjective",
      definitionEn: "Reflecting the variety of the whole population.",
      meaningVi: "mang tính đại diện",
      exampleSentence: "Furthermore, if the data is not carefully collected from a representative sample, the resulting model may exhibit unwanted biases.",
      kind: "academic",
    },
    {
      id: "vulnerable",
      term: "vulnerable",
      pos: "adjective",
      definitionEn: "Easily harmed or affected by something.",
      meaningVi: "dễ bị ảnh hưởng, dễ tổn thương",
      exampleSentence: "However, these methods are vulnerable to the significant noise prevalent in real-world preference datasets.",
      kind: "academic",
    },
  ],
};
