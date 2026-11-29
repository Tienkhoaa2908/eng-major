import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";

export const lesson26: Lesson = {
  id: "nlp-tasks",
  number: 26,
  moduleId: "m5",
  title: { en: "NLP tasks: text classification, NER and machine translation", vi: "Các bài toán NLP" },
  readingSkill: "Liệt kê, phân loại",
  objectivesVi: [
    "Phân loại các bài toán NLP theo dạng đầu ra: nhãn cho cả văn bản, nhãn cho từng token, chuỗi sang chuỗi.",
    "Gán nhãn BIO cho thực thể có tên trong một câu tin tài chính và tính precision/recall/F1 mức thực thể.",
    "Tính điểm cảm xúc tổng hợp từ nhiều bản tin trong ngày.",
    "Đọc đoạn liệt kê dài: nhận ra danh sách mở (such as … etc.) và tiêu chí phân loại.",
  ],
  prerequisites: ["classification-metrics", "word-embeddings"],
  readingSkillDetail: {
    explanationVi: `Bài 16 đã luyện phân loại theo tiêu chí. Văn bản NLP còn hay dùng **danh sách mở** và **ghép nhiều kỹ thuật** trong một câu.

| Khuôn | Ý nghĩa | Ví dụ rút gọn |
|---|---|---|
| **such as A (PER), B (ORG), …, etc.** | danh sách **mở**, chỉ là ví dụ | categories such as person names (PER), organizations (ORG) … etc. |
| **range from A to B to C** | phạm vi rộng | applications that range from marketing to customer service to clinical medicine |
| **according to A or according to B (such as …)** | hai tiêu chí phân loại | classified according to their subjects or according to other attributes |
| **mostly A or B in nature** | phân loại theo bản chất | mostly rule-based or statistical in nature |
| **Utilizing A, B, and C, we …** | liệt kê công cụ của một phương pháp | utilizing sentiment analysis, NER, and semantic textual similarity |

Mẹo: chữ **etc.** hoặc **such as** báo hiệu danh sách **chưa đầy đủ** — câu hỏi kiểu "The text lists ALL the categories" là *False*.`,
    examples: [
      "Named-entity recognition (NER) (also known as (named) entity identification, entity chunking, and entity extraction) is a subtask of information extraction that seeks to locate and classify named entities mentioned in unstructured text into pre-defined categories such as person names (PER), organizations (ORG), locations (LOC), geopolitical entities (GPE), vehicles (VEH), medical codes, time expressions, quantities, monetary values, percentages, etc.",
      "Sentiment analysis is widely applied to voice of the customer materials such as reviews and survey responses, online and social media, and healthcare materials for applications that range from marketing to customer service to clinical medicine.",
      "Documents may be classified according to their subjects or according to other attributes (such as document type, author, printing year etc.).",
      "Initial approaches were mostly rule-based or statistical in nature.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: in \"Jim bought 300 shares of Acme Corp. in 2006\", which words would an NER system label as an organization?",
      choices: ["Acme Corp.", "Jim", "300 shares", "2006"],
      answer: 0,
      explanationVi: "Acme Corp. là tổ chức; Jim là người; 2006 là thời gian.",
      evidence: "[Jim]Person bought 300 shares of [Acme Corp.]Organization in [2006]Time.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: machine translation tools can now fully replace human translators.",
      answer: "false",
      explanationVi: "Bài đọc nói chất lượng vẫn chưa đủ để thay hoàn toàn người dịch.",
      evidence: "Its quality is influenced by linguistic, grammatical, tonal, and cultural differences, making it inadequate to replace real translators fully.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Named-entity recognition",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Named-entity_recognition",
        title: "Named-entity recognition — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1388495225.",
      },
      text: `Named-entity recognition (NER) (also known as (named) entity identification, entity chunking, and entity extraction) is a subtask of information extraction that seeks to locate and classify named entities mentioned in unstructured text into pre-defined categories such as person names (PER), organizations (ORG), locations (LOC), geopolitical entities (GPE), vehicles (VEH), medical codes, time expressions, quantities, monetary values, percentages, etc.

Most research on NER/NEE systems has been structured as taking an unannotated block of text, such as transducing:
Jim bought 300 shares of Acme Corp. in 2006.
into an annotated block of text that highlights the names of entities:
[Jim]Person bought 300 shares of [Acme Corp.]Organization in [2006]Time.

In this example, a person name consisting of one token, a two-token company name and a temporal expression have been detected and classified.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "How many tokens make up the company name in the example?",
          choices: ["Two", "One", "Three", "Four"],
          answer: 0,
          explanationVi: "\"Acme Corp.\" gồm hai token; tên người \"Jim\" gồm một token.",
          evidence: "In this example, a person name consisting of one token, a two-token company name and a temporal expression have been detected and classified.",
        },
      ],
    },
    {
      id: "r2",
      title: "Sentiment analysis",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Sentiment_analysis",
        title: "Sentiment analysis — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1388594103.",
      },
      text: `Sentiment analysis (also known as opinion mining) is the use of natural language processing, text analysis, computational linguistics, and biometrics to systematically identify, extract, quantify, and study affective states and subjective information.

Sentiment analysis is widely applied to voice of the customer materials such as reviews and survey responses, online and social media, and healthcare materials for applications that range from marketing to customer service to clinical medicine. With the rise of deep language models, such as RoBERTa, more difficult data domains can be analyzed, e.g., news texts where authors typically express their opinion/sentiment less explicitly.`,
      guided: [
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "Why are news texts described as a more difficult domain for sentiment analysis?",
          choices: [
            "Authors usually express their opinion less explicitly",
            "News texts are usually much longer than product reviews",
            "News texts rarely contain any subjective information",
            "News authors use far more technical financial terms",
          ],
          answer: 0,
          explanationVi: "Tin tức thường trung tính về giọng điệu; cảm xúc ẩn → cần mô hình sâu như RoBERTa.",
          evidence: "news texts where authors typically express their opinion/sentiment less explicitly",
        },
      ],
    },
    {
      id: "r3",
      title: "Machine translation",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Machine_translation",
        title: "Machine translation — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1388458284.",
      },
      text: `Machine translation is the use of computational techniques to translate text or speech from one language to another, including the contextual, idiomatic, and pragmatic nuances of both languages.

While some language models are capable of generating comprehensible results, machine translation tools remain limited by the complexity of language and emotion, often lacking depth and semantic precision. Its quality is influenced by linguistic, grammatical, tonal, and cultural differences, making it inadequate to replace real translators fully. Effective improvement in translation quality requires understanding of target society's customs and historical context, and human intervention and visual cues remain necessary in simultaneous interpretation. On the other hand, domain-specific customization, such as for technical documentation or official texts, can yield more stable results, and is commonly employed in multilingual websites and professional databases.

Initial approaches were mostly rule-based or statistical in nature. However, these methods have since been superseded by neural machine translation and large language models.`,
      guided: [
        {
          id: "g3",
          type: "true-false-not-given",
          prompt: "Domain-specific customization can make machine translation more stable for technical documentation.",
          answer: "true",
          explanationVi: "Tuỳ biến theo lĩnh vực (tài liệu kỹ thuật, văn bản chính thức) cho kết quả ổn định hơn.",
          evidence: "On the other hand, domain-specific customization, such as for technical documentation or official texts, can yield more stable results",
        },
      ],
    },
    {
      id: "r4",
      title: "Document classification",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Document_classification",
        title: "Document classification — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1375604814 (tra theo tên \"Text classification\", chuyển hướng về trang này).",
      },
      text: `Document classification or document categorization is a problem in library science, information science and computer science. The task is to assign a document to one or more classes or categories. This may be done "manually" (or "intellectually") or algorithmically. The intellectual classification of documents has mostly been the province of library science, while the algorithmic classification of documents is mainly in information science and computer science. The problems are overlapping, however, and there is therefore interdisciplinary research on document classification.

The documents to be classified may be texts, images, music, etc. Each kind of document possesses its special classification problems. When not otherwise specified, text classification is implied.

Documents may be classified according to their subjects or according to other attributes (such as document type, author, printing year etc.). In the rest of this article only subject classification is considered. There are two main philosophies of subject classification of documents: the content-based approach and the request-based approach.`,
      guided: [
        {
          id: "g4",
          type: "cloze",
          prompt: "There are two main philosophies of subject classification: the content-based approach and the ____-based approach.",
          answer: "request",
          explanationVi: "Dựa trên nội dung và dựa trên yêu cầu (nhu cầu người dùng).",
          evidence: "There are two main philosophies of subject classification of documents: the content-based approach and the request-based approach.",
        },
      ],
    },
    {
      id: "r5",
      title: "Cross-lingual news events and stock trends (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2410.00024",
        title: "Cross-Lingual News Event Correlation for Stock Market Trend Prediction — arXiv:2410.00024",
        author: "Sahar Arshad, Nikhar Azhar, Sana Sajid, Seemab Latif, Rabia Latif",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 2–4 của abstract.",
      },
      text: `This study addresses the gap in comprehending financial dynamics across diverse global economies by creating a structured financial dataset and proposing a cross-lingual Natural Language-based Financial Forecasting (NLFF) pipeline for comprehensive financial analysis. Utilizing sentiment analysis, Named Entity Recognition (NER), and semantic textual similarity, we conducted an analytical examination of news articles to extract, map, and visualize financial event timelines, uncovering the correlation between news events and stock market trends. Our method demonstrated a meaningful correlation between stock price movements and cross-linguistic news sentiments, validated by processing two-year cross-lingual news data on two prominent sectors of the Pakistan Stock Exchange.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "Which three NLP techniques does the pipeline use?",
          choices: [
            "Sentiment analysis, NER and semantic textual similarity",
            "Machine translation, NER and document classification",
            "Sentiment analysis, word2vec and machine translation",
            "Topic modelling, NER and semantic textual similarity",
          ],
          answer: 0,
          explanationVi: "Đọc kỹ danh sách sau \"Utilizing\". Các phương án khác thay một hoặc hai mục.",
          evidence: "Utilizing sentiment analysis, Named Entity Recognition (NER), and semantic textual similarity",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Phân loại bài toán NLP theo đầu ra

| Dạng | Đầu ra | Ví dụ |
|---|---|---|
| **Phân loại văn bản** | một nhãn cho cả văn bản | cảm xúc tin tức (tích cực/tiêu cực/trung tính), chủ đề |
| **Phân loại token** | một nhãn cho mỗi token | NER, gán từ loại (POS) |
| **Chuỗi → chuỗi** | một văn bản mới | dịch máy, tóm tắt |
| **Hỏi đáp / trích xuất** | đoạn trả lời, quan hệ | trích quan hệ tài chính (công ty A mua công ty B) |

Cùng một mô hình nền (BERT, GPT — bài 27) có thể làm mọi dạng bằng cách đổi "đầu" ra.

## NER với nhãn BIO

**B**-egin, **I**-nside, **O**-utside. Câu: *Vingroup shares rose 3% in Hanoi on Monday.*

| Token | Vingroup | shares | rose | 3% | in | Hanoi | on | Monday |
|---|---|---|---|---|---|---|---|---|
| Nhãn | B-ORG | O | O | B-PERCENT | O | B-LOC | O | B-DATE |

Thực thể nhiều token: *Acme Corp.* → Acme/B-ORG, Corp./I-ORG.

**Ví dụ có lời giải 1: đánh giá mức thực thể.** Văn bản có 6 thực thể thật; mô hình đưa ra 5, đúng 4 (đúng cả ranh giới lẫn loại).

- Precision $= 4/5 = 0.80$; Recall $= 4/6 \\approx 0.667$; $F_1 = \\dfrac{2 \\times 0.8 \\times 0.667}{0.8 + 0.667} \\approx 0.727$ (công thức bài 15).

## Cảm xúc tin tức thành tín hiệu

**Ví dụ có lời giải 2.** Ngày có 20 bản tin về một mã: 12 tích cực, 4 tiêu cực, 4 trung tính. Điểm $= \\dfrac{\\text{pos} - \\text{neg}}{\\text{pos} + \\text{neg}} = \\dfrac{12 - 4}{16} = 0.5$. Có thể dùng làm đặc trưng cho mô hình phiên kế tiếp — nhớ chỉ dùng tin **đăng trước** giờ ra quyết định (bài 12).

\`\`\`python
from transformers import pipeline
ner = pipeline("ner", aggregation_strategy="simple")
ner("Jim bought 300 shares of Acme Corp. in 2006.")
senti = pipeline("text-classification", model="ProsusAI/finbert")   # FinBERT cho tin tài chính
senti("Earnings beat expectations but guidance was cut.")
\`\`\`

## Liên hệ dự án VN30F

Chuỗi xử lý tin tiếng Việt: NER để gắn tin với mã cổ phiếu (VCB, VHM…) → phân loại cảm xúc → tổng hợp theo ngày → đặc trưng cho mô hình. Arshad et al. làm tương tự với tin đa ngôn ngữ trên sàn Pakistan; tương quan có ý nghĩa nhưng **tương quan chưa phải lợi nhuận** — vẫn cần backtest (bài 56).`,
    en: `## NLP tasks classified by their output

| Type | Output | Examples |
|---|---|---|
| **Text classification** | one label for the whole text | news sentiment (positive/negative/neutral), topic |
| **Token classification** | one label per token | NER, part-of-speech tagging |
| **Sequence to sequence** | a new text | machine translation, summarization |
| **Question answering / extraction** | an answer span, a relation | financial relation extraction (company A acquires company B) |

The same base model (BERT, GPT — lesson 27) can do every type by changing its output "head".

## NER with BIO tags

**B**-egin, **I**-nside, **O**-utside. Sentence: *Vingroup shares rose 3% in Hanoi on Monday.*

| Token | Vingroup | shares | rose | 3% | in | Hanoi | on | Monday |
|---|---|---|---|---|---|---|---|---|
| Tag | B-ORG | O | O | B-PERCENT | O | B-LOC | O | B-DATE |

Multi-token entities: *Acme Corp.* → Acme/B-ORG, Corp./I-ORG.

**Worked example 1: entity-level evaluation.** A text has 6 true entities; the model outputs 5, of which 4 are correct (right boundaries and right type).

- Precision $= 4/5 = 0.80$; Recall $= 4/6 \\approx 0.667$; $F_1 = \\dfrac{2 \\times 0.8 \\times 0.667}{0.8 + 0.667} \\approx 0.727$ (the formula from lesson 15).

## Turning news sentiment into a signal

**Worked example 2.** One day has 20 news items about a stock: 12 positive, 4 negative, 4 neutral. Score $= \\dfrac{\\text{pos} - \\text{neg}}{\\text{pos} + \\text{neg}} = \\dfrac{12 - 4}{16} = 0.5$. It can serve as a feature for the next session's model — remember to use only news **published before** the decision time (lesson 12).

\`\`\`python
from transformers import pipeline
ner = pipeline("ner", aggregation_strategy="simple")
ner("Jim bought 300 shares of Acme Corp. in 2006.")
senti = pipeline("text-classification", model="ProsusAI/finbert")   # FinBERT for financial news
senti("Earnings beat expectations but guidance was cut.")
\`\`\`

## Link to the VN30F project

A Vietnamese news pipeline: NER to link each article to tickers (VCB, VHM…) → sentiment classification → daily aggregation → features for the model. Arshad et al. do something similar with multilingual news on the Pakistan Stock Exchange; the correlation is meaningful but **correlation is not profit** — a backtest is still needed (lesson 56).`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Of which larger task is named-entity recognition a subtask?",
      choices: ["Information extraction", "Machine translation", "Sentiment analysis", "Document classification"],
      answer: 0,
      explanationVi: "NER là nhiệm vụ con của trích xuất thông tin.",
      evidence: "is a subtask of information extraction that seeks to locate and classify named entities mentioned in unstructured text",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "The text gives a complete list of every category that NER can use.",
      answer: "false",
      explanationVi: "\"such as … etc.\" — danh sách mở, chỉ là ví dụ.",
      evidence: "into pre-defined categories such as person names (PER), organizations (ORG), locations (LOC), geopolitical entities (GPE), vehicles (VEH), medical codes, time expressions, quantities, monetary values, percentages, etc.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Sentiment analysis is also known as opinion ____.",
      answer: "mining",
      explanationVi: "Opinion mining = khai phá quan điểm.",
      evidence: "Sentiment analysis (also known as opinion mining)",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each task with its output.",
      pairs: [
        { term: "named-entity recognition", definition: "a category for each entity mention in the text" },
        { term: "document classification", definition: "one or more classes for a whole document" },
        { term: "machine translation", definition: "the text rewritten in another language" },
      ],
      explanationVi: "Phân loại theo dạng đầu ra: theo token, theo văn bản, chuỗi sang chuỗi.",
      evidence: "The task is to assign a document to one or more classes or categories.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "What have rule-based and statistical machine translation been superseded by?",
      choices: [
        "Neural machine translation and large language models",
        "Human translators working with visual cues only",
        "Domain-specific customization for official texts",
        "Multilingual websites and professional databases",
      ],
      answer: 0,
      explanationVi: "Cách tiếp cận dựa trên luật/thống kê đã bị dịch máy nơ-ron và LLM thay thế. C, D dùng lại chữ trong bài nhưng nói về chuyện khác.",
      evidence: "However, these methods have since been superseded by neural machine translation and large language models.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "Which kind of document is implied when \"document classification\" is used without further detail?",
      choices: ["Texts", "Images", "Music", "Printed books"],
      answer: 0,
      explanationVi: "Nếu không nói gì thêm, mặc định là phân loại văn bản (text).",
      evidence: "When not otherwise specified, text classification is implied.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Arshad et al. validated their method on news about two sectors of the Pakistan Stock Exchange.",
      answer: "true",
      explanationVi: "Hai năm dữ liệu tin đa ngôn ngữ, hai ngành nổi bật.",
      evidence: "validated by processing two-year cross-lingual news data on two prominent sectors of the Pakistan Stock Exchange",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, describe how news could be turned into a daily trading feature for a stock.",
      answer:
        "First use NER to find which articles mention the stock, then classify the sentiment of each article. Aggregate the results per day, for example as (positive − negative)/(positive + negative), using only news published before the trading decision.",
      explanationVi: "Đủ: NER → cảm xúc → gộp theo ngày → tránh rò rỉ thời gian.",
      evidence: "Our method demonstrated a meaningful correlation between stock price movements and cross-linguistic news sentiments",
    },
  ],
  glossary: [
    {
      id: "named-entity",
      term: "named entity",
      pos: "noun",
      definitionEn: "A real-world object with a name, such as a person, company, place or date.",
      meaningVi: "thực thể có tên",
      exampleSentence:
        "Named-entity recognition (NER) (also known as (named) entity identification, entity chunking, and entity extraction) is a subtask of information extraction that seeks to locate and classify named entities mentioned in unstructured text into pre-defined categories such as person names (PER), organizations (ORG), locations (LOC), geopolitical entities (GPE), vehicles (VEH), medical codes, time expressions, quantities, monetary values, percentages, etc.",
      kind: "technical",
    },
    {
      id: "information-extraction",
      term: "information extraction",
      pos: "noun",
      definitionEn: "Automatically pulling structured facts out of unstructured text.",
      meaningVi: "trích xuất thông tin",
      exampleSentence:
        "Named-entity recognition (NER) (also known as (named) entity identification, entity chunking, and entity extraction) is a subtask of information extraction that seeks to locate and classify named entities mentioned in unstructured text into pre-defined categories such as person names (PER), organizations (ORG), locations (LOC), geopolitical entities (GPE), vehicles (VEH), medical codes, time expressions, quantities, monetary values, percentages, etc.",
      kind: "technical",
    },
    {
      id: "unstructured-text",
      term: "unstructured text",
      pos: "noun",
      definitionEn: "Free text without a predefined table format.",
      meaningVi: "văn bản phi cấu trúc",
      exampleSentence:
        "Named-entity recognition (NER) (also known as (named) entity identification, entity chunking, and entity extraction) is a subtask of information extraction that seeks to locate and classify named entities mentioned in unstructured text into pre-defined categories such as person names (PER), organizations (ORG), locations (LOC), geopolitical entities (GPE), vehicles (VEH), medical codes, time expressions, quantities, monetary values, percentages, etc.",
      kind: "technical",
    },
    {
      id: "annotated",
      term: "annotated",
      pos: "adjective",
      definitionEn: "Marked with labels by a person or a system.",
      meaningVi: "đã được gán nhãn",
      exampleSentence: "into an annotated block of text that highlights the names of entities:",
      kind: "academic",
    },
    {
      id: "opinion-mining",
      term: "opinion mining",
      pos: "noun",
      definitionEn: "Another name for sentiment analysis.",
      meaningVi: "khai phá quan điểm",
      exampleSentence:
        "Sentiment analysis (also known as opinion mining) is the use of natural language processing, text analysis, computational linguistics, and biometrics to systematically identify, extract, quantify, and study affective states and subjective information.",
      kind: "technical",
    },
    {
      id: "subjective",
      term: "subjective",
      pos: "adjective",
      definitionEn: "Based on personal feelings or opinions rather than facts.",
      meaningVi: "chủ quan",
      exampleSentence:
        "Sentiment analysis (also known as opinion mining) is the use of natural language processing, text analysis, computational linguistics, and biometrics to systematically identify, extract, quantify, and study affective states and subjective information.",
      kind: "academic",
    },
    {
      id: "idiomatic",
      term: "idiomatic",
      pos: "adjective",
      definitionEn: "Using expressions natural to native speakers whose meaning is not literal.",
      meaningVi: "(mang tính) thành ngữ, tự nhiên như người bản ngữ",
      exampleSentence:
        "Machine translation is the use of computational techniques to translate text or speech from one language to another, including the contextual, idiomatic, and pragmatic nuances of both languages.",
      kind: "academic",
    },
    {
      id: "rule-based",
      term: "rule-based",
      pos: "adjective",
      definitionEn: "Working from rules written by people rather than learned from data.",
      meaningVi: "dựa trên luật",
      exampleSentence: "Initial approaches were mostly rule-based or statistical in nature.",
      kind: "technical",
    },
    {
      id: "supersede",
      term: "supersede",
      pos: "verb",
      definitionEn: "To take the place of something older.",
      meaningVi: "thay thế (cái cũ)",
      exampleSentence: "However, these methods have since been superseded by neural machine translation and large language models.",
      kind: "academic",
    },
    {
      id: "document-classification",
      term: "document classification",
      pos: "noun",
      definitionEn: "Assigning a document to one or more categories.",
      meaningVi: "phân loại văn bản",
      exampleSentence:
        "Document classification or document categorization is a problem in library science, information science and computer science.",
      kind: "technical",
    },
  ],
};
