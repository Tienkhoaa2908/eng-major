import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";
const D2L_AUTHORS = "Aston Zhang, Zachary C. Lipton, Mu Li, Alexander J. Smola";

export const lesson27: Lesson = {
  id: "pretraining-bert-gpt",
  number: 27,
  moduleId: "m5",
  title: { en: "Self-supervised pretraining: BERT and GPT", vi: "Pretraining tự giám sát: BERT và GPT" },
  readingSkill: "So sánh – đối lập",
  objectivesVi: [
    "So sánh BERT (encoder, hai chiều, masked language modeling) với GPT (decoder, trái sang phải, dự đoán token kế tiếp).",
    "Giải thích vì sao biểu diễn theo ngữ cảnh xử lý được từ đa nghĩa tốt hơn word2vec.",
    "Tính số token bị che trong masked language modeling và perplexity từ cross-entropy.",
    "Đọc phần so sánh nhiều mô hình trong một abstract tài chính và rút ra kết luận có số liệu.",
  ],
  prerequisites: ["attention-transformer", "word-embeddings", "tokenization"],
  readingSkillDetail: {
    explanationVi: `Bài này luyện **so sánh ba bên** (ELMo – GPT – BERT; OPT – BERT – từ điển) — kiểu đoạn văn "lịch sử phát triển" rất phổ biến trong NLP.

| Cấu trúc | Ví dụ rút gọn | Ghi chú |
|---|---|---|
| **In sharp contrast to A that …, B …** | In sharp contrast to ELMo that freezes parameters, GPT fine-tunes all … | đối lập mạnh, có kèm đặc điểm của A |
| **A …; while B …** | ELMo encodes context bidirectionally …; while GPT … left-to-right | hai vế song song, mỗi vế có "but" bên trong |
| **The former …, while the latter …** | The former … words, while the latter … text pairs | *former* = cái nhắc trước, *latter* = cái nhắc sau |
| **In contrast, X demonstrates considerably lower …** | In contrast, the dictionary model … only 50.1% | so sánh có số liệu |
| **slightly ahead of A (x%) and B (y%)** | 74.4%, slightly ahead of BERT (72.5%) | mức độ chênh lệch: slightly / considerably |

Mẹo: chú ý **trạng từ mức độ** (*slightly, considerably, sharply*) — chúng cho biết chênh lệch có đáng kể không, và đề IELTS hay đặt bẫy ở đây.`,
    examples: [
      "In sharp contrast to ELMo that freezes parameters of the pretrained model, GPT fine-tunes all the parameters in the pretrained Transformer decoder during supervised learning of the downstream task.",
      "ELMo encodes context bidirectionally but uses task-specific architectures (however, it is practically non-trivial to craft a specific architecture for every natural language processing task); while GPT is task-agnostic but encodes context left-to-right.",
      "The former is able to encode bidirectional context for representing words, while the latter explicitly models the logical relationship between text pairs.",
      "In contrast, the Loughran-McDonald dictionary model demonstrates considerably lower effectiveness with only 50.1% accuracy.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: how does BERT learn from text without human labels?",
      choices: [
        "It predicts words that have been hidden in the text",
        "It predicts the sentiment that a human assigned",
        "It translates each sentence into another language",
        "It copies the next sentence from a labelled dataset",
      ],
      answer: 0,
      explanationVi: "BERT học bằng cách đoán token bị che (masked token prediction) — nhãn lấy từ chính văn bản.",
      evidence: "BERT is trained by masked token prediction and next sentence prediction.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: GPT reads a sentence in both directions at once.",
      answer: "false",
      explanationVi: "GPT tự hồi quy, chỉ nhìn từ trái sang phải.",
      evidence: "However, due to the autoregressive nature of language models, GPT only looks forward (left-to-right).",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "BERT (language model)",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/BERT_(language_model)",
        title: "BERT (language model) — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1388591619; viết BERTBASE, BERTLARGE, BERTTINY như bản văn bản thuần của API.",
      },
      text: `Bidirectional encoder representations from transformers (BERT) is a language model introduced in October 2018 by researchers at Google. It learns to represent text as a sequence of vectors using self-supervised learning. It uses the encoder-only transformer architecture. BERT dramatically improved the state of the art for large language models. As of 2026, BERT is a common methodological component in natural language processing (NLP) research.

BERT is trained by masked token prediction and next sentence prediction. With this training, BERT learns contextual, latent representations of tokens in their context, similar to ELMo and GPT-2. It found applications for many natural language processing tasks, such as coreference resolution and polysemy resolution. It improved on ELMo and spawned the study of "BERTology", which attempts to interpret what is learned by BERT.

BERT was originally implemented in the English language at two model sizes, BERTBASE (110 million parameters) and BERTLARGE (340 million parameters). Both were trained on the Toronto BookCorpus (800M words) and English Wikipedia (2,500M words). The weights were released on GitHub. On March 11, 2020, 24 smaller models were released, the smallest being BERTTINY with just 4 million parameters.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "How many parameters does BERTLARGE have?",
          choices: ["340 million", "110 million", "4 million", "2,500 million"],
          answer: 0,
          explanationVi: "BASE 110 triệu, LARGE 340 triệu, TINY 4 triệu; 2 500 triệu là số từ của Wikipedia.",
          evidence: "BERT was originally implemented in the English language at two model sizes, BERTBASE (110 million parameters) and BERTLARGE (340 million parameters).",
        },
      ],
    },
    {
      id: "r2",
      title: "Generative pre-trained transformer",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Generative_pre-trained_transformer",
        title: "Generative pre-trained transformer — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1384658183.",
      },
      text: `A generative pre-trained transformer (GPT) is a type of large language model (LLM) that is widely used in generative artificial intelligence chatbots. GPTs are based on the transformer, a deep learning architecture. They are pre-trained on large datasets of unlabeled content, and are able to generate novel content.

OpenAI was the first to apply generative pre-training to the transformer architecture, introducing the GPT-1 model in 2018. The chatbot ChatGPT, released in late 2022 (using GPT-3.5), was followed by many competitor chatbots using their own generative pre-trained transformers to generate text, such as Gemini, DeepSeek and Claude.

GPTs are primarily used to generate text, but can be trained to generate other kinds of data. Multimodal GPTs can process or generate multiple types of data, such as text, images and audio. To improve performance on complex tasks, reasoning GPTs allocate more computation time analyzing the problem before generating an output.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "Reasoning GPTs spend more computation time on a problem before they answer.",
          answer: "true",
          explanationVi: "Mô hình suy luận dành thêm tính toán trước khi tạo đầu ra (liên hệ test-time compute, bài 28).",
          evidence: "To improve performance on complex tasks, reasoning GPTs allocate more computation time analyzing the problem before generating an output.",
        },
      ],
    },
    {
      id: "r3",
      title: "From ELMo and GPT to BERT",
      level: "C1",
      source: {
        url: "https://d2l.ai/chapter_natural-language-processing-pretraining/bert.html",
        title: "Bidirectional Encoder Representations from Transformers (BERT) — Dive into Deep Learning",
        author: D2L_AUTHORS,
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích chapter_natural-language-processing-pretraining/bert.md (CC BY-SA 4.0): đoạn về GPT (bỏ trích dẫn :cite:), đoạn \"bank\" và năm gạch đầu dòng của Summary; bỏ ký hiệu markdown.",
      },
      text: `Although ELMo has significantly improved solutions to a diverse set of natural language processing tasks, each solution still hinges on a task-specific architecture. However, it is practically non-trivial to craft a specific architecture for every natural language processing task. The GPT (Generative Pre-Training) model represents an effort in designing a general task-agnostic model for context-sensitive representations. Built on a Transformer decoder, GPT pretrains a language model that will be used to represent text sequences. When applying GPT to a downstream task, the output of the language model will be fed into an added linear output layer to predict the label of the task. In sharp contrast to ELMo that freezes parameters of the pretrained model, GPT fine-tunes all the parameters in the pretrained Transformer decoder during supervised learning of the downstream task. GPT was evaluated on twelve tasks of natural language inference, question answering, sentence similarity, and classification, and improved the state of the art in nine of them with minimal changes to the model architecture.

However, due to the autoregressive nature of language models, GPT only looks forward (left-to-right). In contexts "i went to the bank to deposit cash" and "i went to the bank to sit down", as "bank" is sensitive to the context to its left, GPT will return the same representation for "bank", though it has different meanings.

Word embedding models such as word2vec and GloVe are context-independent. They assign the same pretrained vector to the same word regardless of the context of the word (if any). It is hard for them to handle well polysemy or complex semantics in natural languages.
For context-sensitive word representations such as ELMo and GPT, representations of words depend on their contexts.
ELMo encodes context bidirectionally but uses task-specific architectures (however, it is practically non-trivial to craft a specific architecture for every natural language processing task); while GPT is task-agnostic but encodes context left-to-right.
BERT combines the best of both worlds: it encodes context bidirectionally and requires minimal architecture changes for a wide range of natural language processing tasks.
Pretraining BERT is composed of two tasks: masked language modeling and next sentence prediction. The former is able to encode bidirectional context for representing words, while the latter explicitly models the logical relationship between text pairs.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "Why does GPT return the same representation for \"bank\" in the two example sentences?",
          choices: [
            "It only sees the context to the left of \"bank\"",
            "It only sees the context to the right of \"bank\"",
            "It assigns one fixed vector to every word",
            "It freezes the parameters of its decoder",
          ],
          answer: 0,
          explanationVi: "Phần bên trái \"i went to the bank\" giống nhau ở hai câu; GPT không nhìn phần bên phải. C là đặc điểm của word2vec; D là của ELMo.",
          evidence: "as \"bank\" is sensitive to the context to its left, GPT will return the same representation for \"bank\", though it has different meanings",
        },
      ],
    },
    {
      id: "r4",
      title: "Sentiment trading with large language models (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2412.19245",
        title: "Sentiment trading with large language models — arXiv:2412.19245",
        author: "Kemal Kirtac, Guido Germano",
        license: "CC0 1.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 1–2 và 4–10 của abstract.",
      },
      text: `We investigate the efficacy of large language models (LLMs) in sentiment analysis of U.S. financial news and their potential in predicting stock market returns. We analyze a dataset comprising 965,375 news articles that span from January 1, 2010, to June 30, 2023; we focus on the performance of various LLMs, including BERT, OPT, FINBERT, and the traditional Loughran-McDonald dictionary model, which has been a dominant methodology in the finance literature.

Specifically, OPT, which is a GPT-3 based LLM, shows the highest accuracy in sentiment prediction with an accuracy of 74.4%, slightly ahead of BERT (72.5%) and FINBERT (72.2%). In contrast, the Loughran-McDonald dictionary model demonstrates considerably lower effectiveness with only 50.1% accuracy. Regression analyses highlight a robust positive impact of OPT model scores on next-day stock returns, with coefficients of 0.274 and 0.254 in different model specifications. BERT and FINBERT also exhibit predictive relevance, though to a lesser extent. Notably, we do not observe a significant relationship between the Loughran-McDonald dictionary model scores and stock returns, challenging the efficacy of this traditional method in the current financial context. In portfolio performance, the long-short OPT strategy excels with a Sharpe ratio of 3.05, compared to 2.11 for BERT and 2.07 for FINBERT long-short strategies. Strategies based on the Loughran-McDonald dictionary yield the lowest Sharpe ratio of 1.23.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "Which model had the highest sentiment accuracy?",
          choices: ["OPT, with 74.4%", "BERT, with 72.5%", "FINBERT, with 72.2%", "The dictionary, with 50.1%"],
          answer: 0,
          explanationVi: "OPT dẫn đầu, nhưng chỉ \"slightly ahead\" so với BERT và FinBERT.",
          evidence: "Specifically, OPT, which is a GPT-3 based LLM, shows the highest accuracy in sentiment prediction with an accuracy of 74.4%, slightly ahead of BERT (72.5%) and FINBERT (72.2%).",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Pretraining tự giám sát

Ý tưởng chung: huấn luyện trên **văn bản không nhãn** khổng lồ bằng một nhiệm vụ mà nhãn lấy từ chính văn bản, rồi **fine-tune** cho bài toán cụ thể với ít dữ liệu có nhãn.

| | **BERT** | **GPT** |
|---|---|---|
| Kiến trúc | encoder-only | decoder-only |
| Ngữ cảnh | hai chiều | trái → phải (tự hồi quy) |
| Nhiệm vụ pretrain | đoán token bị che + câu tiếp theo | đoán token kế tiếp |
| Mạnh ở | hiểu văn bản: phân loại, NER, trích xuất | sinh văn bản, hỏi đáp, làm theo chỉ dẫn |
| Ví dụ | BERT, RoBERTa, FinBERT | GPT, Llama, Claude |

## Masked language modeling (MLM)

Chọn 15% token; trong số đó 80% thay bằng <mask>, 10% thay bằng token ngẫu nhiên, 10% giữ nguyên.

**Ví dụ có lời giải 1.** Chuỗi 512 token: chọn $0.15 \\times 512 \\approx 77$ token → khoảng $61$ thành <mask>, $8$ thành token ngẫu nhiên, $8$ giữ nguyên. Mô hình phải đoán lại cả 77 vị trí.

## Mô hình ngôn ngữ tự hồi quy và perplexity

GPT tối thiểu hoá cross-entropy của token kế tiếp: $L = -\\frac{1}{T}\\sum_t \\log p(x_t \\mid x_{<t})$. **Perplexity** $= e^{L}$ — "số lựa chọn tương đương" mô hình đang phân vân.

**Ví dụ có lời giải 2.** Loss trung bình $2.0$ nat/token → perplexity $= e^{2} \\approx 7.39$: mô hình phân vân như chọn đều giữa ~7 token. Giảm loss xuống $1.5$ → $e^{1.5} \\approx 4.48$.

\`\`\`python
from transformers import AutoTokenizer, AutoModelForSequenceClassification
name = "bert-base-uncased"
tok = AutoTokenizer.from_pretrained(name)
model = AutoModelForSequenceClassification.from_pretrained(name, num_labels=3)  # tích cực / tiêu cực / trung tính
batch = tok(["Profit beat forecasts."], return_tensors="pt")
logits = model(**batch).logits      # fine-tune trên dữ liệu có nhãn trước khi dùng
\`\`\`

## Đọc kết quả của Kirtac & Germano

| Mô hình | Accuracy cảm xúc | Sharpe long-short |
|---|---|---|
| OPT (dựa trên GPT-3) | 74.4% | 3.05 |
| BERT | 72.5% | 2.11 |
| FinBERT | 72.2% | 2.07 |
| Từ điển Loughran–McDonald | 50.1% | 1.23 |

Accuracy 50.1% của từ điển gần mức đoán ngẫu nhiên cho bài toán hai lớp. Chênh lệch accuracy giữa OPT và BERT nhỏ (*slightly*) nhưng chênh Sharpe lớn — độ đo phân loại và lợi nhuận không tỉ lệ thuận. Sharpe 3.05 trước chi phí giao dịch nên được xem với dè dặt (bài 56–57).

## Liên hệ dự án VN30F

Với tin tiếng Việt: dùng một mô hình encoder đa ngôn ngữ hoặc tiếng Việt (ví dụ PhoBERT) fine-tune trên vài nghìn tin đã gán nhãn để chấm cảm xúc; dùng LLM dạng GPT khi cần giải thích hoặc trích xuất có cấu trúc (bài 29, 34).`,
    en: `## Self-supervised pretraining

The shared idea: train on huge amounts of **unlabeled text** with a task whose labels come from the text itself, then **fine-tune** on a specific task with a little labelled data.

| | **BERT** | **GPT** |
|---|---|---|
| Architecture | encoder-only | decoder-only |
| Context | bidirectional | left → right (autoregressive) |
| Pretraining task | predict masked tokens + next sentence | predict the next token |
| Strong at | understanding: classification, NER, extraction | generation, question answering, following instructions |
| Examples | BERT, RoBERTa, FinBERT | GPT, Llama, Claude |

## Masked language modeling (MLM)

Choose 15% of the tokens; of these, 80% become <mask>, 10% a random token, 10% stay unchanged.

**Worked example 1.** A 512-token sequence: choose $0.15 \\times 512 \\approx 77$ tokens → about $61$ become <mask>, $8$ a random token, $8$ unchanged. The model must recover all 77 positions.

## Autoregressive language models and perplexity

GPT minimises the cross-entropy of the next token: $L = -\\frac{1}{T}\\sum_t \\log p(x_t \\mid x_{<t})$. **Perplexity** $= e^{L}$ — the "effective number of choices" the model is torn between.

**Worked example 2.** A mean loss of $2.0$ nats/token → perplexity $= e^{2} \\approx 7.39$: the model is as unsure as a uniform choice among ~7 tokens. Lowering the loss to $1.5$ → $e^{1.5} \\approx 4.48$.

\`\`\`python
from transformers import AutoTokenizer, AutoModelForSequenceClassification
name = "bert-base-uncased"
tok = AutoTokenizer.from_pretrained(name)
model = AutoModelForSequenceClassification.from_pretrained(name, num_labels=3)  # positive / negative / neutral
batch = tok(["Profit beat forecasts."], return_tensors="pt")
logits = model(**batch).logits      # fine-tune on labelled data before use
\`\`\`

## Reading Kirtac & Germano's results

| Model | Sentiment accuracy | Long-short Sharpe |
|---|---|---|
| OPT (GPT-3 based) | 74.4% | 3.05 |
| BERT | 72.5% | 2.11 |
| FinBERT | 72.2% | 2.07 |
| Loughran–McDonald dictionary | 50.1% | 1.23 |

The dictionary's 50.1% accuracy is close to guessing for a two-class problem. The accuracy gap between OPT and BERT is small (*slightly*), but the Sharpe gap is large — classification metrics and profit are not proportional. A Sharpe of 3.05 before trading costs should be treated with caution (lessons 56–57).

## Link to the VN30F project

For Vietnamese news: fine-tune a multilingual or Vietnamese encoder (e.g. PhoBERT) on a few thousand labelled articles to score sentiment; use a GPT-style LLM when you need explanations or structured extraction (lessons 29, 34).`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Which transformer architecture does BERT use?",
      choices: ["Encoder-only", "Decoder-only", "Encoder–decoder", "Recurrent encoder"],
      answer: 0,
      explanationVi: "BERT chỉ dùng encoder; GPT chỉ dùng decoder.",
      evidence: "It uses the encoder-only transformer architecture.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Like ELMo, GPT freezes the parameters of the pretrained model during fine-tuning.",
      answer: "false",
      explanationVi: "Ngược lại hoàn toàn (\"in sharp contrast\"): GPT fine-tune toàn bộ tham số.",
      evidence: "In sharp contrast to ELMo that freezes parameters of the pretrained model, GPT fine-tunes all the parameters",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Word embedding models such as word2vec and GloVe are context-____.",
      answer: "independent",
      explanationVi: "Mỗi từ một véc-tơ cố định, bất kể ngữ cảnh.",
      evidence: "Word embedding models such as word2vec and GloVe are context-independent.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each model with its description.",
      pairs: [
        { term: "ELMo", definition: "bidirectional context but task-specific architectures" },
        { term: "GPT", definition: "task-agnostic but encodes context left-to-right" },
        { term: "BERT", definition: "bidirectional context with minimal architecture changes" },
      ],
      explanationVi: "BERT \"kết hợp ưu điểm của cả hai\".",
      evidence: "BERT combines the best of both worlds: it encodes context bidirectionally and requires minimal architecture changes for a wide range of natural language processing tasks.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "On how many of its twelve evaluation tasks did GPT improve the state of the art?",
      choices: ["Nine", "Twelve", "Six", "Three"],
      answer: 0,
      explanationVi: "9 trên 12 tác vụ.",
      evidence: "GPT was evaluated on twelve tasks of natural language inference, question answering, sentence similarity, and classification, and improved the state of the art in nine of them",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What did Kirtac and Germano find about the Loughran-McDonald dictionary model?",
      choices: [
        "Its scores had no significant relationship with stock returns",
        "Its scores had the strongest relationship with stock returns",
        "Its accuracy was only slightly below that of FINBERT",
        "Its long-short strategy had the highest Sharpe ratio",
      ],
      answer: 0,
      explanationVi: "Không có quan hệ đáng kể; accuracy 50.1% và Sharpe thấp nhất 1.23.",
      evidence: "Notably, we do not observe a significant relationship between the Loughran-McDonald dictionary model scores and stock returns",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Both BERTBASE and BERTLARGE were trained on the Toronto BookCorpus and English Wikipedia.",
      answer: "true",
      explanationVi: "Cả hai cỡ đều huấn luyện trên BookCorpus (800 triệu từ) và Wikipedia tiếng Anh (2 500 triệu từ).",
      evidence: "Both were trained on the Toronto BookCorpus (800M words) and English Wikipedia (2,500M words).",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, contrast how BERT and GPT are pretrained and what each is best at.",
      answer:
        "BERT is an encoder that sees context on both sides and is pretrained by predicting masked tokens, which makes it strong at understanding tasks such as classification and NER. GPT is a decoder that reads left to right and is pretrained to predict the next token, which makes it strong at generating text.",
      explanationVi: "Đủ: kiến trúc, chiều ngữ cảnh, nhiệm vụ pretrain, thế mạnh.",
      evidence: "ELMo encodes context bidirectionally but uses task-specific architectures (however, it is practically non-trivial to craft a specific architecture for every natural language processing task); while GPT is task-agnostic but encodes context left-to-right.",
    },
  ],
  glossary: [
    {
      id: "masked-token-prediction",
      term: "masked token prediction",
      pos: "noun",
      definitionEn: "A pretraining task in which hidden tokens must be predicted from the rest of the text.",
      meaningVi: "dự đoán token bị che",
      exampleSentence: "BERT is trained by masked token prediction and next sentence prediction.",
      kind: "technical",
    },
    {
      id: "next-sentence-prediction",
      term: "next sentence prediction",
      pos: "noun",
      definitionEn: "A pretraining task that decides whether one sentence really follows another.",
      meaningVi: "dự đoán câu tiếp theo",
      exampleSentence: "BERT is trained by masked token prediction and next sentence prediction.",
      kind: "technical",
    },
    {
      id: "encoder-only",
      term: "encoder-only",
      pos: "adjective",
      definitionEn: "Using only the encoder half of a Transformer, with bidirectional attention.",
      meaningVi: "chỉ dùng bộ mã hoá",
      exampleSentence: "It uses the encoder-only transformer architecture.",
      kind: "technical",
    },
    {
      id: "contextual",
      term: "contextual",
      pos: "adjective",
      definitionEn: "Depending on the surrounding words.",
      meaningVi: "theo ngữ cảnh",
      exampleSentence: "With this training, BERT learns contextual, latent representations of tokens in their context, similar to ELMo and GPT-2.",
      kind: "technical",
    },
    {
      id: "polysemy",
      term: "polysemy",
      pos: "noun",
      definitionEn: "One word having several related or unrelated meanings.",
      meaningVi: "hiện tượng đa nghĩa",
      exampleSentence: "It is hard for them to handle well polysemy or complex semantics in natural languages.",
      kind: "academic",
    },
    {
      id: "unlabeled",
      term: "unlabeled",
      pos: "adjective",
      definitionEn: "Without human-assigned target labels.",
      meaningVi: "không có nhãn",
      exampleSentence: "They are pre-trained on large datasets of unlabeled content, and are able to generate novel content.",
      kind: "technical",
    },
    {
      id: "task-agnostic",
      term: "task-agnostic",
      pos: "adjective",
      definitionEn: "Not designed for one specific task; usable for many.",
      meaningVi: "không phụ thuộc tác vụ",
      exampleSentence: "The GPT (Generative Pre-Training) model represents an effort in designing a general task-agnostic model for context-sensitive representations.",
      kind: "technical",
    },
    {
      id: "downstream-task",
      term: "downstream task",
      pos: "noun",
      definitionEn: "The specific task a pretrained model is adapted to, such as sentiment classification.",
      meaningVi: "tác vụ hạ nguồn",
      exampleSentence:
        "When applying GPT to a downstream task, the output of the language model will be fed into an added linear output layer to predict the label of the task.",
      kind: "technical",
    },
    {
      id: "state-of-the-art",
      term: "state of the art",
      pos: "noun",
      definitionEn: "The best performance achieved so far.",
      meaningVi: "trình độ tốt nhất hiện tại",
      exampleSentence: "BERT dramatically improved the state of the art for large language models.",
      kind: "academic",
    },
    {
      id: "efficacy",
      term: "efficacy",
      pos: "noun",
      definitionEn: "The ability to produce the intended result.",
      meaningVi: "hiệu quả (khả năng đạt kết quả)",
      exampleSentence:
        "We investigate the efficacy of large language models (LLMs) in sentiment analysis of U.S. financial news and their potential in predicting stock market returns.",
      kind: "academic",
    },
  ],
};
