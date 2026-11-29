import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";
const D2L_AUTHORS = "Aston Zhang, Zachary C. Lipton, Mu Li, Alexander J. Smola";

export const lesson23: Lesson = {
  id: "attention-transformer",
  number: 23,
  moduleId: "m4",
  title: { en: "Attention and the Transformer", vi: "Attention và Transformer" },
  readingSkill: "Cấu trúc abstract",
  objectivesVi: [
    "Viết công thức scaled dot-product attention và tính tay trọng số attention cho một ví dụ nhỏ.",
    "Giải thích vì sao Transformer cần positional encoding và masked attention.",
    "So sánh Transformer với RNN về tính song song và độ phức tạp theo độ dài chuỗi.",
    "Nhận diện các phần (move) của một abstract: bối cảnh, mục tiêu, phương pháp, kết quả, đóng góp, hướng tiếp theo.",
  ],
  prerequisites: ["neural-networks-backprop", "recurrent-networks"],
  readingSkillDetail: {
    explanationVi: `Hầu hết abstract đi theo các **bước (move)** cố định. Nhận ra từng bước giúp đọc 200 chữ trong 1 phút và biết ngay paper có đáng đọc tiếp không.

| Bước | Tín hiệu ngôn ngữ | Câu trong abstract của Coolsaet et al. |
|---|---|---|
| 1. Bối cảnh / mục tiêu | This research aims to …; Specifically, … | *This research aims to leverage machine learning …* |
| 2. Phương pháp | was first … and subsequently …; was adapted | *A transformer model was first pre-trained …* |
| 3. So sánh | was benchmarked against … | *Performance was benchmarked against LSTM and XGBoost* |
| 4. Kết quả (có số) | improved … from X to Y; achieved lower … | *improved the binary cross-entropy loss … from 0.69 to 0.64* |
| 5. Hạn chế / cân nhắc | although …; however … | *although the ensemble and XGBoost models achieved higher average daily returns* |
| 6. Ứng dụng, hướng tiếp | In addition, …; Future work will … | *Future work will focus on …* |

Mẹo: bước 5 (thường bắt đầu bằng **although / however / but**) là chỗ dễ bị bỏ qua nhất — nhưng lại cho biết kết quả có ý nghĩa thực tế hay không.`,
    examples: [
      "This research aims to leverage machine learning to improve stock price prediction and support informed investment decisions related to buying, selling, and holding assets.",
      "Performance was benchmarked against Long Short-Term Memory (LSTM) and XGBoost models.",
      "The fine-tuned transformer regression model achieved lower mean squared error than the benchmark models, although the ensemble and XGBoost models achieved higher average daily returns.",
      "Future work will focus on increasing transformer model capacity, incorporating broader global technical indicators, and filtering out stocks with low predictability.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does an attention mechanism compute for each word in a sentence?",
      choices: [
        "How important every other word is to it",
        "How many letters each other word contains",
        "How often it appears in the training data",
        "How long ago it was added to the sentence",
      ],
      answer: 0,
      explanationVi: "Attention gán trọng số mức độ liên quan của mỗi thành phần với các thành phần khác.",
      evidence: "In machine learning, attention is a method that determines the importance of, or \"attends to\", each component in a sequence relative to the other components in that sequence.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: transformers process the tokens of a sentence one at a time, in order.",
      answer: "false",
      explanationVi: "Transformer xử lý mọi vị trí song song — khác RNN.",
      evidence: "Because transformers do not process tokens one at a time, their computations can be parallelized across sequence positions during training more readily than those of recurrent neural networks like long short-term memory (LSTM).",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Attention (machine learning)",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Attention_(machine_learning)",
        title: "Attention (machine learning) — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1387528036.",
      },
      text: `In machine learning, attention is a method that determines the importance of, or "attends to", each component in a sequence relative to the other components in that sequence. In natural language processing, importance is represented by weights assigned to each word in a sentence. More generally, attention encodes vectors called token embeddings across a fixed-width sequence that can range from tens to millions of tokens in size.

Earlier designs implemented the attention mechanism in a serial recurrent neural network (RNN) language translation system, but a more recent design, namely the transformer, removed the slower sequential RNN and relied more heavily on the faster parallel attention scheme, which has largely replaced RNN in frontier models since BERT, T5 and GPT.

Inspired by ideas about attention in humans, the attention mechanism was developed to address the weaknesses of using information from the hidden layers of recurrent neural networks. Recurrent neural networks favor information contained in words at the end of a sentence and thus deemed more recent, thereby tending to attenuate the significance and associated predictive weight assigned to information earlier in the sentence. Attention allows a token equal access to any part of a sentence directly, rather than only through the previous state.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "What did the transformer remove from earlier attention-based translation systems?",
          choices: [
            "The slower sequential RNN",
            "The parallel attention scheme",
            "The token embeddings",
            "The weights on each word",
          ],
          answer: 0,
          explanationVi: "Transformer bỏ RNN tuần tự, chỉ giữ attention song song.",
          evidence: "but a more recent design, namely the transformer, removed the slower sequential RNN and relied more heavily on the faster parallel attention scheme",
        },
      ],
    },
    {
      id: "r2",
      title: "Transformer (deep learning)",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Transformer_(deep_learning)",
        title: "Transformer (deep learning) — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1386435542. Paper gốc \"Attention Is All You Need\" (arXiv:1706.03762) không có giấy phép mở nên chỉ nhắc tên.",
      },
      text: `In deep learning, the transformer is a family of artificial neural network architectures based on the multi-head attention mechanism, in which input data such as text, images, or audio is converted to a sequence of numerical representations called tokens, and each token is converted into a vector through an embedding layer. At each layer, each token is then contextualized within the scope of the context window with other (unmasked) tokens via a parallel multi-head attention mechanism, allowing the signal for key tokens to be amplified and less important tokens to be diminished. Because self-attention alone is permutation-invariant, transformers inject positional information, typically through positional encodings or learned positional embeddings, so token order can affect the output.

Because transformers do not process tokens one at a time, their computations can be parallelized across sequence positions during training more readily than those of recurrent neural networks like long short-term memory (LSTM). Later variations have been widely adopted for training large language models (LLMs) on large (language) datasets.

The original version of the transformer architecture was proposed in the 2017 paper "Attention Is All You Need" by researchers at Google. The predecessors of transformers were developed as an improvement over previous architectures for machine translation, but have found many applications since. They are used in large-scale natural language processing, computer vision (vision transformers), reinforcement learning, audio, multimodal learning, robotics, and playing chess. It has also led to the development of pre-trained systems, such as generative pre-trained transformers (GPTs).`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "Because self-attention alone is permutation-invariant, transformers inject ____ information so that token order can affect the output.",
          answer: "positional",
          explanationVi: "Không có thông tin vị trí, \"chó cắn người\" và \"người cắn chó\" giống hệt nhau với self-attention.",
          evidence: "Because self-attention alone is permutation-invariant, transformers inject positional information",
        },
      ],
    },
    {
      id: "r3",
      title: "The Transformer decoder",
      level: "C1",
      source: {
        url: "https://d2l.ai/chapter_attention-mechanisms-and-transformers/transformer.html",
        title: "The Transformer Architecture — Dive into Deep Learning",
        author: D2L_AUTHORS,
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích chapter_attention-mechanisms-and-transformers/transformer.md (CC BY-SA 4.0): đoạn về decoder và đoạn Summary; viết \"encoder--decoder\" thành \"encoder–decoder\", bỏ ký hiệu markdown.",
      },
      text: `The Transformer decoder is also a stack of multiple identical layers with residual connections and layer normalizations. As well as the two sublayers described in the encoder, the decoder inserts a third sublayer, known as the encoder–decoder attention, between these two. In the encoder–decoder attention, queries are from the outputs of the decoder's self-attention sublayer, and the keys and values are from the Transformer encoder outputs. In the decoder self-attention, queries, keys, and values are all from the outputs of the previous decoder layer. However, each position in the decoder is allowed only to attend to all positions in the decoder up to that position. This masked attention preserves the autoregressive property, ensuring that the prediction only depends on those output tokens that have been generated.

The Transformer is an instance of the encoder–decoder architecture, though either the encoder or the decoder can be used individually in practice. In the Transformer architecture, multi-head self-attention is used for representing the input sequence and the output sequence, though the decoder has to preserve the autoregressive property via a masked version. Both the residual connections and the layer normalization in the Transformer are important for training a very deep model. The positionwise feed-forward network in the Transformer model transforms the representation at all the sequence positions using the same MLP.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "In the encoder–decoder attention, where do the keys and values come from?",
          choices: [
            "From the Transformer encoder outputs",
            "From the decoder's self-attention sublayer",
            "From the previous decoder layer only",
            "From the positionwise feed-forward network",
          ],
          answer: 0,
          explanationVi: "Query từ decoder; key và value từ encoder. Phương án B là nguồn của query — bẫy đảo vai trò.",
          evidence: "and the keys and values are from the Transformer encoder outputs",
        },
      ],
    },
    {
      id: "r4",
      title: "Pre-training transformers for stock return prediction (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2605.23962",
        title: "From Index to Equity: Pre-Training Transformers for Stock Return Prediction — arXiv:2605.23962",
        author: "Marie Soehl Coolsaet, Roberto Gallardo, Zhen Gao",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn bộ abstract.",
      },
      text: `This research aims to leverage machine learning to improve stock price prediction and support informed investment decisions related to buying, selling, and holding assets. Specifically, this work investigates transformer-based models for stock prediction and examines the impact of pre-training strategies on forecasting performance. A transformer model was first pre-trained on the Toronto Stock Exchange Index (TSX) to predict intra-day return direction and subsequently fine-tuned on individual TSX stocks. The model was further adapted for return-value regression tasks. Performance was benchmarked against Long Short-Term Memory (LSTM) and XGBoost models. Pre-training on the market index improved the binary cross-entropy loss for individual stock prediction from 0.69 to 0.64. The fine-tuned transformer regression model achieved lower mean squared error than the benchmark models, although the ensemble and XGBoost models achieved higher average daily returns. In addition, a practical application was developed to deliver real-time stock predictions for trading support. Future work will focus on increasing transformer model capacity, incorporating broader global technical indicators, and filtering out stocks with low predictability.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What was the transformer pre-trained on before fine-tuning?",
          choices: [
            "The Toronto Stock Exchange Index",
            "A set of individual TSX stocks",
            "A set of global technical indicators",
            "The outputs of LSTM and XGBoost",
          ],
          answer: 0,
          explanationVi: "Pre-train trên chỉ số TSX, rồi fine-tune trên từng cổ phiếu (B là bước sau).",
          evidence: "A transformer model was first pre-trained on the Toronto Stock Exchange Index (TSX) to predict intra-day return direction and subsequently fine-tuned on individual TSX stocks.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Scaled dot-product attention

Mỗi token có ba véc-tơ: **query** $q$ (tôi đang tìm gì), **key** $k$ (tôi chứa gì), **value** $v$ (tôi đưa ra gì).

$$\\text{Attention}(Q, K, V) = \\operatorname{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right) V$$

Chia cho $\\sqrt{d_k}$ để tích vô hướng không quá lớn khi số chiều lớn (softmax sẽ bão hoà).

**Ví dụ có lời giải.** $d_k = 2$, query $q = (1, 0)$; hai token với $k_1 = (1, 0)$, $k_2 = (0, 1)$; $v_1 = (1, 2)$, $v_2 = (3, 4)$.

1. Điểm: $q \\cdot k_1/\\sqrt2 = 0.707$, $q \\cdot k_2/\\sqrt2 = 0$.
2. Softmax: $e^{0.707} \\approx 2.028$, $e^0 = 1$ → trọng số $2.028/3.028 \\approx 0.670$ và $0.330$.
3. Đầu ra $= 0.670\\,(1, 2) + 0.330\\,(3, 4) \\approx (1.66,\\ 2.66)$ — nghiêng về $v_1$ vì key 1 khớp query hơn.

## Các thành phần của Transformer

| Thành phần | Vai trò |
|---|---|
| **Multi-head attention** | chạy $h$ attention song song với các phép chiếu khác nhau, ghép lại — mỗi "đầu" bắt một kiểu quan hệ |
| **Positional encoding** | self-attention không phân biệt thứ tự (permutation-invariant) → cộng thêm thông tin vị trí |
| **Masked attention** (decoder) | vị trí $t$ chỉ nhìn $\\le t$ → giữ tính tự hồi quy, không "nhìn trước" token tương lai |
| **Residual + LayerNorm** | giúp huấn luyện mạng rất sâu |
| **Feed-forward theo vị trí** | cùng một MLP áp cho mọi vị trí |

Encoder-only (BERT), decoder-only (GPT), encoder–decoder (dịch máy) — bài 27.

## So với RNN

| | RNN / LSTM | Transformer |
|---|---|---|
| Bước tuần tự khi train | $O(n)$ | $O(1)$ — song song |
| Đường đi giữa hai vị trí xa | $O(n)$ | $O(1)$ |
| Chi phí attention | — | $O(n^2 d)$, tăng theo bình phương độ dài |

**Đếm tham số.** Một lớp attention với $d = 512$ có 4 ma trận $W_Q, W_K, W_V, W_O$ cỡ $512 \\times 512$: $4 \\times 262\\,144 = 1\\,048\\,576$ trọng số (chưa kể bias).

\`\`\`python
import torch, torch.nn.functional as F
q = torch.tensor([[[1., 0.]]]); k = torch.tensor([[[1., 0.], [0., 1.]]]); v = torch.tensor([[[1., 2.], [3., 4.]]])
F.scaled_dot_product_attention(q, k, v)          # tensor([[[1.6606, 2.6606]]])
F.scaled_dot_product_attention(q, k, v, is_causal=False)
\`\`\`

## Liên hệ dự án VN30F — đọc kết quả trong abstract

Coolsaet et al. báo BCE giảm từ **0.69 xuống 0.64**. Chú ý: $\\ln 2 \\approx 0.693$ là BCE của việc đoán 50/50 — tức mô hình chưa pre-train *không hơn tung đồng xu*. Và câu "although … XGBoost achieved higher average daily returns" cho biết sai số thấp hơn **không** đồng nghĩa với lời nhiều hơn. Với VN30F: pre-train trên chỉ số VN30 rồi fine-tune cho từng mã là ý tưởng đáng thử, nhưng đánh giá bằng lợi nhuận sau phí.`,
    en: `## Scaled dot-product attention

Each token has three vectors: a **query** $q$ (what I am looking for), a **key** $k$ (what I contain), a **value** $v$ (what I give out).

$$\\text{Attention}(Q, K, V) = \\operatorname{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right) V$$

Dividing by $\\sqrt{d_k}$ keeps the dot products from growing too large in high dimensions (which would saturate the softmax).

**Worked example.** $d_k = 2$, query $q = (1, 0)$; two tokens with $k_1 = (1, 0)$, $k_2 = (0, 1)$; $v_1 = (1, 2)$, $v_2 = (3, 4)$.

1. Scores: $q \\cdot k_1/\\sqrt2 = 0.707$, $q \\cdot k_2/\\sqrt2 = 0$.
2. Softmax: $e^{0.707} \\approx 2.028$, $e^0 = 1$ → weights $2.028/3.028 \\approx 0.670$ and $0.330$.
3. Output $= 0.670\\,(1, 2) + 0.330\\,(3, 4) \\approx (1.66,\\ 2.66)$ — leaning towards $v_1$ because key 1 matches the query better.

## The parts of a Transformer

| Part | Role |
|---|---|
| **Multi-head attention** | runs $h$ attentions in parallel with different projections and concatenates them — each "head" captures one kind of relation |
| **Positional encoding** | self-attention ignores order (it is permutation-invariant) → add position information |
| **Masked attention** (decoder) | position $t$ only sees positions $\\le t$ → keeps the model autoregressive, no peeking at future tokens |
| **Residual + LayerNorm** | make very deep networks trainable |
| **Positionwise feed-forward** | the same MLP applied at every position |

Encoder-only (BERT), decoder-only (GPT), encoder–decoder (translation) — lesson 27.

## Compared with RNNs

| | RNN / LSTM | Transformer |
|---|---|---|
| Sequential steps in training | $O(n)$ | $O(1)$ — parallel |
| Path between two distant positions | $O(n)$ | $O(1)$ |
| Attention cost | — | $O(n^2 d)$, quadratic in length |

**Counting parameters.** An attention layer with $d = 512$ has 4 matrices $W_Q, W_K, W_V, W_O$ of size $512 \\times 512$: $4 \\times 262{,}144 = 1{,}048{,}576$ weights (biases excluded).

\`\`\`python
import torch, torch.nn.functional as F
q = torch.tensor([[[1., 0.]]]); k = torch.tensor([[[1., 0.], [0., 1.]]]); v = torch.tensor([[[1., 2.], [3., 4.]]])
F.scaled_dot_product_attention(q, k, v)          # tensor([[[1.6606, 2.6606]]])
F.scaled_dot_product_attention(q, k, v, is_causal=False)
\`\`\`

## Link to the VN30F project — reading the results in an abstract

Coolsaet et al. report the BCE falling from **0.69 to 0.64**. Note: $\\ln 2 \\approx 0.693$ is the BCE of a 50/50 guess — so the model without pre-training was *no better than a coin flip*. And the clause "although … XGBoost achieved higher average daily returns" tells you that a lower error does **not** mean more profit. For VN30F: pre-training on the VN30 index and then fine-tuning per stock is worth trying, but judge it by profit after costs.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "In natural language processing, how is importance represented by attention?",
      choices: [
        "By weights assigned to each word in a sentence",
        "By the position of each word in the sentence",
        "By the number of times each word is repeated",
        "By the hidden state of the last word only",
      ],
      answer: 0,
      explanationVi: "Attention gán trọng số cho từng từ. D là cách RNN \"tóm\" câu — điểm yếu attention khắc phục.",
      evidence: "In natural language processing, importance is represented by weights assigned to each word in a sentence.",
    },
    {
      id: "q2",
      type: "multiple-choice",
      prompt: "Which weakness of RNNs was attention developed to address?",
      choices: [
        "RNNs favour information from words near the end of a sentence",
        "RNNs favour information from words near the start of a sentence",
        "RNNs cannot process any sentence that is longer than ten words",
        "RNNs give every word in a sentence exactly the same weight",
      ],
      answer: 0,
      explanationVi: "RNN ưu tiên thông tin gần cuối (mới hơn), làm mờ thông tin đầu câu. B là bẫy đảo chiều.",
      evidence: "Recurrent neural networks favor information contained in words at the end of a sentence and thus deemed more recent",
    },
    {
      id: "q3",
      type: "true-false-not-given",
      prompt: "The original transformer architecture was proposed in 2017 by researchers at Google.",
      answer: "true",
      explanationVi: "Paper \"Attention Is All You Need\" (2017).",
      evidence: "The original version of the transformer architecture was proposed in the 2017 paper \"Attention Is All You Need\" by researchers at Google.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each component with its purpose.",
      pairs: [
        { term: "positional encoding", definition: "lets token order affect the output" },
        { term: "masked attention", definition: "makes each prediction depend only on tokens already generated" },
        { term: "residual connections and layer normalization", definition: "make training a very deep model possible" },
      ],
      explanationVi: "Ba thành phần giải quyết ba vấn đề khác nhau của Transformer.",
      evidence: "This masked attention preserves the autoregressive property, ensuring that the prediction only depends on those output tokens that have been generated.",
    },
    {
      id: "q5",
      type: "cloze",
      prompt: "In practice, either the encoder or the ____ of the Transformer can be used individually.",
      answer: "decoder",
      explanationVi: "BERT chỉ dùng encoder; GPT chỉ dùng decoder.",
      evidence: "The Transformer is an instance of the encoder–decoder architecture, though either the encoder or the decoder can be used individually in practice.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "In Coolsaet et al., which models achieved higher average daily returns?",
      choices: [
        "The ensemble and XGBoost models",
        "The fine-tuned transformer model",
        "The LSTM and transformer models",
        "The model pre-trained on the index",
      ],
      answer: 0,
      explanationVi: "Transformer có MSE thấp nhất, nhưng ensemble và XGBoost lời nhiều hơn — đọc kỹ mệnh đề \"although\".",
      evidence: "although the ensemble and XGBoost models achieved higher average daily returns",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Pre-training on the market index reduced the binary cross-entropy loss for individual stocks.",
      answer: "true",
      explanationVi: "Từ 0.69 xuống 0.64 (thấp hơn là tốt hơn).",
      evidence: "Pre-training on the market index improved the binary cross-entropy loss for individual stock prediction from 0.69 to 0.64.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "Identify the moves of the Coolsaet et al. abstract: name the aim, the method, one result and one limitation in two or three sentences.",
      answer:
        "The aim is to improve stock prediction with transformers and test the effect of pre-training. The method pre-trains a transformer on the TSX index and fine-tunes it on individual stocks, benchmarking it against LSTM and XGBoost. Pre-training lowered the loss from 0.69 to 0.64, but XGBoost and the ensemble still earned higher average daily returns.",
      explanationVi: "Đủ: mục tiêu, phương pháp, kết quả có số, hạn chế (although).",
      evidence: "Specifically, this work investigates transformer-based models for stock prediction and examines the impact of pre-training strategies on forecasting performance.",
    },
  ],
  glossary: [
    {
      id: "attention",
      term: "attention",
      pos: "noun",
      definitionEn: "Weighting every element of a sequence by its relevance to the current one.",
      meaningVi: "cơ chế chú ý (attention)",
      exampleSentence: "Attention allows a token equal access to any part of a sentence directly, rather than only through the previous state.",
      kind: "technical",
    },
    {
      id: "token",
      term: "token",
      pos: "noun",
      definitionEn: "A unit of input (a word piece, a pixel patch, a time step) turned into a vector.",
      meaningVi: "token (đơn vị đầu vào)",
      exampleSentence:
        "In deep learning, the transformer is a family of artificial neural network architectures based on the multi-head attention mechanism, in which input data such as text, images, or audio is converted to a sequence of numerical representations called tokens, and each token is converted into a vector through an embedding layer.",
      kind: "technical",
    },
    {
      id: "embedding",
      term: "embedding",
      pos: "noun",
      definitionEn: "A learned vector that represents a token.",
      meaningVi: "véc-tơ biểu diễn (embedding)",
      exampleSentence:
        "More generally, attention encodes vectors called token embeddings across a fixed-width sequence that can range from tens to millions of tokens in size.",
      kind: "technical",
    },
    {
      id: "context-window",
      term: "context window",
      pos: "noun",
      definitionEn: "The maximum span of tokens a model can attend to at once.",
      meaningVi: "cửa sổ ngữ cảnh",
      exampleSentence:
        "At each layer, each token is then contextualized within the scope of the context window with other (unmasked) tokens via a parallel multi-head attention mechanism, allowing the signal for key tokens to be amplified and less important tokens to be diminished.",
      kind: "technical",
    },
    {
      id: "multi-head-attention",
      term: "multi-head attention",
      pos: "noun",
      definitionEn: "Several attention operations run in parallel with different projections, then combined.",
      meaningVi: "attention nhiều đầu",
      exampleSentence:
        "In deep learning, the transformer is a family of artificial neural network architectures based on the multi-head attention mechanism, in which input data such as text, images, or audio is converted to a sequence of numerical representations called tokens, and each token is converted into a vector through an embedding layer.",
      kind: "technical",
    },
    {
      id: "self-attention",
      term: "self-attention",
      pos: "noun",
      definitionEn: "Attention where queries, keys and values all come from the same sequence.",
      meaningVi: "tự chú ý",
      exampleSentence:
        "Because self-attention alone is permutation-invariant, transformers inject positional information, typically through positional encodings or learned positional embeddings, so token order can affect the output.",
      kind: "technical",
    },
    {
      id: "permutation-invariant",
      term: "permutation-invariant",
      pos: "adjective",
      definitionEn: "Giving the same result whatever the order of the inputs.",
      meaningVi: "bất biến với hoán vị",
      exampleSentence:
        "Because self-attention alone is permutation-invariant, transformers inject positional information, typically through positional encodings or learned positional embeddings, so token order can affect the output.",
      kind: "technical",
    },
    {
      id: "positional-encoding",
      term: "positional encoding",
      pos: "noun",
      definitionEn: "A vector added to each token to tell the model its position.",
      meaningVi: "mã hoá vị trí",
      exampleSentence:
        "Because self-attention alone is permutation-invariant, transformers inject positional information, typically through positional encodings or learned positional embeddings, so token order can affect the output.",
      kind: "technical",
    },
    {
      id: "autoregressive",
      term: "autoregressive",
      pos: "adjective",
      definitionEn: "Predicting each element from the elements generated before it.",
      meaningVi: "tự hồi quy",
      exampleSentence:
        "This masked attention preserves the autoregressive property, ensuring that the prediction only depends on those output tokens that have been generated.",
      kind: "technical",
    },
    {
      id: "fine-tune",
      term: "fine-tune",
      pos: "verb",
      definitionEn: "To continue training a pre-trained model on a smaller, specific data set.",
      meaningVi: "tinh chỉnh (fine-tune)",
      exampleSentence:
        "A transformer model was first pre-trained on the Toronto Stock Exchange Index (TSX) to predict intra-day return direction and subsequently fine-tuned on individual TSX stocks.",
      kind: "technical",
    },
  ],
};
