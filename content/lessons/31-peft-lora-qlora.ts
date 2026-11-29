import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";

export const lesson31: Lesson = {
  id: "peft-lora-qlora",
  number: 31,
  moduleId: "m6",
  title: { en: "Parameter-efficient fine-tuning: LoRA, adapters and QLoRA", vi: "Fine-tuning hiệu quả tham số: LoRA, QLoRA" },
  readingSkill: "Đọc bảng kết quả",
  objectivesVi: [
    "Viết công thức LoRA W' = W + BA và tính số tham số huấn luyện theo hạng r.",
    "Giải thích QLoRA: lượng tử hoá mô hình gốc 4-bit rồi huấn luyện adapter LoRA phía trên; ước lượng bộ nhớ.",
    "Đọc bảng/đoạn kết quả: cột, đơn vị, phần trăm so với điểm phần trăm, so sánh với baseline.",
    "Nhận ra đánh đổi giữa hiệu năng trong lĩnh vực và giữ năng lực chung khi fine-tune.",
  ],
  prerequisites: ["fine-tuning-instruction", "clustering-pca"],
  readingSkillDetail: {
    explanationVi: `Phần kết quả của paper/docs thường là **bảng** hoặc **đoạn văn mô tả bảng**. Đọc đúng cần ba bước:

1. **Hàng, cột, đơn vị**: mỗi hàng là gì (phương pháp, mô hình), mỗi cột là gì (độ đo), đơn vị (%, GB, tham số).
2. **Baseline**: so với cái gì (*the frozen model*, *fully finetuned models*)?
3. **Mức độ**: *comparable*, *slightly*, *within ordinary variation*, *drastically* — chênh nhiều hay ít?

| Cụm từ | Nghĩa khi đọc kết quả |
|---|---|
| comparable to | ngang ngửa, không khác đáng kể |
| remain behind | vẫn kém hơn |
| rise slightly | tăng nhẹ |
| stay within ordinary variation | dao động bình thường, **không** phải cải thiện thật |
| percentage points (pp) | chênh lệch tuyệt đối của hai tỉ lệ: 81.1% → 85.6% là +4.5 pp (≈ +5.5% tương đối) |

Mẹo: đề hỏi "Which method performed best on X?" — tìm đúng **cột X**, không phải cột tổng.`,
    examples: [
      "Response-only LoRA improves in-domain performance and leaves general capabilities near those of the frozen model.",
      "Under single-adapter reasoning, the in-domain metrics remain behind those of the response-only regime, while MMLU-Pro can rise slightly and the other retention benchmarks stay within ordinary variation.",
      "Performance of models finetuned using LoRA is comparable to the performance of fully finetuned models.",
      "This method allows you to finetune a 65B parameter model on a single 48GB GPU!",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does LoRA train instead of the full weight matrices?",
      choices: [
        "Two small low-rank matrices added to frozen weights",
        "A copy of every weight matrix at lower precision",
        "Only the bias terms of every layer in the model",
        "A brand-new model trained entirely from scratch",
      ],
      answer: 0,
      explanationVi: "LoRA giữ nguyên W, chỉ học hai ma trận nhỏ B và A.",
      evidence: "Low-Rank Adaptation (LoRA) is a PEFT method that decomposes a large matrix into two smaller low-rank matrices.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: with quantization and LoRA, a 65-billion-parameter model can be fine-tuned on a single GPU.",
      answer: "true",
      explanationVi: "QLoRA: mô hình 65B trên một GPU 48 GB.",
      evidence: "This method allows you to finetune a 65B parameter model on a single 48GB GPU!",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "LoRA (machine learning)",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/LoRA_(machine_learning)",
        title: "LoRA (machine learning) — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1383909197.",
      },
      text: `LoRA (Low-Rank Adaptation) is a parameter-efficient fine-tuning technique for large language models and other deep neural networks. Introduced in 2021 by researchers at Microsoft, LoRA enables adaptation of pre-trained models to specific tasks while requiring significantly fewer computational resources and trainable parameters than traditional full model fine-tuning.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Who introduced LoRA, and when?",
          choices: ["Researchers at Microsoft, in 2021", "Researchers at Google, in 2021", "Researchers at Microsoft, in 2018", "The Hugging Face team, in 2023"],
          answer: 0,
          explanationVi: "Microsoft, 2021.",
          evidence: "Introduced in 2021 by researchers at Microsoft",
        },
      ],
    },
    {
      id: "r2",
      title: "PEFT: how LoRA works",
      level: "C1",
      source: {
        url: "https://huggingface.co/docs/peft/package_reference/lora",
        title: "LoRA — PEFT documentation",
        author: "The Hugging Face team",
        license: "Apache-2.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích docs/source/package_reference/lora.md trong repo huggingface/peft (Apache-2.0): khung TIP, câu giới thiệu, đoạn \"update matrices\", danh sách ưu điểm, đoạn \"In principle\" và hai câu đầu mục Usage; bỏ đoạn trích abstract của paper LoRA (không có giấy phép mở), liên kết, công thức (ΔW viết bằng ký tự) và ký hiệu markdown.",
      },
      text: `LoRA is one of the most popular PEFT methods and a good starting point if you're just getting started with PEFT. It was originally developed for large language models but it is a tremendously popular training method for diffusion models because of its efficiency and effectiveness.

Low-Rank Adaptation (LoRA) is a PEFT method that decomposes a large matrix into two smaller low-rank matrices. This drastically reduces the number of parameters that need to be fine-tuned.

LoRA represents the weight updates ΔW with two smaller matrices (called update matrices) through low-rank decomposition. These new matrices can be trained to adapt to the new data while keeping the overall number of parameters low. The original weight matrix remains frozen and doesn't receive any further updates. To produce the final results, the original and extra adapted weights are combined. You could also merge the adapter weights with the base model to eliminate inference latency.

This approach has a number of advantages:
LoRA makes finetuning more efficient by drastically reducing the number of trainable parameters.
The original pretrained weights are kept frozen, which means you can have multiple lightweight and portable LoRA models for various downstream tasks built on top of them.
LoRA is orthogonal to other parameter-efficient methods and can be combined with many of them.
Performance of models finetuned using LoRA is comparable to the performance of fully finetuned models.

In principle, LoRA can be applied to any subset of weight matrices in a neural network to reduce the number of trainable parameters. However, for simplicity and further parameter efficiency, LoRA is typically only applied to the attention blocks in Transformer models - it may be worth targeting other layers as well. The resulting number of trainable parameters in a LoRA model depends on the size of the update matrices, which is determined mainly by the rank r and the shape of the original weight matrix.

The size of the low-rank update matrices is determined by the rank or r. A higher rank means the model has more parameters to train, but it also means the model has more learning capacity.`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "You can merge the adapter weights with the base model to eliminate inference ____.",
          answer: "latency",
          explanationVi: "Gộp BA vào W → không tốn thêm phép tính khi suy luận.",
          evidence: "You could also merge the adapter weights with the base model to eliminate inference latency.",
        },
      ],
    },
    {
      id: "r3",
      title: "PEFT: quantization and QLoRA",
      level: "C1",
      source: {
        url: "https://huggingface.co/docs/peft/developer_guides/quantization",
        title: "Quantization — PEFT documentation",
        author: "The Hugging Face team",
        license: "Apache-2.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích docs/source/developer_guides/quantization.md (Apache-2.0): đoạn mở đầu và danh sách phương pháp, đoạn \"However, after a model is quantized\"; bỏ liên kết.",
      },
      text: `Quantization represents data with fewer bits, making it a useful technique for reducing memory-usage and accelerating inference especially when it comes to large language models (LLMs). There are several ways to quantize a model including:
optimizing which model weights are quantized with the AWQ algorithm
independently quantizing each row of a weight matrix with the GPTQ algorithm
quantizing to 8-bit and 4-bit precision with the bitsandbytes library
quantizing to as low as 2-bit precision with the AQLM algorithm

However, after a model is quantized it isn't typically further trained for downstream tasks because training can be unstable due to the lower precision of the weights and activations. But since PEFT methods only add extra trainable parameters, this allows you to train a quantized model with a PEFT adapter on top! Combining quantization with PEFT can be a good strategy for training even the largest models on a single GPU. For example, QLoRA is a method that quantizes a model to 4-bits and then trains it with LoRA. This method allows you to finetune a 65B parameter model on a single 48GB GPU!`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "Why is a quantized model not usually trained further on its own?",
          choices: [
            "Training can be unstable because of the lower precision",
            "Quantized models cannot be loaded onto a single GPU",
            "Quantized models have no weights left to update",
            "Training would remove the PEFT adapter on top",
          ],
          answer: 0,
          explanationVi: "Độ chính xác thấp làm huấn luyện bất ổn; giải pháp là chỉ huấn luyện adapter thêm vào.",
          evidence: "because training can be unstable due to the lower precision of the weights and activations",
        },
      ],
    },
    {
      id: "r4",
      title: "LoRA ablations on financial tasks (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2611.17072",
        title: "Reasoning Supervision and Capability Retention in LoRA Domain Adaptation — arXiv:2611.17072",
        author: "Saleh Ashkboos, Dhruv Desai, Lavinia Ghita",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 1–7 của abstract.",
      },
      text: `Fine-tuning foundation models on financial data has a wide range of applications, including identifying event types from news, monitoring risk and compliance language, and answering questions over filings and earnings calls. In this setting, the main challenge is to improve task performance without degrading the generalization capabilities of the model. In this paper, we present an extensive set of ablations for fine-tuning Qwen3-8B with low-rank adaptation (LoRA). We compare three training regimes: (1) response-only LoRA, where the supervised response is the label alone; (2) single-adapter reasoning, where reasoning traces from a teacher model are included alongside the labels in the training loss; and (3) dual-adapter composite training, where separate LoRA adapters are trained on traces and labels. Response-only LoRA improves in-domain performance and leaves general capabilities near those of the frozen model. The in-domain change is largest for calibration and argmax accuracy. Under single-adapter reasoning, the in-domain metrics remain behind those of the response-only regime, while MMLU-Pro can rise slightly and the other retention benchmarks stay within ordinary variation.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "Which training regime gave the best in-domain metrics?",
          choices: [
            "Response-only LoRA",
            "Single-adapter reasoning",
            "Dual-adapter composite training",
            "The frozen base model",
          ],
          answer: 0,
          explanationVi: "Reasoning một adapter \"remain behind\" response-only về chỉ số trong lĩnh vực.",
          evidence: "Under single-adapter reasoning, the in-domain metrics remain behind those of the response-only regime",
        },
      ],
    },
  ],
  lecture: {
    vi: `## LoRA

