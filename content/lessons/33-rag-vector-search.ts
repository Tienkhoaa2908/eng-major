import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";

export const lesson33: Lesson = {
  id: "rag-vector-search",
  number: 33,
  moduleId: "m6",
  title: { en: "Retrieval-augmented generation and vector search", vi: "RAG và tìm kiếm vector" },
  readingSkill: "Mô tả kiến trúc hệ thống",
  objectivesVi: [
    "Vẽ và giải thích kiến trúc RAG: chia đoạn, nhúng véc-tơ, lập chỉ mục, truy xuất top-k, sinh câu trả lời có trích dẫn.",
    "Ước lượng số đoạn và dung lượng chỉ mục cho một bộ tài liệu; tính recall@k của bộ truy xuất.",
    "Phân biệt tìm kiếm khớp chính xác, tìm kiếm ngữ nghĩa và truy xuất lai (hybrid); vai trò lọc theo metadata.",
    "Đọc mô tả kiến trúc: tìm các thành phần, luồng dữ liệu và thời điểm mỗi bước chạy.",
  ],
  prerequisites: ["word-embeddings", "prompting-in-context-learning"],
  readingSkillDetail: {
    explanationVi: `Mô tả kiến trúc trả lời ba câu hỏi: **gồm thành phần nào**, **dữ liệu chảy theo thứ tự nào**, **bước nào chạy khi nào**.

| Câu hỏi | Tín hiệu | Ví dụ rút gọn |
|---|---|---|
| Thành phần | combining A with B; integrates A and B | combining a parametric language model with a non-parametric external memory |
| Thứ tự | first …, then … | LLMs first refer to a specified set of documents, then respond |
| Thời điểm | at inference time / during training | accessed through retrieval at inference time |
| So sánh thành phần | unlike traditional X which … | unlike traditional databases which look up records by exact match |
| Mục đích của thành phần | so (that) users can … | so users can search for records semantically similar |

Mẹo: đọc xong, thử vẽ sơ đồ khối với mũi tên. Nếu không vẽ được, nghĩa là còn thiếu một thành phần hoặc một bước — quay lại tìm.`,
    examples: [
      "With RAG, LLMs first refer to a specified set of documents, then respond to user queries.",
      "The term retrieval-augmented generation (RAG) was introduced in a 2020 paper that described combining a parametric language model with a non-parametric external memory accessed through retrieval at inference time.",
      "Vector databases typically implement approximate nearest neighbor algorithms so users can search for records semantically similar to a given input, unlike traditional databases which primarily look up records by exact match.",
      "The system integrates retrieval-based and generative approaches to enhance the accuracy and relevance of financial text generation.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: how can a chatbot answer questions about a company's internal documents that were never in its training data?",
      choices: [
        "By retrieving the relevant documents and adding them to the prompt",
        "By guessing the answer from similar companies it has seen before",
        "By retraining the whole model every time a document changes",
        "By refusing to answer any question about recent documents",
      ],
      answer: 0,
      explanationVi: "RAG: truy xuất tài liệu liên quan rồi đưa vào ngữ cảnh — không cần huấn luyện lại.",
      evidence: "This allows LLMs to use non-public, domain-specific or updated information that is not available in the LLM's original training data.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: a vector database finds records by exact keyword match only.",
      answer: "false",
      explanationVi: "Cơ sở dữ liệu vector tìm theo độ tương đồng ngữ nghĩa (gần nhau trong không gian véc-tơ).",
      evidence: "Vector databases typically implement approximate nearest neighbor algorithms so users can search for records semantically similar to a given input",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Retrieval-augmented generation",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Retrieval-augmented_generation",
        title: "Retrieval-augmented generation — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1388271822; lược câu trích dẫn Ars Technica (trích dẫn của bên thứ ba).",
      },
      text: `Retrieval-augmented generation (RAG) is a technique that enables large language models (LLMs) to retrieve and incorporate new information from external data sources. With RAG, LLMs first refer to a specified set of documents, then respond to user queries. These documents supplement information from the LLM's pre-existing training data. This allows LLMs to use non-public, domain-specific or updated information that is not available in the LLM's original training data. For example, this enables LLM-based chatbots to access internal company data or generate responses based on authoritative sources. The technique was first proposed in 2020 and has since become a widely adopted approach in modern AI systems.

RAG improves LLMs by incorporating information retrieval before generating responses. Unlike LLMs that solely rely on their static training data, RAG pulls relevant text from databases, uploaded documents, or web sources. This method helps reduce AI hallucinations, which have caused chatbots to describe policies that don't exist, or recommend nonexistent legal cases to lawyers that are looking for citations to support their arguments.

RAG also reduces the need to retrain LLMs with new data, saving on computational and financial costs. Beyond efficiency gains, RAG also allows LLMs to include sources in their responses, so users can verify the cited sources. This provides greater transparency, as users can cross-check retrieved content to ensure accuracy and relevance.

The term retrieval-augmented generation (RAG) was introduced in a 2020 paper that described combining a parametric language model with a non-parametric external memory accessed through retrieval at inference time.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Which benefit of RAG is NOT mentioned in the text?",
          choices: [
            "It makes the language model itself much smaller",
            "It helps reduce AI hallucinations",
            "It reduces the need to retrain the model",
            "It lets users verify the cited sources",
          ],
          answer: 0,
          explanationVi: "Bài nêu: giảm hallucination, bớt huấn luyện lại, có nguồn để kiểm chứng. Không nói RAG làm mô hình nhỏ đi.",
          evidence: "RAG also reduces the need to retrain LLMs with new data, saving on computational and financial costs.",
        },
      ],
    },
    {
      id: "r2",
      title: "Vector database",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Vector_database",
        title: "Vector database — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1384354448.",
      },
      text: `A vector database, vector store or vector search engine is a database that stores and retrieves embeddings of data in vector space. Vector databases typically implement approximate nearest neighbor algorithms so users can search for records semantically similar to a given input, unlike traditional databases which primarily look up records by exact match. Use-cases for vector databases include similarity search, semantic search, multi-modal search, recommendations engines, object detection, and retrieval-augmented generation (RAG).

Vector embeddings are mathematical representations of data in a high-dimensional space. In this space, each dimension corresponds to a feature of the data, with the number of dimensions ranging from a few hundred to tens of thousands, depending on the complexity of the data being represented. Each data item is represented by one vector in this space. Words, phrases, or entire documents, as well as images, audio, and other types of data, can all be vectorized.

These feature vectors may be computed from the raw data using machine learning methods such as feature extraction algorithms, word embeddings or deep learning networks. The goal is that semantically similar data items receive feature vectors close to each other.

Vector retrieval can be combined with metadata filtering, lexical or sparse retrieval, graph-based retrieval, and multimodal retrieval to support a range of filtered and hybrid retrieval workflows.`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "Vector databases typically implement approximate nearest ____ algorithms.",
          answer: "neighbor",
          accept: ["neighbour"],
          explanationVi: "ANN — tìm gần đúng các véc-tơ gần nhất, nhanh hơn nhiều so với so sánh toàn bộ.",
          evidence: "Vector databases typically implement approximate nearest neighbor algorithms",
        },
      ],
    },
    {
      id: "r3",
      title: "RAG for stock market information (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2611.03747",
        title: "Enhancing Stock Market Information Retrieval with Retrieval-Augmented Generation — arXiv:2611.03747",
        author: "Huan Phong Thai, Thu Anh Ngoc Le, Nhu Huynh Thi Le, Nhan Huu Tran, Lenh Cong Phan Pham, Hong Nhung Nguyen",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 4–8 của abstract.",
      },
      text: `In this study, we present a Retrieval-Augmented Generation (RAG) system designed to generate responses related to stock market information. The system integrates retrieval-based and generative approaches to enhance the accuracy and relevance of financial text generation. To evaluate its effectiveness, we employ the ROUGE metric, specifically ROUGE-1, ROUGE-2, and ROUGE-L, to measure lexical and structural similarity between generated and reference texts. Experimental results on a dataset of 100 stock market-related queries demonstrate high ROUGE scores, indicating strong alignment with reference documents. Additionally, we assess latency to evaluate the system responsiveness, achieving an average response time of 1.16 seconds.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "What does the ROUGE metric measure in this study?",
          choices: [
            "Lexical and structural similarity to reference texts",
            "The factual correctness of every generated number",
            "The average response time of the whole system",
            "The cosine similarity between query embeddings",
          ],
          answer: 0,
          explanationVi: "ROUGE đo độ trùng từ/cấu trúc với văn bản tham chiếu — không trực tiếp đo tính đúng sự thật. Thời gian phản hồi (C) là độ đo riêng.",
          evidence: "to measure lexical and structural similarity between generated and reference texts",
        },
      ],
    },
    {
      id: "r4",
      title: "Fine-tuned embeddings for financial risk retrieval (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2504.06293",
        title: "Generative AI Enhanced Financial Risk Management Information Retrieval — arXiv:2504.06293",
        author: "Amin Haeri, Jonathan Vitrano, Mahdi Ghelichi",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 2–6 của abstract.",
      },
      text: `Extracting relevant insights from extensive regulatory documents is a complex challenge requiring advanced retrieval and language models. This paper introduces RiskData, a dataset specifically curated for finetuning embedding models in risk management, and RiskEmbed, a finetuned embedding model designed to improve retrieval accuracy in financial question-answering systems. The dataset is derived from 94 regulatory guidelines published by the Office of the Superintendent of Financial Institutions (OSFI) from 1991 to 2024. We finetune a state-of-the-art sentence BERT embedding model to enhance domain-specific retrieval performance typically for Retrieval-Augmented Generation (RAG) systems. Experimental results demonstrate that RiskEmbed significantly outperforms general-purpose and financial embedding models, achieving substantial improvements in ranking metrics.`,
      guided: [
        {
          id: "g4",
          type: "true-false-not-given",
          prompt: "RiskEmbed outperforms both general-purpose and financial embedding models in ranking metrics.",
          answer: "true",
          explanationVi: "Embedding fine-tune theo lĩnh vực cải thiện truy xuất — bước then chốt của RAG.",
          evidence: "Experimental results demonstrate that RiskEmbed significantly outperforms general-purpose and financial embedding models, achieving substantial improvements in ranking metrics.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Kiến trúc RAG

**Giai đoạn lập chỉ mục (offline):**

1. **Chia đoạn** (chunking) tài liệu: 300–800 token/đoạn, có chồng lấn để không cắt đứt ý.
2. **Nhúng** mỗi đoạn bằng mô hình embedding (bài 25) → véc-tơ $d$ chiều.
3. **Lưu** véc-tơ + metadata (nguồn, ngày, mã cổ phiếu) vào cơ sở dữ liệu vector, lập chỉ mục ANN (ví dụ HNSW).

**Giai đoạn trả lời (online, lúc suy luận):**

4. Nhúng câu hỏi → tìm **top-k** đoạn gần nhất (cosine), có thể lọc metadata và kết hợp tìm từ khoá (hybrid).
5. Đưa các đoạn vào prompt (bài 29): "Chỉ trả lời dựa trên ngữ cảnh sau; trích nguồn; nếu không có thì nói không biết."
6. LLM sinh câu trả lời **kèm trích dẫn**.

Trí nhớ "tham số" (trọng số LLM) + trí nhớ "phi tham số" (kho tài liệu) — cập nhật kho không cần huấn luyện lại.

## Ví dụ có lời giải 1: kích thước chỉ mục

Báo cáo thường niên 300 trang × 500 từ ≈ 150 000 từ ≈ 195 000 token (≈ 1.3 token/từ tiếng Anh). Đoạn 500 token, chồng lấn 50 → bước nhảy 450:

- Số đoạn $\\approx \\lceil 195\\,000 / 450 \\rceil = 434$.
- Véc-tơ 768 chiều, float32 (4 byte): $434 \\times 768 \\times 4 \\approx 1.33$ MB. Cả 30 mã VN30 × 5 năm ≈ 200 MB — nhỏ.

## Ví dụ có lời giải 2: đánh giá bộ truy xuất

10 câu hỏi kiểm tra, mỗi câu biết đoạn đúng. Đoạn đúng nằm trong top-5 ở 8 câu → **recall@5 = 0.8**. Nếu đoạn đúng không được truy xuất, LLM tốt đến đâu cũng không trả lời đúng — đánh giá truy xuất **trước**, sinh văn bản **sau**. Haeri et al. cho thấy fine-tune embedding theo lĩnh vực cải thiện chính bước này.

\`\`\`python
import numpy as np, faiss
from sentence_transformers import SentenceTransformer
enc = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")
chunks = ["VCB: lợi nhuận quý 3 tăng 25%...", "HPG: sản lượng thép giảm...", "VN30F: phí giao dịch..."]
E = enc.encode(chunks, normalize_embeddings=True).astype("float32")
index = faiss.IndexFlatIP(E.shape[1]); index.add(E)              # tích vô hướng = cosine khi đã chuẩn hoá
q = enc.encode(["Lợi nhuận VCB quý 3?"], normalize_embeddings=True).astype("float32")
scores, ids = index.search(q, k=2)
context = "\\n".join(chunks[i] for i in ids[0])                    # đưa vào prompt kèm nguồn
\`\`\`

## Cạm bẫy

- **ROUGE cao ≠ đúng sự thật**: Thai et al. đo độ trùng từ với văn bản tham chiếu; con số sai vẫn có thể có ROUGE cao. Cần kiểm tra trích dẫn và con số.
- **Look-ahead trong backtest**: khi dùng RAG để tạo tín hiệu lịch sử, chỉ được truy xuất tài liệu **công bố trước** thời điểm quyết định — lọc metadata theo ngày (bài 12).

## Liên hệ dự án VN30F

Trợ lý tra cứu báo cáo tài chính, nghị quyết ĐHCĐ, tin tức của 30 mã VN30: kho vector có metadata (mã, ngày công bố, loại tài liệu), truy xuất lai, trả lời bắt buộc có trích dẫn và ngày.`,
    en: `## The RAG architecture

**Indexing stage (offline):**

1. **Chunk** the documents: 300–800 tokens per chunk, with overlap so ideas are not cut in half.
2. **Embed** each chunk with an embedding model (lesson 25) → a $d$-dimensional vector.
3. **Store** the vectors + metadata (source, date, ticker) in a vector database and build an ANN index (e.g. HNSW).

**Answering stage (online, at inference time):**

4. Embed the question → find the **top-k** nearest chunks (cosine), optionally with metadata filters and keyword search (hybrid).
5. Put the chunks into the prompt (lesson 29): "Answer only from the context below; cite sources; say you don't know if it is not there."
6. The LLM generates an answer **with citations**.

"Parametric" memory (the LLM's weights) + "non-parametric" memory (the document store) — updating the store needs no retraining.

## Worked example 1: index size

An annual report of 300 pages × 500 words ≈ 150,000 words ≈ 195,000 tokens (≈ 1.3 tokens per English word). Chunks of 500 tokens with 50 overlap → stride 450:

- Number of chunks $\\approx \\lceil 195{,}000 / 450 \\rceil = 434$.
- 768-dimensional float32 vectors (4 bytes): $434 \\times 768 \\times 4 \\approx 1.33$ MB. All 30 VN30 tickers × 5 years ≈ 200 MB — small.

## Worked example 2: evaluating the retriever

10 test questions, each with a known correct chunk. The correct chunk is in the top 5 for 8 questions → **recall@5 = 0.8**. If the correct chunk is never retrieved, no LLM can answer correctly — evaluate retrieval **first**, generation **second**. Haeri et al. show that fine-tuning the embedding model on the domain improves exactly this step.

\`\`\`python
import numpy as np, faiss
from sentence_transformers import SentenceTransformer
enc = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")
chunks = ["VCB: Q3 profit up 25%...", "HPG: steel output fell...", "VN30F: trading fees..."]
E = enc.encode(chunks, normalize_embeddings=True).astype("float32")
index = faiss.IndexFlatIP(E.shape[1]); index.add(E)              # inner product = cosine after normalization
q = enc.encode(["What was VCB's Q3 profit?"], normalize_embeddings=True).astype("float32")
scores, ids = index.search(q, k=2)
context = "\\n".join(chunks[i] for i in ids[0])                    # goes into the prompt with sources
\`\`\`

## Pitfalls

- **High ROUGE ≠ factual**: Thai et al. measure word overlap with reference texts; a wrong number can still score a high ROUGE. Check citations and figures.
- **Look-ahead in backtests**: when RAG is used to build historical signals, only retrieve documents **published before** the decision time — filter metadata by date (lesson 12).

## Link to the VN30F project

An assistant for the financial reports, shareholder resolutions and news of the 30 VN30 stocks: a vector store with metadata (ticker, publication date, document type), hybrid retrieval, and answers that must include citations and dates.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "In what order does a RAG system work?",
      choices: [
        "It first refers to a set of documents, then responds to the query",
        "It first responds to the query, then checks a set of documents",
        "It first retrains the model, then responds to the query",
        "It responds to the query without referring to any documents",
      ],
      answer: 0,
      explanationVi: "Truy xuất trước, sinh câu trả lời sau. B là bẫy đảo thứ tự.",
      evidence: "With RAG, LLMs first refer to a specified set of documents, then respond to user queries.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "RAG was first proposed in 2020.",
      answer: "true",
      explanationVi: "Kỹ thuật được đề xuất năm 2020.",
      evidence: "The technique was first proposed in 2020 and has since become a widely adopted approach in modern AI systems.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "The original RAG paper combined a parametric language model with a non-parametric external ____.",
      answer: "memory",
      explanationVi: "Bộ nhớ ngoài phi tham số = kho tài liệu được truy xuất lúc suy luận.",
      evidence: "combining a parametric language model with a non-parametric external memory accessed through retrieval at inference time",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each component with its role.",
      pairs: [
        { term: "embedding model", definition: "turns each chunk or query into a vector" },
        { term: "vector database", definition: "stores vectors and finds the nearest ones" },
        { term: "language model", definition: "writes the final answer from the retrieved context" },
      ],
      explanationVi: "Ba khối chính của kiến trúc RAG.",
      evidence: "A vector database, vector store or vector search engine is a database that stores and retrieves embeddings of data in vector space.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "How many dimensions can vector embeddings have, according to the text?",
      choices: [
        "From a few hundred to tens of thousands",
        "Exactly 768 for every type of data",
        "Between two and three, so they can be plotted",
        "As many as there are records in the database",
      ],
      answer: 0,
      explanationVi: "Vài trăm đến hàng chục nghìn, tuỳ độ phức tạp dữ liệu.",
      evidence: "with the number of dimensions ranging from a few hundred to tens of thousands, depending on the complexity of the data being represented",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What was the average response time of Thai et al.'s RAG system?",
      choices: ["1.16 seconds", "100 seconds", "11.6 seconds", "0.116 seconds"],
      answer: 0,
      explanationVi: "Trung bình 1.16 giây; 100 là số câu hỏi kiểm tra.",
      evidence: "achieving an average response time of 1.16 seconds",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The RiskData dataset is derived from 94 regulatory guidelines published by OSFI.",
      answer: "true",
      explanationVi: "94 hướng dẫn của OSFI, 1991–2024.",
      evidence: "The dataset is derived from 94 regulatory guidelines published by the Office of the Superintendent of Financial Institutions (OSFI) from 1991 to 2024.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two or three sentences, describe the main components of a RAG system and how data flows between them.",
      answer:
        "Documents are split into chunks, turned into vectors by an embedding model and stored in a vector database. At inference time the question is embedded, the most similar chunks are retrieved, and they are added to the prompt so that the language model can answer from them and cite its sources.",
      explanationVi: "Đủ: chia đoạn → nhúng → lưu; lúc hỏi: nhúng câu hỏi → truy xuất → đưa vào prompt → sinh có trích dẫn.",
      evidence: "RAG improves LLMs by incorporating information retrieval before generating responses.",
    },
  ],
  glossary: [
    {
      id: "retrieval-augmented-generation",
      term: "retrieval-augmented generation",
      pos: "noun",
      definitionEn: "Generating answers with an LLM after retrieving relevant documents and adding them to the prompt (RAG).",
      meaningVi: "sinh văn bản tăng cường truy xuất (RAG)",
      exampleSentence:
        "Retrieval-augmented generation (RAG) is a technique that enables large language models (LLMs) to retrieve and incorporate new information from external data sources.",
      kind: "technical",
    },
    {
      id: "vector-database",
      term: "vector database",
      pos: "noun",
      definitionEn: "A database that stores embeddings and searches them by similarity.",
      meaningVi: "cơ sở dữ liệu véc-tơ",
      exampleSentence: "A vector database, vector store or vector search engine is a database that stores and retrieves embeddings of data in vector space.",
      kind: "technical",
    },
    {
      id: "approximate-nearest-neighbor",
      term: "approximate nearest neighbor",
      pos: "noun",
      definitionEn: "Fast search that finds vectors very close to the query, not always the exact closest.",
      meaningVi: "láng giềng gần nhất xấp xỉ (ANN)",
      exampleSentence:
        "Vector databases typically implement approximate nearest neighbor algorithms so users can search for records semantically similar to a given input, unlike traditional databases which primarily look up records by exact match.",
      kind: "technical",
    },
    {
      id: "semantic-search",
      term: "semantic search",
      pos: "noun",
      definitionEn: "Search by meaning rather than by exact words.",
      meaningVi: "tìm kiếm ngữ nghĩa",
      exampleSentence:
        "Use-cases for vector databases include similarity search, semantic search, multi-modal search, recommendations engines, object detection, and retrieval-augmented generation (RAG).",
      kind: "technical",
    },
    {
      id: "non-parametric-memory",
      term: "non-parametric",
      pos: "adjective",
      definitionEn: "Stored outside the model's weights, e.g. in a document store that can be updated.",
      meaningVi: "phi tham số (ngoài trọng số mô hình)",
      exampleSentence:
        "The term retrieval-augmented generation (RAG) was introduced in a 2020 paper that described combining a parametric language model with a non-parametric external memory accessed through retrieval at inference time.",
      kind: "technical",
    },
    {
      id: "metadata-filtering",
      term: "metadata filtering",
      pos: "noun",
      definitionEn: "Restricting search results by attributes such as date, source or ticker.",
      meaningVi: "lọc theo metadata",
      exampleSentence:
        "Vector retrieval can be combined with metadata filtering, lexical or sparse retrieval, graph-based retrieval, and multimodal retrieval to support a range of filtered and hybrid retrieval workflows.",
      kind: "technical",
    },
    {
      id: "hybrid-retrieval",
      term: "hybrid retrieval",
      pos: "noun",
      definitionEn: "Combining vector search with keyword (lexical) search.",
      meaningVi: "truy xuất lai",
      exampleSentence:
        "Vector retrieval can be combined with metadata filtering, lexical or sparse retrieval, graph-based retrieval, and multimodal retrieval to support a range of filtered and hybrid retrieval workflows.",
      kind: "technical",
    },
    {
      id: "embedding-model",
      term: "embedding model",
      pos: "noun",
      definitionEn: "A model that converts text into vectors for similarity search.",
      meaningVi: "mô hình nhúng",
      exampleSentence:
        "This paper introduces RiskData, a dataset specifically curated for finetuning embedding models in risk management, and RiskEmbed, a finetuned embedding model designed to improve retrieval accuracy in financial question-answering systems.",
      kind: "technical",
    },
    {
      id: "authoritative",
      term: "authoritative",
      pos: "adjective",
      definitionEn: "Reliable and accepted as a trustworthy source.",
      meaningVi: "có thẩm quyền, đáng tin cậy",
      exampleSentence: "For example, this enables LLM-based chatbots to access internal company data or generate responses based on authoritative sources.",
      kind: "academic",
    },
    {
      id: "transparency",
      term: "transparency",
      pos: "noun",
      definitionEn: "Being open about how a result was produced, so others can check it.",
      meaningVi: "tính minh bạch",
      exampleSentence: "This provides greater transparency, as users can cross-check retrieved content to ensure accuracy and relevance.",
      kind: "academic",
    },
  ],
};
