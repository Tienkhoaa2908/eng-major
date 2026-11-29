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

export const lesson50: Lesson = {
  id: "black-scholes-greeks",
  number: 50,
  moduleId: "m9",
  title: { en: "The Black–Scholes model and the Greeks", vi: "Black–Scholes và Greeks" },
  readingSkill: "Đọc công thức thành lời",
  objectivesVi: [
    "Tính giá quyền chọn mua/bán kiểu Âu bằng công thức Black–Scholes (d₁, d₂, N(·)).",
    "Giải thích delta, gamma, vega, theta và dùng delta để phòng hộ.",
    "Hiểu biến động ngụ ý (implied volatility) và hiện tượng volatility smile.",
    "Đọc công thức thành lời: 'is increasing in', 'the sensitivity of … to …', 'when input in …, will return …'.",
  ],
  prerequisites: ["futures-options", "brownian-motion-ito", "monte-carlo"],
  readingSkillDetail: {
    explanationVi: `Tài liệu tài chính hay mô tả công thức **bằng lời** thay vì viết ra. Cần chuyển được hai chiều.

| Cụm từ | Dạng toán | Ví dụ trong bài |
|---|---|---|
| **the sensitivity of X to changes in Y** | $\\partial X / \\partial Y$ | Greeks = sensitivity of the price … to changes in … parameters |
| **X is increasing in Y** | $\\partial X / \\partial Y > 0$ | the option value … is increasing in this parameter |
| **when input in model M, will return V** | $M(\\sigma) = V$, giải ngược $\\sigma$ | implied volatility … when input in an option pricing model … will return … |
| **has the same value as** | dấu $=$ | long call + short put has the same value as a forward |

Mẹo: gặp "sensitivity" hãy viết ngay một đạo hàm riêng; gặp "is increasing in" hãy nghĩ "tăng Y thì X tăng" — và vì vậy có thể **giải ngược** (inverted).`,
    examples: [
      "In mathematical finance, the Greeks are the quantities (known in calculus as partial derivatives; first-order or higher) representing the sensitivity of the price of a derivative instrument, such as an option or future, to changes in one or more underlying parameters on which the value of an instrument or portfolio of financial instruments is dependent.",
      "Since the option value (whether put or call) is increasing in this parameter, it can be inverted to produce a \"volatility surface\" that is then used to calibrate other models, e.g., for OTC derivatives.",
      "In financial mathematics, the implied volatility (IV) of an option contract is that value of the volatility of the underlying instrument which, when input in an option pricing model (usually Black–Scholes), will return a theoretical value equal to the price of the option.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: which input to the Black–Scholes formula cannot be observed directly in the market?",
      choices: [
        "The average future volatility of the underlying asset",
        "The current price of the underlying asset today",
        "The strike price written in the option contract",
        "The time remaining until the option expires",
      ],
      answer: 0,
      explanationVi: "Chỉ biến động tương lai là không quan sát được; ba đại lượng kia đều biết.",
      evidence: "The Black–Scholes formula has only one parameter that cannot be directly observed in the market: the average future volatility of the underlying asset",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: the Greeks are named after Greek letters because the most common sensitivities use them.",
      answer: "true",
      explanationVi: "Delta, gamma, vega (không phải chữ Hy Lạp thật!), theta, rho.",
      evidence: "The name is used because the most common of these sensitivities are denoted by Greek letters (as are some other finance measures).",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Black–Scholes model",
      level: "C1",
      source: wiki("Black–Scholes model", "Black%E2%80%93Scholes_model", 1385522830),
      text: `The Black–Scholes or Black–Scholes–Merton model is a mathematical model for the dynamics of a financial market containing derivative investment instruments. From the parabolic partial differential equation in the model, known as the Black–Scholes equation, one can deduce the Black–Scholes formula, which gives a theoretical estimate of the price of European-style options and shows that the option has a unique price given the risk of the security and its expected return (instead replacing the security's expected return with the risk-neutral rate). The equation and model are named after economists Fischer Black and Myron Scholes. Robert C. Merton, who first wrote an academic paper on the subject, is sometimes also credited.

The main principle behind the model is to hedge the option by buying and selling the underlying asset in a specific way to eliminate risk. This type of hedging is called "continuously revised delta hedging" and is the basis of more complicated hedging strategies such as those used by investment banks and hedge funds.

The model is widely used, although often with some adjustments, by options market participants. The model's assumptions have been relaxed and generalized in many directions, leading to a plethora of models that are currently used in derivative pricing and risk management. The insights of the model, as exemplified by the Black–Scholes formula, are frequently used by market participants, as distinguished from the actual prices. These insights include no-arbitrage bounds and risk-neutral pricing (thanks to continuous revision). Further, the Black–Scholes equation, a partial differential equation that governs the price of the option, enables pricing using numerical methods when an explicit formula is not possible.

The Black–Scholes formula has only one parameter that cannot be directly observed in the market: the average future volatility of the underlying asset, though it can be found from the price of other options. Since the option value (whether put or call) is increasing in this parameter, it can be inverted to produce a "volatility surface" that is then used to calibrate other models, e.g., for OTC derivatives.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "What is the main principle behind the Black–Scholes model?",
          choices: [
            "Hedging the option by trading the underlying asset to eliminate risk",
            "Predicting the expected return of the underlying security precisely",
            "Pricing options by averaging the views of market participants",
            "Replacing the risk-free rate with the security's expected return",
          ],
          answer: 0,
          explanationVi: "Phòng hộ liên tục bằng tài sản cơ sở. D đảo ngược: mô hình thay lợi suất kỳ vọng BẰNG lãi suất phi rủi ro.",
          evidence: "The main principle behind the model is to hedge the option by buying and selling the underlying asset in a specific way to eliminate risk.",
        },
      ],
    },
    {
      id: "r2",
      title: "Greeks (finance)",
      level: "C1",
      source: wiki("Greeks (finance)", "Greeks_(finance)", 1385886346),
      text: `In mathematical finance, the Greeks are the quantities (known in calculus as partial derivatives; first-order or higher) representing the sensitivity of the price of a derivative instrument, such as an option or future, to changes in one or more underlying parameters on which the value of an instrument or portfolio of financial instruments is dependent. The name is used because the most common of these sensitivities are denoted by Greek letters (as are some other finance measures). Collectively these have also been called the risk sensitivities, risk measures or hedge parameters.`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "In calculus, the Greeks are known as partial ____.",
          answer: "derivatives",
          accept: ["derivative"],
          explanationVi: "Greeks = đạo hàm riêng của giá theo từng tham số.",
          evidence: "the Greeks are the quantities (known in calculus as partial derivatives; first-order or higher)",
        },
      ],
    },
    {
      id: "r3",
      title: "Implied volatility",
      level: "C1",
      source: wiki("Implied volatility", "Implied_volatility", 1383956024, "; bỏ câu cuối về implied volatility rank"),
      text: `In financial mathematics, the implied volatility (IV) of an option contract is that value of the volatility of the underlying instrument which, when input in an option pricing model (usually Black–Scholes), will return a theoretical value equal to the price of the option. A non-option financial instrument that has embedded optionality, such as an interest rate cap, can also have an implied volatility. Implied volatility, a forward-looking and subjective measure, differs from historical volatility because the latter is calculated from known past returns of a security. Implied volatility is also used as a predictor in models that forecast future realized volatility.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "How does implied volatility differ from historical volatility?",
          choices: [
            "It is forward-looking, while historical volatility uses known past returns",
            "It is calculated from past returns, while historical volatility looks forward",
            "It applies only to interest rate caps, not to options on shares",
            "It is always lower than the volatility realized in the future",
          ],
          answer: 0,
          explanationVi: "IV nhìn về tương lai (suy từ giá); HV tính từ lợi suất quá khứ. B đảo hai vế.",
          evidence: "Implied volatility, a forward-looking and subjective measure, differs from historical volatility because the latter is calculated from known past returns of a security.",
        },
      ],
    },
    {
      id: "r4",
      title: "Volatility smile",
      level: "C1",
      source: wiki("Volatility smile", "Volatility_smile", 1381771153, "; trích hai đoạn đầu"),
      text: `Volatility smiles are implied volatility patterns that arise in pricing financial options. It is a parameter (implied volatility) that needs to be modified for the Black–Scholes formula to fit market prices. Generally, for a given expiration, options whose strike price differs substantially from the underlying asset's forward price tend to have prices that deviate from their expected prices using a constant-volatility model based on the at-the-money (strike price near the underlying's forward price).

Graphing implied volatilities against strike prices for a given expiry produces a skewed "smile" instead of the expected flat surface. The pattern differs across various markets. Equity options traded in American markets did not show a significant volatility smile before the Crash of 1987 but began showing one afterwards. It is believed that investor reassessments of the probabilities of fat-tail have led to higher prices for out-of-the-money options. This anomaly implies deficiencies in the standard Black–Scholes option pricing model which assumes constant volatility and log-normal distributions of underlying asset returns. Empirical asset returns distributions, however, tend to exhibit fat-tails (kurtosis) and skew. Modelling the volatility smile is an active area of research in quantitative finance, and better pricing models such as the stochastic volatility model partially address this issue.`,
      guided: [
        {
          id: "g4",
          type: "true-false-not-given",
          prompt: "American equity options showed a significant volatility smile before the Crash of 1987.",
          answer: "false",
          explanationVi: "Chỉ xuất hiện SAU 1987.",
          evidence: "Equity options traded in American markets did not show a significant volatility smile before the Crash of 1987 but began showing one afterwards.",
        },
      ],
    },
    {
      id: "r5",
      title: "Delta neutral",
      level: "C1",
      source: wiki("Delta neutral", "Delta_neutral", 1257048961, "; bỏ câu tham chiếu chéo cuối"),
      text: `In finance, delta neutral describes a portfolio of related financial securities, in which the portfolio value remains unchanged when small changes occur in the value of the underlying security (having zero delta). Such a portfolio typically contains options and their corresponding underlying securities such that positive and negative delta components offset, resulting in the portfolio's value being relatively insensitive to changes in the value of the underlying security.

A related term, delta hedging, is the process of setting or keeping a portfolio as close to delta-neutral as possible. In practice, maintaining a zero delta is very complex because there are risks associated with re-hedging on large movements in the underlying stock's price, and research indicates portfolios tend to have lower cash flows if re-hedged too frequently. Delta hedging may be accomplished by trading underlying securities of the portfolio.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "What does research indicate about re-hedging too frequently?",
          choices: [
            "Portfolios tend to have lower cash flows",
            "Portfolios become perfectly delta-neutral over time",
            "Portfolios no longer need to hold any options",
            "Portfolios show a larger volatility smile pattern",
          ],
          answer: 0,
          explanationVi: "Tái phòng hộ quá thường xuyên → dòng tiền thấp hơn (chi phí giao dịch).",
          evidence: "research indicates portfolios tend to have lower cash flows if re-hedged too frequently",
        },
      ],
    },
    {
      id: "r6",
      title: "Deep hedging with reinforcement learning (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2512.12420",
        title: "Deep Hedging with Reinforcement Learning: A Practical Framework for Option Risk Management — arXiv:2512.12420",
        author: "Travon Lucius, Christian Koch, Jacob Starling, Julia Zhu, Miguel Urena, Carrie Hu",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 1–6 của abstract.",
      },
      text: `We present a reinforcement-learning (RL) framework for dynamic hedging of equity index option exposures under realistic transaction costs and position limits. We hedge a normalized option-implied equity exposure (one unit of underlying delta, offset via SPY) by trading the underlying index ETF, using the option surface and macro variables only as state information and not as a direct pricing engine. Building on the "deep hedging" paradigm of Buehler et al. (2019), we design a leak-free environment, a cost-aware reward function, and a lightweight stochastic actor-critic agent trained on daily end-of-day panel data constructed from SPX/SPY implied volatility term structure, skew, realized volatility, and macro rate context. On a fixed train/validation/test split, the learned policy improves risk-adjusted performance versus no-hedge, momentum, and volatility-targeting baselines (higher point-estimate Sharpe); only the GAE policy's test-sample Sharpe is statistically distinguishable from zero, although confidence intervals overlap with a long-SPY benchmark so we stop short of claiming formal dominance. Turnover remains controlled and the policy is robust to doubled transaction costs.`,
      guided: [
        {
          id: "g6",
          type: "multiple-choice",
          prompt: "Why do the authors stop short of claiming formal dominance?",
          choices: [
            "Their confidence intervals overlap with a long-SPY benchmark",
            "Their policy performed worse than the no-hedge baseline",
            "Their agent could not handle doubled transaction costs",
            "Their data did not include any implied volatility",
          ],
          answer: 0,
          explanationVi: "Khoảng tin cậy chồng lên benchmark mua-và-giữ SPY → không khẳng định vượt trội. B, C, D trái với bài.",
          evidence: "although confidence intervals overlap with a long-SPY benchmark so we stop short of claiming formal dominance",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Công thức Black–Scholes

$$C = S_0 N(d_1) - K e^{-rT} N(d_2), \\qquad P = K e^{-rT} N(-d_2) - S_0 N(-d_1)$$
$$d_1 = \\frac{\\ln(S_0/K) + (r + \\sigma^2/2)T}{\\sigma\\sqrt T}, \\qquad d_2 = d_1 - \\sigma\\sqrt T$$

Đọc thành lời: giá call = giá trị hiện tại của cổ phiếu nhận được khi thực hiện, trừ giá trị hiện tại của khoản trả $K$; $N(d_2)$ là xác suất (rủi ro trung tính) quyền chọn đáo hạn có lời.

**Ví dụ có lời giải 1.** $S_0 = K = 100$, $r = 5\\%$, $\\sigma = 20\\%$, $T = 1$:
- $d_1 = (0 + 0.05 + 0.02)/0.2 = 0.35$, $d_2 = 0.15$
- $N(d_1) = 0.6368$, $N(d_2) = 0.5596$
- $C = 63.68 - 95.12 \\times 0.5596 = 10.45$; $P = 5.57$ (khớp ngang giá put–call bài 49 và Monte Carlo bài 45).

## Các Greeks

| Greek | Định nghĩa | Giá trị ví dụ | Ý nghĩa |
|---|---|---|---|
| Delta $\\Delta$ | $\\partial C/\\partial S = N(d_1)$ | 0.637 | giá cổ phiếu +1 → call +0.64 |
| Gamma $\\Gamma$ | $\\partial^2 C/\\partial S^2$ | 0.0188 | delta thay đổi nhanh cỡ nào |
| Vega | $\\partial C/\\partial \\sigma$ | 37.5 | $\\sigma$ +1 điểm % → call +0.375 |
| Theta $\\Theta$ | $\\partial C/\\partial t$ | −6.41/năm | mất ≈ 0.018 mỗi ngày do thời gian |

**Ví dụ có lời giải 2 (phòng hộ delta).** Bán 10 hợp đồng call, mỗi hợp đồng 100 cổ phiếu → delta danh mục $= -10 \\times 100 \\times 0.637 = -637$. Mua **637 cổ phiếu** để delta về 0. Khi giá đổi, delta đổi (gamma) → phải điều chỉnh lại.

**Ví dụ có lời giải 3 (biến động ngụ ý).** Nếu thị trường niêm yết call trên ở giá 12 thay vì 10.45, giải ngược $C(\\sigma) = 12$ được $\\sigma_{\\text{impl}} \\approx 24.1\\%$. Vì $C$ tăng theo $\\sigma$ (vega > 0) nên nghiệm là duy nhất — chia đôi (bisection) là đủ.

\`\`\`python
import numpy as np
from scipy.stats import norm
from scipy.optimize import brentq
def bs_call(S, K, r, sigma, T):
    d1 = (np.log(S / K) + (r + sigma**2 / 2) * T) / (sigma * np.sqrt(T))
    d2 = d1 - sigma * np.sqrt(T)
    return S * norm.cdf(d1) - K * np.exp(-r * T) * norm.cdf(d2), norm.cdf(d1)
print(bs_call(100, 100, 0.05, 0.2, 1))                                   # (10.45, 0.637)
iv = brentq(lambda s: bs_call(100, 100, 0.05, s, 1)[0] - 12, 1e-4, 3)    # ≈ 0.241
\`\`\`

## Giới hạn

Black–Scholes giả định biến động không đổi và lợi suất log chuẩn. Thực tế có **đuôi dày** và **volatility smile**: IV khác nhau theo giá thực hiện. Mô hình vẫn được dùng như "ngôn ngữ" để báo giá qua IV.

## Liên hệ dự án VN30F

Việt Nam chưa có quyền chọn chỉ số niêm yết, nhưng có **chứng quyền có bảo đảm**, định giá theo cùng logic. Với VN30F, khái niệm delta = 1 (futures tăng 1 điểm → lãi 1 điểm) dùng để tính số hợp đồng cần phòng hộ một danh mục cổ phiếu có beta (bài 41).`,
    en: `## The Black–Scholes formula

$$C = S_0 N(d_1) - K e^{-rT} N(d_2), \\qquad P = K e^{-rT} N(-d_2) - S_0 N(-d_1)$$
$$d_1 = \\frac{\\ln(S_0/K) + (r + \\sigma^2/2)T}{\\sigma\\sqrt T}, \\qquad d_2 = d_1 - \\sigma\\sqrt T$$

In words: the call price is the present value of the stock received on exercise minus the present value of paying $K$; $N(d_2)$ is the (risk-neutral) probability that the option finishes in the money.

**Worked example 1.** $S_0 = K = 100$, $r = 5\\%$, $\\sigma = 20\\%$, $T = 1$:
- $d_1 = (0 + 0.05 + 0.02)/0.2 = 0.35$, $d_2 = 0.15$
- $N(d_1) = 0.6368$, $N(d_2) = 0.5596$
- $C = 63.68 - 95.12 \\times 0.5596 = 10.45$; $P = 5.57$ (matching put–call parity in lesson 49 and the Monte Carlo price in lesson 45).

## The Greeks

| Greek | Definition | Example value | Meaning |
|---|---|---|---|
| Delta $\\Delta$ | $\\partial C/\\partial S = N(d_1)$ | 0.637 | stock +1 → call +0.64 |
| Gamma $\\Gamma$ | $\\partial^2 C/\\partial S^2$ | 0.0188 | how fast delta changes |
| Vega | $\\partial C/\\partial \\sigma$ | 37.5 | $\\sigma$ +1 percentage point → call +0.375 |
| Theta $\\Theta$ | $\\partial C/\\partial t$ | −6.41/year | loses ≈ 0.018 per day to time |

**Worked example 2 (delta hedging).** Sell 10 call contracts of 100 shares each → portfolio delta $= -10 \\times 100 \\times 0.637 = -637$. Buy **637 shares** to bring delta to 0. When the price moves, delta changes (gamma) → re-hedge.

**Worked example 3 (implied volatility).** If the market quotes the call above at 12 instead of 10.45, solving $C(\\sigma) = 12$ gives $\\sigma_{\\text{impl}} \\approx 24.1\\%$. Because $C$ is increasing in $\\sigma$ (vega > 0) the solution is unique — bisection is enough.

\`\`\`python
import numpy as np
from scipy.stats import norm
from scipy.optimize import brentq
def bs_call(S, K, r, sigma, T):
    d1 = (np.log(S / K) + (r + sigma**2 / 2) * T) / (sigma * np.sqrt(T))
    d2 = d1 - sigma * np.sqrt(T)
    return S * norm.cdf(d1) - K * np.exp(-r * T) * norm.cdf(d2), norm.cdf(d1)
print(bs_call(100, 100, 0.05, 0.2, 1))                                   # (10.45, 0.637)
iv = brentq(lambda s: bs_call(100, 100, 0.05, s, 1)[0] - 12, 1e-4, 3)    # ≈ 0.241
\`\`\`

## Limits

Black–Scholes assumes constant volatility and normally distributed log returns. In reality there are **fat tails** and a **volatility smile**: IV differs across strike prices. The model is still used as a "language" for quoting prices through IV.

## Link to the VN30F project

Vietnam has no listed index options yet, but it has **covered warrants**, priced with the same logic. For VN30F, delta = 1 (the future rises 1 point → a 1-point gain), which is used to compute how many contracts are needed to hedge a stock portfolio with a given beta (lesson 41).`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Who first wrote an academic paper on the subject and is sometimes also credited?",
      choices: ["Robert C. Merton", "Fischer Black", "Myron Scholes", "Phelim Boyle"],
      answer: 0,
      explanationVi: "Merton viết bài báo học thuật đầu tiên; mô hình mang tên Black và Scholes.",
      evidence: "Robert C. Merton, who first wrote an academic paper on the subject, is sometimes also credited.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "The Black–Scholes equation allows numerical pricing when no explicit formula exists.",
      answer: "true",
      explanationVi: "Phương trình đạo hàm riêng → giải số khi không có công thức đóng.",
      evidence: "Further, the Black–Scholes equation, a partial differential equation that governs the price of the option, enables pricing using numerical methods when an explicit formula is not possible.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "A delta-neutral portfolio has a value that remains unchanged when small changes occur in the value of the underlying security, i.e. it has zero ____.",
      answer: "delta",
      explanationVi: "Delta-neutral = delta bằng 0.",
      evidence: "in which the portfolio value remains unchanged when small changes occur in the value of the underlying security (having zero delta)",
    },
    {
      id: "q4",
      type: "multiple-choice",
      prompt: "What is believed to have caused higher prices for out-of-the-money options?",
      choices: [
        "Investors reassessing the probabilities of fat tails",
        "Investors trusting the log-normal assumption more",
        "A fall in the risk-free rate after the 1987 crash",
        "New rules on margin set by American exchanges",
      ],
      answer: 0,
      explanationVi: "Nhà đầu tư đánh giá lại xác suất đuôi dày. B đảo — họ tin giả định chuẩn ÍT hơn.",
      evidence: "It is believed that investor reassessments of the probabilities of fat-tail have led to higher prices for out-of-the-money options.",
    },
    {
      id: "q5",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "implied volatility", definition: "the volatility that makes the model price equal the market price" },
        { term: "delta hedging", definition: "keeping a portfolio as close to delta-neutral as possible" },
        { term: "volatility smile", definition: "implied volatility that varies with the strike price" },
      ],
      explanationVi: "Ba khái niệm dùng hằng ngày trên bàn quyền chọn.",
      evidence: "A related term, delta hedging, is the process of setting or keeping a portfolio as close to delta-neutral as possible.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "Which deficiency of the standard Black–Scholes model does the volatility smile reveal?",
      choices: [
        "It assumes constant volatility and log-normal returns",
        "It cannot price options with a European exercise style",
        "It ignores the strike price when computing option values",
        "It requires the expected return of the underlying security",
      ],
      answer: 0,
      explanationVi: "Giả định biến động không đổi và log-normal. D sai — mô hình thay lợi suất kỳ vọng bằng lãi suất phi rủi ro.",
      evidence: "This anomaly implies deficiencies in the standard Black–Scholes option pricing model which assumes constant volatility and log-normal distributions of underlying asset returns.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The Black–Scholes model is used by options traders without any adjustments.",
      answer: "false",
      explanationVi: "Được dùng rộng rãi 'although often with some adjustments'.",
      evidence: "The model is widely used, although often with some adjustments, by options market participants.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain what implied volatility is and why it can be computed uniquely from an option price.",
      answer:
        "Implied volatility is the volatility which, when put into the Black–Scholes formula with the other known inputs, returns the observed market price of the option. Because the option value is increasing in volatility, there is only one volatility that matches a given price, so the formula can be inverted numerically.",
      explanationVi: "Đủ ý: định nghĩa IV + tính đơn điệu (vega > 0) → nghịch đảo duy nhất.",
      evidence: "Since the option value (whether put or call) is increasing in this parameter, it can be inverted to produce a \"volatility surface\" that is then used to calibrate other models, e.g., for OTC derivatives.",
    },
  ],
  glossary: [
    {
      id: "european-style-option",
      term: "European-style option",
      pos: "noun",
      definitionEn: "An option that can be exercised only on its expiry date.",
      meaningVi: "quyền chọn kiểu châu Âu",
      exampleSentence:
        "From the parabolic partial differential equation in the model, known as the Black–Scholes equation, one can deduce the Black–Scholes formula, which gives a theoretical estimate of the price of European-style options and shows that the option has a unique price given the risk of the security and its expected return (instead replacing the security's expected return with the risk-neutral rate).",
      kind: "technical",
    },
    {
      id: "risk-neutral",
      term: "risk-neutral",
      pos: "adjective",
      definitionEn: "Valued as if investors needed no extra return for risk, so assets grow at the risk-free rate.",
      meaningVi: "trung tính rủi ro",
      exampleSentence: "These insights include no-arbitrage bounds and risk-neutral pricing (thanks to continuous revision).",
      kind: "technical",
    },
    {
      id: "no-arbitrage",
      term: "no-arbitrage",
      pos: "adjective",
      definitionEn: "Ruling out riskless profit without investment.",
      meaningVi: "không có kinh doanh chênh lệch giá",
      exampleSentence: "These insights include no-arbitrage bounds and risk-neutral pricing (thanks to continuous revision).",
      kind: "technical",
    },
    {
      id: "greeks",
      term: "Greeks",
      pos: "noun",
      definitionEn: "Sensitivities of a derivative's price to its inputs, such as delta and vega.",
      meaningVi: "các hệ số Hy Lạp (Greeks)",
      exampleSentence:
        "In mathematical finance, the Greeks are the quantities (known in calculus as partial derivatives; first-order or higher) representing the sensitivity of the price of a derivative instrument, such as an option or future, to changes in one or more underlying parameters on which the value of an instrument or portfolio of financial instruments is dependent.",
      kind: "technical",
    },
    {
      id: "sensitivity",
      term: "sensitivity",
      pos: "noun",
      definitionEn: "How much one quantity changes when another changes.",
      meaningVi: "độ nhạy",
      exampleSentence: "The name is used because the most common of these sensitivities are denoted by Greek letters (as are some other finance measures).",
      kind: "academic",
    },
    {
      id: "implied-volatility",
      term: "implied volatility",
      pos: "noun",
      definitionEn: "The volatility that makes a model price equal the market price of an option.",
      meaningVi: "biến động ngụ ý",
      exampleSentence: "Implied volatility is also used as a predictor in models that forecast future realized volatility.",
      kind: "technical",
    },
    {
      id: "at-the-money",
      term: "at-the-money",
      pos: "adjective",
      definitionEn: "With a strike price close to the current (forward) price of the underlying.",
      meaningVi: "ngang giá (ATM)",
      exampleSentence:
        "Generally, for a given expiration, options whose strike price differs substantially from the underlying asset's forward price tend to have prices that deviate from their expected prices using a constant-volatility model based on the at-the-money (strike price near the underlying's forward price).",
      kind: "technical",
    },
    {
      id: "out-of-the-money",
      term: "out-of-the-money",
      pos: "adjective",
      definitionEn: "With no value if exercised now, e.g. a call whose strike is above the current price.",
      meaningVi: "kiệt giá (OTM)",
      exampleSentence: "It is believed that investor reassessments of the probabilities of fat-tail have led to higher prices for out-of-the-money options.",
      kind: "technical",
    },
    {
      id: "delta-hedging",
      term: "delta hedging",
      pos: "noun",
      definitionEn: "Trading the underlying asset to keep a portfolio's delta close to zero.",
      meaningVi: "phòng hộ delta",
      exampleSentence: "Delta hedging may be accomplished by trading underlying securities of the portfolio.",
      kind: "technical",
    },
    {
      id: "calibrate",
      term: "calibrate",
      pos: "verb",
      definitionEn: "To set a model's parameters so it matches observed prices.",
      meaningVi: "hiệu chỉnh (mô hình)",
      exampleSentence:
        "Since the option value (whether put or call) is increasing in this parameter, it can be inverted to produce a \"volatility surface\" that is then used to calibrate other models, e.g., for OTC derivatives.",
      kind: "academic",
    },
  ],
};
