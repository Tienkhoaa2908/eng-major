import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";
const D2L_AUTHORS = "Aston Zhang, Zachary C. Lipton, Mu Li, Alexander J. Smola";

export const lesson25: Lesson = {
  id: "word-embeddings",
  number: 25,
  moduleId: "m5",
  title: { en: "Word embeddings: word2vec and GloVe", vi: "Word embeddings: word2vec, GloVe" },
  readingSkill: "Định nghĩa bằng mệnh đề quan hệ",
  objectivesVi: [
    "Giải thích vì sao véc-tơ one-hot không biểu diễn được độ tương đồng giữa các từ.",
    "Tính độ tương đồng cosine giữa các véc-tơ từ và diễn giải kết quả.",
    "Mô tả skip-gram và CBOW: từ trung tâm, từ ngữ cảnh, cửa sổ ngữ cảnh; liệt kê cặp huấn luyện.",
    "Đọc định nghĩa viết bằng mệnh đề quan hệ (that, which, where, used to).",
  ],
  prerequisites: ["feature-engineering", "clustering-pca", "tokenization"],
  readingSkillDetail: {
    explanationVi: `Định nghĩa học thuật thường là **một danh từ + mệnh đề quan hệ** dài. Tách mệnh đề ra là thấy ngay đặc điểm phân biệt.

| Mệnh đề | Chức năng | Ví dụ rút gọn |
|---|---|---|
| **that / which + V** | đặc điểm của danh từ | a real-valued vector **that** encodes the meaning of the word |
| **where + câu** | bối cảnh / cách thức | techniques, **where** words … are mapped to vectors |
| **V3 rút gọn** (= which are …) | bị động rút gọn | vectors **used to** represent words |
| **that + V** lồng nhau | mệnh đề trong mệnh đề | … in such a way **that** the words **that** are closer … |

Mẹo: gạch chân **danh từ đứng ngay trước** *that/which/where* — đó là thứ đang được định nghĩa. Với câu có hai *that*, mỗi *that* gắn với một danh từ khác nhau.`,
    examples: [
      "Typically, the representation is a real-valued vector that encodes the meaning of the word in such a way that the words that are closer in the vector space are expected to be similar in meaning.",
      "Word embeddings can be obtained using language modeling and feature learning techniques, where words or phrases from the vocabulary are mapped to vectors of real numbers.",
      "Word vectors are vectors used to represent words, and can also be considered as feature vectors or representations of words.",
      "We examine whether financial news can improve realised volatility forecasting using a parsimonious NLP-based framework that incorporates specialised financial word embeddings alongside general-purpose alternatives.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: in a good word embedding, where do words with similar meanings end up?",
      choices: [
        "Close to each other in the vector space",
        "At opposite ends of the vector space",
        "At random positions in the vector space",
        "In alphabetical order along one axis",
      ],
      answer: 0,
      explanationVi: "Từ gần nghĩa → véc-tơ gần nhau.",
      evidence: "the words that are closer in the vector space are expected to be similar in meaning",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: word2vec needs a human to label every word before training.",
      answer: "false",
      explanationVi: "Word2vec tự giám sát: \"nhãn\" là các từ xung quanh trong văn bản.",
      evidence: "Since supervision comes from the data without labels, both skip-gram and continuous bag of words are self-supervised models.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Word embedding",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Word_embedding",
        title: "Word embedding — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1386022463.",
      },
      text: `In natural language processing, a word embedding is a representation of a word. The embedding is used in text analysis. Typically, the representation is a real-valued vector that encodes the meaning of the word in such a way that the words that are closer in the vector space are expected to be similar in meaning. Word embeddings can be obtained using language modeling and feature learning techniques, where words or phrases from the vocabulary are mapped to vectors of real numbers.

Methods to generate this mapping include neural networks, dimensionality reduction on the word co-occurrence matrix, probabilistic models, explainable knowledge base method, and explicit representation in terms of the context in which words appear.

Word and phrase embeddings, when used as the underlying input representation, have been shown to boost the performance in NLP tasks such as syntactic parsing and sentiment analysis.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Which method for generating word embeddings is mentioned in the text?",
          choices: [
            "Dimensionality reduction on the word co-occurrence matrix",
            "Manual labelling of every word by human annotators",
            "Byte-pair merging of the most frequent characters",
            "Syntactic parsing of every sentence in the corpus",
          ],
          answer: 0,
          explanationVi: "Đó là ý tưởng của GloVe/LSA. D dùng lại chữ \"syntactic parsing\" nhưng đó là bài toán được cải thiện nhờ embedding, không phải cách tạo embedding.",
          evidence: "Methods to generate this mapping include neural networks, dimensionality reduction on the word co-occurrence matrix",
        },
      ],
    },
    {
      id: "r2",
      title: "Word2Vec",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Word2vec",
        title: "Word2vec — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1384645260.",
      },
      text: `In natural language processing, Word2Vec is a technique for obtaining vector representations of words as word embeddings. These vectors capture information about the meaning of a word based on its surrounding words in a piece of text, following the principles of distributional semantics. Once trained, the model can be used to find words with similar meanings or usage, while its embeddings can serve as inputs to systems for search and classification.

Word2Vec was developed by Tomáš Mikolov, Kai Chen, Greg Corrado, Ilya Sutskever and Jeff Dean at Google, published in preprints and presented at ICLR in 2013. Its computational efficiency made it practical to learn high-quality word embeddings from very large text corpora and contributed to their widespread adoption in natural language processing.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "Word2Vec vectors capture a word's meaning from its surrounding words.",
          answer: "true",
          explanationVi: "Nguyên lý ngữ nghĩa phân bố: \"biết một từ qua những từ đi cùng nó\".",
          evidence: "These vectors capture information about the meaning of a word based on its surrounding words in a piece of text, following the principles of distributional semantics.",
        },
      ],
    },
    {
      id: "r3",
      title: "From one-hot vectors to word2vec",
      level: "C1",
      source: {
        url: "https://d2l.ai/chapter_natural-language-processing-pretraining/word2vec.html",
        title: "Word Embedding (word2vec) — Dive into Deep Learning",
        author: D2L_AUTHORS,
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích chapter_natural-language-processing-pretraining/word2vec.md (CC BY-SA 4.0): đoạn mở đầu, câu đầu đoạn về one-hot, câu kết luận về cosine, đoạn giới thiệu word2vec (bỏ liên kết và trích dẫn :cite:) và ba gạch đầu dòng của Summary; bỏ công thức và ký hiệu markdown.",
      },
      text: `Natural language is a complex system used to express meanings. In this system, words are the basic unit of the meaning. As the name implies, word vectors are vectors used to represent words, and can also be considered as feature vectors or representations of words. The technique of mapping words to real vectors is called word embedding. In recent years, word embedding has gradually become the basic knowledge of natural language processing.

Although one-hot word vectors are easy to construct, they are usually not a good choice. Since the cosine similarity between one-hot vectors of any two different words is 0, one-hot vectors cannot encode similarities among words.

The word2vec tool was proposed to address the above issue. It maps each word to a fixed-length vector, and these vectors can better express the similarity and analogy relationship among different words. The word2vec tool contains two models, namely skip-gram and continuous bag of words (CBOW). For semantically meaningful representations, their training relies on conditional probabilities that can be viewed as predicting some words using some of their surrounding words in corpora. Since supervision comes from the data without labels, both skip-gram and continuous bag of words are self-supervised models.

Word vectors are vectors used to represent words, and can also be considered as feature vectors or representations of words. The technique of mapping words to real vectors is called word embedding.
The word2vec tool contains both the skip-gram and continuous bag of words models.
The skip-gram model assumes that a word can be used to generate its surrounding words in a text sequence; while the continuous bag of words model assumes that a center word is generated based on its surrounding context words.`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "The cosine similarity between one-hot vectors of any two different words is ____.",
          answer: "0",
          accept: ["zero"],
          explanationVi: "Hai véc-tơ one-hot khác nhau luôn vuông góc → cosine = 0 → không thể hiện được \"gần nghĩa\".",
          evidence: "Since the cosine similarity between one-hot vectors of any two different words is 0, one-hot vectors cannot encode similarities among words.",
        },
      ],
    },
    {
      id: "r4",
      title: "Financial word embeddings for volatility forecasting (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2108.00480",
        title: "Realised Volatility Forecasting: Machine Learning via Financial Word Embedding — arXiv:2108.00480",
        author: "Eghbal Rahimikia, Stefan Zohren, Ser-Huang Poon",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn bộ abstract.",
      },
      text: `We examine whether financial news can improve realised volatility forecasting using a parsimonious NLP-based framework that incorporates specialised financial word embeddings alongside general-purpose alternatives. News-only forecasts contain useful predictive information but generally do not outperform strong volatility-history benchmarks. Crucially, combining stock-related news forecasts with a strong volatility-history benchmark lowers forecast losses for several specifications and increases realised utility, providing evidence consistent with forecast complementarity. Performance varies across news types, embedding representations, and volatility regimes. SHAP attributions associate forecast variation with economically interpretable firm-specific and macroeconomic news themes.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What did the authors find about news-only forecasts?",
          choices: [
            "They contain useful information but do not beat volatility-history benchmarks",
            "They clearly outperform strong benchmarks that use volatility history",
            "They contain no predictive information about realised volatility",
            "They work only with general-purpose embeddings, not financial ones",
          ],
          answer: 0,
          explanationVi: "Tin tức riêng lẻ có ích nhưng không thắng benchmark; kết hợp với lịch sử biến động thì tốt hơn (bổ trợ).",
          evidence: "News-only forecasts contain useful predictive information but generally do not outperform strong volatility-history benchmarks.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Từ one-hot đến véc-tơ dày đặc

One-hot (bài 11): từ thứ $i$ trong từ vựng $N$ từ → véc-tơ dài $N$ với một số 1. Hai từ khác nhau luôn **vuông góc** → độ tương đồng bằng 0, "lãi" và "lợi nhuận" xa nhau như "lãi" và "kiện tụng". Embedding thay bằng véc-tơ **dày đặc** $d$ chiều ($d \\approx 100$–$1000$) học từ dữ liệu.

## Độ tương đồng cosine

$$\\cos(x, y) = \\frac{x \\cdot y}{\\lVert x \\rVert\\, \\lVert y \\rVert}$$

**Ví dụ có lời giải 1.** Véc-tơ 3 chiều (minh hoạ): *profit* $= (0.8, 0.6, 0.1)$, *earnings* $= (0.7, 0.7, 0.2)$, *lawsuit* $= (-0.5, 0.2, 0.9)$.

1. profit · earnings $= 0.56 + 0.42 + 0.02 = 1.00$; $\\lVert p \\rVert = \\sqrt{1.01} \\approx 1.005$, $\\lVert e \\rVert = \\sqrt{1.02} \\approx 1.010$ → $\\cos \\approx 0.985$ (rất giống).
2. profit · lawsuit $= -0.40 + 0.12 + 0.09 = -0.19$; $\\lVert l \\rVert = \\sqrt{1.10} \\approx 1.049$ → $\\cos \\approx -0.18$ (khác nghĩa).

## word2vec: học từ ngữ cảnh

Giả thuyết phân bố: *từ được biết qua những từ đi cùng nó*.

- **Skip-gram**: từ trung tâm → dự đoán các từ ngữ cảnh.
- **CBOW**: các từ ngữ cảnh → dự đoán từ trung tâm.

**Ví dụ có lời giải 2.** Câu "the man loves his son", cửa sổ 2, từ trung tâm *loves* → 4 cặp skip-gram: (loves, the), (loves, man), (loves, his), (loves, son). Với từ trung tâm *the* (đầu câu) chỉ có 2 cặp: (the, man), (the, loves). Cả câu cho $2 + 3 + 4 + 3 + 2 = 14$ cặp.

**Phép tương tự**: $v(\\text{king}) - v(\\text{man}) + v(\\text{woman}) \\approx v(\\text{queen})$.

**GloVe** học từ ma trận đồng xuất hiện toàn cục; **fastText** cộng véc-tơ subword (bài 24) nên xử lý được từ lạ.

\`\`\`python
from gensim.models import Word2Vec
sentences = [["lãi", "quý", "tăng", "mạnh"], ["lợi_nhuận", "quý", "tăng"], ["cổ_phiếu", "bị", "kiện"]]
model = Word2Vec(sentences, vector_size=50, window=2, sg=1, min_count=1, epochs=200)
model.wv.most_similar("lãi")          # cần kho văn bản lớn mới có kết quả ý nghĩa
\`\`\`

## Giới hạn và bước tiếp

Mỗi từ chỉ có **một** véc-tơ bất kể ngữ cảnh: "bank" (ngân hàng / bờ sông) dùng chung. BERT, GPT (bài 27) cho véc-tơ **theo ngữ cảnh**.

## Liên hệ dự án VN30F

Rahimikia et al.: embedding tin tức riêng lẻ **không** thắng mô hình dùng lịch sử biến động, nhưng **kết hợp** thì giảm sai số dự báo — tin tức là thông tin *bổ trợ*. Với VN30F: thêm đặc trưng từ tin tức (embedding trung bình, điểm cảm xúc) vào mô hình biến động có sẵn, đừng thay thế nó.`,
    en: `## From one-hot to dense vectors

One-hot (lesson 11): word $i$ in a vocabulary of $N$ words → a length-$N$ vector with a single 1. Two different words are always **orthogonal** → similarity 0, so "profit" is as far from "earnings" as from "lawsuit". Embeddings replace this with **dense** $d$-dimensional vectors ($d \\approx 100$–$1000$) learned from data.

## Cosine similarity

$$\\cos(x, y) = \\frac{x \\cdot y}{\\lVert x \\rVert\\, \\lVert y \\rVert}$$

**Worked example 1.** Illustrative 3-dimensional vectors: *profit* $= (0.8, 0.6, 0.1)$, *earnings* $= (0.7, 0.7, 0.2)$, *lawsuit* $= (-0.5, 0.2, 0.9)$.

1. profit · earnings $= 0.56 + 0.42 + 0.02 = 1.00$; $\\lVert p \\rVert = \\sqrt{1.01} \\approx 1.005$, $\\lVert e \\rVert = \\sqrt{1.02} \\approx 1.010$ → $\\cos \\approx 0.985$ (very similar).
2. profit · lawsuit $= -0.40 + 0.12 + 0.09 = -0.19$; $\\lVert l \\rVert = \\sqrt{1.10} \\approx 1.049$ → $\\cos \\approx -0.18$ (different meaning).

## word2vec: learning from context

The distributional hypothesis: *a word is known by the company it keeps*.

- **Skip-gram**: centre word → predict the context words.
- **CBOW**: context words → predict the centre word.

**Worked example 2.** The sentence "the man loves his son", window 2, centre word *loves* → 4 skip-gram pairs: (loves, the), (loves, man), (loves, his), (loves, son). With centre word *the* (start of the sentence) there are only 2 pairs: (the, man), (the, loves). The whole sentence gives $2 + 3 + 4 + 3 + 2 = 14$ pairs.

**Analogies**: $v(\\text{king}) - v(\\text{man}) + v(\\text{woman}) \\approx v(\\text{queen})$.

**GloVe** learns from the global co-occurrence matrix; **fastText** sums subword vectors (lesson 24), so it handles unseen words.

\`\`\`python
from gensim.models import Word2Vec
sentences = [["profit", "rose", "sharply"], ["earnings", "rose"], ["shares", "fell", "after", "lawsuit"]]
model = Word2Vec(sentences, vector_size=50, window=2, sg=1, min_count=1, epochs=200)
model.wv.most_similar("profit")       # needs a large corpus for meaningful results
\`\`\`

## Limits and next steps

Each word has **one** vector regardless of context: "bank" (a lender / a river bank) shares one vector. BERT and GPT (lesson 27) give **contextual** vectors.

## Link to the VN30F project

Rahimikia et al.: news embeddings on their own do **not** beat a volatility-history model, but **combining** them lowers forecast losses — news is *complementary* information. For VN30F: add news features (mean embedding, sentiment score) to an existing volatility model rather than replacing it.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Who developed Word2Vec, and where?",
      choices: [
        "Mikolov and colleagues at Google",
        "Mikolov and colleagues at ICLR",
        "Researchers at the d2l project",
        "Gage and colleagues in 1994",
      ],
      answer: 0,
      explanationVi: "Mikolov, Chen, Corrado, Sutskever, Dean tại Google; ICLR là hội nghị nơi trình bày (bẫy nhầm thực thể).",
      evidence: "Word2Vec was developed by Tomáš Mikolov, Kai Chen, Greg Corrado, Ilya Sutskever and Jeff Dean at Google, published in preprints and presented at ICLR in 2013.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "One-hot word vectors are easy to construct but are usually not a good choice.",
      answer: "true",
      explanationVi: "Dễ tạo nhưng không biểu diễn được độ tương đồng.",
      evidence: "Although one-hot word vectors are easy to construct, they are usually not a good choice.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Word2Vec follows the principles of ____ semantics.",
      answer: "distributional",
      explanationVi: "Ngữ nghĩa phân bố: nghĩa của từ đến từ phân bố ngữ cảnh của nó.",
      evidence: "following the principles of distributional semantics",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each model with its assumption.",
      pairs: [
        { term: "skip-gram", definition: "a word can be used to generate its surrounding words" },
        { term: "continuous bag of words", definition: "a center word is generated from its context words" },
        { term: "one-hot vector", definition: "a vector of 0s with a single 1 at the word's index" },
      ],
      explanationVi: "Skip-gram và CBOW đi ngược chiều nhau.",
      evidence:
        "The skip-gram model assumes that a word can be used to generate its surrounding words in a text sequence; while the continuous bag of words model assumes that a center word is generated based on its surrounding context words.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "What made it practical to learn word embeddings from very large corpora?",
      choices: [
        "Word2Vec's computational efficiency",
        "Word2Vec's use of one-hot vectors",
        "Word2Vec's large labelled datasets",
        "Word2Vec's knowledge-base method",
      ],
      answer: 0,
      explanationVi: "Hiệu quả tính toán giúp huấn luyện trên kho văn bản rất lớn.",
      evidence: "Its computational efficiency made it practical to learn high-quality word embeddings from very large text corpora",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "According to Rahimikia et al., what happens when news forecasts are combined with a strong volatility-history benchmark?",
      choices: [
        "Forecast losses fall for several specifications",
        "Forecast losses rise for every specification",
        "The benchmark becomes completely unnecessary",
        "General-purpose embeddings stop working",
      ],
      answer: 0,
      explanationVi: "Kết hợp → giảm sai số và tăng tiện ích: thông tin bổ trợ.",
      evidence:
        "Crucially, combining stock-related news forecasts with a strong volatility-history benchmark lowers forecast losses for several specifications and increases realised utility",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Word embeddings have been shown to boost performance in sentiment analysis.",
      answer: "true",
      explanationVi: "Bài đọc 1 nêu cú pháp và phân tích cảm xúc là ví dụ.",
      evidence: "have been shown to boost the performance in NLP tasks such as syntactic parsing and sentiment analysis",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In one or two sentences, explain why dense word vectors are better than one-hot vectors.",
      answer:
        "One-hot vectors of different words are always orthogonal, so their cosine similarity is zero and they cannot show which words are related; dense embeddings place similar words close together, so similarity and analogies can be measured.",
      explanationVi: "Ý chính: one-hot vuông góc → cosine 0; embedding đặt từ gần nghĩa gần nhau.",
      evidence: "Since the cosine similarity between one-hot vectors of any two different words is 0, one-hot vectors cannot encode similarities among words.",
    },
  ],
  glossary: [
    {
      id: "word-embedding",
      term: "word embedding",
      pos: "noun",
      definitionEn: "A dense vector that represents a word so that similar words are close together.",
      meaningVi: "véc-tơ nhúng từ (word embedding)",
      exampleSentence: "In natural language processing, a word embedding is a representation of a word.",
      kind: "technical",
    },
    {
      id: "vector-space",
      term: "vector space",
      pos: "noun",
      definitionEn: "A space of vectors where distances and angles can be measured.",
      meaningVi: "không gian véc-tơ",
      exampleSentence:
        "Typically, the representation is a real-valued vector that encodes the meaning of the word in such a way that the words that are closer in the vector space are expected to be similar in meaning.",
      kind: "technical",
    },
    {
      id: "co-occurrence",
      term: "co-occurrence",
      pos: "noun",
      definitionEn: "Two words appearing near each other in text.",
      meaningVi: "sự đồng xuất hiện",
      exampleSentence:
        "Methods to generate this mapping include neural networks, dimensionality reduction on the word co-occurrence matrix, probabilistic models, explainable knowledge base method, and explicit representation in terms of the context in which words appear.",
      kind: "technical",
    },
    {
      id: "distributional-semantics",
      term: "distributional semantics",
      pos: "noun",
      definitionEn: "The idea that words used in similar contexts have similar meanings.",
      meaningVi: "ngữ nghĩa phân bố",
      exampleSentence:
        "These vectors capture information about the meaning of a word based on its surrounding words in a piece of text, following the principles of distributional semantics.",
      kind: "technical",
    },
    {
      id: "cosine-similarity",
      term: "cosine similarity",
      pos: "noun",
      definitionEn: "The cosine of the angle between two vectors; 1 means same direction, 0 means orthogonal.",
      meaningVi: "độ tương đồng cosine",
      exampleSentence: "Since the cosine similarity between one-hot vectors of any two different words is 0, one-hot vectors cannot encode similarities among words.",
      kind: "technical",
    },
    {
      id: "skip-gram",
      term: "skip-gram",
      pos: "noun",
      definitionEn: "A word2vec model that predicts context words from a centre word.",
      meaningVi: "mô hình skip-gram",
      exampleSentence: "The word2vec tool contains both the skip-gram and continuous bag of words models.",
      kind: "technical",
    },
    {
      id: "center-word",
      term: "center word",
      pos: "noun",
      definitionEn: "The word in the middle of a context window.",
      meaningVi: "từ trung tâm",
      exampleSentence:
        "The skip-gram model assumes that a word can be used to generate its surrounding words in a text sequence; while the continuous bag of words model assumes that a center word is generated based on its surrounding context words.",
      kind: "technical",
    },
    {
      id: "self-supervised",
      term: "self-supervised",
      pos: "adjective",
      definitionEn: "Learning from labels created automatically from the data itself.",
      meaningVi: "tự giám sát",
      exampleSentence: "Since supervision comes from the data without labels, both skip-gram and continuous bag of words are self-supervised models.",
      kind: "technical",
    },
    {
      id: "realised-volatility",
      term: "realised volatility",
      pos: "noun",
      definitionEn: "Volatility measured from actual high-frequency price changes over a period.",
      meaningVi: "biến động thực hiện",
      exampleSentence:
        "We examine whether financial news can improve realised volatility forecasting using a parsimonious NLP-based framework that incorporates specialised financial word embeddings alongside general-purpose alternatives.",
      kind: "technical",
    },
    {
      id: "complementarity",
      term: "complementarity",
      pos: "noun",
      definitionEn: "Two sources being more useful together than either one alone.",
      meaningVi: "tính bổ trợ",
      exampleSentence:
        "Crucially, combining stock-related news forecasts with a strong volatility-history benchmark lowers forecast losses for several specifications and increases realised utility, providing evidence consistent with forecast complementarity.",
      kind: "academic",
    },
  ],
};
