import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-30";

export const lesson43: Lesson = {
  id: "interest-rates-yield-curve",
  number: 43,
  moduleId: "m8",
  title: { en: "Interest rates and the yield curve", vi: "Lãi suất và đường cong lợi suất" },
  readingSkill: "Mô tả xu hướng",
  objectivesVi: [
    "Mô tả các dạng đường cong lợi suất (dốc lên, phẳng, đảo ngược) và ý nghĩa kinh tế của chênh lệch kỳ hạn.",
    "Bootstrap lãi suất giao ngay từ giá trái phiếu và tính lãi suất kỳ hạn (forward).",
    "Giải thích ba nhân tố mức – độ dốc – độ cong của mô hình Nelson–Siegel.",
    "Mô tả chuyển động của đường cong bằng tiếng Anh: steepen, flatten, invert, shift.",
  ],
  prerequisites: ["bonds-duration", "clustering-pca"],
  readingSkillDetail: {
    explanationVi: `Bài 9 và 28 đã mô tả số liệu và xu hướng. Với đường cong lợi suất, ta mô tả **hình dạng** và **chuyển động** của cả một đường.

| Hiện tượng | Cách nói | Ý nghĩa |
|---|---|---|
| dài hạn > ngắn hạn | the curve is upward-sloping / normal | bình thường |
| dài hạn < ngắn hạn | the curve is inverted; a sustained inversion | thường báo hiệu suy thoái |
| chênh lệch tăng | the curve steepens | kỳ vọng tăng trưởng / lạm phát |
| chênh lệch giảm | the curve flattens | thắt chặt tiền tệ |
| mọi kỳ hạn cùng tăng | a parallel shift upwards | |
| có điều kiện | X has predictive power **when** Y is high, **but not** in other regimes | |

Mẹo: luôn nói rõ **so sánh giữa kỳ hạn nào** (10 năm với 3 tháng) — "the term spread between the 10-year yield and the 3-month bill".`,
    examples: [
      "Analysts often summarize the curve's shape with a \"term spread\" such as the difference between the 10-year Treasury yield and the 3-month Treasury bill rate.",
      "Central banks track these measures because a sustained inversion has historically preceded U.S. recessions and is used in simple recession-probability models.",
      "In an empirical application to U.S. Treasury yields, we find (1) important yield-curve regime switching, and (2) evidence that macroeconomic variables have predictive power for the yield curve when the federal funds rate is high, but not in other regimes, thereby refining the notion of yield curve \"macro-spanning\".",
      "The input prices are converted to yields and used to bootstrap the instantaneous forward rates at the input maturity points so that these instruments are sequentially priced without error.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does a yield curve show?",
      choices: [
        "Yields of comparable bonds against their time to maturity",
        "Stock prices of one company against time",
        "Inflation rates of different countries in one year",
        "Exchange rates against the central bank's policy rate",
      ],
      answer: 0,
      explanationVi: "Lợi suất theo kỳ hạn của các trái phiếu tương đương.",
      evidence: "A yield curve shows the relationship between yields and time to maturity for a set of comparable debt securities.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: an inverted yield curve has often come before recessions in the United States.",
      answer: "true",
      explanationVi: "Đảo ngược kéo dài từng đi trước các cuộc suy thoái ở Mỹ.",
      evidence: "a sustained inversion has historically preceded U.S. recessions",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Yield curve",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Yield_curve",
        title: "Yield curve — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1379075602.",
      },
      text: `A yield curve shows the relationship between yields and time to maturity for a set of comparable debt securities. In practice the term usually refers to curves built from a single issuer or market segment so that credit quality and other features are as similar as possible, for example the U.S. Treasury curve for government bonds.

Different markets publish related curves for different purposes. Common examples include government bond curves, overnight indexed swap curves and interest rate swap curves. These families are produced by central banks and data providers from prices of instruments in each market and are kept comparable within a family by construction.

Analysts often summarize the curve's shape with a "term spread" such as the difference between the 10-year Treasury yield and the 3-month Treasury bill rate. Central banks track these measures because a sustained inversion has historically preceded U.S. recessions and is used in simple recession-probability models.

The yield curve is closely related to the term structure of interest rates. Official sources distinguish several ways to summarize it, including zero-coupon or "spot" curves, implied forward curves and par yield curves, each derived from the same underlying prices.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Why are yield curves usually built from a single issuer or market segment?",
          choices: [
            "So that credit quality and other features are as similar as possible",
            "So that the curve always slopes upwards from left to right",
            "So that only short-term bills are included in the curve",
            "So that central banks do not need to publish the curve",
          ],
          answer: 0,
          explanationVi: "Giữ chất lượng tín dụng tương đồng để chỉ còn khác biệt về kỳ hạn.",
          evidence: "so that credit quality and other features are as similar as possible",
        },
      ],
    },
    {
      id: "r2",
      title: "How the U.S. Treasury builds its yield curve",
      level: "C1",
      source: {
        url: "https://home.treasury.gov/policy-issues/financing-the-government/interest-rate-statistics/treasury-yield-curve-methodology",
        title: "Treasury Yield Curve Methodology — U.S. Department of the Treasury",
        author: "U.S. Department of the Treasury",
        license: "Public domain (U.S. Government work)",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Tài liệu của chính phủ liên bang Mỹ (17 U.S.C. §105), bản cập nhật ngày 18/02/2025: đoạn 1 và đoạn 3–4 trang phương pháp.",
      },
      text: `The Treasury's official yield curve is a par yield curve derived using a monotone convex method. Our inputs are indicative, bid-side market price quotations (not actual transactions) for the most recently auctioned securities obtained by the Federal Reserve Bank of New York at or near 3:30 PM each trading day. The input prices are converted to yields and used to bootstrap the instantaneous forward rates at the input maturity points so that these instruments are sequentially priced without error. The initial step is followed by a monotone convex interpolation performed on forward rates midway between the input points to construct the entire interest rate curve. This fitting minimizes the price error on the initial price input points, resulting in true par rates.

The current inputs are indicative bid-side market price quotations for the most recently auctioned 4-, 6-, 8-, 13-, 17-, 26-, and 52-week bills; the most recently auctioned 2-, 3-, 5-, 7-, and 10-year notes; and the most recently auctioned 20- and 30-year bonds. The inputs for the bills are bid discount rates corresponding to their bond equivalent yields.

Treasury does not provide the computer formulation of our yield curve derivation program. However, most researchers should be able to reasonably match our results using alternative bootstrapping and monotone convex methods.`,
      guided: [
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "What kind of prices does the Treasury use as inputs?",
          choices: [
            "Indicative bid-side quotations, not actual transactions",
            "Actual transaction prices from every trade of the day",
            "Average prices of all bonds issued since 1990",
            "Prices predicted by a monotone convex model",
          ],
          answer: 0,
          explanationVi: "Giá chào mua tham khảo, không phải giao dịch thực tế.",
          evidence: "Our inputs are indicative, bid-side market price quotations (not actual transactions)",
        },
      ],
    },
    {
      id: "r3",
      title: "Machine learning and the yield curve (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2408.12863",
        title: "Machine Learning and the Yield Curve: Tree-Based Macroeconomic Regime Switching — arXiv:2408.12863",
        author: "Siyu Bie, Francis X. Diebold, Jingyu He, Junye Li",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn bộ abstract; dấu ''…'' viết thành \"…\".",
      },
      text: `We explore tree-based macroeconomic regime-switching in the context of the dynamic Nelson-Siegel (DNS) yield-curve model. In particular, we customize the tree-growing algorithm to partition macroeconomic variables based on the DNS model's marginal likelihood, thereby identifying regime-shifting patterns in the yield curve. Compared to traditional Markov-switching models, our model offers clear economic interpretation via macroeconomic linkages and ensures computational simplicity. In an empirical application to U.S. Treasury yields, we find (1) important yield-curve regime switching, and (2) evidence that macroeconomic variables have predictive power for the yield curve when the federal funds rate is high, but not in other regimes, thereby refining the notion of yield curve "macro-spanning".`,
      guided: [
        {
          id: "g3",
          type: "true-false-not-given",
          prompt: "The authors find that macroeconomic variables predict the yield curve in every regime.",
          answer: "false",
          explanationVi: "Chỉ khi lãi suất quỹ liên bang cao, \"but not in other regimes\".",
          evidence: "evidence that macroeconomic variables have predictive power for the yield curve when the federal funds rate is high, but not in other regimes",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Hình dạng đường cong

| Dạng | Mô tả | Thường gặp khi |
|---|---|---|
| Dốc lên (bình thường) | dài hạn > ngắn hạn | kinh tế mở rộng, bù rủi ro kỳ hạn |
| Phẳng | gần bằng nhau | chuyển giai đoạn |
| Đảo ngược | ngắn hạn > dài hạn | ngân hàng trung ương thắt chặt; thị trường kỳ vọng hạ lãi suất |

**Chênh lệch kỳ hạn** (term spread): 10 năm 4.2%, 3 tháng 5.1% → $-0.9\\%$ → đường cong đảo ngược.

## Lãi suất giao ngay, par và kỳ hạn

- **Giao ngay** $s_T$: lãi suất cho một khoản thanh toán duy nhất ở năm $T$.
- **Par**: coupon làm trái phiếu có giá đúng bằng mệnh giá.
- **Kỳ hạn (forward)** $f_{1,2}$: lãi suất cho năm thứ 2, khoá từ hôm nay: $(1+s_2)^2 = (1+s_1)(1+f_{1,2})$.

## Ví dụ có lời giải: bootstrap

Biết: lãi suất giao ngay 1 năm $s_1 = 4\\%$; trái phiếu 2 năm coupon 5% có giá đúng 100 (par yield 5%).

1. $100 = \\dfrac{5}{1.04} + \\dfrac{105}{(1+s_2)^2}$ → $\\dfrac{5}{1.04} = 4.8077$ → $\\dfrac{105}{(1+s_2)^2} = 95.1923$.
2. $(1+s_2)^2 = 105/95.1923 = 1.10303$ → $s_2 \\approx 5.025\\%$.
3. Forward năm 2: $f_{1,2} = 1.10303/1.04 - 1 \\approx 6.06\\%$.

Đường cong dốc lên ⇔ thị trường "khoá" lãi suất tương lai cao hơn hiện tại. Bộ Tài chính Mỹ làm đúng nguyên tắc này (bootstrap các forward rate) rồi nội suy giữa các điểm.

## Nelson–Siegel: ba nhân tố

$$y(\\tau) = \\beta_0 + \\beta_1 \\frac{1 - e^{-\\lambda\\tau}}{\\lambda\\tau} + \\beta_2\\left(\\frac{1 - e^{-\\lambda\\tau}}{\\lambda\\tau} - e^{-\\lambda\\tau}\\right)$$

$\\beta_0$ = **mức** (level), $\\beta_1$ = **độ dốc** (slope), $\\beta_2$ = **độ cong** (curvature). PCA trên thay đổi lợi suất (bài 17) cho ba thành phần đầu gần đúng như vậy, giải thích phần lớn biến động.

\`\`\`python
s1 = 0.04
s2 = (105 / (100 - 5 / (1 + s1))) ** 0.5 - 1      # 0.05025
f12 = (1 + s2) ** 2 / (1 + s1) - 1                # 0.0606
print(round(s2, 5), round(f12, 4))
\`\`\`

## Liên hệ dự án VN30F

Lợi suất trái phiếu Chính phủ Việt Nam và lãi suất liên ngân hàng ảnh hưởng chi phí vốn của doanh nghiệp và định giá cổ phiếu. Lãi suất ngắn hạn tăng mạnh (thắt chặt) thường gây áp lực lên VN30 — một đặc trưng vĩ mô đáng thử cho mô hình (nhớ dùng số liệu công bố trước thời điểm dự báo).`,
    en: `## Shapes of the curve

| Shape | Description | Typical when |
|---|---|---|
| Upward-sloping (normal) | long > short | expansion, a term premium |
| Flat | roughly equal | in transition |
| Inverted | short > long | the central bank tightens; markets expect rate cuts |

**Term spread**: 10-year 4.2%, 3-month 5.1% → $-0.9\\%$ → the curve is inverted.

## Spot, par and forward rates

- **Spot** $s_T$: the rate for a single payment in year $T$.
- **Par**: the coupon that makes a bond price exactly equal to its face value.
- **Forward** $f_{1,2}$: the rate for year 2, locked in today: $(1+s_2)^2 = (1+s_1)(1+f_{1,2})$.

## Worked example: bootstrapping

Known: the 1-year spot rate $s_1 = 4\\%$; a 2-year bond with a 5% coupon priced at exactly 100 (par yield 5%).

1. $100 = \\dfrac{5}{1.04} + \\dfrac{105}{(1+s_2)^2}$ → $\\dfrac{5}{1.04} = 4.8077$ → $\\dfrac{105}{(1+s_2)^2} = 95.1923$.
2. $(1+s_2)^2 = 105/95.1923 = 1.10303$ → $s_2 \\approx 5.025\\%$.
3. The year-2 forward: $f_{1,2} = 1.10303/1.04 - 1 \\approx 6.06\\%$.

An upward-sloping curve ⇔ the market "locks in" future rates above today's. The U.S. Treasury applies exactly this principle (bootstrapping forward rates) and then interpolates between the points.

## Nelson–Siegel: three factors

$$y(\\tau) = \\beta_0 + \\beta_1 \\frac{1 - e^{-\\lambda\\tau}}{\\lambda\\tau} + \\beta_2\\left(\\frac{1 - e^{-\\lambda\\tau}}{\\lambda\\tau} - e^{-\\lambda\\tau}\\right)$$

$\\beta_0$ = **level**, $\\beta_1$ = **slope**, $\\beta_2$ = **curvature**. PCA on yield changes (lesson 17) gives first three components that look much like these, explaining most of the variation.

\`\`\`python
s1 = 0.04
s2 = (105 / (100 - 5 / (1 + s1))) ** 0.5 - 1      # 0.05025
f12 = (1 + s2) ** 2 / (1 + s1) - 1                # 0.0606
print(round(s2, 5), round(f12, 4))
\`\`\`

## Link to the VN30F project

Vietnamese government bond yields and interbank rates affect companies' cost of capital and stock valuations. A sharp rise in short-term rates (tightening) often weighs on the VN30 — a macro feature worth testing in a model (using only data published before the forecast time).`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "How is the term spread commonly defined, according to the text?",
      choices: [
        "The 10-year Treasury yield minus the 3-month bill rate",
        "The 30-year bond yield minus the 10-year note yield",
        "The federal funds rate minus the inflation rate",
        "The swap rate minus the government bond yield",
      ],
      answer: 0,
      explanationVi: "Ví dụ trong bài: 10 năm trừ 3 tháng.",
      evidence: "such as the difference between the 10-year Treasury yield and the 3-month Treasury bill rate",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "The Treasury publishes the computer program it uses to derive the yield curve.",
      answer: "false",
      explanationVi: "Bộ Tài chính không công bố chương trình; người khác có thể tái tạo bằng phương pháp tương tự.",
      evidence: "Treasury does not provide the computer formulation of our yield curve derivation program.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "The Treasury's official yield curve is a ____ yield curve derived using a monotone convex method.",
      answer: "par",
      explanationVi: "Đường cong lợi suất par.",
      evidence: "The Treasury's official yield curve is a par yield curve derived using a monotone convex method.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each curve with its meaning.",
      pairs: [
        { term: "spot curve", definition: "rates for single zero-coupon payments at each maturity" },
        { term: "forward curve", definition: "rates for future periods implied by today's prices" },
        { term: "par yield curve", definition: "coupons that make bonds trade at face value" },
      ],
      explanationVi: "Ba cách tóm tắt cùng một cấu trúc kỳ hạn, tính từ cùng dữ liệu giá.",
      evidence: "Official sources distinguish several ways to summarize it, including zero-coupon or \"spot\" curves, implied forward curves and par yield curves, each derived from the same underlying prices.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "Which securities are among the Treasury's current inputs?",
      choices: [
        "The most recently auctioned 2-, 3-, 5-, 7- and 10-year notes",
        "All Treasury securities issued at any time over the last fifty years",
        "Corporate bonds from the companies with the highest credit ratings",
        "Interest rate swaps of every maturity traded by the major banks",
      ],
      answer: 0,
      explanationVi: "Chỉ các chứng khoán mới đấu giá gần nhất (bills, notes, bonds).",
      evidence: "the most recently auctioned 2-, 3-, 5-, 7-, and 10-year notes",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What advantage do Bie et al. claim over traditional Markov-switching models?",
      choices: [
        "Clear economic interpretation and computational simplicity",
        "Perfect forecasts of yields in every regime",
        "No need for any macroeconomic variables",
        "The ability to replace the Nelson-Siegel model",
      ],
      answer: 0,
      explanationVi: "Diễn giải kinh tế rõ ràng qua biến vĩ mô và tính toán đơn giản.",
      evidence: "our model offers clear economic interpretation via macroeconomic linkages and ensures computational simplicity",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The yield curve is closely related to the term structure of interest rates.",
      answer: "true",
      explanationVi: "Đúng nguyên văn bài đọc 1.",
      evidence: "The yield curve is closely related to the term structure of interest rates.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, describe what an inverted yield curve looks like and why central banks watch it.",
      answer:
        "An inverted curve has short-term yields above long-term yields, so the term spread is negative. Central banks watch it because a sustained inversion has historically come before recessions.",
      explanationVi: "Đủ: hình dạng + chênh lệch âm + tín hiệu suy thoái.",
      evidence: "Central banks track these measures because a sustained inversion has historically preceded U.S. recessions and is used in simple recession-probability models.",
    },
  ],
  glossary: [
    {
      id: "yield-curve",
      term: "yield curve",
      pos: "noun",
      definitionEn: "A line showing yields of comparable bonds across maturities.",
      meaningVi: "đường cong lợi suất",
      exampleSentence: "A yield curve shows the relationship between yields and time to maturity for a set of comparable debt securities.",
      kind: "technical",
    },
    {
      id: "term-spread",
      term: "term spread",
      pos: "noun",
      definitionEn: "The difference between a long-term and a short-term yield.",
      meaningVi: "chênh lệch kỳ hạn",
      exampleSentence:
        "Analysts often summarize the curve's shape with a \"term spread\" such as the difference between the 10-year Treasury yield and the 3-month Treasury bill rate.",
      kind: "technical",
    },
    {
      id: "inversion",
      term: "inversion",
      pos: "noun",
      definitionEn: "When short-term yields are higher than long-term yields.",
      meaningVi: "sự đảo ngược (đường cong)",
      exampleSentence: "Central banks track these measures because a sustained inversion has historically preceded U.S. recessions and is used in simple recession-probability models.",
      kind: "technical",
    },
    {
      id: "term-structure",
      term: "term structure",
      pos: "noun",
      definitionEn: "How interest rates vary with time to maturity.",
      meaningVi: "cấu trúc kỳ hạn",
      exampleSentence: "The yield curve is closely related to the term structure of interest rates.",
      kind: "technical",
    },
    {
      id: "forward-rate",
      term: "forward rate",
      pos: "noun",
      definitionEn: "An interest rate for a future period, implied by today's rates.",
      meaningVi: "lãi suất kỳ hạn (forward)",
      exampleSentence:
        "The input prices are converted to yields and used to bootstrap the instantaneous forward rates at the input maturity points so that these instruments are sequentially priced without error.",
      kind: "technical",
    },
    {
      id: "bootstrap-curve",
      term: "bootstrap",
      pos: "verb",
      definitionEn: "Here, to build a rate curve step by step from the shortest maturity outward.",
      meaningVi: "dựng dần (đường cong lãi suất)",
      exampleSentence:
        "The input prices are converted to yields and used to bootstrap the instantaneous forward rates at the input maturity points so that these instruments are sequentially priced without error.",
      kind: "technical",
    },
    {
      id: "interpolation",
      term: "interpolation",
      pos: "noun",
      definitionEn: "Estimating values between known data points.",
      meaningVi: "nội suy",
      exampleSentence:
        "The initial step is followed by a monotone convex interpolation performed on forward rates midway between the input points to construct the entire interest rate curve.",
      kind: "technical",
    },
    {
      id: "indicative",
      term: "indicative",
      pos: "adjective",
      definitionEn: "Given as a guide, not a firm price at which a trade happened.",
      meaningVi: "tham khảo (giá chỉ dẫn)",
      exampleSentence:
        "Our inputs are indicative, bid-side market price quotations (not actual transactions) for the most recently auctioned securities obtained by the Federal Reserve Bank of New York at or near 3:30 PM each trading day.",
      kind: "technical",
    },
    {
      id: "regime-switching",
      term: "regime-switching",
      pos: "noun",
      definitionEn: "Models in which behaviour changes between distinct states (regimes).",
      meaningVi: "chuyển chế độ",
      exampleSentence: "We explore tree-based macroeconomic regime-switching in the context of the dynamic Nelson-Siegel (DNS) yield-curve model.",
      kind: "technical",
    },
    {
      id: "recession",
      term: "recession",
      pos: "noun",
      definitionEn: "A significant decline in economic activity lasting months.",
      meaningVi: "suy thoái kinh tế",
      exampleSentence: "Central banks track these measures because a sustained inversion has historically preceded U.S. recessions and is used in simple recession-probability models.",
      kind: "general",
    },
  ],
};
