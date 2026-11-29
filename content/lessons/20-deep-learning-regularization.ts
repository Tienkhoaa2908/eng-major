import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";
const D2L_AUTHORS = "Aston Zhang, Zachary C. Lipton, Mu Li, Alexander J. Smola";

export const lesson20: Lesson = {
  id: "deep-learning-regularization",
  number: 20,
  moduleId: "m4",
  title: { en: "Regularization in deep learning: dropout, batch normalization, early stopping", vi: "Regularization trong học sâu" },
  readingSkill: "Mục đích (in order to, so that)",
  objectivesVi: [
    "Giải thích dropout: cách tắt ngẫu nhiên nơ-ron, vì sao phải chia cho (1 − p), và khi nào tắt dropout.",
    "Tính chuẩn hoá theo lô (batch normalization) cho một lô nhỏ.",
    "Áp dụng early stopping với tham số patience trên một chuỗi loss validation.",
    "Nhận ra cấu trúc chỉ mục đích (to, for + V-ing, used to, in order to, so that) trong văn bản kỹ thuật.",
  ],
  prerequisites: ["bias-variance", "neural-networks-backprop", "optimization-sgd-adam"],
  readingSkillDetail: {
    explanationVi: `Mỗi kỹ thuật regularization được giới thiệu kèm **mục đích**. Câu mục đích trả lời "để làm gì?".

| Cấu trúc | Ví dụ rút gọn |
|---|---|
| **for + V-ing** | a technique **for reducing** overfitting |
| **(used) to + V** | a technique **used to make** training faster |
| **used to avoid …** | early stopping is a form of regularization **used to avoid** overfitting |
| **For + danh từ, …** (đầu câu) | **For the stable optimization** of deep networks, … |
| **in order to / so that** | … **in order to** construct trees with controlled variance (bài 16) |
| **by + V-ing** (cách thức, hay đi cùng mục đích) | **by preventing** complex co-adaptations |

Mẹo: tách câu thành **kỹ thuật — mục đích — cách thức**. Ví dụ: *dropout* — *reducing overfitting* — *by preventing co-adaptations*. Đề IELTS hay hỏi "What is the purpose of …?" và đáp án nằm ngay sau *to / for*.`,
    examples: [
      "Dropout is a regularization technique for reducing overfitting in artificial neural networks by preventing complex co-adaptations on training data.",
      "In artificial neural networks, batch normalization (also known as batch norm) is a normalization technique used to make training faster and more stable by adjusting the inputs to each layer—re-centering them around zero and re-scaling them to a standard size.",
      "In machine learning, early stopping is a form of regularization used to avoid overfitting when training a model with an iterative method, such as gradient descent.",
      "For the stable optimization of deep neural networks, regularization methods such as dropout and batch normalization have been used in various tasks.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does dropout do during training?",
      choices: [
        "It sets some neurons' outputs to zero at random",
        "It removes the slowest layers from the network",
        "It deletes training examples that are outliers",
        "It lowers the learning rate after each epoch",
      ],
      answer: 0,
      explanationVi: "Dropout tắt ngẫu nhiên một phần nơ-ron ở mỗi vòng lặp huấn luyện.",
      evidence: "The technique consists of randomly setting the inputs and/or outputs of neurons to zero.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: training a model for more and more iterations always improves its performance on new data.",
      answer: "false",
      explanationVi: "Đến một lúc, khớp train tốt hơn lại làm sai số tổng quát hoá tăng → cần dừng sớm.",
      evidence: "Past that point, however, improving the model's fit to the training data comes at the expense of increased generalization error.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Dropout (neural networks)",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Dropout_(neural_networks)",
        title: "Dropout (neural networks) — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1382560819 (tra theo tên \"Dilution (neural networks)\", chuyển hướng về trang này).",
      },
      text: `Dropout is a regularization technique for reducing overfitting in artificial neural networks by preventing complex co-adaptations on training data. The technique consists of randomly setting the inputs and/or outputs of neurons to zero. It is performed during the training process of a neural network, and is normally disabled during inference.

A related older technique is dilution, which randomly decreases weights towards zero.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "How does dilution differ from dropout?",
          choices: [
            "Dilution randomly decreases weights towards zero",
            "Dilution randomly sets neuron outputs to zero",
            "Dilution is only used during inference",
            "Dilution is a newer version of dropout",
          ],
          answer: 0,
          explanationVi: "Dropout tác động lên đầu vào/đầu ra của nơ-ron; dilution (cũ hơn) giảm trọng số về 0.",
          evidence: "A related older technique is dilution, which randomly decreases weights towards zero.",
        },
      ],
    },
    {
      id: "r2",
      title: "Batch normalization",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Batch_normalization",
        title: "Batch normalization — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1382561856.",
      },
      text: `In artificial neural networks, batch normalization (also known as batch norm) is a normalization technique used to make training faster and more stable by adjusting the inputs to each layer—re-centering them around zero and re-scaling them to a standard size. It was introduced by Sergey Ioffe and Christian Szegedy in 2015.

Experts still debate why batch normalization works so well. It was initially thought to tackle internal covariate shift, a problem where parameter initialization and changes in the distribution of the inputs of each layer affect the learning rate of the network. However, newer research suggests it does not fix this shift but instead smooths the objective function—a mathematical guide the network follows to improve—enhancing performance. In very deep networks, batch normalization can initially cause a severe gradient explosion—where updates to the network grow uncontrollably large—but this is managed with shortcuts called skip connections in residual networks. Another theory is that batch normalization adjusts data by handling its size and path separately, speeding up training.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "Newer research suggests that batch normalization mainly works by fixing internal covariate shift.",
          answer: "false",
          explanationVi: "\"However, newer research suggests it does not fix this shift\" — nó làm mượt hàm mục tiêu.",
          evidence: "However, newer research suggests it does not fix this shift but instead smooths the objective function",
        },
      ],
    },
    {
      id: "r3",
      title: "Early stopping",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Early_stopping",
        title: "Early stopping — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1388258150.",
      },
      text: `In machine learning, early stopping is a form of regularization used to avoid overfitting when training a model with an iterative method, such as gradient descent. Such methods update the model to make it better fit the training data with each iteration. Up to a point, this improves the model's performance on data outside of the training set (e.g., the validation set). Past that point, however, improving the model's fit to the training data comes at the expense of increased generalization error. Early stopping rules provide guidance as to how many iterations can be run before the learner begins to over-fit. Early stopping rules have been employed in many different machine learning methods, with varying amounts of theoretical foundation.`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "Early stopping rules provide guidance as to how many ____ can be run before the learner begins to over-fit.",
          answer: "iterations",
          accept: ["iteration"],
          explanationVi: "Quy tắc dừng sớm quyết định chạy bao nhiêu vòng lặp (epoch).",
          evidence: "Early stopping rules provide guidance as to how many iterations can be run before the learner begins to over-fit.",
        },
      ],
    },
    {
      id: "r4",
      title: "Dropout in practice",
      level: "C1",
      source: {
        url: "https://d2l.ai/chapter_multilayer-perceptrons/dropout.html",
        title: "Dropout — Dive into Deep Learning",
        author: D2L_AUTHORS,
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích chapter_multilayer-perceptrons/dropout.md của repo d2l-ai/d2l-en (CC BY-SA 4.0): đoạn giới thiệu dropout (trích dẫn :citet: viết thành \"Srivastava et al. (2014)\"), câu đầu đoạn \"standard dropout\", đoạn về thời điểm kiểm tra và đoạn tóm tắt; bỏ ký hiệu markdown và công thức.",
      },
      text: `Then, Srivastava et al. (2014) developed a clever idea for how to apply Bishop's idea to the internal layers of a network, too. Their idea, called dropout, involves injecting noise while computing each internal layer during forward propagation, and it has become a standard technique for training neural networks. The method is called dropout because we literally drop out some neurons during training. Throughout training, on each iteration, standard dropout consists of zeroing out some fraction of the nodes in each layer before calculating the subsequent layer.

In standard dropout regularization, one zeros out some fraction of the nodes in each layer and then debiases each layer by normalizing by the fraction of nodes that were retained (not dropped out).

Typically, we disable dropout at test time. Given a trained model and a new example, we do not drop out any nodes and thus do not need to normalize. However, there are some exceptions: some researchers use dropout at test time as a heuristic for estimating the uncertainty of neural network predictions: if the predictions agree across many different dropout outputs, then we might say that the network is more confident.

Beyond controlling the number of dimensions and the size of the weight vector, dropout is yet another tool for avoiding overfitting. Often tools are used jointly. Note that dropout is used only during training: it replaces an activation h with a random variable with expected value h.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "Why do some researchers keep dropout on at test time?",
          choices: [
            "To estimate how uncertain the network's predictions are",
            "To make predictions faster on very large test sets",
            "To avoid normalizing the outputs of each layer",
            "To prevent the network from overfitting the test set",
          ],
          answer: 0,
          explanationVi: "Chạy nhiều lần với mặt nạ dropout khác nhau: dự báo càng đồng thuận, mạng càng \"tự tin\".",
          evidence: "some researchers use dropout at test time as a heuristic for estimating the uncertainty of neural network predictions",
        },
      ],
    },
    {
      id: "r5",
      title: "Where to put dropout (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2302.06112",
        title: "How to Use Dropout Correctly on Residual Networks with Batch Normalization — arXiv:2302.06112",
        author: "Bum Jun Kim, Hyeyeon Choi, Hyeonah Jang, Donggeon Lee, Sang Woo Kim",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 1–5 và câu 7–8 của abstract.",
      },
      text: `For the stable optimization of deep neural networks, regularization methods such as dropout and batch normalization have been used in various tasks. Nevertheless, the correct position to apply dropout has rarely been discussed, and different positions have been employed depending on the practitioners. In this study, we investigate the correct position to apply dropout. We demonstrate that for a residual network with batch normalization, applying dropout at certain positions increases the performance, whereas applying dropout at other positions decreases the performance. Based on theoretical analysis, we provide the following guideline for the correct position to apply dropout: apply one dropout after the last batch normalization but before the last weight layer in the residual branch.

In addition, we investigate the correct position of dropout in the head that produces the final prediction. Although the current consensus is to apply dropout after global average pooling, we prove that applying dropout before global average pooling leads to a more stable output.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "Where do the authors recommend placing dropout in the residual branch?",
          choices: [
            "After the last batch normalization, before the last weight layer",
            "Before the first batch normalization, after the first weight layer",
            "After global average pooling, at the end of the network head",
            "After every weight layer, before every batch normalization",
          ],
          answer: 0,
          explanationVi: "Hướng dẫn chính của paper; phương án C là \"đồng thuận hiện tại\" ở phần head mà họ phản bác.",
          evidence: "apply one dropout after the last batch normalization but before the last weight layer in the residual branch",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Ba công cụ chống overfitting cho mạng sâu

| Công cụ | Làm gì | Mục đích |
|---|---|---|
| **Dropout** | tắt ngẫu nhiên mỗi nơ-ron với xác suất $p$ khi train | chống phụ thuộc lẫn nhau (co-adaptation) |
| **Batch normalization** | chuẩn hoá đầu vào mỗi lớp theo lô | train nhanh, ổn định hơn |
| **Early stopping** | dừng khi loss validation thôi giảm | không học tiếp phần nhiễu |
| *Weight decay* | phạt $\\lVert w \\rVert^2$ (như ridge, bài 13) | giữ trọng số nhỏ |

## Dropout

$$h' = \\begin{cases} 0 & \\text{với xác suất } p \\\\ \\dfrac{h}{1-p} & \\text{ngược lại} \\end{cases} \\qquad\\Rightarrow\\qquad E[h'] = h$$

**Ví dụ có lời giải 1.** $h = 2$, $p = 0.5$: $h'$ bằng $0$ hoặc $2/0.5 = 4$, mỗi khả năng 50% → $E[h'] = 0.5 \\times 0 + 0.5 \\times 4 = 2 = h$. Nhờ chia cho $1-p$ khi train, lúc dự báo chỉ cần tắt dropout, không phải chỉnh gì.

