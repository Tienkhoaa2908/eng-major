import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-29";

export const lesson15: Lesson = {
  id: "classification-metrics",
  number: 15,
  moduleId: "m3",
  title: { en: "Logistic regression and classification metrics", vi: "Hồi quy logistic và độ đo phân loại" },
  readingSkill: "So sánh – đối lập",
  objectivesVi: [
    "Viết mô hình logistic, đổi qua lại giữa xác suất, odds và log-odds; diễn giải hệ số theo tỷ số odds.",
    "Lập ma trận nhầm lẫn và tính accuracy, precision, recall, F1.",
    "Giải thích vì sao accuracy đánh lừa khi lớp mất cân bằng và cách chọn ngưỡng quyết định.",
    "So sánh – đối lập hai khái niệm bằng các cấu trúc unlike, whereas, similarly, while.",
  ],
  prerequisites: ["hypothesis-testing", "linear-regression", "ml-problem-framing"],
  readingSkillDetail: {
    explanationVi: `Bài 3 đã học *whereas, in contrast, unlike*. Bài này thêm cách **so sánh song song** hai khái niệm thành cặp — rất hay gặp khi định nghĩa độ đo.

| Cấu trúc | Chức năng | Ví dụ rút gọn |
|---|---|---|
| **A as X, and B as Y** | hai vế song song | precision as a measure of quality, and recall as a measure of quantity |
| **higher A means …, and high B means …** | so sánh ý nghĩa | higher precision means …, high recall means … |
| **…, unlike B** | khác B | does not have a closed-form expression, unlike linear least squares |
| **plays a similar role for X as B plays for Y** | tương tự (loại suy) | logistic regression … as linear regression … |
| **equally important** | ngang nhau | recall and precision are equally important |

Mẹo: khi gặp cặp song song, kẻ bảng hai cột (A | B) và điền từng thuộc tính — đó cũng là cách ôn tập nhanh nhất.`,
    examples: [
      "Precision can be seen as a measure of quality, and recall as a measure of quantity.",
      "Higher precision means that an algorithm returns more relevant results than irrelevant ones, and high recall means that an algorithm returns most of the relevant results (whether or not irrelevant ones are also returned).",
      "This does not have a closed-form expression, unlike linear least squares.",
      "Logistic regression by MLE plays a similarly basic role for binary or categorical responses as linear regression by ordinary least squares (OLS) plays for scalar responses: it is a simple, well-analyzed baseline model.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: a model flags 8 photos as dogs, but only 5 really are dogs. What fraction of its \"dog\" answers is correct?",
      choices: ["5/8", "8/5", "5/12", "3/8"],
      answer: 0,
      explanationVi: "Đó là precision: trong số được gắn nhãn dương, bao nhiêu là đúng.",
      evidence: "The program's precision is then 5/8 (true positives / selected elements)",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: a fraud detector can reach very high recall and still be a poor model.",
      answer: "true",
      explanationVi: "Gắn cờ gần như mọi giao dịch → recall cao, precision rất thấp. Một độ đo đơn lẻ có thể đánh lừa.",
      evidence: "metric manipulation through recall optimization at precision's expense",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Logistic regression",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Logistic_regression",
        title: "Logistic regression — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích phần mở đầu, revision 1368293703: bốn câu đầu đoạn 1, câu cuối đoạn 2 và đoạn 4; bỏ các tham chiếu mục (\"see § …\").",
      },
      text: `In statistics, a logistic model (or logit model) is a statistical model that models the log-odds of an event as a linear combination of one or more independent variables. In regression analysis, logistic regression (or logit regression) estimates the parameters of a logistic model (the coefficients in the linear or non linear combinations). In binary logistic regression there is a single binary dependent variable, coded by an indicator variable, where the two values are labeled "0" and "1", while the independent variables can each be a binary variable (two classes, coded by an indicator variable) or a continuous variable (any real value). The corresponding probability of the value labeled "1" can vary between 0 (certainly the value "0") and 1 (certainly the value "1"), hence the labeling; the function that converts log-odds to probability is the logistic function, hence the name.

The logistic regression model itself simply models probability of output in terms of input and does not perform statistical classification (it is not a classifier), though it can be used to make a classifier, for instance by choosing a cutoff value and classifying inputs with probability greater than the cutoff as one class, below the cutoff as the other; this is a common way to make a binary classifier.

The parameters of a logistic regression are most commonly estimated by maximum-likelihood estimation (MLE). This does not have a closed-form expression, unlike linear least squares. Logistic regression by MLE plays a similarly basic role for binary or categorical responses as linear regression by ordinary least squares (OLS) plays for scalar responses: it is a simple, well-analyzed baseline model.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "How can logistic regression be turned into a binary classifier?",
          choices: ["By choosing a cutoff value for the predicted probability", "By fitting it with least squares instead of maximum likelihood", "By replacing the logistic function with the probit function", "By converting the log-odds of each input into a probability"],
          answer: 0,
          explanationVi: "Mô hình cho xác suất; chọn ngưỡng (ví dụ 0.5) để đổi thành nhãn 0/1.",
          evidence: "for instance by choosing a cutoff value and classifying inputs with probability greater than the cutoff as one class, below the cutoff as the other",
        },
      ],
    },
    {
      id: "r2",
      title: "Precision and recall",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Precision_and_recall",
        title: "Precision and recall — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích phần mở đầu, revision 1388539455: định nghĩa, ví dụ chó/mèo và hai câu so sánh cuối; hai công thức phân số viết lại thành dạng \"tử số / mẫu số\"; lược đoạn về sai lầm loại I/II.",
      },
      text: `In classification, precision and recall are performance metrics that apply to data retrieved from a collection, corpus or sample space.

Precision (also called positive predictive value) is the fraction of relevant instances among the retrieved instances. Written as a formula:
Precision = Relevant retrieved instances / All retrieved instances
Recall (also known as sensitivity) is the fraction of relevant instances that were retrieved. Written as a formula:
Recall = Relevant retrieved instances / All relevant instances
Both precision and recall are therefore based on relevance.

Consider a computer program for recognizing dogs (the relevant element) in a digital photograph. Upon processing a picture which contains ten cats and twelve dogs, the program identifies eight dogs. Of the eight elements identified as dogs, only five actually are dogs (true positives), while the other three are cats (false positives). Seven dogs were missed (false negatives), and seven cats were correctly excluded (true negatives). The program's precision is then 5/8 (true positives / selected elements) while its recall is 5/12 (true positives / relevant elements).

Precision can be seen as a measure of quality, and recall as a measure of quantity. Higher precision means that an algorithm returns more relevant results than irrelevant ones, and high recall means that an algorithm returns most of the relevant results (whether or not irrelevant ones are also returned).`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "Recall (also known as ____) is the fraction of relevant instances that were retrieved.",
          answer: "sensitivity",
          explanationVi: "Recall = sensitivity = tỷ lệ phát hiện được trong số ca dương thật.",
          evidence: "Recall (also known as sensitivity) is the fraction of relevant instances that were retrieved.",
        },
      ],
    },
    {
      id: "r3",
      title: "scikit-learn: precision, recall and F-measures",
      level: "C1",
      source: {
        url: "https://scikit-learn.org/stable/modules/model_evaluation.html#precision-recall-and-f-measures",
        title: "Metrics and scoring — scikit-learn documentation",
        author: "The scikit-learn developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích ba đoạn đầu mục Precision, recall and F-measures trong doc/modules/model_evaluation.rst của repo scikit-learn/scikit-learn (BSD-3-Clause); bỏ liên kết, ký hiệu reStructuredText; F_β viết thành Fβ.",
      },
      text: `Intuitively, precision is the ability of the classifier not to label as positive a sample that is negative, and recall is the ability of the classifier to find all the positive samples.

The F-measure (Fβ and F1 measures) can be interpreted as a weighted harmonic mean of the precision and recall. A Fβ measure reaches its best value at 1 and its worst score at 0. With β = 1, Fβ and F1 are equivalent, and the recall and the precision are equally important.

The precision_recall_curve computes a precision-recall curve from the ground truth label and a score given by the classifier by varying a decision threshold.`,
      guided: [
        {
          id: "g3",
          type: "true-false-not-given",
          prompt: "In the F1 measure, recall and precision are equally important.",
          answer: "true",
          explanationVi: "F1 là trung bình điều hoà với trọng số bằng nhau (β = 1).",
          evidence: "With β = 1, Fβ and F1 are equivalent, and the recall and the precision are equally important.",
        },
      ],
    },
    {
      id: "r4",
      title: "Deceptive performance in fraud detection (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2506.02703",
        title: "Data Leakage and Deceptive Performance: A Critical Examination of Credit Card Fraud Detection Methodologies — arXiv:2506.02703",
        author: "Khizar Hayat, Baptiste Magnier",
        license: "CC0 1.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn bộ abstract; viết 99.9\\% thành 99.9%.",
      },
      text: `This study critically examines the methodological rigor in credit card fraud detection research, revealing how fundamental evaluation flaws can overshadow algorithmic sophistication. Through deliberate experimentation with improper evaluation protocols, we demonstrate that even simple models can achieve deceptively impressive results when basic methodological principles are violated. Our analysis identifies four critical issues plaguing current approaches: (1) pervasive data leakage from improper preprocessing sequences, (2) intentional vagueness in methodological reporting, (3) inadequate temporal validation for transaction data, and (4) metric manipulation through recall optimization at precision's expense. We present a case study showing how a minimal neural network architecture with data leakage outperforms many sophisticated methods reported in literature, achieving 99.9% recall despite fundamental evaluation flaws. These findings underscore that proper evaluation methodology matters more than model complexity in fraud detection research. The study serves as a cautionary example of how methodological rigor must precede architectural sophistication, with implications for improving research practices across machine learning applications.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "According to the authors, what matters more than model complexity?",
          choices: ["Proper evaluation methodology", "Higher recall on fraud cases", "A larger neural network", "More sophisticated features"],
          answer: 0,
          explanationVi: "Đánh giá đúng phương pháp quan trọng hơn mô hình phức tạp — đúng tinh thần bài 12–14.",
          evidence: "These findings underscore that proper evaluation methodology matters more than model complexity in fraud detection research.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Hồi quy logistic

$$p = P(y = 1 \\mid x) = \\sigma(\\beta_0 + \\beta_1 x) = \\frac{1}{1 + e^{-(\\beta_0 + \\beta_1 x)}}, \\qquad \\log\\frac{p}{1-p} = \\beta_0 + \\beta_1 x$$

- Vế phải tuyến tính là **log-odds**; hàm logistic $\\sigma$ đổi log-odds thành xác suất trong $(0, 1)$.
- Tăng $x$ thêm 1 đơn vị → **odds nhân với** $e^{\\beta_1}$.
- Tham số ước lượng bằng MLE (không có công thức đóng như OLS).

**Ví dụ có lời giải 1.** Dự báo VN30F tăng ngày mai; $x$ = momentum đã chuẩn hoá; $\\beta_0 = -0.2$, $\\beta_1 = 0.8$, hôm nay $x = 1$.

1. Log-odds $= -0.2 + 0.8 = 0.6$; odds $= e^{0.6} \\approx 1.82$.
2. $p = 1/(1 + e^{-0.6}) = 1/1.549 \\approx 0.646$.
3. Mỗi độ lệch chuẩn momentum thêm nhân odds với $e^{0.8} \\approx 2.23$.

## Ma trận nhầm lẫn và các độ đo

| | Dự báo dương | Dự báo âm |
|---|---|---|
| **Thật dương** | TP | FN |
| **Thật âm** | FP | TN |

$$\\text{Precision} = \\frac{TP}{TP + FP},\\quad \\text{Recall} = \\frac{TP}{TP + FN},\\quad F_1 = \\frac{2PR}{P + R},\\quad \\text{Accuracy} = \\frac{TP + TN}{N}$$

**Ví dụ có lời giải 2 (chó/mèo trong bài đọc).** TP = 5, FP = 3, FN = 7, TN = 7.

- Precision $= 5/8 = 0.625$; Recall $= 5/12 \\approx 0.417$.
- $F_1 = \\dfrac{2 \\times 0.625 \\times 0.417}{0.625 + 0.417} = 0.5$; Accuracy $= 12/22 \\approx 0.545$.

## Lớp mất cân bằng: accuracy đánh lừa

1 000 phiên, chỉ 20 phiên giảm mạnh (crash). Mô hình "không bao giờ báo crash": accuracy $980/1000 = 98\\%$ nhưng recall $= 0$ — vô dụng.

Mô hình khác gắn cờ 50 phiên, bắt được 15 crash: TP = 15, FP = 35, FN = 5, TN = 945.

- Accuracy $= 960/1000 = 96\\%$ (thấp hơn!), Precision $= 15/50 = 0.30$, Recall $= 15/20 = 0.75$, $F_1 = 0.45/1.05 \\approx 0.43$.
- Đây mới là mô hình có ích để phòng hộ.

**Ngưỡng**: hạ ngưỡng từ 0.5 xuống 0.3 → nhiều dương hơn → recall tăng, precision giảm. Chọn ngưỡng theo **chi phí** của FP (phòng hộ thừa, tốn phí) và FN (bỏ sót crash). Đừng tối ưu recall đơn lẻ (Hayat & Magnier).

\`\`\`python
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score

clf = LogisticRegression().fit(X_tr, y_tr)
p = clf.predict_proba(X_te)[:, 1]
y_hat = (p > 0.3).astype(int)            # ngưỡng chọn theo chi phí, trên validation
print(confusion_matrix(y_te, y_hat))
print(precision_score(y_te, y_hat), recall_score(y_te, y_hat), f1_score(y_te, y_hat))
\`\`\``,
    en: `## Logistic regression

$$p = P(y = 1 \\mid x) = \\sigma(\\beta_0 + \\beta_1 x) = \\frac{1}{1 + e^{-(\\beta_0 + \\beta_1 x)}}, \\qquad \\log\\frac{p}{1-p} = \\beta_0 + \\beta_1 x$$

- The linear right-hand side is the **log-odds**; the logistic function $\\sigma$ turns log-odds into a probability in $(0, 1)$.
- Increasing $x$ by 1 unit **multiplies the odds by** $e^{\\beta_1}$.
- Parameters are estimated by MLE (no closed form, unlike OLS).

**Worked example 1.** Predict whether VN30F rises tomorrow; $x$ = standardized momentum; $\\beta_0 = -0.2$, $\\beta_1 = 0.8$, today $x = 1$.

1. Log-odds $= -0.2 + 0.8 = 0.6$; odds $= e^{0.6} \\approx 1.82$.
2. $p = 1/(1 + e^{-0.6}) = 1/1.549 \\approx 0.646$.
3. Each extra standard deviation of momentum multiplies the odds by $e^{0.8} \\approx 2.23$.

## The confusion matrix and the metrics

| | Predicted positive | Predicted negative |
|---|---|---|
| **Actually positive** | TP | FN |
| **Actually negative** | FP | TN |

$$\\text{Precision} = \\frac{TP}{TP + FP},\\quad \\text{Recall} = \\frac{TP}{TP + FN},\\quad F_1 = \\frac{2PR}{P + R},\\quad \\text{Accuracy} = \\frac{TP + TN}{N}$$

**Worked example 2 (the dogs and cats in the reading).** TP = 5, FP = 3, FN = 7, TN = 7.

- Precision $= 5/8 = 0.625$; Recall $= 5/12 \\approx 0.417$.
- $F_1 = \\dfrac{2 \\times 0.625 \\times 0.417}{0.625 + 0.417} = 0.5$; Accuracy $= 12/22 \\approx 0.545$.

## Imbalanced classes: accuracy misleads

1,000 sessions, only 20 sharp falls (crashes). A model that "never predicts a crash": accuracy $980/1000 = 98\\%$ but recall $= 0$ — useless.

Another model flags 50 sessions and catches 15 crashes: TP = 15, FP = 35, FN = 5, TN = 945.

- Accuracy $= 960/1000 = 96\\%$ (lower!), Precision $= 15/50 = 0.30$, Recall $= 15/20 = 0.75$, $F_1 = 0.45/1.05 \\approx 0.43$.
- This is the model that is actually useful for hedging.

**The threshold**: lowering it from 0.5 to 0.3 → more positives → recall rises, precision falls. Choose it by the **cost** of an FP (unnecessary hedging, paying fees) and of an FN (missing a crash). Do not optimise recall alone (Hayat & Magnier).

\`\`\`python
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score

clf = LogisticRegression().fit(X_tr, y_tr)
p = clf.predict_proba(X_te)[:, 1]
y_hat = (p > 0.3).astype(int)            # threshold chosen by cost, on validation
print(confusion_matrix(y_te, y_hat))
print(precision_score(y_te, y_hat), recall_score(y_te, y_hat), f1_score(y_te, y_hat))
\`\`\``,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What does a logistic model express as a linear combination of the independent variables?",
      choices: ["The log-odds of an event", "The probability itself", "The variance of the errors", "The number of classes"],
      answer: 0,
      explanationVi: "Tuyến tính theo log-odds; xác suất thì đi qua hàm logistic nên phi tuyến.",
      evidence: "a statistical model that models the log-odds of an event as a linear combination of one or more independent variables",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "The logistic regression model by itself is a classifier.",
      answer: "false",
      explanationVi: "Nó mô hình hoá xác suất; chỉ thành bộ phân loại khi chọn thêm ngưỡng.",
      evidence: "does not perform statistical classification (it is not a classifier)",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Precision (also called positive ____ value) is the fraction of relevant instances among the retrieved instances.",
      answer: "predictive",
      explanationVi: "Positive predictive value = precision.",
      evidence: "Precision (also called positive predictive value) is the fraction of relevant instances among the retrieved instances.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each metric with its meaning.",
      pairs: [
        { term: "precision", definition: "ability not to label a negative sample as positive" },
        { term: "recall", definition: "ability to find all the positive samples" },
        { term: "F1", definition: "harmonic mean of precision and recall" },
      ],
      explanationVi: "Precision = chất lượng các dự báo dương; recall = độ phủ; F1 = cân bằng hai cái.",
      evidence:
        "Intuitively, precision is the ability of the classifier not to label as positive a sample that is negative, and recall is the ability of the classifier to find all the positive samples.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "In the dog example, what is the program's recall?",
      choices: ["5/12", "5/8", "7/12", "3/10"],
      answer: 0,
      explanationVi: "Có 12 con chó thật, nhận ra đúng 5 → recall 5/12.",
      evidence: "while its recall is 5/12 (true positives / relevant elements)",
    },
    {
      id: "q6",
      type: "true-false-not-given",
      prompt: "The parameters of logistic regression have a closed-form expression, like linear least squares.",
      answer: "false",
      explanationVi: "MLE cho logistic phải giải bằng thuật toán lặp; OLS mới có công thức đóng.",
      evidence: "This does not have a closed-form expression, unlike linear least squares.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Hayat and Magnier show that a minimal neural network with data leakage reached 99.9% recall.",
      answer: "true",
      explanationVi: "Con số đẹp chỉ vì rò rỉ dữ liệu — minh hoạ đánh giá sai.",
      evidence: "achieving 99.9% recall despite fundamental evaluation flaws",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In one or two sentences, explain why accuracy can be misleading for crash prediction.",
      answer:
        "Crashes are rare, so a model that never predicts a crash already has very high accuracy while catching none of them; precision and recall show how well the rare class is actually detected.",
      explanationVi: "Ý chính: lớp hiếm → accuracy cao giả tạo → dùng precision/recall.",
      evidence: "Higher precision means that an algorithm returns more relevant results than irrelevant ones, and high recall means that an algorithm returns most of the relevant results",
    },
  ],
  glossary: [
    {
      id: "log-odds",
      term: "log-odds",
      pos: "noun",
      definitionEn: "The logarithm of p / (1 − p); the quantity that logistic regression models linearly.",
      meaningVi: "log của odds (logit)",
      exampleSentence:
        "In statistics, a logistic model (or logit model) is a statistical model that models the log-odds of an event as a linear combination of one or more independent variables.",
      kind: "technical",
    },
    {
      id: "logistic-function",
      term: "logistic function",
      pos: "noun",
      definitionEn: "σ(z) = 1 / (1 + e^(−z)), which maps any real number to a probability between 0 and 1.",
      meaningVi: "hàm logistic (sigmoid)",
      exampleSentence:
        "The corresponding probability of the value labeled \"1\" can vary between 0 (certainly the value \"0\") and 1 (certainly the value \"1\"), hence the labeling; the function that converts log-odds to probability is the logistic function, hence the name.",
      kind: "technical",
    },
    {
      id: "binary",
      term: "binary",
      pos: "adjective",
      definitionEn: "Taking only two values, such as 0 and 1.",
      meaningVi: "nhị phân",
      exampleSentence:
        "In binary logistic regression there is a single binary dependent variable, coded by an indicator variable, where the two values are labeled \"0\" and \"1\", while the independent variables can each be a binary variable (two classes, coded by an indicator variable) or a continuous variable (any real value).",
      kind: "technical",
    },
    {
      id: "cutoff",
      term: "cutoff",
      pos: "noun",
      definitionEn: "A threshold on the predicted probability that separates the two classes.",
      meaningVi: "ngưỡng cắt",
      exampleSentence:
        "The logistic regression model itself simply models probability of output in terms of input and does not perform statistical classification (it is not a classifier), though it can be used to make a classifier, for instance by choosing a cutoff value and classifying inputs with probability greater than the cutoff as one class, below the cutoff as the other; this is a common way to make a binary classifier.",
      kind: "technical",
    },
    {
      id: "mle",
      term: "maximum-likelihood estimation",
      pos: "noun",
      definitionEn: "Choosing parameters that make the observed data most probable.",
      meaningVi: "ước lượng hợp lý cực đại (MLE)",
      exampleSentence: "The parameters of a logistic regression are most commonly estimated by maximum-likelihood estimation (MLE).",
      kind: "technical",
    },
    {
      id: "precision",
      term: "precision",
      pos: "noun",
      definitionEn: "TP / (TP + FP): the share of predicted positives that are truly positive.",
      meaningVi: "độ chính xác của dự báo dương (precision)",
      exampleSentence: "Precision (also called positive predictive value) is the fraction of relevant instances among the retrieved instances.",
      kind: "technical",
    },
    {
      id: "recall",
      term: "recall",
      pos: "noun",
      definitionEn: "TP / (TP + FN): the share of actual positives that the model finds.",
      meaningVi: "độ phủ (recall)",
      exampleSentence: "Recall (also known as sensitivity) is the fraction of relevant instances that were retrieved.",
      kind: "technical",
    },
    {
      id: "false-positive",
      term: "false positive",
      pos: "noun",
      definitionEn: "A negative case wrongly predicted as positive.",
      meaningVi: "dương tính giả",
      exampleSentence: "Of the eight elements identified as dogs, only five actually are dogs (true positives), while the other three are cats (false positives).",
      kind: "technical",
    },
    {
      id: "harmonic-mean",
      term: "harmonic mean",
      pos: "noun",
      definitionEn: "n divided by the sum of reciprocals; it is pulled towards the smaller value.",
      meaningVi: "trung bình điều hoà",
      exampleSentence: "The F-measure (Fβ and F1 measures) can be interpreted as a weighted harmonic mean of the precision and recall.",
      kind: "technical",
    },
    {
      id: "threshold",
      term: "threshold",
      pos: "noun",
      definitionEn: "A cut-off value; scores above it are labelled positive.",
      meaningVi: "ngưỡng",
      exampleSentence:
        "The precision_recall_curve computes a precision-recall curve from the ground truth label and a score given by the classifier by varying a decision threshold.",
      kind: "technical",
    },
  ],
};
