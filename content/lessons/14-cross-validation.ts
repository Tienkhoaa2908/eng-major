import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-29";

export const lesson14: Lesson = {
  id: "cross-validation",
  number: 14,
  moduleId: "m3",
  title: { en: "Cross-validation and model selection", vi: "Cross-validation và chọn mô hình" },
  readingSkill: "Câu bị động trong phương pháp",
  objectivesVi: [
    "Mô tả quy trình k-fold cross-validation và tính điểm CV (trung bình, độ lệch chuẩn).",
    "Giải thích vì sao k-fold xáo trộn sai với chuỗi thời gian; dùng TimeSeriesSplit / walk-forward.",
    "Tính kích thước các fold của TimeSeriesSplit và dùng khoảng đệm (gap) khi nhãn kéo dài nhiều phiên.",
    "Đọc phần phương pháp của một paper: nhận ra cái gì được làm, trên dữ liệu nào, kiểm định ra sao.",
  ],
  prerequisites: ["ml-problem-framing", "bias-variance"],
  readingSkillDetail: {
    explanationVi: `Phần **Methods** của paper và docs gần như toàn câu bị động. Bài 8 đã học các mẫu cơ bản; ở đây tập trung vào cách đọc **một quy trình** viết bằng bị động.

| Câu bị động | Hỏi lại thành câu chủ động |
|---|---|
| the training set **is split into** k smaller sets | *Ai/cái gì chia?* → người làm thí nghiệm chia tập train thành k phần |
| multiple rounds **are performed** using different partitions | lặp nhiều vòng với các cách chia khác nhau |
| the validation results **are combined** (e.g. averaged) | kết quả được gộp — *bằng cách nào?* → lấy trung bình |
| a model **is trained using** k-1 of the folds | huấn luyện trên k−1 phần |
| time series data **is characterized by** … | đặc điểm của dữ liệu chuỗi thời gian là … |

Mẹo: với mỗi câu bị động trong phần phương pháp, gạch chân **động từ V3** và **"using / with / on / by + …"** ngay sau nó — đó là *công cụ* và *dữ liệu* của bước đó.`,
    examples: [
      "To reduce variability, in most methods multiple rounds of cross-validation are performed using different partitions, and the validation results are combined (e.g. averaged) over the rounds to give an estimate of the model's predictive performance.",
      "In the basic approach, called k-fold CV, the training set is split into k smaller sets (other approaches are described below, but generally follow the same principles).",
      "A model is trained using k-1 of the folds as training data;",
      "Time series data is characterized by the correlation between observations that are near in time (autocorrelation).",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: in 5-fold cross-validation, how many times is a model trained?",
      choices: ["5 times", "Once", "4 times", "6 times"],
      answer: 0,
      explanationVi: "Mỗi fold lần lượt làm phần đánh giá một lần → 5 lần huấn luyện.",
      evidence: "The following procedure is followed for each of the k \"folds\":",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: shuffling daily price data before cross-validation is safe.",
      answer: "false",
      explanationVi: "Quan sát gần nhau về thời gian tương quan với nhau; xáo trộn làm điểm CV lạc quan sai.",
      evidence:
        "However, classical cross-validation techniques such as KFold and ShuffleSplit assume the samples are independent and identically distributed, and would result in unreasonable correlation between training and testing instances",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Cross-validation (statistics)",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Cross-validation_(statistics)",
        title: "Cross-validation (statistics) — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1378616325.",
      },
      text: `Cross-validation, sometimes called rotation estimation or out-of-sample testing, is any of various similar model validation techniques for assessing how the results of a statistical analysis will generalize to an independent data set.

Cross-validation includes resampling and sample splitting methods that use different portions of the data to test and train a model on different iterations. It is often used in settings where the goal is prediction, and one wants to estimate how accurately a predictive model will perform in practice. It can also be used to assess the quality of a fitted model and the stability of its parameters.

In a prediction problem, a model is usually given a dataset of known data on which training is run (training dataset), and a dataset of unknown data (or first seen data) against which the model is tested (called the validation dataset or testing set). The goal of cross-validation is to test the model's ability to predict new data that was not used in estimating it, in order to flag problems like overfitting or selection bias and to give an insight on how the model will generalize to an independent dataset (i.e., an unknown dataset, for instance from a real problem).

One round of cross-validation involves partitioning a sample of data into complementary subsets, performing the analysis on one subset (called the training set), and validating the analysis on the other subset (called the validation set or testing set). To reduce variability, in most methods multiple rounds of cross-validation are performed using different partitions, and the validation results are combined (e.g. averaged) over the rounds to give an estimate of the model's predictive performance.

In summary, cross-validation combines (averages) measures of fitness in prediction to derive a more accurate estimate of model prediction performance.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Why are multiple rounds of cross-validation performed?",
          choices: ["To reduce variability", "To make training faster", "To use more training data", "To avoid a separate test set"],
          answer: 0,
          explanationVi: "Một lần chia có thể may hoặc xui; trung bình nhiều vòng cho ước lượng ổn định hơn.",
          evidence: "To reduce variability, in most methods multiple rounds of cross-validation are performed using different partitions",
        },
      ],
    },
    {
      id: "r2",
      title: "scikit-learn: why cross-validate, and k-fold",
      level: "C1",
      source: {
        url: "https://scikit-learn.org/stable/modules/cross_validation.html",
        title: "Cross-validation: evaluating estimator performance — scikit-learn documentation",
        author: "The scikit-learn developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích phần mở đầu của doc/modules/cross_validation.rst trong repo scikit-learn/scikit-learn (BSD-3-Clause); bỏ ký hiệu reStructuredText, chữ đậm, hình, ví dụ code và câu về chữ \"experiment\".",
      },
      text: `Learning the parameters of a prediction function and testing it on the same data is a methodological mistake: a model that would just repeat the labels of the samples that it has just seen would have a perfect score but would fail to predict anything useful on yet-unseen data. This situation is called overfitting. To avoid it, it is common practice when performing a (supervised) machine learning experiment to hold out part of the available data as a test set X_test, y_test.

When evaluating different settings ("hyperparameters") for estimators, such as the C setting that must be manually set for an SVM, there is still a risk of overfitting on the test set because the parameters can be tweaked until the estimator performs optimally. This way, knowledge about the test set can "leak" into the model and evaluation metrics no longer report on generalization performance. To solve this problem, yet another part of the dataset can be held out as a so-called "validation set": training proceeds on the training set, after which evaluation is done on the validation set, and when the experiment seems to be successful, final evaluation can be done on the test set.

However, by partitioning the available data into three sets, we drastically reduce the number of samples which can be used for learning the model, and the results can depend on a particular random choice for the pair of (train, validation) sets.

A solution to this problem is a procedure called cross-validation (CV for short). A test set should still be held out for final evaluation, but the validation set is no longer needed when doing CV. In the basic approach, called k-fold CV, the training set is split into k smaller sets (other approaches are described below, but generally follow the same principles). The following procedure is followed for each of the k "folds":
A model is trained using k-1 of the folds as training data;
the resulting model is validated on the remaining part of the data (i.e., it is used as a test set to compute a performance measure such as accuracy).
The performance measure reported by k-fold cross-validation is then the average of the values computed in the loop.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "Tuning hyperparameters on the test set can make the test score too optimistic.",
          answer: "true",
          explanationVi: "Chỉnh tới khi test đẹp → thông tin test \"rò\" vào mô hình.",
          evidence: "This way, knowledge about the test set can \"leak\" into the model and evaluation metrics no longer report on generalization performance.",
        },
      ],
    },
    {
      id: "r3",
      title: "scikit-learn: cross-validation of time series data",
      level: "C1",
      source: {
        url: "https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-of-time-series-data",
        title: "Cross-validation: evaluating estimator performance — scikit-learn documentation",
        author: "The scikit-learn developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích mục Cross validation of time series data và Time Series Split trong doc/modules/cross_validation.rst (BSD-3-Clause); bỏ ký hiệu reStructuredText, giữ ba dòng kết quả của ví dụ, bỏ phần code còn lại.",
      },
      text: `Time series data is characterized by the correlation between observations that are near in time (autocorrelation). However, classical cross-validation techniques such as KFold and ShuffleSplit assume the samples are independent and identically distributed, and would result in unreasonable correlation between training and testing instances (yielding poor estimates of generalization error) on time series data. Therefore, it is very important to evaluate our model for time series data on the "future" observations least like those that are used to train the model. To achieve this, one solution is provided by TimeSeriesSplit.

TimeSeriesSplit is a variation of k-fold which returns first k folds as train set and the (k+1) th fold as test set. Note that unlike standard cross-validation methods, successive training sets are supersets of those that come before them. Also, it adds all surplus data to the first training partition, which is always used to train the model.

Example of 3-split time series cross-validation on a dataset with 6 samples:
[0 1 2] [3]
[0 1 2 3] [4]
[0 1 2 3 4] [5]`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "Time series data is characterized by the correlation between observations that are near in time, called ____.",
          answer: "autocorrelation",
          accept: ["auto-correlation"],
          explanationVi: "Tự tương quan: hôm nay giống hôm qua hơn giống một ngày ngẫu nhiên.",
          evidence: "Time series data is characterized by the correlation between observations that are near in time (autocorrelation).",
        },
      ],
    },
    {
      id: "r4",
      title: "Walk-forward validation for trading signals (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2512.12924",
        title: "Interpretable Hypothesis-Driven Trading: A Rigorous Walk-Forward Validation Framework for Market Microstructure Signals — arXiv:2512.12924",
        author: "Gagan Deep, Akash Deep, William Lamptey",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 1–4 và câu 6 của abstract.",
      },
      text: `We develop a rigorous walk-forward validation framework for algorithmic trading designed to mitigate overfitting and lookahead bias. Our methodology combines interpretable hypothesis-driven signal generation with reinforcement learning and strict out-of-sample testing. The framework enforces strict information set discipline, employs rolling window validation across 34 independent test periods, maintains complete interpretability through natural language hypothesis explanations, and incorporates realistic transaction costs and position constraints. Validating five market microstructure patterns across 100 US equities from 2015 to 2024, the system yields modest annualized returns (0.55%, Sharpe ratio 0.33) with exceptional downside protection (maximum drawdown -2.76%) and market-neutral characteristics (beta = 0.058). We report statistically insignificant aggregate results (p-value 0.34) to demonstrate a reproducible, honest validation protocol that prioritizes interpretability and extends naturally to advanced hypothesis generators, including large language models.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "Across how many independent test periods is the rolling window validation run?",
          choices: ["34", "5", "100", "9"],
          answer: 0,
          explanationVi: "34 giai đoạn kiểm tra độc lập; 5 là số mẫu hình, 100 là số cổ phiếu.",
          evidence: "employs rolling window validation across 34 independent test periods",
        },
      ],
    },
  ],
  lecture: {
    vi: `## k-fold cross-validation

