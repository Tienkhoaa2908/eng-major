import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";
const HF = {
  url: "https://huggingface.co/docs/transformers/tasks/prompting",
  title: "Prompt engineering — Hugging Face Transformers documentation",
  author: "The Hugging Face team",
  license: "Apache-2.0",
};

export const lesson29: Lesson = {
  id: "prompting-in-context-learning",
  number: 29,
  moduleId: "m5",
  title: { en: "Prompting and in-context learning", vi: "Prompting và in-context learning" },
  readingSkill: "Chỉ dẫn, mệnh lệnh",
  objectivesVi: [
    "Viết prompt có cấu trúc: vai trò, nhiệm vụ, định dạng đầu ra, ví dụ, dữ liệu đầu vào được tách rõ.",
    "Phân biệt zero-shot, few-shot, chain-of-thought; biết khi nào nên fine-tune thay vì prompt.",
    "Tính chi phí token của few-shot và xác suất đúng khi bỏ phiếu đa số (self-consistency).",
    "Đọc văn bản hướng dẫn dạng mệnh lệnh: phân biệt việc bắt buộc, khuyến nghị và cảnh báo.",
  ],
  prerequisites: ["pretraining-bert-gpt", "llm-scaling-laws"],
  readingSkillDetail: {
    explanationVi: `Tài liệu hướng dẫn (best practices) viết bằng **câu mệnh lệnh**. Mức độ "bắt buộc" khác nhau tuỳ từ dùng.

| Dạng | Mức độ | Ví dụ rút gọn |
|---|---|---|
| **V nguyên mẫu đầu câu** | lời khuyên trực tiếp | **Start** with a short and simple prompt |
| **Always / Never + V** | gần như bắt buộc | **Always consult** the model's documentation |
| **Avoid + N/V-ing** | điều cần tránh | **Avoid** ambiguous descriptions |
| **X should + V** | nên | Instructions **should focus on** "what to do" |
| **Try + V-ing / to V** | gợi ý thử nghiệm | **Try** experimenting with different numbers of examples |
| **ensure that …** | điều kiện cần kiểm tra | **ensure that** you have a large enough dataset |

Mẹo: chuyển mỗi câu mệnh lệnh thành một dòng checklist. Câu hỏi IELTS kiểu "The writer recommends …" thường nằm ở câu bắt đầu bằng động từ nguyên mẫu.`,
    examples: [
      "Start with a short and simple prompt, and iterate on it to get better results.",
      "Be specific and descriptive about the task and the desired output, including for example, its format, length, style, and language.",
      "Instructions should focus on \"what to do\" rather than \"what not to do\".",
      "Always consult a specific instruction-tuned model's documentation to learn more about the format of their chat template so that you can structure your few-shot prompts accordingly.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what is \"few-shot prompting\"?",
      choices: [
        "Including a few examples of inputs and outputs in the prompt",
        "Training the model again on a few new labelled examples",
        "Asking the model the same question a few separate times",
        "Limiting the model's answer to only a few short words",
      ],
      answer: 0,
      explanationVi: "Few-shot = đưa vài ví dụ mẫu ngay trong prompt; mô hình không được cập nhật trọng số (khác B — fine-tuning).",
      evidence: "Few-shot prompting improves accuracy and performance by including specific examples of what a model should generate given an input.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: a malicious prompt can be used to attack a system built on a language model.",
      answer: "true",
      explanationVi: "Prompt injection — tấn công bằng prompt độc hại.",
      evidence: "Prompt injection is a type of cybersecurity attack that targets machine learning models through malicious prompts.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Prompt engineering",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Prompt_engineering",
        title: "Prompt engineering — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1384874081; lược đoạn 3 (về chức danh prompt engineer).",
      },
      text: `Prompt engineering is the process of structuring natural language inputs (known as prompts) to produce specified outputs from a generative AI model. Context engineering is the related area of software engineering that focuses on the management of non-prompt and prompt contexts supplied to the GenAI model, such as system instructions, metadata, API tools and tokens.

It can also be defined as the practice of designing and refining input instructions given to a generative AI model to produce more accurate, relevant, or useful outputs. Effective prompt engineering involves understanding how a model interprets language, and may include techniques such as few-shot prompting, chain-of-thought prompting, and role assignment.

Common prompting techniques include multi-shot, chain-of-thought, and tree-of-thought prompting, as well as assigning roles to the model. Automated prompt generation methods, such as retrieval-augmented generation (RAG), provide for greater accuracy and a wider scope of functions for prompt engineers. Prompt injection is a type of cybersecurity attack that targets machine learning models through malicious prompts.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "What does context engineering focus on?",
          choices: [
            "Managing the prompt and non-prompt contexts given to the model",
            "Writing the training data used to pre-train the model",
            "Attacking language models through malicious prompts",
            "Assigning a fixed role to the model in every task",
          ],
          answer: 0,
          explanationVi: "Context engineering quản lý toàn bộ ngữ cảnh: chỉ dẫn hệ thống, metadata, công cụ, token.",
          evidence:
            "Context engineering is the related area of software engineering that focuses on the management of non-prompt and prompt contexts supplied to the GenAI model, such as system instructions, metadata, API tools and tokens.",
        },
      ],
    },
    {
      id: "r2",
      title: "Prompting best practices",
      level: "B2",
      source: {
        ...HF,
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích docs/source/en/tasks/prompting.md trong repo huggingface/transformers (Apache-2.0): đoạn mở đầu và danh sách Best practices (bỏ khung WARNING và liên kết); bỏ khối code.",
      },
      text: `Prompt engineering or prompting, uses natural language to improve large language model (LLM) performance on a variety of tasks. A prompt can steer the model towards generating a desired output. In many cases, you don't even need a fine-tuned model for a task. You just need a good prompt.

1. Try to pick the latest models for the best performance. Keep in mind that LLMs can come in two variants, base and instruction-tuned (or chat). Base models are excellent at completing text given an initial prompt, but they're not as good at following instructions. Instruction-tuned models are specifically trained versions of the base models on instructional or conversational data. This makes instruction-tuned models a better fit for prompting.
2. Start with a short and simple prompt, and iterate on it to get better results.
3. Put instructions at the beginning or end of a prompt. For longer prompts, models may apply optimizations to prevent attention from scaling quadratically, which places more emphasis at the beginning and end of a prompt.
4. Clearly separate instructions from the text of interest.
5. Be specific and descriptive about the task and the desired output, including for example, its format, length, style, and language. Avoid ambiguous descriptions and instructions.
6. Instructions should focus on "what to do" rather than "what not to do".
7. Lead the model to generate the correct output by writing the first word or even the first sentence.
8. Try other techniques like few-shot and chain-of-thought to improve results.
9. Test your prompts with different models to assess their robustness.
10. Version and track your prompt performance.`,
      guided: [
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "Why should instructions go at the beginning or end of a long prompt?",
          choices: [
            "Models may place more emphasis on the beginning and end",
            "Models can only read the first and last sentences",
            "Instructions in the middle are removed by the tokenizer",
            "Attention always scales quadratically in the middle",
          ],
          answer: 0,
          explanationVi: "Tối ưu hoá attention cho prompt dài có thể làm mô hình chú ý nhiều hơn vào đầu và cuối.",
          evidence: "For longer prompts, models may apply optimizations to prevent attention from scaling quadratically, which places more emphasis at the beginning and end of a prompt.",
        },
      ],
    },
    {
      id: "r3",
      title: "Few-shot, chain-of-thought, or fine-tuning?",
      level: "C1",
      source: {
        ...HF,
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích docs/source/en/tasks/prompting.md (Apache-2.0): các mục Few-shot prompting (câu 1–3, đoạn \"downside\", câu \"Always consult\"), Chain-of-thought (câu đầu và đoạn \"downside\") và Fine-tuning; bỏ liên kết, ví dụ code, câu dẫn tới ví dụ và ký hiệu markdown.",
      },
      text: `Crafting a good prompt alone, also known as zero-shot prompting, may not be enough to get the results you want. You may need to try a few prompting techniques to get the best performance.

Few-shot prompting improves accuracy and performance by including specific examples of what a model should generate given an input. The explicit examples give the model a better understanding of the task and the output format you're looking for. Try experimenting with different numbers of examples (2, 4, 8, etc.) to see how it affects performance.

The downside of few-shot prompting is that you need to create lengthier prompts which increases computation and latency. There is also a limit to prompt lengths. Finally, a model can learn unintended patterns from your examples, and it may not work well on complex reasoning tasks.

Always consult a specific instruction-tuned model's documentation to learn more about the format of their chat template so that you can structure your few-shot prompts accordingly.

Chain-of-thought (CoT) is effective at generating more coherent and well-reasoned outputs by providing a series of prompts that help a model "think" more thoroughly about a topic. Like few-shot prompting, the downside of CoT is that it requires more effort to design a series of prompts that help the model reason through a complex task and prompt length increases latency.

Here are some examples scenarios where a fine-tuned model makes sense.
Your domain is extremely different from what a LLM was pretrained on, and extensive prompting didn't produce the results you want.
Your model needs to work well in a low-resource language.
Your model needs to be trained on sensitive data that have strict regulatory requirements.
You're using a small model due to cost, privacy, infrastructure, or other constraints.
In all of these scenarios, ensure that you have a large enough domain-specific dataset to train your model with, have enough time and resources, and the cost of fine-tuning is worth it. Otherwise, you may be better off trying to optimize your prompt.`,
      guided: [
        {
          id: "g3",
          type: "true-false-not-given",
          prompt: "A model can learn unintended patterns from the examples in a few-shot prompt.",
          answer: "true",
          explanationVi: "Ví dụ lệch (toàn tin tích cực, hay cùng độ dài…) có thể khiến mô hình học sai mẫu.",
          evidence: "Finally, a model can learn unintended patterns from your examples, and it may not work well on complex reasoning tasks.",
        },
      ],
    },
    {
      id: "r4",
      title: "Program of thoughts for financial reasoning (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2510.13157",
        title: "Program of Thoughts for Financial Reasoning: Leveraging Dynamic In-Context Examples and Generative Retrieval — arXiv:2510.13157",
        author: "Subhendu Khatuya, Shashwat Naidu, Pawan Goyal, Niloy Ganguly",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn bộ abstract.",
      },
      text: `Despite continuous advancements in the capabilities of large language models (LLMs), numerical reasoning remains a challenging area. Techniques like chain-of-thought prompting, tree-of-thought prompting, and program-of-thought prompting guide LLMs through intermediate reasoning steps. Although in-context learning with few-shot prompting has improved performance, LLMs still lag behind state-of-the-art models on financial numerical reasoning datasets such as FinQA and ConvFinQA. In this work, we introduce FINDER, a novel two-step framework, to enhance LLMs' capabilities in financial numerical reasoning. The first step utilizes a generative retriever to extract relevant facts from unstructured data, including both text and tables. This is followed by context-aware Program of Thought prompting with dynamic selection of in-context examples. Our model FINDER achieves a new state-of-the-art performance on both the FinQA and ConvFinQA datasets, surpassing previous benchmarks with execution accuracy improvements of 5.98% and 4.05%, respectively.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What does the first step of FINDER do?",
          choices: [
            "Extracts relevant facts from text and tables with a generative retriever",
            "Selects in-context examples dynamically for Program of Thought prompting",
            "Fine-tunes the language model on the FinQA and ConvFinQA datasets",
            "Writes a chain of thought for each question before retrieving facts",
          ],
          answer: 0,
          explanationVi: "Bước 1: truy xuất dữ kiện; bước 2 (B) mới là prompting với ví dụ chọn động.",
          evidence: "The first step utilizes a generative retriever to extract relevant facts from unstructured data, including both text and tables.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## In-context learning

LLM "học" nhiệm vụ từ **ngữ cảnh** trong prompt — chỉ dẫn và ví dụ — mà **không cập nhật trọng số**. Đây là khác biệt lớn với fine-tuning (bài 30).

| Kỹ thuật | Nội dung prompt | Khi dùng |
|---|---|---|
| Zero-shot | chỉ dẫn, không ví dụ | nhiệm vụ quen thuộc |
| Few-shot | chỉ dẫn + 2–8 ví dụ | cần định dạng/tiêu chí riêng |
| Chain-of-thought | yêu cầu nêu bước suy luận | bài toán nhiều bước, có số |
| Program-of-thought | yêu cầu viết code để tính | phép tính tài chính (FINDER) |

## Khung prompt cho chấm cảm xúc tin tài chính

\`\`\`text
[Vai trò]  Bạn là chuyên viên phân tích cổ phiếu Việt Nam.
[Nhiệm vụ] Phân loại tác động của bản tin tới giá cổ phiếu được nhắc tên trong phiên kế tiếp.
[Định dạng] Trả về JSON: {"ticker": ..., "label": "positive|negative|neutral", "reason": "<=20 từ"}
[Ví dụ]   Tin: "VCB báo lãi quý tăng 25%." -> {"ticker":"VCB","label":"positive","reason":"lợi nhuận tăng mạnh"}
[Đầu vào] <<<
{bản tin}
>>>
\`\`\`

Đúng các điểm của tài liệu Hugging Face: chỉ dẫn ở đầu, **tách rõ** dữ liệu bằng dấu phân cách, mô tả cụ thể định dạng, nói "làm gì" thay vì "đừng làm gì".

## Ví dụ có lời giải 1: chi phí few-shot

Mỗi ví dụ ~60 token; 8-shot thêm $8 \\times 60 = 480$ token. Mỗi ngày chấm 10 000 bản tin, mỗi bản ~200 token: tổng $10\\,000 \\times (480 + 200) = 6.8$ triệu token đầu vào/ngày. Với giá minh hoạ 0.5 USD/triệu token: ~3.4 USD/ngày — và 70% trong đó là phần ví dụ lặp lại. Cân nhắc: ít ví dụ hơn, hoặc fine-tune một mô hình nhỏ.

## Ví dụ có lời giải 2: bỏ phiếu đa số (self-consistency)

Hỏi 5 lần (nhiệt độ > 0), mỗi lần đúng với xác suất 0.7, giả sử độc lập. Đa số đúng khi ít nhất 3/5 lần đúng:

$$P = \\binom{5}{3}0.7^3 0.3^2 + \\binom{5}{4}0.7^4 0.3 + 0.7^5 = 0.309 + 0.360 + 0.168 \\approx 0.837$$

Từ 70% lên ~84% — đổi thêm tính toán lúc suy luận lấy độ chính xác (bài 28). Thực tế các lần trả lời không độc lập nên mức tăng nhỏ hơn.

\`\`\`python
from math import comb
p = 0.7
print(sum(comb(5, k) * p**k * (1 - p)**(5 - k) for k in range(3, 6)))   # 0.83692
\`\`\`

## Cảnh báo

- **Prompt injection**: văn bản đầu vào (tin tức, trang web) có thể chứa câu lệnh độc hại — luôn coi dữ liệu là dữ liệu, không phải chỉ dẫn.
- LLM **yếu về tính toán số** (bài 24): để mô hình viết code rồi chạy code (program-of-thought), đừng tin con số nó tự nhẩm.

## Liên hệ dự án VN30F

Bắt đầu bằng zero-shot + định dạng JSON chặt; đo accuracy trên 200 tin đã gán nhãn tay; thêm few-shot nếu cần; theo dõi phiên bản prompt như theo dõi phiên bản mô hình.`,
    en: `## In-context learning

An LLM "learns" a task from the **context** in the prompt — instructions and examples — **without updating its weights**. This is the key difference from fine-tuning (lesson 30).

| Technique | Prompt content | When to use |
|---|---|---|
| Zero-shot | instructions, no examples | familiar tasks |
| Few-shot | instructions + 2–8 examples | special formats or criteria |
| Chain-of-thought | ask for the reasoning steps | multi-step, numerical problems |
| Program-of-thought | ask for code that computes the answer | financial calculations (FINDER) |

## A prompt template for scoring financial news

\`\`\`text
[Role]    You are an equity analyst covering Vietnamese stocks.
[Task]    Classify the impact of the news on the named stock in the next session.
[Format]  Return JSON: {"ticker": ..., "label": "positive|negative|neutral", "reason": "<=20 words"}
[Example] News: "VCB reports quarterly profit up 25%." -> {"ticker":"VCB","label":"positive","reason":"strong profit growth"}
[Input]   <<<
{article}
>>>
\`\`\`

This follows the Hugging Face advice: instructions first, the data **clearly separated** by delimiters, a specific output format, and "what to do" rather than "what not to do".

## Worked example 1: the cost of few-shot

Each example is ~60 tokens; 8-shot adds $8 \\times 60 = 480$ tokens. Scoring 10,000 articles a day, ~200 tokens each: $10{,}000 \\times (480 + 200) = 6.8$ million input tokens per day. At an illustrative price of 0.5 USD per million tokens: ~3.4 USD/day — and 70% of it is the repeated examples. Consider fewer examples, or fine-tuning a small model.

## Worked example 2: majority voting (self-consistency)

Ask 5 times (temperature > 0); each answer is right with probability 0.7, assumed independent. The majority is right when at least 3 of 5 are right:

$$P = \\binom{5}{3}0.7^3 0.3^2 + \\binom{5}{4}0.7^4 0.3 + 0.7^5 = 0.309 + 0.360 + 0.168 \\approx 0.837$$

From 70% to ~84% — trading inference compute for accuracy (lesson 28). In practice the answers are not independent, so the gain is smaller.

\`\`\`python
from math import comb
p = 0.7
print(sum(comb(5, k) * p**k * (1 - p)**(5 - k) for k in range(3, 6)))   # 0.83692
\`\`\`

## Warnings

- **Prompt injection**: input text (news, web pages) may contain malicious instructions — always treat data as data, not as instructions.
- LLMs are **weak at arithmetic** (lesson 24): have the model write code and run it (program-of-thought); do not trust numbers it computes in its head.

## Link to the VN30F project

Start with zero-shot plus a strict JSON format; measure accuracy on 200 hand-labelled articles; add few-shot examples if needed; version your prompts the way you version models.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Why are instruction-tuned models a better fit for prompting than base models?",
      choices: [
        "They were trained further on instructional or conversational data",
        "They were trained on more text than the original base models",
        "They complete text much better given an initial prompt",
        "They are always smaller and cheaper to run than base models",
      ],
      answer: 0,
      explanationVi: "Mô hình instruction-tuned được huấn luyện thêm trên dữ liệu hội thoại/chỉ dẫn. C là thế mạnh của mô hình base.",
      evidence: "Instruction-tuned models are specifically trained versions of the base models on instructional or conversational data.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "The Hugging Face guide recommends telling the model mainly what not to do.",
      answer: "false",
      explanationVi: "Ngược lại: tập trung vào \"làm gì\".",
      evidence: "Instructions should focus on \"what to do\" rather than \"what not to do\".",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Crafting a good prompt alone, without examples, is also known as ____-shot prompting.",
      answer: "zero",
      explanationVi: "Zero-shot = không có ví dụ.",
      evidence: "Crafting a good prompt alone, also known as zero-shot prompting, may not be enough to get the results you want.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each technique with its description.",
      pairs: [
        { term: "few-shot prompting", definition: "includes examples of the desired output in the prompt" },
        { term: "chain-of-thought", definition: "leads the model through intermediate reasoning steps" },
        { term: "fine-tuning", definition: "trains the model further on a domain-specific dataset" },
      ],
      explanationVi: "Hai cách đầu không đổi trọng số; fine-tuning thì có.",
      evidence: "Few-shot prompting improves accuracy and performance by including specific examples of what a model should generate given an input.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "Which scenario does the guide list as a reason to fine-tune rather than prompt?",
      choices: [
        "The model must work well in a low-resource language",
        "The task needs a short and simple prompt to begin with",
        "The prompt has instructions at its beginning and end",
        "The output format must be described in great detail",
      ],
      answer: 0,
      explanationVi: "Ngôn ngữ ít tài nguyên là một trong bốn kịch bản nên fine-tune. B, C, D là lời khuyên khi viết prompt.",
      evidence: "Your model needs to work well in a low-resource language.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "According to Khatuya et al., where do LLMs still lag behind state-of-the-art models?",
      choices: [
        "On financial numerical reasoning datasets such as FinQA",
        "On sentiment classification of financial news headlines",
        "On extracting named entities from company filings",
        "On translating earnings reports into other languages",
      ],
      answer: 0,
      explanationVi: "Suy luận số trong tài chính vẫn là điểm yếu dù đã dùng few-shot.",
      evidence: "LLMs still lag behind state-of-the-art models on financial numerical reasoning datasets such as FinQA and ConvFinQA",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Retrieval-augmented generation is described as an automated prompt generation method.",
      answer: "true",
      explanationVi: "RAG tự động đưa tài liệu liên quan vào prompt (bài 33).",
      evidence: "Automated prompt generation methods, such as retrieval-augmented generation (RAG), provide for greater accuracy and a wider scope of functions for prompt engineers.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, give two downsides of few-shot prompting.",
      answer:
        "Few-shot prompts are longer, so they increase computation, latency and cost, and they are limited by the maximum prompt length. The model may also copy unintended patterns from the examples and still fail on complex reasoning.",
      explanationVi: "Đủ hai trong các ý: dài → chậm/đắt, giới hạn độ dài, học mẫu ngoài ý muốn, yếu suy luận phức tạp.",
      evidence: "The downside of few-shot prompting is that you need to create lengthier prompts which increases computation and latency.",
    },
  ],
  glossary: [
    {
      id: "prompt",
      term: "prompt",
      pos: "noun",
      definitionEn: "The text input given to a language model to steer its output.",
      meaningVi: "câu lệnh / đầu vào cho mô hình (prompt)",
      exampleSentence: "A prompt can steer the model towards generating a desired output.",
      kind: "technical",
    },
    {
      id: "prompt-engineering",
      term: "prompt engineering",
      pos: "noun",
      definitionEn: "Designing and refining prompts to get better outputs from a generative model.",
      meaningVi: "kỹ thuật viết prompt",
      exampleSentence:
        "Prompt engineering is the process of structuring natural language inputs (known as prompts) to produce specified outputs from a generative AI model.",
      kind: "technical",
    },
    {
      id: "zero-shot",
      term: "zero-shot",
      pos: "adjective",
      definitionEn: "Done without any examples of the task in the prompt.",
      meaningVi: "không có ví dụ mẫu",
      exampleSentence: "Crafting a good prompt alone, also known as zero-shot prompting, may not be enough to get the results you want.",
      kind: "technical",
    },
    {
      id: "few-shot-prompting",
      term: "few-shot prompting",
      pos: "noun",
      definitionEn: "Including a few worked examples in the prompt.",
      meaningVi: "prompt kèm vài ví dụ",
      exampleSentence: "Few-shot prompting improves accuracy and performance by including specific examples of what a model should generate given an input.",
      kind: "technical",
    },
    {
      id: "chain-of-thought",
      term: "chain-of-thought",
      pos: "noun",
      definitionEn: "Prompting a model to write out intermediate reasoning steps.",
      meaningVi: "chuỗi suy luận từng bước",
      exampleSentence:
        "Chain-of-thought (CoT) is effective at generating more coherent and well-reasoned outputs by providing a series of prompts that help a model \"think\" more thoroughly about a topic.",
      kind: "technical",
    },
    {
      id: "instruction-tuned",
      term: "instruction-tuned",
      pos: "adjective",
      definitionEn: "Further trained on instructions and conversations so it follows requests.",
      meaningVi: "đã huấn luyện theo chỉ dẫn",
      exampleSentence: "This makes instruction-tuned models a better fit for prompting.",
      kind: "technical",
    },
    {
      id: "latency",
      term: "latency",
      pos: "noun",
      definitionEn: "The delay before a response arrives.",
      meaningVi: "độ trễ",
      exampleSentence: "The downside of few-shot prompting is that you need to create lengthier prompts which increases computation and latency.",
      kind: "technical",
    },
    {
      id: "prompt-injection",
      term: "prompt injection",
      pos: "noun",
      definitionEn: "An attack that hides malicious instructions in text given to a model.",
      meaningVi: "tấn công chèn lệnh vào prompt",
      exampleSentence: "Prompt injection is a type of cybersecurity attack that targets machine learning models through malicious prompts.",
      kind: "technical",
    },
    {
      id: "ambiguous",
      term: "ambiguous",
      pos: "adjective",
      definitionEn: "Open to more than one interpretation.",
      meaningVi: "mơ hồ, đa nghĩa",
      exampleSentence: "Avoid ambiguous descriptions and instructions.",
      kind: "general",
    },
    {
      id: "in-context-example",
      term: "in-context example",
      pos: "noun",
      definitionEn: "A demonstration placed in the prompt to show the model how to do a task.",
      meaningVi: "ví dụ trong ngữ cảnh",
      exampleSentence: "This is followed by context-aware Program of Thought prompting with dynamic selection of in-context examples.",
      kind: "technical",
    },
  ],
};
