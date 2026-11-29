import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-29";

export const lesson16: Lesson = {
  id: "trees-ensembles",
  number: 16,
  moduleId: "m3",
  title: { en: "Decision trees, random forests and gradient boosting", vi: "Cây quyết định, random forest, gradient boosting" },
  readingSkill: "Liệt kê, phân loại",
  objectivesVi: [
    "Mô tả cách một cây quyết định chia dữ liệu; tính độ bẩn Gini và mức giảm Gini của một phép chia.",
    "Liệt kê ưu, nhược điểm của cây đơn lẻ và giải thích vì sao ensemble khắc phục độ bất ổn.",
    "Phân biệt bagging (random forest) với boosting (gradient-boosted trees); tính phương sai của trung bình các cây tương quan.",
    "Đọc phần liệt kê và phân loại trong docs, paper: đếm mục, nhận ra tiêu chí phân loại.",
  ],
  prerequisites: ["bias-variance", "cross-validation", "classification-metrics"],
  readingSkillDetail: {
    explanationVi: `Văn bản về mô hình thường **phân loại** (chia thành các loại theo một tiêu chí) và **liệt kê** (ưu điểm, nhược điểm, bước).

| Khuôn | Chức năng | Ví dụ rút gọn |
|---|---|---|
| **X where … are called A; X where … are called B** | phân loại theo tiêu chí | discrete target → classification trees; continuous → regression trees |
| **For A tasks, …; For B tasks, …** | cùng phương pháp, hai trường hợp | classification → majority vote; regression → average |
| **Some advantages of X are: … / The disadvantages of X include: …** | liệt kê hai phía | ưu / nhược điểm của cây |
| **X combines A and B** | thành phần của phương pháp | bagging + random selection of features |
| **such as A, B or C** | liệt kê ví dụ | pruning, minimum samples per leaf, maximum depth |

Mẹo: khi thấy phân loại, hãy tìm **tiêu chí** (ở đây: kiểu của biến mục tiêu). Khi thấy liệt kê, đánh số các mục ra lề — đề thi hay hỏi "which is NOT mentioned".`,
    examples: [
      "Tree models where the target variable can take a discrete set of values are called classification trees; in these tree structures, leaves represent class labels and branches represent conjunctions of features that lead to those class labels.",
      "Decision trees where the target variable can take continuous values (typically real numbers) are called regression trees.",
      "For classification tasks, the output of the random forest is the class selected by most trees.",
      "The extension combines Breiman's \"bagging\" idea and random selection of features, introduced first by Ho and later independently by Amit and Geman in order to construct a collection of decision trees with controlled variance.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: how does a random forest make a classification?",
      choices: ["It takes the class chosen by most of its trees", "It takes the class chosen by its most accurate tree", "It averages the class labels of its deepest trees", "It builds one tree from a random subset of features"],
      answer: 0,
      explanationVi: "Mỗi cây bỏ một phiếu; lớp được nhiều cây chọn nhất thắng.",
      evidence: "For classification tasks, the output of the random forest is the class selected by most trees.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: decision trees are easy to interpret, even for people without a statistics background.",
      answer: "true",
      explanationVi: "Cây là chuỗi luật if–then có thể vẽ ra — một lý do khiến nó phổ biến.",
      evidence: "because they produce algorithms that are easy to interpret and visualize, even for users without a statistical background",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Decision tree learning",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Decision_tree_learning",
        title: "Decision tree learning — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Ba đoạn đầu của phần mở đầu, revision 1388241258.",
      },
      text: `Decision tree learning is a supervised learning approach used in statistics, data mining and machine learning. In this formalism, a classification or regression decision tree is used as a predictive model to draw conclusions about a set of observations.

Tree models where the target variable can take a discrete set of values are called classification trees; in these tree structures, leaves represent class labels and branches represent conjunctions of features that lead to those class labels. Decision trees where the target variable can take continuous values (typically real numbers) are called regression trees. More generally, the concept of regression tree can be extended to any kind of object equipped with pairwise dissimilarities such as categorical sequences.

Decision trees are among the most popular machine learning algorithms given their intelligibility and simplicity because they produce algorithms that are easy to interpret and visualize, even for users without a statistical background.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "In a classification tree, what do the leaves represent?",
          choices: ["Class labels", "Input features", "Feature thresholds", "Training samples"],
          answer: 0,
          explanationVi: "Lá = nhãn lớp; nhánh = tổ hợp điều kiện trên đặc trưng dẫn tới nhãn đó.",
          evidence: "leaves represent class labels and branches represent conjunctions of features that lead to those class labels",
        },
      ],
    },
    {
      id: "r2",
      title: "scikit-learn: advantages and disadvantages of decision trees",
      level: "B2",
      source: {
        url: "https://scikit-learn.org/stable/modules/tree.html",
        title: "Decision Trees — scikit-learn documentation",
        author: "The scikit-learn developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích đoạn mở đầu và danh sách ưu/nhược điểm trong doc/modules/tree.rst của repo scikit-learn/scikit-learn (BSD-3-Clause); bỏ ký hiệu reStructuredText, chữ đậm và liên kết; chọn 4 ưu điểm và 2 nhược điểm, lược các câu tham chiếu.",
      },
      text: `Decision Trees (DTs) are a non-parametric supervised learning method used for classification and regression. The goal is to create a model that predicts the value of a target variable by learning simple decision rules inferred from the data features. A tree can be seen as a piecewise constant approximation.

Some advantages of decision trees are:
Simple to understand and to interpret. Trees can be visualized.
Requires little data preparation. Other techniques often require data normalization, dummy variables need to be created and blank values to be removed.
Able to handle both numerical and categorical data.
Uses a white box model. If a given situation is observable in a model, the explanation for the condition is easily explained by boolean logic. By contrast, in a black box model (e.g., in an artificial neural network), results may be more difficult to interpret.

The disadvantages of decision trees include:
Decision-tree learners can create over-complex trees that do not generalize the data well. This is called overfitting. Mechanisms such as pruning, setting the minimum number of samples required at a leaf node or setting the maximum depth of the tree are necessary to avoid this problem.
Decision trees can be unstable because small variations in the data might result in a completely different tree being generated. This problem is mitigated by using decision trees within an ensemble.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "Decision trees require data normalization before training.",
          answer: "false",
          explanationVi: "Cây chỉ so sánh ngưỡng nên không cần chuẩn hoá — khác với mô hình tuyến tính có phạt (bài 11, 13).",
          evidence: "Requires little data preparation. Other techniques often require data normalization",
        },
      ],
    },
    {
      id: "r3",
      title: "Random forest",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Random_forest",
        title: "Random forest — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1373673788.",
      },
      text: `Random forests or random decision forests is an ensemble learning method for classification, regression and other tasks that works by creating a multitude of decision trees during training. For classification tasks, the output of the random forest is the class selected by most trees. For regression tasks, the output is the average of the predictions of the trees. Random forests correct for decision trees' habit of overfitting to their training set.

The first algorithm for random decision forests was created in 1995 by Tin Kam Ho using the random subspace method, which, in Ho's formulation, is a way to implement the "stochastic discrimination" approach to classification proposed by Eugene Kleinberg.

An extension of the algorithm was developed by Leo Breiman and Adele Cutler, who registered "Random Forests" as a trademark in 2006 (as of 2019, owned by Minitab, Inc.). The extension combines Breiman's "bagging" idea and random selection of features, introduced first by Ho and later independently by Amit and Geman in order to construct a collection of decision trees with controlled variance.`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "For regression tasks, the output of a random forest is the ____ of the predictions of the trees.",
          answer: "average",
          accept: ["mean"],
          explanationVi: "Hồi quy: lấy trung bình; phân loại: bỏ phiếu đa số.",
          evidence: "For regression tasks, the output is the average of the predictions of the trees.",
        },
      ],
    },
    {
      id: "r4",
      title: "Gradient boosting",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Gradient_boosting",
        title: "Gradient boosting — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1373672597.",
      },
      text: `Gradient boosting is a machine learning technique based on boosting in a functional space, where the target is pseudo-residuals instead of residuals as in traditional boosting. It gives a prediction model in the form of an ensemble of weak prediction models, i.e., models that make very few assumptions about the data, which are typically simple decision trees. When a decision tree is the weak learner, the resulting algorithm is called gradient-boosted trees; it usually outperforms random forest. As with other boosting methods, a gradient-boosted trees model is built in stages, but it generalizes the other methods by allowing optimization of an arbitrary differentiable loss function.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "How is a gradient-boosted trees model built?",
          choices: ["In stages", "All at once, independently", "By averaging bootstrap trees", "By pruning one deep tree"],
          answer: 0,
          explanationVi: "Boosting tuần tự: mỗi cây mới sửa lỗi của các cây trước. Random forest thì các cây độc lập, song song.",
          evidence: "As with other boosting methods, a gradient-boosted trees model is built in stages",
        },
      ],
    },
    {
      id: "r5",
      title: "Predicting corporate bankruptcy with machine learning (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2212.12051",
        title: "Benchmarking Machine Learning Models to Predict Corporate Bankruptcy — arXiv:2212.12051",
        author: "Emmanuel Alanis, Sudheer Chava, Agam Shah",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn bộ abstract.",
      },
      text: `Using a comprehensive sample of 2,585 bankruptcies from 1990 to 2019, we benchmark the performance of various machine learning models in predicting financial distress of publicly traded U.S. firms. We find that gradient boosted trees outperform other models in one-year-ahead forecasts. Variable permutation tests show that excess stock returns, idiosyncratic risk, and relative size are the more important variables for predictions. Textual features derived from corporate filings do not improve performance materially. In a credit competition model that accounts for the asymmetric cost of default misclassification, the survival random forest is able to capture large dollar profits.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "Which three variables are the more important ones for predicting bankruptcy?",
          choices: ["Excess stock returns, idiosyncratic risk and relative size", "Textual features derived from corporate filings and firm size", "Excess stock returns, textual features and firm age", "Default costs, credit competition and dollar profits"],
          answer: 0,
          explanationVi: "Kiểm định hoán vị biến (permutation test) chỉ ra ba biến này quan trọng nhất.",
          evidence: "Variable permutation tests show that excess stock returns, idiosyncratic risk, and relative size are the more important variables for predictions.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Cây quyết định chia dữ liệu như thế nào

