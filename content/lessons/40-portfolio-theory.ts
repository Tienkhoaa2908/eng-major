import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";

export const lesson40: Lesson = {
  id: "portfolio-theory",
  number: 40,
  moduleId: "m7",
  title: { en: "Modern portfolio theory and diversification", vi: "Lý thuyết danh mục Markowitz, đa dạng hoá" },
  readingSkill: "Nguyên nhân – kết quả",
  objectivesVi: [
    "Tính lợi suất kỳ vọng và độ lệch chuẩn của danh mục hai tài sản; giải thích vai trò của hệ số tương quan.",
    "Tìm tỉ trọng danh mục phương sai nhỏ nhất và mô tả đường biên hiệu quả.",
    "Tính giới hạn của đa dạng hoá khi các tài sản tương quan dương với nhau.",
    "Giải thích điểm yếu lớn nhất của tối ưu trung bình–phương sai (sai số ước lượng lợi suất kỳ vọng).",
  ],
  prerequisites: ["expectation-variance", "risk-volatility", "risk-adjusted-performance"],
  readingSkillDetail: {
    explanationVi: `Bài này luyện nhận ra **lý do** đằng sau mỗi lựa chọn trong lý thuyết danh mục — văn bản hay giấu nguyên nhân trong *because, since, if … will*.

| Mẫu | Ví dụ rút gọn | Nguyên nhân → kết quả |
|---|---|---|
| **X is used …, because it is …** | variance is used as a measure of risk, because it is tractable | dễ tính → được chọn làm thước đo |
| **If A …, B will …** | If asset prices do not change in perfect synchrony, a diversified portfolio will have less variance | không cùng nhịp → giảm phương sai |
| **since A and B, C have been proposed** | since it is difficult to estimate the expected return …, risk-based methods have been proposed | khó ước lượng → phương pháp mới |
| **should not be assessed by itself, but by …** | risk should be assessed by how it contributes to a portfolio | nguyên tắc → cách đánh giá |

Mẹo: với câu có *since* ở đầu, phần sau dấu phẩy là **kết quả**. Đề thi hay hỏi "Why were risk-based methods proposed?" — trả lời bằng phần đi sau *since*.`,
    examples: [
      "The variance of return (or its transformation, the standard deviation) is used as a measure of risk, because it is tractable when assets are combined into portfolios.",
      "If asset prices do not change in perfect synchrony, a diversified portfolio will have less variance than the weighted average variance of its constituent assets, and often less volatility than the least volatile of its constituents.",
      "However, since it is difficult to estimate the expected return and the out-of-sample performance of the mean-variance portfolio is poor, risk-based portfolio construction methods focusing only on risk have been proposed, and are attracting attention mainly in practice.",
      "Its key principle is that an asset's risk and return should not be assessed by itself, but by how it contributes to a portfolio's overall risk and return.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: can a portfolio of two risky stocks be less volatile than either stock alone?",
      choices: [
        "Yes, if their prices do not move in perfect step",
        "No, a portfolio is always as risky as its riskiest stock",
        "No, a portfolio is always the average of the two risks",
        "Yes, but only if both stocks have the same volatility",
      ],
      answer: 0,
      explanationVi: "Khi tương quan < 1, danh mục có thể ít biến động hơn cả tài sản ít biến động nhất.",
      evidence: "and often less volatility than the least volatile of its constituents",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: expected returns are easy to estimate accurately from historical data.",
      answer: "false",
      explanationVi: "Lợi suất kỳ vọng rất khó ước lượng — điểm yếu chính của tối ưu trung bình–phương sai.",
      evidence: "In practice, these are rather difficult to know with any certainty.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Modern portfolio theory",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Modern_portfolio_theory",
        title: "Modern portfolio theory — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Ba đoạn đầu phần mở đầu, revision 1388209816; bỏ tham chiếu \"(see Markowitz model)\".",
      },
      text: `Modern portfolio theory (MPT), or mean-variance analysis, is a mathematical framework for assembling a portfolio of financial assets such that the expected return is maximized for a given level of risk. It is a formalization and extension of diversification in investing, the idea that owning different kinds of financial assets is less risky than owning only one type.

Its key principle is that an asset's risk and return should not be assessed by itself, but by how it contributes to a portfolio's overall risk and return. The variance of return (or its transformation, the standard deviation) is used as a measure of risk, because it is tractable when assets are combined into portfolios. Often, the historical variance and covariance of returns is used as a proxy for the forward-looking versions of these quantities, but other, more sophisticated methods are available.

25-year-old economist Harry Markowitz introduced MPT in a 1952 paper titled "Portfolio Selection", with its ideas further refined by James Tobin and simplified by graduate student William F. Sharpe, the latter under Markowitz's supervision; for these, Markowitz and Sharpe were later awarded a Nobel Memorial Prize in Economic Sciences together in 1990. Although Markowitz's paper had been described by financial historian Peter L. Bernstein as "a landmark in the history of ideas" for its foundational contribution to financial economics, MPT has received varied criticism for not adequately reflecting the reality of financial markets.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Why is variance used as the measure of risk in MPT?",
          choices: [
            "It is tractable when assets are combined into portfolios",
            "It only measures losses, not gains",
            "It can be observed directly in the future",
            "It is the same for every financial asset",
          ],
          answer: 0,
          explanationVi: "\"because it is tractable\" — phương sai của tổ hợp tính được gọn bằng ma trận hiệp phương sai.",
          evidence: "is used as a measure of risk, because it is tractable when assets are combined into portfolios",
        },
      ],
    },
    {
      id: "r2",
      title: "Diversification (finance)",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Diversification_(finance)",
        title: "Diversification (finance) — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1385420052.",
      },
      text: `In finance, diversification is the process of allocating capital in a way that reduces the exposure to any one particular asset or risk. A common path towards diversification is to reduce risk or volatility by investing in a variety of assets. If asset prices do not change in perfect synchrony, a diversified portfolio will have less variance than the weighted average variance of its constituent assets, and often less volatility than the least volatile of its constituents.

Diversification is one of two general techniques for reducing investment risk. The other is hedging.`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "Diversification is one of two general techniques for reducing investment risk; the other is ____.",
          answer: "hedging",
          explanationVi: "Đa dạng hoá và phòng hộ (bài 10, 38).",
          evidence: "Diversification is one of two general techniques for reducing investment risk. The other is hedging.",
        },
      ],
    },
    {
      id: "r3",
      title: "Expected returns and the optimizer",
      level: "C1",
      source: {
        url: "https://pyportfolioopt.readthedocs.io/en/latest/ExpectedReturns.html",
        title: "Expected Returns and Mean-Variance Optimization — PyPortfolioOpt documentation",
        author: "Robert Andrew Martin",
        license: "MIT",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích docs/ExpectedReturns.rst (đoạn đầu và khung caution, bỏ câu về Black-Litterman) và docs/MeanVariance.rst (hai câu về bài toán tối ưu kinh điển) trong repo robertmartin8/PyPortfolioOpt (MIT); bỏ ký hiệu reStructuredText, chữ đậm và tham chiếu; giữ nguyên dấu câu của nguồn.",
      },
      text: `Mean-variance optimization requires knowledge of the expected returns. In practice, these are rather difficult to know with any certainty. Thus the best we can do is to come up with estimates, for example by extrapolating historical data, This is the main flaw in mean-variance optimization – the optimization procedure is sound, and provides strong mathematical guarantees, given the correct inputs.

Supplying expected returns can do more harm than good. If predicting stock returns were as easy as calculating the mean historical return, we'd all be rich! For most use-cases, I would suggest that you focus your efforts on choosing an appropriate risk model.

For example, the classic portfolio optimization problem is to minimise risk subject to a return constraint (i.e the portfolio must return more than a certain amount). Consider a similar problem, which is to maximize return subject to a risk constraint -- now, the role of risk and return have swapped.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "What does the author call the main flaw in mean-variance optimization?",
          choices: [
            "Its inputs, especially expected returns, are hard to know",
            "Its optimization procedure is mathematically unsound",
            "It cannot handle any constraints on risk or return",
            "It always produces portfolios with only one asset",
          ],
          answer: 0,
          explanationVi: "Quy trình tối ưu thì chặt chẽ — vấn đề nằm ở đầu vào (lợi suất kỳ vọng). B là bẫy đảo ý.",
          evidence: "This is the main flaw in mean-variance optimization – the optimization procedure is sound, and provides strong mathematical guarantees, given the correct inputs.",
        },
      ],
    },
    {
      id: "r4",
      title: "Risk-based portfolios (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2202.09939",
        title: "Schrödinger Risk Diversification Portfolio — arXiv:2202.09939",
        author: "Yusuke Uchiyama, Kei Nakagawa",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 1–3 và 6 của abstract.",
      },
      text: `The mean-variance portfolio that considers the trade-off between expected return and risk has been widely used in the problem of asset allocation for multi-asset portfolios. However, since it is difficult to estimate the expected return and the out-of-sample performance of the mean-variance portfolio is poor, risk-based portfolio construction methods focusing only on risk have been proposed, and are attracting attention mainly in practice. In terms of risk, asset fluctuations that make up the portfolio are thought to have common factors behind them, and principal component analysis, which is a dimension reduction method, is applied to extract the factors. The proposed method was verified to outperform the conventional risk parity and other risk diversification portfolio constructions.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "Why have risk-based portfolio methods been proposed?",
          choices: [
            "Expected returns are hard to estimate and mean-variance portfolios do poorly out of sample",
            "Risk-based methods always give a higher expected return than any other portfolio method",
            "Principal component analysis cannot be applied at all to mean-variance portfolios of many assets",
            "Multi-asset portfolios today no longer need any form of careful asset allocation at all",
          ],
          answer: 0,
          explanationVi: "Phần sau \"since\" là nguyên nhân.",
          evidence: "since it is difficult to estimate the expected return and the out-of-sample performance of the mean-variance portfolio is poor",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Danh mục hai tài sản

$$E[R_p] = w\\mu_1 + (1-w)\\mu_2, \\qquad \\sigma_p^2 = w^2\\sigma_1^2 + (1-w)^2\\sigma_2^2 + 2w(1-w)\\rho\\,\\sigma_1\\sigma_2$$

**Ví dụ có lời giải 1.** $\\mu_1 = 10\\%$, $\\sigma_1 = 20\\%$; $\\mu_2 = 14\\%$, $\\sigma_2 = 30\\%$; $w = 0.5$.

| $\\rho$ | $\\sigma_p^2$ | $\\sigma_p$ |
|---|---|---|
| 1.0 | $0.01 + 0.0225 + 0.03 = 0.0625$ | 25.0% (trung bình cộng, không lợi gì) |
| 0.2 | $0.01 + 0.0225 + 0.006 = 0.0385$ | **19.6%** — thấp hơn cả tài sản 1 |
| −0.5 | $0.01 + 0.0225 - 0.015 = 0.0175$ | 13.2% |

Lợi suất kỳ vọng luôn là $12\\%$; chỉ rủi ro thay đổi theo $\\rho$.

## Danh mục phương sai nhỏ nhất

$$w_1^* = \\frac{\\sigma_2^2 - \\rho\\sigma_1\\sigma_2}{\\sigma_1^2 + \\sigma_2^2 - 2\\rho\\sigma_1\\sigma_2}$$

Với $\\rho = 0.2$: $w_1^* = (0.09 - 0.012)/(0.04 + 0.09 - 0.024) = 0.078/0.106 \\approx 0.736$ → $\\sigma_p \\approx 18.1\\%$. Không cần biết lợi suất kỳ vọng — vì vậy được ưa chuộng (bài đọc PyPortfolioOpt).

**Đường biên hiệu quả**: tập danh mục có lợi suất cao nhất cho mỗi mức rủi ro. Kết hợp thêm tài sản phi rủi ro → điểm tiếp tuyến có **Sharpe lớn nhất**.

## Giới hạn của đa dạng hoá

$N$ tài sản cùng biến động $\\sigma$, cùng tương quan $\\rho$, tỉ trọng đều:

$$\\sigma_p^2 = \\sigma^2\\left(\\rho + \\frac{1-\\rho}{N}\\right) \\xrightarrow{N\\to\\infty} \\rho\\,\\sigma^2$$

**Ví dụ có lời giải 2.** $\\sigma = 30\\%$, $\\rho = 0.3$: $N = 10$ → $\\sqrt{0.09 \\times 0.37} \\approx 18.2\\%$; $N \\to \\infty$ → $30\\% \\times \\sqrt{0.3} \\approx 16.4\\%$. Phần $\\rho\\sigma^2$ là **rủi ro hệ thống** — không đa dạng hoá được (bài 38).

\`\`\`python
from pypfopt import EfficientFrontier, risk_models, expected_returns
S = risk_models.CovarianceShrinkage(prices).ledoit_wolf()   # ước lượng hiệp phương sai có co rút (bài 13)
mu = expected_returns.mean_historical_return(prices)        # dễ sai nhất!
ef = EfficientFrontier(mu, S, weight_bounds=(0, 0.2))       # không bán khống, tối đa 20%/mã
w_minvol = ef.min_volatility()                               # không phụ thuộc mu
\`\`\`

## Điểm yếu

Tối ưu trung bình–phương sai "phóng đại sai số": sai lệch nhỏ trong $\\mu$ → tỉ trọng cực đoan, dồn vào vài mã. Cách khắc phục: co rút ước lượng, giới hạn tỉ trọng, danh mục chỉ dựa trên rủi ro (min-variance, risk parity), Black–Litterman.

## Liên hệ dự án VN30F

Rổ VN30 tương quan cao (nhiều ngân hàng, bất động sản) → lợi ích đa dạng hoá trong rổ có hạn; phần lớn rủi ro là hệ thống và có thể phòng hộ bằng VN30F.`,
    en: `## A two-asset portfolio

$$E[R_p] = w\\mu_1 + (1-w)\\mu_2, \\qquad \\sigma_p^2 = w^2\\sigma_1^2 + (1-w)^2\\sigma_2^2 + 2w(1-w)\\rho\\,\\sigma_1\\sigma_2$$

**Worked example 1.** $\\mu_1 = 10\\%$, $\\sigma_1 = 20\\%$; $\\mu_2 = 14\\%$, $\\sigma_2 = 30\\%$; $w = 0.5$.

| $\\rho$ | $\\sigma_p^2$ | $\\sigma_p$ |
|---|---|---|
| 1.0 | $0.01 + 0.0225 + 0.03 = 0.0625$ | 25.0% (the simple average, no benefit) |
| 0.2 | $0.01 + 0.0225 + 0.006 = 0.0385$ | **19.6%** — below even asset 1 |
| −0.5 | $0.01 + 0.0225 - 0.015 = 0.0175$ | 13.2% |

The expected return is always $12\\%$; only the risk changes with $\\rho$.

## The minimum-variance portfolio

$$w_1^* = \\frac{\\sigma_2^2 - \\rho\\sigma_1\\sigma_2}{\\sigma_1^2 + \\sigma_2^2 - 2\\rho\\sigma_1\\sigma_2}$$

With $\\rho = 0.2$: $w_1^* = (0.09 - 0.012)/(0.04 + 0.09 - 0.024) = 0.078/0.106 \\approx 0.736$ → $\\sigma_p \\approx 18.1\\%$. No expected returns are needed — which is why it is popular (the PyPortfolioOpt reading).

**The efficient frontier**: the portfolios with the highest return for each level of risk. Adding a risk-free asset → the tangency portfolio, with the **highest Sharpe ratio**.

## The limit of diversification

$N$ assets with the same volatility $\\sigma$, the same correlation $\\rho$, equal weights:

$$\\sigma_p^2 = \\sigma^2\\left(\\rho + \\frac{1-\\rho}{N}\\right) \\xrightarrow{N\\to\\infty} \\rho\\,\\sigma^2$$

**Worked example 2.** $\\sigma = 30\\%$, $\\rho = 0.3$: $N = 10$ → $\\sqrt{0.09 \\times 0.37} \\approx 18.2\\%$; $N \\to \\infty$ → $30\\% \\times \\sqrt{0.3} \\approx 16.4\\%$. The $\\rho\\sigma^2$ part is **systematic risk** — it cannot be diversified away (lesson 38).

\`\`\`python
from pypfopt import EfficientFrontier, risk_models, expected_returns
S = risk_models.CovarianceShrinkage(prices).ledoit_wolf()   # shrinkage covariance estimate (lesson 13)
mu = expected_returns.mean_historical_return(prices)        # the most error-prone input!
ef = EfficientFrontier(mu, S, weight_bounds=(0, 0.2))       # no short selling, at most 20% per stock
w_minvol = ef.min_volatility()                               # does not depend on mu
\`\`\`

## Weaknesses

Mean-variance optimization "amplifies errors": a small error in $\\mu$ → extreme weights concentrated in a few stocks. Remedies: shrinkage estimates, weight limits, risk-only portfolios (minimum variance, risk parity), Black–Litterman.

## Link to the VN30F project

The VN30 basket is highly correlated (many banks and real-estate names) → diversification within the basket is limited; most of the risk is systematic and can be hedged with VN30F.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What is another name for modern portfolio theory?",
      choices: ["Mean-variance analysis", "Risk parity analysis", "Factor analysis", "Drawdown analysis"],
      answer: 0,
      explanationVi: "MPT = mean-variance analysis.",
      evidence: "Modern portfolio theory (MPT), or mean-variance analysis, is a mathematical framework",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Markowitz introduced MPT in 1952 and later shared a Nobel Memorial Prize with Sharpe.",
      answer: "true",
      explanationVi: "Bài báo 1952; Nobel 1990 cùng Sharpe.",
      evidence: "for these, Markowitz and Sharpe were later awarded a Nobel Memorial Prize in Economic Sciences together in 1990",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "The historical variance and covariance of returns is often used as a ____ for the forward-looking versions of these quantities.",
      answer: "proxy",
      explanationVi: "Proxy = đại lượng thay thế gần đúng.",
      evidence: "Often, the historical variance and covariance of returns is used as a proxy for the forward-looking versions of these quantities",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "diversification", definition: "spreading capital to reduce exposure to any one asset" },
        { term: "hedging", definition: "the other general technique for reducing investment risk" },
        { term: "risk parity", definition: "a risk-based way of building a portfolio" },
      ],
      explanationVi: "Hai kỹ thuật giảm rủi ro và một phương pháp danh mục dựa trên rủi ro.",
      evidence: "In finance, diversification is the process of allocating capital in a way that reduces the exposure to any one particular asset or risk.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "What does the PyPortfolioOpt author suggest most users focus on?",
      choices: [
        "Choosing an appropriate risk model",
        "Supplying accurate expected returns",
        "Calculating the mean historical return",
        "Maximizing return without any constraint",
      ],
      answer: 0,
      explanationVi: "Tập trung vào mô hình rủi ro; cung cấp lợi suất kỳ vọng \"có thể hại nhiều hơn lợi\".",
      evidence: "For most use-cases, I would suggest that you focus your efforts on choosing an appropriate risk model.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What criticism has MPT received, according to Wikipedia?",
      choices: [
        "It does not adequately reflect the reality of financial markets",
        "It was never accepted by any financial economists",
        "It ignores the variance of returns completely",
        "It was introduced too late to influence finance",
      ],
      answer: 0,
      explanationVi: "Bị phê phán vì không phản ánh đầy đủ thực tế thị trường.",
      evidence: "MPT has received varied criticism for not adequately reflecting the reality of financial markets",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Uchiyama and Nakagawa's method outperformed conventional risk parity.",
      answer: "true",
      explanationVi: "Đã được kiểm chứng vượt risk parity và các cách đa dạng hoá rủi ro khác.",
      evidence: "The proposed method was verified to outperform the conventional risk parity and other risk diversification portfolio constructions.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain why diversification cannot remove all risk from a portfolio of stocks.",
      answer:
        "Stocks are positively correlated because they share common factors such as the market, so as more stocks are added the portfolio variance falls towards ρσ² rather than to zero. This remaining systematic risk can only be reduced by hedging, not by holding more stocks.",
      explanationVi: "Ý chính: tương quan dương → còn lại rủi ro hệ thống ρσ².",
      evidence: "In terms of risk, asset fluctuations that make up the portfolio are thought to have common factors behind them",
    },
  ],
  glossary: [
    {
      id: "modern-portfolio-theory",
      term: "modern portfolio theory",
      pos: "noun",
      definitionEn: "Markowitz's framework for choosing portfolios by expected return and variance.",
      meaningVi: "lý thuyết danh mục hiện đại",
      exampleSentence:
        "Modern portfolio theory (MPT), or mean-variance analysis, is a mathematical framework for assembling a portfolio of financial assets such that the expected return is maximized for a given level of risk.",
      kind: "technical",
    },
    {
      id: "diversification",
      term: "diversification",
      pos: "noun",
      definitionEn: "Spreading investments to reduce the impact of any single asset.",
      meaningVi: "đa dạng hoá",
      exampleSentence: "Diversification is one of two general techniques for reducing investment risk.",
      kind: "technical",
    },
    {
      id: "expected-return",
      term: "expected return",
      pos: "noun",
      definitionEn: "The average return an investment is predicted to earn.",
      meaningVi: "lợi suất kỳ vọng",
      exampleSentence: "Mean-variance optimization requires knowledge of the expected returns.",
      kind: "technical",
    },
    {
      id: "tractable",
      term: "tractable",
      pos: "adjective",
      definitionEn: "Easy to handle or compute.",
      meaningVi: "dễ xử lý, dễ tính toán",
      exampleSentence: "The variance of return (or its transformation, the standard deviation) is used as a measure of risk, because it is tractable when assets are combined into portfolios.",
      kind: "academic",
    },
    {
      id: "proxy",
      term: "proxy",
      pos: "noun",
      definitionEn: "A measurable quantity used in place of one that cannot be observed.",
      meaningVi: "đại lượng thay thế",
      exampleSentence:
        "Often, the historical variance and covariance of returns is used as a proxy for the forward-looking versions of these quantities, but other, more sophisticated methods are available.",
      kind: "academic",
    },
    {
      id: "synchrony",
      term: "synchrony",
      pos: "noun",
      definitionEn: "Moving or happening at exactly the same time.",
      meaningVi: "sự đồng bộ",
      exampleSentence:
        "If asset prices do not change in perfect synchrony, a diversified portfolio will have less variance than the weighted average variance of its constituent assets, and often less volatility than the least volatile of its constituents.",
      kind: "academic",
    },
    {
      id: "constituent",
      term: "constituent",
      pos: "noun",
      definitionEn: "One of the parts that make up a whole, e.g. a stock in an index.",
      meaningVi: "thành phần",
      exampleSentence:
        "If asset prices do not change in perfect synchrony, a diversified portfolio will have less variance than the weighted average variance of its constituent assets, and often less volatility than the least volatile of its constituents.",
      kind: "academic",
    },
    {
      id: "constraint",
      term: "constraint",
      pos: "noun",
      definitionEn: "A condition the solution must satisfy, such as a minimum return.",
      meaningVi: "ràng buộc",
      exampleSentence:
        "For example, the classic portfolio optimization problem is to minimise risk subject to a return constraint (i.e the portfolio must return more than a certain amount).",
      kind: "technical",
    },
    {
      id: "asset-allocation",
      term: "asset allocation",
      pos: "noun",
      definitionEn: "Dividing money between different assets or asset classes.",
      meaningVi: "phân bổ tài sản",
      exampleSentence:
        "The mean-variance portfolio that considers the trade-off between expected return and risk has been widely used in the problem of asset allocation for multi-asset portfolios.",
      kind: "technical",
    },
    {
      id: "risk-parity",
      term: "risk parity",
      pos: "noun",
      definitionEn: "A portfolio in which each asset contributes equally to total risk.",
      meaningVi: "cân bằng rủi ro",
      exampleSentence: "The proposed method was verified to outperform the conventional risk parity and other risk diversification portfolio constructions.",
      kind: "technical",
    },
  ],
};
