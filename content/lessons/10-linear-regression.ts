import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-29";

export const lesson10: Lesson = {
  id: "linear-regression",
  number: 10,
  moduleId: "m2",
  title: { en: "Linear regression and ordinary least squares", vi: "Hồi quy tuyến tính (OLS)" },
  readingSkill: "Đọc công thức",
  objectivesVi: [
    "Viết và đọc thành lời mô hình hồi quy tuyến tính, bài toán bình phương tối thiểu và nghiệm OLS.",
    "Tính tay hệ số chặn, hệ số góc và R² cho hồi quy đơn; diễn giải beta của cổ phiếu so với thị trường.",
    "Nêu các giả định Gauss–Markov và hệ quả của đa cộng tuyến, ngoại lai đối với ước lượng OLS.",
    "Chạy hồi quy bằng statsmodels / scikit-learn và đọc coef_, intercept_, rsquared.",
  ],
  prerequisites: ["expectation-variance", "hypothesis-testing", "exploratory-data-analysis"],
  readingSkillDetail: {
    explanationVi: `Docs và paper viết công thức ngay trong câu. Cần đọc được chúng thành lời.

| Ký hiệu | Đọc là |
|---|---|
| $\\hat{y}$ | *y hat* — giá trị dự báo |
| $w_0,\\ w_p$ | *w sub zero*, *w sub p* (hoặc *w nought*) |
| $E(y \\mid X)$ | *the expected value of y given X* |
| $Xw$ | *X times w* (ma trận nhân véc-tơ) |
| $\\lVert Xw - y \\rVert_2^2$ | *the squared L2 norm of X w minus y* |
| $\\min_w$ | *the minimum over w* |
| $\\hat\\beta = (X^\\top X)^{-1} X^\\top y$ | *beta hat equals X transpose X, inverse, times X transpose y* |

Câu trong docs thường có khuôn **"In mathematical notation, … can be written as …"** hoặc **"Mathematically, it solves …"** — báo hiệu ngay sau là công thức. Đọc công thức xong, hãy quay lại câu chữ để biết từng ký hiệu là gì (ví dụ *coef_* là véc-tơ $w$, *intercept_* là $w_0$).`,
    examples: [
      "In mathematical notation, the predicted value ŷ can be written as ŷ(w, x) = w₀ + w₁x₁ + ... + wₚxₚ",
      "LinearRegression predicts the conditional expectation E(y|X) by the linear predictor Xw.",
      "Mathematically, it solves the least squares problem: min over w of ||Xw − y||₂²",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does ordinary least squares minimize?",
      choices: ["The sum of squared differences between observed and predicted values", "The sum of absolute differences between observed and predicted values", "The largest single difference between observed and predicted values", "The number of observations that do not lie on the fitted line"],
      answer: 0,
      explanationVi: "OLS chọn hệ số sao cho tổng bình phương sai số (phần dư) nhỏ nhất.",
      evidence:
        "by the principle of least squares: minimizing the sum of the squares of the differences between the observed dependent variable (values of the variable being observed) in the input dataset and the output of the (linear) function of the independent variable",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: linear regression can be used to predict new values of the response.",
      answer: "true",
      explanationVi: "Mô hình đã khớp có thể dự báo khi có giá trị mới của biến giải thích.",
      evidence:
        "Linear regression is also a type of machine learning algorithm, more specifically a supervised algorithm, that learns from the labelled datasets and maps the data points to the most optimized linear functions that can be used for prediction on new datasets.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Linear regression",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Linear_regression",
        title: "Linear regression — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích phần mở đầu, revision 1386889287: đoạn 1, hai câu đầu đoạn 2, đoạn về học máy, đoạn \"first type of regression\" và đoạn cuối; lược phần liệt kê ứng dụng.",
      },
      text: `In statistics, linear regression is a model that estimates the relationship between a scalar response (dependent variable) and one or more explanatory variables (regressor or independent variable) related via a linear combination. A linear model with exactly one explanatory variable is a simple linear regression; a model with two or more explanatory variables is a multiple linear regression.

In linear regression, the relationships are modeled using linear predictor functions whose unknown model parameters are estimated from the data. Most commonly, the conditional mean of the response given the values of the explanatory variables (or predictors) is assumed to be an affine function of those values; less commonly, the conditional median or some other quantile is used.

Linear regression is also a type of machine learning algorithm, more specifically a supervised algorithm, that learns from the labelled datasets and maps the data points to the most optimized linear functions that can be used for prediction on new datasets.

Linear regression was the first type of regression analysis to be studied rigorously, and to be used extensively in practical applications. This is because models which depend linearly on their unknown parameters are easier to fit than models which are non-linearly related to their parameters and because the statistical properties of the resulting estimators are easier to determine.

Linear regression models are often fitted using the least squares approach, but they may also be fitted in other ways, such as by minimizing the "lack of fit" in some other norm (as with least absolute deviations regression), or by minimizing a penalized version of the least squares cost function as in ridge regression (L2-norm penalty) and lasso (L1-norm penalty). Use of the Mean Squared Error (MSE) as the cost on a dataset that has many large outliers, can result in a model that fits the outliers more than the true data due to the higher importance assigned by MSE to large errors. So, cost functions that are robust to outliers should be used if the dataset has many large outliers. Conversely, the least squares approach can be used to fit models that are not linear models. Thus, although the terms "least squares" and "linear model" are closely linked, they are not synonymous.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Why was linear regression the first type of regression to be studied rigorously?",
          choices: ["Models that are linear in their parameters are easier to fit", "Linear models are always more accurate than non-linear ones", "Least squares was the only fitting method known at the time", "Most relationships observed in practice are exactly linear"],
          answer: 0,
          explanationVi: "\"This is because …\" nêu hai lý do: dễ khớp và dễ xác định tính chất thống kê của ước lượng.",
          evidence:
            "This is because models which depend linearly on their unknown parameters are easier to fit than models which are non-linearly related to their parameters",
        },
      ],
    },
    {
      id: "r2",
      title: "Ordinary least squares",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Ordinary_least_squares",
        title: "Ordinary least squares — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1377507472.",
      },
      text: `In statistics, ordinary least squares (OLS) is a type of linear least squares method for choosing the unknown parameters in a linear regression model by the principle of least squares: minimizing the sum of the squares of the differences between the observed dependent variable (values of the variable being observed) in the input dataset and the output of the (linear) function of the independent variable. Some sources consider OLS to be linear regression.

Geometrically, this is seen as the sum of the squared distances, parallel to the axis of the dependent variable, between each data point in the set and the corresponding point on the regression surface—the smaller the differences, the better the model fits the data. The resulting estimator can be expressed by a simple formula, especially in the case of a simple linear regression, in which there is a single regressor on the right side of the regression equation.

The OLS estimator is consistent for the level-one fixed effects when the regressors are exogenous and forms perfect colinearity (rank condition), consistent for the variance estimate of the residuals when regressors have finite fourth moments and—by the Gauss–Markov theorem—optimal in the class of linear unbiased estimators when the errors are homoscedastic and serially uncorrelated. Under these conditions, the method of OLS provides minimum-variance mean-unbiased estimation when the errors have finite variances. Under the additional assumption that the errors are normally distributed with zero mean, OLS is the maximum likelihood estimator that outperforms any non-linear unbiased estimator.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "Geometrically, OLS measures distances parallel to the axis of the dependent variable.",
          answer: "true",
          explanationVi: "Phần dư đo theo chiều dọc (trục y), không phải khoảng cách vuông góc tới đường thẳng.",
          evidence: "Geometrically, this is seen as the sum of the squared distances, parallel to the axis of the dependent variable",
        },
      ],
    },
    {
      id: "r3",
      title: "scikit-learn: linear models and OLS",
      level: "C1",
      source: {
        url: "https://scikit-learn.org/stable/modules/linear_model.html",
        title: "Linear Models — scikit-learn documentation",
        author: "The scikit-learn developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích doc/modules/linear_model.rst trong repo scikit-learn/scikit-learn (BSD-3-Clause): đoạn mở đầu và mục Ordinary Least Squares; công thức LaTeX viết lại bằng ký tự thường (ŷ, w₀, ||·||₂²), bỏ ký hiệu reStructuredText, hình và ví dụ code.",
      },
      text: `Linear models cover a wide range of different models, most of them regressors but also some important classifiers. What they all have in common is that their predictions are a linear combination of the p = n_features features, or a function thereof. This linear combination is learned from the data and parametrized by coefficients w. In mathematical notation, the predicted value ŷ can be written as
ŷ(w, x) = w₀ + w₁x₁ + ... + wₚxₚ

Across the module, we designate the vector w = (w₁, ..., wₚ) as coef_ and w₀ as intercept_. On top, it is considered good practice to standardize X before fitting a linear model.

LinearRegression predicts the conditional expectation E(y|X) by the linear predictor Xw. The coefficients and the intercept are fitted to minimize the residual sum of squares between the observed targets in the dataset, and the targets predicted by the linear approximation. Mathematically, it solves the least squares problem:
min over w of ||Xw − y||₂²

When features are correlated, e.g. some columns of the design matrix X have an approximately linear dependence, the design matrix becomes ill-conditioned (close to singular) and as a result, the least squares estimate becomes highly sensitive to random errors or small changes in the observed target y, leading to a large inflation of the variance of the estimated coefficients. This situation of multicollinearity can arise, for example, when data are collected without an experimental design like in an observational study.`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "In scikit-learn, the vector w is stored as coef_ and w₀ is stored as ____.",
          answer: "intercept_",
          accept: ["intercept"],
          explanationVi: "Hệ số chặn w₀ nằm ở thuộc tính intercept_, các hệ số còn lại ở coef_.",
          evidence: "Across the module, we designate the vector w = (w₁, ..., wₚ) as coef_ and w₀ as intercept_.",
        },
      ],
    },
    {
      id: "r4",
      title: "Testing the CAPM with regressions (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2305.04838",
        title: "An Empirical Study of Capital Asset Pricing Model based on Chinese A-share Trading Data — arXiv:2305.04838",
        author: "Kai Ren",
        license: "CC0 1.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Ba câu đầu của abstract (giữ nguyên chính tả \"Fama-MacBetch\" của tác giả).",
      },
      text: `This paper presents an empirical analysis of the capital asset pricing model using trading data for the Chinese A-share market from 2000 to 2019. Firstly, the standard CAPM is tested using a Fama-MacBetch regression and although the results successfully test the three core hypotheses, the resulting beta risk does not have a significant impact on returns. Secondly, the Fama-French three-factor model, which uses a combination of market, size and value factors to price capital assets, is analysed, showing that it is able to capture most of the variation in A-share market returns, with an adjusted R-squared greater than 0.88 for the 25 portfolios constructed.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "Which three factors does the Fama-French model use?",
          choices: ["Market, size and value", "Momentum, quality and volatility", "Price, volume and spread", "Interest rates, inflation and GDP"],
          answer: 0,
          explanationVi: "Ba nhân tố: thị trường (MKT), quy mô (SMB), giá trị (HML).",
          evidence: "the Fama-French three-factor model, which uses a combination of market, size and value factors to price capital assets",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Mô hình

$$y_i = \\beta_0 + \\beta_1 x_{i1} + \\dots + \\beta_p x_{ip} + \\varepsilon_i \\qquad\\text{hay}\\qquad y = X\\beta + \\varepsilon$$

- $y$: biến phụ thuộc (*response*); $x_j$: biến giải thích (*regressor*); $\\varepsilon$: sai số.
- Trong scikit-learn: $\\beta_0$ là \`intercept_\`, $(\\beta_1,\\dots,\\beta_p)$ là \`coef_\`.

## Bình phương tối thiểu

OLS chọn $\\beta$ nhỏ nhất hoá tổng bình phương phần dư:

$$\\hat\\beta = \\arg\\min_\\beta \\lVert y - X\\beta \\rVert_2^2 = (X^\\top X)^{-1} X^\\top y$$

Với hồi quy đơn (một biến):

$$\\hat\\beta_1 = \\frac{\\operatorname{Cov}(x, y)}{\\operatorname{Var}(x)} = \\frac{\\sum (x_i - \\bar x)(y_i - \\bar y)}{\\sum (x_i - \\bar x)^2}, \\qquad \\hat\\beta_0 = \\bar y - \\hat\\beta_1 \\bar x$$

Độ khớp: $R^2 = 1 - \\dfrac{\\text{SSR}}{\\text{SST}}$, tỷ lệ biến động của $y$ được mô hình giải thích.

## Ví dụ có lời giải: beta của một cổ phiếu

Lợi suất (%) 5 ngày: thị trường $x = (-1, 0, 1, 2, 3)$, cổ phiếu $y = (-1.5, 0.2, 1.1, 2.9, 3.8)$.

1. $\\bar x = 1$, $\\bar y = 6.5/5 = 1.3$.
2. Độ lệch: $x - \\bar x = (-2, -1, 0, 1, 2)$; $y - \\bar y = (-2.8, -1.1, -0.2, 1.6, 2.5)$.
3. $\\sum (x-\\bar x)(y-\\bar y) = 5.6 + 1.1 + 0 + 1.6 + 5.0 = 13.3$; $\\sum (x-\\bar x)^2 = 10$.
4. $\\hat\\beta_1 = 13.3/10 = 1.33$; $\\hat\\beta_0 = 1.3 - 1.33 \\times 1 = -0.03$.
5. $\\text{SST} = \\sum (y-\\bar y)^2 = 17.9$; $\\text{SSR} = 17.9 - 13.3^2/10 = 0.211$; $R^2 = 1 - 0.211/17.9 \\approx 0.988$.

Đọc kết quả: thị trường tăng 1% thì cổ phiếu tăng trung bình 1.33% — **beta = 1.33**, cổ phiếu "nhạy" hơn thị trường.

\`\`\`python
import numpy as np, statsmodels.api as sm
x = np.array([-1, 0, 1, 2, 3.0])
y = np.array([-1.5, 0.2, 1.1, 2.9, 3.8])
res = sm.OLS(y, sm.add_constant(x)).fit()
res.params      # [-0.03, 1.33]
res.rsquared    # 0.988
res.summary()   # có t-stat, p-value cho từng hệ số (bài 5)
\`\`\`

## Khi nào OLS tốt — và khi nào không

| Giả định (Gauss–Markov) | Nếu vi phạm |
|---|---|
| Biến giải thích ngoại sinh, không đa cộng tuyến hoàn hảo | hệ số chệch / không xác định |
| Sai số đồng phương sai (*homoscedastic*) | dùng sai số chuẩn robust (HC) hoặc WLS |
| Sai số không tự tương quan | dùng Newey–West hoặc GLS |

Khi đủ giả định, OLS là **BLUE** — ước lượng tuyến tính không chệch tốt nhất. Hai cạm bẫy thực tế: **đa cộng tuyến** làm phương sai hệ số phình to; **ngoại lai** kéo lệch đường hồi quy vì MSE phạt sai số lớn rất nặng.

## Liên hệ dự án VN30F

Beta của danh mục so với VN30 cho **tỷ lệ phòng hộ**: danh mục 1 tỷ đồng, beta 1.33 → bán khống hợp đồng VN30F có giá trị danh nghĩa khoảng 1.33 tỷ để trung hoà rủi ro thị trường. Hồi quy nhiều nhân tố (CAPM, Fama–French) là nền tảng của bài 41 (CAPM và mô hình nhân tố).`,
    en: `## The model

$$y_i = \\beta_0 + \\beta_1 x_{i1} + \\dots + \\beta_p x_{ip} + \\varepsilon_i \\qquad\\text{or}\\qquad y = X\\beta + \\varepsilon$$

- $y$: the dependent variable (*response*); $x_j$: explanatory variables (*regressors*); $\\varepsilon$: the error.
- In scikit-learn: $\\beta_0$ is \`intercept_\`, $(\\beta_1,\\dots,\\beta_p)$ is \`coef_\`.

## Least squares

OLS chooses $\\beta$ to minimise the sum of squared residuals:

$$\\hat\\beta = \\arg\\min_\\beta \\lVert y - X\\beta \\rVert_2^2 = (X^\\top X)^{-1} X^\\top y$$

For simple regression (one regressor):

$$\\hat\\beta_1 = \\frac{\\operatorname{Cov}(x, y)}{\\operatorname{Var}(x)} = \\frac{\\sum (x_i - \\bar x)(y_i - \\bar y)}{\\sum (x_i - \\bar x)^2}, \\qquad \\hat\\beta_0 = \\bar y - \\hat\\beta_1 \\bar x$$

Goodness of fit: $R^2 = 1 - \\dfrac{\\text{SSR}}{\\text{SST}}$, the share of the variation in $y$ explained by the model.

## Worked example: a stock's beta

Five daily returns (%): market $x = (-1, 0, 1, 2, 3)$, stock $y = (-1.5, 0.2, 1.1, 2.9, 3.8)$.

1. $\\bar x = 1$, $\\bar y = 6.5/5 = 1.3$.
2. Deviations: $x - \\bar x = (-2, -1, 0, 1, 2)$; $y - \\bar y = (-2.8, -1.1, -0.2, 1.6, 2.5)$.
3. $\\sum (x-\\bar x)(y-\\bar y) = 5.6 + 1.1 + 0 + 1.6 + 5.0 = 13.3$; $\\sum (x-\\bar x)^2 = 10$.
4. $\\hat\\beta_1 = 13.3/10 = 1.33$; $\\hat\\beta_0 = 1.3 - 1.33 \\times 1 = -0.03$.
5. $\\text{SST} = \\sum (y-\\bar y)^2 = 17.9$; $\\text{SSR} = 17.9 - 13.3^2/10 = 0.211$; $R^2 = 1 - 0.211/17.9 \\approx 0.988$.

Reading the result: when the market rises 1%, the stock rises 1.33% on average — **beta = 1.33**, the stock is more sensitive than the market.

\`\`\`python
import numpy as np, statsmodels.api as sm
x = np.array([-1, 0, 1, 2, 3.0])
y = np.array([-1.5, 0.2, 1.1, 2.9, 3.8])
res = sm.OLS(y, sm.add_constant(x)).fit()
res.params      # [-0.03, 1.33]
res.rsquared    # 0.988
res.summary()   # t-stats and p-values for each coefficient (lesson 5)
\`\`\`

## When OLS works — and when it doesn't

| Assumption (Gauss–Markov) | If violated |
|---|---|
| Exogenous regressors, no perfect multicollinearity | biased / undefined coefficients |
| Homoscedastic errors | use robust (HC) standard errors or WLS |
| Serially uncorrelated errors | use Newey–West or GLS |

When the assumptions hold, OLS is **BLUE** — the best linear unbiased estimator. Two practical traps: **multicollinearity** inflates the variance of the coefficients; **outliers** pull the line because MSE punishes large errors heavily.

## Link to the VN30F project

A portfolio's beta against the VN30 gives the **hedge ratio**: a 1-billion-dong portfolio with beta 1.33 → short VN30F contracts with a notional value of about 1.33 billion to neutralise market risk. Multi-factor regressions (CAPM, Fama–French) are the basis of lesson 41 (CAPM and factor models).`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What is a linear model with exactly one explanatory variable called?",
      choices: ["A simple linear regression", "A multiple linear regression", "A lasso regression", "A quantile regression"],
      answer: 0,
      explanationVi: "Một biến giải thích → hồi quy đơn; từ hai biến trở lên → hồi quy bội.",
      evidence: "A linear model with exactly one explanatory variable is a simple linear regression",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "The terms \"least squares\" and \"linear model\" mean exactly the same thing.",
      answer: "false",
      explanationVi: "Liên quan chặt nhưng không đồng nghĩa: bình phương tối thiểu cũng khớp được mô hình phi tuyến.",
      evidence: "Thus, although the terms \"least squares\" and \"linear model\" are closely linked, they are not synonymous.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "LinearRegression fits the coefficients to minimize the residual sum of ____.",
      answer: "squares",
      explanationVi: "Residual sum of squares (RSS/SSR) = tổng bình phương phần dư.",
      evidence: "The coefficients and the intercept are fitted to minimize the residual sum of squares",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "dependent variable", definition: "the scalar response being predicted" },
        { term: "explanatory variable", definition: "a regressor used to predict the response" },
        { term: "intercept", definition: "the constant term w₀ of the linear model" },
      ],
      explanationVi: "y là biến phụ thuộc, x là biến giải thích, w₀ là hệ số chặn.",
      evidence:
        "In statistics, linear regression is a model that estimates the relationship between a scalar response (dependent variable) and one or more explanatory variables (regressor or independent variable) related via a linear combination.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "What happens to the OLS coefficients when features are strongly correlated?",
      choices: ["The variance of the estimated coefficients is inflated", "The estimated coefficients are pushed exactly to zero", "The bias of the estimated coefficients grows large", "The residual sum of squares becomes much larger"],
      answer: 0,
      explanationVi: "Đa cộng tuyến làm ma trận thiết kế gần suy biến → hệ số rất nhạy với nhiễu.",
      evidence: "leading to a large inflation of the variance of the estimated coefficients",
    },
    {
      id: "q6",
      type: "true-false-not-given",
      prompt: "With many large outliers, a model trained with MSE may fit the outliers more than the true data.",
      answer: "true",
      explanationVi: "MSE bình phương sai số → sai số lớn bị phạt rất nặng → đường hồi quy bị kéo về phía ngoại lai.",
      evidence:
        "Use of the Mean Squared Error (MSE) as the cost on a dataset that has many large outliers, can result in a model that fits the outliers more than the true data due to the higher importance assigned by MSE to large errors.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "In Kai Ren's study, CAPM beta risk has a significant impact on A-share returns.",
      answer: "false",
      explanationVi: "Kết quả: beta không có tác động đáng kể đến lợi suất; mô hình ba nhân tố giải thích tốt hơn.",
      evidence: "the resulting beta risk does not have a significant impact on returns",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "A regression of a stock's returns on market returns gives a slope of 1.33. In one or two sentences, explain what this means.",
      answer:
        "The slope is the stock's beta: on average the stock's return changes by 1.33% for every 1% change in the market, so the stock is more sensitive to market moves than the market itself.",
      explanationVi: "Hệ số góc ước lượng quan hệ giữa hai biến: 1% thị trường ↔ 1.33% cổ phiếu.",
      evidence: "In statistics, linear regression is a model that estimates the relationship between a scalar response (dependent variable) and one or more explanatory variables",
    },
  ],
  glossary: [
    {
      id: "dependent-variable",
      term: "dependent variable",
      pos: "noun",
      definitionEn: "The variable a model tries to explain or predict (the response, y).",
      meaningVi: "biến phụ thuộc",
      exampleSentence:
        "In statistics, linear regression is a model that estimates the relationship between a scalar response (dependent variable) and one or more explanatory variables (regressor or independent variable) related via a linear combination.",
      kind: "technical",
    },
    {
      id: "explanatory-variable",
      term: "explanatory variable",
      pos: "noun",
      definitionEn: "A variable used to explain or predict the response (a regressor, x).",
      meaningVi: "biến giải thích",
      exampleSentence:
        "A linear model with exactly one explanatory variable is a simple linear regression; a model with two or more explanatory variables is a multiple linear regression.",
      kind: "technical",
    },
    {
      id: "conditional-mean",
      term: "conditional mean",
      pos: "noun",
      definitionEn: "The expected value of one variable given the values of others, E(y | x).",
      meaningVi: "kỳ vọng có điều kiện",
      exampleSentence:
        "Most commonly, the conditional mean of the response given the values of the explanatory variables (or predictors) is assumed to be an affine function of those values; less commonly, the conditional median or some other quantile is used.",
      kind: "technical",
    },
    {
      id: "least-squares",
      term: "least squares",
      pos: "noun",
      definitionEn: "Fitting a model by minimising the sum of squared differences between observed and predicted values.",
      meaningVi: "bình phương tối thiểu",
      exampleSentence:
        "Linear regression models are often fitted using the least squares approach, but they may also be fitted in other ways, such as by minimizing the \"lack of fit\" in some other norm (as with least absolute deviations regression), or by minimizing a penalized version of the least squares cost function as in ridge regression (L2-norm penalty) and lasso (L1-norm penalty).",
      kind: "technical",
    },
    {
      id: "residual",
      term: "residual",
      pos: "noun",
      definitionEn: "The difference between an observed value and the model's prediction.",
      meaningVi: "phần dư",
      exampleSentence:
        "The coefficients and the intercept are fitted to minimize the residual sum of squares between the observed targets in the dataset, and the targets predicted by the linear approximation.",
      kind: "technical",
    },
    {
      id: "coefficient",
      term: "coefficient",
      pos: "noun",
      definitionEn: "A number multiplying a variable in a model; its estimated effect.",
      meaningVi: "hệ số",
      exampleSentence: "This linear combination is learned from the data and parametrized by coefficients w.",
      kind: "technical",
    },
    {
      id: "estimator",
      term: "estimator",
      pos: "noun",
      definitionEn: "A rule or formula for computing an estimate of a parameter from data.",
      meaningVi: "ước lượng (công thức ước lượng)",
      exampleSentence:
        "The resulting estimator can be expressed by a simple formula, especially in the case of a simple linear regression, in which there is a single regressor on the right side of the regression equation.",
      kind: "technical",
    },
    {
      id: "homoscedastic",
      term: "homoscedastic",
      pos: "adjective",
      definitionEn: "Having the same error variance for all observations.",
      meaningVi: "đồng phương sai",
      exampleSentence:
        "The OLS estimator is consistent for the level-one fixed effects when the regressors are exogenous and forms perfect colinearity (rank condition), consistent for the variance estimate of the residuals when regressors have finite fourth moments and—by the Gauss–Markov theorem—optimal in the class of linear unbiased estimators when the errors are homoscedastic and serially uncorrelated.",
      kind: "technical",
    },
    {
      id: "multicollinearity",
      term: "multicollinearity",
      pos: "noun",
      definitionEn: "Strong linear dependence among explanatory variables, which makes coefficients unstable.",
      meaningVi: "đa cộng tuyến",
      exampleSentence:
        "This situation of multicollinearity can arise, for example, when data are collected without an experimental design like in an observational study.",
      kind: "technical",
    },
    {
      id: "rigorously",
      term: "rigorously",
      pos: "adverb",
      definitionEn: "In a careful, exact and thorough way.",
      meaningVi: "một cách chặt chẽ",
      exampleSentence:
        "Linear regression was the first type of regression analysis to be studied rigorously, and to be used extensively in practical applications.",
      kind: "academic",
    },
  ],
};