## Batch normalization

Với một lô giá trị của một nơ-ron: $\\hat x = (x - \\mu_B)/\\sqrt{\\sigma_B^2 + \\epsilon}$, rồi $y = \\gamma \\hat x + \\beta$ ($\\gamma, \\beta$ học được).

**Ví dụ có lời giải 2.** Lô $x = (1, 2, 3, 6)$: $\\mu_B = 3$; $\\sigma_B^2 = (4 + 1 + 0 + 9)/4 = 3.5$; $\\sigma_B \\approx 1.871$.
$\\hat x \\approx (-1.069,\\ -0.535,\\ 0,\\ 1.604)$ — trung bình 0, phương sai 1. Khi dự báo, dùng trung bình trượt của $\\mu, \\sigma$ tích luỹ lúc train.

## Early stopping với patience

Loss validation theo epoch: $0.70,\\ 0.62,\\ 0.58,\\ 0.57,\\ 0.59,\\ 0.60,\\ 0.63$. Patience = 2:

- Tốt nhất ở epoch 4 (0.57).
- Epoch 5 và 6 không cải thiện → dừng sau epoch 6, **khôi phục trọng số của epoch 4**.

\`\`\`python
import torch.nn as nn
model = nn.Sequential(
    nn.Linear(20, 64), nn.BatchNorm1d(64), nn.ReLU(), nn.Dropout(p=0.3),
    nn.Linear(64, 1),
)
model.train()   # dropout bật, BatchNorm dùng thống kê của lô
model.eval()    # dropout tắt, BatchNorm dùng trung bình trượt — nhớ gọi trước khi dự báo!
\`\`\`

Lỗi hay gặp: quên \`model.eval()\` → dự báo ngẫu nhiên và lệch.

## Liên hệ dự án VN30F

Với dữ liệu tài chính ít mẫu, nhiều nhiễu, regularization quan trọng hơn kiến trúc. Early stopping phải dựa trên **validation theo thời gian** (bài 14); chọn epoch tốt nhất trên chính tập test là một dạng rò rỉ (bài 12).`,
    en: `## Three tools against overfitting in deep networks

| Tool | What it does | Purpose |
|---|---|---|
| **Dropout** | randomly switches off each neuron with probability $p$ during training | prevent co-adaptation |
| **Batch normalization** | normalizes each layer's inputs over the batch | faster, more stable training |
| **Early stopping** | stops when the validation loss stops falling | avoid learning the noise |
| *Weight decay* | penalizes $\\lVert w \\rVert^2$ (like ridge, lesson 13) | keep weights small |

## Dropout

$$h' = \\begin{cases} 0 & \\text{with probability } p \\\\ \\dfrac{h}{1-p} & \\text{otherwise} \\end{cases} \\qquad\\Rightarrow\\qquad E[h'] = h$$

**Worked example 1.** $h = 2$, $p = 0.5$: $h'$ is $0$ or $2/0.5 = 4$, each with 50% → $E[h'] = 0.5 \\times 0 + 0.5 \\times 4 = 2 = h$. Because we divide by $1-p$ during training, at prediction time we simply switch dropout off.

## Batch normalization

For a batch of one neuron's values: $\\hat x = (x - \\mu_B)/\\sqrt{\\sigma_B^2 + \\epsilon}$, then $y = \\gamma \\hat x + \\beta$ ($\\gamma, \\beta$ are learned).

**Worked example 2.** Batch $x = (1, 2, 3, 6)$: $\\mu_B = 3$; $\\sigma_B^2 = (4 + 1 + 0 + 9)/4 = 3.5$; $\\sigma_B \\approx 1.871$.
$\\hat x \\approx (-1.069,\\ -0.535,\\ 0,\\ 1.604)$ — mean 0, variance 1. At prediction time, the running averages of $\\mu, \\sigma$ collected during training are used.

## Early stopping with patience

Validation loss by epoch: $0.70,\\ 0.62,\\ 0.58,\\ 0.57,\\ 0.59,\\ 0.60,\\ 0.63$. Patience = 2:

- Best at epoch 4 (0.57).
- Epochs 5 and 6 bring no improvement → stop after epoch 6 and **restore the weights from epoch 4**.

\`\`\`python
import torch.nn as nn
model = nn.Sequential(
    nn.Linear(20, 64), nn.BatchNorm1d(64), nn.ReLU(), nn.Dropout(p=0.3),
    nn.Linear(64, 1),
)
model.train()   # dropout on, BatchNorm uses batch statistics
model.eval()    # dropout off, BatchNorm uses running averages — call it before predicting!
\`\`\`

A common bug: forgetting \`model.eval()\` → random, biased predictions.

## Link to the VN30F project

With small, noisy financial data sets, regularization matters more than architecture. Early stopping must use **time-ordered validation** (lesson 14); picking the best epoch on the test set itself is a form of leakage (lesson 12).`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "When is dropout normally disabled?",
      choices: [
        "During inference, after training is finished",
        "During training, on every second iteration",
        "During backpropagation, but not the forward pass",
        "During the first epoch, before weights are stable",
      ],
      answer: 0,
      explanationVi: "Dropout chỉ dùng khi huấn luyện; khi suy luận (inference) thì tắt.",
      evidence: "It is performed during the training process of a neural network, and is normally disabled during inference.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Experts agree on exactly why batch normalization works so well.",
      answer: "false",
      explanationVi: "\"Experts still debate\" — vẫn còn tranh luận.",
      evidence: "Experts still debate why batch normalization works so well.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Batch normalization was introduced by Sergey Ioffe and Christian ____ in 2015.",
      answer: "Szegedy",
      explanationVi: "Ioffe & Szegedy (2015).",
      evidence: "It was introduced by Sergey Ioffe and Christian Szegedy in 2015.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each technique with its main purpose.",
      pairs: [
        { term: "dropout", definition: "reduce overfitting by preventing co-adaptations" },
        { term: "batch normalization", definition: "make training faster and more stable" },
        { term: "early stopping", definition: "stop before the learner begins to over-fit" },
      ],
      explanationVi: "Ba kỹ thuật, ba mục đích — xem câu định nghĩa của từng bài đọc.",
      evidence: "In machine learning, early stopping is a form of regularization used to avoid overfitting when training a model with an iterative method, such as gradient descent.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "In standard dropout, why is each layer divided by the fraction of nodes that were retained?",
      choices: [
        "So that each activation keeps the same expected value",
        "So that fewer nodes are dropped in the later layers",
        "So that the gradients of dropped nodes are not zero",
        "So that the network needs less memory during training",
      ],
      answer: 0,
      explanationVi: "Chia cho (1 − p) để \"khử bias\": kỳ vọng của h' vẫn bằng h.",
      evidence: "it replaces an activation h with a random variable with expected value h",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What can batch normalization initially cause in very deep networks?",
      choices: [
        "A severe gradient explosion, managed with skip connections",
        "A vanishing gradient, managed with a larger learning rate",
        "An internal covariate shift, managed with dropout layers",
        "A slower training speed, managed with smaller batches",
      ],
      answer: 0,
      explanationVi: "Gradient bùng nổ, được xử lý bằng skip connection của mạng residual.",
      evidence:
        "In very deep networks, batch normalization can initially cause a severe gradient explosion—where updates to the network grow uncontrollably large—but this is managed with shortcuts called skip connections in residual networks.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Kim et al. agree with the current consensus of applying dropout after global average pooling.",
      answer: "false",
      explanationVi: "Họ chứng minh đặt dropout trước global average pooling cho đầu ra ổn định hơn.",
      evidence:
        "Although the current consensus is to apply dropout after global average pooling, we prove that applying dropout before global average pooling leads to a more stable output.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In one or two sentences, explain how early stopping decides when to stop training.",
      answer:
        "Training is monitored on a validation set; once the validation error stops improving and starts to rise, further fitting of the training data only increases generalization error, so training stops and the best weights are kept.",
      explanationVi: "Ý chính: theo dõi validation → không cải thiện → dừng, giữ trọng số tốt nhất.",
      evidence: "Early stopping rules provide guidance as to how many iterations can be run before the learner begins to over-fit.",
    },
  ],
  glossary: [
    {
      id: "dropout",
      term: "dropout",
      pos: "noun",
      definitionEn: "Randomly setting a fraction of neuron outputs to zero during training.",
      meaningVi: "dropout (tắt ngẫu nhiên nơ-ron)",
      exampleSentence: "The method is called dropout because we literally drop out some neurons during training.",
      kind: "technical",
    },
    {
      id: "co-adaptation",
      term: "co-adaptation",
      pos: "noun",
      definitionEn: "Neurons relying on very specific patterns of other neurons, which hurts generalization.",
      meaningVi: "sự phụ thuộc lẫn nhau giữa các nơ-ron",
      exampleSentence: "Dropout is a regularization technique for reducing overfitting in artificial neural networks by preventing complex co-adaptations on training data.",
      kind: "technical",
    },
    {
      id: "inference",
      term: "inference",
      pos: "noun",
      definitionEn: "Using a trained model to make predictions.",
      meaningVi: "suy luận (dùng mô hình để dự báo)",
      exampleSentence: "It is performed during the training process of a neural network, and is normally disabled during inference.",
      kind: "technical",
    },
    {
      id: "batch-normalization",
      term: "batch normalization",
      pos: "noun",
      definitionEn: "Normalizing a layer's inputs with the mean and variance of the current batch.",
      meaningVi: "chuẩn hoá theo lô",
      exampleSentence: "Experts still debate why batch normalization works so well.",
      kind: "technical",
    },
    {
      id: "internal-covariate-shift",
      term: "internal covariate shift",
      pos: "noun",
      definitionEn: "Changes in the distribution of a layer's inputs as earlier layers are trained.",
      meaningVi: "dịch chuyển phân phối đầu vào bên trong mạng",
      exampleSentence: "It was initially thought to tackle internal covariate shift, a problem where parameter initialization and changes in the distribution of the inputs of each layer affect the learning rate of the network.",
      kind: "technical",
    },
    {
      id: "skip-connection",
      term: "skip connection",
      pos: "noun",
      definitionEn: "A shortcut that adds a layer's input to its output, as in residual networks.",
      meaningVi: "kết nối tắt",
      exampleSentence:
        "In very deep networks, batch normalization can initially cause a severe gradient explosion—where updates to the network grow uncontrollably large—but this is managed with shortcuts called skip connections in residual networks.",
      kind: "technical",
    },
    {
      id: "early-stopping-term",
      term: "early stopping",
      pos: "noun",
      definitionEn: "Stopping training when the validation error stops improving.",
      meaningVi: "dừng sớm",
      exampleSentence: "Early stopping rules have been employed in many different machine learning methods, with varying amounts of theoretical foundation.",
      kind: "technical",
    },
    {
      id: "generalization-error",
      term: "generalization error",
      pos: "noun",
      definitionEn: "The error a model makes on new, unseen data.",
      meaningVi: "sai số tổng quát hoá",
      exampleSentence: "Past that point, however, improving the model's fit to the training data comes at the expense of increased generalization error.",
      kind: "technical",
    },
    {
      id: "uncertainty",
      term: "uncertainty",
      pos: "noun",
      definitionEn: "How unsure a model is about a prediction.",
      meaningVi: "độ bất định",
      exampleSentence:
        "However, there are some exceptions: some researchers use dropout at test time as a heuristic for estimating the uncertainty of neural network predictions: if the predictions agree across many different dropout outputs, then we might say that the network is more confident.",
      kind: "academic",
    },
    {
      id: "consensus",
      term: "consensus",
      pos: "noun",
      definitionEn: "A view that most people in a field agree on.",
      meaningVi: "sự đồng thuận",
      exampleSentence:
        "Although the current consensus is to apply dropout after global average pooling, we prove that applying dropout before global average pooling leads to a more stable output.",
      kind: "academic",
    },
  ],
};
