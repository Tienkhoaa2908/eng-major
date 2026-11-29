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

export const lesson41: Lesson = {
  id: "capm-factor-models",
  number: 41,
  moduleId: "m7",
  title: { en: "CAPM and factor models", vi: "CAPM và mô hình nhân tố" },
  readingSkill: "Đọc bảng kết quả",
  objectivesVi: [
    "Tính lợi suất yêu cầu theo CAPM và alpha của Jensen.",
    "Giải thích beta như tỉ lệ phòng hộ và thước đo rủi ro hệ thống.",
    "Mô tả mô hình ba nhân tố Fama–French và nhân tố momentum của Carhart.",
    "Đọc bảng kết quả hồi quy nhân tố: hệ số, t-stat, R² hiệu chỉnh, alpha có ý nghĩa hay không.",
  ],
  prerequisites: ["linear-regression", "hypothesis-testing", "portfolio-theory"],
  readingSkillDetail: {
    explanationVi: `Bài 31 đã đọc bảng kết quả mô hình. Paper tài chính thì đầy **bảng hồi quy nhân tố**. Ba câu hỏi khi đọc:

1. **Hệ số nào có ý nghĩa?** Nhìn t-stat: $|t| > 2$ ≈ có ý nghĩa ở mức 5% (bài 5). Văn bản diễn đạt: *"are still significant"*, *"has a strong explanatory ability"*.
2. **Mô hình giải thích được bao nhiêu?** R² (hiệu chỉnh): *"able to capture most of the variation … adjusted R-squared greater than 0.88"*.
3. **Còn alpha không?** Hệ số chặn có ý nghĩa → có lợi nhuận không giải thích được bởi nhân tố.

| Cụm từ trong paper | Ý nghĩa với bảng |
|---|---|
| X is still significant in many portfolios | t-stat của X lớn ở nhiều hàng |
| has a better ability to explain | R² cao hơn / alpha nhỏ hơn |
| consistent with the results of the GRS test | kiểm định đồng thời cho tất cả alpha |
| failing numerous empirical tests | dự đoán của mô hình bị bác bỏ trong dữ liệu |

Mẹo: đừng chỉ đọc chữ — đối chiếu mỗi khẳng định với **cột và hàng cụ thể** của bảng.`,
    examples: [
      "It found that the HML and the CMA are still significant in many portfolios, indicating that they have a strong explanatory ability, which is also consistent with the results of GRS test.",
      "All these show that the five-factor model has a better ability to explain the excess return rate.",
      "Despite its failing numerous empirical tests, and the existence of more modern approaches to asset pricing and portfolio selection (such as arbitrage pricing theory and Merton's portfolio problem), the CAPM still remains popular due to its simplicity and utility in a variety of situations.",
      "An alpha of 1% means the investment's return on investment over a selected period of time was 1% better than the market during that same period; a negative alpha means the investment underperformed the market.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: according to the CAPM, which kind of risk should be rewarded with a higher expected return?",
      choices: [
        "Market (systematic) risk, measured by beta",
        "Company-specific risk that can be diversified",
        "The risk of a single bad news day",
        "The risk of making a trading mistake",
      ],
      answer: 0,
      explanationVi: "Chỉ rủi ro không đa dạng hoá được (beta) mới được \"trả công\".",
      evidence: "The model takes into account the asset's sensitivity to non-diversifiable risk (also known as systematic risk or market risk), often represented by the quantity beta (β) in the financial industry",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: most traditional funds have historically beaten the market after fees.",
      answer: "false",
      explanationVi: "Phần lớn quỹ truyền thống có alpha âm → tiền chảy sang quỹ chỉ số.",
      evidence: "Historically, the vast majority of traditional funds have had negative alphas, which has led to a flight of capital to index funds and non-traditional hedge funds.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Capital asset pricing model",
      level: "C1",
      source: wiki("Capital asset pricing model", "Capital_asset_pricing_model", 1388125523),
      text: `In finance, the capital asset pricing model (CAPM) is a model used to determine a theoretically appropriate required rate of return of an asset, to make decisions about adding assets to a well-diversified portfolio. The model takes into account the asset's sensitivity to non-diversifiable risk (also known as systematic risk or market risk), often represented by the quantity beta (β) in the financial industry, as well as the expected return of the market and the expected return of a theoretical risk-free asset.

CAPM assumes a particular form of utility functions (in which only first and second moments matter, that is risk is measured by variance, for example a quadratic utility) or alternatively asset returns whose probability distributions are completely described by the first two moments (for example, the normal distribution) and zero transaction costs (necessary for diversification to get rid of all idiosyncratic risk). Under these conditions, CAPM shows that the cost of equity capital is determined only by beta.

Independently developed by various researchers in the 1960s, CAPM's conceptualization was largely credited to William Sharpe and his contemporary Jack Treynor. Sharpe was later awarded the Nobel Prize in Economic Sciences in 1990 for being "the leading figure" in its development. Despite its failing numerous empirical tests, and the existence of more modern approaches to asset pricing and portfolio selection (such as arbitrage pricing theory and Merton's portfolio problem), the CAPM still remains popular due to its simplicity and utility in a variety of situations.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Why does the CAPM remain popular despite failing many empirical tests?",
          choices: [
            "Because of its simplicity and usefulness",
            "Because it has passed every recent test",
            "Because no newer models have been proposed",
            "Because it was the first model to use beta",
          ],
          answer: 0,
          explanationVi: "\"due to its simplicity and utility\". C sai vì bài nêu APT và Merton là cách tiếp cận mới hơn.",
          evidence: "the CAPM still remains popular due to its simplicity and utility in a variety of situations",
        },
      ],
    },
    {
      id: "r2",
      title: "Beta (finance)",
      level: "C1",
      source: wiki("Beta (finance)", "Beta_(finance)", 1382103567, "; trích hai đoạn đầu"),
      text: `In finance, the beta (β or market beta or beta coefficient) is a statistic that measures the expected increase or decrease of an individual stock price in proportion to movements of the stock market as a whole. Beta can be used to indicate the contribution of an individual asset to the market risk of a portfolio when it is added in small quantity. It refers to an asset's non-diversifiable risk, systematic risk, or market risk. Beta is not a measure of idiosyncratic risk.

Beta is the hedge ratio of an investment with respect to the stock market. For example, to hedge out the market-risk of a stock with a market beta of 2.0, an investor would short $2,000 in the stock market for every $1,000 invested in the stock. Thus insured, movements of the overall stock market no longer influence the combined position on average. Beta measures the contribution of an individual investment to the risk of the market portfolio that was not reduced by diversification. It does not measure the risk when an investment is held on a stand-alone basis.`,
      guided: [
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "To hedge a $1,000 position in a stock with beta 2.0, how much of the market should be sold short?",
          choices: ["$2,000", "$1,000", "$500", "$4,000"],
          answer: 0,
          explanationVi: "Beta = tỉ lệ phòng hộ: 2.0 × $1 000 = $2 000.",
          evidence: "an investor would short $2,000 in the stock market for every $1,000 invested in the stock",
        },
      ],
    },
    {
      id: "r3",
      title: "Fama–French three-factor model",
      level: "B2",
      source: wiki("Fama–French three-factor model", "Fama%E2%80%93French_three-factor_model", 1375136758),
      text: `In asset pricing and portfolio management, the Fama–French three-factor model is a statistical model designed in 1992 by Eugene Fama and Kenneth French to describe stock returns. Fama and French were colleagues at the University of Chicago Booth School of Business, where Fama still works. In 2013, Fama shared the Nobel Memorial Prize in Economic Sciences for his empirical analysis of asset prices. The three factors are:
Market excess return,
Outperformance of small versus big companies, and
Outperformance of high book/market versus low book/market companies
There is academic debate about the last two factors.`,
      guided: [
        {
          id: "g3",
          type: "true-false-not-given",
          prompt: "All three Fama–French factors are accepted without academic debate.",
          answer: "false",
          explanationVi: "Còn tranh luận về hai nhân tố cuối (quy mô, giá trị).",
          evidence: "There is academic debate about the last two factors.",
        },
      ],
    },
    {
      id: "r4",
      title: "Alpha (finance)",
      level: "C1",
      source: wiki("Alpha (finance)", "Alpha_(finance)", 1353998271),
      text: `Alpha is a measure of the active return on an investment, the performance of that investment compared with a suitable market index. An alpha of 1% means the investment's return on investment over a selected period of time was 1% better than the market during that same period; a negative alpha means the investment underperformed the market.

Alpha, along with beta, is one of two key coefficients in the capital asset pricing model used in modern portfolio theory and is closely related to other important quantities such as standard deviation, R-squared and the Sharpe ratio.

In modern financial markets, where index funds are widely available for purchase, alpha is commonly used to judge the performance of mutual funds and similar investments. As these funds include various fees normally expressed in percent terms, the fund has to maintain an alpha greater than its fees in order to provide positive gains compared with an index fund. Historically, the vast majority of traditional funds have had negative alphas, which has led to a flight of capital to index funds and non-traditional hedge funds.

It is also possible to analyze a portfolio of investments and calculate a theoretical performance, most commonly using the capital asset pricing model (CAPM). Returns on that portfolio can be compared with the theoretical returns, in which case the measure is known as Jensen's alpha. This is useful for non-traditional or highly focused funds, where a single stock index might not be representative of the investment's holdings.`,
      guided: [
        {
          id: "g4",
          type: "cloze",
          prompt: "To beat an index fund, a fund has to maintain an alpha greater than its ____.",
          answer: "fees",
          accept: ["fee"],
          explanationVi: "Alpha phải lớn hơn phí thì nhà đầu tư mới được lợi so với quỹ chỉ số.",
          evidence: "the fund has to maintain an alpha greater than its fees in order to provide positive gains compared with an index fund",
        },
      ],
    },
    {
      id: "r5",
      title: "The five-factor model in China's A-share market (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2112.03170",
        title: "A revised comparison between FF five-factor model and three-factor model,based on China's A-share market — arXiv:2112.03170",
        author: "Zhijing Zhang, Yue Yu, Qinghua Ma, Haixiang Yao",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 1–5 của abstract.",
      },
      text: `In allusion to some contradicting results in existing research, this paper selects China's latest stock data from 2005 to 2020 for empirical analysis. By choosing this periods' data, we avoid the periods of China's significant stock market reforms to reduce the impact of the government's policy on the factor effect. In this paper, the redundant factors (HML, CMA) are orthogonalized, and the regression analysis of 5*5 portfolio of Size-B/M and Size-Inv is carried out with these two orthogonalized factors. It found that the HML and the CMA are still significant in many portfolios, indicating that they have a strong explanatory ability, which is also consistent with the results of GRS test. All these show that the five-factor model has a better ability to explain the excess return rate.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "Why did the authors choose data from 2005 to 2020?",
          choices: [
            "To avoid periods of major market reforms in China",
            "Because no Chinese data exist before 2005",
            "To include the effects of government policy changes",
            "Because the five-factor model was created in 2005",
          ],
          answer: 0,
          explanationVi: "Tránh giai đoạn cải cách lớn để giảm ảnh hưởng chính sách. C là bẫy đảo ý.",
          evidence: "By choosing this periods' data, we avoid the periods of China's significant stock market reforms to reduce the impact of the government's policy on the factor effect.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## CAPM

$$E[R_i] = r_f + \\beta_i\\,(E[R_m] - r_f), \\qquad \\beta_i = \\frac{\\operatorname{Cov}(R_i, R_m)}{\\operatorname{Var}(R_m)}$$

**Ví dụ có lời giải 1.** $r_f = 4\\%$, $E[R_m] = 10\\%$, $\\beta = 1.3$: lợi suất yêu cầu $= 4\\% + 1.3 \\times 6\\% = 11.8\\%$. Nếu cổ phiếu thực tế đạt $14\\%$: **alpha của Jensen** $= 14\\% - 11.8\\% = 2.2\\%$.

## Mô hình nhân tố

$$R_i - r_f = \\alpha_i + \\beta_{m}\\,\\text{MKT} + \\beta_s\\,\\text{SMB} + \\beta_h\\,\\text{HML} + (\\beta_{w}\\,\\text{MOM}) + \\varepsilon_i$$

| Nhân tố | Ý nghĩa | Danh mục mô phỏng |
|---|---|---|
| MKT | lợi suất thị trường vượt phi rủi ro | thị trường − lãi suất phi rủi ro |
| SMB | small minus big | cổ phiếu nhỏ − cổ phiếu lớn |
| HML | high minus low (B/M) | cổ phiếu giá trị − cổ phiếu tăng trưởng |
| MOM (Carhart) | momentum | thắng gần đây − thua gần đây |
| RMW, CMA (5 nhân tố) | lợi nhuận, đầu tư | lợi nhuận mạnh − yếu; đầu tư bảo thủ − mạnh tay |

## Ví dụ có lời giải 2: đọc bảng hồi quy (số liệu minh hoạ)

Hồi quy lợi suất tháng của một quỹ trên ba nhân tố Fama–French, 120 tháng:

| Hệ số | Ước lượng | t-stat |
|---|---|---|
| alpha (%/tháng) | 0.10 | 0.8 |
| MKT | 1.05 | 25.1 |
| SMB | 0.40 | 4.2 |
| HML | −0.15 | −1.3 |
| R² hiệu chỉnh | 0.82 | |

Đọc: (1) alpha $0.10\\%$/tháng nhưng $t = 0.8 < 2$ → **không có bằng chứng** quỹ tạo alpha. (2) MKT ≈ 1 → rủi ro thị trường như chỉ số. (3) SMB dương, có ý nghĩa → nghiêng về cổ phiếu nhỏ. (4) HML không có ý nghĩa. (5) 82% biến động được ba nhân tố giải thích — lợi nhuận "đẹp" của quỹ chủ yếu là **phần thưởng cho rủi ro nhân tố**, không phải tài năng.

\`\`\`python
import statsmodels.api as sm
X = sm.add_constant(factors[["MKT", "SMB", "HML"]])     # nhân tố tháng
res = sm.OLS(fund_excess, X).fit(cov_type="HAC", cov_kwds={"maxlags": 6})   # sai số chuẩn Newey–West
print(res.summary())                                     # hệ số, t-stat, R²
\`\`\`

## Liên hệ dự án VN30F

Trước khi tin một chiến lược cổ phiếu Việt Nam có alpha, hồi quy lợi suất của nó trên các nhân tố (thị trường VN-Index/VN30, quy mô, giá trị, momentum). Nếu alpha mất ý nghĩa sau khi thêm nhân tố → chiến lược chỉ là **phơi nhiễm nhân tố** có thể mua rẻ hơn. Beta với VN30 cho tỉ lệ phòng hộ bằng VN30F.`,
    en: `## The CAPM

$$E[R_i] = r_f + \\beta_i\\,(E[R_m] - r_f), \\qquad \\beta_i = \\frac{\\operatorname{Cov}(R_i, R_m)}{\\operatorname{Var}(R_m)}$$

**Worked example 1.** $r_f = 4\\%$, $E[R_m] = 10\\%$, $\\beta = 1.3$: required return $= 4\\% + 1.3 \\times 6\\% = 11.8\\%$. If the stock actually returns $14\\%$: **Jensen's alpha** $= 14\\% - 11.8\\% = 2.2\\%$.

## Factor models

$$R_i - r_f = \\alpha_i + \\beta_{m}\\,\\text{MKT} + \\beta_s\\,\\text{SMB} + \\beta_h\\,\\text{HML} + (\\beta_{w}\\,\\text{MOM}) + \\varepsilon_i$$

| Factor | Meaning | Mimicking portfolio |
|---|---|---|
| MKT | market return above the risk-free rate | market − risk-free rate |
| SMB | small minus big | small stocks − big stocks |
| HML | high minus low (B/M) | value stocks − growth stocks |
| MOM (Carhart) | momentum | recent winners − recent losers |
| RMW, CMA (five-factor) | profitability, investment | robust − weak profitability; conservative − aggressive investment |

## Worked example 2: reading a regression table (illustrative numbers)

A fund's monthly returns regressed on the three Fama–French factors, 120 months:

| Coefficient | Estimate | t-stat |
|---|---|---|
| alpha (%/month) | 0.10 | 0.8 |
| MKT | 1.05 | 25.1 |
| SMB | 0.40 | 4.2 |
| HML | −0.15 | −1.3 |
| Adjusted R² | 0.82 | |

Reading: (1) alpha is $0.10\\%$ a month but $t = 0.8 < 2$ → **no evidence** that the fund creates alpha. (2) MKT ≈ 1 → market risk like the index. (3) SMB positive and significant → tilted towards small stocks. (4) HML not significant. (5) 82% of the variation is explained by three factors — the fund's "good" returns are mostly a **reward for factor risk**, not skill.

\`\`\`python
import statsmodels.api as sm
X = sm.add_constant(factors[["MKT", "SMB", "HML"]])     # monthly factors
res = sm.OLS(fund_excess, X).fit(cov_type="HAC", cov_kwds={"maxlags": 6})   # Newey–West standard errors
print(res.summary())                                     # coefficients, t-stats, R²
\`\`\`

## Link to the VN30F project

Before believing that a Vietnamese stock strategy has alpha, regress its returns on factors (the VN-Index/VN30 market, size, value, momentum). If alpha loses significance once factors are added → the strategy is just **factor exposure** that can be bought more cheaply. The beta against the VN30 gives the hedge ratio for VN30F.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Under the CAPM's assumptions, what determines the cost of equity capital?",
      choices: ["Only beta", "Only the variance of the stock", "Beta and idiosyncratic risk", "The stock's past alpha"],
      answer: 0,
      explanationVi: "Theo CAPM, chi phí vốn cổ phần chỉ phụ thuộc beta.",
      evidence: "Under these conditions, CAPM shows that the cost of equity capital is determined only by beta.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Beta measures the risk of an investment held on a stand-alone basis.",
      answer: "false",
      explanationVi: "Beta đo đóng góp vào rủi ro danh mục thị trường, không đo rủi ro khi nắm giữ riêng lẻ.",
      evidence: "It does not measure the risk when an investment is held on a stand-alone basis.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "When a portfolio's returns are compared with CAPM theoretical returns, the measure is known as ____'s alpha.",
      answer: "Jensen",
      explanationVi: "Alpha của Jensen.",
      evidence: "the measure is known as Jensen's alpha",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each Fama–French factor with what it measures.",
      pairs: [
        { term: "market factor", definition: "market excess return" },
        { term: "size factor (SMB)", definition: "outperformance of small versus big companies" },
        { term: "value factor (HML)", definition: "outperformance of high versus low book/market companies" },
      ],
      explanationVi: "Ba nhân tố của Fama–French.",
      evidence: "Outperformance of small versus big companies, and",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "Who was the CAPM's conceptualization largely credited to?",
      choices: [
        "William Sharpe and Jack Treynor",
        "Eugene Fama and Kenneth French",
        "Harry Markowitz and James Tobin",
        "Stephen Ross and Mark Carhart",
      ],
      answer: 0,
      explanationVi: "Sharpe và Treynor (CAPM). Fama–French: ba nhân tố; Markowitz–Tobin: danh mục; Ross: APT.",
      evidence: "CAPM's conceptualization was largely credited to William Sharpe and his contemporary Jack Treynor",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What did Zhang et al. find about HML and CMA after orthogonalization?",
      choices: [
        "They are still significant in many portfolios",
        "They lose all significance in every portfolio",
        "They become identical to the market factor",
        "They contradict the results of the GRS test",
      ],
      answer: 0,
      explanationVi: "Vẫn có ý nghĩa ở nhiều danh mục, khớp với kiểm định GRS.",
      evidence: "It found that the HML and the CMA are still significant in many portfolios",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Most stocks have betas between 0 and 3.",
      answer: "not-given",
      explanationVi: "Câu này có trong bài Wikipedia gốc nhưng không nằm trong phần trích ở đây — hãy chỉ dựa vào văn bản đã đọc.",
      evidence: "Beta is the hedge ratio of an investment with respect to the stock market.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain how a factor regression can show whether a fund manager has real skill.",
      answer:
        "Regress the fund's excess returns on factor returns such as the market, size and value. If the intercept (alpha) is not significantly different from zero, the fund's returns are explained by its factor exposures rather than by skill.",
      explanationVi: "Ý chính: alpha sau khi kiểm soát nhân tố, kèm t-stat.",
      evidence: "Alpha is a measure of the active return on an investment, the performance of that investment compared with a suitable market index.",
    },
  ],
  glossary: [
    {
      id: "capm",
      term: "capital asset pricing model",
      pos: "noun",
      definitionEn: "A model where expected return equals the risk-free rate plus beta times the market risk premium.",
      meaningVi: "mô hình định giá tài sản vốn (CAPM)",
      exampleSentence:
        "In finance, the capital asset pricing model (CAPM) is a model used to determine a theoretically appropriate required rate of return of an asset, to make decisions about adding assets to a well-diversified portfolio.",
      kind: "technical",
    },
    {
      id: "required-rate-of-return",
      term: "required rate of return",
      pos: "noun",
      definitionEn: "The minimum return investors demand for holding an asset, given its risk.",
      meaningVi: "lợi suất yêu cầu",
      exampleSentence:
        "In finance, the capital asset pricing model (CAPM) is a model used to determine a theoretically appropriate required rate of return of an asset, to make decisions about adding assets to a well-diversified portfolio.",
      kind: "technical",
    },
    {
      id: "beta",
      term: "beta",
      pos: "noun",
      definitionEn: "Sensitivity of an asset's return to the market's return.",
      meaningVi: "hệ số beta",
      exampleSentence: "Beta is not a measure of idiosyncratic risk.",
      kind: "technical",
    },
    {
      id: "systematic-risk",
      term: "systematic risk",
      pos: "noun",
      definitionEn: "Market-wide risk that cannot be removed by diversification.",
      meaningVi: "rủi ro hệ thống",
      exampleSentence: "It refers to an asset's non-diversifiable risk, systematic risk, or market risk.",
      kind: "technical",
    },
    {
      id: "hedge-ratio",
      term: "hedge ratio",
      pos: "noun",
      definitionEn: "How much of a hedging instrument to hold per unit of the position being hedged.",
      meaningVi: "tỉ lệ phòng hộ",
      exampleSentence: "Beta is the hedge ratio of an investment with respect to the stock market.",
      kind: "technical",
    },
    {
      id: "alpha",
      term: "alpha",
      pos: "noun",
      definitionEn: "Return above what the risk taken (e.g. beta) would explain.",
      meaningVi: "alpha (lợi suất vượt trội)",
      exampleSentence: "Alpha is a measure of the active return on an investment, the performance of that investment compared with a suitable market index.",
      kind: "technical",
    },
    {
      id: "jensens-alpha",
      term: "Jensen's alpha",
      pos: "noun",
      definitionEn: "Actual return minus the CAPM-predicted return.",
      meaningVi: "alpha của Jensen",
      exampleSentence: "Returns on that portfolio can be compared with the theoretical returns, in which case the measure is known as Jensen's alpha.",
      kind: "technical",
    },
    {
      id: "three-factor-model",
      term: "three-factor model",
      pos: "noun",
      definitionEn: "Fama–French model using market, size and value factors.",
      meaningVi: "mô hình ba nhân tố",
      exampleSentence:
        "In asset pricing and portfolio management, the Fama–French three-factor model is a statistical model designed in 1992 by Eugene Fama and Kenneth French to describe stock returns.",
      kind: "technical",
    },
    {
      id: "underperform",
      term: "underperform",
      pos: "verb",
      definitionEn: "To do worse than a benchmark.",
      meaningVi: "kém hơn (chuẩn so sánh)",
      exampleSentence:
        "An alpha of 1% means the investment's return on investment over a selected period of time was 1% better than the market during that same period; a negative alpha means the investment underperformed the market.",
      kind: "academic",
    },
    {
      id: "orthogonalize",
      term: "orthogonalize",
      pos: "verb",
      definitionEn: "To remove the part of a variable explained by others, so they become uncorrelated.",
      meaningVi: "trực giao hoá",
      exampleSentence:
        "In this paper, the redundant factors (HML, CMA) are orthogonalized, and the regression analysis of 5*5 portfolio of Size-B/M and Size-Inv is carried out with these two orthogonalized factors.",
      kind: "technical",
    },
  ],
};