Ở mỗi nút, cây thử mọi đặc trưng và ngưỡng, chọn phép chia làm **độ bẩn** (impurity) giảm nhiều nhất. Với phân loại, hay dùng Gini:

$$G = 1 - \\sum_k p_k^2$$

**Ví dụ có lời giải 1.** Nút có 10 phiên: 6 tăng, 4 giảm → $G = 1 - (0.6^2 + 0.4^2) = 0.48$. Thử chia theo "momentum > 0":

| Nhánh | Phiên | Tăng / giảm | Gini |
|---|---|---|---|
| momentum > 0 | 5 | 4 / 1 | $1 - (0.8^2 + 0.2^2) = 0.32$ |
| momentum ≤ 0 | 5 | 2 / 3 | $1 - (0.4^2 + 0.6^2) = 0.48$ |

Gini có trọng số sau chia $= 0.5 \\times 0.32 + 0.5 \\times 0.48 = 0.40$ → mức giảm $0.48 - 0.40 = 0.08$. Cây chọn phép chia có mức giảm lớn nhất, rồi lặp lại ở từng nhánh.

## Cây đơn lẻ: ưu và nhược

| Ưu | Nhược |
|---|---|
| dễ hiểu, vẽ được (white box) | dễ overfit nếu để mọc sâu |
| không cần chuẩn hoá, xử lý cả biến số lẫn phân loại | **bất ổn**: dữ liệu đổi chút, cây đổi hẳn (variance cao) |
| bắt được tương tác, phi tuyến | dự báo dạng bậc thang, ngoại suy kém |

