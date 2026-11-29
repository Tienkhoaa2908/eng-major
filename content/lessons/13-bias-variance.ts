import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-29";

export const lesson13: Lesson = {
  id: "bias-variance",
  number: 13,
  moduleId: "m3",
  title: { en: "Bias–variance trade-off, overfitting and regularization", vi: "Bias–variance, overfitting, regularization" },
  readingSkill: "Nguyên nhân – kết quả",
  objectivesVi: [
    "Phát biểu phân rã sai số kỳ vọng thành bias², variance và sai số không giảm được.",
    "Nhận diện underfitting và overfitting qua sai số train so với validation.",
    "Giải thích ridge (L2) và lasso (L1): phạt độ lớn hệ số, đổi một chút bias lấy nhiều variance.",
    "Tính tay hiệu ứng co rút (shrinkage) và giải thích vì sao Sharpe trong mẫu giảm khi ra ngoài mẫu.",
  ],
  prerequisites: ["bayesian-inference", "linear-regression", "ml-problem-framing"],
  readingSkillDetail: {
    explanationVi: `Bài 6 đã giới thiệu từ nối nhân quả (because, hence, thus). Bài này thêm các **động từ nhân quả** — rất hay gặp khi giải thích lỗi của mô hình.

| Động từ / cụm | Hướng | Ví dụ |
|---|---|---|
| **X can cause Y** | nguyên nhân → kết quả | High bias can cause … underfitting |
| **Y may result from X** | kết quả ← nguyên nhân | High variance may result from … noise |
| **X causes Y but offers Z** | nguyên nhân → mặt hại + mặt lợi | shrinkage causes a bias … but offers advantages |
| **resulting from X** | (cái gì đó) sinh ra từ X | irreducible error, resulting from noise |
| **due to X** | vì X | due to its tendency to prefer … |
| **X diminishes / increases when Y** | kết quả thay đổi theo điều kiện | diminishes for complex strategies |

Mẹo: **cause** và **result from** ngược chiều nhau. "A causes B" = "B results from A". Hãy vẽ mũi tên A → B khi đọc.`,
    examples: [
      "High bias can cause an algorithm to miss the relevant relations between features and target outputs (underfitting).",
      "High variance may result from an algorithm modeling the random noise in the training data (overfitting).",
      "This shrinkage causes a bias of the estimated coefficients but it offers at least two advantages w.r.t. ordinary least squares:",
      "We find that the out-of-sample \"replication ratio\" diminishes for complex strategies with many assets based on many weak rather than a few strong trading signals, and increases when more training data is used.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: a model fits the training data perfectly but predicts new data badly. What is this called?",
      choices: ["Overfitting", "Underfitting", "Normalization", "Imputation"],
      answer: 0,
      explanationVi: "Khớp quá sát dữ liệu huấn luyện (kể cả nhiễu) → overfitting.",
      evidence:
        "In mathematical modeling, overfitting is the production of an analysis that corresponds too closely or exactly to a particular set of data and may therefore fail to fit to additional data or predict future observations reliably.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: a trading strategy usually performs worse out of sample than in sample.",
      answer: "true",
      explanationVi: "Hiệu quả trong mẫu luôn bị thổi phồng do overfitting; ra ngoài mẫu sẽ giảm.",
      evidence: "We study how much the in-sample performance of trading strategies based on linear predictive models is reduced out-of-sample due to overfitting.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Bias–variance tradeoff",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Bias%E2%80%93variance_tradeoff",
        title: "Bias–variance tradeoff — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1360011387.",
      },
      text: `In statistics and machine learning, the bias–variance tradeoff describes the relationship between a model's complexity, the accuracy of its predictions, and how well it can make predictions on previously unseen data that were not used to train the model. In general, as the number of tunable parameters in a model increases, it becomes more flexible, and can better fit a training data set. That is, the model has lower error or lower bias. However, for more flexible models, there will tend to be greater variance to the model fit each time we take a set of samples to create a new training data set. It is said that there is greater variance in the model's estimated parameters.

The bias–variance dilemma or bias–variance problem is the conflict in trying to simultaneously minimize these two sources of error that prevent supervised learning algorithms from generalizing beyond their training set:
The bias error is an error from erroneous assumptions in the learning algorithm. High bias can cause an algorithm to miss the relevant relations between features and target outputs (underfitting).
The variance is an error from sensitivity to small fluctuations in the training set. High variance may result from an algorithm modeling the random noise in the training data (overfitting).

The bias–variance decomposition is a way of analyzing a learning algorithm's expected generalization error with respect to a particular problem as a sum of three terms, the bias, variance, and a quantity called the irreducible error, resulting from noise in the problem itself.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "What happens to variance as a model becomes more flexible?",
          choices: ["It tends to increase", "It tends to decrease", "It stays roughly constant", "It turns into bias"],
          answer: 0,
          explanationVi: "Mô hình linh hoạt hơn → bias giảm nhưng variance tăng: đổi tập train là kết quả thay đổi nhiều.",
          evidence: "However, for more flexible models, there will tend to be greater variance to the model fit each time we take a set of samples to create a new training data set.",
        },
      ],
    },
    {
      id: "r2",
      title: "Overfitting",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Overfitting",
        title: "Overfitting — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1374396766; lược đoạn 4 (tham chiếu hình) và đoạn 5.",
      },
      text: `In mathematical modeling, overfitting is the production of an analysis that corresponds too closely or exactly to a particular set of data and may therefore fail to fit to additional data or predict future observations reliably. An overfitted model is a mathematical model that contains more parameters than can be justified by the data. In the special case of a model that consists of a polynomial function, these parameters represent the degree of a polynomial. The essence of overfitting is to unknowingly extract some of the residual variation (i.e., noise) as if that variation represents the underlying model structure.

Underfitting occurs when a mathematical model cannot adequately capture the underlying structure of the data. An under-fitted model is a model that is missing some parameters or terms that would appear in a correctly specified model. Underfitting would occur, for example, when fitting a linear model to nonlinear data. Such a model will tend to have poor predictive performance.

The possibility of over-fitting exists when the criterion used for selecting the model is not the same as the criterion used to judge the suitability of a model. For example, a model might be selected by maximizing its performance on some set of training data, yet its suitability might be determined by its ability to perform well on unseen data; overfitting occurs when a model begins to "memorize" training data rather than "learning" to generalize from a trend.

To lessen the chance or amount of overfitting, several techniques are available (e.g., model comparison, cross-validation, regularization, early stopping, pruning, Bayesian priors, or dropout). The basis of some techniques is to either (1) explicitly penalize overly complex models or (2) test the model's ability to generalize by evaluating its performance on a set of data not used for training, which is assumed to approximate the typical unseen data that a model will encounter.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "Fitting a linear model to nonlinear data is an example of underfitting.",
          answer: "true",
          explanationVi: "Mô hình quá đơn giản, thiếu thành phần cần thiết → underfitting.",
          evidence: "Underfitting would occur, for example, when fitting a linear model to nonlinear data.",
        },
      ],
    },
    {
      id: "r3",
      title: "scikit-learn: ridge and lasso",
      level: "C1",
      source: {
        url: "https://scikit-learn.org/stable/modules/linear_model.html#ridge-regression-and-classification",
        title: "Linear Models — scikit-learn documentation",
        author: "The scikit-learn developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích mục Ridge regression (đoạn đầu và ghi chú Penalty and feature standardization) và đoạn đầu mục Lasso trong doc/modules/linear_model.rst của repo scikit-learn/scikit-learn (BSD-3-Clause); công thức LaTeX viết lại bằng ký tự thường, bỏ ký hiệu reStructuredText và chú thích [HK1970].",
      },
      text: `Ridge regression addresses some of the problems of Ordinary Least Squares by imposing a penalty on the size of the coefficients in the form of an ℓ2-norm. The ridge coefficients minimize a penalized residual sum of squares:
min over w of ||Xw − y||₂² + α||w||₂²

The penalty strength α ≥ 0 controls the amount of shrinkage of the estimated coefficients: the larger the value of α, the greater the amount of shrinkage toward zero. This shrinkage causes a bias of the estimated coefficients but it offers at least two advantages w.r.t. ordinary least squares:
The estimated coefficients become more robust to collinearity and ill-conditioning.
For an appropriate choice of alpha, the expected out-of-sample squared error (risk) is lower, i.e. the expected prediction accuracy is better.

Because Ridge penalizes coefficient magnitudes, feature scales matter: for a comparable effect on the target, a feature with larger values can have a smaller coefficient and be penalized less. Standardizing features makes the penalty more comparable across them.

The Lasso is a linear model that estimates sparse coefficients, meaning that it is able to set coefficients exactly to zero. A feature with a zero coefficient could be excluded from the model. Lasso is useful in some contexts due to its tendency to prefer solutions with fewer non-zero coefficients, effectively reducing the number of features upon which the given solution is dependent.`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "The larger the value of α, the greater the amount of ____ toward zero.",
          answer: "shrinkage",
          explanationVi: "α lớn → hệ số bị kéo về 0 mạnh hơn.",
          evidence: "the larger the value of α, the greater the amount of shrinkage toward zero",
        },
      ],
    },
    {
      id: "r4",
      title: "In-sample versus out-of-sample Sharpe ratios (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2501.03938",
        title: "In-Sample and Out-of-Sample Sharpe Ratios for Linear Predictive Models — arXiv:2501.03938",
        author: "Antoine Jacquier, Johannes Muhle-Karbe, Joseph Mulligan",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Ba câu đầu của abstract.",
      },
      text: `We study how much the in-sample performance of trading strategies based on linear predictive models is reduced out-of-sample due to overfitting. More specifically, we compute the in- and out-of-sample means and variances of the corresponding PnLs and use these to derive a closed-form approximation for the corresponding Sharpe ratios. We find that the out-of-sample "replication ratio" diminishes for complex strategies with many assets based on many weak rather than a few strong trading signals, and increases when more training data is used.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What makes the out-of-sample replication ratio increase?",
          choices: ["Using more training data", "Using many weak signals", "Trading more assets", "Making the strategy more complex"],
          answer: 0,
          explanationVi: "Nhiều dữ liệu train hơn → ước lượng ít nhiễu hơn → hiệu quả ngoài mẫu gần trong mẫu hơn.",
          evidence: "and increases when more training data is used",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Phân rã sai số

Với $y = f(x) + \\varepsilon$, $\\operatorname{Var}(\\varepsilon) = \\sigma^2$, sai số bình phương kỳ vọng của mô hình $\\hat f$ tại một điểm:

$$E\\big[(y - \\hat f(x))^2\\big] = \\underbrace{\\big(E[\\hat f(x)] - f(x)\\big)^2}_{\\text{bias}^2} + \\underbrace{\\operatorname{Var}\\big(\\hat f(x)\\big)}_{\\text{variance}} + \\underbrace{\\sigma^2}_{\\text{irreducible}}$$

| | Mô hình quá đơn giản | Mô hình quá phức tạp |
|---|---|---|
| Bias | cao | thấp |
| Variance | thấp | cao |
| Sai số train | cao | rất thấp |
| Sai số validation | cao | cao |
| Tên gọi | underfitting | overfitting |

Dấu hiệu overfitting: **sai số train thấp, sai số validation cao**, khoảng cách lớn dần khi tăng độ phức tạp.

## Ví dụ có lời giải 1: co rút giảm MSE

Ước lượng lợi suất kỳ vọng $\\mu = 1$ bằng trung bình mẫu $\\bar x$ có $\\operatorname{Var}(\\bar x) = 1$ (dữ liệu tài chính rất nhiễu). Xét ước lượng co rút $\\hat\\mu_c = c\\,\\bar x$:

$$\\text{MSE}(c) = \\underbrace{(c-1)^2 \\mu^2}_{\\text{bias}^2} + \\underbrace{c^2 \\cdot 1}_{\\text{variance}}$$

- $c = 1$ (không co rút): $\\text{MSE} = 0 + 1 = 1$.
- $c = 0.5$: $\\text{MSE} = 0.25 + 0.25 = 0.5$ — **giảm một nửa** dù có bias.

Đây là lý do co rút (Bayes ở bài 6, ridge, Black–Litterman) hiệu quả với dữ liệu nhiễu.

## Regularization: ridge và lasso

$$\\text{Ridge:}\\ \\min_w \\lVert Xw - y\\rVert_2^2 + \\alpha \\lVert w\\rVert_2^2 \\qquad \\text{Lasso:}\\ \\min_w \\tfrac{1}{2n}\\lVert Xw - y\\rVert_2^2 + \\alpha \\lVert w\\rVert_1$$

- Ridge co mọi hệ số về 0, ổn định khi đa cộng tuyến.
- Lasso đưa nhiều hệ số về **đúng 0** → chọn đặc trưng.
- Phải **chuẩn hoá** đặc trưng trước (bài 11), vì phạt phụ thuộc thang đo.

## Ví dụ có lời giải 2: ridge một biến

Một đặc trưng đã chuẩn hoá, không hệ số chặn, $\\sum x_i^2 = 10$, $\\sum x_i y_i = 8$. Ridge cho $w = \\dfrac{\\sum x_i y_i}{\\sum x_i^2 + \\alpha}$:

- $\\alpha = 0$ (OLS): $w = 8/10 = 0.8$.
- $\\alpha = 10$: $w = 8/20 = 0.4$ — co một nửa.

\`\`\`python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import Ridge

for a in [0.1, 1, 10, 100]:
    m = make_pipeline(StandardScaler(), Ridge(alpha=a)).fit(X_tr, y_tr)
    print(a, m.score(X_tr, y_tr), m.score(X_val, y_val))   # chọn alpha theo validation
\`\`\`

## Liên hệ dự án VN30F

Backtest thử 50 bộ tham số rồi giữ bộ có Sharpe cao nhất = chọn mô hình theo tiêu chí trên dữ liệu đã thấy → Sharpe ngoài mẫu gần như chắc chắn thấp hơn (Jacquier et al.). Chiến lược dựa trên **nhiều tín hiệu yếu** suy giảm mạnh nhất. Giải pháp: ít tham số, regularization, nhiều dữ liệu hơn, và đánh giá walk-forward (bài 14).`,
    en: `## Decomposing the error

With $y = f(x) + \\varepsilon$, $\\operatorname{Var}(\\varepsilon) = \\sigma^2$, the expected squared error of a model $\\hat f$ at a point is:

$$E\\big[(y - \\hat f(x))^2\\big] = \\underbrace{\\big(E[\\hat f(x)] - f(x)\\big)^2}_{\\text{bias}^2} + \\underbrace{\\operatorname{Var}\\big(\\hat f(x)\\big)}_{\\text{variance}} + \\underbrace{\\sigma^2}_{\\text{irreducible}}$$

| | Too simple | Too complex |
|---|---|---|
| Bias | high | low |
| Variance | low | high |
| Training error | high | very low |
| Validation error | high | high |
| Name | underfitting | overfitting |

The sign of overfitting: **low training error, high validation error**, with the gap growing as complexity rises.

## Worked example 1: shrinkage lowers the MSE

Estimate an expected return $\\mu = 1$ with the sample mean $\\bar x$, where $\\operatorname{Var}(\\bar x) = 1$ (financial data are very noisy). Consider the shrunk estimator $\\hat\\mu_c = c\\,\\bar x$:

$$\\text{MSE}(c) = \\underbrace{(c-1)^2 \\mu^2}_{\\text{bias}^2} + \\underbrace{c^2 \\cdot 1}_{\\text{variance}}$$

- $c = 1$ (no shrinkage): $\\text{MSE} = 0 + 1 = 1$.
- $c = 0.5$: $\\text{MSE} = 0.25 + 0.25 = 0.5$ — **halved**, despite the bias.

This is why shrinkage (Bayes in lesson 6, ridge, Black–Litterman) works well with noisy data.

## Regularization: ridge and lasso

$$\\text{Ridge:}\\ \\min_w \\lVert Xw - y\\rVert_2^2 + \\alpha \\lVert w\\rVert_2^2 \\qquad \\text{Lasso:}\\ \\min_w \\tfrac{1}{2n}\\lVert Xw - y\\rVert_2^2 + \\alpha \\lVert w\\rVert_1$$

- Ridge shrinks all coefficients towards 0 and is stable under multicollinearity.
- Lasso sets many coefficients to **exactly 0** → feature selection.
- **Standardize** features first (lesson 11), because the penalty depends on scale.

## Worked example 2: one-feature ridge

One standardized feature, no intercept, $\\sum x_i^2 = 10$, $\\sum x_i y_i = 8$. Ridge gives $w = \\dfrac{\\sum x_i y_i}{\\sum x_i^2 + \\alpha}$:

- $\\alpha = 0$ (OLS): $w = 8/10 = 0.8$.
- $\\alpha = 10$: $w = 8/20 = 0.4$ — shrunk by half.

\`\`\`python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import Ridge

for a in [0.1, 1, 10, 100]:
    m = make_pipeline(StandardScaler(), Ridge(alpha=a)).fit(X_tr, y_tr)
    print(a, m.score(X_tr, y_tr), m.score(X_val, y_val))   # choose alpha on validation
\`\`\`

## Link to the VN30F project

Backtesting 50 parameter sets and keeping the one with the best Sharpe = selecting a model by a criterion on data already seen → the out-of-sample Sharpe will almost surely be lower (Jacquier et al.). Strategies built on **many weak signals** decay the most. Remedies: few parameters, regularization, more data, and walk-forward evaluation (lesson 14).`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What can high bias cause?",
      choices: ["Missing the relevant relations between features and targets (underfitting)", "Modeling the random noise in the training data (overfitting)", "Sensitivity to small fluctuations in the training set (variance)", "Noise in the problem itself that no model can remove (irreducible error)"],
      answer: 0,
      explanationVi: "Bias cao → mô hình quá đơn giản → bỏ sót quan hệ thật → underfitting.",
      evidence: "High bias can cause an algorithm to miss the relevant relations between features and target outputs (underfitting).",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "An overfitted model contains more parameters than can be justified by the data.",
      answer: "true",
      explanationVi: "Đúng định nghĩa trong bài đọc 2.",
      evidence: "An overfitted model is a mathematical model that contains more parameters than can be justified by the data.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "The expected generalization error is the sum of the bias, the variance and the ____ error.",
      answer: "irreducible",
      explanationVi: "Sai số không giảm được đến từ nhiễu của chính bài toán — không mô hình nào loại bỏ được.",
      evidence: "a sum of three terms, the bias, variance, and a quantity called the irreducible error",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "underfitting", definition: "the model cannot capture the underlying structure of the data" },
        { term: "overfitting", definition: "the model extracts noise as if it were structure" },
        { term: "regularization", definition: "penalizing overly complex models" },
      ],
      explanationVi: "Underfit = quá đơn giản; overfit = học cả nhiễu; regularization = phạt độ phức tạp.",
      evidence:
        "The basis of some techniques is to either (1) explicitly penalize overly complex models or (2) test the model's ability to generalize by evaluating its performance on a set of data not used for training",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "Which is one advantage of ridge shrinkage over ordinary least squares?",
      choices: [
        "Coefficients become more robust to collinearity",
        "Coefficients become exactly unbiased",
        "No feature scaling is ever needed",
        "Training error always decreases",
      ],
      answer: 0,
      explanationVi: "Ridge đổi một ít bias lấy hệ số ổn định hơn khi đa cộng tuyến, và sai số ngoài mẫu thấp hơn nếu chọn alpha hợp lý.",
      evidence: "The estimated coefficients become more robust to collinearity and ill-conditioning.",
    },
    {
      id: "q6",
      type: "true-false-not-given",
      prompt: "Lasso can set some coefficients exactly to zero.",
      answer: "true",
      explanationVi: "Phạt L1 tạo nghiệm thưa → tự động loại đặc trưng.",
      evidence: "The Lasso is a linear model that estimates sparse coefficients, meaning that it is able to set coefficients exactly to zero.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "According to Jacquier et al., strategies built on many weak signals replicate their in-sample performance better than those built on a few strong signals.",
      answer: "false",
      explanationVi: "Ngược lại: tỷ lệ tái lập giảm với chiến lược nhiều tín hiệu yếu.",
      evidence:
        "the out-of-sample \"replication ratio\" diminishes for complex strategies with many assets based on many weak rather than a few strong trading signals",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In one or two sentences, explain the bias–variance trade-off.",
      answer:
        "Making a model more flexible lowers its bias but raises its variance, so it fits the training data better but becomes more sensitive to noise; the best model balances the two to minimize error on unseen data.",
      explanationVi: "Ý chính: linh hoạt ↑ → bias ↓, variance ↑; cần điểm cân bằng cho dữ liệu mới.",
      evidence:
        "The bias–variance dilemma or bias–variance problem is the conflict in trying to simultaneously minimize these two sources of error that prevent supervised learning algorithms from generalizing beyond their training set",
    },
  ],
  glossary: [
    {
      id: "bias-variance-tradeoff",
      term: "bias–variance tradeoff",
      pos: "noun",
      definitionEn: "The balance between error from too-simple assumptions (bias) and error from sensitivity to the training sample (variance).",
      meaningVi: "đánh đổi bias – variance",
      exampleSentence:
        "In statistics and machine learning, the bias–variance tradeoff describes the relationship between a model's complexity, the accuracy of its predictions, and how well it can make predictions on previously unseen data that were not used to train the model.",
      kind: "technical",
    },
    {
      id: "flexible",
      term: "flexible",
      pos: "adjective",
      definitionEn: "Able to fit many different shapes of data; having many tunable parameters.",
      meaningVi: "linh hoạt",
      exampleSentence: "In general, as the number of tunable parameters in a model increases, it becomes more flexible, and can better fit a training data set.",
      kind: "academic",
    },
    {
      id: "underfitting",
      term: "underfitting",
      pos: "noun",
      definitionEn: "When a model is too simple to capture the structure of the data.",
      meaningVi: "khớp chưa đủ (underfitting)",
      exampleSentence: "Underfitting occurs when a mathematical model cannot adequately capture the underlying structure of the data.",
      kind: "technical",
    },
    {
      id: "overfitting",
      term: "overfitting",
      pos: "noun",
      definitionEn: "When a model fits the training data, including its noise, too closely and fails on new data.",
      meaningVi: "quá khớp (overfitting)",
      exampleSentence:
        "In mathematical modeling, overfitting is the production of an analysis that corresponds too closely or exactly to a particular set of data and may therefore fail to fit to additional data or predict future observations reliably.",
      kind: "technical",
    },
    {
      id: "irreducible-error",
      term: "irreducible error",
      pos: "noun",
      definitionEn: "The part of the prediction error caused by noise, which no model can remove.",
      meaningVi: "sai số không giảm được",
      exampleSentence:
        "The bias–variance decomposition is a way of analyzing a learning algorithm's expected generalization error with respect to a particular problem as a sum of three terms, the bias, variance, and a quantity called the irreducible error, resulting from noise in the problem itself.",
      kind: "technical",
    },
    {
      id: "noise",
      term: "noise",
      pos: "noun",
      definitionEn: "Random variation in data that carries no useful pattern.",
      meaningVi: "nhiễu",
      exampleSentence:
        "The essence of overfitting is to unknowingly extract some of the residual variation (i.e., noise) as if that variation represents the underlying model structure.",
      kind: "academic",
    },
    {
      id: "regularization",
      term: "regularization",
      pos: "noun",
      definitionEn: "Adding a penalty or constraint to a model to reduce overfitting.",
      meaningVi: "chính quy hoá (regularization)",
      exampleSentence:
        "To lessen the chance or amount of overfitting, several techniques are available (e.g., model comparison, cross-validation, regularization, early stopping, pruning, Bayesian priors, or dropout).",
      kind: "technical",
    },
    {
      id: "penalty",
      term: "penalty",
      pos: "noun",
      definitionEn: "An extra term in the objective that grows with the size of the coefficients.",
      meaningVi: "số hạng phạt",
      exampleSentence:
        "Ridge regression addresses some of the problems of Ordinary Least Squares by imposing a penalty on the size of the coefficients in the form of an ℓ2-norm.",
      kind: "technical",
    },
    {
      id: "shrinkage",
      term: "shrinkage",
      pos: "noun",
      definitionEn: "Pulling estimates towards zero (or a prior value) to reduce variance.",
      meaningVi: "co rút",
      exampleSentence:
        "This shrinkage causes a bias of the estimated coefficients but it offers at least two advantages w.r.t. ordinary least squares:",
      kind: "technical",
    },
    {
      id: "sparse",
      term: "sparse",
      pos: "adjective",
      definitionEn: "Having most values equal to zero.",
      meaningVi: "thưa (nhiều giá trị bằng 0)",
      exampleSentence: "The Lasso is a linear model that estimates sparse coefficients, meaning that it is able to set coefficients exactly to zero.",
      kind: "technical",
    },
  ],
};
