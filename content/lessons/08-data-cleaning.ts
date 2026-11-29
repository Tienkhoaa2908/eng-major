import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-29";

export const lesson08: Lesson = {
  id: "data-cleaning",
  number: 8,
  moduleId: "m2",
  title: { en: "Data cleaning and missing values", vi: "Làm sạch dữ liệu, giá trị thiếu" },
  readingSkill: "Câu bị động",
  objectivesVi: [
    "Phân biệt làm sạch dữ liệu (data cleansing) với kiểm tra hợp lệ (data validation).",
    "Phân loại cơ chế thiếu dữ liệu MCAR / MAR / MNAR và giải thích vì sao xoá hàng có thể gây thiên lệch.",
    "Chọn cách điền giá trị thiếu (mean, median, forward fill, mô hình) và thêm cờ đánh dấu thiếu.",
    "Nhận ra look-ahead bias khi điền giá trị thiếu bằng dữ liệu tương lai trong chuỗi giá.",
  ],
  prerequisites: ["tabular-data-pandas", "bayesian-inference"],
  readingSkillDetail: {
    explanationVi: `Văn bản phương pháp dùng **câu bị động** rất nhiều: điều quan trọng là *việc gì được làm với dữ liệu*, không phải *ai làm*.

| Mẫu | Ví dụ rút gọn | Đọc là |
|---|---|---|
| **can be + V3** | can be performed | có thể được thực hiện |
| **is/are + V3** | are applied to the full panel | được áp dụng cho |
| **have been + V3** | have been imputed | đã được điền |
| **may have been + V3 + by …** | may have been caused by user entry errors | có thể đã bị gây ra bởi |
| **V3 rút gọn sau danh từ** | the inconsistencies detected or removed | những điểm không nhất quán *được* phát hiện hoặc loại bỏ |

Mẹo: thấy **by + danh từ** sau động từ bị động → đó là **tác nhân/nguyên nhân**. Không có *by* → tác nhân không quan trọng (thường là "nhà phân tích" hay "phần mềm").`,
    examples: [
      "Data cleansing can be performed interactively using data wrangling tools, or through batch processing often via scripts or a data quality firewall.",
      "The inconsistencies detected or removed may have been originally caused by user entry errors, by corruption in transmission or storage, or by different data dictionary definitions of similar entities in different stores.",
      "Once all missing values have been imputed, the data set can then be analysed using standard techniques for complete data.",
      "Imputation methods in time-series data often are applied to the full panel data with the purpose of training a model for a downstream out-of-sample task.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what do most statistical packages do by default with a row that has a missing value?",
      choices: ["Discard the whole row", "Replace it with zero", "Stop with an error", "Fill it with the column mean"],
      answer: 0,
      explanationVi: "Mặc định thường là bỏ cả hàng (listwise deletion) — tiện nhưng có thể gây thiên lệch.",
      evidence: "most statistical packages default to discarding any case that has a missing value",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: filling in missing stock returns using the whole data set, including future prices, can make a backtest look better than reality.",
      answer: "true",
      explanationVi: "Dùng dữ liệu tương lai để điền là rò rỉ thông tin — look-ahead bias.",
      evidence: "Unfortunately, this practice may result in a look-ahead-bias in the future performance on the downstream task.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Data cleansing",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Data_cleansing",
        title: "Data cleansing — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Hai đoạn đầu của phần mở đầu, revision 1384709873.",
      },
      text: `Data cleansing or data cleaning is the process of identifying and correcting (or removing) corrupt, inaccurate, or irrelevant records from a dataset, table, or database. It involves detecting incomplete, incorrect, or inaccurate parts of the data and then replacing, modifying, or deleting the affected data. Data cleansing can be performed interactively using data wrangling tools, or through batch processing often via scripts or a data quality firewall.

After cleansing, a data set should be consistent with other similar data sets in the system. The inconsistencies detected or removed may have been originally caused by user entry errors, by corruption in transmission or storage, or by different data dictionary definitions of similar entities in different stores. Data cleaning differs from data validation in that validation almost invariably means data is rejected from the system at entry and is performed at the time of entry, rather than on batches of data.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "How does data validation differ from data cleaning?",
          choices: ["Validation rejects data at the time of entry", "Validation corrects data in batches after entry", "Validation removes typing errors from old records", "Validation matches records against a known list"],
          answer: 0,
          explanationVi: "Validation chặn dữ liệu xấu ngay lúc nhập; cleaning sửa dữ liệu đã có, theo lô.",
          evidence: "validation almost invariably means data is rejected from the system at entry and is performed at the time of entry, rather than on batches of data",
        },
      ],
    },
    {
      id: "r2",
      title: "Imputation (statistics)",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Imputation_(statistics)",
        title: "Imputation (statistics) — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1373138549.",
      },
      text: `In statistics, imputation is the process of replacing missing data with substituted values. When substituting for a data point, it is known as "unit imputation"; when substituting for a component of a data point, it is known as "item imputation". There are three main problems that missing data causes: missing data can introduce a substantial amount of bias, make the handling and analysis of the data more arduous, and create reductions in efficiency. Because missing data can create problems for analyzing data, imputation is seen as a way to avoid pitfalls involved with listwise deletion of cases that have missing values. That is to say, when one or more values are missing for a case, most statistical packages default to discarding any case that has a missing value, which may introduce bias or affect the representativeness of the results. Imputation preserves all cases by replacing missing data with an estimated value based on other available information. Once all missing values have been imputed, the data set can then be analysed using standard techniques for complete data. There have been many theories embraced by scientists to account for missing data but the majority of them introduce bias. A few of the well known attempts to deal with missing data include: hot deck and cold deck imputation; listwise and pairwise deletion; mean imputation; non-negative matrix factorization; regression imputation; last observation carried forward; stochastic imputation; and multiple imputation.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "Imputation keeps all cases instead of discarding incomplete ones.",
          answer: "true",
          explanationVi: "Điền giá trị ước lượng thay vì xoá hàng → giữ được mọi quan sát.",
          evidence: "Imputation preserves all cases by replacing missing data with an estimated value based on other available information.",
        },
      ],
    },
    {
      id: "r3",
      title: "scikit-learn: imputation of missing values",
      level: "C1",
      source: {
        url: "https://scikit-learn.org/stable/modules/impute.html",
        title: "Imputation of missing values — scikit-learn documentation",
        author: "The scikit-learn developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích doc/modules/impute.rst trong repo scikit-learn/scikit-learn (BSD-3-Clause): khung Key points, hai đoạn mở đầu, hai gợi ý đầu và mục Univariate vs. Multivariate; bỏ ký hiệu reStructuredText, liên kết và chú thích [3].",
      },
      text: `Key points for machine-learning with missing values:
Avoid dropping rows with missing values; it risks creating bias.
Some supervised learning methods (typically tree-based learners) can natively predict on data with missing values and work fairly well with no additional cost.

For various reasons, many real-world datasets contain missing values, often encoded as blanks, NaNs or other placeholders. They arise from faulty measurements, unanswered questionnaire items, or information that was simply never recorded, and can affect both the data X and the target y. Most scikit-learn estimators assume that every entry of an array is numerical and holds meaning, and therefore cannot be trained directly on incomplete data.

A naive way to meet that requirement is to discard every row or column that contains a missing value. This is detrimental on two counts: valuable information from those cases is lost, and it generally introduces bias, since the remaining samples are rarely representative of the original population (unless values are missing completely at random).

Start simple: constant or mean / most-frequent imputation with SimpleImputer is a strong and cheap baseline, and more elaborate imputation often brings only marginal gains in predictive performance.
Flag missing entries: adding a missingness indicator (the add_indicator option of the imputers, or MissingIndicator) tends to help prediction, even when values are missing completely at random.

One type of imputation algorithm is univariate, which imputes values in the i-th feature dimension using only non-missing values in that feature dimension (e.g. SimpleImputer). By contrast, multivariate imputation algorithms use the entire set of available feature dimensions to estimate the missing values (e.g. IterativeImputer).`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "Adding a missingness ____ tends to help prediction, even when values are missing completely at random.",
          answer: "indicator",
          explanationVi: "Cột cờ 0/1 \"giá trị này từng bị thiếu\" giúp mô hình học được thông tin từ việc thiếu.",
          evidence: "Flag missing entries: adding a missingness indicator (the add_indicator option of the imputers, or MissingIndicator) tends to help prediction, even when values are missing completely at random.",
        },
      ],
    },
    {
      id: "r4",
      title: "Imputing missing returns without looking ahead (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2102.12736",
        title: "Time-Series Imputation with Wasserstein Interpolation for Optimal Look-Ahead-Bias and Variance Tradeoff — arXiv:2102.12736",
        author: "Jose Blanchet, Fernando Hernandez, Viet Anh Nguyen, Markus Pelger, Xuhui Zhang",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn bộ abstract.",
      },
      text: `Missing time-series data is a prevalent practical problem. Imputation methods in time-series data often are applied to the full panel data with the purpose of training a model for a downstream out-of-sample task. For example, in finance, imputation of missing returns may be applied prior to training a portfolio optimization model. Unfortunately, this practice may result in a look-ahead-bias in the future performance on the downstream task. There is an inherent trade-off between the look-ahead-bias of using the full data set for imputation and the larger variance in the imputation from using only the training data. By connecting layers of information revealed in time, we propose a Bayesian posterior consensus distribution which optimally controls the variance and look-ahead-bias trade-off in the imputation. We demonstrate the benefit of our methodology both in synthetic and real financial data.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What is the cost of imputing with only the training data?",
          choices: ["Larger variance in the imputation", "A look-ahead bias in performance", "Fewer observations for training", "Smaller variance but more bias"],
          answer: 0,
          explanationVi: "Dùng ít dữ liệu hơn → ước lượng giá trị điền kém chính xác (phương sai lớn), nhưng không nhìn trước tương lai.",
          evidence: "the larger variance in the imputation from using only the training data",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Làm sạch dữ liệu là gì

Làm sạch = **phát hiện** rồi **sửa / thay / xoá** bản ghi hỏng, sai hoặc không liên quan. Khác với *validation* (chặn dữ liệu xấu ngay lúc nhập), cleaning xử lý dữ liệu đã có, theo lô, thường bằng script.

Với dữ liệu giá VN30, lỗi hay gặp: giá âm hoặc bằng 0, ngày trùng, giá chưa điều chỉnh cổ tức/chia tách, mã bị đổi tên, thiếu phiên do tạm ngừng giao dịch.

## Ba cơ chế thiếu dữ liệu

| Cơ chế | Ý nghĩa | Ví dụ |
|---|---|---|
| **MCAR** — missing completely at random | việc thiếu không liên quan gì đến dữ liệu | mất gói tin khi tải dữ liệu |
| **MAR** — missing at random | thiếu phụ thuộc vào biến *quan sát được* | cổ phiếu nhỏ hay thiếu dữ liệu, và vốn hoá đã biết |
| **MNAR** — missing not at random | thiếu phụ thuộc vào *chính giá trị bị thiếu* | doanh nghiệp lỗ nặng chậm công bố báo cáo |

Chỉ khi MCAR, xoá hàng (*listwise deletion*) mới không gây thiên lệch. Với MNAR, không phương pháp điền nào cứu được hoàn toàn — phải hiểu nguyên nhân.

## Các cách xử lý

- **Xoá**: đơn giản, mất thông tin, có thể thiên lệch.
- **Điền một biến (univariate)**: mean, median, giá trị hay gặp nhất, hằng số.
- **Điền nhiều biến (multivariate)**: hồi quy, KNN, \`IterativeImputer\`.
- **Chuỗi thời gian**: *last observation carried forward* (forward fill) — chỉ dùng quá khứ.
- **Luôn cân nhắc thêm cột cờ** "đã từng thiếu" (\`add_indicator=True\`).

## Ví dụ có lời giải: look-ahead bias khi điền lợi suất

Lợi suất 5 ngày (%): $0.5,\\ \\text{NaN},\\ -1.0,\\ 1.5,\\ 2.0$. Train = 3 ngày đầu, test = 2 ngày cuối.

1. Điền bằng trung bình **toàn mẫu**: $(0.5 - 1.0 + 1.5 + 2.0)/4 = 0.75\\%$ → dùng thông tin của ngày 4 và 5 (tương lai) → **look-ahead bias**.
2. Điền bằng trung bình **train**: $(0.5 - 1.0)/2 = -0.25\\%$ → không nhìn trước, nhưng chỉ dựa trên 2 con số → **phương sai lớn**.
3. Điền bằng trung bình **quá khứ tính đến hôm trước**: chỉ có ngày 1 → $0.5\\%$.

Đây chính là đánh đổi look-ahead bias – phương sai mà Blanchet và cộng sự giải bằng posterior Bayes (nối với bài 6).

\`\`\`python
import numpy as np, pandas as pd
from sklearn.impute import SimpleImputer

r = pd.Series([0.5, np.nan, -1.0, 1.5, 2.0])
r.fillna(r.mean())                           # 0.75 — dùng cả tương lai
r.fillna(r.expanding().mean().shift(1))      # 0.5  — chỉ dùng quá khứ

imp = SimpleImputer(strategy="median", add_indicator=True)
# fit trên train, transform trên test — không bao giờ fit trên toàn bộ dữ liệu
\`\`\`

## Liên hệ dự án VN30F

Với **giá**, forward fill giá đóng cửa ở phiên tạm ngừng ⇔ lợi suất 0 hôm đó — hợp lý. Với **lợi suất**, đừng điền bằng trung bình toàn mẫu. Quy tắc vàng: mọi bước làm sạch có "học" từ dữ liệu (mean, median, scaler) chỉ được \`fit\` trên phần train.`,
    en: `## What is data cleaning?

Cleaning = **detecting** and then **correcting / replacing / deleting** corrupt, inaccurate or irrelevant records. Unlike *validation* (which rejects bad data at entry), cleaning works on data you already have, in batches, usually with scripts.

Typical problems in VN30 price data: negative or zero prices, duplicate dates, prices not adjusted for dividends or splits, renamed tickers, sessions missing because trading was suspended.

## Three missingness mechanisms

| Mechanism | Meaning | Example |
|---|---|---|
| **MCAR** — missing completely at random | missingness is unrelated to any data | packets lost while downloading |
| **MAR** — missing at random | missingness depends on *observed* variables | small caps miss more data, and market cap is known |
| **MNAR** — missing not at random | missingness depends on *the missing value itself* | firms with large losses report late |

Only under MCAR does dropping rows (*listwise deletion*) avoid bias. Under MNAR no imputation method fully fixes the problem — you must understand the cause.

## Ways to handle it

- **Drop**: simple, loses information, may bias results.
- **Univariate imputation**: mean, median, most frequent value, a constant.
- **Multivariate imputation**: regression, KNN, \`IterativeImputer\`.
- **Time series**: *last observation carried forward* (forward fill) — uses only the past.
- **Always consider a flag column** "was missing" (\`add_indicator=True\`).

## Worked example: look-ahead bias when imputing returns

Five daily returns (%): $0.5,\\ \\text{NaN},\\ -1.0,\\ 1.5,\\ 2.0$. Train = first 3 days, test = last 2 days.

1. Impute with the **full-sample** mean: $(0.5 - 1.0 + 1.5 + 2.0)/4 = 0.75\\%$ → uses days 4 and 5 (the future) → **look-ahead bias**.
2. Impute with the **training** mean: $(0.5 - 1.0)/2 = -0.25\\%$ → no peeking, but based on only 2 numbers → **high variance**.
3. Impute with the mean of the **past up to yesterday**: only day 1 → $0.5\\%$.

This is exactly the look-ahead-bias–variance trade-off that Blanchet et al. address with a Bayesian posterior (linking back to lesson 6).

\`\`\`python
import numpy as np, pandas as pd
from sklearn.impute import SimpleImputer

r = pd.Series([0.5, np.nan, -1.0, 1.5, 2.0])
r.fillna(r.mean())                           # 0.75 — uses the future
r.fillna(r.expanding().mean().shift(1))      # 0.5  — uses only the past

imp = SimpleImputer(strategy="median", add_indicator=True)
# fit on train, transform on test — never fit on the whole data set
\`\`\`

## Link to the VN30F project

For **prices**, forward-filling the close during a suspended session ⇔ a return of 0 that day — reasonable. For **returns**, do not fill with the full-sample mean. Golden rule: every cleaning step that "learns" from data (mean, median, scaler) is \`fit\` on the training part only.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Which of these is NOT listed as a possible cause of inconsistencies in data?",
      choices: ["Faulty model hyperparameters", "User entry errors", "Corruption in transmission or storage", "Different data dictionary definitions"],
      answer: 0,
      explanationVi: "Đoạn văn liệt kê lỗi nhập liệu, hỏng khi truyền/lưu và định nghĩa khác nhau; không nhắc siêu tham số mô hình.",
      evidence:
        "The inconsistencies detected or removed may have been originally caused by user entry errors, by corruption in transmission or storage, or by different data dictionary definitions of similar entities in different stores.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "According to the Wikipedia article, the majority of theories for handling missing data introduce bias.",
      answer: "true",
      explanationVi: "Câu cuối đoạn nói phần lớn các lý thuyết đều gây thiên lệch.",
      evidence: "There have been many theories embraced by scientists to account for missing data but the majority of them introduce bias.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "In statistics, ____ is the process of replacing missing data with substituted values.",
      answer: "imputation",
      explanationVi: "Imputation = điền giá trị thay thế.",
      evidence: "In statistics, imputation is the process of replacing missing data with substituted values.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each imputation approach with its description.",
      pairs: [
        { term: "univariate imputation", definition: "uses only non-missing values of the same feature" },
        { term: "multivariate imputation", definition: "uses all available features to estimate missing values" },
        { term: "last observation carried forward", definition: "repeats the most recent known value" },
      ],
      explanationVi: "SimpleImputer là một biến; IterativeImputer là nhiều biến; forward fill lặp lại giá trị gần nhất.",
      evidence:
        "One type of imputation algorithm is univariate, which imputes values in the i-th feature dimension using only non-missing values in that feature dimension (e.g. SimpleImputer). By contrast, multivariate imputation algorithms use the entire set of available feature dimensions to estimate the missing values (e.g. IterativeImputer).",
    },
    {
      id: "q5",
      type: "true-false-not-given",
      prompt: "Most scikit-learn estimators can be trained directly on data that contain NaNs.",
      answer: "false",
      explanationVi: "Phần lớn estimator giả định mọi ô đều là số có nghĩa → không huấn luyện trực tiếp trên dữ liệu thiếu (trừ một số mô hình cây).",
      evidence:
        "Most scikit-learn estimators assume that every entry of an array is numerical and holds meaning, and therefore cannot be trained directly on incomplete data.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "According to scikit-learn, what is a strong and cheap baseline for imputation?",
      choices: ["Constant or mean / most-frequent imputation", "Multiple imputation with many random draws", "Deleting every row with a missing value", "Iterative imputation with a flexible model"],
      answer: 0,
      explanationVi: "Bắt đầu đơn giản; phương pháp phức tạp thường chỉ cải thiện chút ít khả năng dự báo.",
      evidence: "Start simple: constant or mean / most-frequent imputation with SimpleImputer is a strong and cheap baseline",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Blanchet et al. test their method only on synthetic data.",
      answer: "false",
      explanationVi: "Họ kiểm chứng trên cả dữ liệu mô phỏng và dữ liệu tài chính thật.",
      evidence: "We demonstrate the benefit of our methodology both in synthetic and real financial data.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In one or two sentences, explain why imputing missing returns with the full-sample mean is a problem in a backtest.",
      answer:
        "The full-sample mean includes returns from the test period, so the imputed values carry future information into training; this look-ahead bias makes out-of-sample performance look better than it really is.",
      explanationVi: "Ý chính: dùng dữ liệu tương lai → look-ahead bias → backtest đẹp giả tạo.",
      evidence: "Unfortunately, this practice may result in a look-ahead-bias in the future performance on the downstream task.",
    },
  ],
  glossary: [
    {
      id: "corrupt",
      term: "corrupt",
      pos: "adjective",
      definitionEn: "Damaged or changed so that the data are no longer correct or readable.",
      meaningVi: "bị hỏng (dữ liệu)",
      exampleSentence:
        "Data cleansing or data cleaning is the process of identifying and correcting (or removing) corrupt, inaccurate, or irrelevant records from a dataset, table, or database.",
      kind: "technical",
    },
    {
      id: "inconsistency",
      term: "inconsistency",
      pos: "noun",
      definitionEn: "A conflict between values that should agree, e.g. two formats for the same date.",
      meaningVi: "sự không nhất quán",
      exampleSentence:
        "The inconsistencies detected or removed may have been originally caused by user entry errors, by corruption in transmission or storage, or by different data dictionary definitions of similar entities in different stores.",
      kind: "academic",
    },
    {
      id: "data-validation",
      term: "data validation",
      pos: "noun",
      definitionEn: "Checking data against rules when they are entered and rejecting invalid values.",
      meaningVi: "kiểm tra tính hợp lệ của dữ liệu",
      exampleSentence:
        "Data cleaning differs from data validation in that validation almost invariably means data is rejected from the system at entry and is performed at the time of entry, rather than on batches of data.",
      kind: "technical",
    },
    {
      id: "imputation",
      term: "imputation",
      pos: "noun",
      definitionEn: "Replacing missing values with estimated values.",
      meaningVi: "điền giá trị thiếu",
      exampleSentence: "In statistics, imputation is the process of replacing missing data with substituted values.",
      kind: "technical",
    },
    {
      id: "bias",
      term: "bias",
      pos: "noun",
      definitionEn: "A systematic error that pushes results away from the true value in one direction.",
      meaningVi: "thiên lệch, sai lệch hệ thống",
      exampleSentence:
        "There are three main problems that missing data causes: missing data can introduce a substantial amount of bias, make the handling and analysis of the data more arduous, and create reductions in efficiency.",
      kind: "academic",
    },
    {
      id: "listwise-deletion",
      term: "listwise deletion",
      pos: "noun",
      definitionEn: "Dropping every case (row) that has at least one missing value.",
      meaningVi: "xoá cả hàng có giá trị thiếu",
      exampleSentence:
        "Because missing data can create problems for analyzing data, imputation is seen as a way to avoid pitfalls involved with listwise deletion of cases that have missing values.",
      kind: "technical",
    },
    {
      id: "mcar",
      term: "missing completely at random",
      pos: "phrase",
      definitionEn: "Missingness that is unrelated to any observed or unobserved data (MCAR).",
      meaningVi: "thiếu hoàn toàn ngẫu nhiên (MCAR)",
      exampleSentence:
        "Flag missing entries: adding a missingness indicator (the add_indicator option of the imputers, or MissingIndicator) tends to help prediction, even when values are missing completely at random.",
      kind: "technical",
    },
    {
      id: "detrimental",
      term: "detrimental",
      pos: "adjective",
      definitionEn: "Causing harm or damage.",
      meaningVi: "có hại",
      exampleSentence:
        "This is detrimental on two counts: valuable information from those cases is lost, and it generally introduces bias, since the remaining samples are rarely representative of the original population (unless values are missing completely at random).",
      kind: "academic",
    },
    {
      id: "look-ahead-bias",
      term: "look-ahead-bias",
      pos: "noun",
      definitionEn: "Using information that would not have been available at the time of a decision, e.g. future prices in a backtest.",
      meaningVi: "thiên lệch nhìn trước (look-ahead bias)",
      exampleSentence: "Unfortunately, this practice may result in a look-ahead-bias in the future performance on the downstream task.",
      kind: "technical",
    },
    {
      id: "trade-off",
      term: "trade-off",
      pos: "noun",
      definitionEn: "A balance between two goals where improving one makes the other worse.",
      meaningVi: "sự đánh đổi",
      exampleSentence:
        "There is an inherent trade-off between the look-ahead-bias of using the full data set for imputation and the larger variance in the imputation from using only the training data.",
      kind: "academic",
    },
  ],
};
