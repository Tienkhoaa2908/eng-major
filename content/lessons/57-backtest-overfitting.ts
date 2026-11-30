import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";
const wiki = (title: string, slug: string, rev: number, extra = "") => ({
  url: `https://en.wikipedia.org/wiki/${slug}`,
  title: `${title} — Wikipedia`,
  author: "Wikipedia contributors",
  license: "CC BY-SA 4.0",
  usage: "A" as const,
  retrievedAt: RETRIEVED,
  note: `Phần mở đầu, revision ${rev}${extra}.`,
});

export const lesson57: Lesson = {
  id: "backtest-overfitting",
  number: 57,
  moduleId: "m10",
  title: { en: "Backtest overfitting and multiple testing", vi: "Overfitting trong backtest, kiểm định bội" },
  readingSkill: "Phần hạn chế",
  objectivesVi: [
    "Giải thích vì sao thử nhiều chiến lược làm tăng xác suất 'phát hiện' giả.",
    "Tính xác suất có ít nhất một dương tính giả, ngưỡng Bonferroni và Sharpe tối đa kỳ vọng khi thử N lần.",
    "Mô tả các biện pháp chống overfitting: đăng ký trước, deflated Sharpe, đếm số lần thử, kiểm tra ngoài mẫu.",
    "Đọc phần hạn chế (limitations): we scope, stop short of, with small effect sizes, is not redundant with.",
  ],
  prerequisites: ["backtesting-costs", "hypothesis-testing", "bias-variance"],
  readingSkillDetail: {
    explanationVi: `Phần **Limitations** cho biết kết quả **không** chứng minh điều gì. Đề IELTS hay biến một kết quả có giới hạn thành khẳng định chung để tạo câu FALSE/NOT GIVEN.

| Cụm từ | Ví dụ | Ý nghĩa |
|---|---|---|
| **We scope these results to …** | We scope these results to the analysed system. | chỉ đúng trong phạm vi nghiên cứu |
| **with small effect sizes** | statistically detectable differences … with small effect sizes | có ý nghĩa thống kê nhưng nhỏ |
| **These results suggest …** | suggest that embedding an anti-overfitting structure … can improve | khẳng định yếu (không phải "prove") |
| **X is not redundant with Y** | this guardrail is not redundant with statistical correction | cần cả hai, Y không thay được X |
| **If they are not cautious, …** | researchers … can be easily misled | điều kiện cảnh báo |

Mẹo: gặp câu đề chứa "all", "always", "proves", hãy tìm cụm giới hạn phạm vi trong bài — thường đáp án là FALSE hoặc NOT GIVEN.`,
    examples: [
      "We scope these results to the analysed system.",
      "Paired statistical tests on Monte Carlo out-of-sample returns indicate statistically detectable differences between objective functions (p < 0.01 for comparisons with Sortino and Simple), with small effect sizes.",
      "These results suggest that embedding an anti-overfitting structure into the objective can improve the reliability of backtests in quantitative research.",
      "If they are not cautious, researchers using data mining techniques can be easily misled by these results.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what happens to the chance of at least one false positive as you run more tests?",
      choices: [
        "It increases as the number of tests grows",
        "It decreases as the number of tests grows",
        "It stays at exactly 5% for any number of tests",
        "It falls to zero once you reach twenty tests",
      ],
      answer: 0,
      explanationVi: "Mỗi kiểm định có xác suất sai loại I riêng → tổng xác suất tăng.",
      evidence: "so the overall probability of making at least one false positive increases as the number of tests grows",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: data dredging means reporting only the tests that came back significant.",
      answer: "true",
      explanationVi: "Chạy nhiều kiểm định, chỉ báo cáo cái 'đẹp'.",
      evidence: "This is done by performing many statistical tests on the data and only reporting those that come back with significant results.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Multiple comparisons problem",
      level: "C1",
      source: wiki("Multiple comparisons problem", "Multiple_comparisons_problem", 1376255469),
      text: `Multiple comparisons, multiplicity or multiple testing problem occurs when many statistical tests are performed on the same dataset. Each test has its own chance of a Type I error (false positive), so the overall probability of making at least one false positive increases as the number of tests grows. In statistics, this occurs when one simultaneously considers a set of statistical inferences or estimates a subset of selected parameters based on observed values.

The probability of false positives is measured through the family-wise error rate (FWER). The larger the number of inferences made in a series of tests, the more likely erroneous inferences become. Several statistical techniques have been developed to compensate for the number of inferences being made—for example, by requiring a stricter significance threshold for individual comparisons.`,
      guided: [
        {
          id: "g1",
          type: "cloze",
          prompt: "The probability of false positives is measured through the family-wise error ____ (FWER).",
          answer: "rate",
          explanationVi: "FWER = xác suất có ít nhất một dương tính giả trong cả họ kiểm định.",
          evidence: "The probability of false positives is measured through the family-wise error rate (FWER).",
        },
      ],
    },
    {
      id: "r2",
      title: "Data dredging",
      level: "C1",
      source: wiki("Data dredging", "Data_dredging", 1384326593, "; trích đoạn 1 và 3"),
      text: `Data dredging, also known as data snooping or p-hacking, is the misuse of data analysis to find patterns in data that can be presented as statistically significant, thus dramatically increasing and understating the risk of false positives. This is done by performing many statistical tests on the data and only reporting those that come back with significant results. Thus data dredging is also often a misused or misapplied form of data mining.

Conventional tests of statistical significance are based on the probability that a particular result would arise if chance alone were at work, and necessarily accept some risk of mistaken conclusions of a certain type (mistaken rejections of the null hypothesis). This level of risk is called the significance. When large numbers of tests are performed, some produce false results of this type; hence 5% of randomly chosen hypotheses might be (erroneously) reported to be statistically significant at the 5% significance level, 1% might be (erroneously) reported to be statistically significant at the 1% significance level, and so on, by chance alone. When enough hypotheses are tested, it is virtually certain that some will be reported to be statistically significant (even though this is misleading), since almost every data set with any degree of randomness is likely to contain (for example) some spurious correlations. If they are not cautious, researchers using data mining techniques can be easily misled by these results.`,
      guided: [
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "Why is it virtually certain that some tests will look significant when enough hypotheses are tested?",
          choices: [
            "Almost every random data set contains some spurious correlations",
            "Researchers always choose the 1% significance level",
            "Data mining techniques remove all randomness from data",
            "The null hypothesis is false for most financial data",
          ],
          answer: 0,
          explanationVi: "Dữ liệu có ngẫu nhiên luôn chứa tương quan giả.",
          evidence: "since almost every data set with any degree of randomness is likely to contain (for example) some spurious correlations",
        },
      ],
    },
    {
      id: "r3",
      title: "Bonferroni correction",
      level: "B2",
      source: wiki("Bonferroni correction", "Bonferroni_correction", 1385097378),
      text: `Bonferroni correction is a method to counteract the multiple comparisons problem in statistics. It is named after the mathematician Carlo Emilio Bonferroni.`,
      guided: [
        {
          id: "g3",
          type: "true-false-not-given",
          prompt: "The Bonferroni correction is used to counteract the multiple comparisons problem.",
          answer: "true",
          explanationVi: "Đúng mục đích của hiệu chỉnh Bonferroni.",
          evidence: "Bonferroni correction is a method to counteract the multiple comparisons problem in statistics.",
        },
      ],
    },
    {
      id: "r4",
      title: "What survives honest evaluation? (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2608.27734",
        title: "What survives honest evaluation? Leakage-safe, search-aware assessment of LLM-driven trading strategy discovery — arXiv:2608.27734",
        author: "Eray Gençay",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 1–4 của abstract.",
      },
      text: `Large language models (LLMs) are increasingly used to discover trading strategies, and much of the resulting literature shares a methodological weakness: many candidate strategies are generated, the best is reported, and neither look-ahead bias nor the intensity of the search behind the reported result is corrected for. We present a strategy-discovery system that makes both corrections structural rather than procedural. First, the agent can only act through registry-validated tools whose feature space excludes look-ahead by construction; we show that this guardrail is not redundant with statistical correction: a deliberately leaky oracle posting a Sharpe ratio of 35 survives Deflated Sharpe and probability-of-backtest-overfitting testing completely. Second, the system records every strategy evaluation its search performs and deflates all reported performance by that trial count, tracing how the best in-sample Sharpe ratio climbs with each trial while the deflation threshold, driven by the agent's own search, climbs faster.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What does the leaky oracle with a Sharpe ratio of 35 show?",
          choices: [
            "Statistical correction alone cannot catch look-ahead bias",
            "Deflated Sharpe testing always removes leaky strategies",
            "A Sharpe ratio of 35 is realistic for LLM strategies",
            "Look-ahead bias only matters for small search budgets",
          ],
          answer: 0,
          explanationVi: "Chiến lược rò rỉ vẫn qua được deflated Sharpe → cần chặn look-ahead bằng thiết kế, không chỉ bằng thống kê. B đảo ngược.",
          evidence: "we show that this guardrail is not redundant with statistical correction: a deliberately leaky oracle posting a Sharpe ratio of 35 survives Deflated Sharpe and probability-of-backtest-overfitting testing completely",
        },
      ],
    },
    {
      id: "r5",
      title: "Can a search hold its own bar? (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2611.14539",
        title: "Can a search hold its own bar? In-loop deflation and its exploits in autonomous strategy discovery — arXiv:2611.14539",
        author: "Eray Gençay",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích câu 1, câu 6 và hai câu cuối của abstract.",
      },
      text: `Corrections for backtest overfitting such as the deflated Sharpe ratio are applied after a search ends: the searcher maximises raw performance and a separate procedure deflates the reported winner.

Across 53 audited hundred-candidate searches over two frontier models, two universes, and two feature spaces, the gated search reports "no certifiable discovery" on 36 of 37 runs, un-gated controls report a strategy on all 16, and every arm's out-of-sample confidence interval includes zero.

Supporting studies find that state-based stopping reaches the same outcome after 8 to 9 trials at about a twelfth of the trial budget while an adaptive budget adds nothing, that a controlled stress test reproduces the dilution effect and both defences, and that a hundred nominal trials collapse to 6 to 8 effectively independent return streams. We scope these results to the analysed system.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "How many effectively independent return streams do a hundred nominal trials collapse to?",
          choices: ["6 to 8", "8 to 9", "36 of 37", "16"],
          answer: 0,
          explanationVi: "100 lần thử danh nghĩa ≈ 6–8 chuỗi lợi suất độc lập (vì các chiến lược tương quan). B là số lần thử của state-based stopping — bẫy số.",
          evidence: "a hundred nominal trials collapse to 6 to 8 effectively independent return streams",
        },
        {
          id: "g6",
          type: "true-false-not-given",
          prompt: "The author claims the results hold for every strategy-discovery system.",
          answer: "false",
          explanationVi: "'We scope these results to the analysed system' — chỉ trong hệ thống được phân tích.",
          evidence: "We scope these results to the analysed system.",
        },
      ],
    },
    {
      id: "r6",
      title: "The GT-Score objective (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2602.00080",
        title: "The GT-Score: A Robust Objective Function for Reducing Overfitting in Data-Driven Trading Strategies — arXiv:2602.00080",
        author: "Alexander Sheppert",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 1–7 của abstract.",
      },
      text: `Overfitting remains a critical challenge in data-driven financial modeling, where machine learning (ML) systems learn spurious patterns in historical prices and fail out of sample and in deployment. This paper introduces the GT-Score, a composite objective function that integrates performance, statistical significance, consistency, and downside risk to guide optimization toward more robust trading strategies. This approach directly addresses critical pitfalls in quantitative strategy development, specifically data snooping during optimization and the unreliability of statistical inference under non-normal return distributions. Using historical stock data for 50 S&P 500 companies spanning 2010-2024, we conduct an empirical evaluation that includes walk-forward validation with nine sequential time splits and a Monte Carlo study with 15 random seeds across three trading strategies. In walk-forward validation, GT-Score improves the generalization ratio (validation return divided by training return) by 98% relative to baseline objective functions. Paired statistical tests on Monte Carlo out-of-sample returns indicate statistically detectable differences between objective functions (p < 0.01 for comparisons with Sortino and Simple), with small effect sizes. These results suggest that embedding an anti-overfitting structure into the objective can improve the reliability of backtests in quantitative research.`,
      guided: [
        {
          id: "g7",
          type: "multiple-choice",
          prompt: "How is the generalization ratio defined in the GT-Score paper?",
          choices: [
            "Validation return divided by training return",
            "Training return divided by validation return",
            "Out-of-sample Sharpe minus in-sample Sharpe",
            "The number of trades divided by the time splits",
          ],
          answer: 0,
          explanationVi: "Lợi suất validation / lợi suất train. B đảo tử–mẫu.",
          evidence: "GT-Score improves the generalization ratio (validation return divided by training return) by 98% relative to baseline objective functions",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Thử nhiều lần → "phát hiện" giả

**Ví dụ có lời giải 1.** Thử 20 chiến lược **không có lợi thế thật**, mỗi cái kiểm định ở mức 5%:
$$P(\\text{ít nhất một dương tính giả}) = 1 - 0.95^{20} \\approx 64\\%$$
**Bonferroni**: dùng ngưỡng $0.05/20 = 0.0025$ cho từng kiểm định để giữ FWER ≤ 5%.

**Ví dụ có lời giải 2 (Sharpe tối đa khi thử N lần).** Với $T = 5$ năm dữ liệu, độ lệch chuẩn của Sharpe ước lượng (năm) $\\approx 1/\\sqrt T = 0.447$. Thử $N = 100$ chiến lược Sharpe thật bằng 0, Sharpe **tốt nhất** kỳ vọng $\\approx 2.51 \\times 0.447 \\approx 1.12$ ($\\sqrt{2\\ln N} \\approx 3.03$ chỉ là cận trên thô). Một Sharpe 1.3 "trông rất đẹp" vẫn nằm trong vùng **có thể do may mắn**. Đây là ý tưởng của **deflated Sharpe ratio**: so Sharpe quan sát với ngưỡng tăng theo số lần thử.

Lưu ý: các chiến lược thường tương quan, nên số lần thử **hiệu dụng** nhỏ hơn số danh nghĩa (paper bài đọc 5: 100 → 6–8).

## Biện pháp

| Biện pháp | Chặn được | Không chặn được |
|---|---|---|
| Đăng ký trước giả thuyết | tìm kiếm tràn lan sau khi thấy dữ liệu | rò rỉ dữ liệu |
| Đếm mọi lần thử + deflated Sharpe | may mắn do chọn cái tốt nhất | look-ahead (bài đọc 4) |
| Thiết kế đặc trưng không có look-ahead | rò rỉ | may mắn chọn lọc |
| Ngoài mẫu thật (sau cutoff, live) | cả hai, nếu đủ dài | cần thời gian |

\`\`\`python
import numpy as np
rng = np.random.default_rng(0)
T, N = 5 * 252, 100
rets = rng.normal(0, 0.01, (N, T))                 # 100 chiến lược KHÔNG có lợi thế
sharpe = rets.mean(1) / rets.std(1) * np.sqrt(252)
print("best in-sample Sharpe:", sharpe.max().round(2))
print("expected max ≈", round(2.51 / np.sqrt(5), 2))
oos = rng.normal(0, 0.01, T)                       # chiến lược "tốt nhất" chạy tiếp
print("its out-of-sample Sharpe:", (oos.mean() / oos.std() * np.sqrt(252)).round(2))
\`\`\`

## Liên hệ dự án VN30F

Ghi **nhật ký thử nghiệm**: mỗi lần đổi tham số, khung thời gian, đặc trưng là một lần thử. Báo cáo Sharpe kèm số lần thử và Sharpe đã deflate. Để riêng một giai đoạn dữ liệu **chưa từng nhìn** đến cuối cùng, và chỉ dùng **một lần**.`,
    en: `## Many trials → false "discoveries"

**Worked example 1.** Test 20 strategies with **no real edge**, each at the 5% level:
$$P(\\text{at least one false positive}) = 1 - 0.95^{20} \\approx 64\\%$$
**Bonferroni**: use a threshold of $0.05/20 = 0.0025$ for each test to keep the FWER ≤ 5%.

**Worked example 2 (the maximum Sharpe after N trials).** With $T = 5$ years of data, the standard deviation of an estimated (annual) Sharpe ratio is $\\approx 1/\\sqrt T = 0.447$. Try $N = 100$ strategies whose true Sharpe is 0; the expected **best** Sharpe is $\\approx 2.51 \\times 0.447 \\approx 1.12$ ($\\sqrt{2\\ln N} \\approx 3.03$ is only a rough upper bound). A Sharpe of 1.3 that "looks great" is still within reach of **pure luck**. This is the idea behind the **deflated Sharpe ratio**: compare the observed Sharpe with a threshold that rises with the number of trials.

Note: strategies are usually correlated, so the **effective** number of trials is smaller than the nominal one (reading 5: 100 → 6–8).

## Defences

| Defence | Stops | Does not stop |
|---|---|---|
| Pre-registering hypotheses | open-ended searching after seeing the data | data leakage |
| Counting every trial + deflated Sharpe | luck from picking the best | look-ahead (reading 4) |
| Features designed without look-ahead | leakage | selection luck |
| True out of sample (after cutoff, live) | both, if long enough | it takes time |

\`\`\`python
import numpy as np
rng = np.random.default_rng(0)
T, N = 5 * 252, 100
rets = rng.normal(0, 0.01, (N, T))                 # 100 strategies with NO edge
sharpe = rets.mean(1) / rets.std(1) * np.sqrt(252)
print("best in-sample Sharpe:", sharpe.max().round(2))
print("expected max ≈", round(2.51 / np.sqrt(5), 2))
oos = rng.normal(0, 0.01, T)                       # the "best" strategy keeps running
print("its out-of-sample Sharpe:", (oos.mean() / oos.std() * np.sqrt(252)).round(2))
\`\`\`

## Link to the VN30F project

Keep an **experiment log**: every change of parameter, horizon or feature is one trial. Report the Sharpe ratio together with the number of trials and the deflated Sharpe. Keep one period of data that you have **never looked at** until the very end, and use it **once**.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What is another name for data dredging?",
      choices: ["p-hacking", "cross-validation", "pre-registration", "Bonferroni correction"],
      answer: 0,
      explanationVi: "Data dredging = data snooping = p-hacking.",
      evidence: "Data dredging, also known as data snooping or p-hacking, is the misuse of data analysis",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Under the honest evaluation framework, at least one LLM-discovered strategy was certified.",
      answer: "not-given",
      explanationVi: "Đoạn trích không nói kết quả cuối cùng (abstract đầy đủ nói tất cả bị bác bỏ, nhưng phần đó không có trong bài đọc).",
      evidence: "We present a strategy-discovery system that makes both corrections structural rather than procedural.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Several techniques compensate for multiple inferences by requiring a ____ significance threshold for individual comparisons.",
      answer: "stricter",
      explanationVi: "Ngưỡng chặt hơn (như Bonferroni).",
      evidence: "for example, by requiring a stricter significance threshold for individual comparisons",
    },
    {
      id: "q4",
      type: "multiple-choice",
      prompt: "When are corrections such as the deflated Sharpe ratio usually applied?",
      choices: [
        "After a search ends, to the reported winner",
        "Before any strategy has been generated",
        "Only to strategies that lost money",
        "During live trading, once per day",
      ],
      answer: 0,
      explanationVi: "Thông thường áp dụng sau khi tìm kiếm kết thúc; paper hỏi điều gì xảy ra khi đưa vào trong vòng lặp.",
      evidence: "Corrections for backtest overfitting such as the deflated Sharpe ratio are applied after a search ends",
    },
    {
      id: "q5",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "family-wise error rate", definition: "the probability of at least one false positive in a set of tests" },
        { term: "deflated Sharpe ratio", definition: "a Sharpe ratio adjusted for the number of trials" },
        { term: "spurious correlation", definition: "a correlation that appears by chance, not by a real link" },
      ],
      explanationVi: "Ba khái niệm chống overfitting.",
      evidence: "The probability of false positives is measured through the family-wise error rate (FWER).",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "Which two pitfalls does the GT-Score address directly?",
      choices: [
        "Data snooping and unreliable inference under non-normal returns",
        "Slow computation and missing values in price data",
        "High trading costs and low market liquidity",
        "Look-ahead bias and survivorship bias in indices",
      ],
      answer: 0,
      explanationVi: "Data snooping khi tối ưu + suy luận không đáng tin khi lợi suất không chuẩn.",
      evidence: "specifically data snooping during optimization and the unreliability of statistical inference under non-normal return distributions",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The GT-Score paper reports large effect sizes for the differences between objective functions.",
      answer: "false",
      explanationVi: "'with small effect sizes' — khác biệt có ý nghĩa nhưng nhỏ.",
      evidence: "indicate statistically detectable differences between objective functions (p < 0.01 for comparisons with Sortino and Simple), with small effect sizes",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain why a backtest Sharpe ratio of 1.3 found after 100 trials may not be real, and what you should report.",
      answer:
        "When many strategies with no true edge are tried, the best one will show a high Sharpe ratio by luck alone, and with five years of data the expected best of 100 trials is already above 1. You should report the number of trials and a deflated Sharpe ratio, and confirm the result on untouched out-of-sample data.",
      explanationVi: "Đủ ý: chọn lọc may mắn + báo cáo số lần thử, deflated Sharpe, ngoài mẫu.",
      evidence: "When enough hypotheses are tested, it is virtually certain that some will be reported to be statistically significant (even though this is misleading)",
    },
  ],
  glossary: [
    {
      id: "multiple-testing",
      term: "multiple testing",
      pos: "noun",
      definitionEn: "Running many statistical tests on the same data.",
      meaningVi: "kiểm định bội",
      exampleSentence:
        "Multiple comparisons, multiplicity or multiple testing problem occurs when many statistical tests are performed on the same dataset.",
      kind: "technical",
    },
    {
      id: "false-positive",
      term: "false positive",
      pos: "noun",
      definitionEn: "Wrongly finding an effect that does not exist (Type I error).",
      meaningVi: "dương tính giả",
      exampleSentence:
        "Each test has its own chance of a Type I error (false positive), so the overall probability of making at least one false positive increases as the number of tests grows.",
      kind: "technical",
    },
    {
      id: "family-wise-error-rate",
      term: "family-wise error rate",
      pos: "noun",
      definitionEn: "The probability of at least one false positive across a set of tests.",
      meaningVi: "tỷ lệ sai số theo họ (FWER)",
      exampleSentence: "The probability of false positives is measured through the family-wise error rate (FWER).",
      kind: "technical",
    },
    {
      id: "data-dredging",
      term: "data dredging",
      pos: "noun",
      definitionEn: "Searching data for significant-looking patterns and reporting only those.",
      meaningVi: "đào bới dữ liệu (p-hacking)",
      exampleSentence:
        "Thus data dredging is also often a misused or misapplied form of data mining.",
      kind: "technical",
    },
    {
      id: "spurious-correlation",
      term: "spurious correlation",
      pos: "noun",
      definitionEn: "A correlation that arises by chance rather than a real relationship.",
      meaningVi: "tương quan giả",
      exampleSentence:
        "When enough hypotheses are tested, it is virtually certain that some will be reported to be statistically significant (even though this is misleading), since almost every data set with any degree of randomness is likely to contain (for example) some spurious correlations.",
      kind: "technical",
    },
    {
      id: "significance-level",
      term: "significance level",
      pos: "noun",
      definitionEn: "The accepted risk of wrongly rejecting the null hypothesis.",
      meaningVi: "mức ý nghĩa",
      exampleSentence:
        "When large numbers of tests are performed, some produce false results of this type; hence 5% of randomly chosen hypotheses might be (erroneously) reported to be statistically significant at the 5% significance level, 1% might be (erroneously) reported to be statistically significant at the 1% significance level, and so on, by chance alone.",
      kind: "technical",
    },
    {
      id: "deflate",
      term: "deflates",
      pos: "verb",
      definitionEn: "Reduces a reported performance figure to allow for search or luck.",
      meaningVi: "chiết giảm (hiệu suất)",
      exampleSentence:
        "Corrections for backtest overfitting such as the deflated Sharpe ratio are applied after a search ends: the searcher maximises raw performance and a separate procedure deflates the reported winner.",
      kind: "technical",
    },
    {
      id: "trial-count",
      term: "trial count",
      pos: "noun",
      definitionEn: "The number of strategy variants evaluated during a search.",
      meaningVi: "số lần thử",
      exampleSentence:
        "Second, the system records every strategy evaluation its search performs and deflates all reported performance by that trial count, tracing how the best in-sample Sharpe ratio climbs with each trial while the deflation threshold, driven by the agent's own search, climbs faster.",
      kind: "technical",
    },
    {
      id: "guardrail",
      term: "guardrail",
      pos: "noun",
      definitionEn: "A built-in rule that prevents a known mistake.",
      meaningVi: "rào chắn an toàn",
      exampleSentence:
        "First, the agent can only act through registry-validated tools whose feature space excludes look-ahead by construction; we show that this guardrail is not redundant with statistical correction: a deliberately leaky oracle posting a Sharpe ratio of 35 survives Deflated Sharpe and probability-of-backtest-overfitting testing completely.",
      kind: "academic",
    },
    {
      id: "effect-size",
      term: "effect size",
      pos: "noun",
      definitionEn: "How large a difference is, separate from whether it is significant.",
      meaningVi: "độ lớn hiệu ứng",
      exampleSentence:
        "Paired statistical tests on Monte Carlo out-of-sample returns indicate statistically detectable differences between objective functions (p < 0.01 for comparisons with Sortino and Simple), with small effect sizes.",
      kind: "academic",
    },
  ],
};
