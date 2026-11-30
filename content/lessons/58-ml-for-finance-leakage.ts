import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";

export const lesson58: Lesson = {
  id: "ml-for-finance-leakage",
  number: 58,
  moduleId: "m11",
  title: { en: "Machine learning for finance: labelling, data leakage and purged cross-validation", vi: "ML cho tài chính: gán nhãn, rò rỉ dữ liệu, purged CV" },
  readingSkill: "Cảnh báo",
  objectivesVi: [
    "Gán nhãn cho bài toán dự báo VN30F (horizon cố định, triple barrier) và nhận ra nhãn chồng lấn.",
    "Liệt kê các dạng rò rỉ dữ liệu thường gặp trong tài chính và cách chặn từng dạng.",
    "Giải thích purged k-fold và embargo; tính số quan sát cần loại bỏ.",
    "Đọc câu cảnh báo: is often subtle, can lead … to, will likely lead to, should never, note that.",
  ],
  prerequisites: ["ml-problem-framing", "cross-validation", "backtest-overfitting"],
  readingSkillDetail: {
    explanationVi: `Tài liệu kỹ thuật cảnh báo bằng nhiều mức độ. Nhận ra **mức độ** giúp trả lời câu "How serious is …?" và câu TRUE/FALSE về mức chắc chắn.

| Mức độ | Cụm từ | Ví dụ trong bài |
|---|---|---|
| Khó nhận ra | is often subtle and indirect | Leakage is often subtle and indirect, making it difficult to detect |
| Hậu quả có thể | can lead X to … | It can lead a statistician or modeler to select a suboptimal model |
| Hậu quả gần như chắc | will likely lead to | shuffling the data will likely lead to a model that is overfit |
| Đảo ngược kỳ vọng | However, the opposite may be true if … | xáo trộn có ích **trừ khi** dữ liệu không i.i.d. |
| Hệ quả trực tiếp | This results in … | overly optimistic performance estimates |

Mẹo: khi một câu có **However, the opposite may be true if …**, đề sẽ hỏi đúng trường hợp ngoại lệ đó.`,
    examples: [
      "Leakage is often subtle and indirect, making it difficult to detect and eliminate.",
      "It can lead a statistician or modeler to select a suboptimal model, which may be outperformed by a leakage-free alternative.",
      "However, the opposite may be true if the samples are not independently and identically distributed.",
      "For example, if samples correspond to news articles, and are ordered by their time of publication, then shuffling the data will likely lead to a model that is overfit and an inflated validation score: it will be tested on samples that are artificially similar (close in time) to training samples.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what is data leakage in machine learning?",
      choices: [
        "Using information in training that would not be available at prediction time",
        "Losing part of the data set because of a storage failure",
        "Sharing a trained model with people outside the company",
        "Training a model on too few examples to learn anything",
      ],
      answer: 0,
      explanationVi: "Rò rỉ = dùng thông tin mà lúc dự báo thật không có.",
      evidence: "refers to the use of information during model training that would not be available at prediction time",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: shuffling time-ordered data before cross-validation is always safe.",
      answer: "false",
      explanationVi: "Với dữ liệu theo thời gian, xáo trộn làm điểm validation bị thổi phồng.",
      evidence: "However, the opposite may be true if the samples are not independently and identically distributed.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Leakage (machine learning)",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Leakage_(machine_learning)",
        title: "Leakage (machine learning) — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1382562268.",
      },
      text: `In statistics and machine learning, leakage (also known as data leakage or target leakage) refers to the use of information during model training that would not be available at prediction time. This results in overly optimistic performance estimates, as the model appears to perform better during evaluation than it actually would in a production environment.

Leakage is often subtle and indirect, making it difficult to detect and eliminate. It can lead a statistician or modeler to select a suboptimal model, which may be outperformed by a leakage-free alternative.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Why is leakage difficult to eliminate?",
          choices: [
            "It is often subtle and indirect",
            "It only happens in production",
            "It always improves the final model",
            "It is caused by too much data",
          ],
          answer: 0,
          explanationVi: "Tinh vi, gián tiếp → khó phát hiện. C ngược: nó làm chọn sai mô hình.",
          evidence: "Leakage is often subtle and indirect, making it difficult to detect and eliminate.",
        },
      ],
    },
    {
      id: "r2",
      title: "A note on shuffling (scikit-learn)",
      level: "C1",
      source: {
        url: "https://scikit-learn.org/stable/modules/cross_validation.html#a-note-on-shuffling",
        title: "Cross-validation: evaluating estimator performance — A note on shuffling — scikit-learn documentation",
        author: "The scikit-learn developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích đoạn đầu mục 'A note on shuffling' trong doc/modules/cross_validation.rst.",
      },
      text: `If the data ordering is not arbitrary (e.g. samples with the same class label are contiguous), shuffling it first may be essential to get a meaningful cross-validation result. However, the opposite may be true if the samples are not independently and identically distributed. For example, if samples correspond to news articles, and are ordered by their time of publication, then shuffling the data will likely lead to a model that is overfit and an inflated validation score: it will be tested on samples that are artificially similar (close in time) to training samples.`,
      guided: [
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "Why does shuffling time-ordered news articles inflate the validation score?",
          choices: [
            "Test samples are artificially similar, close in time, to training samples",
            "The model sees fewer training samples after the data are shuffled",
            "Shuffling removes all class labels from the news articles",
            "Shuffling always makes the samples independently distributed",
          ],
          answer: 0,
          explanationVi: "Mẫu test gần về thời gian với mẫu train → giống nhau giả tạo.",
          evidence: "it will be tested on samples that are artificially similar (close in time) to training samples",
        },
      ],
    },
    {
      id: "r3",
      title: "Look-ahead and training cutoffs in LLM trading papers (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2611.18934",
        title: "Short Windows, Unmodelled Costs, Unknown Cutoffs: A Pre-Registered Evidence Audit of 91 LLM Trading Papers — arXiv:2611.18934",
        author: "Henry Zhang",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 6, 8 và 9 của abstract.",
      },
      text: `Among the 51 papers whose test window is not known to lie after the model's training cutoff, 98% neither test after the cutoff, nor evaluate live, nor use a chronologically consistent model.

Two of the five hypotheses pass (short windows; uncontrolled look-ahead). Three fail: more papers report a trial count than we predicted, though most of those counts are repeated random seeds rather than the number of strategies searched; and the predicted links between headline Sharpe and test-window length, and between headline Sharpe and costs, are not detectable in the 13 papers that state a headline Sharpe in their abstract or conclusion.`,
      guided: [
        {
          id: "g3",
          type: "true-false-not-given",
          prompt: "Most trial counts reported in the audited papers are the number of strategies searched.",
          answer: "false",
          explanationVi: "Phần lớn là số random seed lặp lại, không phải số chiến lược đã thử.",
          evidence: "though most of those counts are repeated random seeds rather than the number of strategies searched",
        },
      ],
    },
    {
      id: "r4",
      title: "A leaky oracle and honest evaluation (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2608.27734",
        title: "What survives honest evaluation? Leakage-safe, search-aware assessment of LLM-driven trading strategy discovery — arXiv:2608.27734",
        author: "Eray Gençay",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 5 và câu cuối của abstract.",
      },
      text: `Across a 453-stock point-in-time US equity universe and a 39-ETF multi-asset universe with realistic transaction, impact, and borrow costs, honest evaluation certifies passive benchmarks (out-of-sample confidence intervals excluding zero), rejects every LLM-discovered strategy (across two frontier models, search budgets up to one hundred candidates, and five repeated runs), catching selection luck, predicted rank degradation, and out-of-sample collapse through complementary instruments, and evaluates a human trader's production rule system under identical instruments. The framework formalizes why pre-registered hypotheses earn lower evidential bars than brute search, and quantifies the sample sizes that credible certification of moderate edges actually requires.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What did honest evaluation conclude about the LLM-discovered strategies?",
          choices: [
            "It rejected every one of them",
            "It certified most of them",
            "It certified only the largest",
            "It could not evaluate them",
          ],
          answer: 0,
          explanationVi: "Bác bỏ toàn bộ; chỉ benchmark thụ động được chứng nhận.",
          evidence: "rejects every LLM-discovered strategy (across two frontier models, search budgets up to one hundred candidates, and five repeated runs)",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Gán nhãn

| Cách | Nhãn | Ưu | Nhược |
|---|---|---|---|
| Horizon cố định | dấu của lợi suất $h$ ngày tới | đơn giản | bỏ qua đường đi; ngưỡng cố định trong khi biến động thay đổi |
| Triple barrier | chạm rào chốt lời (+1), cắt lỗ (−1) hay hết thời gian (0) trước | khớp với cách giao dịch thật | nhãn phụ thuộc tham số rào |
| Theo biến động | lợi suất / $\\hat\\sigma$ (GARCH, bài 48) | so sánh được qua các giai đoạn | cần ước lượng $\\hat\\sigma$ không rò rỉ |

**Nhãn chồng lấn.** Nhãn của ngày $t$ dùng giá đến $t + h$. Hai ngày liền nhau có nhãn dùng chung $h - 1$ ngày giá → mẫu **không độc lập**.

## Các dạng rò rỉ trong tài chính

| Dạng | Ví dụ | Cách chặn |
|---|---|---|
| Look-ahead trong đặc trưng | dùng giá đóng cửa hôm nay để vào lệnh tại giá mở cửa hôm nay | dịch đặc trưng 1 kỳ, kiểm tra mốc thời gian |
| Chuẩn hoá trên toàn mẫu | z-score dùng trung bình của cả train + test | fit scaler chỉ trên train (Pipeline) |
| Nhãn chồng lấn qua ranh giới | ngày cuối train có nhãn dùng giá trong test | **purge** |
| Tự tương quan sát ranh giới | test bắt đầu ngay sau train | **embargo** |
| Mốc cắt dữ liệu của LLM | test trước training cutoff của mô hình | chỉ test sau cutoff hoặc chạy live |

## Purged k-fold và embargo

**Ví dụ có lời giải 1.** Nhãn horizon $h = 5$ ngày. Fold test là ngày 101–150.
- **Purge**: loại khỏi train các ngày 96–100 (nhãn của chúng dùng giá ngày 101–105, nằm trong test). Với fold ở giữa chuỗi, cũng loại các ngày train ngay trước test theo cùng quy tắc.
- **Embargo** 1% của 1 000 ngày = 10 ngày: loại thêm các ngày train 151–160 ngay **sau** test.
- Train còn lại: $1000 - 50 - 5 - 10 = 935$ ngày.

**Ví dụ có lời giải 2 (rò rỉ do chuẩn hoá).** Giá VN30F 2020–2023 trung bình 1 100, năm 2024 trung bình 1 300. Nếu z-score dùng trung bình cả 2020–2024, mô hình "biết trước" rằng giá sẽ tăng → điểm test đẹp giả tạo.

\`\`\`python
import numpy as np
def purged_kfold(n, k=5, h=5, embargo=0.01):
    idx = np.arange(n); emb = int(n * embargo)
    for test in np.array_split(idx, k):
        lo, hi = test[0], test[-1]
        train = idx[(idx < lo - h) | (idx > hi + emb)]   # purge trước test, embargo sau test
        yield train, test
for tr, te in purged_kfold(1000):
    print(len(tr), te[0], te[-1])
\`\`\`

## Liên hệ dự án VN30F

Mỗi đặc trưng phải kèm **mốc thời gian có sẵn** (ví dụ: dữ liệu khối ngoại công bố sau phiên → chỉ dùng cho ngày hôm sau). Dùng purged k-fold để chọn siêu tham số, walk-forward để đánh giá cuối, và nếu dùng LLM để tạo tín hiệu, chỉ đánh giá trên giai đoạn **sau** training cutoff của mô hình.`,
    en: `## Labelling

| Method | Label | Pros | Cons |
|---|---|---|---|
| Fixed horizon | sign of the next $h$-day return | simple | ignores the path; a fixed threshold while volatility changes |
| Triple barrier | whether the profit-take (+1), stop-loss (−1) or time limit (0) is hit first | matches how trades really work | labels depend on the barrier settings |
| Volatility-scaled | return / $\\hat\\sigma$ (GARCH, lesson 48) | comparable across periods | needs a leakage-free $\\hat\\sigma$ |

**Overlapping labels.** The label for day $t$ uses prices up to $t + h$. Two consecutive days share $h - 1$ days of prices in their labels → the samples are **not independent**.

## Kinds of leakage in finance

| Kind | Example | Defence |
|---|---|---|
| Look-ahead in features | using today's close to enter at today's open | lag features by one period, check timestamps |
| Full-sample normalization | z-scores using the mean of train + test | fit the scaler on train only (Pipeline) |
| Overlapping labels across the boundary | the last training days have labels that use test prices | **purge** |
| Autocorrelation next to the boundary | test starts right after train | **embargo** |
| LLM training cutoff | testing before the model's training cutoff | test only after the cutoff, or live |

## Purged k-fold and embargo

**Worked example 1.** Label horizon $h = 5$ days. The test fold is days 101–150.
- **Purge**: drop training days 96–100 (their labels use prices from days 101–105, inside the test fold). For a fold in the middle of the series, drop the training days just before the test fold by the same rule.
- **Embargo** of 1% of 1,000 days = 10 days: also drop training days 151–160 just **after** the test fold.
- Remaining training data: $1000 - 50 - 5 - 10 = 935$ days.

**Worked example 2 (normalization leakage).** VN30F averaged 1,100 in 2020–2023 and 1,300 in 2024. If z-scores use the mean of all of 2020–2024, the model "knows in advance" that prices will rise → an artificially good test score.

\`\`\`python
import numpy as np
def purged_kfold(n, k=5, h=5, embargo=0.01):
    idx = np.arange(n); emb = int(n * embargo)
    for test in np.array_split(idx, k):
        lo, hi = test[0], test[-1]
        train = idx[(idx < lo - h) | (idx > hi + emb)]   # purge before test, embargo after test
        yield train, test
for tr, te in purged_kfold(1000):
    print(len(tr), te[0], te[-1])
\`\`\`

## Link to the VN30F project

Every feature needs an **availability timestamp** (e.g. foreign-investor flow data published after the session → usable only for the next day). Use purged k-fold to choose hyperparameters, walk-forward for the final evaluation, and if an LLM generates signals, evaluate only on the period **after** the model's training cutoff.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What is the result of leakage, according to the encyclopedia text?",
      choices: [
        "Overly optimistic performance estimates",
        "Slower training on large data sets",
        "A smaller number of model features",
        "Lower accuracy during evaluation",
      ],
      answer: 0,
      explanationVi: "Ước lượng hiệu suất lạc quan quá mức. D đảo ngược — lúc đánh giá trông TỐT hơn.",
      evidence: "This results in overly optimistic performance estimates, as the model appears to perform better during evaluation than it actually would in a production environment.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "A model selected under leakage may be beaten by a leakage-free alternative.",
      answer: "true",
      explanationVi: "Chọn nhầm mô hình kém hơn.",
      evidence: "It can lead a statistician or modeler to select a suboptimal model, which may be outperformed by a leakage-free alternative.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Leakage is also known as data leakage or ____ leakage.",
      answer: "target",
      explanationVi: "target leakage — rò rỉ nhãn.",
      evidence: "leakage (also known as data leakage or target leakage)",
    },
    {
      id: "q4",
      type: "multiple-choice",
      prompt: "When may shuffling be essential for a meaningful cross-validation result?",
      choices: [
        "When samples with the same class label are contiguous",
        "When samples are news articles ordered by publication",
        "When samples are not independently distributed",
        "When samples are prices recorded every trading day",
      ],
      answer: 0,
      explanationVi: "Khi thứ tự không có ý nghĩa nhưng các nhãn đứng liền nhau. B, C, D là trường hợp NGƯỢC lại.",
      evidence: "If the data ordering is not arbitrary (e.g. samples with the same class label are contiguous), shuffling it first may be essential to get a meaningful cross-validation result.",
    },
    {
      id: "q5",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "purging", definition: "removing training samples whose labels overlap the test period" },
        { term: "embargo", definition: "dropping training samples just after the test period" },
        { term: "training cutoff", definition: "the last date included in a model's training data" },
      ],
      explanationVi: "Ba công cụ chống rò rỉ theo thời gian.",
      evidence: "Among the 51 papers whose test window is not known to lie after the model's training cutoff, 98% neither test after the cutoff, nor evaluate live, nor use a chronologically consistent model.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "Which two hypotheses passed in the audit of LLM trading papers?",
      choices: [
        "Short windows and uncontrolled look-ahead",
        "Trial counts and repeated random seeds",
        "Headline Sharpe and test-window length",
        "Headline Sharpe and trading costs",
      ],
      answer: 0,
      explanationVi: "Hai giả thuyết đúng: cửa sổ test ngắn, look-ahead không kiểm soát.",
      evidence: "Two of the five hypotheses pass (short windows; uncontrolled look-ahead).",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The honest evaluation framework also evaluated a human trader's rule system.",
      answer: "true",
      explanationVi: "Hệ thống quy tắc của một trader được đánh giá bằng cùng công cụ.",
      evidence: "and evaluates a human trader's production rule system under identical instruments",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain why overlapping labels require purging when cross-validating a VN30F model.",
      answer:
        "A label built from the next five days of returns uses prices that may fall inside the test period, so training samples just before the test fold carry information about the test data. Purging removes those overlapping training samples, and an embargo after the test fold removes samples that are still strongly correlated with it.",
      explanationVi: "Đủ ý: nhãn dùng giá tương lai → chồng lên test → purge; embargo cho phía sau.",
      evidence: "refers to the use of information during model training that would not be available at prediction time",
    },
  ],
  glossary: [
    {
      id: "data-leakage",
      term: "data leakage",
      pos: "noun",
      definitionEn: "Using information in training that would not be available when predicting.",
      meaningVi: "rò rỉ dữ liệu",
      exampleSentence:
        "In statistics and machine learning, leakage (also known as data leakage or target leakage) refers to the use of information during model training that would not be available at prediction time.",
      kind: "technical",
    },
    {
      id: "production-environment",
      term: "production environment",
      pos: "noun",
      definitionEn: "The real setting where a model is used on new data.",
      meaningVi: "môi trường vận hành thật",
      exampleSentence:
        "This results in overly optimistic performance estimates, as the model appears to perform better during evaluation than it actually would in a production environment.",
      kind: "technical",
    },
    {
      id: "suboptimal",
      term: "suboptimal",
      pos: "adjective",
      definitionEn: "Not the best available choice.",
      meaningVi: "không tối ưu",
      exampleSentence: "It can lead a statistician or modeler to select a suboptimal model, which may be outperformed by a leakage-free alternative.",
      kind: "academic",
    },
    {
      id: "subtle",
      term: "subtle",
      pos: "adjective",
      definitionEn: "Hard to notice.",
      meaningVi: "tinh vi, khó thấy",
      exampleSentence: "Leakage is often subtle and indirect, making it difficult to detect and eliminate.",
      kind: "academic",
    },
    {
      id: "contiguous",
      term: "contiguous",
      pos: "adjective",
      definitionEn: "Next to each other in a sequence.",
      meaningVi: "liền kề",
      exampleSentence:
        "If the data ordering is not arbitrary (e.g. samples with the same class label are contiguous), shuffling it first may be essential to get a meaningful cross-validation result.",
      kind: "academic",
    },
    {
      id: "inflated",
      term: "inflated",
      pos: "adjective",
      definitionEn: "Made to look larger than it really is.",
      meaningVi: "bị thổi phồng",
      exampleSentence:
        "For example, if samples correspond to news articles, and are ordered by their time of publication, then shuffling the data will likely lead to a model that is overfit and an inflated validation score: it will be tested on samples that are artificially similar (close in time) to training samples.",
      kind: "academic",
    },
    {
      id: "chronologically-consistent",
      term: "chronologically consistent",
      pos: "adjective",
      definitionEn: "Using only information that existed at each point in time.",
      meaningVi: "nhất quán theo thời gian",
      exampleSentence:
        "Among the 51 papers whose test window is not known to lie after the model's training cutoff, 98% neither test after the cutoff, nor evaluate live, nor use a chronologically consistent model.",
      kind: "technical",
    },
    {
      id: "point-in-time",
      term: "point-in-time",
      pos: "adjective",
      definitionEn: "Recorded as it was known on each date, without later revisions.",
      meaningVi: "đúng thời điểm (point-in-time)",
      exampleSentence:
        "Across a 453-stock point-in-time US equity universe and a 39-ETF multi-asset universe with realistic transaction, impact, and borrow costs, honest evaluation certifies passive benchmarks (out-of-sample confidence intervals excluding zero), rejects every LLM-discovered strategy (across two frontier models, search budgets up to one hundred candidates, and five repeated runs), catching selection luck, predicted rank degradation, and out-of-sample collapse through complementary instruments, and evaluates a human trader's production rule system under identical instruments.",
      kind: "technical",
    },
    {
      id: "selection-luck",
      term: "selection luck",
      pos: "noun",
      definitionEn: "Good results that come from picking the best of many tries by chance.",
      meaningVi: "may mắn do chọn lọc",
      exampleSentence:
        "Across a 453-stock point-in-time US equity universe and a 39-ETF multi-asset universe with realistic transaction, impact, and borrow costs, honest evaluation certifies passive benchmarks (out-of-sample confidence intervals excluding zero), rejects every LLM-discovered strategy (across two frontier models, search budgets up to one hundred candidates, and five repeated runs), catching selection luck, predicted rank degradation, and out-of-sample collapse through complementary instruments, and evaluates a human trader's production rule system under identical instruments.",
      kind: "technical",
    },
    {
      id: "random-seed",
      term: "random seed",
      pos: "noun",
      definitionEn: "A number that fixes the sequence of random draws so a run can be repeated.",
      meaningVi: "hạt giống ngẫu nhiên",
      exampleSentence:
        "Three fail: more papers report a trial count than we predicted, though most of those counts are repeated random seeds rather than the number of strategies searched; and the predicted links between headline Sharpe and test-window length, and between headline Sharpe and costs, are not detectable in the 13 papers that state a headline Sharpe in their abstract or conclusion.",
      kind: "technical",
    },
  ],
};
