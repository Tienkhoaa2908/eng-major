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

export const lesson59: Lesson = {
  id: "risk-management-var-kelly",
  number: 59,
  moduleId: "m11",
  title: { en: "Risk management: VaR, Expected Shortfall and position sizing (Kelly)", vi: "Quản trị rủi ro: VaR, Expected Shortfall, Kelly" },
  readingSkill: "Hedging, định lượng",
  objectivesVi: [
    "Tính VaR tham số và VaR lịch sử, Expected Shortfall cho một vị thế VN30F.",
    "Giải thích vì sao ES nhạy hơn VaR với hình dạng đuôi phân phối lỗ.",
    "Tính tỷ lệ Kelly cho cược nhị phân và cho chiến lược liên tục; giải thích vì sao dùng nửa Kelly.",
    "Đọc ngôn ngữ rào đón và định lượng: often, typically, might, sometimes, in many cases, may differ.",
  ],
  prerequisites: ["risk-volatility", "garch-volatility", "backtest-overfitting"],
  readingSkillDetail: {
    explanationVi: `Văn bản về rủi ro dùng nhiều **từ rào đón** (hedging) và **từ định lượng** để không khẳng định quá mức. Đề IELTS rất hay đánh vào chỗ này: câu đề bỏ từ rào đón → FALSE hoặc NOT GIVEN.

| Mức độ | Từ / cụm | Ví dụ trong bài |
|---|---|---|
| luôn luôn | always | (hiếm gặp — chú ý khi đề dùng) |
| thường | typically, often, usually | VaR is typically used by firms and regulators |
| có thể | might, may, can | how much a set of investments might lose |
| đôi khi | sometimes | VaR is sometimes used in non-financial applications |
| một phần | in many cases, several | These definitions coincide in many cases, but may differ … |
| điều kiện | given normal market conditions | VaR chỉ có nghĩa trong điều kiện thị trường bình thường |

Mẹo: gạch dưới mọi từ rào đón trong câu bài đọc, rồi so với câu đề. "VaR measures the maximum possible loss" là FALSE: bài nói "might lose (with a given probability), given normal market conditions".`,
    examples: [
      "It estimates how much a set of investments might lose (with a given probability), given normal market conditions, in a set time period such as a day.",
      "VaR is typically used by firms and regulators in the financial industry to gauge the amount of assets needed to cover possible losses.",
      "These definitions coincide in many cases, but may differ for certain types of loss distributions.",
      "Simulation experiments and empirical analysis show that it often outperforms established models, including GARCH and joint VaR-ES conditional-quantile approaches.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does a one-day 99% VaR of 4.5 million VND mean?",
      choices: [
        "On about 1 day in 100, the loss is expected to exceed 4.5 million",
        "The position can never lose more than 4.5 million in a day",
        "The position will lose exactly 4.5 million on 99 days in 100",
        "The average daily loss of the position is 4.5 million",
      ],
      answer: 0,
      explanationVi: "VaR là ngưỡng: vượt quá với xác suất 1%. B là ngộ nhận phổ biến nhất.",
      evidence: "It estimates how much a set of investments might lose (with a given probability), given normal market conditions, in a set time period such as a day.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: the Kelly criterion maximizes the long-term growth rate of wealth.",
      answer: "true",
      explanationVi: "Tối đa hoá kỳ vọng log của tài sản = tốc độ tăng trưởng hình học dài hạn.",
      evidence: "which is equivalent to maximizing the long-term expected geometric growth rate",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Value at risk",
      level: "B2",
      source: wiki("Value at risk", "Value_at_risk", 1375554220),
      text: `Value at risk (VaR) is a measure of the risk of loss of investment/capital. It estimates how much a set of investments might lose (with a given probability), given normal market conditions, in a set time period such as a day. VaR is typically used by firms and regulators in the financial industry to gauge the amount of assets needed to cover possible losses.

VaR has four main uses in finance: risk management, financial control, financial reporting and computing regulatory capital. VaR is sometimes used in non-financial applications as well. However, it is a controversial risk management tool.

Important related ideas are economic capital, backtesting, stress testing, expected shortfall, and tail conditional expectation.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Which is NOT one of the four main uses of VaR in finance?",
          choices: ["Setting interest rates", "Risk management", "Financial reporting", "Computing regulatory capital"],
          answer: 0,
          explanationVi: "Bốn công dụng: quản trị rủi ro, kiểm soát tài chính, báo cáo tài chính, tính vốn theo quy định.",
          evidence: "VaR has four main uses in finance: risk management, financial control, financial reporting and computing regulatory capital.",
        },
      ],
    },
    {
      id: "r2",
      title: "Expected shortfall",
      level: "C1",
      source: wiki("Expected shortfall", "Expected_shortfall", 1388279626),
      text: `Expected shortfall (ES) is a risk measure—a concept used in the field of financial risk measurement to evaluate the market risk or credit risk of a portfolio. The "expected shortfall at q% level" is the expected return on the portfolio in the worst q% of cases. ES is an alternative to value at risk that is more sensitive to the shape of the tail of the loss distribution.

Expected shortfall is also called conditional value at risk (CVaR), average value at risk (AVaR), tail value at risk (TVaR), conditional tail expectation (CTE), expected tail loss (ETL), and superquantile. These names are often used interchangeably, although several definitions exist in the literature. These definitions coincide in many cases, but may differ for certain types of loss distributions.`,
      guided: [
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "How does expected shortfall differ from value at risk?",
          choices: [
            "It is more sensitive to the shape of the tail of losses",
            "It ignores the worst cases and uses only typical days",
            "It can only be applied to credit risk, not market risk",
            "It always gives exactly the same number as VaR",
          ],
          answer: 0,
          explanationVi: "ES nhìn vào trung bình của phần đuôi → nhạy với hình dạng đuôi. D sai — bài nói định nghĩa 'may differ'.",
          evidence: "ES is an alternative to value at risk that is more sensitive to the shape of the tail of the loss distribution.",
        },
      ],
    },
    {
      id: "r3",
      title: "Kelly criterion",
      level: "C1",
      source: wiki("Kelly criterion", "Kelly_criterion", 1386768949),
      text: `In finance, the Kelly criterion (or Kelly strategy or Kelly bet) is a formula for risk allocation with the sizing a sequence of bets by maximizing the long-term expected value of the logarithm of wealth, which is equivalent to maximizing the long-term expected geometric growth rate. John Larry Kelly Jr., a researcher at Bell Labs, described the criterion in 1956.

The practical use of the formula has been demonstrated for gambling, and the same idea was used to explain diversification in investment management. In the 2000s, Kelly-style analysis became a part of mainstream investment theory, and the claim has been made that well-known, successful investors—including Warren Buffett and Bill Gross—use Kelly methods (also see intertemporal portfolio choice). It is also the standard replacement of statistical power in anytime-valid statistical tests and confidence intervals, based on e-values and e-processes.`,
      guided: [
        {
          id: "g3",
          type: "true-false-not-given",
          prompt: "It has been proven that Warren Buffett uses Kelly methods.",
          answer: "false",
          explanationVi: "Bài chỉ nói 'the claim has been made' — một tuyên bố, không phải bằng chứng. Bẫy rào đón.",
          evidence: "the claim has been made that well-known, successful investors—including Warren Buffett and Bill Gross—use Kelly methods",
        },
      ],
    },
    {
      id: "r4",
      title: "Risk management",
      level: "C1",
      source: wiki("Risk management", "Risk_management", 1380056610, "; trích đoạn 1 và 3"),
      text: `Risk management is the identification, evaluation, and prioritization of risks, followed by the minimization, monitoring, and control of the impact or probability of those risks occurring. Risks can come from various sources (i.e., threats), including uncertainty in international markets, political instability, dangers of project failures (at any phase in design, development, production, or sustaining of life-cycles), legal liabilities, credit risk, accidents, natural causes and disasters, deliberate attack from an adversary, or events of uncertain or unpredictable root-cause. Retail traders also apply risk management by using fixed percentage position sizing and risk-to-reward frameworks to avoid large drawdowns and support consistent decision-making under pressure.

Strategies to manage threats (uncertainties with negative consequences) typically include avoiding the threat, reducing the negative effect or probability of the threat, transferring all or part of the threat to another party, and even retaining some or all of the potential or actual consequences of a particular threat. The opposite of these strategies can be used to respond to opportunities (uncertain future states with benefits).`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "How do retail traders apply risk management, according to the text?",
          choices: [
            "Fixed percentage position sizing and risk-to-reward frameworks",
            "Transferring all of their trading risk to their broker",
            "Avoiding every market that shows any political instability",
            "Doubling their position after each losing trade",
          ],
          answer: 0,
          explanationVi: "Định cỡ vị thế theo phần trăm cố định + khung rủi ro/lợi nhuận. D là cách 'martingale' — ngược lại.",
          evidence: "Retail traders also apply risk management by using fixed percentage position sizing and risk-to-reward frameworks to avoid large drawdowns",
        },
      ],
    },
    {
      id: "r5",
      title: "Quantile-based VaR and ES forecasting (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2603.02357",
        title: "Quantile-based modeling of scale dynamics in financial returns for Value-at-Risk and Expected Shortfall forecasting — arXiv:2603.02357",
        author: "Xiaochun Liu, Richard Luger",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn văn abstract.",
      },
      text: `We introduce a semiparametric approach for forecasting Value-at-Risk (VaR) and Expected Shortfall (ES) by modeling the conditional scale of financial returns, defined as the difference between two specified quantiles, via restricted quantile regression. Focusing on downside risk, VaR is derived from the left-tail quantile of rescaled returns, and ES is approximated by averaging quantiles below the VaR level. The method delivers robust, distribution-free estimates of extreme losses and captures skewness, heavy tails, and leverage effects. Simulation experiments and empirical analysis show that it often outperforms established models, including GARCH and joint VaR-ES conditional-quantile approaches. An application to daily returns on major international stock indices, spanning the COVID-19 period, highlights its effectiveness in capturing risk dynamics.`,
      guided: [
        {
          id: "g5",
          type: "true-false-not-given",
          prompt: "The new method always outperforms GARCH models.",
          answer: "false",
          explanationVi: "'often outperforms' — thường, không phải luôn luôn.",
          evidence: "Simulation experiments and empirical analysis show that it often outperforms established models, including GARCH and joint VaR-ES conditional-quantile approaches.",
        },
        {
          id: "g6",
          type: "multiple-choice",
          prompt: "How is ES approximated in this method?",
          choices: [
            "By averaging quantiles below the VaR level",
            "By taking the single worst loss in the sample",
            "By doubling the VaR at the same confidence level",
            "By fitting a normal distribution to all returns",
          ],
          answer: 0,
          explanationVi: "ES ≈ trung bình các phân vị dưới mức VaR.",
          evidence: "ES is approximated by averaging quantiles below the VaR level",
        },
      ],
    },
    {
      id: "r6",
      title: "Estimation risk in Kelly investing (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2508.18868",
        title: "Tackling estimation risk in Kelly investing using options — arXiv:2508.18868",
        author: "Fabrizio Lillo, Piero Mazzarisi, Ioanna-Yvonni Tsaknaki",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn văn abstract.",
      },
      text: `The Kelly criterion provides a general framework for optimizing the growth rate of an investment portfolio over time by maximizing the expected logarithmic utility of wealth. However, the optimality condition of the Kelly criterion is highly sensitive to accurate estimates of the probabilities and investment payoffs. Estimation risk can lead to greatly suboptimal portfolios. In a simple binomial model, we show that the introduction of a European option in the Kelly framework can be used to construct a class of growth optimal portfolios that are robust to estimation risk.`,
      guided: [
        {
          id: "g7",
          type: "multiple-choice",
          prompt: "What makes the Kelly criterion fragile in practice, according to the abstract?",
          choices: [
            "It is highly sensitive to estimates of probabilities and payoffs",
            "It ignores the growth rate of the portfolio over time",
            "It can only be applied to European options",
            "It requires a normal distribution of all returns",
          ],
          answer: 0,
          explanationVi: "Rất nhạy với sai số ước lượng xác suất và payoff → lý do dùng nửa Kelly.",
          evidence: "However, the optimality condition of the Kelly criterion is highly sensitive to accurate estimates of the probabilities and investment payoffs.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## VaR và ES

| | VaR$_{\\alpha}$ | ES$_{\\alpha}$ |
|---|---|---|
| Câu hỏi | lỗ vượt ngưỡng nào với xác suất $1-\\alpha$? | **nếu** đã vượt, lỗ trung bình bao nhiêu? |
| Nhìn đuôi | một điểm (phân vị) | toàn bộ đuôi |
| Cộng gộp danh mục | có thể vi phạm tính "đa dạng hoá giảm rủi ro" | luôn thoả (coherent) |

**Ví dụ có lời giải 1 (tham số, chuẩn).** 1 hợp đồng VN30F giá trị danh nghĩa 130 triệu đồng (bài 49), độ lệch chuẩn ngày 1.5%:
- VaR 99% 1 ngày $= 2.326 \\times 1.5\\% \\times 130 \\approx 4.54$ triệu.
- ES 99% $= \\sigma \\cdot \\varphi(2.326)/0.01 = 1.5\\% \\times 2.665 \\times 130 \\approx 5.20$ triệu.
- Ở mức 95%: VaR ≈ 3.21 triệu, ES ≈ 4.02 triệu.
Với đuôi dày thực tế, phân phối chuẩn **đánh giá thấp** cả hai — dùng VaR lịch sử, phân phối $t$ hoặc GARCH (bài 48).

**VaR lịch sử.** 500 ngày lợi suất → VaR 99% là khoản lỗ lớn thứ 5. Đơn giản, không giả định phân phối, nhưng chỉ "biết" những gì đã xảy ra.

**Backtest VaR.** Với VaR 99% trên 250 ngày, kỳ vọng ≈ 2.5 lần vượt ngưỡng; 8 lần trở lên là dấu hiệu mô hình đánh giá thấp rủi ro.

## Kelly: cược bao nhiêu

**Ví dụ có lời giải 2 (cược nhị phân).** Thắng với xác suất $p = 0.55$, tỷ lệ thắng/thua $b = 1$: $f^* = p - \\frac{1-p}{b} = 0.55 - 0.45 = 10\\%$ vốn mỗi lần.

**Ví dụ có lời giải 3 (liên tục).** Lợi suất vượt trội kỳ vọng $\\mu = 8\\%$/năm, $\\sigma = 20\\%$: $f^* = \\mu/\\sigma^2 = 0.08/0.04 = 2$ (đòn bẩy 2 lần), tốc độ tăng trưởng vượt trội $\\mu^2/(2\\sigma^2) = 8\\%$/năm.

Vì $\\mu$ ước lượng **rất nhiễu** (bài 57), Kelly đầy đủ dễ cược quá tay; thực tế dùng **nửa Kelly**: mất khoảng 1/4 tăng trưởng nhưng giảm một nửa biến động.

## Định cỡ theo mục tiêu biến động

$$\\text{số hợp đồng} = \\frac{\\sigma_{\\text{mục tiêu}}}{\\hat\\sigma_{\\text{dự báo}}} \\times \\text{vị thế cơ sở}$$
Mục tiêu 15%/năm, GARCH dự báo 30% → giảm còn một nửa.

\`\`\`python
import numpy as np
from scipy.stats import norm
rng = np.random.default_rng(4)
r = rng.standard_t(df=4, size=1000) * 0.015 / np.sqrt(2)   # lợi suất ngày đuôi dày, sd ≈ 1.5%
notional = 130e6
var_hist = -np.quantile(r, 0.01) * notional
es_hist = -r[r <= np.quantile(r, 0.01)].mean() * notional
var_norm = norm.ppf(0.99) * r.std() * notional
print(f"VaR hist {var_hist/1e6:.2f}m  ES hist {es_hist/1e6:.2f}m  VaR normal {var_norm/1e6:.2f}m")
mu, sig = 0.08, 0.20
print("Kelly:", mu / sig**2, " half Kelly:", mu / sig**2 / 2)
\`\`\`

## Liên hệ dự án VN30F

Bộ quy tắc tối thiểu: (1) giới hạn lỗ ngày theo ES, không chỉ VaR; (2) định cỡ theo biến động dự báo; (3) không vượt nửa Kelly tính từ ước lượng **ngoài mẫu**; (4) dừng giao dịch khi drawdown vượt ngưỡng đặt trước. Ghi các con số này vào kế hoạch **trước** khi chạy thật.`,
    en: `## VaR and ES

| | VaR$_{\\alpha}$ | ES$_{\\alpha}$ |
|---|---|---|
| Question | which loss is exceeded with probability $1-\\alpha$? | **if** it is exceeded, what is the average loss? |
| Tail view | one point (a quantile) | the whole tail |
| Portfolio aggregation | can violate "diversification reduces risk" | always satisfies it (coherent) |

**Worked example 1 (parametric, normal).** One VN30F contract with a notional value of 130 million VND (lesson 49) and a daily standard deviation of 1.5%:
- 1-day 99% VaR $= 2.326 \\times 1.5\\% \\times 130 \\approx 4.54$ million.
- 99% ES $= \\sigma \\cdot \\varphi(2.326)/0.01 = 1.5\\% \\times 2.665 \\times 130 \\approx 5.20$ million.
- At 95%: VaR ≈ 3.21 million, ES ≈ 4.02 million.
With the fat tails seen in practice, the normal distribution **understates** both — use historical VaR, a $t$ distribution or GARCH (lesson 48).

**Historical VaR.** 500 days of returns → the 99% VaR is the 5th largest loss. Simple and distribution-free, but it only "knows" what has already happened.

**Backtesting VaR.** With a 99% VaR over 250 days, about 2.5 exceedances are expected; 8 or more suggests the model understates risk.

## Kelly: how much to bet

**Worked example 2 (binary bet).** Win probability $p = 0.55$, win/loss ratio $b = 1$: $f^* = p - \\frac{1-p}{b} = 0.55 - 0.45 = 10\\%$ of capital per bet.

**Worked example 3 (continuous).** Expected excess return $\\mu = 8\\%$ per year, $\\sigma = 20\\%$: $f^* = \\mu/\\sigma^2 = 0.08/0.04 = 2$ (2× leverage), excess growth rate $\\mu^2/(2\\sigma^2) = 8\\%$ per year.

Because $\\mu$ is estimated **very noisily** (lesson 57), full Kelly easily over-bets; in practice traders use **half Kelly**: it gives up about a quarter of the growth but halves the volatility.

## Volatility-target sizing

$$\\text{contracts} = \\frac{\\sigma_{\\text{target}}}{\\hat\\sigma_{\\text{forecast}}} \\times \\text{base position}$$
Target 15% per year, GARCH forecast 30% → cut to half.

\`\`\`python
import numpy as np
from scipy.stats import norm
rng = np.random.default_rng(4)
r = rng.standard_t(df=4, size=1000) * 0.015 / np.sqrt(2)   # fat-tailed daily returns, sd ≈ 1.5%
notional = 130e6
var_hist = -np.quantile(r, 0.01) * notional
es_hist = -r[r <= np.quantile(r, 0.01)].mean() * notional
var_norm = norm.ppf(0.99) * r.std() * notional
print(f"VaR hist {var_hist/1e6:.2f}m  ES hist {es_hist/1e6:.2f}m  VaR normal {var_norm/1e6:.2f}m")
mu, sig = 0.08, 0.20
print("Kelly:", mu / sig**2, " half Kelly:", mu / sig**2 / 2)
\`\`\`

## Link to the VN30F project

A minimum rule set: (1) a daily loss limit based on ES, not only VaR; (2) size positions by forecast volatility; (3) never exceed half Kelly computed from **out-of-sample** estimates; (4) stop trading when the drawdown passes a preset limit. Write these numbers into the plan **before** going live.`,
  },
  quiz: [
    {
      id: "q1",
      type: "true-false-not-given",
      prompt: "VaR is described as an uncontroversial risk management tool.",
      answer: "false",
      explanationVi: "'it is a controversial risk management tool'.",
      evidence: "However, it is a controversial risk management tool.",
    },
    {
      id: "q2",
      type: "multiple-choice",
      prompt: "What is the 'expected shortfall at q% level'?",
      choices: [
        "The expected return on the portfolio in the worst q% of cases",
        "The largest single loss observed over the last q days",
        "The probability that losses exceed the VaR by q percent",
        "The average return on the portfolio in the best q% of cases",
      ],
      answer: 0,
      explanationVi: "Lợi suất kỳ vọng trong q% trường hợp xấu nhất.",
      evidence: "The \"expected shortfall at q% level\" is the expected return on the portfolio in the worst q% of cases.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "John Larry Kelly Jr., a researcher at Bell ____, described the criterion in 1956.",
      answer: "Labs",
      accept: ["Laboratories"],
      explanationVi: "Bell Labs, 1956.",
      evidence: "John Larry Kelly Jr., a researcher at Bell Labs, described the criterion in 1956.",
    },
    {
      id: "q4",
      type: "multiple-choice",
      prompt: "Which strategy to manage threats is NOT listed?",
      choices: [
        "Ignoring the threat until it disappears",
        "Avoiding the threat altogether",
        "Transferring the threat to another party",
        "Retaining some of the consequences",
      ],
      answer: 0,
      explanationVi: "Bốn chiến lược: tránh, giảm, chuyển giao, chấp nhận giữ lại.",
      evidence: "Strategies to manage threats (uncertainties with negative consequences) typically include avoiding the threat, reducing the negative effect or probability of the threat, transferring all or part of the threat to another party, and even retaining some or all of the potential or actual consequences of a particular threat.",
    },
    {
      id: "q5",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "value at risk", definition: "a loss threshold exceeded with a given small probability" },
        { term: "expected shortfall", definition: "the average loss in the worst cases beyond VaR" },
        { term: "Kelly criterion", definition: "a bet size that maximizes long-run log wealth" },
      ],
      explanationVi: "Ba công cụ chính của bài.",
      evidence: "Expected shortfall (ES) is a risk measure—a concept used in the field of financial risk measurement to evaluate the market risk or credit risk of a portfolio.",
    },
    {
      id: "q6",
      type: "true-false-not-given",
      prompt: "All definitions of expected shortfall give the same value for every loss distribution.",
      answer: "false",
      explanationVi: "Trùng nhau 'in many cases' nhưng 'may differ' với một số phân phối.",
      evidence: "These definitions coincide in many cases, but may differ for certain types of loss distributions.",
    },
    {
      id: "q7",
      type: "multiple-choice",
      prompt: "Which features of returns does the quantile-based method capture?",
      choices: [
        "Skewness, heavy tails and leverage effects",
        "Seasonality, trends and calendar effects",
        "Liquidity, spreads and market depth",
        "Momentum, value and size premia",
      ],
      answer: 0,
      explanationVi: "Độ lệch, đuôi dày, hiệu ứng đòn bẩy.",
      evidence: "The method delivers robust, distribution-free estimates of extreme losses and captures skewness, heavy tails, and leverage effects.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain why a VN30F trader should use expected shortfall and half Kelly rather than VaR and full Kelly alone.",
      answer:
        "VaR only gives a threshold and says nothing about how large losses are once it is exceeded, while expected shortfall averages the whole tail and is more sensitive to fat tails. Full Kelly depends on an expected return that is estimated with a lot of noise, so half Kelly keeps most of the growth while cutting the risk of over-betting and large drawdowns.",
      explanationVi: "Đủ ý: ES nhìn cả đuôi; Kelly nhạy với sai số ước lượng → nửa Kelly.",
      evidence: "ES is an alternative to value at risk that is more sensitive to the shape of the tail of the loss distribution.",
    },
  ],
  glossary: [
    {
      id: "value-at-risk",
      term: "value at risk",
      pos: "noun",
      definitionEn: "A loss level that is exceeded only with a given small probability over a set period.",
      meaningVi: "giá trị chịu rủi ro (VaR)",
      exampleSentence: "Value at risk (VaR) is a measure of the risk of loss of investment/capital.",
      kind: "technical",
    },
    {
      id: "regulatory-capital",
      term: "regulatory capital",
      pos: "noun",
      definitionEn: "Capital that regulators require a firm to hold against losses.",
      meaningVi: "vốn theo quy định",
      exampleSentence: "VaR has four main uses in finance: risk management, financial control, financial reporting and computing regulatory capital.",
      kind: "technical",
    },
    {
      id: "stress-testing",
      term: "stress testing",
      pos: "noun",
      definitionEn: "Checking how a portfolio would perform in extreme scenarios.",
      meaningVi: "kiểm tra sức chịu đựng",
      exampleSentence: "Important related ideas are economic capital, backtesting, stress testing, expected shortfall, and tail conditional expectation.",
      kind: "technical",
    },
    {
      id: "expected-shortfall",
      term: "expected shortfall",
      pos: "noun",
      definitionEn: "The average loss in the worst cases beyond the VaR level.",
      meaningVi: "tổn thất kỳ vọng vượt ngưỡng (ES)",
      exampleSentence:
        "Expected shortfall is also called conditional value at risk (CVaR), average value at risk (AVaR), tail value at risk (TVaR), conditional tail expectation (CTE), expected tail loss (ETL), and superquantile.",
      kind: "technical",
    },
    {
      id: "loss-distribution",
      term: "loss distribution",
      pos: "noun",
      definitionEn: "The probability distribution of possible losses.",
      meaningVi: "phân phối tổn thất",
      exampleSentence: "ES is an alternative to value at risk that is more sensitive to the shape of the tail of the loss distribution.",
      kind: "technical",
    },
    {
      id: "kelly-criterion",
      term: "Kelly criterion",
      pos: "noun",
      definitionEn: "A rule for sizing bets to maximize long-run growth of wealth.",
      meaningVi: "tiêu chuẩn Kelly",
      exampleSentence:
        "In finance, the Kelly criterion (or Kelly strategy or Kelly bet) is a formula for risk allocation with the sizing a sequence of bets by maximizing the long-term expected value of the logarithm of wealth, which is equivalent to maximizing the long-term expected geometric growth rate.",
      kind: "technical",
    },
    {
      id: "geometric-growth-rate",
      term: "geometric growth rate",
      pos: "noun",
      definitionEn: "The compound average rate at which wealth grows.",
      meaningVi: "tốc độ tăng trưởng hình học",
      exampleSentence:
        "In finance, the Kelly criterion (or Kelly strategy or Kelly bet) is a formula for risk allocation with the sizing a sequence of bets by maximizing the long-term expected value of the logarithm of wealth, which is equivalent to maximizing the long-term expected geometric growth rate.",
      kind: "technical",
    },
    {
      id: "position-sizing",
      term: "position sizing",
      pos: "noun",
      definitionEn: "Deciding how large each trade or holding should be.",
      meaningVi: "định cỡ vị thế",
      exampleSentence:
        "Retail traders also apply risk management by using fixed percentage position sizing and risk-to-reward frameworks to avoid large drawdowns and support consistent decision-making under pressure.",
      kind: "technical",
    },
    {
      id: "downside-risk",
      term: "downside risk",
      pos: "noun",
      definitionEn: "The risk of losses, as opposed to overall variability.",
      meaningVi: "rủi ro giảm giá",
      exampleSentence:
        "Focusing on downside risk, VaR is derived from the left-tail quantile of rescaled returns, and ES is approximated by averaging quantiles below the VaR level.",
      kind: "technical",
    },
    {
      id: "semiparametric",
      term: "semiparametric",
      pos: "adjective",
      definitionEn: "Combining a parametric part with a part that makes no distribution assumption.",
      meaningVi: "bán tham số",
      exampleSentence:
        "We introduce a semiparametric approach for forecasting Value-at-Risk (VaR) and Expected Shortfall (ES) by modeling the conditional scale of financial returns, defined as the difference between two specified quantiles, via restricted quantile regression.",
      kind: "technical",
    },
  ],
};
