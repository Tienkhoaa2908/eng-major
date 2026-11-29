import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";
const D2L_AUTHORS = "Aston Zhang, Zachary C. Lipton, Mu Li, Alexander J. Smola";

export const lesson24: Lesson = {
  id: "tokenization",
  number: 24,
  moduleId: "m5",
  title: { en: "Tokenization and subword units", vi: "Tokenization và subword (BPE, WordPiece)" },
  readingSkill: "Ví dụ minh hoạ",
  objectivesVi: [
    "Giải thích vì sao mô hình ngôn ngữ dùng đơn vị subword thay vì từ hoặc ký tự.",
    "Chạy tay vài bước gộp của BPE trên một kho từ nhỏ có tần suất.",
    "Phân biệt BPE, byte-level BPE, WordPiece và Unigram; tính kích thước từ vựng.",
    "Nhận ra cách tác giả đưa ví dụ minh hoạ (for instance, such as, like, e.g.) và dùng ví dụ để kiểm tra hiểu khái niệm.",
  ],
  prerequisites: ["attention-transformer"],
  readingSkillDetail: {
    explanationVi: `Văn bản kỹ thuật đưa **ví dụ** ngay sau khái niệm trừu tượng. Ví dụ thường dễ hiểu hơn định nghĩa — hãy đọc ví dụ trước nếu định nghĩa khó.

| Tín hiệu | Vị trí | Ví dụ rút gọn |
|---|---|---|
| **For instance, …** | đầu câu, sau một khái niệm | For instance, annoyingly might be split into … |
| **such as A, B and C** | trong câu, sau danh từ chung | other languages such as French and Spanish |
| **like A, B** | thân mật hơn *such as* | models like Llama, Gemma, Qwen2 |
| **e.g. / i.e.** | trong ngoặc; *e.g.* = ví dụ, *i.e.* = tức là | — |
| **from A to B** | phạm vi ví dụ | from single characters … to whole words |

Mẹo: sau khi đọc ví dụ, hỏi lại "ví dụ này minh hoạ cho **ý nào** của câu trước?". Câu hỏi IELTS kiểu "The writer mentions X in order to …" kiểm tra đúng điều này.`,
    examples: [
      "For instance, annoyingly might be split into [\"annoying\", \"ly\"] or [\"annoy\", \"ing\", \"ly\"] depending on the vocabulary.",
      "Byte pair encoding (BPE) is the most popular tokenization algorithm in Transformers, used by models like Llama, Gemma, Qwen2, and more.",
      "In other languages such as French and Spanish, many verbs have over 40 inflected forms, while in Finnish, a noun may have up to 15 cases.",
      "The modified version builds \"tokens\" (units of recognition) that match varying amounts of source text, from single characters (including single digits or single punctuation marks) to whole words (even long compound words).",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: how does a modern language model usually handle a rare word it has never seen?",
      choices: [
        "It splits the word into smaller known pieces",
        "It replaces the word with the closest common word",
        "It deletes the word from the input sentence",
        "It stops and reports an unknown-word error",
      ],
      answer: 0,
      explanationVi: "Từ hiếm được tách thành các subword đã biết — nên mô hình hầu như không gặp \"từ lạ\".",
      evidence: "Common words stay intact as single tokens, and rare or unknown words decompose into subwords.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: the byte-pair encoding algorithm was originally designed for data compression.",
      answer: "true",
      explanationVi: "BPE (Gage, 1994) ban đầu là thuật toán nén; LLM dùng một bản sửa đổi.",
      evidence: "The original version of the algorithm focused on compression.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Byte-pair encoding",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Byte-pair_encoding",
        title: "Byte-pair encoding — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1346605957.",
      },
      text: `In computing, byte-pair encoding (BPE), or digram coding, is an algorithm, first described in 1994 by Philip Gage, for encoding strings of text into smaller strings by creating and using a translation table. A slightly modified version of the algorithm is used in large language model tokenizers.

The original version of the algorithm focused on compression. It replaces the highest-frequency pair of bytes with a new byte that was not contained in the initial dataset. A lookup table of the replacements is required to rebuild the initial dataset. The modified version builds "tokens" (units of recognition) that match varying amounts of source text, from single characters (including single digits or single punctuation marks) to whole words (even long compound words).`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "In the original compression algorithm, what replaces the highest-frequency pair of bytes?",
          choices: [
            "A new byte not contained in the initial dataset",
            "The most frequent single byte in the dataset",
            "A lookup table of all the earlier replacements",
            "A token that matches a whole compound word",
          ],
          answer: 0,
          explanationVi: "Cặp byte hay gặp nhất được thay bằng một byte mới chưa xuất hiện; bảng tra cứu (C) dùng để khôi phục dữ liệu.",
          evidence: "It replaces the highest-frequency pair of bytes with a new byte that was not contained in the initial dataset.",
        },
      ],
    },
    {
      id: "r2",
      title: "Subword tokenization in Transformers",
      level: "B2",
      source: {
        url: "https://huggingface.co/docs/transformers/tokenizer_summary",
        title: "Tokenizers — Hugging Face Transformers documentation",
        author: "The Hugging Face team",
        license: "Apache-2.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích docs/source/en/tokenizer_summary.md trong repo huggingface/transformers (Apache-2.0): đoạn mở đầu, các bước BPE, câu về unknown token, đoạn byte-level BPE và ba câu cuối mục WordPiece; bỏ liên kết, dấu backtick, khung TIP, video và bảng.",
      },
      text: `Transformers support three subword tokenization algorithms: Byte pair encoding (BPE), Unigram, and WordPiece. They split text into units between words and characters, keeping the vocabulary compact while still capturing meaningful pieces. Common words stay intact as single tokens, and rare or unknown words decompose into subwords.

For instance, annoyingly might be split into ["annoying", "ly"] or ["annoy", "ing", "ly"] depending on the vocabulary. Subword splitting lets the model represent unseen words from known subwords.

Byte pair encoding (BPE) is the most popular tokenization algorithm in Transformers, used by models like Llama, Gemma, Qwen2, and more.
1. A pre-tokenizer splits text on whitespace or other rules, producing a set of unique words and their frequencies.
2. The BPE algorithm creates a base vocabulary, ["b", "g", "h", "n", "p", "s", "u"], from all the characters.
3. BPE starts with individual characters and iteratively merges the most frequent adjacent pair. "u" and "g" appear together the most in "hug", "pug", and "hugs", so BPE merges them into "ug" and adds it to the vocabulary.
4. The next most common pair is "u" and "n", which appear in "pun" and "bun", so they merge into "un".
5. The vocabulary is now ["b", "g", "h", "n", "p", "s", "u", "ug", "un"]. BPE continues learning merge rules until it reaches the target vocabulary size, which equals the base vocabulary size plus the number of merges. GPT uses BPE with a vocabulary size of 40,478 (478 base tokens + 40,000 merges).

Any character not in the base vocabulary maps to an unknown token like "<unk>". In practice, the base vocabulary covers all characters seen during training, so unknown tokens are rare.

Including all Unicode characters would make the base vocabulary enormous. Byte-level BPE uses 256 byte values as the base vocabulary instead, ensuring every word can be tokenized without the "<unk>" token. GPT-2 uses byte-level BPE with a vocabulary size of 50,257 (256 byte tokens + 50,000 merges + special end-of-text token).

BPE simply merges whichever pair appears the most. WordPiece measures how informative each merge is. Two tokens that appear together far more than chance predicts get merged first.`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "The target vocabulary size equals the base vocabulary size plus the number of ____.",
          answer: "merges",
          accept: ["merge"],
          explanationVi: "GPT: 478 token gốc + 40 000 lần gộp = 40 478.",
          evidence: "BPE continues learning merge rules until it reaches the target vocabulary size, which equals the base vocabulary size plus the number of merges.",
        },
      ],
    },
    {
      id: "r3",
      title: "Words have internal structure",
      level: "C1",
      source: {
        url: "https://d2l.ai/chapter_natural-language-processing-pretraining/subword-embedding.html",
        title: "Subword Embedding — Dive into Deep Learning",
        author: D2L_AUTHORS,
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích chapter_natural-language-processing-pretraining/subword-embedding.md (CC BY-SA 4.0): đoạn mở đầu và đoạn giải thích byte pair encoding; bỏ các trích dẫn :cite: và ký hiệu markdown.",
      },
      text: `In English, words such as "helps", "helped", and "helping" are inflected forms of the same word "help". The relationship between "dog" and "dogs" is the same as that between "cat" and "cats", and the relationship between "boy" and "boyfriend" is the same as that between "girl" and "girlfriend". In other languages such as French and Spanish, many verbs have over 40 inflected forms, while in Finnish, a noun may have up to 15 cases. In linguistics, morphology studies word formation and word relationships. However, the internal structure of words was neither explored in word2vec nor in GloVe.

Byte pair encoding performs a statistical analysis of the training dataset to discover common symbols within a word, such as consecutive characters of arbitrary length. Starting from symbols of length 1, byte pair encoding iteratively merges the most frequent pair of consecutive symbols to produce new longer symbols. Note that for efficiency, pairs crossing word boundaries are not considered. In the end, we can use such symbols as subwords to segment words. Byte pair encoding and its variants has been used for input representations in popular natural language processing pretraining models such as GPT-2 and RoBERTa.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "Why does the text mention \"dog/dogs\" and \"cat/cats\"?",
          choices: [
            "To show that words share internal structure",
            "To show that English has 40 inflected forms",
            "To show how word2vec explores word structure",
            "To show that BPE crosses word boundaries",
          ],
          answer: 0,
          explanationVi: "Ví dụ minh hoạ quan hệ hình thái giống nhau giữa các cặp từ — ý mà word2vec, GloVe bỏ qua.",
          evidence: "The relationship between \"dog\" and \"dogs\" is the same as that between \"cat\" and \"cats\"",
        },
      ],
    },
    {
      id: "r4",
      title: "Tokenizers are core design decisions (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2601.13260",
        title: "Stop Taking Tokenizers for Granted: They Are Core Design Decisions in Large Language Models — arXiv:2601.13260",
        author: "Sawsan Alqahtani, Mir Tafseer Nayeem, Md Tahmid Rahman Laskar, Tasnim Mohiuddin, M Saiful Bari",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn bộ abstract.",
      },
      text: `Tokenization underlies every large language model, yet it remains an under-theorized and inconsistently designed component. Common subword approaches such as Byte Pair Encoding (BPE) offer scalability but often misalign with linguistic structure, amplify bias, and waste capacity across languages and domains. This paper reframes tokenization as a core modeling decision rather than a preprocessing step. We argue for a context-aware framework that integrates tokenizer and model co-design, guided by linguistic, domain, and deployment considerations. Standardized evaluation and transparent reporting are essential to make tokenization choices accountable and comparable. Treating tokenization as a core design problem, not a technical afterthought, can yield language technologies that are fairer, more efficient, and more adaptable.`,
      guided: [
        {
          id: "g4",
          type: "true-false-not-given",
          prompt: "The authors view tokenization as a simple preprocessing step.",
          answer: "false",
          explanationVi: "Họ định nghĩa lại tokenization là quyết định mô hình hoá cốt lõi, không phải bước tiền xử lý.",
          evidence: "This paper reframes tokenization as a core modeling decision rather than a preprocessing step.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Vì sao cần subword

| Đơn vị | Ưu | Nhược |
|---|---|---|
| Từ | ngắn gọn | từ vựng khổng lồ; gặp từ lạ là bó tay |
| Ký tự | từ vựng nhỏ, không có từ lạ | chuỗi rất dài, mô hình khó học nghĩa |
| **Subword** | từ phổ biến giữ nguyên, từ hiếm tách mảnh | phụ thuộc kho dữ liệu huấn luyện tokenizer |

## Ví dụ có lời giải: BPE trên kho từ nhỏ

Kho từ (đã tách theo khoảng trắng, kèm tần suất): hug ×10, pug ×5, pun ×12, bun ×4, hugs ×5. Từ vựng gốc: b, g, h, n, p, s, u.

**Vòng 1 — đếm các cặp ký tự liền kề:**

| Cặp | Xuất hiện trong | Tần suất |
|---|---|---|
| u + g | hug, pug, hugs | $10 + 5 + 5 = 20$ |
| p + u | pug, pun | $5 + 12 = 17$ |
| u + n | pun, bun | $12 + 4 = 16$ |
| h + u | hug, hugs | $10 + 5 = 15$ |

Gộp **ug** (20). Từ vựng: b, g, h, n, p, s, u, ug.

**Vòng 2:** "pug" giờ là p + ug nên cặp p + u chỉ còn trong pun: 12. Cặp nhiều nhất là **u + n** = 16 → gộp **un**. Đúng như tài liệu Hugging Face mô tả.

Tiếp tục đến khi đạt kích thước mong muốn: từ vựng = số token gốc + số lần gộp (GPT-2: $256 + 50\\,000 + 1 = 50\\,257$).

**WordPiece** chấm điểm cặp bằng $\\dfrac{f(ab)}{f(a)\\,f(b)}$: ưu tiên cặp xuất hiện cùng nhau *nhiều hơn mức ngẫu nhiên*, không chỉ cặp nhiều nhất. Với $f(g) = 20$, $f(s) = 5$, $f(gs) = 5$: điểm $5/(20 \\times 5) = 0.05$, cao hơn $u+g$: $20/(36 \\times 20) \\approx 0.028$.

\`\`\`python
from transformers import AutoTokenizer
tok = AutoTokenizer.from_pretrained("gpt2")
print(tok.tokenize("annoyingly"))          # kết quả tuỳ từ vựng của mô hình
print(tok.tokenize("VN30F2412 tăng 1,25%"))  # mã hợp đồng và chữ có dấu bị tách nhiều mảnh
print(len(tok("Hello world")["input_ids"]))
\`\`\`

## Hệ quả thực tế

- **Chi phí và ngữ cảnh** tính theo token: văn bản bị tách nhiều token hơn → đắt hơn, chiếm nhiều cửa sổ ngữ cảnh hơn. Tiếng Việt có dấu thường tốn nhiều token hơn tiếng Anh trong tokenizer huấn luyện chủ yếu bằng tiếng Anh.
- **Số** bị tách thành mảnh tuỳ ý ("2412" có thể thành "24" + "12") → LLM dễ sai khi tính toán; nên để công cụ (Python) làm phép tính (bài 34).
- Alqahtani et al. lập luận tokenizer là **quyết định thiết kế cốt lõi**, có thể khuếch đại thiên lệch giữa các ngôn ngữ.

## Liên hệ dự án VN30F

Khi đưa tin tức tài chính tiếng Việt vào LLM, hãy đếm token trước để ước lượng chi phí; chuẩn hoá mã chứng khoán và con số (ví dụ viết rõ "VN30F tháng 12/2024") để mô hình đọc đúng.`,
    en: `## Why subwords

| Unit | Pros | Cons |
|---|---|---|
| Words | compact | huge vocabulary; helpless with unseen words |
| Characters | tiny vocabulary, no unknown words | very long sequences; meaning is hard to learn |
| **Subwords** | common words stay whole, rare words split into pieces | depend on the data the tokenizer was trained on |

## Worked example: BPE on a tiny corpus

Corpus (split on whitespace, with frequencies): hug ×10, pug ×5, pun ×12, bun ×4, hugs ×5. Base vocabulary: b, g, h, n, p, s, u.

**Round 1 — count adjacent character pairs:**

| Pair | Appears in | Frequency |
|---|---|---|
| u + g | hug, pug, hugs | $10 + 5 + 5 = 20$ |
| p + u | pug, pun | $5 + 12 = 17$ |
| u + n | pun, bun | $12 + 4 = 16$ |
| h + u | hug, hugs | $10 + 5 = 15$ |

Merge **ug** (20). Vocabulary: b, g, h, n, p, s, u, ug.

**Round 2:** "pug" is now p + ug, so the pair p + u only remains in pun: 12. The most frequent pair is **u + n** = 16 → merge **un**. Exactly as the Hugging Face documentation describes.

Continue until the target size: vocabulary = base tokens + number of merges (GPT-2: $256 + 50{,}000 + 1 = 50{,}257$).

**WordPiece** scores a pair by $\\dfrac{f(ab)}{f(a)\\,f(b)}$: it prefers pairs that occur together *more than chance*, not just the most frequent pair. With $f(g) = 20$, $f(s) = 5$, $f(gs) = 5$: score $5/(20 \\times 5) = 0.05$, higher than $u+g$: $20/(36 \\times 20) \\approx 0.028$.

\`\`\`python
from transformers import AutoTokenizer
tok = AutoTokenizer.from_pretrained("gpt2")
print(tok.tokenize("annoyingly"))          # depends on the model's vocabulary
print(tok.tokenize("VN30F2412 tăng 1,25%"))  # contract codes and accented text split into many pieces
print(len(tok("Hello world")["input_ids"]))
\`\`\`

## Practical consequences

- **Cost and context** are counted in tokens: text that splits into more tokens costs more and fills more of the context window. Vietnamese with diacritics usually takes more tokens than English in tokenizers trained mostly on English.
- **Numbers** are split arbitrarily ("2412" may become "24" + "12") → LLMs make arithmetic mistakes; let a tool (Python) do the calculation (lesson 34).
- Alqahtani et al. argue that the tokenizer is a **core design decision** that can amplify bias across languages.

## Link to the VN30F project

When feeding Vietnamese financial news into an LLM, count tokens first to estimate the cost; normalize tickers and numbers (e.g. write "VN30F December 2024" explicitly) so the model reads them correctly.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Who first described the byte-pair encoding algorithm, and when?",
      choices: ["Philip Gage, in 1994", "Philip Gage, in 2019", "The GPT-2 team, in 1994", "The Hugging Face team, in 2018"],
      answer: 0,
      explanationVi: "Philip Gage, 1994 — ban đầu để nén dữ liệu.",
      evidence: "In computing, byte-pair encoding (BPE), or digram coding, is an algorithm, first described in 1994 by Philip Gage",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "In byte pair encoding for subwords, pairs that cross word boundaries are not considered.",
      answer: "true",
      explanationVi: "Vì hiệu quả, BPE chỉ gộp các cặp nằm trong một từ.",
      evidence: "Note that for efficiency, pairs crossing word boundaries are not considered.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Byte-level BPE uses 256 byte values as the base vocabulary, so every word can be tokenized without the \"<____>\" token.",
      answer: "unk",
      explanationVi: "<unk> = unknown token. Byte-level BPE không bao giờ cần token này.",
      evidence: "Byte-level BPE uses 256 byte values as the base vocabulary instead, ensuring every word can be tokenized without the \"<unk>\" token.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each tokenization method with its description.",
      pairs: [
        { term: "BPE", definition: "merges whichever pair appears the most" },
        { term: "WordPiece", definition: "merges the pairs that are most informative" },
        { term: "byte-level BPE", definition: "uses 256 byte values as the base vocabulary" },
      ],
      explanationVi: "BPE theo tần suất; WordPiece theo mức \"cùng xuất hiện hơn ngẫu nhiên\"; byte-level dùng 256 byte.",
      evidence: "BPE simply merges whichever pair appears the most. WordPiece measures how informative each merge is.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "How large is GPT-2's vocabulary?",
      choices: ["50,257 tokens", "40,478 tokens", "50,000 tokens", "256 tokens"],
      answer: 0,
      explanationVi: "256 byte + 50 000 lần gộp + 1 token kết thúc = 50 257. 40 478 là của GPT (bản đầu).",
      evidence: "GPT-2 uses byte-level BPE with a vocabulary size of 50,257 (256 byte tokens + 50,000 merges + special end-of-text token).",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "According to Alqahtani et al., which is NOT a problem of common subword approaches such as BPE?",
      choices: [
        "They cannot scale to large amounts of data",
        "They often misalign with the linguistic structure of words",
        "They can amplify bias across different languages",
        "They waste model capacity across languages and domains",
      ],
      answer: 0,
      explanationVi: "Bài viết nói BPE \"offer scalability\" — mở rộng tốt; ba phương án kia là các vấn đề được nêu.",
      evidence:
        "Common subword approaches such as Byte Pair Encoding (BPE) offer scalability but often misalign with linguistic structure, amplify bias, and waste capacity across languages and domains.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Word2vec and GloVe explored the internal structure of words.",
      answer: "false",
      explanationVi: "\"neither explored in word2vec nor in GloVe\" — cả hai đều không.",
      evidence: "However, the internal structure of words was neither explored in word2vec nor in GloVe.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In one or two sentences, explain why subword tokenization handles unseen words better than word-level tokenization.",
      answer:
        "A word-level tokenizer has no entry for a word it has never seen, but a subword tokenizer can split that word into smaller pieces that are already in its vocabulary, so the model can still represent it.",
      explanationVi: "Ý chính: từ lạ → ghép từ các mảnh đã biết.",
      evidence: "Subword splitting lets the model represent unseen words from known subwords.",
    },
  ],
  glossary: [
    {
      id: "tokenizer",
      term: "tokenizer",
      pos: "noun",
      definitionEn: "The component that splits text into tokens and maps them to integer ids.",
      meaningVi: "bộ tách token",
      exampleSentence: "A slightly modified version of the algorithm is used in large language model tokenizers.",
      kind: "technical",
    },
    {
      id: "subword",
      term: "subword",
      pos: "noun",
      definitionEn: "A piece of a word, such as a prefix, suffix or frequent letter sequence.",
      meaningVi: "đơn vị dưới từ (subword)",
      exampleSentence: "Subword splitting lets the model represent unseen words from known subwords.",
      kind: "technical",
    },
    {
      id: "vocabulary",
      term: "vocabulary",
      pos: "noun",
      definitionEn: "The fixed set of tokens a model knows.",
      meaningVi: "bộ từ vựng",
      exampleSentence: "They split text into units between words and characters, keeping the vocabulary compact while still capturing meaningful pieces.",
      kind: "technical",
    },
    {
      id: "merge-rule",
      term: "merge rule",
      pos: "noun",
      definitionEn: "An instruction learned by BPE to join two tokens into one.",
      meaningVi: "quy tắc gộp",
      exampleSentence:
        "BPE continues learning merge rules until it reaches the target vocabulary size, which equals the base vocabulary size plus the number of merges.",
      kind: "technical",
    },
    {
      id: "unknown-token",
      term: "unknown token",
      pos: "noun",
      definitionEn: "A special token used for input that is not in the vocabulary.",
      meaningVi: "token không xác định (<unk>)",
      exampleSentence: "Any character not in the base vocabulary maps to an unknown token like \"<unk>\".",
      kind: "technical",
    },
    {
      id: "byte-level-bpe",
      term: "byte-level BPE",
      pos: "noun",
      definitionEn: "BPE that starts from the 256 possible bytes, so any text can be encoded.",
      meaningVi: "BPE mức byte",
      exampleSentence: "Byte-level BPE uses 256 byte values as the base vocabulary instead, ensuring every word can be tokenized without the \"<unk>\" token.",
      kind: "technical",
    },
    {
      id: "inflected",
      term: "inflected",
      pos: "adjective",
      definitionEn: "Changed in form to show tense, number, case and so on (help → helped).",
      meaningVi: "(dạng) biến tố",
      exampleSentence: "In English, words such as \"helps\", \"helped\", and \"helping\" are inflected forms of the same word \"help\".",
      kind: "academic",
    },
    {
      id: "morphology",
      term: "morphology",
      pos: "noun",
      definitionEn: "The study of how words are formed from smaller meaningful parts.",
      meaningVi: "hình thái học",
      exampleSentence: "In linguistics, morphology studies word formation and word relationships.",
      kind: "academic",
    },
    {
      id: "compression",
      term: "compression",
      pos: "noun",
      definitionEn: "Encoding data in fewer bits than the original representation.",
      meaningVi: "nén dữ liệu",
      exampleSentence: "The original version of the algorithm focused on compression.",
      kind: "technical",
    },
    {
      id: "afterthought",
      term: "afterthought",
      pos: "noun",
      definitionEn: "Something considered only at the end, as if it were not important.",
      meaningVi: "thứ nghĩ tới sau cùng, việc phụ",
      exampleSentence:
        "Treating tokenization as a core design problem, not a technical afterthought, can yield language technologies that are fairer, more efficient, and more adaptable.",
      kind: "general",
    },
  ],
};