## Hai cách gộp cây

| | **Bagging / random forest** | **Boosting / gradient-boosted trees** |
|---|---|---|
| Cách xây | nhiều cây sâu, **song song**, mỗi cây trên mẫu bootstrap + tập con đặc trưng ngẫu nhiên | nhiều cây nông, **tuần tự**, cây sau khớp phần dư (pseudo-residual) của cây trước |
| Giảm chủ yếu | variance | bias |
| Siêu tham số chính | số cây, \`max_features\` | learning rate, số cây, độ sâu |

**Ví dụ có lời giải 2: vì sao chọn đặc trưng ngẫu nhiên.** Trung bình $B$ cây, mỗi cây phương sai $\\sigma^2$, tương quan đôi một $\\rho$:

$$\\operatorname{Var}(\\bar f) = \\rho\\,\\sigma^2 + \\frac{1-\\rho}{B}\\,\\sigma^2$$

Với $\\sigma^2 = 1$, $B = 100$: $\\rho = 0.3$ → $0.3 + 0.7/100 = 0.307$; nếu giảm tương quan xuống $\\rho = 0.1$ → $0.1 + 0.009 = 0.109$. Thêm cây chỉ xoá được số hạng thứ hai; muốn giảm số hạng đầu phải làm các cây **ít giống nhau** — chính là việc chọn ngẫu nhiên đặc trưng.

**Ví dụ có lời giải 3: một bước boosting.** Hai mẫu $y = (3, 5)$. Dự báo ban đầu = trung bình $4$. Phần dư $(-1, +1)$. Cây đầu khớp đúng phần dư; với learning rate $0.1$: dự báo mới $= 4 + 0.1 \\times (-1, 1) = (3.9, 4.1)$. Mỗi vòng nhích dần về đáp án.

\`\`\`python
from sklearn.ensemble import RandomForestClassifier, HistGradientBoostingClassifier
from sklearn.model_selection import TimeSeriesSplit, cross_val_score

rf  = RandomForestClassifier(n_estimators=500, max_features="sqrt", min_samples_leaf=20)
gbt = HistGradientBoostingClassifier(learning_rate=0.05, max_depth=3)
cv = TimeSeriesSplit(n_splits=5, gap=5)
for m in (rf, gbt):
    print(cross_val_score(m, X, y, cv=cv, scoring="f1").mean())
\`\`\`

## Liên hệ dự án VN30F

Với dữ liệu bảng, gradient-boosted trees thường mạnh nhất (Alanis et al. với dự báo phá sản). Nhưng với lợi suất ngắn hạn, tín hiệu yếu → giới hạn độ sâu, \`min_samples_leaf\` lớn, đánh giá walk-forward, và luôn so với hồi quy logistic (bài 15) làm baseline. Độ quan trọng đặc trưng nên đo bằng **permutation importance** trên dữ liệu validation.`,
    en: `## How a decision tree splits the data

At each node the tree tries every feature and threshold and picks the split that reduces **impurity** the most. For classification, Gini is common:

$$G = 1 - \\sum_k p_k^2$$

**Worked example 1.** A node with 10 sessions: 6 up, 4 down → $G = 1 - (0.6^2 + 0.4^2) = 0.48$. Try the split "momentum > 0":

| Branch | Sessions | Up / down | Gini |
|---|---|---|---|
| momentum > 0 | 5 | 4 / 1 | $1 - (0.8^2 + 0.2^2) = 0.32$ |
| momentum ≤ 0 | 5 | 2 / 3 | $1 - (0.4^2 + 0.6^2) = 0.48$ |

Weighted Gini after the split $= 0.5 \\times 0.32 + 0.5 \\times 0.48 = 0.40$ → a decrease of $0.48 - 0.40 = 0.08$. The tree chooses the split with the largest decrease, then repeats in each branch.

## A single tree: pros and cons

| Pros | Cons |
|---|---|
| easy to understand and draw (white box) | overfits easily if grown deep |
| no scaling needed; handles numeric and categorical data | **unstable**: a small change in data gives a very different tree (high variance) |
| captures interactions and non-linearity | step-like predictions; poor extrapolation |

## Two ways to combine trees

| | **Bagging / random forest** | **Boosting / gradient-boosted trees** |
|---|---|---|
| How built | many deep trees **in parallel**, each on a bootstrap sample + a random subset of features | many shallow trees **in sequence**, each fitting the pseudo-residuals of the previous ones |
| Mainly reduces | variance | bias |
| Key hyperparameters | number of trees, \`max_features\` | learning rate, number of trees, depth |

**Worked example 2: why random feature selection.** Average $B$ trees, each with variance $\\sigma^2$ and pairwise correlation $\\rho$:

$$\\operatorname{Var}(\\bar f) = \\rho\\,\\sigma^2 + \\frac{1-\\rho}{B}\\,\\sigma^2$$

With $\\sigma^2 = 1$, $B = 100$: $\\rho = 0.3$ → $0.3 + 0.7/100 = 0.307$; cutting the correlation to $\\rho = 0.1$ → $0.1 + 0.009 = 0.109$. More trees only remove the second term; to shrink the first, the trees must be **less alike** — which is exactly what random feature selection does.

**Worked example 3: one boosting step.** Two samples $y = (3, 5)$. The initial prediction is the mean, $4$. Residuals $(-1, +1)$. The first tree fits the residuals exactly; with learning rate $0.1$: new predictions $= 4 + 0.1 \\times (-1, 1) = (3.9, 4.1)$. Each round moves a little closer to the answer.

\`\`\`python
from sklearn.ensemble import RandomForestClassifier, HistGradientBoostingClassifier
from sklearn.model_selection import TimeSeriesSplit, cross_val_score

rf  = RandomForestClassifier(n_estimators=500, max_features="sqrt", min_samples_leaf=20)
gbt = HistGradientBoostingClassifier(learning_rate=0.05, max_depth=3)
cv = TimeSeriesSplit(n_splits=5, gap=5)
for m in (rf, gbt):
    print(cross_val_score(m, X, y, cv=cv, scoring="f1").mean())
\`\`\`

## Link to the VN30F project

On tabular data, gradient-boosted trees are often the strongest (Alanis et al. on bankruptcy prediction). But short-horizon returns carry weak signals → limit depth, use a large \`min_samples_leaf\`, evaluate walk-forward, and always compare with logistic regression (lesson 15) as a baseline. Measure feature importance with **permutation importance** on validation data.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What is a tree whose target variable takes a discrete set of values called?",
      choices: ["A classification tree", "A regression tree", "A random forest", "A boosting stage"],
      answer: 0,
      explanationVi: "Tiêu chí phân loại là kiểu biến mục tiêu: rời rạc → cây phân loại; liên tục → cây hồi quy.",
      evidence: "Tree models where the target variable can take a discrete set of values are called classification trees",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Gradient-boosted trees usually outperform random forests, according to Wikipedia.",
      answer: "true",
      explanationVi: "Bài đọc nói gradient-boosted trees \"usually outperforms random forest\".",
      evidence: "When a decision tree is the weak learner, the resulting algorithm is called gradient-boosted trees; it usually outperforms random forest.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Decision trees can be unstable; this problem is mitigated by using decision trees within an ____.",
      answer: "ensemble",
      explanationVi: "Gộp nhiều cây (ensemble) làm dự báo ổn định hơn.",
      evidence: "This problem is mitigated by using decision trees within an ensemble.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each technique with its description.",
      pairs: [
        { term: "random forest", definition: "many trees built on bootstrap samples with random features; vote or average" },
        { term: "gradient boosting", definition: "trees built in stages, each fitting pseudo-residuals" },
        { term: "pruning", definition: "cutting back a tree to avoid overfitting" },
      ],
      explanationVi: "Song song (bagging) – tuần tự (boosting) – tỉa cây (pruning).",
      evidence:
        "Mechanisms such as pruning, setting the minimum number of samples required at a leaf node or setting the maximum depth of the tree are necessary to avoid this problem.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "Who created the first algorithm for random decision forests, in 1995?",
      choices: ["Tin Kam Ho", "Leo Breiman", "Adele Cutler", "Eugene Kleinberg"],
      answer: 0,
      explanationVi: "Ho (1995) dùng phương pháp không gian con ngẫu nhiên; Breiman và Cutler mở rộng sau đó.",
      evidence: "The first algorithm for random decision forests was created in 1995 by Tin Kam Ho using the random subspace method",
    },
    {
      id: "q6",
      type: "true-false-not-given",
      prompt: "Handling both numerical and categorical data is listed as an advantage of decision trees.",
      answer: "true",
      explanationVi: "Đây là một trong các ưu điểm được liệt kê.",
      evidence: "Able to handle both numerical and categorical data.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "In Alanis et al., textual features from corporate filings improved performance materially.",
      answer: "false",
      explanationVi: "Đặc trưng văn bản không cải thiện đáng kể.",
      evidence: "Textual features derived from corporate filings do not improve performance materially.",
    },
    {
      id: "q8",
      type: "multiple-choice",
      prompt: "Why can a single decision tree be unstable?",
      choices: ["Small variations in the data might produce a completely different tree", "Trees need the data to be normalized before every single split", "Trees cannot handle numerical and categorical data in one model", "Trees always grow to the maximum depth allowed by the data"],
      answer: 0,
      explanationVi: "Phương sai cao: phép chia ở gốc thay đổi → cả cây thay đổi.",
      evidence: "Decision trees can be unstable because small variations in the data might result in a completely different tree being generated.",
    },
  ],
  glossary: [
    {
      id: "decision-tree",
      term: "decision tree",
      pos: "noun",
      definitionEn: "A model that predicts by following a sequence of if–then splits on features down to a leaf.",
      meaningVi: "cây quyết định",
      exampleSentence: "In this formalism, a classification or regression decision tree is used as a predictive model to draw conclusions about a set of observations.",
      kind: "technical",
    },
    {
      id: "leaf",
      term: "leaf",
      pos: "noun",
      definitionEn: "A terminal node of a tree, which holds the prediction.",
      meaningVi: "lá (nút cuối của cây)",
      exampleSentence:
        "Mechanisms such as pruning, setting the minimum number of samples required at a leaf node or setting the maximum depth of the tree are necessary to avoid this problem.",
      kind: "technical",
    },
    {
      id: "non-parametric",
      term: "non-parametric",
      pos: "adjective",
      definitionEn: "Not assuming a fixed functional form with a fixed number of parameters.",
      meaningVi: "phi tham số",
      exampleSentence: "Decision Trees (DTs) are a non-parametric supervised learning method used for classification and regression.",
      kind: "technical",
    },
    {
      id: "white-box-model",
      term: "white box model",
      pos: "noun",
      definitionEn: "A model whose reasoning can be inspected and explained.",
      meaningVi: "mô hình hộp trắng (giải thích được)",
      exampleSentence: "Uses a white box model.",
      kind: "technical",
    },
    {
      id: "pruning",
      term: "pruning",
      pos: "noun",
      definitionEn: "Removing branches of a tree that add little predictive value, to reduce overfitting.",
      meaningVi: "tỉa cây",
      exampleSentence:
        "Mechanisms such as pruning, setting the minimum number of samples required at a leaf node or setting the maximum depth of the tree are necessary to avoid this problem.",
      kind: "technical",
    },
    {
      id: "ensemble",
      term: "ensemble",
      pos: "noun",
      definitionEn: "A combination of several models whose predictions are aggregated.",
      meaningVi: "tổ hợp mô hình (ensemble)",
      exampleSentence:
        "Random forests or random decision forests is an ensemble learning method for classification, regression and other tasks that works by creating a multitude of decision trees during training.",
      kind: "technical",
    },
    {
      id: "bagging",
      term: "bagging",
      pos: "noun",
      definitionEn: "Bootstrap aggregating: training models on bootstrap samples and averaging them.",
      meaningVi: "bagging (gộp trên mẫu bootstrap)",
      exampleSentence:
        "The extension combines Breiman's \"bagging\" idea and random selection of features, introduced first by Ho and later independently by Amit and Geman in order to construct a collection of decision trees with controlled variance.",
      kind: "technical",
    },
    {
      id: "weak-learner",
      term: "weak learner",
      pos: "noun",
      definitionEn: "A simple model only slightly better than guessing, used as a building block in boosting.",
      meaningVi: "bộ học yếu",
      exampleSentence: "When a decision tree is the weak learner, the resulting algorithm is called gradient-boosted trees; it usually outperforms random forest.",
      kind: "technical",
    },
    {
      id: "pseudo-residual",
      term: "pseudo-residual",
      pos: "noun",
      definitionEn: "The negative gradient of the loss with respect to the current prediction; for squared loss it equals the residual.",
      meaningVi: "phần dư giả (pseudo-residual)",
      exampleSentence:
        "Gradient boosting is a machine learning technique based on boosting in a functional space, where the target is pseudo-residuals instead of residuals as in traditional boosting.",
      kind: "technical",
    },
    {
      id: "idiosyncratic-risk",
      term: "idiosyncratic risk",
      pos: "noun",
      definitionEn: "Risk specific to one firm, not explained by market-wide factors.",
      meaningVi: "rủi ro riêng (phi hệ thống)",
      exampleSentence: "Variable permutation tests show that excess stock returns, idiosyncratic risk, and relative size are the more important variables for predictions.",
      kind: "technical",
    },
  ],
};
