import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";

export const lesson39: Lesson = {
  id: "risk-adjusted-performance",
  number: 39,
  moduleId: "m7",
  title: { en: "Risk-adjusted performance: Sharpe, Sortino and drawdown", vi: "Hiệu quả điều chỉnh rủi ro: Sharpe, Sortino, drawdown" },
  readingSkill: "So sánh – đối lập",
  objectivesVi: [
    "Tính tỉ số Sharpe, Sortino và quy đổi về năm; giải thích vì sao Sortino chỉ phạt biến động phía giảm.",
    "Tính drawdown và maximum drawdown từ đường vốn; tính tỉ số Calmar.",
    "Phân biệt chỉ số theo kỳ (win rate theo ngày) với chỉ số theo giao dịch.",
    "So sánh hai chỉ số bằng các cấu trúc while, though both … they do so differently, as opposed to.",
  ],
  prerequisites: ["returns-compounding", "risk-volatility"],
  readingSkillDetail: {
    explanationVi: `Bài 3, 15, 22, 27 đã luyện so sánh – đối lập. Bài này luyện kiểu **so sánh hai thước đo gần giống nhau** — chỉ khác một điểm.

| Cấu trúc | Ví dụ rút gọn | Ý |
|---|---|---|
| **X is a modification of Y but …, while Y …** | Sortino is a modification of Sharpe but penalizes only … while Sharpe penalizes both … | điểm khác duy nhất |
| **Though both …, they do so in significantly different ways** | Though both ratios measure risk-adjusted return, they do so in different ways | giống mục tiêu, khác cách làm |
| **… may differ from …** | period-based metrics may differ from trade-level statistics | cảnh báo khi so sánh |
| **This is consistent with …** | consistent with how all return-based analytics work | tương đồng |

Mẹo: với hai khái niệm "gần giống nhau", câu hỏi IELTS thường hỏi **điểm khác**. Gạch chân từ đứng sau *only*, *both*, *while*.`,
    examples: [
      "It is a modification of the Sharpe ratio but penalizes only those returns falling below a user-specified target or required rate of return, while the Sharpe ratio penalizes both upside and downside variance equally.",
      "Though both ratios measure an investment's risk-adjusted return, they do so in significantly different ways that will frequently lead to differing conclusions as to the true nature of the investment's return-generating efficiency.",
      "For discretionary traders with multi-day trades, these period-based metrics may differ from trade-level statistics.",
      "This is consistent with how all return-based analytics work (Sharpe ratio, Sortino ratio, drawdown analysis, etc.) - they operate on return periods, not discrete trade entries/exits.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does the Sharpe ratio measure?",
      choices: [
        "Extra return per unit of risk taken",
        "Total profit over the whole year",
        "The largest single daily loss",
        "The number of profitable trades",
      ],
      answer: 0,
      explanationVi: "Lợi suất vượt lãi suất phi rủi ro trên mỗi đơn vị rủi ro.",
      evidence: "It represents the additional amount of return that an investor receives per unit of increase in risk.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: maximum drawdown measures the largest fall from a previous peak.",
      answer: "true",
      explanationVi: "Drawdown đo mức sụt từ đỉnh trước đó; MDD là mức sụt lớn nhất.",
      evidence: "The drawdown is the measure of the decline from a historical peak in some variable (typically the cumulative profit or total open equity of a financial trading strategy).",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Sharpe ratio",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Sharpe_ratio",
        title: "Sharpe ratio — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1368876746.",
      },
      text: `In finance, the Sharpe ratio (also known as the Sharpe index, the Sharpe measure, and the reward-to-variability ratio) measures the performance of an investment such as a security or portfolio compared to a risk-free asset, after adjusting for its risk. It is defined as the difference between the returns of the investment and the risk-free return, divided by the standard deviation of the investment returns. It represents the additional amount of return that an investor receives per unit of increase in risk.

It was named after William F. Sharpe, who developed it in 1966.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "What is the denominator of the Sharpe ratio?",
          choices: [
            "The standard deviation of the investment returns",
            "The risk-free return over the same period",
            "The largest drawdown of the investment",
            "The average return of the whole market",
          ],
          answer: 0,
          explanationVi: "Tử số: lợi suất vượt phi rủi ro; mẫu số: độ lệch chuẩn của lợi suất.",
          evidence: "It is defined as the difference between the returns of the investment and the risk-free return, divided by the standard deviation of the investment returns.",
        },
      ],
    },
    {
      id: "r2",
      title: "Sortino ratio",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Sortino_ratio",
        title: "Sortino ratio — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1379525438.",
      },
      text: `The Sortino ratio measures the risk-adjusted return of an investment asset, portfolio, or strategy. It is a modification of the Sharpe ratio but penalizes only those returns falling below a user-specified target or required rate of return, while the Sharpe ratio penalizes both upside and downside variance equally. Though both ratios measure an investment's risk-adjusted return, they do so in significantly different ways that will frequently lead to differing conclusions as to the true nature of the investment's return-generating efficiency.

The Sortino ratio is used as a way to compare the risk-adjusted performance of programs with differing risk and return profiles. As such, risk-adjusted returns normalize risks across programs.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "The Sortino ratio penalizes large positive returns in the same way as large negative returns.",
          answer: "false",
          explanationVi: "Sortino chỉ phạt lợi suất dưới mục tiêu; Sharpe mới phạt cả hai phía.",
          evidence: "It is a modification of the Sharpe ratio but penalizes only those returns falling below a user-specified target or required rate of return",
        },
      ],
    },
    {
      id: "r3",
      title: "Drawdown",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Drawdown_(economics)",
        title: "Drawdown (economics) — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1348770956; công thức D(T) viết lại bằng ký tự thường, lược hai công thức AvDD và MDD.",
      },
      text: `The drawdown is the measure of the decline from a historical peak in some variable (typically the cumulative profit or total open equity of a financial trading strategy).

Somewhat more formally, if X(t), t ≥ 0 is a stochastic process with X(0) = 0, the drawdown at time T, denoted D(T), is defined as: D(T) = max over t in (0, T) of X(t), minus X(T).

The average drawdown (AvDD) up to time T is the time average of drawdowns that have occurred up to time T. The maximum drawdown (MDD) up to time T is the maximum of the drawdown over the history of the variable.`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "The maximum drawdown up to time T is the maximum of the drawdown over the ____ of the variable.",
          answer: "history",
          explanationVi: "MDD = mức sụt lớn nhất trong toàn bộ lịch sử tính đến T.",
          evidence: "The maximum drawdown (MDD) up to time T is the maximum of the drawdown over the history of the variable.",
        },
      ],
    },
    {
      id: "r4",
      title: "Period-based versus trade-based metrics",
      level: "B2",
      source: {
        url: "https://github.com/ranaroussi/quantstats",
        title: "QuantStats README — Important: Period-Based vs Trade-Based Metrics",
        author: "QuantStats contributors (repository ranaroussi/quantstats)",
        license: "Apache-2.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích mục \"Important: Period-Based vs Trade-Based Metrics\" trong README.md (Apache-2.0); bỏ chữ đậm.",
      },
      text: `QuantStats analyzes return series (daily, weekly, monthly returns), not discrete trade data. This means:
Win Rate = percentage of periods with positive returns
Consecutive Wins/Losses = consecutive positive/negative return periods
Payoff Ratio = average winning period return / average losing period return
Profit Factor = sum of positive returns / sum of negative returns

For discretionary traders with multi-day trades, these period-based metrics may differ from trade-level statistics. A single 5-day trade might span 3 positive days and 2 negative days - QuantStats would count these as 3 "wins" and 2 "losses" at the daily level.

This is consistent with how all return-based analytics work (Sharpe ratio, Sortino ratio, drawdown analysis, etc.) - they operate on return periods, not discrete trade entries/exits.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "How would QuantStats count a 5-day trade with 3 positive days and 2 negative days?",
          choices: [
            "As 3 wins and 2 losses at the daily level",
            "As one winning trade, because the total is positive",
            "As one losing trade, because two days were negative",
            "As 5 wins, because the whole trade is profitable",
          ],
          answer: 0,
          explanationVi: "Chỉ số tính theo kỳ (ngày), không theo giao dịch.",
          evidence: "QuantStats would count these as 3 \"wins\" and 2 \"losses\" at the daily level",
        },
      ],
    },
    {
      id: "r5",
      title: "Modelling maximum drawdown records (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2503.23221",
        title: "Modeling Maximum drawdown Records with Piecewise Deterministic Markov Processe in Capital Markets — arXiv:2503.23221",
        author: "Rolando Rubilar-Torrealba, Lisandro Fermin, Soledad Torres",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn bộ abstract (giữ nguyên chính tả của nguồn).",
      },
      text: `We propose to model the records of the maximum Drawdown in capital markets by means a Piecewise Deterministic Markov Process (PDMP). We derive statistical results such as the mean and variance that describes the sequence of maximum Drawdown records. In addition, we developed a simulation study and techniques for estimating the parameters governing the stochastic process, using a practical example in the capital market to illustrate the procedure.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "What kind of process do the authors use to model maximum drawdown records?",
          choices: [
            "A Piecewise Deterministic Markov Process",
            "A simple random walk with constant drift",
            "A GARCH model of daily volatility",
            "A Brownian motion with no jumps",
          ],
          answer: 0,
          explanationVi: "PDMP — quá trình Markov tất định từng đoạn.",
          evidence: "We propose to model the records of the maximum Drawdown in capital markets by means a Piecewise Deterministic Markov Process (PDMP).",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Ba thước đo

$$\\text{Sharpe} = \\frac{\\bar R - R_f}{\\sigma}, \\qquad \\text{Sortino} = \\frac{\\bar R - T}{\\sigma_{\\text{down}}}, \\qquad \\sigma_{\\text{down}} = \\sqrt{\\tfrac1n \\sum \\min(R_t - T, 0)^2}$$

Quy năm từ dữ liệu ngày: nhân $\\sqrt{250}$ (tử số nhân 250, mẫu số nhân $\\sqrt{250}$).

**Ví dụ có lời giải 1: Sharpe quy năm.** Lợi suất vượt trung bình ngày $0.05\\%$, độ lệch chuẩn ngày $1\\%$ → Sharpe ngày $0.05$ → năm $0.05 \\times \\sqrt{250} \\approx 0.79$.

**Ví dụ có lời giải 2: Sharpe so với Sortino.** Lợi suất 5 kỳ (%): $2,\\ -1,\\ 3,\\ -2,\\ 1$; $R_f = T = 0$.

- Trung bình $= 0.6\\%$. Độ lệch chuẩn mẫu: $\\sqrt{(1.96 + 2.56 + 5.76 + 6.76 + 0.16)/4} = \\sqrt{4.3} \\approx 2.07\\%$ → Sharpe $\\approx 0.29$.
- Độ lệch phía giảm: chỉ $-1$ và $-2$: $\\sqrt{(1 + 4)/5} = 1\\%$ → Sortino $= 0.6$.

Sortino cao hơn gấp đôi vì các kỳ tăng mạnh (+2%, +3%) không bị tính là "rủi ro".

## Drawdown

Đường vốn: $100,\\ 120,\\ 90,\\ 110,\\ 80,\\ 130$.

| Kỳ | Vốn | Đỉnh trước đó | Drawdown |
|---|---|---|---|
| 1 | 100 | 100 | 0% |
| 2 | 120 | 120 | 0% |
| 3 | 90 | 120 | 25.0% |
| 4 | 110 | 120 | 8.3% |
| 5 | 80 | 120 | **33.3%** |
| 6 | 130 | 130 | 0% |

**MDD $= 33.3\\%$** (từ 120 xuống 80). Từ 80 phải tăng $50\\%$ mới về lại 120 — drawdown lớn rất khó gỡ. **Calmar** = lợi suất năm / MDD.

\`\`\`python
import numpy as np, pandas as pd
equity = pd.Series([100, 120, 90, 110, 80, 130.0])
dd = equity / equity.cummax() - 1
print(dd.min())                                   # -0.3333 = maximum drawdown
r = pd.Series([0.02, -0.01, 0.03, -0.02, 0.01])
sharpe = r.mean() / r.std()
sortino = r.mean() / np.sqrt((np.minimum(r, 0) ** 2).mean())
\`\`\`

## Cạm bẫy

- Sharpe giả định rủi ro = độ lệch chuẩn; với đuôi dày (bài 2, Smerlak) Sharpe có thể đánh giá sai chiến lược.
- Sharpe ước lượng từ ít dữ liệu rất nhiễu: 1 năm dữ liệu, sai số chuẩn của Sharpe năm ≈ 1 — một Sharpe 1.5 trong 1 năm chưa nói lên nhiều (bài 57).
- Win rate theo ngày khác win rate theo giao dịch (QuantStats).

## Liên hệ dự án VN30F

Báo cáo chiến lược VN30F tối thiểu gồm: lợi suất năm, biến động năm, Sharpe, Sortino, MDD, thời gian hồi phục từ MDD, tất cả **sau phí** và trên dữ liệu **ngoài mẫu**.`,
    en: `## Three measures

$$\\text{Sharpe} = \\frac{\\bar R - R_f}{\\sigma}, \\qquad \\text{Sortino} = \\frac{\\bar R - T}{\\sigma_{\\text{down}}}, \\qquad \\sigma_{\\text{down}} = \\sqrt{\\tfrac1n \\sum \\min(R_t - T, 0)^2}$$

Annualising from daily data: multiply by $\\sqrt{250}$ (the numerator by 250, the denominator by $\\sqrt{250}$).

**Worked example 1: annual Sharpe.** Mean daily excess return $0.05\\%$, daily standard deviation $1\\%$ → daily Sharpe $0.05$ → annual $0.05 \\times \\sqrt{250} \\approx 0.79$.

**Worked example 2: Sharpe versus Sortino.** Five period returns (%): $2,\\ -1,\\ 3,\\ -2,\\ 1$; $R_f = T = 0$.

- Mean $= 0.6\\%$. Sample standard deviation: $\\sqrt{(1.96 + 2.56 + 5.76 + 6.76 + 0.16)/4} = \\sqrt{4.3} \\approx 2.07\\%$ → Sharpe $\\approx 0.29$.
- Downside deviation: only $-1$ and $-2$: $\\sqrt{(1 + 4)/5} = 1\\%$ → Sortino $= 0.6$.

Sortino is twice as high because the strong up periods (+2%, +3%) are not counted as "risk".

## Drawdown

Equity curve: $100,\\ 120,\\ 90,\\ 110,\\ 80,\\ 130$.

| Period | Equity | Previous peak | Drawdown |
|---|---|---|---|
| 1 | 100 | 100 | 0% |
| 2 | 120 | 120 | 0% |
| 3 | 90 | 120 | 25.0% |
| 4 | 110 | 120 | 8.3% |
| 5 | 80 | 120 | **33.3%** |
| 6 | 130 | 130 | 0% |

**MDD $= 33.3\\%$** (from 120 down to 80). From 80 you need a 50% gain to get back to 120 — large drawdowns are very hard to recover from. **Calmar** = annual return / MDD.

\`\`\`python
import numpy as np, pandas as pd
equity = pd.Series([100, 120, 90, 110, 80, 130.0])
dd = equity / equity.cummax() - 1
print(dd.min())                                   # -0.3333 = maximum drawdown
r = pd.Series([0.02, -0.01, 0.03, -0.02, 0.01])
sharpe = r.mean() / r.std()
sortino = r.mean() / np.sqrt((np.minimum(r, 0) ** 2).mean())
\`\`\`

## Pitfalls

- Sharpe assumes risk = standard deviation; with fat tails (lesson 2, Smerlak) it can misjudge a strategy.
- Sharpe estimated from little data is very noisy: with 1 year of data, the standard error of the annual Sharpe is about 1 — a Sharpe of 1.5 over one year says little (lesson 57).
- A daily win rate is not a per-trade win rate (QuantStats).

## Link to the VN30F project

A minimal report for a VN30F strategy: annual return, annual volatility, Sharpe, Sortino, MDD, time to recover from the MDD — all **after costs** and **out of sample**.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Which is another name for the Sharpe ratio?",
      choices: ["The reward-to-variability ratio", "The downside deviation ratio", "The maximum drawdown ratio", "The profit factor"],
      answer: 0,
      explanationVi: "Sharpe index, Sharpe measure, reward-to-variability ratio.",
      evidence: "the Sharpe ratio (also known as the Sharpe index, the Sharpe measure, and the reward-to-variability ratio)",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "The Sharpe ratio was developed by William F. Sharpe in 1966.",
      answer: "true",
      explanationVi: "Đúng năm 1966.",
      evidence: "It was named after William F. Sharpe, who developed it in 1966.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Profit Factor = sum of positive returns / sum of ____ returns.",
      answer: "negative",
      explanationVi: "Tổng lợi suất dương chia tổng lợi suất âm (theo giá trị tuyệt đối).",
      evidence: "Profit Factor = sum of positive returns / sum of negative returns",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each metric with its definition.",
      pairs: [
        { term: "Sharpe ratio", definition: "excess return divided by the standard deviation of returns" },
        { term: "Sortino ratio", definition: "return above a target divided by downside deviation" },
        { term: "maximum drawdown", definition: "the largest decline from a historical peak" },
      ],
      explanationVi: "Ba thước đo cốt lõi của bài.",
      evidence: "It is a modification of the Sharpe ratio but penalizes only those returns falling below a user-specified target or required rate of return, while the Sharpe ratio penalizes both upside and downside variance equally.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "According to Wikipedia, what can happen when the Sharpe and Sortino ratios are used on the same investment?",
      choices: [
        "They frequently lead to differing conclusions",
        "They always give exactly the same ranking",
        "They can only be used for risk-free assets",
        "They cannot be compared across programs",
      ],
      answer: 0,
      explanationVi: "Cùng đo hiệu quả điều chỉnh rủi ro nhưng cách khác nhau → thường cho kết luận khác.",
      evidence: "they do so in significantly different ways that will frequently lead to differing conclusions",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "In QuantStats, what is the Win Rate?",
      choices: [
        "The percentage of periods with positive returns",
        "The percentage of trades that were profitable",
        "The average winning return divided by the average loss",
        "The sum of positive returns over negative returns",
      ],
      answer: 0,
      explanationVi: "Tính theo kỳ, không theo giao dịch. C là payoff ratio, D là profit factor.",
      evidence: "Win Rate = percentage of periods with positive returns",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The drawdown is usually measured on the cumulative profit or equity of a trading strategy.",
      answer: "true",
      explanationVi: "Biến thường dùng: lợi nhuận luỹ kế hoặc vốn của chiến lược.",
      evidence: "typically the cumulative profit or total open equity of a financial trading strategy",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain why a strategy can have a much higher Sortino ratio than Sharpe ratio.",
      answer:
        "The Sharpe ratio counts all volatility as risk, including large gains, while the Sortino ratio only counts returns below the target. A strategy whose volatility comes mostly from big positive days therefore looks much better under Sortino.",
      explanationVi: "Ý chính: biến động phía tăng làm Sharpe thấp nhưng không ảnh hưởng Sortino.",
      evidence: "while the Sharpe ratio penalizes both upside and downside variance equally",
    },
  ],
  glossary: [
    {
      id: "sharpe-ratio",
      term: "Sharpe ratio",
      pos: "noun",
      definitionEn: "Excess return over the risk-free rate divided by the standard deviation of returns.",
      meaningVi: "tỉ số Sharpe",
      exampleSentence:
        "This is consistent with how all return-based analytics work (Sharpe ratio, Sortino ratio, drawdown analysis, etc.) - they operate on return periods, not discrete trade entries/exits.",
      kind: "technical",
    },
    {
      id: "risk-free",
      term: "risk-free",
      pos: "adjective",
      definitionEn: "Having (almost) no risk of loss, such as short-term government bills.",
      meaningVi: "phi rủi ro",
      exampleSentence:
        "In finance, the Sharpe ratio (also known as the Sharpe index, the Sharpe measure, and the reward-to-variability ratio) measures the performance of an investment such as a security or portfolio compared to a risk-free asset, after adjusting for its risk.",
      kind: "technical",
    },
    {
      id: "sortino-ratio",
      term: "Sortino ratio",
      pos: "noun",
      definitionEn: "Return above a target divided by downside deviation.",
      meaningVi: "tỉ số Sortino",
      exampleSentence: "The Sortino ratio measures the risk-adjusted return of an investment asset, portfolio, or strategy.",
      kind: "technical",
    },
    {
      id: "risk-adjusted",
      term: "risk-adjusted",
      pos: "adjective",
      definitionEn: "Taking into account how much risk was taken to earn a return.",
      meaningVi: "điều chỉnh theo rủi ro",
      exampleSentence: "The Sortino ratio is used as a way to compare the risk-adjusted performance of programs with differing risk and return profiles.",
      kind: "technical",
    },
    {
      id: "penalize",
      term: "penalize",
      pos: "verb",
      definitionEn: "To count something against a score.",
      meaningVi: "phạt, trừ điểm",
      exampleSentence:
        "It is a modification of the Sharpe ratio but penalizes only those returns falling below a user-specified target or required rate of return, while the Sharpe ratio penalizes both upside and downside variance equally.",
      kind: "academic",
    },
    {
      id: "drawdown",
      term: "drawdown",
      pos: "noun",
      definitionEn: "The fall in value from the previous peak.",
      meaningVi: "mức sụt giảm từ đỉnh",
      exampleSentence: "The drawdown is the measure of the decline from a historical peak in some variable (typically the cumulative profit or total open equity of a financial trading strategy).",
      kind: "technical",
    },
    {
      id: "maximum-drawdown",
      term: "maximum drawdown",
      pos: "noun",
      definitionEn: "The largest peak-to-trough decline over a period.",
      meaningVi: "mức sụt giảm lớn nhất (MDD)",
      exampleSentence: "The maximum drawdown (MDD) up to time T is the maximum of the drawdown over the history of the variable.",
      kind: "technical",
    },
    {
      id: "win-rate",
      term: "win rate",
      pos: "noun",
      definitionEn: "The share of periods (or trades) with a positive return.",
      meaningVi: "tỉ lệ thắng",
      exampleSentence: "Win Rate = percentage of periods with positive returns",
      kind: "technical",
    },
    {
      id: "payoff-ratio",
      term: "payoff ratio",
      pos: "noun",
      definitionEn: "Average winning return divided by average losing return.",
      meaningVi: "tỉ lệ lãi/lỗ trung bình",
      exampleSentence: "Payoff Ratio = average winning period return / average losing period return",
      kind: "technical",
    },
    {
      id: "discretionary",
      term: "discretionary",
      pos: "adjective",
      definitionEn: "Based on a person's judgement rather than fixed rules.",
      meaningVi: "theo phán đoán chủ quan (không theo quy tắc cố định)",
      exampleSentence: "For discretionary traders with multi-day trades, these period-based metrics may differ from trade-level statistics.",
      kind: "general",
    },
  ],
};
