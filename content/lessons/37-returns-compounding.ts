import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";

export const lesson37: Lesson = {
  id: "returns-compounding",
  number: 37,
  moduleId: "m7",
  title: { en: "Returns: simple, logarithmic and compounding", vi: "Lợi suất: đơn giản, log, lãi kép" },
  readingSkill: "Đọc công thức",
  objectivesVi: [
    "Tính lợi suất đơn giản và lợi suất log; biết loại nào cộng được theo thời gian, loại nào cộng được theo tài sản.",
    "Nối lợi suất nhiều kỳ (geometric linking) và quy đổi lợi suất, biến động về năm.",
    "So sánh lãi đơn, lãi kép theo kỳ và lãi kép liên tục.",
    "Giải thích \"volatility drag\": vì sao trung bình cộng lợi suất đánh giá quá cao tăng trưởng thật.",
  ],
  prerequisites: ["expectation-variance", "financial-markets"],
  readingSkillDetail: {
    explanationVi: `Bài 10 và 19 đã đọc ký hiệu toán. Văn bản tài chính hay viết công thức **ngay trong câu ví dụ có số** — đọc được câu đó là hiểu công thức.

| Viết trong văn bản | Đọc là |
|---|---|
| ln(3.575/3.570) = 0.0014 | *the natural log of 3.575 over 3.570 equals 0.0014* |
| 0.14% x 250 = 35% | *0.14 percent times 250 equals 35 percent* |
| 0.14%/(1/250) | *0.14 percent divided by one two-hundred-and-fiftieth* |
| e^r − 1 | *e to the power r, minus one* |
| R1 = (B − A)/A | *R one equals B minus A, over A* |

Mẹo: với câu "For example, if …, then …", tự thay số vào công thức rồi tính lại bằng máy — nếu ra cùng kết quả, bạn đã hiểu đúng ký hiệu.`,
    examples: [
      "For example, if a stock is priced at US$3.570 per share at the close on one day, and at US$3.575 per share at the close the next day, then the logarithmic return is: ln(3.575/3.570) = 0.0014, or 0.14%.",
      "For example, if the logarithmic return of a security per trading day is 0.14%, assuming 250 trading days in a year, then the annualized logarithmic rate of return is 0.14%/(1/250) = 0.14% x 250 = 35%",
      "When the number of compounding periods per year increases without limit, continuous compounding occurs, in which case the effective annual rate approaches an upper limit of e^r − 1.",
      "Compound interest is contrasted with simple interest, where previously accumulated interest is not added to the principal amount of the current period.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: a stock rises 10% one day and falls 10% the next. Where does it end?",
      choices: ["1% below where it started", "Exactly where it started", "1% above where it started", "10% below where it started"],
      answer: 0,
      explanationVi: "1.1 × 0.9 = 0.99 → giảm 1%. Lợi suất đơn giản không cộng được theo thời gian.",
      evidence: "This method is called the time-weighted method, or geometric linking, or compounding together the holding period returns in the two successive subperiods.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: compound interest earns interest on previously accumulated interest.",
      answer: "true",
      explanationVi: "Lãi kép = lãi trên cả gốc và lãi đã tích luỹ.",
      evidence: "Compound interest or anatocism is interest accumulated from a principal sum and previously accumulated interest.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Rate of return",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Rate_of_return",
        title: "Rate of return — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1375646200.",
      },
      text: `In finance, return is a profit on an investment. It comprises any change in value of the investment, and/or cash flows (or securities, or other investments) which the investor receives from that investment over a specified time period, such as interest payments, coupons, cash dividends and stock dividends. It may be measured either in absolute terms (e.g., dollars) or as a percentage of the amount invested. The latter is also called the holding period return.

A loss instead of a profit is described as a negative return, assuming the amount invested is greater than zero.

To compare returns over time periods of different lengths on an equal basis, it is useful to convert each return into a return over a period of time of a standard length. The result of the conversion is called the rate of return.

Typically, the period of time is a year, in which case the rate of return is also called the annualized return, and the conversion process, described below, is called annualization.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "What is a return measured as a percentage of the amount invested also called?",
          choices: ["The holding period return", "The annualized return", "The rate of return", "The force of interest"],
          answer: 0,
          explanationVi: "\"The latter\" = cách đo theo phần trăm → holding period return.",
          evidence: "It may be measured either in absolute terms (e.g., dollars) or as a percentage of the amount invested. The latter is also called the holding period return.",
        },
      ],
    },
    {
      id: "r2",
      title: "Logarithmic returns and returns over multiple periods",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Rate_of_return#Logarithmic_or_continuously_compounded_return",
        title: "Rate of return — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích mục Logarithmic or continuously compounded return và đầu mục Returns over multiple periods, revision 1375646200; công thức viết lại bằng ký tự thường (Rlog = ln(Vf/Vi), R1 = (B − A)/A), lược phần công thức trung gian.",
      },
      text: `The logarithmic return or continuously compounded return, also known as force of interest, is: Rlog = ln(Vf/Vi)

For example, if a stock is priced at US$3.570 per share at the close on one day, and at US$3.575 per share at the close the next day, then the logarithmic return is: ln(3.575/3.570) = 0.0014, or 0.14%.

For example, if the logarithmic return of a security per trading day is 0.14%, assuming 250 trading days in a year, then the annualized logarithmic rate of return is 0.14%/(1/250) = 0.14% x 250 = 35%

When the return is calculated over a series of sub-periods of time, the return in each sub-period is based on the investment value at the beginning of the sub-period. Suppose the value of the investment at the beginning is A, and at the end of the first period is B. If there are no inflows or outflows during the period, the holding period return R1 in the first period is: R1 = (B − A)/A

This method is called the time-weighted method, or geometric linking, or compounding together the holding period returns in the two successive subperiods.`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "The logarithmic return is also known as the continuously compounded return, or force of ____.",
          answer: "interest",
          explanationVi: "Force of interest = cường độ lãi.",
          evidence: "The logarithmic return or continuously compounded return, also known as force of interest",
        },
      ],
    },
    {
      id: "r3",
      title: "Compound interest",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Compound_interest",
        title: "Compound interest — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu và câu đầu mục Continuous compounding, revision 1377563152; \"e r − 1\" viết thành e^r − 1.",
      },
      text: `Compound interest or anatocism is interest accumulated from a principal sum and previously accumulated interest. It is the result of reinvesting or retaining interest that would otherwise be paid out, or of the accumulation of debts from a borrower.

Compound interest is contrasted with simple interest, where previously accumulated interest is not added to the principal amount of the current period. Compounded interest depends on the simple interest rate applied and the frequency at which the interest is compounded.

When the number of compounding periods per year increases without limit, continuous compounding occurs, in which case the effective annual rate approaches an upper limit of e^r − 1.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "Which two things does compounded interest depend on?",
          choices: [
            "The interest rate and how often interest is compounded",
            "The principal and the borrower's credit rating",
            "The inflation rate and the length of the loan",
            "The number of lenders and the size of the debt",
          ],
          answer: 0,
          explanationVi: "Lãi suất và tần suất ghép lãi.",
          evidence: "Compounded interest depends on the simple interest rate applied and the frequency at which the interest is compounded.",
        },
      ],
    },
    {
      id: "r4",
      title: "Forecasting index log-returns (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2601.08896",
        title: "XGBoost Forecasting of NEPSE Index Log Returns with Walk Forward Validation — arXiv:2601.08896",
        author: "Sahaj Raj Malla, Shreeyash Kayastha, Rumi Suwal, Harish Chandra Bhandari, Rajendra Adhikari",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 1–2, 4 và 6–7 của abstract.",
      },
      text: `This study develops a robust machine learning framework for one-step-ahead forecasting of daily log-returns in the Nepal Stock Exchange (NEPSE) Index using the XGBoost regressor. A comprehensive feature set is engineered, including lagged log-returns (up to 30 days) and established technical indicators such as short- and medium-term rolling volatility measures and the 14-period Relative Strength Index. Out-of-sample performance is rigorously assessed via walk-forward validation under both expanding and fixed-length rolling window schemes across multiple lag configurations, simulating real-world deployment and avoiding lookahead bias. Empirical results show that the optimal configuration, an expanding window with 20 lags, outperforms tuned ARIMA and Ridge regression benchmarks, achieving the lowest log-return RMSE (0.013450) and MAE (0.009814) alongside a directional accuracy of 65.15%. While the R-squared remains modest, consistent with the noisy nature of financial returns, primary emphasis is placed on relative error reduction and directional prediction.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "Why do the authors say the R-squared remains modest?",
          choices: [
            "Financial returns are noisy by nature",
            "The model used too few lagged returns",
            "The walk-forward validation was too strict",
            "The ARIMA benchmark was poorly tuned",
          ],
          answer: 0,
          explanationVi: "R² thấp là bình thường với lợi suất tài chính nhiễu (bài 13).",
          evidence: "While the R-squared remains modest, consistent with the noisy nature of financial returns",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Hai loại lợi suất

$$\\text{Đơn giản: } R_t = \\frac{P_t}{P_{t-1}} - 1 \\qquad\\qquad \\text{Log: } r_t = \\ln\\frac{P_t}{P_{t-1}} = \\ln(1 + R_t)$$

| | Đơn giản | Log |
|---|---|---|
| Cộng qua **thời gian** | không (phải nhân $1+R$) | **có**: $r_{1 \\to T} = \\sum r_t$ |
| Cộng qua **tài sản** trong danh mục | **có**: $R_p = \\sum w_i R_i$ | không |
| Khi nhỏ | $r \\approx R$ | |

## Ví dụ có lời giải 1: tăng 10% rồi giảm 10%

Giá $100 \\to 110 \\to 99$.

- Đơn giản: $+10\\%$, $-10\\%$; trung bình cộng $0\\%$ — nhưng thực tế mất 1%. Đúng: $(1.1)(0.9) - 1 = -1\\%$ (geometric linking).
- Log: $\\ln 1.1 = 0.0953$, $\\ln 0.9 = -0.1054$; tổng $= -0.0101$ → $e^{-0.0101} - 1 = -1.0\\%$. Cộng trực tiếp được.

## Quy đổi về năm

Với $N$ phiên/năm (VN: ~250): lợi suất log trung bình nhân $N$, độ lệch chuẩn nhân $\\sqrt N$ (nếu các ngày độc lập).

**Ví dụ có lời giải 2.** Lợi suất log trung bình ngày $0.04\\%$, độ lệch chuẩn ngày $1.2\\%$:

- năm: $0.04\\% \\times 250 = 10\\%$; biến động năm: $1.2\\% \\times \\sqrt{250} \\approx 18.97\\%$.

## Lãi kép

Lãi suất danh nghĩa 12%/năm:

| Ghép lãi | Lãi suất thực năm |
|---|---|
| hằng năm | 12.00% |
| hằng tháng | $(1 + 0.01)^{12} - 1 \\approx 12.68\\%$ |
| liên tục | $e^{0.12} - 1 \\approx 12.75\\%$ (giới hạn trên) |

## Volatility drag

Tăng trưởng thật (trung bình nhân) $\\approx \\mu - \\tfrac{\\sigma^2}{2}$. Trung bình cộng 10%/năm, biến động 30% → tăng trưởng gộp $\\approx 10\\% - 4.5\\% = 5.5\\%$. Biến động cao "ăn mòn" lợi nhuận gộp — một lý do quan trọng để kiểm soát rủi ro (bài 38–39).

\`\`\`python
import numpy as np, pandas as pd
p = pd.Series([100, 110, 99.0])
simple = p.pct_change().dropna()          # [0.10, -0.10]
logr = np.log(p).diff().dropna()          # [0.0953, -0.1054]
print((1 + simple).prod() - 1, np.expm1(logr.sum()))   # -0.01, -0.01
\`\`\`

## Liên hệ dự án VN30F

Dùng **lợi suất log** cho mô hình chuỗi thời gian và cộng dồn theo thời gian; dùng **lợi suất đơn giản** khi tính lợi suất danh mục nhiều mã. Với hợp đồng tương lai, lãi/lỗ tính bằng **điểm × hệ số nhân** (bài 36), còn lợi suất phải chia cho vốn ký quỹ hoặc giá trị danh nghĩa — nói rõ mẫu số là gì.`,
    en: `## Two kinds of return

$$\\text{Simple: } R_t = \\frac{P_t}{P_{t-1}} - 1 \\qquad\\qquad \\text{Log: } r_t = \\ln\\frac{P_t}{P_{t-1}} = \\ln(1 + R_t)$$

| | Simple | Log |
|---|---|---|
| Add up over **time** | no (multiply $1+R$) | **yes**: $r_{1 \\to T} = \\sum r_t$ |
| Add up across **assets** in a portfolio | **yes**: $R_p = \\sum w_i R_i$ | no |
| When small | $r \\approx R$ | |

## Worked example 1: up 10%, then down 10%

Price $100 \\to 110 \\to 99$.

- Simple: $+10\\%$, $-10\\%$; arithmetic mean $0\\%$ — yet you lost 1%. Correct: $(1.1)(0.9) - 1 = -1\\%$ (geometric linking).
- Log: $\\ln 1.1 = 0.0953$, $\\ln 0.9 = -0.1054$; sum $= -0.0101$ → $e^{-0.0101} - 1 = -1.0\\%$. They add up directly.

## Annualization

With $N$ sessions a year (Vietnam: ~250): the mean log return is multiplied by $N$, the standard deviation by $\\sqrt N$ (if days are independent).

**Worked example 2.** Mean daily log return $0.04\\%$, daily standard deviation $1.2\\%$:

- annual: $0.04\\% \\times 250 = 10\\%$; annual volatility: $1.2\\% \\times \\sqrt{250} \\approx 18.97\\%$.

## Compounding

A nominal rate of 12% a year:

| Compounding | Effective annual rate |
|---|---|
| annual | 12.00% |
| monthly | $(1 + 0.01)^{12} - 1 \\approx 12.68\\%$ |
| continuous | $e^{0.12} - 1 \\approx 12.75\\%$ (the upper limit) |

## Volatility drag

Real (geometric) growth $\\approx \\mu - \\tfrac{\\sigma^2}{2}$. An arithmetic mean of 10% a year with 30% volatility → compound growth $\\approx 10\\% - 4.5\\% = 5.5\\%$. High volatility "eats" compound returns — a key reason to control risk (lessons 38–39).

\`\`\`python
import numpy as np, pandas as pd
p = pd.Series([100, 110, 99.0])
simple = p.pct_change().dropna()          # [0.10, -0.10]
logr = np.log(p).diff().dropna()          # [0.0953, -0.1054]
print((1 + simple).prod() - 1, np.expm1(logr.sum()))   # -0.01, -0.01
\`\`\`

## Link to the VN30F project

Use **log returns** for time-series models and for adding up over time; use **simple returns** when computing a multi-stock portfolio's return. For futures, profit and loss is **points × multiplier** (lesson 36), and a return must be divided by the margin or by the notional value — always say what the denominator is.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Why is it useful to convert returns into a rate of return over a standard period?",
      choices: [
        "To compare returns over periods of different lengths on an equal basis",
        "To remove all losses from the record of an investment",
        "To include interest payments, coupons and dividends in the return",
        "To measure the return in dollars rather than as a percentage",
      ],
      answer: 0,
      explanationVi: "Quy về cùng độ dài kỳ (thường là năm) để so sánh công bằng.",
      evidence: "To compare returns over time periods of different lengths on an equal basis, it is useful to convert each return into a return over a period of time of a standard length.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "In the example, a daily log return of 0.14% becomes an annualized log return of 35% with 250 trading days.",
      answer: "true",
      explanationVi: "0.14% × 250 = 35%.",
      evidence: "then the annualized logarithmic rate of return is 0.14%/(1/250) = 0.14% x 250 = 35%",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Compounding together the holding period returns of successive periods is called the time-weighted method, or geometric ____.",
      answer: "linking",
      explanationVi: "Geometric linking: nhân các hệ số tăng trưởng (1 + R).",
      evidence: "This method is called the time-weighted method, or geometric linking, or compounding together the holding period returns in the two successive subperiods.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "simple interest", definition: "interest that is not added to the principal" },
        { term: "compound interest", definition: "interest earned on the principal and on earlier interest" },
        { term: "continuous compounding", definition: "compounding with an unlimited number of periods per year" },
      ],
      explanationVi: "Ba cách tính lãi, từ đơn giản tới giới hạn liên tục.",
      evidence: "Compound interest is contrasted with simple interest, where previously accumulated interest is not added to the principal amount of the current period.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "What is the upper limit of the effective annual rate under continuous compounding?",
      choices: ["e^r − 1", "r", "(1 + r)^12 − 1", "ln(1 + r)"],
      answer: 0,
      explanationVi: "Ghép lãi liên tục: e^r − 1 (12% → 12.75%).",
      evidence: "continuous compounding occurs, in which case the effective annual rate approaches an upper limit of e^r − 1",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "Which configuration performed best in the NEPSE study?",
      choices: [
        "An expanding window with 20 lags",
        "A fixed rolling window with 30 lags",
        "A tuned ARIMA model with 14 lags",
        "A Ridge regression with 20 lags",
      ],
      answer: 0,
      explanationVi: "Cửa sổ mở rộng với 20 độ trễ thắng ARIMA và Ridge.",
      evidence: "Empirical results show that the optimal configuration, an expanding window with 20 lags, outperforms tuned ARIMA and Ridge regression benchmarks",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The NEPSE model achieved a directional accuracy of 65.15%.",
      answer: "true",
      explanationVi: "Đúng con số trong abstract (đoán đúng hướng 65.15% số ngày).",
      evidence: "achieving the lowest log-return RMSE (0.013450) and MAE (0.009814) alongside a directional accuracy of 65.15%",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain why log returns are convenient for adding up returns over time.",
      answer:
        "The log return over several periods equals the sum of the single-period log returns, because the log of a product is the sum of the logs. Simple returns must instead be compounded by multiplying the growth factors (1 + R).",
      explanationVi: "Ý chính: ln của tích = tổng các ln → cộng được theo thời gian.",
      evidence: "The logarithmic return or continuously compounded return, also known as force of interest, is: Rlog = ln(Vf/Vi)",
    },
  ],
  glossary: [
    {
      id: "return",
      term: "return",
      pos: "noun",
      definitionEn: "The gain or loss on an investment, often as a percentage of the amount invested.",
      meaningVi: "lợi suất, lợi nhuận đầu tư",
      exampleSentence: "In finance, return is a profit on an investment.",
      kind: "technical",
    },
    {
      id: "holding-period-return",
      term: "holding period return",
      pos: "noun",
      definitionEn: "The percentage return over the whole time an investment is held.",
      meaningVi: "lợi suất trong thời gian nắm giữ",
      exampleSentence: "The latter is also called the holding period return.",
      kind: "technical",
    },
    {
      id: "annualization",
      term: "annualization",
      pos: "noun",
      definitionEn: "Converting a return or volatility to a one-year basis.",
      meaningVi: "quy đổi về năm",
      exampleSentence:
        "Typically, the period of time is a year, in which case the rate of return is also called the annualized return, and the conversion process, described below, is called annualization.",
      kind: "technical",
    },
    {
      id: "logarithmic-return",
      term: "logarithmic return",
      pos: "noun",
      definitionEn: "ln(P_t / P_{t−1}); it adds up over time.",
      meaningVi: "lợi suất log",
      exampleSentence: "The logarithmic return or continuously compounded return, also known as force of interest, is: Rlog = ln(Vf/Vi)",
      kind: "technical",
    },
    {
      id: "geometric-linking",
      term: "geometric linking",
      pos: "noun",
      definitionEn: "Combining period returns by multiplying their growth factors (1 + R).",
      meaningVi: "nối lợi suất theo cấp số nhân",
      exampleSentence: "This method is called the time-weighted method, or geometric linking, or compounding together the holding period returns in the two successive subperiods.",
      kind: "technical",
    },
    {
      id: "compound-interest",
      term: "compound interest",
      pos: "noun",
      definitionEn: "Interest earned on both the principal and previously earned interest.",
      meaningVi: "lãi kép",
      exampleSentence: "Compound interest or anatocism is interest accumulated from a principal sum and previously accumulated interest.",
      kind: "technical",
    },
    {
      id: "principal",
      term: "principal",
      pos: "noun",
      definitionEn: "The original amount invested or borrowed.",
      meaningVi: "tiền gốc",
      exampleSentence: "Compound interest is contrasted with simple interest, where previously accumulated interest is not added to the principal amount of the current period.",
      kind: "technical",
    },
    {
      id: "continuous-compounding",
      term: "continuous compounding",
      pos: "noun",
      definitionEn: "The limit of compounding infinitely often; growth factor e^(rt).",
      meaningVi: "ghép lãi liên tục",
      exampleSentence:
        "When the number of compounding periods per year increases without limit, continuous compounding occurs, in which case the effective annual rate approaches an upper limit of e^r − 1.",
      kind: "technical",
    },
    {
      id: "directional-accuracy",
      term: "directional accuracy",
      pos: "noun",
      definitionEn: "The share of predictions that get the sign (up or down) right.",
      meaningVi: "tỉ lệ đoán đúng hướng",
      exampleSentence:
        "Empirical results show that the optimal configuration, an expanding window with 20 lags, outperforms tuned ARIMA and Ridge regression benchmarks, achieving the lowest log-return RMSE (0.013450) and MAE (0.009814) alongside a directional accuracy of 65.15%.",
      kind: "technical",
    },
    {
      id: "lagged",
      term: "lagged",
      pos: "adjective",
      definitionEn: "Taken from earlier time steps (e.g. yesterday's return).",
      meaningVi: "trễ (giá trị của kỳ trước)",
      exampleSentence:
        "A comprehensive feature set is engineered, including lagged log-returns (up to 30 days) and established technical indicators such as short- and medium-term rolling volatility measures and the 14-period Relative Strength Index.",
      kind: "technical",
    },
  ],
};
