import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-29";

export const lesson11: Lesson = {
  id: "feature-engineering",
  number: 11,
  moduleId: "m2",
  title: { en: "Feature engineering", vi: "Kỹ thuật đặc trưng" },
  readingSkill: "Từ nối, liệt kê",
  objectivesVi: [
    "Giải thích feature engineering là gì và vì sao nó thường quan trọng hơn độ phức tạp của mô hình.",
    "Chuẩn hoá (standardize) đặc trưng số bằng trung bình và độ lệch chuẩn của tập train; tính z-score cho dữ liệu mới.",
    "Mã hoá biến phân loại bằng ordinal và one-hot; nhận ra bẫy biến giả (dummy variable trap).",
    "Xây các đặc trưng chuỗi giá (lợi suất trễ, momentum, biến động trượt) mà không rò rỉ tương lai.",
  ],
  prerequisites: ["data-cleaning", "exploratory-data-analysis", "linear-regression"],
  readingSkillDetail: {
    explanationVi: `Từ nối cho biết **quan hệ giữa các ý**; cấu trúc liệt kê cho biết **có bao nhiêu ý**. Hai thứ này giúp bạn dựng dàn ý của đoạn văn trước khi hiểu từng chữ.

| Chức năng | Từ nối |
|---|---|
| Ví dụ | for example, for instance, such as, e.g. |
| Thêm ý | also, in addition, as well as |
| Mở rộng phạm vi | beyond …, including … |
| Trình tự | first … then …, finally |
| Đối lập | however, but, while, by contrast |
| Thay thế | another possibility is … |
| Kết luận | we conclude that, thus |

Liệt kê thường có dạng **"three methodologies: A, B, and C"** — dấu hai chấm báo danh sách, dấu phẩy và *and* tách các mục. Đếm số mục rồi gạch chân động từ của từng mục (*to recover*, *to characterize*, *for*) để biết mỗi mục làm gì.`,
    examples: [
      "Beyond machine learning, the principles of feature engineering are applied in various scientific fields, including physics.",
      "In practice we often ignore the shape of the distribution and just transform the data to center it by removing the mean value of each feature, then scale it by dividing non-constant features by their standard deviation.",
      "Another possibility to convert categorical features to features that can be used with scikit-learn estimators is to use a one-of-K, also known as one-hot or dummy encoding.",
      "Using a comprehensive dataset of 2.79 million observations spanning 2,439 Korean equities from 2020–2024, we apply three methodologies: Independent Component Analysis (ICA) to recover latent market drivers, Wavelet Coherence analysis to characterize multi-scale correlation structure, and Long Short-Term Memory (LSTM) networks with attention mechanisms for non-linear prediction.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: for predicting financial flows, which did better in a 2026 study of Korean equities?",
      choices: ["A simple linear model with well-designed features", "A deep LSTM pipeline with attention on raw data", "An ICA and wavelet pipeline with an LSTM", "Both performed about equally well out of sample"],
      answer: 0,
      explanationVi: "Mô hình tuyến tính đơn giản với đặc trưng tốt đạt Sharpe 1.30; pipeline học sâu chỉ 0.07.",
      evidence: "a parsimonious linear model using market capitalization-normalized flows",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: many learning algorithms work better when features are on a similar scale.",
      answer: "true",
      explanationVi: "Nhiều thuật toán (mô hình tuyến tính có regularization, SVM, KNN) nhạy với thang đo của đặc trưng.",
      evidence: "In general, many learning algorithms such as linear models benefit from standardization of the data set.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Feature engineering",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Feature_engineering",
        title: "Feature engineering — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1381695647.",
      },
      text: `In supervised machine learning and statistical modeling, feature engineering is a preprocessing step which transforms raw data into a more effective set of inputs. Each input comprises several attributes, known as features. By providing models with relevant information, feature engineering significantly enhances their predictive accuracy and decision-making capability.

Beyond machine learning, the principles of feature engineering are applied in various scientific fields, including physics. For example, physicists construct dimensionless numbers such as the Reynolds number in fluid dynamics, the Nusselt number in heat transfer, and the Archimedes number in sedimentation. They also develop first approximations of solutions, such as analytical solutions for the strength of materials in mechanics.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Which example does the text give of feature engineering outside machine learning?",
          choices: ["Dimensionless numbers in physics", "Exact solutions in fluid dynamics", "Statistical models in economics", "Decision rules in medicine"],
          answer: 0,
          explanationVi: "\"For example\" giới thiệu ví dụ: các số không thứ nguyên như số Reynolds — kết hợp nhiều đại lượng thành một đặc trưng có ý nghĩa.",
          evidence: "For example, physicists construct dimensionless numbers such as the Reynolds number in fluid dynamics",
        },
      ],
    },
    {
      id: "r2",
      title: "scikit-learn: preprocessing data",
      level: "C1",
      source: {
        url: "https://scikit-learn.org/stable/modules/preprocessing.html",
        title: "Preprocessing data — scikit-learn documentation",
        author: "The scikit-learn developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích doc/modules/preprocessing.rst trong repo scikit-learn/scikit-learn (BSD-3-Clause): đoạn mở đầu, mục Standardization và đầu mục Encoding categorical features; bỏ ký hiệu reStructuredText, chữ đậm, liên kết tới ví dụ và các khối code.",
      },
      text: `The sklearn.preprocessing package provides several common utility functions and transformer classes to change raw feature vectors into a representation that is more suitable for the downstream estimators.

In general, many learning algorithms such as linear models benefit from standardization of the data set. If some outliers are present in the set, robust scalers or other transformers can be more appropriate.

Standardization of datasets is a common requirement for many machine learning estimators implemented in scikit-learn; they might behave badly if the individual features do not more or less look like standard normally distributed data: Gaussian with zero mean and unit variance.

In practice we often ignore the shape of the distribution and just transform the data to center it by removing the mean value of each feature, then scale it by dividing non-constant features by their standard deviation.

For instance, many elements used in the objective function of a learning algorithm (such as the RBF kernel of Support Vector Machines or the l1 and l2 regularizers of linear models) may assume that all features are centered around zero or have variance in the same order. If a feature has a variance that is orders of magnitude larger than others, it might dominate the objective function and make the estimator unable to learn from other features correctly as expected.

Often features are not given as continuous values but categorical. For example a person could have features ["male", "female"], ["from Europe", "from US", "from Asia"], ["uses Firefox", "uses Chrome", "uses Safari", "uses Internet Explorer"]. Such features can be efficiently coded as integers, for instance ["male", "from US", "uses Internet Explorer"] could be expressed as [0, 1, 3] while ["female", "from Asia", "uses Chrome"] would be [1, 2, 1].

To convert categorical features to such integer codes, we can use the OrdinalEncoder. This estimator transforms each categorical feature to one new feature of integers (0 to n_categories - 1). Such integer representation can, however, not be used directly with all scikit-learn estimators, as these expect continuous input, and would interpret the categories as being ordered, which is often not desired (i.e. the set of browsers was ordered arbitrarily).

Another possibility to convert categorical features to features that can be used with scikit-learn estimators is to use a one-of-K, also known as one-hot or dummy encoding. This type of encoding can be obtained with the OneHotEncoder, which transforms each categorical feature with n_categories possible values into n_categories binary features, with one of them 1, and all others 0.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "In practice, standardization usually transforms the data into an exactly normal distribution.",
          answer: "false",
          explanationVi: "Thực tế chỉ trừ trung bình rồi chia độ lệch chuẩn; hình dạng phân phối được bỏ qua, không bị biến thành chuẩn.",
          evidence: "In practice we often ignore the shape of the distribution and just transform the data to center it",
        },
      ],
    },
    {
      id: "r3",
      title: "One-hot",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/One-hot",
        title: "One-hot — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1385907485.",
      },
      text: `In digital circuits and machine learning, a one-hot is a group of bits among which the legal combinations of values are only those with a single high (1) bit and all the others low (0). A similar implementation in which all bits are '1' except one '0' is sometimes called one-cold. In statistics, dummy variables represent a similar technique for representing categorical data.`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "A group of bits where all bits are '1' except one '0' is sometimes called one-____.",
          answer: "cold",
          explanationVi: "Ngược với one-hot (một bit 1) là one-cold (một bit 0).",
          evidence: "A similar implementation in which all bits are '1' except one '0' is sometimes called one-cold.",
        },
      ],
    },
    {
      id: "r4",
      title: "Feature engineering versus deep learning in finance (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2601.07131",
        title: "The Limits of Complexity: Why Feature Engineering Beats Deep Learning in Investor Flow Prediction — arXiv:2601.07131",
        author: "Sungwoo Kang",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn bộ abstract; bỏ lệnh LaTeX \\textit, viết \\% thành %, 2020--2024 thành 2020–2024, -- thành —, ``…'' thành \"…\".",
      },
      text: `The application of machine learning to financial prediction has accelerated dramatically, yet the conditions under which complex models outperform simple alternatives remain poorly understood. This paper investigates whether advanced signal processing and deep learning techniques can extract predictive value from investor order flows beyond what simple feature engineering achieves. Using a comprehensive dataset of 2.79 million observations spanning 2,439 Korean equities from 2020–2024, we apply three methodologies: Independent Component Analysis (ICA) to recover latent market drivers, Wavelet Coherence analysis to characterize multi-scale correlation structure, and Long Short-Term Memory (LSTM) networks with attention mechanisms for non-linear prediction. Our results reveal a striking finding: a parsimonious linear model using market capitalization-normalized flows ("Matched Filter" preprocessing) achieves a Sharpe ratio of 1.30 and cumulative return of 272.6%, while the full ICA-Wavelet-LSTM pipeline generates a Sharpe ratio of only 0.07 with a cumulative return of -5.1%. The raw LSTM model collapsed to predicting the unconditional mean, achieving a hit rate of 47.5% — worse than random. We conclude that in low signal-to-noise financial environments, domain-specific feature engineering yields substantially higher marginal returns than algorithmic complexity. These findings establish important boundary conditions for the application of deep learning to financial prediction.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What happened to the raw LSTM model?",
          choices: ["It collapsed to predicting the unconditional mean", "It achieved the highest Sharpe ratio of all models", "It matched the linear model's hit rate of 47.5%", "It recovered latent market drivers from the flows"],
          answer: 0,
          explanationVi: "LSTM trên dữ liệu thô chỉ học được \"trung bình\" — tỷ lệ đoán đúng 47.5%, tệ hơn tung đồng xu.",
          evidence: "The raw LSTM model collapsed to predicting the unconditional mean",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Feature engineering là gì

Biến **dữ liệu thô** thành **đặc trưng** (*features*) chứa thông tin liên quan, để mô hình học dễ hơn. Trong tài chính — môi trường tín hiệu/nhiễu thấp — đặc trưng tốt thường quan trọng hơn mô hình phức tạp (Kang 2026: hồi quy tuyến tính Sharpe 1.30 so với LSTM 0.07).

Ba nhóm việc chính:

| Nhóm | Ví dụ |
|---|---|
| **Tạo đặc trưng** từ hiểu biết lĩnh vực | lợi suất trễ, momentum 5 ngày, biến động 20 ngày, dòng tiền chia vốn hoá |
| **Đưa về cùng thang đo** | standardization (z-score), robust scaling khi có ngoại lai |
| **Mã hoá biến phân loại** | ordinal, one-hot (dummy) |

## Chuẩn hoá (standardization)

$$z = \\frac{x - \\mu_{\\text{train}}}{\\sigma_{\\text{train}}}$$

$\\mu$ và $\\sigma$ **chỉ tính trên tập train**, rồi dùng lại cho validation/test — nếu không sẽ rò rỉ thông tin (bài 8).

**Ví dụ có lời giải.** Khối lượng giao dịch (nghìn hợp đồng) trong train: $100, 200, 300$.

1. $\\mu = 200$; $\\sigma = \\sqrt{(100^2 + 0^2 + 100^2)/3} = \\sqrt{6666.7} \\approx 81.65$ (StandardScaler dùng độ lệch chuẩn tổng thể, chia cho $n$).
2. z-score trong train: $-1.22,\\ 0,\\ 1.22$.
3. Ngày mới trong test có khối lượng $500$: $z = (500 - 200)/81.65 \\approx 3.67$ → bất thường mạnh.

## Mã hoá biến phân loại

- **Ordinal**: thứ Hai…thứ Sáu → $0,1,2,3,4$. Mô hình tuyến tính sẽ hiểu "thứ Sáu = 4 × thứ Hai" — thường vô nghĩa.
- **One-hot**: 5 cột 0/1, mỗi hàng đúng một số 1.
- **Bẫy biến giả**: 5 cột one-hot cộng lại luôn bằng 1 = cột hệ số chặn → đa cộng tuyến hoàn hảo (bài 10). Khi có intercept, bỏ một cột (\`drop="first"\`).

## Đặc trưng chuỗi giá không rò rỉ tương lai

\`\`\`python
import pandas as pd
from sklearn.preprocessing import StandardScaler, OneHotEncoder

df["ret_1d"]  = df["close"].pct_change()          # lợi suất hôm nay
df["mom_5d"]  = df["close"].pct_change(5)         # momentum 5 phiên
df["vol_20d"] = df["ret_1d"].rolling(20).std()    # biến động 20 phiên
df["dow"]     = df.index.dayofweek                # thứ trong tuần
df["target"]  = df["ret_1d"].shift(-1)            # lợi suất NGÀY MAI = nhãn

scaler = StandardScaler().fit(X_train)            # fit chỉ trên train
enc = OneHotEncoder(drop="first").fit(train[["dow"]])
\`\`\`

Quy tắc: đặc trưng ở thời điểm $t$ chỉ dùng thông tin **đến hết $t$**; nhãn là thứ xảy ra **sau $t$**. Mọi \`rolling\`, \`pct_change\` đều nhìn về quá khứ; chỉ \`shift(-1)\` cho nhãn được phép nhìn tới.

## Liên hệ dự án VN30F

Đặc trưng ứng viên cho VN30F: basis (giá futures − chỉ số VN30), lợi suất trễ, biến động trượt, khối lượng chuẩn hoá, mức chênh mua/bán, dòng tiền khối ngoại chia vốn hoá (giống "Matched Filter" của Kang). Bắt đầu bằng mô hình tuyến tính trên vài đặc trưng tốt trước khi thử học sâu.`,
    en: `## What is feature engineering?

Turning **raw data** into **features** that carry relevant information, so the model can learn more easily. In finance — a low signal-to-noise environment — good features often matter more than a complex model (Kang 2026: linear regression Sharpe 1.30 versus LSTM 0.07).

Three main kinds of work:

| Kind | Examples |
|---|---|
| **Creating features** from domain knowledge | lagged returns, 5-day momentum, 20-day volatility, flows divided by market cap |
| **Putting features on one scale** | standardization (z-scores), robust scaling when there are outliers |
| **Encoding categorical variables** | ordinal, one-hot (dummy) |

## Standardization

$$z = \\frac{x - \\mu_{\\text{train}}}{\\sigma_{\\text{train}}}$$

$\\mu$ and $\\sigma$ are computed **on the training set only** and then reused for validation/test — otherwise information leaks (lesson 8).

**Worked example.** Trading volume (thousand contracts) in the training set: $100, 200, 300$.

1. $\\mu = 200$; $\\sigma = \\sqrt{(100^2 + 0^2 + 100^2)/3} = \\sqrt{6666.7} \\approx 81.65$ (StandardScaler uses the population standard deviation, dividing by $n$).
2. Training z-scores: $-1.22,\\ 0,\\ 1.22$.
3. A new test day with volume $500$: $z = (500 - 200)/81.65 \\approx 3.67$ → a strong anomaly.

## Encoding categorical variables

- **Ordinal**: Monday…Friday → $0,1,2,3,4$. A linear model would read "Friday = 4 × Monday" — usually meaningless.
- **One-hot**: 5 columns of 0/1, exactly one 1 per row.
- **The dummy variable trap**: the 5 one-hot columns always sum to 1 = the intercept column → perfect multicollinearity (lesson 10). With an intercept, drop one column (\`drop="first"\`).

## Price-series features without looking ahead

\`\`\`python
import pandas as pd
from sklearn.preprocessing import StandardScaler, OneHotEncoder

df["ret_1d"]  = df["close"].pct_change()          # today's return
df["mom_5d"]  = df["close"].pct_change(5)         # 5-session momentum
df["vol_20d"] = df["ret_1d"].rolling(20).std()    # 20-session volatility
df["dow"]     = df.index.dayofweek                # day of week
df["target"]  = df["ret_1d"].shift(-1)            # TOMORROW's return = label

scaler = StandardScaler().fit(X_train)            # fit on train only
enc = OneHotEncoder(drop="first").fit(train[["dow"]])
\`\`\`

Rule: a feature at time $t$ uses information **up to and including $t$** only; the label is what happens **after $t$**. Every \`rolling\` and \`pct_change\` looks backwards; only the label's \`shift(-1)\` may look forward.

## Link to the VN30F project

Candidate features for VN30F: the basis (futures price − VN30 index), lagged returns, rolling volatility, standardized volume, order-book imbalance, foreign flows divided by market cap (like Kang's "Matched Filter"). Start with a linear model on a few good features before trying deep learning.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "According to Wikipedia, what does feature engineering do?",
      choices: ["It transforms raw data into a more effective set of inputs", "It chooses the most effective model for a given data set", "It collects new raw data to improve a model's inputs", "It removes inputs that do not improve predictive accuracy"],
      answer: 0,
      explanationVi: "Đó là định nghĩa ở câu đầu bài đọc 1.",
      evidence: "feature engineering is a preprocessing step which transforms raw data into a more effective set of inputs",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "The principles of feature engineering are used only in machine learning.",
      answer: "false",
      explanationVi: "\"Beyond machine learning … including physics\" — vật lý cũng dùng.",
      evidence: "Beyond machine learning, the principles of feature engineering are applied in various scientific fields, including physics.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Standardized features look like standard normally distributed data: Gaussian with zero mean and unit ____.",
      answer: "variance",
      explanationVi: "Sau chuẩn hoá: trung bình 0, phương sai 1.",
      evidence: "Gaussian with zero mean and unit variance",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each technique with what it does.",
      pairs: [
        { term: "standardization", definition: "remove the mean and divide by the standard deviation" },
        { term: "ordinal encoding", definition: "map each category to an integer from 0 to n_categories - 1" },
        { term: "one-hot encoding", definition: "create one binary column per category, with a single 1" },
      ],
      explanationVi: "Ba công cụ: StandardScaler, OrdinalEncoder, OneHotEncoder.",
      evidence:
        "This type of encoding can be obtained with the OneHotEncoder, which transforms each categorical feature with n_categories possible values into n_categories binary features, with one of them 1, and all others 0.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "Why can integer codes for categories be a problem for many estimators?",
      choices: ["The estimators would interpret the categories as being ordered", "The estimators cannot handle missing values in integer codes", "Integer codes take much more memory than one-hot columns", "Integer codes lose the names of the original categories"],
      answer: 0,
      explanationVi: "Mã 0,1,2,3 ngầm tạo thứ tự và khoảng cách giữa các nhóm, trong khi thứ tự đó chỉ là tuỳ ý.",
      evidence: "and would interpret the categories as being ordered, which is often not desired",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What might happen if one feature has a variance orders of magnitude larger than the others?",
      choices: ["It might dominate the objective function", "It might be ignored by the objective function", "It is removed automatically before fitting", "It helps the model learn the other features"],
      answer: 0,
      explanationVi: "Đặc trưng thang đo lớn lấn át hàm mục tiêu, khiến mô hình không học được từ đặc trưng khác.",
      evidence:
        "If a feature has a variance that is orders of magnitude larger than others, it might dominate the objective function and make the estimator unable to learn from other features correctly as expected.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "In Kang's study, the ICA-Wavelet-LSTM pipeline earned a higher Sharpe ratio than the simple linear model.",
      answer: "false",
      explanationVi: "Ngược lại: pipeline phức tạp chỉ đạt Sharpe 0.07 so với 1.30 của mô hình tuyến tính.",
      evidence: "while the full ICA-Wavelet-LSTM pipeline generates a Sharpe ratio of only 0.07 with a cumulative return of -5.1%",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In one or two sentences, explain why the scaler must be fitted on the training set only.",
      answer:
        "The mean and standard deviation are learned from data, so fitting them on all the data would let information from the test period leak into training; fitting on the training set and reusing those values keeps the evaluation honest.",
      explanationVi: "Ý chính: scaler \"học\" mean/std → fit trên toàn bộ dữ liệu là rò rỉ tương lai.",
      evidence:
        "In practice we often ignore the shape of the distribution and just transform the data to center it by removing the mean value of each feature, then scale it by dividing non-constant features by their standard deviation.",
    },
  ],
  glossary: [
    {
      id: "feature",
      term: "feature",
      pos: "noun",
      definitionEn: "A measurable input variable given to a model.",
      meaningVi: "đặc trưng",
      exampleSentence: "Each input comprises several attributes, known as features.",
      kind: "technical",
    },
    {
      id: "preprocessing",
      term: "preprocessing",
      pos: "noun",
      definitionEn: "Transforming data before training a model: cleaning, scaling, encoding.",
      meaningVi: "tiền xử lý",
      exampleSentence:
        "In supervised machine learning and statistical modeling, feature engineering is a preprocessing step which transforms raw data into a more effective set of inputs.",
      kind: "technical",
    },
    {
      id: "standardization",
      term: "standardization",
      pos: "noun",
      definitionEn: "Rescaling a feature to mean 0 and standard deviation 1 (z-scores).",
      meaningVi: "chuẩn hoá (về trung bình 0, độ lệch chuẩn 1)",
      exampleSentence: "In general, many learning algorithms such as linear models benefit from standardization of the data set.",
      kind: "technical",
    },
    {
      id: "categorical",
      term: "categorical",
      pos: "adjective",
      definitionEn: "Taking values from a fixed set of groups or labels rather than numbers.",
      meaningVi: "(thuộc dạng) phân loại, định danh",
      exampleSentence: "Often features are not given as continuous values but categorical.",
      kind: "technical",
    },
    {
      id: "one-hot",
      term: "one-hot",
      pos: "adjective",
      definitionEn: "An encoding with one binary column per category and exactly one 1 in each row.",
      meaningVi: "mã hoá one-hot",
      exampleSentence:
        "Another possibility to convert categorical features to features that can be used with scikit-learn estimators is to use a one-of-K, also known as one-hot or dummy encoding.",
      kind: "technical",
    },
    {
      id: "dummy-variable",
      term: "dummy variable",
      pos: "noun",
      definitionEn: "A 0/1 variable indicating membership of one category.",
      meaningVi: "biến giả (0/1)",
      exampleSentence: "In statistics, dummy variables represent a similar technique for representing categorical data.",
      kind: "technical",
    },
    {
      id: "dominate",
      term: "dominate",
      pos: "verb",
      definitionEn: "To have much more influence than the others.",
      meaningVi: "lấn át, chi phối",
      exampleSentence:
        "If a feature has a variance that is orders of magnitude larger than others, it might dominate the objective function and make the estimator unable to learn from other features correctly as expected.",
      kind: "academic",
    },
    {
      id: "latent",
      term: "latent",
      pos: "adjective",
      definitionEn: "Hidden; not directly observed but inferred from data.",
      meaningVi: "ẩn, tiềm ẩn",
      exampleSentence:
        "Using a comprehensive dataset of 2.79 million observations spanning 2,439 Korean equities from 2020–2024, we apply three methodologies: Independent Component Analysis (ICA) to recover latent market drivers, Wavelet Coherence analysis to characterize multi-scale correlation structure, and Long Short-Term Memory (LSTM) networks with attention mechanisms for non-linear prediction.",
      kind: "academic",
    },
    {
      id: "parsimonious",
      term: "parsimonious",
      pos: "adjective",
      definitionEn: "Using as few parameters or parts as possible.",
      meaningVi: "tối giản, ít tham số",
      exampleSentence:
        "Our results reveal a striking finding: a parsimonious linear model using market capitalization-normalized flows (\"Matched Filter\" preprocessing) achieves a Sharpe ratio of 1.30 and cumulative return of 272.6%, while the full ICA-Wavelet-LSTM pipeline generates a Sharpe ratio of only 0.07 with a cumulative return of -5.1%.",
      kind: "academic",
    },
    {
      id: "signal-to-noise",
      term: "signal-to-noise",
      pos: "adjective",
      definitionEn: "Describing how strong the useful information is compared with random noise.",
      meaningVi: "(tỷ lệ) tín hiệu trên nhiễu",
      exampleSentence:
        "We conclude that in low signal-to-noise financial environments, domain-specific feature engineering yields substantially higher marginal returns than algorithmic complexity.",
      kind: "technical",
    },
  ],
};
