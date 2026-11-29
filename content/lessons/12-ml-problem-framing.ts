import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-29";

export const lesson12: Lesson = {
  id: "ml-problem-framing",
  number: 12,
  moduleId: "m3",
  title: { en: "Framing a machine learning problem; train, validation and test sets", vi: "Đặt bài toán ML; train/validation/test" },
  readingSkill: "Định nghĩa",
  objectivesVi: [
    "Đặt một bài toán học có giám sát: đơn vị quan sát, nhãn, đặc trưng có sẵn tại thời điểm dự báo, độ đo và baseline.",
    "Phân biệt vai trò của tập train, validation và test; chia dữ liệu chuỗi thời gian theo thứ tự thời gian.",
    "Nhận diện và phòng tránh rò rỉ dữ liệu (data leakage) bằng pipeline.",
    "Kiểm tra xem độ chính xác của mô hình có thật sự vượt baseline hay chỉ do may rủi.",
  ],
  prerequisites: ["data-science-lifecycle", "hypothesis-testing", "feature-engineering"],
  readingSkillDetail: {
    explanationVi: `Văn bản kỹ thuật định nghĩa khái niệm theo vài khuôn quen thuộc. Nhận ra khuôn là tách được **thuật ngữ — loại lớn — đặc điểm riêng**.

| Khuôn định nghĩa | Ví dụ rút gọn |
|---|---|
| **X is a type of Y where/that …** | supervised learning is a type of machine learning paradigm where … |
| **X, which is …** (mệnh đề quan hệ) | a training data set, which is a set of examples used to … |
| **X occurs when …** | data leakage occurs when information … is used |
| **… is called X / is known as X** | the test data set is called a holdout data set |
| **(i.e., …), (e.g., …)** | giải thích hoặc ví dụ đi kèm ngay trong ngoặc |

Mẹo: định nghĩa tốt luôn có **loại lớn** (*a type of paradigm*, *a set of examples*) và **điểm phân biệt** (*based on example input-output pairs*). Khi ghi sổ từ, chép cả hai phần.`,
    examples: [
      "In machine learning, supervised learning (SL) is a type of machine learning paradigm where an algorithm learns to map input data to a specific output based on example input-output pairs.",
      "The model is initially fit on a training data set, which is a set of examples used to fit the parameters (e.g. weights of connections between neurons in artificial neural networks) of the model.",
      "Data leakage occurs when information that would not be available at prediction time is used when building the model.",
      "When the data in the test data set has never been used (for example in cross-validation), the test data set is called a holdout data set.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: which data set should be used only once, for the final evaluation of a model?",
      choices: ["The test set", "The training set", "The validation set", "All of the data together"],
      answer: 0,
      explanationVi: "Tập test để đánh giá cuối cùng, không dùng để chọn mô hình hay chỉnh tham số.",
      evidence: "Finally, the test data set is a data set used to provide an unbiased evaluation of a model fit on the training data set.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: using information that would not be available at prediction time makes a model look better than it really is.",
      answer: "true",
      explanationVi: "Đó là rò rỉ dữ liệu: kết quả kiểm tra lạc quan quá mức, chạy thật thì kém.",
      evidence: "This results in overly optimistic performance estimates",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Supervised learning",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Supervised_learning",
        title: "Supervised learning — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1384517798.",
      },
      text: `In machine learning, supervised learning (SL) is a type of machine learning paradigm where an algorithm learns to map input data to a specific output based on example input-output pairs. This process involves training a statistical model using labeled data, meaning each piece of input data is provided with the correct output. The term "supervised" refers to the role of a teacher or supervisor who provides this training data, guiding the algorithm towards correct predictions. For instance, if you want a model to identify cats in images, supervised learning would involve feeding it many images of cats (inputs) that are explicitly labeled "cat" (outputs).

The goal of supervised learning is for the trained model to accurately predict the output for new, unseen data. This requires the algorithm to effectively generalize from the training examples, a quality measured by its generalization error. Supervised learning is commonly used for tasks such as classification (predicting a category, e.g., spam or not spam), regression (predicting a numerical value, e.g., a house price), and conditional density estimation (predicting the probability distribution of the output given an input, denoted by p(y∣x)).`,
      guided: [
        {
          id: "g1",
          type: "match-term",
          prompt: "Match each supervised task with what it predicts.",
          pairs: [
            { term: "classification", definition: "a category, e.g. spam or not spam" },
            { term: "regression", definition: "a numerical value, e.g. a house price" },
            { term: "conditional density estimation", definition: "the probability distribution of the output given an input" },
          ],
          explanationVi: "Dự báo \"giá VN30F ngày mai tăng hay giảm\" là phân loại; dự báo \"lợi suất bao nhiêu %\" là hồi quy.",
          evidence:
            "Supervised learning is commonly used for tasks such as classification (predicting a category, e.g., spam or not spam), regression (predicting a numerical value, e.g., a house price), and conditional density estimation",
        },
      ],
    },
    {
      id: "r2",
      title: "Training, validation, and test data sets",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Training,_validation,_and_test_data_sets",
        title: "Training, validation, and test data sets — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1383340372; lược đoạn thứ tư (về cực tiểu địa phương của sai số validation).",
      },
      text: `In machine learning, a common task is the study and construction of algorithms that can learn from and make predictions on data. Such algorithms function by making data-driven predictions or decisions, through building a mathematical model from input data. These input data used to build the model are usually divided into multiple data sets. In particular, three data sets are commonly used in different stages of the creation of the model: training, validation, and testing sets.

The model is initially fit on a training data set, which is a set of examples used to fit the parameters (e.g. weights of connections between neurons in artificial neural networks) of the model. The model (e.g. a naive Bayes classifier) is trained on the training data set using a supervised learning method, for example using optimization methods such as gradient descent or stochastic gradient descent. In practice, the training data set often consists of pairs of an input vector (or scalar) and the corresponding output vector (or scalar), where the answer key is commonly denoted as the target (or label). The current model is run with the training data set and produces a result, which is then compared with the target, for each input vector in the training data set. Based on the result of the comparison and the specific learning algorithm being used, the parameters of the model are adjusted. The model fitting can include both variable selection and parameter estimation.

Successively, the fitted model is used to predict the responses for the observations in a second data set called the validation data set. The validation data set provides an unbiased evaluation of a model fit on the training data set while tuning the model's hyperparameters (e.g. the number of hidden units—layers and layer widths—in a neural network). Validation data sets can be used for regularization by early stopping (stopping training when the error on the validation data set increases, as this is a sign of over-fitting to the training data set).

Finally, the test data set is a data set used to provide an unbiased evaluation of a model fit on the training data set. When the data in the test data set has never been used (for example in cross-validation), the test data set is called a holdout data set. The term "validation set" is sometimes used instead of "test set" in some literature (e.g., if the original data set was partitioned into only two subsets, the test set might be referred to as the validation set).

Deciding the sizes and strategies for data set division in training, test and validation sets is very dependent on the problem and data available.`,
      guided: [
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "What is the validation data set used for while training?",
          choices: [
            "Tuning the model's hyperparameters",
            "Fitting the weights of the model",
            "Collecting new raw data",
            "Labelling the training examples",
          ],
          answer: 0,
          explanationVi: "Train để khớp tham số; validation để chọn siêu tham số (độ sâu cây, hệ số phạt…) và dừng sớm.",
          evidence: "The validation data set provides an unbiased evaluation of a model fit on the training data set while tuning the model's hyperparameters",
        },
      ],
    },
    {
      id: "r3",
      title: "scikit-learn: data leakage",
      level: "B2",
      source: {
        url: "https://scikit-learn.org/stable/common_pitfalls.html#data-leakage",
        title: "Common pitfalls and recommended practices — scikit-learn documentation",
        author: "The scikit-learn developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích mục Data leakage và How to avoid data leakage trong doc/common_pitfalls.rst của repo scikit-learn/scikit-learn (BSD-3-Clause); bỏ ký hiệu reStructuredText, chữ đậm và liên kết; lược câu về transform.",
      },
      text: `Data leakage occurs when information that would not be available at prediction time is used when building the model. This results in overly optimistic performance estimates, for example from cross-validation, and thus poorer performance when the model is used on actually novel data, for example during production.

A common cause is not keeping the test and train data subsets separate. Test data should never be used to make choices about the model. The general rule is to never call fit on the test data. While this may sound obvious, this is easy to miss in some cases, for example when applying certain pre-processing steps.

Although both train and test data subsets should receive the same preprocessing transformation (as described in the previous section), it is important that these transformations are only learnt from the training data. For example, if you have a normalization step where you divide by the average value, the average should be the average of the train subset, not the average of all the data. If the test subset is included in the average calculation, information from the test subset is influencing the model.

Below are some tips on avoiding data leakage:
Always split the data into train and test subsets first, particularly before any preprocessing steps.
Never include test data when using the fit and fit_transform methods. Using all the data, e.g., fit(X), can result in overly optimistic scores.
The scikit-learn pipeline is a great way to prevent data leakage as it ensures that the appropriate method is performed on the correct data subset.`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "The general rule is to never call ____ on the test data.",
          answer: "fit",
          explanationVi: "Mọi thứ \"học\" từ dữ liệu (fit) chỉ làm trên train; test chỉ được transform/predict.",
          evidence: "The general rule is to never call fit on the test data.",
        },
      ],
    },
    {
      id: "r4",
      title: "Hidden leaks in time series forecasting (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2512.06932",
        title: "Hidden Leaks in Time Series Forecasting: How Data Leakage Affects LSTM Evaluation Across Configurations and Validation Strategies — arXiv:2512.06932",
        author: "Salma Albelali, Moataz Ahmed",
        license: "CC0 1.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Hai câu đầu và hai câu kết quả của abstract.",
      },
      text: `Deep learning models, particularly Long Short-Term Memory (LSTM) networks, are widely used in time series forecasting due to their ability to capture complex temporal dependencies. However, evaluation integrity is often compromised by data leakage, a methodological flaw in which input-output sequences are constructed before dataset partitioning, allowing future information to unintentionally influence training.

Empirical results show that 10-fold cross-validation exhibits RMSE Gain values of up to 20.5% at extended lag steps. In contrast, 2-way and 3-way splits demonstrate greater robustness, typically maintaining RMSE Gain below 5% across diverse configurations.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "According to the authors, what causes this kind of leakage?",
          choices: ["Building input-output sequences before splitting the data", "Splitting the data before building input-output sequences", "Using 10-fold cross-validation instead of a simple split", "Choosing input windows that are much too large"],
          answer: 0,
          explanationVi: "Tạo cửa sổ (sequence) trước rồi mới chia → cửa sổ ở biên train chứa giá trị của test.",
          evidence: "a methodological flaw in which input-output sequences are constructed before dataset partitioning",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Đặt bài toán trước khi chọn mô hình

Năm câu hỏi cho mọi bài toán học có giám sát:

| Câu hỏi | Ví dụ với VN30F |
|---|---|
| **Đơn vị quan sát** là gì? | một phiên giao dịch |
| **Nhãn** (target) là gì, đo lúc nào? | $y_t = 1$ nếu lợi suất phiên $t+1$ dương, ngược lại $0$ → phân loại |
| **Đặc trưng nào có sẵn tại thời điểm dự báo**? | dữ liệu đến hết phiên $t$ (bài 11) |
| **Độ đo** nào phản ánh mục tiêu thật? | accuracy, nhưng cuối cùng là lợi nhuận sau phí |
| **Baseline** là gì? | luôn đoán "tăng"; hoặc đoán giống hôm qua |

## Ba tập dữ liệu

| Tập | Dùng để | Được nhìn bao nhiêu lần |
|---|---|---|
| **train** | khớp tham số (hệ số, trọng số) | thoải mái |
| **validation** | chọn mô hình, siêu tham số, dừng sớm | nhiều lần → dần bị "khớp" |
| **test** (holdout) | đánh giá cuối cùng | **một lần** |

Với chuỗi thời gian, chia **theo thời gian**, không xáo trộn: train là quá khứ, test là tương lai.

## Ví dụ có lời giải: chia dữ liệu và so với baseline

10 năm ≈ 2 500 phiên. Chia 60/20/20 theo thời gian: train phiên 1–1 500, validation 1 501–2 000, test 2 001–2 500.

Trên 500 phiên test có 265 phiên tăng → baseline "luôn đoán tăng" đạt $265/500 = 53\\%$. Mô hình đạt 55% (275 phiên đúng). Có thật sự tốt hơn?

1. Sai số chuẩn của tỷ lệ quanh 53%: $\\sqrt{0.53 \\times 0.47 / 500} \\approx 0.0223$.
2. $z = (0.55 - 0.53)/0.0223 \\approx 0.90$ → p-value một phía $\\approx 0.18$.
3. Chưa đủ bằng chứng (bài 5): 2 điểm phần trăm trên 500 phiên hoàn toàn có thể do may.

\`\`\`python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

n = len(df)
train, val, test = df.iloc[:int(.6*n)], df.iloc[int(.6*n):int(.8*n)], df.iloc[int(.8*n):]
model = make_pipeline(StandardScaler(), LogisticRegression())
model.fit(train[features], train["y"])      # scaler chỉ học từ train
model.score(val[features], val["y"])        # chọn mô hình trên validation
\`\`\`

## Rò rỉ dữ liệu — các dạng hay gặp trong quant

- Chuẩn hoá / điền thiếu bằng thống kê của toàn bộ dữ liệu (bài 8, 11).
- Tạo cửa sổ trượt trước khi chia tập → cửa sổ ở biên chứa dữ liệu test (Albelali & Ahmed).
- Dùng giá đóng cửa phiên $t$ để quyết định giao dịch *trong* phiên $t$.
- Dùng danh sách VN30 *hiện tại* cho cả quá khứ (survivorship bias).

Pipeline của scikit-learn giúp mỗi bước \`fit\` chỉ chạy trên đúng phần dữ liệu train.`,
    en: `## Frame the problem before choosing a model

Five questions for every supervised learning problem:

| Question | VN30F example |
|---|---|
| What is the **unit of observation**? | one trading session |
| What is the **label** (target), and when is it measured? | $y_t = 1$ if the return of session $t+1$ is positive, else $0$ → classification |
| **Which features are available at prediction time**? | data up to the end of session $t$ (lesson 11) |
| Which **metric** reflects the real goal? | accuracy, but ultimately profit after costs |
| What is the **baseline**? | always predict "up"; or predict the same as yesterday |

## Three data sets

| Set | Used to | How often you look |
|---|---|---|
| **train** | fit parameters (coefficients, weights) | freely |
| **validation** | choose models, hyperparameters, early stopping | many times → slowly gets "fitted" |
| **test** (holdout) | final evaluation | **once** |

For time series, split **by time**, never shuffle: train is the past, test is the future.

## Worked example: splitting and comparing with a baseline

10 years ≈ 2,500 sessions. A 60/20/20 split by time: train sessions 1–1,500, validation 1,501–2,000, test 2,001–2,500.

In the 500 test sessions, 265 are up → the "always up" baseline scores $265/500 = 53\\%$. The model scores 55% (275 correct). Is it really better?

1. Standard error of a proportion near 53%: $\\sqrt{0.53 \\times 0.47 / 500} \\approx 0.0223$.
2. $z = (0.55 - 0.53)/0.0223 \\approx 0.90$ → one-sided p-value $\\approx 0.18$.
3. Not enough evidence (lesson 5): 2 percentage points over 500 sessions could easily be luck.

\`\`\`python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

n = len(df)
train, val, test = df.iloc[:int(.6*n)], df.iloc[int(.6*n):int(.8*n)], df.iloc[int(.8*n):]
model = make_pipeline(StandardScaler(), LogisticRegression())
model.fit(train[features], train["y"])      # the scaler learns from train only
model.score(val[features], val["y"])        # choose models on validation
\`\`\`

## Data leakage — common forms in quant

- Scaling / imputing with statistics of all the data (lessons 8, 11).
- Building sliding windows before splitting → windows at the boundary contain test data (Albelali & Ahmed).
- Using session $t$'s close to decide a trade *during* session $t$.
- Using *today's* VN30 constituents for the whole past (survivorship bias).

A scikit-learn pipeline makes sure each \`fit\` step runs on the training data only.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What does the term \"supervised\" refer to?",
      choices: ["A teacher or supervisor who provides the training data", "A person who checks the model's predictions afterwards", "An algorithm that labels the training data automatically", "A rule that limits how long the training can run"],
      answer: 0,
      explanationVi: "\"Giám sát\" = có người thầy cung cấp đáp án đúng (nhãn) cho dữ liệu huấn luyện.",
      evidence: "The term \"supervised\" refers to the role of a teacher or supervisor who provides this training data",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Early stopping halts training when the error on the validation set starts to increase.",
      answer: "true",
      explanationVi: "Sai số validation tăng là dấu hiệu bắt đầu overfit.",
      evidence: "stopping training when the error on the validation data set increases, as this is a sign of over-fitting to the training data set",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "When the data in the test set has never been used, the test set is called a ____ data set.",
      answer: "holdout",
      accept: ["hold-out", "hold out"],
      explanationVi: "Holdout = phần dữ liệu \"giữ lại\", chưa từng đụng tới.",
      evidence: "the test data set is called a holdout data set",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each data set with its role.",
      pairs: [
        { term: "training set", definition: "used to fit the parameters of the model" },
        { term: "validation set", definition: "used to tune hyperparameters" },
        { term: "test set", definition: "used for a final unbiased evaluation" },
      ],
      explanationVi: "Ba tập, ba vai trò; trộn vai trò là nguồn gốc của kết quả quá lạc quan.",
      evidence: "In particular, three data sets are commonly used in different stages of the creation of the model: training, validation, and testing sets.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "What is a common cause of data leakage according to scikit-learn?",
      choices: ["Not keeping the test and train data subsets separate", "Applying the same preprocessing to train and test data", "Using a pipeline to chain preprocessing and the model", "Splitting the data before any preprocessing steps"],
      answer: 0,
      explanationVi: "Không tách bạch train/test là nguyên nhân phổ biến nhất.",
      evidence: "A common cause is not keeping the test and train data subsets separate.",
    },
    {
      id: "q6",
      type: "true-false-not-given",
      prompt: "For a normalization step, the average should be computed on all the data, including the test subset.",
      answer: "false",
      explanationVi: "Chỉ dùng trung bình của tập train; dùng cả test là rò rỉ.",
      evidence: "the average should be the average of the train subset, not the average of all the data",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "In Albelali and Ahmed's study, 10-fold cross-validation was more robust to leakage than 2-way and 3-way splits.",
      answer: "false",
      explanationVi: "Ngược lại: 10-fold bị ảnh hưởng tới 20.5%, còn chia 2 hoặc 3 phần thường dưới 5%.",
      evidence: "In contrast, 2-way and 3-way splits demonstrate greater robustness, typically maintaining RMSE Gain below 5% across diverse configurations.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In one or two sentences, explain why price data should be split by time rather than shuffled.",
      answer:
        "If the data are shuffled, the training set contains days that come after days in the test set, so future information leaks into training; splitting by time keeps the test set strictly in the future, as in real trading.",
      explanationVi: "Ý chính: xáo trộn → train chứa tương lai của test → rò rỉ; chia theo thời gian mô phỏng giao dịch thật.",
      evidence: "allowing future information to unintentionally influence training",
    },
  ],
  glossary: [
    {
      id: "supervised-learning",
      term: "supervised learning",
      pos: "noun",
      definitionEn: "Learning a mapping from inputs to outputs using examples with known correct outputs (labels).",
      meaningVi: "học có giám sát",
      exampleSentence:
        "In machine learning, supervised learning (SL) is a type of machine learning paradigm where an algorithm learns to map input data to a specific output based on example input-output pairs.",
      kind: "technical",
    },
    {
      id: "label",
      term: "label",
      pos: "noun",
      definitionEn: "The correct output attached to a training example; the target.",
      meaningVi: "nhãn",
      exampleSentence:
        "In practice, the training data set often consists of pairs of an input vector (or scalar) and the corresponding output vector (or scalar), where the answer key is commonly denoted as the target (or label).",
      kind: "technical",
    },
    {
      id: "generalize",
      term: "generalize",
      pos: "verb",
      definitionEn: "To perform well on new data, not only on the training examples.",
      meaningVi: "tổng quát hoá",
      exampleSentence:
        "This requires the algorithm to effectively generalize from the training examples, a quality measured by its generalization error.",
      kind: "academic",
    },
    {
      id: "hyperparameter",
      term: "hyperparameter",
      pos: "noun",
      definitionEn: "A setting chosen before training (e.g. tree depth, penalty strength), not learned from the data.",
      meaningVi: "siêu tham số",
      exampleSentence:
        "The validation data set provides an unbiased evaluation of a model fit on the training data set while tuning the model's hyperparameters (e.g. the number of hidden units—layers and layer widths—in a neural network).",
      kind: "technical",
    },
    {
      id: "early-stopping",
      term: "early stopping",
      pos: "noun",
      definitionEn: "Stopping training when the validation error starts to rise.",
      meaningVi: "dừng sớm",
      exampleSentence:
        "Validation data sets can be used for regularization by early stopping (stopping training when the error on the validation data set increases, as this is a sign of over-fitting to the training data set).",
      kind: "technical",
    },
    {
      id: "unbiased",
      term: "unbiased",
      pos: "adjective",
      definitionEn: "Not systematically too high or too low.",
      meaningVi: "không thiên lệch, khách quan",
      exampleSentence: "Finally, the test data set is a data set used to provide an unbiased evaluation of a model fit on the training data set.",
      kind: "academic",
    },
    {
      id: "holdout",
      term: "holdout",
      pos: "noun",
      definitionEn: "Data kept aside and never used until the final evaluation.",
      meaningVi: "tập giữ lại (holdout)",
      exampleSentence:
        "When the data in the test data set has never been used (for example in cross-validation), the test data set is called a holdout data set.",
      kind: "technical",
    },
    {
      id: "data-leakage",
      term: "data leakage",
      pos: "noun",
      definitionEn: "Using information during model building that would not be available at prediction time.",
      meaningVi: "rò rỉ dữ liệu",
      exampleSentence: "Data leakage occurs when information that would not be available at prediction time is used when building the model.",
      kind: "technical",
    },
    {
      id: "optimistic",
      term: "optimistic",
      pos: "adjective",
      definitionEn: "Better than reality; overestimating performance.",
      meaningVi: "lạc quan (quá mức)",
      exampleSentence:
        "This results in overly optimistic performance estimates, for example from cross-validation, and thus poorer performance when the model is used on actually novel data, for example during production.",
      kind: "general",
    },
    {
      id: "partitioning",
      term: "partitioning",
      pos: "noun",
      definitionEn: "Dividing a data set into non-overlapping parts such as train and test.",
      meaningVi: "phân chia (tập dữ liệu)",
      exampleSentence:
        "However, evaluation integrity is often compromised by data leakage, a methodological flaw in which input-output sequences are constructed before dataset partitioning, allowing future information to unintentionally influence training.",
      kind: "academic",
    },
  ],
};