Thay vì cập nhật cả ma trận $W \\in \\mathbb{R}^{d \\times k}$, LoRA giữ $W$ cố định và học một cập nhật hạng thấp:

$$W' = W + \\frac{\\alpha}{r} BA, \\qquad B \\in \\mathbb{R}^{d \\times r},\\ A \\in \\mathbb{R}^{r \\times k},\\ r \\ll \\min(d, k)$$

Khởi tạo $B = 0$ → lúc đầu $W' = W$ (LoRA "không làm gì"), rồi học dần. Số tham số huấn luyện: $r(d + k)$ thay vì $dk$.

**Ví dụ có lời giải 1.** $d = k = 4096$, $r = 8$:

| | Tham số huấn luyện | Tỉ lệ |
|---|---|---|
| Fine-tune toàn bộ ma trận | $4096^2 = 16\\,777\\,216$ | 100% |
| LoRA $r = 8$ | $8 \\times (4096 + 4096) = 65\\,536$ | 0.39% |

Áp vào $W_q$ và $W_v$ ở 32 lớp: $2 \\times 65\\,536 \\times 32 = 4\\,194\\,304 \\approx 4.2$ triệu tham số — khoảng 0.06% của mô hình 7 tỷ.

## QLoRA: lượng tử hoá + LoRA

