import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";
const D2L_AUTHORS = "Aston Zhang, Zachary C. Lipton, Mu Li, Alexander J. Smola";

export const lesson18: Lesson = {
  id: "neural-networks-backprop",
  number: 18,
  moduleId: "m4",
  title: { en: "Neural networks and backpropagation", vi: "Mạng nơ-ron và lan truyền ngược" },
  readingSkill: "Mô tả quy trình",
  objectivesVi: [
    "Mô tả cấu trúc mạng nơ-ron: nơ-ron, trọng số, hàm kích hoạt, lớp ẩn; đếm số tham số của một MLP.",
    "Chạy tay một vòng lan truyền xuôi (forward) và lan truyền ngược (backprop) bằng quy tắc dây chuyền.",
    "Cập nhật trọng số bằng một bước gradient descent và kiểm tra loss giảm.",
    "Giải thích vì sao huấn luyện tốn bộ nhớ hơn dự báo.",
  ],
  prerequisites: ["linear-regression", "bias-variance"],
  readingSkillDetail: {
    explanationVi: `Bài 17 đã đọc quy trình có **bước đánh số**. Thuật toán mạng nơ-ron thường được mô tả theo **hướng đi** của tín hiệu và **sự luân phiên** giữa các pha.

| Tín hiệu | Chức năng | Ví dụ rút gọn |
|---|---|---|
| **from A to B** | chiều đi | from the output layer to the input layer |
| **one layer at a time / in turn** | từng bước một | propagating derivatives backward, one layer at a time |
| **in reverse order** | ngược chiều với pha trước | traverses the network in reverse order |
| **once …, we alternate A with B** | điều kiện bắt đầu + vòng lặp hai pha | once parameters are initialized, we alternate forward propagation with backpropagation |
| **typically passing through** | bước trung gian | passing through multiple intermediate layers |
| **thereby + V-ing** | kết quả của cách làm | thereby avoiding redundant calculations |

Mẹo: vẽ mũi tên → cho pha xuôi và ← cho pha ngược ngay bên lề khi đọc.`,
    examples: [
      "Signals travel from the first layer (the input layer) to the last layer (the output layer), typically passing through multiple intermediate layers (hidden layers).",
      "It does this by propagating derivatives backward, one layer at a time, from the output layer to the input layer, thereby avoiding redundant chain-rule calculations.",
      "In short, the method traverses the network in reverse order, from the output to the input layer, according to the chain rule from calculus.",
      "Therefore when training neural networks, once model parameters are initialized, we alternate forward propagation with backpropagation, updating model parameters using gradients given by backpropagation.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what changes inside a neural network while it is being trained?",
      choices: [
        "The weights on the connections between neurons",
        "The number of neurons in each hidden layer",
        "The activation function used by each neuron",
        "The order in which the layers are connected",
      ],
      answer: 0,
      explanationVi: "Huấn luyện chỉnh trọng số; kiến trúc (số nơ-ron, hàm kích hoạt, thứ tự lớp) được chọn trước.",
      evidence: "The strength of the signal at each connection is determined by a weight, which adjusts as part of the training process.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: training neural networks is usually accelerated with graphics processing units (GPUs).",
      answer: "true",
      explanationVi: "Huấn luyện tốn nhiều phép tính ma trận; GPU làm song song rất nhanh.",
      evidence: "Training neural networks is a compute-intensive process, accelerated by the use of graphics processing units (GPUs), and large datasets.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Neural network (machine learning)",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Neural_network_(machine_learning)",
        title: "Neural network (machine learning) — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Bốn đoạn đầu phần mở đầu, revision 1388486748.",
      },
      text: `In machine learning, a neural network (NN) or artificial neural network (ANN) is a computational model inspired by the structure and functions of biological neural networks.

A neural network consists of connected units or nodes called artificial neurons, which loosely model the neurons in the brain. These are connected by edges, which model the synapses in the brain. Each artificial neuron receives signals from connected neurons, then processes them and sends a signal to other connected neurons. The "signal" is a real number, and the output of each neuron is computed by some non-linear function of the totality of its inputs, called the activation function. The strength of the signal at each connection is determined by a weight, which adjusts as part of the training process.

Groups of neurons are aggregated into layers. Each layer performs a transformation on its inputs. Signals travel from the first layer (the input layer) to the last layer (the output layer), typically passing through multiple intermediate layers (hidden layers). A network is typically called a deep neural network if it has at least two hidden layers. Deep neural networks are capable of learning sophisticated hierarchical representations.

Training neural networks is a compute-intensive process, accelerated by the use of graphics processing units (GPUs), and large datasets.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "How is the output of each artificial neuron computed?",
          choices: [
            "By a non-linear function of the total of its inputs",
            "By a linear sum of the outputs of the next layer",
            "By the weight of its strongest single connection",
            "By copying the signal of the previous neuron",
          ],
          answer: 0,
          explanationVi: "Nơ-ron cộng các đầu vào có trọng số rồi đưa qua hàm kích hoạt phi tuyến. Phương án B đảo chiều (lớp sau → lớp trước).",
          evidence: "the output of each neuron is computed by some non-linear function of the totality of its inputs, called the activation function",
        },
      ],
    },
    {
      id: "r2",
      title: "Backpropagation",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Backpropagation",
        title: "Backpropagation — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1386722640; bỏ tham chiếu \"(see § History)\".",
      },
      text: `In machine learning, backpropagation is a gradient computation method commonly used for training a neural network in computing parameter updates.

It is an efficient application of the chain rule to neural networks. Backpropagation efficiently computes the gradient of the loss with respect to the network weights for a single input–output example. It does this by propagating derivatives backward, one layer at a time, from the output layer to the input layer, thereby avoiding redundant chain-rule calculations.

Strictly speaking, the term backpropagation refers only to an algorithm for efficiently computing the gradient, not how the gradient is used, but the term is often used loosely to refer to the entire learning algorithm. This includes changing model parameters in the negative direction of the gradient, such as by stochastic gradient descent, or as an intermediate step in a more complicated optimizer, such as Adaptive Moment Estimation.

Backpropagation had multiple discoveries and partial discoveries, with a tangled history and terminology. Some other names for the technique include "reverse mode of automatic differentiation" or "reverse accumulation".`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "Strictly speaking, backpropagation only computes the gradient; it does not decide how the gradient is used.",
          answer: "true",
          explanationVi: "Backprop tính gradient; dùng gradient để cập nhật là việc của bộ tối ưu (SGD, Adam — bài 19).",
          evidence: "Strictly speaking, the term backpropagation refers only to an algorithm for efficiently computing the gradient, not how the gradient is used",
        },
      ],
    },
    {
      id: "r3",
      title: "Forward propagation, backward propagation and memory",
      level: "C1",
      source: {
        url: "https://d2l.ai/chapter_multilayer-perceptrons/backprop.html",
        title: "Forward Propagation, Backward Propagation, and Computational Graphs — Dive into Deep Learning",
        author: D2L_AUTHORS,
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích chapter_multilayer-perceptrons/backprop.md trong repo d2l-ai/d2l-en (văn bản CC BY-SA 4.0): ba câu đầu đoạn định nghĩa backpropagation, đoạn về bộ nhớ và đoạn tóm tắt; bỏ ký hiệu markdown và công thức.",
      },
      text: `Backpropagation refers to the method of calculating the gradient of neural network parameters. In short, the method traverses the network in reverse order, from the output to the input layer, according to the chain rule from calculus. The algorithm stores any intermediate variables (partial derivatives) required while calculating the gradient with respect to some parameters.

Therefore when training neural networks, once model parameters are initialized, we alternate forward propagation with backpropagation, updating model parameters using gradients given by backpropagation. Note that backpropagation reuses the stored intermediate values from forward propagation to avoid duplicate calculations. One of the consequences is that we need to retain the intermediate values until backpropagation is complete. This is also one of the reasons why training requires significantly more memory than plain prediction. Besides, the size of such intermediate values is roughly proportional to the number of network layers and the batch size. Thus, training deeper networks using larger batch sizes more easily leads to out-of-memory errors.

Forward propagation sequentially calculates and stores intermediate variables within the computational graph defined by the neural network. It proceeds from the input to the output layer. Backpropagation sequentially calculates and stores the gradients of intermediate variables and parameters within the neural network in the reversed order. When training deep learning models, forward propagation and backpropagation are interdependent, and training requires significantly more memory than prediction.`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "Backpropagation reuses the stored intermediate values from ____ propagation to avoid duplicate calculations.",
          answer: "forward",
          explanationVi: "Pha xuôi lưu các giá trị trung gian; pha ngược dùng lại chúng.",
          evidence: "Note that backpropagation reuses the stored intermediate values from forward propagation to avoid duplicate calculations.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Từ hồi quy tuyến tính đến mạng nơ-ron

Một nơ-ron = hồi quy tuyến tính + hàm kích hoạt phi tuyến: $h = \\phi(w^\\top x + b)$. Xếp nhiều nơ-ron thành lớp, nhiều lớp nối tiếp → **perceptron nhiều lớp (MLP)**:

$$h = \\phi(W^{(1)} x + b^{(1)}), \\qquad \\hat y = W^{(2)} h + b^{(2)}$$

Hàm kích hoạt hay dùng: ReLU $\\max(0, z)$, sigmoid, tanh. Không có $\\phi$ phi tuyến, nhiều lớp tuyến tính chồng lên nhau vẫn chỉ là một hàm tuyến tính.

**Đếm tham số.** MLP 10 đầu vào → 32 nơ-ron ẩn → 1 đầu ra: $10 \\times 32 + 32 = 352$ tham số lớp ẩn, $32 + 1 = 33$ lớp ra, tổng **385**.

## Ví dụ có lời giải: một vòng forward – backward – cập nhật

Mạng 1 nơ-ron ẩn, không bias: $z = w_1 x$, $h = \\text{ReLU}(z)$, $\\hat y = w_2 h$, loss $L = \\tfrac12(\\hat y - y)^2$.

Dữ liệu $x = 1$, $y = 2$; khởi tạo $w_1 = 0.5$, $w_2 = 2$; learning rate $\\eta = 0.1$.

**Forward (→).** $z = 0.5$, $h = 0.5$, $\\hat y = 1.0$, $L = \\tfrac12 (1 - 2)^2 = 0.5$.

**Backward (←), theo quy tắc dây chuyền:**

1. $\\partial L/\\partial \\hat y = \\hat y - y = -1$
2. $\\partial L/\\partial w_2 = (\\partial L/\\partial \\hat y)\\, h = -1 \\times 0.5 = -0.5$
3. $\\partial L/\\partial h = (\\partial L/\\partial \\hat y)\\, w_2 = -2$; vì $z > 0$ nên $\\partial h/\\partial z = 1$
4. $\\partial L/\\partial w_1 = -2 \\times 1 \\times x = -2$

**Cập nhật** $w \\leftarrow w - \\eta\\, \\partial L/\\partial w$: $w_2 = 2 + 0.05 = 2.05$, $w_1 = 0.5 + 0.2 = 0.7$.

**Kiểm tra:** forward lại: $h = 0.7$, $\\hat y = 1.435$, $L = \\tfrac12 (0.565)^2 \\approx 0.160$ — loss giảm từ 0.5 xuống 0.16.

\`\`\`python
import torch
x, y = torch.tensor(1.0), torch.tensor(2.0)
w1 = torch.tensor(0.5, requires_grad=True)
w2 = torch.tensor(2.0, requires_grad=True)
loss = 0.5 * (w2 * torch.relu(w1 * x) - y) ** 2
loss.backward()                 # backprop tự động
print(w1.grad, w2.grad)         # tensor(-2.) tensor(-0.5)
\`\`\`

## Vì sao huấn luyện tốn bộ nhớ

Pha ngược cần các giá trị trung gian ($z$, $h$) của pha xuôi → phải giữ chúng tới khi backprop xong. Lượng này tỉ lệ với **số lớp × batch size**. Khi dự báo chỉ cần pha xuôi, không lưu gì.

## Liên hệ dự án VN30F

Mạng nơ-ron là hồi quy/phân loại linh hoạt hơn, nên **variance cao** (bài 13). Với lợi suất VN30F tín hiệu yếu: bắt đầu bằng MLP nhỏ (1–2 lớp ẩn), dừng sớm theo validation walk-forward (bài 14), và luôn so với hồi quy logistic (bài 15).`,
    en: `## From linear regression to neural networks

A neuron = linear regression + a non-linear activation function: $h = \\phi(w^\\top x + b)$. Stack neurons into a layer and layers in sequence → a **multilayer perceptron (MLP)**:

$$h = \\phi(W^{(1)} x + b^{(1)}), \\qquad \\hat y = W^{(2)} h + b^{(2)}$$

Common activations: ReLU $\\max(0, z)$, sigmoid, tanh. Without a non-linear $\\phi$, a stack of linear layers is still just one linear function.

**Counting parameters.** An MLP with 10 inputs → 32 hidden neurons → 1 output: $10 \\times 32 + 32 = 352$ hidden-layer parameters, $32 + 1 = 33$ output parameters, **385** in total.

## Worked example: one forward – backward – update cycle

A network with one hidden neuron, no biases: $z = w_1 x$, $h = \\text{ReLU}(z)$, $\\hat y = w_2 h$, loss $L = \\tfrac12(\\hat y - y)^2$.

Data $x = 1$, $y = 2$; initial $w_1 = 0.5$, $w_2 = 2$; learning rate $\\eta = 0.1$.

**Forward (→).** $z = 0.5$, $h = 0.5$, $\\hat y = 1.0$, $L = \\tfrac12 (1 - 2)^2 = 0.5$.

**Backward (←), by the chain rule:**

1. $\\partial L/\\partial \\hat y = \\hat y - y = -1$
2. $\\partial L/\\partial w_2 = (\\partial L/\\partial \\hat y)\\, h = -1 \\times 0.5 = -0.5$
3. $\\partial L/\\partial h = (\\partial L/\\partial \\hat y)\\, w_2 = -2$; since $z > 0$, $\\partial h/\\partial z = 1$
4. $\\partial L/\\partial w_1 = -2 \\times 1 \\times x = -2$

**Update** $w \\leftarrow w - \\eta\\, \\partial L/\\partial w$: $w_2 = 2 + 0.05 = 2.05$, $w_1 = 0.5 + 0.2 = 0.7$.

**Check:** forward again: $h = 0.7$, $\\hat y = 1.435$, $L = \\tfrac12 (0.565)^2 \\approx 0.160$ — the loss fell from 0.5 to 0.16.

\`\`\`python
import torch
x, y = torch.tensor(1.0), torch.tensor(2.0)
w1 = torch.tensor(0.5, requires_grad=True)
w2 = torch.tensor(2.0, requires_grad=True)
loss = 0.5 * (w2 * torch.relu(w1 * x) - y) ** 2
loss.backward()                 # automatic backprop
print(w1.grad, w2.grad)         # tensor(-2.) tensor(-0.5)
\`\`\`

## Why training needs more memory

The backward pass needs the forward pass's intermediate values ($z$, $h$) → they must be kept until backprop finishes. Their size grows with **number of layers × batch size**. Prediction only needs the forward pass and stores nothing.

## Link to the VN30F project

A neural network is a more flexible regressor/classifier, so its **variance is high** (lesson 13). With weak-signal VN30F returns: start with a small MLP (1–2 hidden layers), stop early on walk-forward validation (lesson 14), and always compare with logistic regression (lesson 15).`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "When is a network typically called a deep neural network?",
      choices: [
        "When it has at least two hidden layers",
        "When it has at least two output layers",
        "When it is trained on at least two GPUs",
        "When it uses at least two activation functions",
      ],
      answer: 0,
      explanationVi: "Định nghĩa trong bài: \"sâu\" = ít nhất hai lớp ẩn. Các phương án khác dùng lại chữ \"two\" nhưng gắn sai đối tượng.",
      evidence: "A network is typically called a deep neural network if it has at least two hidden layers.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Backpropagation computes derivatives starting from the input layer and moving towards the output layer.",
      answer: "false",
      explanationVi: "Ngược lại: từ lớp ra về lớp vào.",
      evidence: "It does this by propagating derivatives backward, one layer at a time, from the output layer to the input layer",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Backpropagation is an efficient application of the ____ rule to neural networks.",
      answer: "chain",
      explanationVi: "Quy tắc dây chuyền: đạo hàm của hàm hợp = tích các đạo hàm thành phần.",
      evidence: "It is an efficient application of the chain rule to neural networks.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "activation function", definition: "the non-linear function applied to a neuron's inputs" },
        { term: "weight", definition: "the strength of the signal at a connection" },
        { term: "hidden layer", definition: "an intermediate layer between input and output" },
      ],
      explanationVi: "Ba thành phần cơ bản của một mạng nơ-ron.",
      evidence: "The strength of the signal at each connection is determined by a weight, which adjusts as part of the training process.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "Why does training require significantly more memory than prediction?",
      choices: [
        "Intermediate values from the forward pass must be kept until backpropagation is complete",
        "Gradients for every training example in the data set must be stored at the same time",
        "The network must keep a second full copy of all its weights during every update",
        "Prediction runs on the GPU while training must run entirely in the main memory",
      ],
      answer: 0,
      explanationVi: "Backprop dùng lại giá trị trung gian của pha xuôi nên phải giữ chúng trong bộ nhớ.",
      evidence: "One of the consequences is that we need to retain the intermediate values until backpropagation is complete.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "Which is another name for backpropagation mentioned in the text?",
      choices: ["Reverse accumulation", "Forward accumulation", "Gradient ascent", "Weight decay"],
      answer: 0,
      explanationVi: "Tên khác: reverse mode of automatic differentiation / reverse accumulation.",
      evidence: "Some other names for the technique include \"reverse mode of automatic differentiation\" or \"reverse accumulation\".",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Training deeper networks with larger batch sizes makes out-of-memory errors more likely.",
      answer: "true",
      explanationVi: "Giá trị trung gian tỉ lệ với số lớp và batch size.",
      evidence: "Thus, training deeper networks using larger batch sizes more easily leads to out-of-memory errors.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two or three sentences, describe how a neural network is trained with backpropagation.",
      answer:
        "After the weights are initialized, a forward pass computes and stores the intermediate values and the loss. Backpropagation then applies the chain rule from the output layer back to the input layer to get the gradient of the loss for every weight, and an optimizer such as SGD updates the weights. These steps are repeated many times.",
      explanationVi: "Đủ ý: khởi tạo → forward → backward (chain rule, ngược chiều) → cập nhật → lặp.",
      evidence:
        "Therefore when training neural networks, once model parameters are initialized, we alternate forward propagation with backpropagation, updating model parameters using gradients given by backpropagation.",
    },
  ],
  glossary: [
    {
      id: "artificial-neuron",
      term: "artificial neuron",
      pos: "noun",
      definitionEn: "A unit that sums its weighted inputs and applies an activation function.",
      meaningVi: "nơ-ron nhân tạo",
      exampleSentence: "A neural network consists of connected units or nodes called artificial neurons, which loosely model the neurons in the brain.",
      kind: "technical",
    },
    {
      id: "activation-function",
      term: "activation function",
      pos: "noun",
      definitionEn: "The non-linear function (e.g. ReLU, sigmoid) applied to a neuron's weighted input.",
      meaningVi: "hàm kích hoạt",
      exampleSentence:
        "The \"signal\" is a real number, and the output of each neuron is computed by some non-linear function of the totality of its inputs, called the activation function.",
      kind: "technical",
    },
    {
      id: "weight",
      term: "weight",
      pos: "noun",
      definitionEn: "A learned number that scales the signal on a connection.",
      meaningVi: "trọng số",
      exampleSentence: "The strength of the signal at each connection is determined by a weight, which adjusts as part of the training process.",
      kind: "technical",
    },
    {
      id: "hidden-layer",
      term: "hidden layer",
      pos: "noun",
      definitionEn: "A layer between the input layer and the output layer.",
      meaningVi: "lớp ẩn",
      exampleSentence:
        "Signals travel from the first layer (the input layer) to the last layer (the output layer), typically passing through multiple intermediate layers (hidden layers).",
      kind: "technical",
    },
    {
      id: "deep-neural-network",
      term: "deep neural network",
      pos: "noun",
      definitionEn: "A neural network with at least two hidden layers.",
      meaningVi: "mạng nơ-ron sâu",
      exampleSentence: "A network is typically called a deep neural network if it has at least two hidden layers.",
      kind: "technical",
    },
    {
      id: "backpropagation",
      term: "backpropagation",
      pos: "noun",
      definitionEn: "Computing the gradient of the loss for every weight by applying the chain rule backwards through the network.",
      meaningVi: "lan truyền ngược",
      exampleSentence: "In machine learning, backpropagation is a gradient computation method commonly used for training a neural network in computing parameter updates.",
      kind: "technical",
    },
    {
      id: "chain-rule",
      term: "chain rule",
      pos: "noun",
      definitionEn: "The derivative of a composite function is the product of the derivatives of its parts.",
      meaningVi: "quy tắc dây chuyền (đạo hàm hàm hợp)",
      exampleSentence: "It is an efficient application of the chain rule to neural networks.",
      kind: "technical",
    },
    {
      id: "gradient",
      term: "gradient",
      pos: "noun",
      definitionEn: "The vector of partial derivatives; it points in the direction of steepest increase.",
      meaningVi: "gradient (véc-tơ đạo hàm riêng)",
      exampleSentence: "Backpropagation efficiently computes the gradient of the loss with respect to the network weights for a single input–output example.",
      kind: "technical",
    },
    {
      id: "forward-propagation",
      term: "forward propagation",
      pos: "noun",
      definitionEn: "Computing a network's outputs layer by layer from the input to the output.",
      meaningVi: "lan truyền xuôi",
      exampleSentence: "Forward propagation sequentially calculates and stores intermediate variables within the computational graph defined by the neural network.",
      kind: "technical",
    },
    {
      id: "redundant",
      term: "redundant",
      pos: "adjective",
      definitionEn: "Unnecessary because it repeats something already done.",
      meaningVi: "thừa, trùng lặp",
      exampleSentence:
        "It does this by propagating derivatives backward, one layer at a time, from the output layer to the input layer, thereby avoiding redundant chain-rule calculations.",
      kind: "academic",
    },
  ],
};