1. Giữ riêng tập test.
2. Chia phần còn lại thành $k$ phần (fold).
3. Với mỗi $i = 1..k$: huấn luyện trên $k-1$ fold, đánh giá trên fold $i$.
4. Điểm CV = trung bình $k$ điểm; độ lệch chuẩn cho biết độ ổn định.

**Ví dụ có lời giải.** 1 000 mẫu, 5-fold → mỗi fold 200 mẫu; mỗi lần huấn luyện trên 800 mẫu. Năm điểm accuracy: $0.52, 0.55, 0.50, 0.54, 0.49$.

- Trung bình $= 2.60/5 = 0.52$.
- Độ lệch: $0, 0.03, -0.02, 0.02, -0.03$ → $\\sigma = \\sqrt{(0 + 9 + 4 + 4 + 9)\\times 10^{-4}/5} = \\sqrt{5.2\\times 10^{-4}} \\approx 0.023$.
- Báo cáo: *CV accuracy 0.52 ± 0.02*. Hai mô hình chênh nhau 0.005 là không đáng kể.

Chọn mô hình: so điểm CV của các ứng viên (siêu tham số), chọn tốt nhất, **huấn luyện lại trên toàn bộ phần train**, rồi đánh giá **một lần** trên test.

## Chuỗi thời gian: walk-forward