Mô hình gốc lưu ở 4-bit (0.5 byte/tham số), đóng băng; chỉ adapter LoRA được huấn luyện ở độ chính xác cao.

**Ví dụ có lời giải 2: bộ nhớ trọng số.**

| Mô hình | 16-bit (2 byte) | 4-bit (0.5 byte) |
|---|---|---|
| 7B | 14 GB | 3.5 GB |
| 65B | 130 GB | 32.5 GB → vừa GPU 48 GB, còn chỗ cho adapter và activation |

Đọc bảng: hàng = kích cỡ mô hình, cột = độ chính xác lưu trữ, đơn vị GB. So với fine-tune toàn bộ ~16 byte/tham số (bài 30), 7B cần ~112 GB.

\`\`\`python
import torch
from transformers import AutoModelForCausalLM, BitsAndBytesConfig
from peft import LoraConfig, get_peft_model

bnb = BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4", bnb_4bit_compute_dtype=torch.bfloat16)
model = AutoModelForCausalLM.from_pretrained("Qwen/Qwen3-8B", quantization_config=bnb)
config = LoraConfig(r=8, lora_alpha=16, target_modules=["q_proj", "v_proj"], lora_dropout=0.05)
model = get_peft_model(model, config)
model.print_trainable_parameters()     # chỉ một phần rất nhỏ là trainable
\`\`\`

## Đọc kết quả của Ashkboos et al.

| Chế độ huấn luyện | Trong lĩnh vực | Năng lực chung (MMLU-Pro, …) |
|---|---|---|
| Response-only LoRA | **tốt nhất** | gần như mô hình gốc |
| Single-adapter reasoning | kém hơn response-only | MMLU-Pro tăng nhẹ, còn lại dao động bình thường |
| Dual-adapter composite | không thêm lợi ích | — |

Bài học: thêm "reasoning traces" không tự động tốt hơn; "within ordinary variation" nghĩa là **không có cải thiện thật**.

## Liên hệ dự án VN30F

Một GPU 24 GB đủ để QLoRA một mô hình 7–8B cho phân loại tin tiếng Việt. Một mô hình gốc + nhiều adapter nhỏ (cảm xúc, trích sự kiện, tóm tắt) — mỗi adapter vài chục MB, đổi qua lại nhanh.`,
    en: `## LoRA

Instead of updating the whole matrix $W \\in \\mathbb{R}^{d \\times k}$, LoRA keeps $W$ fixed and learns a low-rank update:

$$W' = W + \\frac{\\alpha}{r} BA, \\qquad B \\in \\mathbb{R}^{d \\times r},\\ A \\in \\mathbb{R}^{r \\times k},\\ r \\ll \\min(d, k)$$

Initialise $B = 0$ → at first $W' = W$ (LoRA is a "no-op"), then it learns gradually. Trainable parameters: $r(d + k)$ instead of $dk$.

**Worked example 1.** $d = k = 4096$, $r = 8$:

| | Trainable parameters | Share |
|---|---|---|
| Full fine-tuning of the matrix | $4096^2 = 16{,}777{,}216$ | 100% |
| LoRA $r = 8$ | $8 \\times (4096 + 4096) = 65{,}536$ | 0.39% |

Applied to $W_q$ and $W_v$ in 32 layers: $2 \\times 65{,}536 \\times 32 = 4{,}194{,}304 \\approx 4.2$ million parameters — about 0.06% of a 7-billion-parameter model.

## QLoRA: quantization + LoRA

The base model is stored in 4 bits (0.5 bytes per parameter) and frozen; only the LoRA adapters are trained at higher precision.

**Worked example 2: weight memory.**

| Model | 16-bit (2 bytes) | 4-bit (0.5 bytes) |
|---|---|---|
| 7B | 14 GB | 3.5 GB |
| 65B | 130 GB | 32.5 GB → fits a 48 GB GPU, with room for adapters and activations |

Reading the table: rows = model size, columns = storage precision, unit = GB. Compare full fine-tuning at ~16 bytes per parameter (lesson 30): a 7B model needs ~112 GB.

\`\`\`python
import torch
from transformers import AutoModelForCausalLM, BitsAndBytesConfig
from peft import LoraConfig, get_peft_model

bnb = BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4", bnb_4bit_compute_dtype=torch.bfloat16)
model = AutoModelForCausalLM.from_pretrained("Qwen/Qwen3-8B", quantization_config=bnb)
config = LoraConfig(r=8, lora_alpha=16, target_modules=["q_proj", "v_proj"], lora_dropout=0.05)
model = get_peft_model(model, config)
model.print_trainable_parameters()     # only a tiny fraction is trainable
\`\`\`

## Reading Ashkboos et al.'s results

| Training regime | In-domain | General abilities (MMLU-Pro, …) |
|---|---|---|
| Response-only LoRA | **best** | close to the frozen model |
| Single-adapter reasoning | behind response-only | MMLU-Pro rises slightly, the rest within ordinary variation |
| Dual-adapter composite | no further gain | — |

The lesson: adding reasoning traces is not automatically better; "within ordinary variation" means **no real improvement**.

## Link to the VN30F project

A single 24 GB GPU is enough to QLoRA a 7–8B model for classifying Vietnamese news. One base model + several small adapters (sentiment, event extraction, summarization) — each adapter is a few tens of MB and can be swapped quickly.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What happens to the original weight matrix in LoRA?",
      choices: [
        "It stays frozen and receives no further updates",
        "It is replaced by two smaller update matrices",
        "It is quantized to 2-bit precision before training",
        "It is updated together with the update matrices",
      ],
      answer: 0,
      explanationVi: "W đóng băng; chỉ B, A được học, rồi cộng vào khi tính kết quả. B là bẫy: hai ma trận nhỏ *bổ sung* chứ không *thay thế* W.",
      evidence: "The original weight matrix remains frozen and doesn't receive any further updates.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "A higher LoRA rank gives the model more learning capacity but more parameters to train.",
      answer: "true",
      explanationVi: "r lớn → nhiều tham số hơn, khả năng học cao hơn.",
      evidence: "A higher rank means the model has more parameters to train, but it also means the model has more learning capacity.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "QLoRA quantizes a model to ____ bits and then trains it with LoRA.",
      answer: "4",
      accept: ["four"],
      explanationVi: "4-bit cho mô hình gốc, LoRA cho phần huấn luyện.",
      evidence: "For example, QLoRA is a method that quantizes a model to 4-bits and then trains it with LoRA.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each quantization method with its description.",
      pairs: [
        { term: "AWQ", definition: "optimizes which model weights are quantized" },
        { term: "GPTQ", definition: "quantizes each row of a weight matrix independently" },
        { term: "AQLM", definition: "quantizes to as low as 2-bit precision" },
      ],
      explanationVi: "Ba thuật toán lượng tử hoá được liệt kê trong docs PEFT.",
      evidence: "independently quantizing each row of a weight matrix with the GPTQ algorithm",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "Where is LoRA typically applied in Transformer models?",
      choices: [
        "Only to the attention blocks",
        "Only to the embedding layer",
        "Only to the output layer",
        "To every bias in the model",
      ],
      answer: 0,
      explanationVi: "Thường chỉ áp vào khối attention cho đơn giản và tiết kiệm; có thể thử thêm lớp khác.",
      evidence: "LoRA is typically only applied to the attention blocks in Transformer models",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "According to Ashkboos et al., what is the main challenge when fine-tuning foundation models on financial data?",
      choices: [
        "Improving task performance without degrading generalization",
        "Finding enough GPUs to train a model of eight billion parameters",
        "Collecting reasoning traces from a much larger teacher model",
        "Translating financial filings into several other languages",
      ],
      answer: 0,
      explanationVi: "Thách thức: tăng hiệu năng nhiệm vụ mà không làm mất năng lực tổng quát.",
      evidence: "In this setting, the main challenge is to improve task performance without degrading the generalization capabilities of the model.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Response-only LoRA leaves the model's general capabilities near those of the frozen model.",
      answer: "true",
      explanationVi: "Tăng hiệu năng trong lĩnh vực mà năng lực chung gần như không đổi.",
      evidence: "Response-only LoRA improves in-domain performance and leaves general capabilities near those of the frozen model.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain why QLoRA makes it possible to fine-tune a very large model on one GPU.",
      answer:
        "QLoRA stores the frozen base model in 4-bit precision, which cuts the memory for its weights by about four times compared with 16-bit. Only the small LoRA adapters are trained, so there are very few gradients and optimizer states to keep in memory.",
      explanationVi: "Đủ hai ý: lượng tử hoá 4-bit giảm bộ nhớ trọng số; chỉ huấn luyện adapter nhỏ.",
      evidence: "But since PEFT methods only add extra trainable parameters, this allows you to train a quantized model with a PEFT adapter on top!",
    },
  ],
  glossary: [
    {
      id: "lora",
      term: "LoRA",
      pos: "noun",
      definitionEn: "Low-Rank Adaptation: fine-tuning by learning a small low-rank update to frozen weights.",
      meaningVi: "LoRA (thích nghi hạng thấp)",
      exampleSentence:
        "LoRA (Low-Rank Adaptation) is a parameter-efficient fine-tuning technique for large language models and other deep neural networks.",
      kind: "technical",
    },
    {
      id: "parameter-efficient",
      term: "parameter-efficient",
      pos: "adjective",
      definitionEn: "Training only a small fraction of a model's parameters.",
      meaningVi: "hiệu quả về tham số",
      exampleSentence:
        "LoRA (Low-Rank Adaptation) is a parameter-efficient fine-tuning technique for large language models and other deep neural networks.",
      kind: "technical",
    },
    {
      id: "low-rank",
      term: "low-rank",
      pos: "adjective",
      definitionEn: "Describing a matrix that can be written as the product of two thin matrices.",
      meaningVi: "hạng thấp",
      exampleSentence: "Low-Rank Adaptation (LoRA) is a PEFT method that decomposes a large matrix into two smaller low-rank matrices.",
      kind: "technical",
    },
    {
      id: "update-matrices",
      term: "update matrices",
      pos: "noun",
      definitionEn: "The two small matrices B and A whose product forms the LoRA weight update.",
      meaningVi: "ma trận cập nhật",
      exampleSentence: "LoRA represents the weight updates ΔW with two smaller matrices (called update matrices) through low-rank decomposition.",
      kind: "technical",
    },
    {
      id: "rank",
      term: "rank",
      pos: "noun",
      definitionEn: "Here, the inner dimension r of the LoRA matrices.",
      meaningVi: "hạng (r)",
      exampleSentence: "The size of the low-rank update matrices is determined by the rank or r.",
      kind: "technical",
    },
    {
      id: "trainable-parameters",
      term: "trainable parameters",
      pos: "noun",
      definitionEn: "The parameters that receive gradient updates during training.",
      meaningVi: "tham số được huấn luyện",
      exampleSentence: "LoRA makes finetuning more efficient by drastically reducing the number of trainable parameters.",
      kind: "technical",
    },
    {
      id: "quantization",
      term: "quantization",
      pos: "noun",
      definitionEn: "Storing numbers with fewer bits, e.g. 4-bit instead of 16-bit.",
      meaningVi: "lượng tử hoá",
      exampleSentence:
        "Quantization represents data with fewer bits, making it a useful technique for reducing memory-usage and accelerating inference especially when it comes to large language models (LLMs).",
      kind: "technical",
    },
    {
      id: "merge",
      term: "merge",
      pos: "verb",
      definitionEn: "To combine two sets of weights into one.",
      meaningVi: "gộp",
      exampleSentence: "You could also merge the adapter weights with the base model to eliminate inference latency.",
      kind: "general",
    },
    {
      id: "ablation",
      term: "ablation",
      pos: "noun",
      definitionEn: "An experiment that removes or changes one component to measure its effect.",
      meaningVi: "thí nghiệm loại bỏ thành phần (ablation)",
      exampleSentence: "In this paper, we present an extensive set of ablations for fine-tuning Qwen3-8B with low-rank adaptation (LoRA).",
      kind: "academic",
    },
    {
      id: "calibration",
      term: "calibration",
      pos: "noun",
      definitionEn: "How well a model's predicted probabilities match how often it is actually right.",
      meaningVi: "độ hiệu chuẩn (xác suất khớp thực tế)",
      exampleSentence: "The in-domain change is largest for calibration and argmax accuracy.",
      kind: "technical",
    },
  ],
};
