import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";
const D2L_AUTHORS = "Aston Zhang, Zachary C. Lipton, Mu Li, Alexander J. Smola";

export const lesson21: Lesson = {
  id: "convolutional-networks",
  number: 21,
  moduleId: "m4",
  title: { en: "Convolutional neural networks", vi: "Mạng tích chập (CNN)" },
  readingSkill: "Danh từ hoá",
  objectivesVi: [
    "Giải thích hai nguyên lý của CNN: bất biến tịnh tiến và tính cục bộ; vì sao chia sẻ trọng số giảm số tham số.",
    "Tính tay phép tích chập 1 chiều và kích thước đầu ra theo kernel, padding, stride.",
    "So sánh số tham số của lớp kết nối đầy đủ với lớp tích chập.",
    "Đọc câu danh từ hoá dài: tìm danh từ trung tâm và động từ chính.",
  ],
  prerequisites: ["neural-networks-backprop", "deep-learning-regularization"],
  readingSkillDetail: {
    explanationVi: `Văn bản học thuật hay **danh từ hoá**: biến hành động thành danh từ (*regularize → regularization*, *organize → organization*, *predict → predictability*). Câu ngắn lại về số mệnh đề nhưng **cụm danh từ dài** ra.

| Động từ / tính từ | Danh từ hoá | Trong bài |
|---|---|---|
| regularize | regularization | the regularization that comes from using shared weights |
| organize | organization | the organization of the animal visual cortex |
| predict(able) | predictability | the predictability is concentrated among … |
| connect | connectivity | the connectivity pattern between neurons |
| penalize, trim | penalizing, trimming (V-ing làm danh từ) | penalizing parameters … or trimming connectivity |

Cách đọc: (1) tìm **động từ chính** của câu (*are prevented*, *resembles*, *is concentrated*); (2) tìm **danh từ trung tâm** của mỗi cụm (*regularization*, *pattern*, *organization*); (3) "mở" danh từ thành câu: *the regularization that comes from using shared weights* → "dùng chung trọng số thì mô hình được chính quy hoá".`,
    examples: [
      "Vanishing gradients and exploding gradients, seen during backpropagation in earlier neural networks, are prevented by the regularization that comes from using shared weights over fewer connections.",
      "Convolutional networks were inspired by biological processes in that the connectivity pattern between neurons resembles the organization of the animal visual cortex.",
      "The predictability is concentrated among stocks with greater limits to arbitrage.",
      "Typical ways of regularization, or preventing overfitting, include: penalizing parameters during training (such as weight decay) or trimming connectivity (skipped connections, dropout, etc.)",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: in which area have CNNs been the de-facto standard?",
      choices: [
        "Computer vision and image processing",
        "Tabular data and spreadsheets",
        "Database queries and indexing",
        "Accounting and auditing reports",
      ],
      answer: 0,
      explanationVi: "CNN là chuẩn mặc định cho thị giác máy tính, gần đây mới bị Transformer thay thế ở một số trường hợp.",
      evidence: "CNNs are the de-facto standard in deep learning-based approaches to computer vision and image processing",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: a CNN should recognize an object wherever it appears in an image.",
      answer: "true",
      explanationVi: "Đó là nguyên lý bất biến tịnh tiến: cùng một mảnh ảnh, ở đâu cũng phản ứng như nhau.",
      evidence: "In the earliest layers, our network should respond similarly to the same patch, regardless of where it appears in the image.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Convolutional neural network",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Convolutional_neural_network",
        title: "Convolutional neural network — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích phần mở đầu, revision 1385764536: đoạn 1–2, đoạn về kết nối đầy đủ, đoạn về vỏ não thị giác và hai câu đầu đoạn tiền xử lý; lược danh sách ứng dụng.",
      },
      text: `A convolutional neural network (CNN) is a type of feedforward neural network that learns features via filter (or kernel) optimization. This type of deep learning network has been applied to process and make predictions from many different types of data including text, images and audio. CNNs are the de-facto standard in deep learning-based approaches to computer vision and image processing, and have only recently been replaced—in some cases—by newer architectures such as the transformer.

Vanishing gradients and exploding gradients, seen during backpropagation in earlier neural networks, are prevented by the regularization that comes from using shared weights over fewer connections. For example, for each neuron in the fully-connected layer, 10,000 weights would be required for processing an image sized 100 × 100 pixels. However, applying cascaded convolution (or cross-correlation) kernels, only 25 weights for each convolutional layer are required to process 5x5-sized tiles. Higher-layer features are extracted from wider context windows, compared to lower-layer features.

Feedforward neural networks are usually fully connected networks, that is, each neuron in one layer is connected to all neurons in the next layer. The "full connectivity" of these networks makes them prone to overfitting data. Typical ways of regularization, or preventing overfitting, include: penalizing parameters during training (such as weight decay) or trimming connectivity (skipped connections, dropout, etc.) Robust datasets also increase the probability that CNNs will learn the generalized principles that characterize a given dataset rather than the biases of a poorly-populated set.

Convolutional networks were inspired by biological processes in that the connectivity pattern between neurons resembles the organization of the animal visual cortex. Individual cortical neurons respond to stimuli only in a restricted region of the visual field known as the receptive field. The receptive fields of different neurons partially overlap such that they cover the entire visual field.

CNNs use relatively little pre-processing compared to other image classification algorithms. This means that the network learns to optimize the filters (or kernels) through automated learning, whereas in traditional algorithms these filters are hand-engineered.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "How many weights does a fully-connected neuron need for a 100 × 100 pixel image?",
          choices: ["10,000", "25", "100", "5,000"],
          answer: 0,
          explanationVi: "100 × 100 = 10 000 trọng số cho mỗi nơ-ron; kernel 5×5 chỉ cần 25.",
          evidence: "For example, for each neuron in the fully-connected layer, 10,000 weights would be required for processing an image sized 100 × 100 pixels.",
        },
      ],
    },
    {
      id: "r2",
      title: "From fully connected layers to convolutions",
      level: "C1",
      source: {
        url: "https://d2l.ai/chapter_convolutional-neural-networks/why-conv.html",
        title: "From Fully Connected Layers to Convolutions — Dive into Deep Learning",
        author: D2L_AUTHORS,
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích chapter_convolutional-neural-networks/why-conv.md (CC BY-SA 4.0): đoạn ví dụ ảnh một megapixel (viết 10^6 × 10^3 = 10^9 thay công thức LaTeX), danh sách ba nguyên lý (lược câu dẫn) và hai câu trong đoạn kết; bỏ ký hiệu markdown.",
      },
      text: `For instance, let's return to our running example of distinguishing cats from dogs. Say that we do a thorough job in data collection, collecting an annotated dataset of one-megapixel photographs. This means that each input to the network has one million dimensions. Even an aggressive reduction to one thousand hidden dimensions would require a fully connected layer characterized by 10^6 × 10^3 = 10^9 parameters. Unless we have lots of GPUs, a talent for distributed optimization, and an extraordinary amount of patience, learning the parameters of this network may turn out to be infeasible.

1. In the earliest layers, our network should respond similarly to the same patch, regardless of where it appears in the image. This principle is called translation invariance (or translation equivariance).
2. The earliest layers of the network should focus on local regions, without regard for the contents of the image in distant regions. This is the locality principle. Eventually, these local representations can be aggregated to make predictions at the whole image level.
3. As we proceed, deeper layers should be able to capture longer-range features of the image, in a way similar to higher level vision in nature.

In particular, translation invariance in images implies that all patches of an image will be treated in the same manner. Locality means that only a small neighborhood of pixels will be used to compute the corresponding hidden representations.`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "The principle that early layers focus on local regions, without regard for distant regions, is called the ____ principle.",
          answer: "locality",
          explanationVi: "Cục bộ: mỗi nơ-ron chỉ nhìn một vùng nhỏ.",
          evidence: "This is the locality principle.",
        },
      ],
    },
    {
      id: "r3",
      title: "Do similar price charts predict similar returns? (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2611.23723",
        title: "When Price Charts Rhyme: Historical Visual Retrieval for Stock Return Prediction — arXiv:2611.23723",
        author: "Hui Chen, Haoyu Liu, Ke Wu, Dexin Zhou",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Bốn câu đầu của abstract.",
      },
      text: `We study whether visually similar price histories predict similar future returns, using a vision model to retrieve each stock's most similar charts from three decades of U.S. price histories. A representation pretrained only on natural images already retrieves neighbors whose realized returns predict the cross-section of stock returns. Aligning the representation with subsequent returns more than doubles the strategy's Sharpe ratio and outperforms a convolutional neural network trained directly on chart images. The predictability is concentrated among stocks with greater limits to arbitrage.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "What was the representation originally pretrained on?",
          choices: [
            "Natural images only",
            "U.S. stock price charts",
            "Order imbalance data",
            "Subsequent stock returns",
          ],
          answer: 0,
          explanationVi: "Mô hình tiền huấn luyện trên ảnh tự nhiên, rồi mới được \"căn chỉnh\" theo lợi suất.",
          evidence: "A representation pretrained only on natural images already retrieves neighbors whose realized returns predict the cross-section of stock returns.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Vì sao không dùng MLP cho ảnh

Ảnh 1 megapixel → $10^6$ đầu vào; lớp ẩn 1 000 nơ-ron cần $10^6 \\times 10^3 = 10^9$ tham số. Quá nhiều để học và dễ overfit. CNN tận dụng cấu trúc của ảnh bằng hai nguyên lý:

| Nguyên lý | Ý nghĩa | Hệ quả kỹ thuật |
|---|---|---|
| **Bất biến tịnh tiến** | cùng một mẫu hình, ở đâu cũng xử lý như nhau | **chia sẻ trọng số**: một kernel trượt khắp ảnh |
| **Tính cục bộ** | lớp đầu chỉ nhìn vùng lân cận nhỏ | kernel nhỏ (3×3, 5×5) |

Lớp sâu hơn có **vùng tiếp nhận** rộng hơn → bắt được đặc trưng tầm xa (cạnh → hoa văn → vật thể).

## Phép tích chập (cross-correlation)

$$y_i = \\sum_{k=0}^{K-1} w_k\\, x_{i+k}$$

**Ví dụ có lời giải 1 (1 chiều).** Chuỗi giá $x = (1, 2, 3, 4, 5)$, kernel $w = (1, 0, -1)$:

- $y_0 = 1 \\cdot 1 + 0 \\cdot 2 - 1 \\cdot 3 = -2$
- $y_1 = 2 - 4 = -2$, $y_2 = 3 - 5 = -2$

Đầu ra $(-2, -2, -2)$: kernel này đo **độ dốc** (âm của chênh lệch 2 bước) — một bộ phát hiện xu hướng. CNN tự học các kernel như vậy thay vì ta tự thiết kế.

**Kích thước đầu ra:** $\\text{out} = \\dfrac{n - k + 2p}{s} + 1$. Ảnh $32 \\times 32$, kernel $5$, padding $0$, stride $1$ → $(32 - 5)/1 + 1 = 28$. Với padding $2$: $(32 - 5 + 4) + 1 = 32$ (giữ nguyên kích thước).

**Ví dụ có lời giải 2 (đếm tham số).** Lớp tích chập 3 kênh vào, 16 kênh ra, kernel $3 \\times 3$: $3 \\times 3 \\times 3 \\times 16 + 16 = 448$ tham số — **không phụ thuộc kích thước ảnh**. Lớp kết nối đầy đủ từ ảnh $32 \\times 32 \\times 3$ sang 16 nơ-ron: $3072 \\times 16 + 16 = 49\\,168$.

**Pooling** (max/average) thu nhỏ bản đồ đặc trưng, tăng vùng tiếp nhận và bớt nhạy với dịch chuyển nhỏ.

\`\`\`python
import torch, torch.nn as nn
x = torch.tensor([[[1., 2., 3., 4., 5.]]])            # (batch, kênh, độ dài)
conv = nn.Conv1d(1, 1, kernel_size=3, bias=False)
conv.weight.data = torch.tensor([[[1., 0., -1.]]])
conv(x)                                                # tensor([[[-2., -2., -2.]]])

cnn = nn.Sequential(nn.Conv1d(5, 16, 5), nn.ReLU(), nn.MaxPool1d(2),
                    nn.Conv1d(16, 32, 5), nn.ReLU(), nn.AdaptiveAvgPool1d(1),
                    nn.Flatten(), nn.Linear(32, 1))   # 5 kênh = OHLCV
\`\`\`

## Liên hệ dự án VN30F

Hai cách dùng CNN trong quant: (1) **Conv1d** trên cửa sổ OHLCV (5 kênh × 60 phiên) — kernel học các mẫu hình ngắn hạn; (2) **ảnh biểu đồ giá** như Chen et al., nơi tín hiệu tập trung ở cổ phiếu khó arbitrage. Bất biến tịnh tiến theo thời gian là giả định hợp lý cho mẫu hình giá, nhưng nhớ kiểm định walk-forward.`,
    en: `## Why not use an MLP for images

A 1-megapixel image → $10^6$ inputs; a hidden layer of 1,000 neurons needs $10^6 \\times 10^3 = 10^9$ parameters. Far too many to learn, and easy to overfit. A CNN exploits the structure of images through two principles:

| Principle | Meaning | Technical consequence |
|---|---|---|
| **Translation invariance** | the same pattern is treated the same wherever it is | **weight sharing**: one kernel slides across the image |
| **Locality** | early layers only look at a small neighbourhood | small kernels (3×3, 5×5) |

Deeper layers have wider **receptive fields** → they capture longer-range features (edges → textures → objects).

## The convolution (cross-correlation)

$$y_i = \\sum_{k=0}^{K-1} w_k\\, x_{i+k}$$

**Worked example 1 (1-D).** Price series $x = (1, 2, 3, 4, 5)$, kernel $w = (1, 0, -1)$:

- $y_0 = 1 \\cdot 1 + 0 \\cdot 2 - 1 \\cdot 3 = -2$
- $y_1 = 2 - 4 = -2$, $y_2 = 3 - 5 = -2$

Output $(-2, -2, -2)$: this kernel measures the **slope** (minus the 2-step difference) — a trend detector. A CNN learns such kernels instead of us designing them.

**Output size:** $\\text{out} = \\dfrac{n - k + 2p}{s} + 1$. A $32 \\times 32$ image, kernel $5$, padding $0$, stride $1$ → $(32 - 5)/1 + 1 = 28$. With padding $2$: $(32 - 5 + 4) + 1 = 32$ (same size).

**Worked example 2 (counting parameters).** A convolutional layer with 3 input channels, 16 output channels and $3 \\times 3$ kernels: $3 \\times 3 \\times 3 \\times 16 + 16 = 448$ parameters — **independent of the image size**. A fully connected layer from a $32 \\times 32 \\times 3$ image to 16 neurons: $3072 \\times 16 + 16 = 49{,}168$.

**Pooling** (max/average) shrinks the feature maps, widens the receptive field and reduces sensitivity to small shifts.

\`\`\`python
import torch, torch.nn as nn
x = torch.tensor([[[1., 2., 3., 4., 5.]]])            # (batch, channels, length)
conv = nn.Conv1d(1, 1, kernel_size=3, bias=False)
conv.weight.data = torch.tensor([[[1., 0., -1.]]])
conv(x)                                                # tensor([[[-2., -2., -2.]]])

cnn = nn.Sequential(nn.Conv1d(5, 16, 5), nn.ReLU(), nn.MaxPool1d(2),
                    nn.Conv1d(16, 32, 5), nn.ReLU(), nn.AdaptiveAvgPool1d(1),
                    nn.Flatten(), nn.Linear(32, 1))   # 5 channels = OHLCV
\`\`\`

## Link to the VN30F project

Two uses of CNNs in quant: (1) **Conv1d** over OHLCV windows (5 channels × 60 sessions) — the kernels learn short-term patterns; (2) **price-chart images**, as in Chen et al., where the signal concentrates in stocks that are hard to arbitrage. Translation invariance in time is a reasonable assumption for price patterns, but still evaluate walk-forward.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "How does a CNN learn features, according to Wikipedia?",
      choices: [
        "By optimizing filters, also called kernels",
        "By using filters engineered by hand",
        "By linking every neuron to all others",
        "By storing every image patch it sees",
      ],
      answer: 0,
      explanationVi: "CNN học kernel tự động; thuật toán truyền thống thì thiết kế bộ lọc bằng tay (phương án B là bẫy đối lập).",
      evidence: "A convolutional neural network (CNN) is a type of feedforward neural network that learns features via filter (or kernel) optimization.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Transformers have completely replaced CNNs in computer vision.",
      answer: "false",
      explanationVi: "\"only recently been replaced—in some cases\" — chỉ một số trường hợp.",
      evidence: "and have only recently been replaced—in some cases—by newer architectures such as the transformer",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Individual cortical neurons respond to stimuli only in a restricted region of the visual field known as the ____ field.",
      answer: "receptive",
      explanationVi: "Vùng tiếp nhận — khái niệm CNN mượn từ sinh học thần kinh.",
      evidence: "Individual cortical neurons respond to stimuli only in a restricted region of the visual field known as the receptive field.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each principle with its meaning.",
      pairs: [
        { term: "translation invariance", definition: "all patches of an image are treated in the same manner" },
        { term: "locality", definition: "only a small neighborhood of pixels is used for each hidden value" },
        { term: "weight sharing", definition: "the same kernel weights are reused across positions" },
      ],
      explanationVi: "Hai nguyên lý dẫn tới kỹ thuật dùng chung trọng số.",
      evidence: "In particular, translation invariance in images implies that all patches of an image will be treated in the same manner.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "Why are fully connected networks prone to overfitting?",
      choices: [
        "Each neuron is connected to all neurons in the next layer",
        "Each neuron only sees a small region of the input image",
        "They reuse the same weights over many different connections",
        "They need relatively little pre-processing of the images",
      ],
      answer: 0,
      explanationVi: "Kết nối đầy đủ → quá nhiều tham số. B, C, D là đặc điểm của CNN.",
      evidence: "The \"full connectivity\" of these networks makes them prone to overfitting data.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "How many parameters would a fully connected layer from a one-megapixel image to 1,000 hidden units need?",
      choices: ["10^9", "10^6", "10^3", "25"],
      answer: 0,
      explanationVi: "10^6 đầu vào × 10^3 nơ-ron = 10^9.",
      evidence: "Even an aggressive reduction to one thousand hidden dimensions would require a fully connected layer characterized by 10^6 × 10^3 = 10^9 parameters.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "In Chen et al., a CNN trained directly on chart images outperformed the retrieval approach.",
      answer: "false",
      explanationVi: "Ngược lại: cách truy xuất (đã căn chỉnh) vượt CNN huấn luyện trực tiếp trên ảnh biểu đồ.",
      evidence:
        "Aligning the representation with subsequent returns more than doubles the strategy's Sharpe ratio and outperforms a convolutional neural network trained directly on chart images.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In one or two sentences, explain why a convolutional layer needs far fewer parameters than a fully connected layer.",
      answer:
        "A convolutional layer uses small kernels that look only at local regions and reuses the same weights at every position, so its parameter count depends on the kernel size and channels, not on the size of the image.",
      explanationVi: "Đủ hai ý: cục bộ (kernel nhỏ) + chia sẻ trọng số.",
      evidence: "Vanishing gradients and exploding gradients, seen during backpropagation in earlier neural networks, are prevented by the regularization that comes from using shared weights over fewer connections.",
    },
  ],
  glossary: [
    {
      id: "convolutional-neural-network",
      term: "convolutional neural network",
      pos: "noun",
      definitionEn: "A network whose layers slide small shared kernels over the input.",
      meaningVi: "mạng nơ-ron tích chập (CNN)",
      exampleSentence: "A convolutional neural network (CNN) is a type of feedforward neural network that learns features via filter (or kernel) optimization.",
      kind: "technical",
    },
    {
      id: "feedforward",
      term: "feedforward",
      pos: "adjective",
      definitionEn: "With signals flowing only from input to output, without loops.",
      meaningVi: "truyền thẳng",
      exampleSentence: "Feedforward neural networks are usually fully connected networks, that is, each neuron in one layer is connected to all neurons in the next layer.",
      kind: "technical",
    },
    {
      id: "kernel",
      term: "kernel",
      pos: "noun",
      definitionEn: "A small matrix of learned weights slid across the input in a convolution.",
      meaningVi: "nhân tích chập (kernel, bộ lọc)",
      exampleSentence:
        "This means that the network learns to optimize the filters (or kernels) through automated learning, whereas in traditional algorithms these filters are hand-engineered.",
      kind: "technical",
    },
    {
      id: "shared-weights",
      term: "shared weights",
      pos: "noun",
      definitionEn: "The same weights reused at every position of the input.",
      meaningVi: "trọng số dùng chung",
      exampleSentence:
        "Vanishing gradients and exploding gradients, seen during backpropagation in earlier neural networks, are prevented by the regularization that comes from using shared weights over fewer connections.",
      kind: "technical",
    },
    {
      id: "vanishing-gradient",
      term: "vanishing gradient",
      pos: "noun",
      definitionEn: "Gradients that shrink towards zero as they flow back through many layers, stopping learning.",
      meaningVi: "gradient triệt tiêu",
      exampleSentence:
        "Vanishing gradients and exploding gradients, seen during backpropagation in earlier neural networks, are prevented by the regularization that comes from using shared weights over fewer connections.",
      kind: "technical",
    },
    {
      id: "receptive-field",
      term: "receptive field",
      pos: "noun",
      definitionEn: "The region of the input that affects one unit's value.",
      meaningVi: "vùng tiếp nhận",
      exampleSentence: "The receptive fields of different neurons partially overlap such that they cover the entire visual field.",
      kind: "technical",
    },
    {
      id: "translation-invariance",
      term: "translation invariance",
      pos: "noun",
      definitionEn: "Responding the same way to a pattern regardless of its position.",
      meaningVi: "bất biến tịnh tiến",
      exampleSentence: "This principle is called translation invariance (or translation equivariance).",
      kind: "technical",
    },
    {
      id: "locality",
      term: "locality",
      pos: "noun",
      definitionEn: "Using only a small neighbourhood of the input to compute each value.",
      meaningVi: "tính cục bộ",
      exampleSentence: "Locality means that only a small neighborhood of pixels will be used to compute the corresponding hidden representations.",
      kind: "technical",
    },
    {
      id: "infeasible",
      term: "infeasible",
      pos: "adjective",
      definitionEn: "Not possible to do in practice.",
      meaningVi: "không khả thi",
      exampleSentence:
        "Unless we have lots of GPUs, a talent for distributed optimization, and an extraordinary amount of patience, learning the parameters of this network may turn out to be infeasible.",
      kind: "academic",
    },
    {
      id: "limits-to-arbitrage",
      term: "limits to arbitrage",
      pos: "noun",
      definitionEn: "Costs and risks that stop traders from fully correcting mispricings.",
      meaningVi: "giới hạn của kinh doanh chênh lệch giá",
      exampleSentence: "The predictability is concentrated among stocks with greater limits to arbitrage.",
      kind: "technical",
    },
  ],
};
