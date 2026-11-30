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

export const lesson56: Lesson = {
  id: "backtesting-costs",
  number: 56,
  moduleId: "m10",
  title: { en: "Backtesting: methodology and transaction costs", vi: "Backtest: phương pháp và chi phí giao dịch" },
  readingSkill: "Câu bị động",
  objectivesVi: [
    "Mô tả một backtest đúng phương pháp: dữ liệu point-in-time, walk-forward, chi phí, kích thước mẫu.",
    "Tính tác động của chi phí và trượt giá lên lợi nhuận ròng của chiến lược VN30F.",
    "Nhận diện survivorship bias và look-ahead bias, ước lượng mức thổi phồng lợi nhuận.",
    "Đọc câu bị động trong phần phương pháp: is used to, can be backtested, are excluded, should be interpreted.",
  ],
  prerequisites: ["cross-validation", "market-microstructure", "alpha-research-factors"],
  readingSkillDetail: {
    explanationVi: `Phần **Methods** của paper dùng nhiều câu bị động vì trọng tâm là **việc được làm**, không phải ai làm. Cần nhận ra **ai/cái gì** là chủ thể thật.

| Dạng bị động | Ví dụ trong bài | Chủ thể ẩn |
|---|---|---|
| **is used to + V** | Algorithmic trading is often used to reduce slippage | người giao dịch |
| **can be + V3** | algorithms can be backtested on past data | nhà nghiên cứu |
| **are excluded from** | companies that no longer exist are excluded from analyses | người phân tích dữ liệu |
| **should be interpreted with** | the result should be interpreted with careful sample-size accounting | người đọc |
| **is backed by** | Every code is backed by a verbatim quote | tác giả |

Mẹo: đề hay đổi bị động thành chủ động và **đổi chủ thể** — ví dụ "The software reduces slippage completely" so với "slippage … is impossible to eliminate". Hãy so cả động từ lẫn mức độ.`,
    examples: [
      "Algorithmic trading is often used to reduce slippage, and algorithms can be backtested on past data to see the effects of slippage, but it is impossible to eliminate.",
      "Survivorship bias may lead to overly optimistic beliefs because multiple failures are overlooked, such as when companies that no longer exist are excluded from analyses of financial performance.",
      "The evidence supports a narrow statistical-finance conclusion: simple daily equity features contain detectable same-day directional information, but the result should be interpreted with careful sample-size accounting and limited economic claims.",
      "Every code is backed by a verbatim quote that a script checks against the paper's text, and a second, blind coder recoded a random 20%.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what is backtesting?",
      choices: [
        "Testing a predictive model on historical data",
        "Testing a model only on tomorrow's live prices",
        "Testing whether a broker's software is secure",
        "Testing how fast an exchange can match orders",
      ],
      answer: 0,
      explanationVi: "Backtest = kiểm tra mô hình trên dữ liệu quá khứ.",
      evidence: "Backtesting is a term used in modeling to refer to testing a predictive model on historical data.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: slippage can be completely eliminated with good algorithms.",
      answer: "false",
      explanationVi: "Có thể giảm nhưng không thể loại bỏ.",
      evidence: "but it is impossible to eliminate",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Backtesting",
      level: "B2",
      source: wiki("Backtesting", "Backtesting", 1361592196),
      text: `Backtesting is a term used in modeling to refer to testing a predictive model on historical data. Backtesting is a type of retrodiction, and a special type of cross-validation applied to previous time period(s). In quantitative finance, backtesting is an important step before deploying algorithmic strategies in live markets.`,
      guided: [
        {
          id: "g1",
          type: "cloze",
          prompt: "Backtesting is a special type of cross-____ applied to previous time periods.",
          answer: "validation",
          explanationVi: "Một dạng kiểm định chéo cho chuỗi thời gian (bài 13–14).",
          evidence: "Backtesting is a type of retrodiction, and a special type of cross-validation applied to previous time period(s).",
        },
      ],
    },
    {
      id: "r2",
      title: "Transaction cost",
      level: "B2",
      source: wiki("Transaction cost", "Transaction_cost", 1387404334, "; trích câu đầu và câu cuối"),
      text: `In economics, a transaction cost is a cost incurred when making an economic trade when participating in a market.

Alongside production costs, transaction costs are one of the most significant factors in business operation and management.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "Transaction costs are incurred when making a trade in a market.",
          answer: "true",
          explanationVi: "Đúng định nghĩa.",
          evidence: "In economics, a transaction cost is a cost incurred when making an economic trade when participating in a market.",
        },
      ],
    },
    {
      id: "r3",
      title: "Slippage (finance)",
      level: "B2",
      source: wiki("Slippage (finance)", "Slippage_(finance)", 1378847473),
      text: `In finance and the stock market, slippage is the difference between the execution price expected by the trader (usually the one indicated by the trading software) and the one at which the transaction actually happens. Market impact, liquidity, and frictional costs may contribute to slippage.

Algorithmic trading is often used to reduce slippage, and algorithms can be backtested on past data to see the effects of slippage, but it is impossible to eliminate.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "Which factor is NOT listed as contributing to slippage?",
          choices: ["Company dividend policy", "Market impact", "Liquidity", "Frictional costs"],
          answer: 0,
          explanationVi: "Ba nguyên nhân: tác động thị trường, thanh khoản, chi phí ma sát.",
          evidence: "Market impact, liquidity, and frictional costs may contribute to slippage.",
        },
      ],
    },
    {
      id: "r4",
      title: "Survivorship bias",
      level: "B2",
      source: wiki("Survivorship bias", "Survivorship_bias", 1382852169),
      text: `Survivorship bias or survivor bias is a statistical error which results from concentrating on entities that passed a selection process over those that did not. This can lead to incorrect conclusions because of incomplete data.

Survivorship bias may lead to overly optimistic beliefs because multiple failures are overlooked, such as when companies that no longer exist are excluded from analyses of financial performance. It can also lead to the false belief that the successes in a group have some special property, rather than just a coincidence, as in correlation "proves" causality.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "Why does survivorship bias make results look too optimistic?",
          choices: [
            "Failed companies are left out of the analysis",
            "Successful companies are counted twice",
            "Trading costs are added to every trade",
            "Recent data are given too little weight",
          ],
          answer: 0,
          explanationVi: "Bỏ sót các công ty đã biến mất (thường là thất bại).",
          evidence: "because multiple failures are overlooked, such as when companies that no longer exist are excluded from analyses of financial performance",
        },
      ],
    },
    {
      id: "r5",
      title: "Same-day direction prediction on SPY (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2608.26106",
        title: "A Statistical-Finance Benchmark for Same-Day Directional Stock Prediction: Walk-Forward Evidence from SPY — arXiv:2608.26106",
        author: "Alex Chen",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn văn abstract.",
      },
      text: `We study statistical predictability in daily U.S. equity prices using only information available at the market open. Using SPY from February 1, 1993 through March 15, 2024, we benchmark XGBoost against Random Forest, LightGBM, Logistic Regression, and naive baselines under expanding-window walk-forward validation. After observing the current day's opening price and two lagged target-specific prices, the task is to predict whether the same day's close will be above or below the previous day's close. On the last 800 trading days, Logistic Regression attains the highest close-direction accuracy (71.09%), Random Forest reaches 61.20%, and XGBoost reaches 58.45% with a 95% bootstrap confidence interval of [54.94%, 62.08]. For XGBoost, close-direction accuracy rises to 72.7% when the predicted move exceeds 1%, but the usable sample falls to 154 observations. We also report Diebold-Mariano and McNemar tests, regime-specific results, SHAP feature importance, and an auxiliary 541-equity screen. The evidence supports a narrow statistical-finance conclusion: simple daily equity features contain detectable same-day directional information, but the result should be interpreted with careful sample-size accounting and limited economic claims.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "Which model attains the highest close-direction accuracy on the last 800 trading days?",
          choices: ["Logistic Regression", "XGBoost", "Random Forest", "LightGBM"],
          answer: 0,
          explanationVi: "Hồi quy logistic 71.09% — mô hình đơn giản nhất thắng.",
          evidence: "On the last 800 trading days, Logistic Regression attains the highest close-direction accuracy (71.09%)",
        },
        {
          id: "g6",
          type: "true-false-not-given",
          prompt: "XGBoost's 72.7% accuracy on large predicted moves is based on the full test sample.",
          answer: "false",
          explanationVi: "Chỉ còn 154 quan sát — mẫu nhỏ.",
          evidence: "For XGBoost, close-direction accuracy rises to 72.7% when the predicted move exceeds 1%, but the usable sample falls to 154 observations.",
        },
      ],
    },
    {
      id: "r6",
      title: "An evidence audit of 91 LLM trading papers (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2611.18934",
        title: "Short Windows, Unmodelled Costs, Unknown Cutoffs: A Pre-Registered Evidence Audit of 91 LLM Trading Papers — arXiv:2611.18934",
        author: "Henry Zhang",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 1–7 của abstract.",
      },
      text: `Papers on large-language-model (LLM) trading agents and alpha mining report Sharpe ratios that would be remarkable in any other part of empirical finance. We audit the evidence behind those numbers. Before coding a single paper we pre-registered a population of 91 papers from a curated corpus of LLM trading research, a ten-field coding rubric, an analysis script and five directional hypotheses, and committed all of them to version control. Every code is backed by a verbatim quote that a script checks against the paper's text, and a second, blind coder recoded a random 20%. Of the 75 papers with a trading test, 51% deduct no trading costs and only 9% model costs from data; the median test window is 12 months, and a quarter of windows are six months or shorter. Among the 51 papers whose test window is not known to lie after the model's training cutoff, 98% neither test after the cutoff, nor evaluate live, nor use a chronologically consistent model. Only 9% report a multiplicity-adjusted result, and just five papers combine deducted costs, a leakage control and a reported trial count.`,
      guided: [
        {
          id: "g7",
          type: "multiple-choice",
          prompt: "Of the 75 papers with a trading test, what share deduct no trading costs?",
          choices: ["51%", "9%", "20%", "98%"],
          answer: 0,
          explanationVi: "51% không trừ chi phí; 9% mô hình hoá chi phí từ dữ liệu — bẫy số liệu.",
          evidence: "Of the 75 papers with a trading test, 51% deduct no trading costs and only 9% model costs from data",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Danh sách kiểm tra một backtest

| Hạng mục | Câu hỏi | Lỗi thường gặp |
|---|---|---|
| Dữ liệu | point-in-time? có mã đã huỷ niêm yết? | survivorship bias |
| Thời điểm | tín hiệu chỉ dùng dữ liệu có **trước** lúc ra lệnh? | look-ahead bias (bài 12) |
| Đánh giá | walk-forward, ngoài mẫu đủ dài? | cửa sổ test 6–12 tháng |
| Chi phí | phí, thuế, spread, trượt giá, tác động giá? | 51% paper LLM không trừ chi phí |
| Số lần thử | đã thử bao nhiêu biến thể? | không điều chỉnh bội (bài 57) |
| Mẫu | bao nhiêu giao dịch? khoảng tin cậy? | kết luận từ 154 quan sát |

## Chi phí ăn lợi nhuận

**Ví dụ có lời giải 1 (VN30F trong ngày).** Giả sử: lãi gộp trung bình 0.5 điểm/giao dịch, 500 giao dịch/năm; chi phí mỗi vòng (vào + ra) = spread 0.2 điểm + phí ≈ 0.1 điểm (giả định) = 0.3 điểm.
- Lãi gộp $= 0.5 \\times 500 = 250$ điểm; chi phí $= 0.3 \\times 500 = 150$ điểm; **lãi ròng 100 điểm** (×100 000 đ = 10 triệu/hợp đồng/năm).
- Nếu trượt giá thực tế thêm 0.2 điểm/vòng → chi phí 250 điểm → **lãi ròng = 0**.
Quy tắc: lãi gộp mỗi giao dịch phải **gấp nhiều lần** chi phí mỗi vòng.

## Survivorship bias

**Ví dụ có lời giải 2.** Năm 2015 có 100 mã; 20 mã bị huỷ niêm yết với lợi suất trung bình −60%; 80 mã còn lại trung bình +50%. Chỉ dùng mã "còn sống": +50%. Thực tế: $0.8 \\times 50\\% + 0.2 \\times (-60\\%) = 28\\%$ → thổi phồng **22 điểm %**.

\`\`\`python
import numpy as np
rng = np.random.default_rng(2)
n = 500
gross = rng.normal(0.5, 3.0, n)                   # điểm/giao dịch
for cost in (0.0, 0.3, 0.5):
    net = gross - cost
    sharpe = net.mean() / net.std() * np.sqrt(n)  # Sharpe năm với n giao dịch/năm
    print(f"cost {cost}: net {net.sum():7.1f} pts, Sharpe {sharpe:4.2f}")
\`\`\`

## Liên hệ dự án VN30F

Mô phỏng khớp lệnh ở **giá tiếp theo** chứ không phải giá tạo tín hiệu; trừ nửa spread mỗi chiều; thử chi phí gấp đôi (paper deep hedging bài 50 làm đúng như vậy). Ghi lại **mọi** biến thể đã thử để bài 57 điều chỉnh.`,
    en: `## A backtest checklist

| Item | Question | Common mistake |
|---|---|---|
| Data | point-in-time? includes delisted tickers? | survivorship bias |
| Timing | does the signal use only data available **before** the order? | look-ahead bias (lesson 12) |
| Evaluation | walk-forward, long enough out of sample? | 6–12 month test windows |
| Costs | fees, taxes, spread, slippage, market impact? | 51% of LLM papers deduct no costs |
| Trials | how many variants were tried? | no multiplicity adjustment (lesson 57) |
| Sample | how many trades? confidence intervals? | conclusions from 154 observations |

## Costs eat profits

**Worked example 1 (intraday VN30F).** Assume: average gross profit 0.5 points per trade, 500 trades per year; cost per round trip (entry + exit) = spread 0.2 points + fees ≈ 0.1 points (assumed) = 0.3 points.
- Gross $= 0.5 \\times 500 = 250$ points; costs $= 0.3 \\times 500 = 150$ points; **net 100 points** (×100,000 VND = 10 million per contract per year).
- If real slippage adds 0.2 points per round trip → costs of 250 points → **net = 0**.
Rule: gross profit per trade must be **several times** the cost per round trip.

## Survivorship bias

**Worked example 2.** In 2015 there were 100 tickers; 20 were delisted with an average return of −60%; the remaining 80 averaged +50%. Using only "survivors": +50%. In reality: $0.8 \\times 50\\% + 0.2 \\times (-60\\%) = 28\\%$ → overstated by **22 percentage points**.

\`\`\`python
import numpy as np
rng = np.random.default_rng(2)
n = 500
gross = rng.normal(0.5, 3.0, n)                   # points per trade
for cost in (0.0, 0.3, 0.5):
    net = gross - cost
    sharpe = net.mean() / net.std() * np.sqrt(n)  # annual Sharpe with n trades per year
    print(f"cost {cost}: net {net.sum():7.1f} pts, Sharpe {sharpe:4.2f}")
\`\`\`

## Link to the VN30F project

Simulate fills at the **next** price, not the price that generated the signal; subtract half the spread on each side; test with doubled costs (the deep-hedging paper in lesson 50 does exactly this). Record **every** variant you try so that lesson 57 can adjust for it.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "In quantitative finance, when is backtesting described as an important step?",
      choices: [
        "Before deploying algorithmic strategies in live markets",
        "After a strategy has been closed down for good",
        "Only when a strategy has already lost money",
        "Instead of running any out-of-sample tests",
      ],
      answer: 0,
      explanationVi: "Bước quan trọng TRƯỚC khi chạy thật.",
      evidence: "In quantitative finance, backtesting is an important step before deploying algorithmic strategies in live markets.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Survivorship bias can make coincidental successes look like they share a special property.",
      answer: "true",
      explanationVi: "Đúng — nhầm trùng hợp thành nhân quả.",
      evidence: "It can also lead to the false belief that the successes in a group have some special property, rather than just a coincidence",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "The SPY study uses expanding-window ____ validation.",
      answer: "walk-forward",
      accept: ["walk forward"],
      explanationVi: "Walk-forward với cửa sổ mở rộng (bài 14).",
      evidence: "under expanding-window walk-forward validation",
    },
    {
      id: "q4",
      type: "multiple-choice",
      prompt: "What is the median test window in the audited LLM trading papers?",
      choices: ["12 months", "6 months", "20 months", "75 months"],
      answer: 0,
      explanationVi: "Trung vị 12 tháng; một phần tư ≤ 6 tháng.",
      evidence: "the median test window is 12 months, and a quarter of windows are six months or shorter",
    },
    {
      id: "q5",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "slippage", definition: "the gap between the expected and the actual execution price" },
        { term: "survivorship bias", definition: "ignoring entities that dropped out of the sample" },
        { term: "pre-registered", definition: "planned and recorded before looking at the results" },
      ],
      explanationVi: "Ba khái niệm phương pháp luận.",
      evidence: "Before coding a single paper we pre-registered a population of 91 papers from a curated corpus of LLM trading research",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "How was the reliability of the paper audit checked?",
      choices: [
        "A second, blind coder recoded a random 20%",
        "The original authors approved every code",
        "Each paper was coded by a language model",
        "Only papers with live trading were coded",
      ],
      answer: 0,
      explanationVi: "Người mã hoá thứ hai, không biết kết quả trước, mã hoá lại 20% ngẫu nhiên.",
      evidence: "and a second, blind coder recoded a random 20%",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The SPY study claims its results prove a large economic profit.",
      answer: "false",
      explanationVi: "Kết luận hẹp, 'limited economic claims'.",
      evidence: "but the result should be interpreted with careful sample-size accounting and limited economic claims",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, list the most important checks before trusting a VN30F backtest.",
      answer:
        "The data must be point-in-time and free of look-ahead and survivorship bias, and the strategy must be evaluated walk-forward over a long enough out-of-sample period. All costs, including fees, the spread and slippage, should be deducted, and the number of variants tried should be recorded so that the result can be adjusted for multiple testing.",
      explanationVi: "Đủ ý: dữ liệu sạch, walk-forward, chi phí, số lần thử.",
      evidence: "Only 9% report a multiplicity-adjusted result, and just five papers combine deducted costs, a leakage control and a reported trial count.",
    },
  ],
  glossary: [
    {
      id: "backtesting",
      term: "backtesting",
      pos: "noun",
      definitionEn: "Testing a model or strategy on historical data.",
      meaningVi: "kiểm định lịch sử (backtest)",
      exampleSentence: "Backtesting is a term used in modeling to refer to testing a predictive model on historical data.",
      kind: "technical",
    },
    {
      id: "retrodiction",
      term: "retrodiction",
      pos: "noun",
      definitionEn: "Using a model to 'predict' the past.",
      meaningVi: "hậu dự đoán",
      exampleSentence: "Backtesting is a type of retrodiction, and a special type of cross-validation applied to previous time period(s).",
      kind: "academic",
    },
    {
      id: "transaction-cost",
      term: "transaction cost",
      pos: "noun",
      definitionEn: "A cost incurred when making a trade.",
      meaningVi: "chi phí giao dịch",
      exampleSentence: "In economics, a transaction cost is a cost incurred when making an economic trade when participating in a market.",
      kind: "technical",
    },
    {
      id: "slippage",
      term: "slippage",
      pos: "noun",
      definitionEn: "The difference between the expected and the actual execution price.",
      meaningVi: "trượt giá",
      exampleSentence: "Market impact, liquidity, and frictional costs may contribute to slippage.",
      kind: "technical",
    },
    {
      id: "market-impact",
      term: "market impact",
      pos: "noun",
      definitionEn: "The price move caused by one's own trading.",
      meaningVi: "tác động giá",
      exampleSentence: "Market impact, liquidity, and frictional costs may contribute to slippage.",
      kind: "technical",
    },
    {
      id: "survivorship-bias",
      term: "survivorship bias",
      pos: "noun",
      definitionEn: "Error from studying only those who passed a selection process.",
      meaningVi: "thiên lệch kẻ sống sót",
      exampleSentence:
        "Survivorship bias or survivor bias is a statistical error which results from concentrating on entities that passed a selection process over those that did not.",
      kind: "technical",
    },
    {
      id: "baseline",
      term: "baseline",
      pos: "noun",
      definitionEn: "A simple reference model that a new method must beat.",
      meaningVi: "mô hình cơ sở",
      exampleSentence:
        "Using SPY from February 1, 1993 through March 15, 2024, we benchmark XGBoost against Random Forest, LightGBM, Logistic Regression, and naive baselines under expanding-window walk-forward validation.",
      kind: "academic",
    },
    {
      id: "benchmark",
      term: "benchmark",
      pos: "verb",
      definitionEn: "To compare performance against a standard.",
      meaningVi: "so sánh chuẩn",
      exampleSentence:
        "Using SPY from February 1, 1993 through March 15, 2024, we benchmark XGBoost against Random Forest, LightGBM, Logistic Regression, and naive baselines under expanding-window walk-forward validation.",
      kind: "academic",
    },
    {
      id: "pre-register",
      term: "pre-registered",
      pos: "verb",
      definitionEn: "Recorded the study plan before seeing the data or results.",
      meaningVi: "đăng ký trước",
      exampleSentence:
        "Before coding a single paper we pre-registered a population of 91 papers from a curated corpus of LLM trading research, a ten-field coding rubric, an analysis script and five directional hypotheses, and committed all of them to version control.",
      kind: "academic",
    },
    {
      id: "training-cutoff",
      term: "training cutoff",
      pos: "noun",
      definitionEn: "The date after which a model has seen no training data.",
      meaningVi: "mốc cắt dữ liệu huấn luyện",
      exampleSentence:
        "Among the 51 papers whose test window is not known to lie after the model's training cutoff, 98% neither test after the cutoff, nor evaluate live, nor use a chronologically consistent model.",
      kind: "technical",
    },
  ],
};
