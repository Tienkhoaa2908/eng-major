import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";
const D2L_AUTHORS = "Aston Zhang, Zachary C. Lipton, Mu Li, Alexander J. Smola";

export const lesson22: Lesson = {
  id: "recurrent-networks",
  number: 22,
  moduleId: "m4",
  title: { en: "Sequence models: RNN and LSTM", vi: "Mô hình chuỗi: RNN, LSTM" },
  readingSkill: "So sánh – đối lập",
  objectivesVi: [
    "Viết công thức cập nhật trạng thái ẩn của RNN và giải thích gradient triệt tiêu / bùng nổ bằng phép nhân lặp.",
    "Mô tả ba cổng của LSTM và tính tay một bước cập nhật ô nhớ.",
    "So sánh RNN, LSTM, GRU và Transformer về khả năng nhớ xa và tính song song.",
    "Đánh giá phản biện một kết quả \"độ chính xác trên 90%\" khi dự báo giá cổ phiếu.",
  ],
  prerequisites: ["neural-networks-backprop", "optimization-sgd-adam", "ml-problem-framing"],
  readingSkillDetail: {
    explanationVi: `Bài 3 và 15 đã luyện *whereas, unlike, as X as Y*. Bài này tập trung vào **so sánh nhiều mô hình cùng lúc** — kiểu đoạn văn rất hay gặp khi giới thiệu kiến trúc mới.

| Cấu trúc | Chức năng | Ví dụ rút gọn |
|---|---|---|
| **Unlike A, which …, B …** | đối lập, kèm đặc điểm của A | Unlike feedforward networks, which process inputs independently, RNNs … |
| **The key distinction between A and B is that the latter …** | điểm khác cốt lõi; *the latter* = cái sau (B) | … the latter support gating |
| **its advantage over A, B and C** | ưu thế so với nhiều đối thủ | advantage over other RNNs, HMMs … |
| **Nevertheless, A remains relevant where …** | thừa nhận đối thủ mạnh hơn nhưng A vẫn có chỗ đứng | RNNs remain relevant for real-time processing |
| **the former / the latter** | cái trước / cái sau | — |

Mẹo: khi một đoạn so sánh từ 3 mô hình trở lên, kẻ bảng **mô hình × tiêu chí** (nhớ xa, tốc độ, song song). Câu hỏi "which is NOT an advantage of …" sẽ dễ hơn nhiều.`,
    examples: [
      "Unlike feedforward neural networks, which process inputs independently, RNNs utilize recurrent connections, where the output of a neuron at one time step is fed back as input to the network at the next time step.",
      "The key distinction between vanilla RNNs and LSTMs is that the latter support gating of the hidden state.",
      "Its relative insensitivity to gap length is its advantage over other RNNs, hidden Markov models, and other sequence learning methods.",
      "Nevertheless, RNNs remain relevant for applications where computational efficiency, real-time processing, or the inherent sequential nature of data is crucial.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: for which kind of data does the order of the elements matter most?",
      choices: [
        "Sequential data such as text, speech and time series",
        "Tabular data such as a list of customers and their ages",
        "Image data such as photographs of cats and dogs",
        "Categorical data such as the colour of each product",
      ],
      answer: 0,
      explanationVi: "RNN được thiết kế cho dữ liệu chuỗi, nơi thứ tự phần tử quan trọng.",
      evidence: "In artificial neural networks, recurrent neural networks (RNNs) are designed for processing sequential data, such as text, speech, and time series, where the order of elements is important.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: a model that predicts stock prices with over 90% accuracy is certainly useful for trading.",
      answer: "not-given",
      explanationVi: "Bài báo chỉ báo độ chính xác, không nói gì về lợi nhuận giao dịch. Thực tế, độ \"chính xác\" cao khi dự báo mức giá rất dễ đạt mà vô dụng (xem bài giảng).",
      evidence: "The experimental results showed that the LSTM model can predict future stock market prices and returns with over 90% accuracy when trained with a reliable dataset.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Recurrent neural network",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Recurrent_neural_network",
        title: "Recurrent neural network — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1383645247.",
      },
      text: `In artificial neural networks, recurrent neural networks (RNNs) are designed for processing sequential data, such as text, speech, and time series, where the order of elements is important. Unlike feedforward neural networks, which process inputs independently, RNNs utilize recurrent connections, where the output of a neuron at one time step is fed back as input to the network at the next time step. This enables RNNs to capture temporal dependencies and patterns within sequences.

The fundamental building block of RNN is the recurrent unit, which maintains a hidden state—a form of memory that is updated at each time step based on the current input and the previous hidden state. This feedback mechanism allows the network to learn from past inputs and incorporate that knowledge into its current processing. RNNs have been successfully applied to tasks such as unsegmented, connected handwriting recognition, speech recognition, natural language processing, and neural machine translation.

However, traditional RNNs suffer from the vanishing gradient problem, which limits their ability to learn long-range dependencies. This issue was addressed by the development of the long short-term memory (LSTM) architecture in 1997, making it the standard RNN variant for handling long-term dependencies. Later, gated recurrent units (GRUs) were introduced as a more computationally efficient alternative.

In recent years, transformers, which rely on self-attention mechanisms instead of recurrence, have become the dominant architecture for many sequence-processing tasks, particularly in natural language processing, due to their superior handling of long-range dependencies and greater parallelizability. Nevertheless, RNNs remain relevant for applications where computational efficiency, real-time processing, or the inherent sequential nature of data is crucial.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "What is the hidden state updated from at each time step?",
          choices: [
            "The current input and the previous hidden state",
            "The current input and the next hidden state",
            "The previous output and the training labels",
            "The whole sequence processed all at once",
          ],
          answer: 0,
          explanationVi: "h_t phụ thuộc x_t và h_{t−1}. Phương án B đảo thời gian; D là cách Transformer xử lý.",
          evidence: "which maintains a hidden state—a form of memory that is updated at each time step based on the current input and the previous hidden state",
        },
      ],
    },
    {
      id: "r2",
      title: "Long short-term memory",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Long_short-term_memory",
        title: "Long short-term memory — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Hai đoạn đầu phần mở đầu, revision 1388451588.",
      },
      text: `Long short-term memory (LSTM) is a type of recurrent neural network (RNN) aimed at mitigating the vanishing gradient problem commonly encountered by traditional RNNs. Its relative insensitivity to gap length is its advantage over other RNNs, hidden Markov models, and other sequence learning methods. It aims to provide a short-term memory for RNN that can last thousands of timesteps (thus "long short-term memory"). The name is made in analogy with long-term memory and short-term memory and their relationship, studied by cognitive psychologists since the early 20th century.

An LSTM unit is typically composed of a cell and three gates: a forget gate, an input gate and an output gate. The cell remembers values over arbitrary time intervals, and the gates regulate the flow of information into and out of the cell. Forget gates decide what information to discard from the previous state, by mapping the previous state and the current input to a value between 0 and 1. A (rounded) value of 1 signifies retention of the information, and a value of 0 represents discarding. Input gates decide which pieces of new information to store in the current cell state, using the same system as forget gates. Output gates control which pieces of information in the current cell state to output, by assigning a value from 0 to 1 to the information, considering the previous and current states. Selectively outputting relevant information from the current state allows the LSTM network to maintain useful, long-term dependencies to make predictions, both in current and future time-steps.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "A forget-gate value of 1 means that the information is discarded.",
          answer: "false",
          explanationVi: "Ngược lại: 1 = giữ lại, 0 = bỏ đi.",
          evidence: "A (rounded) value of 1 signifies retention of the information, and a value of 0 represents discarding.",
        },
      ],
    },
    {
      id: "r3",
      title: "Why gating helps",
      level: "C1",
      source: {
        url: "https://d2l.ai/chapter_recurrent-modern/lstm.html",
        title: "Long Short-Term Memory (LSTM) — Dive into Deep Learning",
        author: D2L_AUTHORS,
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích chapter_recurrent-modern/lstm.md (CC BY-SA 4.0): đoạn giải thích tên gọi, ba câu đầu đoạn \"key distinction\" và đoạn Summary (giữ nguyên lỗi chính tả \"Tranformers\" của nguồn); bỏ ký hiệu markdown.",
      },
      text: `The term "long short-term memory" comes from the following intuition. Simple recurrent neural networks have long-term memory in the form of weights. The weights change slowly during training, encoding general knowledge about the data. They also have short-term memory in the form of ephemeral activations, which pass from each node to successive nodes. The LSTM model introduces an intermediate type of storage via the memory cell.

The key distinction between vanilla RNNs and LSTMs is that the latter support gating of the hidden state. This means that we have dedicated mechanisms for when a hidden state should be updated and also for when it should be reset. These mechanisms are learned and they address the concerns listed above.

While LSTMs were published in 1997, they rose to great prominence with some victories in prediction competitions in the mid-2000s, and became the dominant models for sequence learning from 2011 until the rise of Transformer models, starting in 2017. Even Tranformers owe some of their key ideas to architecture design innovations introduced by the LSTM.

LSTMs have three types of gates: input gates, forget gates, and output gates that control the flow of information. The hidden layer output of LSTM includes the hidden state and the memory cell internal state. Only the hidden state is passed into the output layer while the memory cell internal state remains entirely internal. LSTMs can alleviate vanishing and exploding gradients.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "In simple RNNs, where is the long-term memory stored?",
          choices: [
            "In the weights, which change slowly during training",
            "In the activations, which pass from node to node",
            "In the memory cell, which stays entirely internal",
            "In the output layer, which receives the hidden state",
          ],
          answer: 0,
          explanationVi: "Trọng số = trí nhớ dài hạn; activation = trí nhớ ngắn hạn; ô nhớ là thứ LSTM thêm vào ở giữa.",
          evidence: "Simple recurrent neural networks have long-term memory in the form of weights.",
        },
      ],
    },
    {
      id: "r4",
      title: "Forecasting Nigerian stock returns with LSTM (abstract excerpt)",
      level: "B2",
      source: {
        url: "https://arxiv.org/abs/2507.01964",
        title: "Forecasting Nigerian Equity Stock Returns Using Long Short-Term Memory Technique — arXiv:2507.01964",
        author: "Adebola K. Ojo, Ifechukwude Jude Okafor",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 3–8 của abstract.",
      },
      text: `To address this issue, a study was conducted using a Long Short-term Memory (LSTM) model to predict future stock market movements. The study used a historical dataset from the Nigerian Stock Exchange (NSE), which was cleaned and normalized to design the LSTM model. The model was evaluated using performance metrics and compared with other deep learning models like Artificial and Convolutional Neural Networks (CNN). The experimental results showed that the LSTM model can predict future stock market prices and returns with over 90% accuracy when trained with a reliable dataset. The study concludes that LSTM models can be useful in predicting financial time-series-related problems if well-trained. Future studies should explore combining LSTM models with other deep learning techniques like CNN to create hybrid models that mitigate the risks associated with relying on a single model for future equity stock predictions.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What do the authors suggest for future studies?",
          choices: [
            "Combining LSTM with other deep learning techniques such as CNN",
            "Replacing LSTM entirely with artificial neural networks",
            "Using data from stock exchanges other than the NSE only",
            "Testing the model without cleaning or normalizing the data",
          ],
          answer: 0,
          explanationVi: "Họ đề xuất mô hình lai (hybrid) để giảm rủi ro phụ thuộc một mô hình.",
          evidence: "Future studies should explore combining LSTM models with other deep learning techniques like CNN to create hybrid models",
        },
      ],
    },
  ],
  lecture: {
    vi: `## RNN: trạng thái ẩn mang trí nhớ

$$h_t = \\tanh(W_h h_{t-1} + W_x x_t + b), \\qquad \\hat y_t = W_y h_t$$

Cùng một bộ trọng số dùng cho mọi bước thời gian (giống chia sẻ trọng số của CNN, nhưng theo thời gian).

**Vì sao gradient triệt tiêu / bùng nổ.** Lan truyền ngược qua $T$ bước nhân gradient với (xấp xỉ) cùng một hệ số $T$ lần:

- hệ số $0.9$: $0.9^{50} \\approx 0.005$ → tín hiệu từ 50 bước trước gần như biến mất;
- hệ số $1.1$: $1.1^{50} \\approx 117$ → bùng nổ (chữa bằng *gradient clipping*).

## LSTM: ô nhớ có cổng

$$f_t, i_t, o_t = \\sigma(\\cdot),\\quad g_t = \\tanh(\\cdot),\\quad c_t = f_t \\odot c_{t-1} + i_t \\odot g_t,\\quad h_t = o_t \\odot \\tanh(c_t)$$

| Cổng | Câu hỏi nó trả lời |
|---|---|
| forget $f$ | giữ bao nhiêu phần ô nhớ cũ? |
| input $i$ | ghi bao nhiêu thông tin mới $g$? |
| output $o$ | xuất bao nhiêu ra trạng thái ẩn? |

**Ví dụ có lời giải.** $c_{t-1} = 1.0$, $f = 0.9$, $i = 0.2$, $g = 0.5$, $o = 0.6$:

1. $c_t = 0.9 \\times 1.0 + 0.2 \\times 0.5 = 1.0$
2. $h_t = 0.6 \\times \\tanh(1.0) = 0.6 \\times 0.762 \\approx 0.457$

Ô nhớ cập nhật bằng **phép cộng**; nếu cổng quên ≈ 0.99 thì sau 50 bước vẫn giữ $0.99^{50} \\approx 0.61$ thông tin — so với $0.005$ ở RNN thường.

## So sánh

| | RNN | LSTM / GRU | Transformer (bài 23) |
|---|---|---|---|
| Nhớ xa | kém | tốt | rất tốt |
| Song song khi train | không | không | có |
| Chi phí suy luận theo bước | thấp | thấp | tăng theo độ dài ngữ cảnh |

\`\`\`python
import torch, torch.nn as nn
lstm = nn.LSTM(input_size=5, hidden_size=32, batch_first=True)   # 5 đặc trưng OHLCV
x = torch.randn(64, 60, 5)              # 64 mẫu, cửa sổ 60 phiên
out, (h, c) = lstm(x)                   # out: (64, 60, 32); h, c: (1, 64, 32)
pred = nn.Linear(32, 1)(h[-1])          # dự báo lợi suất phiên kế tiếp
\`\`\`

## Đọc phản biện: "độ chính xác trên 90%"

Dự báo **mức giá** ngày mai bằng giá hôm nay đã cho sai số rất nhỏ so với mức giá — nên "độ chính xác" kiểu $1 - \\text{MAPE}$ trên 90% gần như mặc định, dù mô hình **không dự báo được hướng đi**. Trước khi tin, hãy hỏi: dự báo giá hay lợi suất? so với baseline "giá hôm qua" chưa? có chia tập theo thời gian, chuẩn hoá trên toàn bộ dữ liệu không (bài 12)? có lợi nhuận sau phí không?

## Liên hệ dự án VN30F

Với VN30F, dự báo **lợi suất** hoặc **hướng** chứ không phải mức giá; so LSTM với hồi quy logistic và mô hình tuyến tính trên đặc trưng tốt (Kang, bài 11). LSTM thường không thắng nếu tín hiệu yếu.`,
    en: `## RNN: the hidden state carries memory

$$h_t = \\tanh(W_h h_{t-1} + W_x x_t + b), \\qquad \\hat y_t = W_y h_t$$

The same weights are used at every time step (like a CNN's weight sharing, but over time).

**Why gradients vanish or explode.** Backpropagating through $T$ steps multiplies the gradient by (roughly) the same factor $T$ times:

- factor $0.9$: $0.9^{50} \\approx 0.005$ → the signal from 50 steps back almost disappears;
- factor $1.1$: $1.1^{50} \\approx 117$ → it explodes (fixed with *gradient clipping*).

## LSTM: a memory cell with gates

$$f_t, i_t, o_t = \\sigma(\\cdot),\\quad g_t = \\tanh(\\cdot),\\quad c_t = f_t \\odot c_{t-1} + i_t \\odot g_t,\\quad h_t = o_t \\odot \\tanh(c_t)$$

| Gate | The question it answers |
|---|---|
| forget $f$ | how much of the old cell to keep? |
| input $i$ | how much new information $g$ to write? |
| output $o$ | how much to expose as the hidden state? |

**Worked example.** $c_{t-1} = 1.0$, $f = 0.9$, $i = 0.2$, $g = 0.5$, $o = 0.6$:

1. $c_t = 0.9 \\times 1.0 + 0.2 \\times 0.5 = 1.0$
2. $h_t = 0.6 \\times \\tanh(1.0) = 0.6 \\times 0.762 \\approx 0.457$

The cell is updated by **addition**; with a forget gate of about 0.99, after 50 steps it still keeps $0.99^{50} \\approx 0.61$ of the information — versus $0.005$ in a plain RNN.

## Comparison

| | RNN | LSTM / GRU | Transformer (lesson 23) |
|---|---|---|---|
| Long-range memory | poor | good | very good |
| Parallel training | no | no | yes |
| Inference cost per step | low | low | grows with context length |

\`\`\`python
import torch, torch.nn as nn
lstm = nn.LSTM(input_size=5, hidden_size=32, batch_first=True)   # 5 OHLCV features
x = torch.randn(64, 60, 5)              # 64 samples, 60-session windows
out, (h, c) = lstm(x)                   # out: (64, 60, 32); h, c: (1, 64, 32)
pred = nn.Linear(32, 1)(h[-1])          # predict the next session's return
\`\`\`

## Critical reading: "over 90% accuracy"

Predicting tomorrow's **price level** with today's price already gives an error that is tiny relative to the price — so an "accuracy" such as $1 - \\text{MAPE}$ above 90% is almost automatic, even when the model **cannot predict direction**. Before believing it, ask: are they predicting prices or returns? did they compare with the "yesterday's price" baseline? did they split by time, and did they normalize on all the data (lesson 12)? is there profit after costs?

## Link to the VN30F project

For VN30F, predict **returns** or **direction**, not price levels; compare an LSTM with logistic regression and with a linear model on good features (Kang, lesson 11). An LSTM often does not win when the signal is weak.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "How do RNNs differ from feedforward neural networks?",
      choices: [
        "The output at one time step is fed back as input at the next",
        "The inputs are processed independently of one another, in any order at all",
        "The signals travel only from the input layer to the output layer, never back",
        "The same weights are shared across all of the positions in an input image",
      ],
      answer: 0,
      explanationVi: "Kết nối hồi quy (recurrent) đưa đầu ra quay lại làm đầu vào. B và C mô tả mạng truyền thẳng; D là CNN.",
      evidence: "RNNs utilize recurrent connections, where the output of a neuron at one time step is fed back as input to the network at the next time step",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "GRUs were introduced as a more computationally efficient alternative to LSTMs.",
      answer: "true",
      explanationVi: "GRU gọn hơn LSTM (ít cổng hơn).",
      evidence: "Later, gated recurrent units (GRUs) were introduced as a more computationally efficient alternative.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "An LSTM unit is typically composed of a cell and three gates: a forget gate, an input gate and an ____ gate.",
      answer: "output",
      explanationVi: "Ba cổng: quên, vào, ra.",
      evidence: "An LSTM unit is typically composed of a cell and three gates: a forget gate, an input gate and an output gate.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each LSTM gate with its job.",
      pairs: [
        { term: "forget gate", definition: "decides what information to discard from the previous state" },
        { term: "input gate", definition: "decides which new information to store in the cell" },
        { term: "output gate", definition: "controls which information in the cell to output" },
      ],
      explanationVi: "Mỗi cổng là một giá trị 0–1 nhân với dòng thông tin.",
      evidence: "Forget gates decide what information to discard from the previous state, by mapping the previous state and the current input to a value between 0 and 1.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "Why have transformers become dominant for many sequence-processing tasks?",
      choices: [
        "They handle long-range dependencies better and parallelize more easily",
        "They use less memory and need no training data for language tasks",
        "They process one token at a time, strictly in the original order",
        "They rely on simpler gates that decide what to forget and store",
      ],
      answer: 0,
      explanationVi: "Hai lý do nêu trong bài: xử lý phụ thuộc xa tốt hơn, song song hoá tốt hơn. C là đặc điểm của RNN; D là LSTM.",
      evidence: "due to their superior handling of long-range dependencies and greater parallelizability",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "When were LSTMs the dominant models for sequence learning?",
      choices: [
        "From 2011 until the rise of Transformers in 2017",
        "From 1997, as soon as LSTMs were first published",
        "From the mid-2000s until the year 2011",
        "From 2017, after Transformers were introduced",
      ],
      answer: 0,
      explanationVi: "Công bố 1997, nổi bật giữa thập niên 2000, thống trị 2011–2017. Các phương án khác đều dùng mốc năm có trong bài nhưng ghép sai.",
      evidence: "and became the dominant models for sequence learning from 2011 until the rise of Transformer models, starting in 2017",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Ojo and Okafor conclude that relying on a single LSTM model is sufficient for equity predictions.",
      answer: "false",
      explanationVi: "Họ đề xuất mô hình lai để giảm rủi ro phụ thuộc một mô hình duy nhất.",
      evidence:
        "Future studies should explore combining LSTM models with other deep learning techniques like CNN to create hybrid models that mitigate the risks associated with relying on a single model for future equity stock predictions.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain why a reported \"over 90% accuracy\" for stock price prediction should be checked carefully.",
      answer:
        "Predicting price levels is easy because tomorrow's price is close to today's, so a high accuracy can come from a naive baseline and says nothing about direction or profit. One must check whether returns were predicted, how the data were split and normalized, and whether the model beats a simple baseline after costs.",
      explanationVi: "Ý chính: mức giá dễ đoán → cần baseline, chia theo thời gian, lợi suất/hướng, lợi nhuận sau phí.",
      evidence: "The experimental results showed that the LSTM model can predict future stock market prices and returns with over 90% accuracy when trained with a reliable dataset.",
    },
  ],
  glossary: [
    {
      id: "recurrent-connection",
      term: "recurrent connection",
      pos: "noun",
      definitionEn: "A link that feeds a unit's output back as input at the next time step.",
      meaningVi: "kết nối hồi quy",
      exampleSentence:
        "Unlike feedforward neural networks, which process inputs independently, RNNs utilize recurrent connections, where the output of a neuron at one time step is fed back as input to the network at the next time step.",
      kind: "technical",
    },
    {
      id: "hidden-state",
      term: "hidden state",
      pos: "noun",
      definitionEn: "The internal vector an RNN carries from one time step to the next.",
      meaningVi: "trạng thái ẩn",
      exampleSentence:
        "The fundamental building block of RNN is the recurrent unit, which maintains a hidden state—a form of memory that is updated at each time step based on the current input and the previous hidden state.",
      kind: "technical",
    },
    {
      id: "temporal-dependency",
      term: "temporal dependency",
      pos: "noun",
      definitionEn: "A relationship between values at different points in time.",
      meaningVi: "phụ thuộc theo thời gian",
      exampleSentence: "This enables RNNs to capture temporal dependencies and patterns within sequences.",
      kind: "technical",
    },
    {
      id: "long-range-dependency",
      term: "long-range dependency",
      pos: "noun",
      definitionEn: "A link between elements that are far apart in a sequence.",
      meaningVi: "phụ thuộc xa",
      exampleSentence: "However, traditional RNNs suffer from the vanishing gradient problem, which limits their ability to learn long-range dependencies.",
      kind: "technical",
    },
    {
      id: "forget-gate",
      term: "forget gate",
      pos: "noun",
      definitionEn: "The LSTM gate that decides how much of the old cell state to keep.",
      meaningVi: "cổng quên",
      exampleSentence:
        "Forget gates decide what information to discard from the previous state, by mapping the previous state and the current input to a value between 0 and 1.",
      kind: "technical",
    },
    {
      id: "memory-cell",
      term: "memory cell",
      pos: "noun",
      definitionEn: "The LSTM's internal storage, updated by addition and controlled by gates.",
      meaningVi: "ô nhớ",
      exampleSentence: "The LSTM model introduces an intermediate type of storage via the memory cell.",
      kind: "technical",
    },
    {
      id: "gating",
      term: "gating",
      pos: "noun",
      definitionEn: "Controlling the flow of information with learned values between 0 and 1.",
      meaningVi: "cơ chế cổng",
      exampleSentence: "The key distinction between vanilla RNNs and LSTMs is that the latter support gating of the hidden state.",
      kind: "technical",
    },
    {
      id: "parallelizability",
      term: "parallelizability",
      pos: "noun",
      definitionEn: "How easily a computation can be split to run at the same time on many processors.",
      meaningVi: "khả năng song song hoá",
      exampleSentence:
        "In recent years, transformers, which rely on self-attention mechanisms instead of recurrence, have become the dominant architecture for many sequence-processing tasks, particularly in natural language processing, due to their superior handling of long-range dependencies and greater parallelizability.",
      kind: "technical",
    },
    {
      id: "ephemeral",
      term: "ephemeral",
      pos: "adjective",
      definitionEn: "Lasting only a very short time.",
      meaningVi: "chóng tàn, tạm thời",
      exampleSentence: "They also have short-term memory in the form of ephemeral activations, which pass from each node to successive nodes.",
      kind: "academic",
    },
    {
      id: "alleviate",
      term: "alleviate",
      pos: "verb",
      definitionEn: "To make a problem less severe.",
      meaningVi: "làm giảm nhẹ",
      exampleSentence: "LSTMs can alleviate vanishing and exploding gradients.",
      kind: "academic",
    },
  ],
};