k-fold xáo trộn giả định mẫu **độc lập, cùng phân phối (i.i.d.)**. Giá thị trường có tự tương quan và chế độ (regime) → train chứa "hàng xóm" của test → điểm quá đẹp. Dùng **TimeSeriesSplit** (cửa sổ mở rộng) hoặc cửa sổ trượt cố định:

| Fold | Train | Test |
|---|---|---|
| 1 | phiên 0–419 | 420–835 |
| 2 | 0–835 | 836–1 251 |
| 3 | 0–1 251 | 1 252–1 667 |
| 4 | 0–1 667 | 1 668–2 083 |
| 5 | 0–2 083 | 2 084–2 499 |

Với 2 500 phiên và \`n_splits=5\`: mỗi fold test có $\\lfloor 2500/6 \\rfloor = 416$ phiên; fold train đầu tiên nhận phần dư $2500 - 5\\times 416 = 420$ phiên.

**Khoảng đệm (gap / embargo).** Nếu nhãn là lợi suất 5 phiên tới, mẫu cuối của train "nhìn thấy" 5 phiên đầu của test → bỏ 5 mẫu ở cuối train: \`gap=5\`.

\`\`\`python
from sklearn.model_selection import TimeSeriesSplit, cross_val_score

tscv = TimeSeriesSplit(n_splits=5, gap=5)
scores = cross_val_score(model, X, y, cv=tscv)   # model là pipeline (bài 12)
print(scores.mean(), scores.std())
\`\`\`

## Liên hệ dự án VN30F

Một khung đánh giá trung thực (như Deep et al.): walk-forward nhiều giai đoạn, phí giao dịch thực tế, báo cáo cả kết quả **không có ý nghĩa thống kê** (p = 0.34). Nếu chiến lược VN30F chỉ tốt ở 1–2 fold, đó là dấu hiệu phụ thuộc chế độ thị trường, không phải alpha bền vững.`,
    en: `## k-fold cross-validation

1. Hold out a test set.
2. Split the rest into $k$ parts (folds).
3. For each $i = 1..k$: train on $k-1$ folds, evaluate on fold $i$.
4. CV score = the mean of the $k$ scores; the standard deviation shows stability.

**Worked example.** 1,000 samples, 5-fold → 200 samples per fold; each training run uses 800 samples. Five accuracy scores: $0.52, 0.55, 0.50, 0.54, 0.49$.

- Mean $= 2.60/5 = 0.52$.
- Deviations: $0, 0.03, -0.02, 0.02, -0.03$ → $\\sigma = \\sqrt{(0 + 9 + 4 + 4 + 9)\\times 10^{-4}/5} = \\sqrt{5.2\\times 10^{-4}} \\approx 0.023$.
- Report: *CV accuracy 0.52 ± 0.02*. Two models 0.005 apart are not meaningfully different.

Model selection: compare the CV scores of the candidates (hyperparameters), pick the best, **refit on the whole training part**, then evaluate **once** on the test set.

## Time series: walk-forward

Shuffled k-fold assumes samples are **independent and identically distributed (i.i.d.)**. Market prices have autocorrelation and regimes → the training set contains the test set's "neighbours" → scores look too good. Use **TimeSeriesSplit** (an expanding window) or a fixed rolling window:

| Fold | Train | Test |
|---|---|---|
| 1 | sessions 0–419 | 420–835 |
| 2 | 0–835 | 836–1,251 |
| 3 | 0–1,251 | 1,252–1,667 |
| 4 | 0–1,667 | 1,668–2,083 |
| 5 | 0–2,083 | 2,084–2,499 |

With 2,500 sessions and \`n_splits=5\`: each test fold has $\\lfloor 2500/6 \\rfloor = 416$ sessions; the first training fold gets the surplus, $2500 - 5\\times 416 = 420$ sessions.

**Gap / embargo.** If the label is the next 5-session return, the last training samples "see" the first 5 test sessions → drop 5 samples at the end of training: \`gap=5\`.

\`\`\`python
from sklearn.model_selection import TimeSeriesSplit, cross_val_score

tscv = TimeSeriesSplit(n_splits=5, gap=5)
scores = cross_val_score(model, X, y, cv=tscv)   # model is a pipeline (lesson 12)
print(scores.mean(), scores.std())
\`\`\`

## Link to the VN30F project

An honest evaluation framework (like Deep et al.): walk-forward over many periods, realistic trading costs, and reporting **statistically insignificant** results too (p = 0.34). If a VN30F strategy only works in 1–2 folds, that signals regime dependence, not durable alpha.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Which is another name for cross-validation?",
      choices: ["Out-of-sample testing", "In-sample fitting", "Bootstrap aggregating", "Model selection"],
      answer: 0,
      explanationVi: "Cross-validation còn gọi là rotation estimation hoặc out-of-sample testing.",
      evidence: "Cross-validation, sometimes called rotation estimation or out-of-sample testing",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "When doing k-fold CV, a separate validation set is still needed.",
      answer: "false",
      explanationVi: "CV thay thế tập validation; vẫn cần giữ tập test riêng.",
      evidence: "A test set should still be held out for final evaluation, but the validation set is no longer needed when doing CV.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "The performance measure reported by k-fold cross-validation is the ____ of the values computed in the loop.",
      answer: "average",
      accept: ["mean"],
      explanationVi: "Điểm CV = trung bình điểm của k vòng.",
      evidence: "The performance measure reported by k-fold cross-validation is then the average of the values computed in the loop.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each scheme with how it splits the data.",
      pairs: [
        { term: "k-fold", definition: "each fold is used once for testing, the other k-1 for training" },
        { term: "TimeSeriesSplit", definition: "train on the first k folds, test on fold k+1" },
        { term: "holdout test set", definition: "kept aside for one final evaluation" },
      ],
      explanationVi: "k-fold xoay vòng; TimeSeriesSplit tiến dần theo thời gian; test để dành đến cuối.",
      evidence: "TimeSeriesSplit is a variation of k-fold which returns first k folds as train set and the (k+1) th fold as test set.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "Why are KFold and ShuffleSplit unsuitable for time series?",
      choices: ["They assume the samples are independent and identically distributed", "They place future observations only in the test set, never in training", "They need more samples than a typical time series contains", "They cannot be combined with a scikit-learn pipeline or a scaler"],
      answer: 0,
      explanationVi: "Giả định i.i.d. sai với chuỗi thời gian vì có tự tương quan.",
      evidence: "classical cross-validation techniques such as KFold and ShuffleSplit assume the samples are independent and identically distributed",
    },
    {
      id: "q6",
      type: "true-false-not-given",
      prompt: "In TimeSeriesSplit, each training set contains all the training data of the previous splits.",
      answer: "true",
      explanationVi: "Cửa sổ mở rộng: tập train sau là tập chứa (superset) tập train trước.",
      evidence: "Note that unlike standard cross-validation methods, successive training sets are supersets of those that come before them.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Deep et al. report statistically significant aggregate results.",
      answer: "false",
      explanationVi: "Họ báo cáo kết quả tổng thể không có ý nghĩa thống kê (p = 0.34) để minh hoạ quy trình trung thực.",
      evidence: "We report statistically insignificant aggregate results (p-value 0.34)",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In one or two sentences, explain why a single train/validation split can be misleading.",
      answer:
        "With a single split the score depends on which particular samples happened to land in the validation set, so it can be lucky or unlucky; averaging over several folds gives a more stable estimate of performance.",
      explanationVi: "Ý chính: một lần chia phụ thuộc ngẫu nhiên → nhiều fold, lấy trung bình.",
      evidence: "and the results can depend on a particular random choice for the pair of (train, validation) sets",
    },
  ],
  glossary: [
    {
      id: "cross-validation",
      term: "cross-validation",
      pos: "noun",
      definitionEn: "Estimating out-of-sample performance by training and testing on different portions of the data in several rounds.",
      meaningVi: "kiểm định chéo",
      exampleSentence: "In summary, cross-validation combines (averages) measures of fitness in prediction to derive a more accurate estimate of model prediction performance.",
      kind: "technical",
    },
    {
      id: "out-of-sample",
      term: "out-of-sample",
      pos: "adjective",
      definitionEn: "On data that were not used to fit the model.",
      meaningVi: "ngoài mẫu",
      exampleSentence:
        "Cross-validation, sometimes called rotation estimation or out-of-sample testing, is any of various similar model validation techniques for assessing how the results of a statistical analysis will generalize to an independent data set.",
      kind: "technical",
    },
    {
      id: "resampling",
      term: "resampling",
      pos: "noun",
      definitionEn: "Repeatedly drawing subsets of the data to estimate how results vary.",
      meaningVi: "lấy mẫu lại",
      exampleSentence: "Cross-validation includes resampling and sample splitting methods that use different portions of the data to test and train a model on different iterations.",
      kind: "technical",
    },
    {
      id: "fold",
      term: "fold",
      pos: "noun",
      definitionEn: "One of the k parts the data are split into in k-fold cross-validation.",
      meaningVi: "phần (fold)",
      exampleSentence: "The following procedure is followed for each of the k \"folds\":",
      kind: "technical",
    },
    {
      id: "variability",
      term: "variability",
      pos: "noun",
      definitionEn: "How much a result changes from one sample or run to another.",
      meaningVi: "độ biến thiên",
      exampleSentence:
        "To reduce variability, in most methods multiple rounds of cross-validation are performed using different partitions, and the validation results are combined (e.g. averaged) over the rounds to give an estimate of the model's predictive performance.",
      kind: "academic",
    },
    {
      id: "autocorrelation",
      term: "autocorrelation",
      pos: "noun",
      definitionEn: "Correlation of a series with its own past values.",
      meaningVi: "tự tương quan",
      exampleSentence: "Time series data is characterized by the correlation between observations that are near in time (autocorrelation).",
      kind: "technical",
    },
    {
      id: "iid",
      term: "independent and identically distributed",
      pos: "phrase",
      definitionEn: "Each sample is drawn from the same distribution and does not depend on the others (i.i.d.).",
      meaningVi: "độc lập và cùng phân phối (i.i.d.)",
      exampleSentence:
        "However, classical cross-validation techniques such as KFold and ShuffleSplit assume the samples are independent and identically distributed, and would result in unreasonable correlation between training and testing instances (yielding poor estimates of generalization error) on time series data.",
      kind: "technical",
    },
    {
      id: "superset",
      term: "superset",
      pos: "noun",
      definitionEn: "A set that contains every element of another set.",
      meaningVi: "tập bao (tập cha)",
      exampleSentence: "Note that unlike standard cross-validation methods, successive training sets are supersets of those that come before them.",
      kind: "academic",
    },
    {
      id: "walk-forward",
      term: "walk-forward",
      pos: "adjective",
      definitionEn: "Repeatedly training on the past and testing on the next period, moving forward in time.",
      meaningVi: "kiểm định tiến dần theo thời gian (walk-forward)",
      exampleSentence: "We develop a rigorous walk-forward validation framework for algorithmic trading designed to mitigate overfitting and lookahead bias.",
      kind: "technical",
    },
    {
      id: "mitigate",
      term: "mitigate",
      pos: "verb",
      definitionEn: "To make something bad less severe.",
      meaningVi: "giảm nhẹ",
      exampleSentence: "We develop a rigorous walk-forward validation framework for algorithmic trading designed to mitigate overfitting and lookahead bias.",
      kind: "academic",
    },
  ],
};
