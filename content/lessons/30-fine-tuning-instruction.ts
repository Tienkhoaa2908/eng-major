import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";

export const lesson30: Lesson = {
  id: "fine-tuning-instruction",
  number: 30,
  moduleId: "m6",
  title: { en: "Fine-tuning: supervised and instruction tuning", vi: "Fine-tuning: supervised và instruction tuning" },
  readingSkill: "Mô tả quy trình",
  objectivesVi: [
    "Giải thích fine-tuning như một dạng học chuyển giao; phân biệt fine-tune toàn bộ, chỉ đầu ra và adapter.",
    "Mô tả quy trình SFT: định dạng dữ liệu, tokenize, dịch nhãn một token, che token đệm và phần prompt.",
    "Tính loss cross-entropy trên các token đáp án và ước lượng bộ nhớ cho fine-tune toàn bộ với Adam.",
    "Giải thích vì sao mô hình tài chính chuyên biệt cần giữ được năng lực chung.",
  ],
  prerequisites: ["pretraining-bert-gpt", "prompting-in-context-learning"],
  readingSkillDetail: {
    explanationVi: `Bài 17 và 18 đọc quy trình thuật toán. Tài liệu thư viện (như TRL) mô tả **quy trình huấn luyện** theo khuôn: giới thiệu các bước → mỗi bước một tiểu mục → điều kiện, ngoại lệ.

| Tín hiệu | Ví dụ rút gọn | Chức năng |
|---|---|---|
| **This section breaks down …, covering the key steps: A, B and C** | preprocessing, tokenization and loss computation | báo trước dàn ý |
| **During training, each example is expected to …** | contain a text field or a (prompt, completion) pair | điều kiện đầu vào |
| **If A …, they are … before B** | concatenated before tokenization | điều kiện + thứ tự |
| **Specifically, …** | the input sequence is shifted right by one position | chi tiết hoá bước |
| **This ensures that …** | the loss focuses only on meaningful tokens | mục đích của bước |

Mẹo: chép phần "covering the key steps" ra làm khung, rồi điền chi tiết mỗi bước khi đọc tiếp — đó là cách tóm tắt tài liệu kỹ thuật nhanh nhất.`,
    examples: [
      "This section breaks down how SFT works in practice, covering the key steps: preprocessing, tokenization and loss computation.",
      "If both prompt and completion are provided separately, they are concatenated before tokenization.",
      "Specifically, the input sequence is shifted right by one position to form the target labels.",
      "This ensures that the loss focuses only on meaningful, non-padding tokens.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does fine-tuning reuse from a pre-trained model?",
      choices: [
        "Its learned parameters, used as a starting point",
        "Only its tokenizer, with all weights reset",
        "Only its training data, with a new architecture",
        "Only its output layer, with the body removed",
      ],
      answer: 0,
      explanationVi: "Fine-tuning bắt đầu từ trọng số đã học, rồi huấn luyện thêm — đó là học chuyển giao.",
      evidence: "Models that are pre-trained on large, general corpora are usually fine-tuned by reusing their parameters as a starting point and adding a task-specific layer trained from scratch.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: fine-tuning the full model usually costs more computation than fine-tuning only a few layers.",
      answer: "true",
      explanationVi: "Fine-tune toàn bộ thường cho kết quả tốt hơn nhưng đắt hơn.",
      evidence: "Fine-tuning the full model is also common and often yields better results, but is more computationally expensive.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Fine-tuning (deep learning)",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Fine-tuning_(deep_learning)",
        title: "Fine-tuning (deep learning) — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1384627410.",
      },
      text: `In deep learning, fine-tuning is the process of adapting a computational model trained for one task (the upstream task) to perform a different, usually more specific, task (the downstream task). It is considered a form of transfer learning, as it reuses knowledge learned from the original training objective.

Fine-tuning involves applying additional training (e.g., on new data) to the parameters of a neural network that have been pre-trained. Many variants exist. The additional training can be applied to the entire neural network, or to only a subset of its layers, in which case the layers that are not being fine-tuned are "frozen" (i.e., not changed during backpropagation). A model may also be augmented with "adapters"—lightweight modules inserted into the model's architecture that nudge the embedding space for domain adaptation. These contain far fewer parameters than the original model and can be fine-tuned in a parameter-efficient way by tuning only their weights and leaving the rest of the model's weights frozen.

For some architectures, such as convolutional neural networks, it is common to keep the earlier layers (those closest to the input layer) frozen, as they capture lower-level features, while later layers often discern high-level features that can be more related to the task that the model is trained on.

Models that are pre-trained on large, general corpora are usually fine-tuned by reusing their parameters as a starting point and adding a task-specific layer trained from scratch. Fine-tuning the full model is also common and often yields better results, but is more computationally expensive.

Fine-tuning is typically accomplished via supervised learning, but there are also techniques to fine-tune a model using weak supervision. Fine-tuning can be combined with a reinforcement learning from human feedback-based objective to produce language models such as ChatGPT (a fine-tuned version of GPT models) and Sparrow.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "In a CNN, which layers are usually kept frozen during fine-tuning, and why?",
          choices: [
            "The earlier layers, because they capture lower-level features",
            "The later layers, because they capture lower-level features",
            "The earlier layers, because they are closest to the task",
            "The output layer, because it is trained from scratch",
          ],
          answer: 0,
          explanationVi: "Lớp đầu học đặc trưng cấp thấp (cạnh, màu) dùng chung cho nhiều nhiệm vụ; lớp sau gắn với nhiệm vụ hơn.",
          evidence: "it is common to keep the earlier layers (those closest to the input layer) frozen, as they capture lower-level features",
        },
      ],
    },
    {
      id: "r2",
      title: "Supervised fine-tuning in practice",
      level: "C1",
      source: {
        url: "https://huggingface.co/docs/trl/sft_trainer",
        title: "SFT Trainer — TRL documentation",
        author: "The Hugging Face team",
        license: "Apache-2.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích docs/source/sft_trainer.md trong repo huggingface/trl (Apache-2.0): mục Expected dataset type and format (câu 1–3), Looking deeper into the SFT method, Preprocessing and tokenization và Label shifting and masking; bỏ liên kết, chữ đậm, công thức, hình và khối code.",
      },
      text: `SFT supports both language modeling and prompt-completion datasets. The SFTTrainer is compatible with both standard and conversational dataset formats. When provided with a conversational dataset, the trainer will automatically apply the chat template to the dataset.

Supervised Fine-Tuning (SFT) is the simplest and most commonly used method to adapt a language model to a target dataset. The model is trained in a fully supervised fashion using pairs of input and output sequences. The goal is to minimize the negative log-likelihood (NLL) of the target sequence, conditioning on the input.

This section breaks down how SFT works in practice, covering the key steps: preprocessing, tokenization and loss computation.

During training, each example is expected to contain a text field or a (prompt, completion) pair, depending on the dataset format. The SFTTrainer tokenizes each input using the model's tokenizer. If both prompt and completion are provided separately, they are concatenated before tokenization.

During training, the loss is computed using a one-token shift: the model is trained to predict each token in the sequence based on all previous tokens. Specifically, the input sequence is shifted right by one position to form the target labels. Padding tokens (if present) are ignored in the loss computation by applying an ignore index (default: -100) to the corresponding positions. This ensures that the loss focuses only on meaningful, non-padding tokens.`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "Padding tokens are ignored in the loss by applying an ignore index, whose default value is ____.",
          answer: "-100",
          explanationVi: "Nhãn -100 = \"bỏ qua vị trí này\" khi tính loss.",
          evidence: "Padding tokens (if present) are ignored in the loss computation by applying an ignore index (default: -100) to the corresponding positions.",
        },
      ],
    },
    {
      id: "r3",
      title: "Instruction-tuned LLMs for finance (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2511.08621",
        title: "The LLM Pro Finance Suite: Multilingual Large Language Models for Financial Applications — arXiv:2511.08621",
        author: "Gaëtan Caillaut, Raheel Qader, Jingshu Liu, Mariam Nakhlé, Arezki Sadoune, Massinissa Ahmim, Jean-Gabriel Barthelemy",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Năm câu đầu của abstract.",
      },
      text: `The financial industry's growing demand for advanced natural language processing (NLP) capabilities has highlighted the limitations of generalist large language models (LLMs) in handling domain-specific financial tasks. To address this gap, we introduce the LLM Pro Finance Suite, a collection of five instruction-tuned LLMs (ranging from 8B to 70B parameters) specifically designed for financial applications. Our approach focuses on enhancing generalist instruction-tuned models, leveraging their existing strengths in instruction following, reasoning, and toxicity control, while fine-tuning them on a curated, high-quality financial corpus comprising over 50% finance-related data in English, French, and German. We evaluate the LLM Pro Finance Suite on a comprehensive financial benchmark suite, demonstrating consistent improvement over state-of-the-art baselines in finance-oriented tasks and financial translation. Notably, our models maintain the strong general-domain capabilities of their base models, ensuring reliable performance across non-specialized tasks.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "What share of the fine-tuning corpus is finance-related?",
          choices: ["Over 50%", "Under 10%", "Exactly 70%", "All of it"],
          answer: 0,
          explanationVi: "Hơn 50% dữ liệu tài chính — phần còn lại giúp giữ năng lực chung.",
          evidence: "a curated, high-quality financial corpus comprising over 50% finance-related data in English, French, and German",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Fine-tuning = học chuyển giao

Mô hình đã pretrain (bài 27) biết ngôn ngữ chung; fine-tuning dạy nó **một nhiệm vụ / lĩnh vực cụ thể** bằng dữ liệu có nhãn ít hơn nhiều.

| Cách | Huấn luyện | Chi phí | Khi dùng |
|---|---|---|---|
| Chỉ đầu ra (head) | lớp mới thêm vào, thân mô hình đóng băng | rất thấp | phân loại với encoder (BERT) |
| Fine-tune toàn bộ | mọi tham số | rất cao | dữ liệu nhiều, cần tốt nhất |
| Adapter / LoRA (bài 31) | vài mô-đun nhỏ chèn thêm | thấp | LLM lớn, GPU hạn chế |

**Instruction tuning** là SFT trên tập (chỉ dẫn, câu trả lời) đa dạng → mô hình base thành mô hình biết làm theo yêu cầu (bài 29).

## Quy trình SFT

1. **Định dạng**: mỗi mẫu là \`{"prompt": ..., "completion": ...}\` hoặc hội thoại (áp chat template).
2. **Tokenize**: ghép prompt + completion rồi tách token.
3. **Dịch nhãn một vị trí**: token $t$ được dự đoán từ các token trước nó.
4. **Che**: token đệm (và thường cả phần prompt) gán nhãn $-100$ → không tính loss.
5. **Loss**: cross-entropy trung bình trên các token còn lại.

**Ví dụ có lời giải 1.** Phần đáp án có 3 token, mô hình gán xác suất đúng $0.5,\\ 0.8,\\ 0.25$:

$$L = -\\tfrac13(\\ln 0.5 + \\ln 0.8 + \\ln 0.25) = \\tfrac13(0.693 + 0.223 + 1.386) \\approx 0.767$$

Token thứ ba (xác suất 0.25) đóng góp nhiều loss nhất — gradient sẽ đẩy xác suất của nó lên.

**Ví dụ có lời giải 2: bộ nhớ fine-tune toàn bộ.** Xấp xỉ quen dùng với Adam, độ chính xác hỗn hợp: ~16 byte/tham số (trọng số, gradient, bản fp32 và hai mô-men của Adam). Mô hình 7 tỷ tham số: $7 \\times 10^9 \\times 16 \\approx 112$ GB — vượt một GPU 80 GB, chưa kể activation. Đây là lý do cần LoRA/QLoRA (bài 31).

\`\`\`python
from datasets import Dataset
from trl import SFTConfig, SFTTrainer
data = Dataset.from_list([
    {"prompt": "Tin: VCB báo lãi quý tăng 25%. Tác động tới VCB?", "completion": " positive"},
    {"prompt": "Tin: HPG bị phạt vì vi phạm môi trường. Tác động tới HPG?", "completion": " negative"},
])
trainer = SFTTrainer(model="Qwen/Qwen3-0.6B", train_dataset=data,
                     args=SFTConfig(output_dir="sft-vn30", num_train_epochs=3))
trainer.train()
\`\`\`

## Rủi ro: quên kiến thức cũ

Fine-tune mạnh trên dữ liệu hẹp có thể làm mô hình **quên** năng lực chung (*catastrophic forgetting*). LLM Pro Finance trộn dữ liệu: hơn 50% là tài chính, phần còn lại giữ năng lực chung — và báo cáo vẫn giữ được hiệu năng trên nhiệm vụ không chuyên.

## Liên hệ dự án VN30F

Thứ tự hợp lý: prompt (bài 29) → nếu chưa đủ và có vài nghìn mẫu gán nhãn tiếng Việt → fine-tune một mô hình nhỏ bằng LoRA. Giữ tập test theo thời gian (bài 12) để so sánh công bằng với cách chỉ prompt.`,
    en: `## Fine-tuning = transfer learning

A pre-trained model (lesson 27) knows general language; fine-tuning teaches it **a specific task or domain** with far less labelled data.

| Approach | What is trained | Cost | When |
|---|---|---|---|
| Head only | a new output layer, body frozen | very low | classification with an encoder (BERT) |
| Full fine-tuning | all parameters | very high | lots of data, need the best result |
| Adapters / LoRA (lesson 31) | small inserted modules | low | large LLMs, limited GPUs |

**Instruction tuning** is SFT on diverse (instruction, answer) pairs → a base model becomes one that follows requests (lesson 29).

## The SFT procedure

1. **Format**: each example is \`{"prompt": ..., "completion": ...}\` or a conversation (the chat template is applied).
2. **Tokenize**: concatenate prompt + completion, then tokenize.
3. **Shift labels by one**: token $t$ is predicted from the tokens before it.
4. **Mask**: padding tokens (and often the prompt part) get label $-100$ → no loss.
5. **Loss**: the mean cross-entropy over the remaining tokens.

**Worked example 1.** The completion has 3 tokens, and the model gives the correct tokens probabilities $0.5,\\ 0.8,\\ 0.25$:

$$L = -\\tfrac13(\\ln 0.5 + \\ln 0.8 + \\ln 0.25) = \\tfrac13(0.693 + 0.223 + 1.386) \\approx 0.767$$

The third token (probability 0.25) contributes most of the loss — the gradient will push its probability up.

**Worked example 2: memory for full fine-tuning.** A common approximation with Adam in mixed precision: ~16 bytes per parameter (weights, gradients, an fp32 copy and Adam's two moments). A 7-billion-parameter model: $7 \\times 10^9 \\times 16 \\approx 112$ GB — more than one 80 GB GPU, before counting activations. This is why LoRA/QLoRA exist (lesson 31).

\`\`\`python
from datasets import Dataset
from trl import SFTConfig, SFTTrainer
data = Dataset.from_list([
    {"prompt": "News: VCB reports quarterly profit up 25%. Impact on VCB?", "completion": " positive"},
    {"prompt": "News: HPG fined for environmental violations. Impact on HPG?", "completion": " negative"},
])
trainer = SFTTrainer(model="Qwen/Qwen3-0.6B", train_dataset=data,
                     args=SFTConfig(output_dir="sft-vn30", num_train_epochs=3))
trainer.train()
\`\`\`

## The risk: forgetting

Heavy fine-tuning on narrow data can make a model **forget** its general abilities (*catastrophic forgetting*). LLM Pro Finance mixes its data — over 50% finance, the rest keeps general skills — and reports that general-domain performance is preserved.

## Link to the VN30F project

A sensible order: prompting (lesson 29) → if that is not enough and you have a few thousand labelled Vietnamese examples → fine-tune a small model with LoRA. Keep a time-ordered test set (lesson 12) to compare fairly with prompting alone.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Why is fine-tuning considered a form of transfer learning?",
      choices: [
        "It reuses knowledge learned from the original training objective",
        "It transfers the training data from one model to another model",
        "It moves a model from one GPU to another during training",
        "It replaces every pre-trained weight with a new random value",
      ],
      answer: 0,
      explanationVi: "Kiến thức học từ nhiệm vụ gốc được dùng lại cho nhiệm vụ mới.",
      evidence: "It is considered a form of transfer learning, as it reuses knowledge learned from the original training objective.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Adapters contain far fewer parameters than the original model.",
      answer: "true",
      explanationVi: "Adapter là mô-đun nhẹ — fine-tune hiệu quả tham số.",
      evidence: "These contain far fewer parameters than the original model and can be fine-tuned in a parameter-efficient way",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "The goal of SFT is to minimize the negative log-____ of the target sequence, conditioning on the input.",
      answer: "likelihood",
      explanationVi: "NLL = negative log-likelihood = cross-entropy trên token.",
      evidence: "The goal is to minimize the negative log-likelihood (NLL) of the target sequence, conditioning on the input.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "upstream task", definition: "the task the model was originally trained for" },
        { term: "downstream task", definition: "the more specific task the model is adapted to" },
        { term: "frozen layer", definition: "a layer not changed during backpropagation" },
      ],
      explanationVi: "Thượng nguồn (pretrain) → hạ nguồn (nhiệm vụ cụ thể); lớp đóng băng không được cập nhật.",
      evidence:
        "In deep learning, fine-tuning is the process of adapting a computational model trained for one task (the upstream task) to perform a different, usually more specific, task (the downstream task).",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "What does the SFTTrainer do when it is given a conversational dataset?",
      choices: [
        "It automatically applies the chat template",
        "It converts the data into prompt-completion pairs by hand",
        "It refuses the dataset and asks for plain text",
        "It removes every message from the assistant",
      ],
      answer: 0,
      explanationVi: "Với dữ liệu hội thoại, trainer tự áp chat template.",
      evidence: "When provided with a conversational dataset, the trainer will automatically apply the chat template to the dataset.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "How large are the models in the LLM Pro Finance Suite?",
      choices: ["From 8B to 70B parameters", "From 1B to 8B parameters", "Exactly 70B parameters each", "From 70B to 175B parameters"],
      answer: 0,
      explanationVi: "Năm mô hình từ 8 đến 70 tỷ tham số.",
      evidence: "a collection of five instruction-tuned LLMs (ranging from 8B to 70B parameters) specifically designed for financial applications",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The LLM Pro Finance models lose most of their general-domain abilities after fine-tuning.",
      answer: "false",
      explanationVi: "Ngược lại, họ báo cáo vẫn giữ được năng lực chung mạnh của mô hình gốc.",
      evidence: "Notably, our models maintain the strong general-domain capabilities of their base models, ensuring reliable performance across non-specialized tasks.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two or three sentences, describe the steps of supervised fine-tuning of a language model.",
      answer:
        "Each training example is a text or a prompt-completion pair, which is concatenated and tokenized. The labels are the same sequence shifted by one position, with padding (and usually prompt) tokens masked out. The model is then trained to minimize the cross-entropy of the remaining target tokens.",
      explanationVi: "Đủ: định dạng → tokenize → dịch nhãn, che → loss.",
      evidence: "This section breaks down how SFT works in practice, covering the key steps: preprocessing, tokenization and loss computation.",
    },
  ],
  glossary: [
    {
      id: "fine-tuning",
      term: "fine-tuning",
      pos: "noun",
      definitionEn: "Further training a pre-trained model on data for a specific task.",
      meaningVi: "tinh chỉnh mô hình",
      exampleSentence: "Fine-tuning is typically accomplished via supervised learning, but there are also techniques to fine-tune a model using weak supervision.",
      kind: "technical",
    },
    {
      id: "transfer-learning",
      term: "transfer learning",
      pos: "noun",
      definitionEn: "Reusing knowledge learned on one task to help with another.",
      meaningVi: "học chuyển giao",
      exampleSentence: "It is considered a form of transfer learning, as it reuses knowledge learned from the original training objective.",
      kind: "technical",
    },
    {
      id: "upstream-task",
      term: "upstream task",
      pos: "noun",
      definitionEn: "The original task a model was trained on before adaptation.",
      meaningVi: "tác vụ thượng nguồn",
      exampleSentence:
        "In deep learning, fine-tuning is the process of adapting a computational model trained for one task (the upstream task) to perform a different, usually more specific, task (the downstream task).",
      kind: "technical",
    },
    {
      id: "frozen",
      term: "frozen",
      pos: "adjective",
      definitionEn: "Kept fixed; not updated during training.",
      meaningVi: "bị đóng băng (không cập nhật)",
      exampleSentence:
        "The additional training can be applied to the entire neural network, or to only a subset of its layers, in which case the layers that are not being fine-tuned are \"frozen\" (i.e., not changed during backpropagation).",
      kind: "technical",
    },
    {
      id: "adapter",
      term: "adapter",
      pos: "noun",
      definitionEn: "A small trainable module inserted into a frozen model.",
      meaningVi: "mô-đun adapter",
      exampleSentence:
        "A model may also be augmented with \"adapters\"—lightweight modules inserted into the model's architecture that nudge the embedding space for domain adaptation.",
      kind: "technical",
    },
    {
      id: "domain-adaptation",
      term: "domain adaptation",
      pos: "noun",
      definitionEn: "Adjusting a model to a new area of data, such as finance.",
      meaningVi: "thích nghi lĩnh vực",
      exampleSentence:
        "A model may also be augmented with \"adapters\"—lightweight modules inserted into the model's architecture that nudge the embedding space for domain adaptation.",
      kind: "technical",
    },
    {
      id: "supervised-fine-tuning",
      term: "supervised fine-tuning",
      pos: "noun",
      definitionEn: "Fine-tuning on input–output pairs with a cross-entropy loss (SFT).",
      meaningVi: "tinh chỉnh có giám sát (SFT)",
      exampleSentence: "Supervised Fine-Tuning (SFT) is the simplest and most commonly used method to adapt a language model to a target dataset.",
      kind: "technical",
    },
    {
      id: "negative-log-likelihood",
      term: "negative log-likelihood",
      pos: "noun",
      definitionEn: "Minus the log probability the model gives to the correct data; lower is better.",
      meaningVi: "âm log-hợp lý (NLL)",
      exampleSentence: "The goal is to minimize the negative log-likelihood (NLL) of the target sequence, conditioning on the input.",
      kind: "technical",
    },
    {
      id: "padding",
      term: "padding",
      pos: "noun",
      definitionEn: "Filler tokens added so sequences in a batch have the same length.",
      meaningVi: "token đệm",
      exampleSentence:
        "Padding tokens (if present) are ignored in the loss computation by applying an ignore index (default: -100) to the corresponding positions.",
      kind: "technical",
    },
    {
      id: "curated",
      term: "curated",
      pos: "adjective",
      definitionEn: "Carefully selected and organised.",
      meaningVi: "được chọn lọc kỹ",
      exampleSentence:
        "Our approach focuses on enhancing generalist instruction-tuned models, leveraging their existing strengths in instruction following, reasoning, and toxicity control, while fine-tuning them on a curated, high-quality financial corpus comprising over 50% finance-related data in English, French, and German.",
      kind: "academic",
    },
  ],
};
