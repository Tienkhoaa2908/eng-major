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

export const lesson42: Lesson = {
  id: "bonds-duration",
  number: 42,
  moduleId: "m8",
  title: { en: "Bonds: yield to maturity, duration and convexity", vi: "Trái phiếu: YTM, duration, convexity" },
  readingSkill: "Đọc công thức",
  objectivesVi: [
    "Định giá trái phiếu bằng chiết khấu dòng tiền và hiểu YTM là lãi suất làm giá trị hiện tại bằng giá.",
    "Tính Macaulay duration, modified duration và ước lượng thay đổi giá khi lợi suất đổi.",
    "Thêm hiệu chỉnh convexity và so sánh với giá tính lại chính xác.",
    "Đọc định nghĩa có đạo hàm bậc một, bậc hai bằng tiếng Anh.",
  ],
  prerequisites: ["returns-compounding", "financial-markets"],
  readingSkillDetail: {
    explanationVi: `Văn bản về trái phiếu định nghĩa khái niệm **bằng toán học nhưng viết bằng chữ** — "the discount rate at which …", "the second derivative of … with respect to …".

| Viết bằng chữ | Công thức |
|---|---|
| the discount rate at which the present value of all future cash flows … is equal to the current price | $P = \\sum_t \\dfrac{CF_t}{(1+y)^t}$, giải $y$ |
| the second derivative of the price … with respect to interest rates | $\\dfrac{\\partial^2 P}{\\partial y^2}$ |
| duration is the first derivative | $\\dfrac{\\partial P}{\\partial y}$ (chuẩn hoá) |
| the present-value-weighted average time to the cash flows | $D_{Mac} = \\sum_t t \\cdot \\dfrac{PV_t}{P}$ |
| the first-order percentage price change | $\\dfrac{\\Delta P}{P} \\approx -D_{mod}\\,\\Delta y$ |

Mẹo: "with respect to X" = "theo biến X"; "first-order" = xấp xỉ bậc nhất (tuyến tính), "second-order" = thêm số hạng bậc hai.`,
    examples: [
      "It is the theoretical internal rate of return, or the overall interest rate, of a bond — the discount rate at which the present value of all future cash flows from the bond is equal to the current price of the bond.",
      "In finance, bond convexity is a measure of the non-linear relationship of bond prices to changes in interest rates, and is defined as the second derivative of the price of the bond with respect to interest rates (duration is the first derivative).",
      "Macaulay duration is the present-value-weighted average time to the cash flows and links payment timing to interest-rate risk.",
      "Modified duration expresses the first-order percentage price change for a stated compounding convention.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: when market interest rates rise, what happens to the price of an existing fixed-coupon bond?",
      choices: [
        "It falls",
        "It rises",
        "It stays exactly the same",
        "It becomes zero",
      ],
      answer: 0,
      explanationVi: "Lãi suất thị trường tăng → chiết khấu mạnh hơn → giá trái phiếu cũ giảm.",
      evidence: "In finance, duration is a measure of how the price of a fixed-income instrument responds to a change in interest rates.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: duration-based estimates work best for small, parallel shifts in the yield curve.",
      answer: "true",
      explanationVi: "Duration là xấp xỉ bậc nhất — chính xác khi thay đổi nhỏ và đều.",
      evidence: "Duration-based estimates work best for small, parallel shifts in the yield curve.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Yield to maturity",
      level: "C1",
      source: wiki("Yield to maturity", "Yield_to_maturity", 1378153866),
      text: `The yield to maturity (YTM), book yield or redemption yield of a fixed-interest security is an estimate of the total rate of return anticipated to be earned by an investor who buys it at a given market price, holds it to maturity, and receives all interest payments and the capital redemption on schedule.

It is the theoretical internal rate of return, or the overall interest rate, of a bond — the discount rate at which the present value of all future cash flows from the bond is equal to the current price of the bond. The YTM is often given in terms of annual percentage rate (APR), but more often market convention is followed. In a number of major markets, the convention is to quote annualized yields with semi-annual compounding.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Which assumption does the YTM make about the investor?",
          choices: [
            "The investor holds the bond to maturity and receives all payments on schedule",
            "The investor sells the bond as soon as interest rates change",
            "The investor reinvests nothing and receives no interest payments",
            "The investor buys the bond at its face value, not the market price",
          ],
          answer: 0,
          explanationVi: "YTM giả định giữ đến đáo hạn và nhận đủ lãi, gốc đúng hạn.",
          evidence: "who buys it at a given market price, holds it to maturity, and receives all interest payments and the capital redemption on schedule",
        },
      ],
    },
    {
      id: "r2",
      title: "Duration (finance)",
      level: "C1",
      source: wiki("Duration (finance)", "Duration_(finance)", 1384676670, " (tra theo tên \"Bond duration\", chuyển hướng về trang này)"),
      text: `In finance, duration is a measure of how the price of a fixed-income instrument responds to a change in interest rates. It is used to compare rate risk across bonds and to construct hedges, and is often paired with convexity and the price value of a basis point. Duration-based estimates work best for small, parallel shifts in the yield curve.

Macaulay duration is the present-value-weighted average time to the cash flows and links payment timing to interest-rate risk. Modified duration expresses the first-order percentage price change for a stated compounding convention. When yields vary by maturity, Fisher–Weil duration discounts each payment at its own spot rate; Key rate duration isolates sensitivity at selected maturities; and effective or option-adjusted duration estimates sensitivity for instruments with cash flows that depend on rates.`,
      guided: [
        {
          id: "g2",
          type: "match-term",
          prompt: "Match each type of duration with its description.",
          pairs: [
            { term: "Macaulay duration", definition: "present-value-weighted average time to the cash flows" },
            { term: "modified duration", definition: "first-order percentage price change" },
            { term: "key rate duration", definition: "sensitivity at selected maturities" },
          ],
          explanationVi: "Mỗi loại duration trả lời một câu hỏi khác nhau.",
          evidence: "Key rate duration isolates sensitivity at selected maturities",
        },
      ],
    },
    {
      id: "r3",
      title: "Bond convexity",
      level: "C1",
      source: wiki("Bond convexity", "Bond_convexity", 1368141466),
      text: `In finance, bond convexity is a measure of the non-linear relationship of bond prices to changes in interest rates, and is defined as the second derivative of the price of the bond with respect to interest rates (duration is the first derivative). In general, the higher the duration, the more sensitive the bond price is to the change in interest rates. Bond convexity is one of the most basic and widely used forms of convexity in finance. Convexity was based on the work of Hon-Fei Lai and popularized by Stanley Diller.`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "Bond convexity is defined as the ____ derivative of the price of the bond with respect to interest rates.",
          answer: "second",
          explanationVi: "Duration: đạo hàm bậc một; convexity: bậc hai.",
          evidence: "is defined as the second derivative of the price of the bond with respect to interest rates (duration is the first derivative)",
        },
      ],
    },
    {
      id: "r4",
      title: "Interest rate",
      level: "B2",
      source: wiki("Interest rate", "Interest_rate", 1383309535),
      text: `An interest rate is the amount of interest due per period, as a proportion of the amount lent, deposited, or borrowed. Interest rate periods are ordinarily a year and are often annualized when not. Alongside interest rates, three other variables determine total interest: principal sum, compounding frequency, and length of time.

Interest rates reflect a borrower's willingness to pay for money now over money in the future. In debt financing, companies borrow capital from a bank, in the expectation that the borrowed capital may be used to generate a return on investment greater than the interest rates. Failure of a borrower to continue paying interest is an example of default, which may be followed by bankruptcy proceedings. Collateral is sometimes given in the event of default.

In monetary policy and macroeconomics, the term "interest rate" is often used as shorthand for a central bank's policy rate, such as the United States Federal Reserve's federal funds rate. "Interest rate" is also sometimes used synonymously with overnight rate, bank rate, base rate, discount rate, coupon rate, repo rate, prime rate, yield to maturity, and internal rate of return.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "Besides the interest rate, which three variables determine total interest?",
          choices: [
            "Principal, compounding frequency and length of time",
            "Principal, collateral and the policy rate",
            "Inflation, collateral and the bank's profit",
            "Coupon rate, repo rate and prime rate",
          ],
          answer: 0,
          explanationVi: "Gốc, tần suất ghép lãi, thời gian (bài 37).",
          evidence: "Alongside interest rates, three other variables determine total interest: principal sum, compounding frequency, and length of time.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Định giá trái phiếu

$$P = \\sum_{t=1}^{T} \\frac{C}{(1+y)^t} + \\frac{F}{(1+y)^T}$$

$C$: coupon, $F$: mệnh giá, $y$: lợi suất đến đáo hạn (YTM). Biết giá $P$ → giải ngược ra $y$ (YTM là IRR của trái phiếu).

**Ví dụ có lời giải 1.** Trái phiếu 3 năm, mệnh giá 100, coupon 5%/năm, YTM 6%:

| $t$ | Dòng tiền | PV | $t \\times$ PV |
|---|---|---|---|
| 1 | 5 | 4.717 | 4.717 |
| 2 | 5 | 4.450 | 8.900 |
| 3 | 105 | 88.160 | 264.480 |
| **Tổng** | | **97.327** | **278.097** |

Giá $97.327 < 100$ vì coupon (5%) thấp hơn lợi suất thị trường (6%).

## Duration

$$D_{Mac} = \\frac{\\sum t \\cdot PV_t}{P} = \\frac{278.097}{97.327} \\approx 2.857 \\text{ năm}, \\qquad D_{mod} = \\frac{D_{Mac}}{1+y} = \\frac{2.857}{1.06} \\approx 2.696$$

$$\\frac{\\Delta P}{P} \\approx -D_{mod}\\,\\Delta y$$

Lợi suất tăng 1 điểm % (100 bp) → giá giảm khoảng $2.70\\%$.

## Convexity

$$\\frac{\\Delta P}{P} \\approx -D_{mod}\\,\\Delta y + \\tfrac12\\, C\\, (\\Delta y)^2, \\qquad C = \\frac{1}{P(1+y)^2}\\sum t(t+1) PV_t \\approx 10.00$$

**Ví dụ có lời giải 2.** $\\Delta y = +1\\%$:

| Cách tính | Thay đổi giá | Giá mới |
|---|---|---|
| Chỉ duration | $-2.696\\%$ | 94.703 |
| Duration + convexity | $-2.696\\% + 0.5 \\times 10.00 \\times 0.0001 = -2.646\\%$ | 94.752 |
| Tính lại chính xác ở $y = 7\\%$ | $-2.646\\%$ | 94.751 |

Convexity dương: giá giảm ít hơn (và tăng nhiều hơn) so với ước lượng tuyến tính.

\`\`\`python
import numpy as np
t = np.array([1, 2, 3]); cf = np.array([5, 5, 105.0])
price = lambda y: (cf / (1 + y) ** t).sum()
P = price(0.06); pv = cf / 1.06 ** t
D_mac = (t * pv).sum() / P; D_mod = D_mac / 1.06
C = (t * (t + 1) * pv).sum() / (P * 1.06 ** 2)
print(P, D_mac, D_mod, C, price(0.07))     # 97.33 2.857 2.696 10.0 94.75
\`\`\`

## Liên hệ dự án VN30F

Cổ phiếu ngân hàng (chiếm tỉ trọng lớn trong VN30) nhạy với lãi suất: ngân hàng nắm nhiều trái phiếu Chính phủ, giá trị danh mục trái phiếu giảm khi lợi suất tăng — đúng theo duration. Theo dõi lợi suất trái phiếu Chính phủ 10 năm giúp hiểu một nguồn rủi ro hệ thống của VN30.`,
    en: `## Pricing a bond

$$P = \\sum_{t=1}^{T} \\frac{C}{(1+y)^t} + \\frac{F}{(1+y)^T}$$

$C$: coupon, $F$: face value, $y$: yield to maturity (YTM). Given the price $P$ → solve for $y$ (the YTM is the bond's IRR).

**Worked example 1.** A 3-year bond, face value 100, 5% annual coupon, YTM 6%:

| $t$ | Cash flow | PV | $t \\times$ PV |
|---|---|---|---|
| 1 | 5 | 4.717 | 4.717 |
| 2 | 5 | 4.450 | 8.900 |
| 3 | 105 | 88.160 | 264.480 |
| **Total** | | **97.327** | **278.097** |

The price $97.327 < 100$ because the coupon (5%) is below the market yield (6%).

## Duration

$$D_{Mac} = \\frac{\\sum t \\cdot PV_t}{P} = \\frac{278.097}{97.327} \\approx 2.857 \\text{ years}, \\qquad D_{mod} = \\frac{D_{Mac}}{1+y} = \\frac{2.857}{1.06} \\approx 2.696$$

$$\\frac{\\Delta P}{P} \\approx -D_{mod}\\,\\Delta y$$

A 1-percentage-point (100 bp) rise in yield → the price falls by about $2.70\\%$.

## Convexity

$$\\frac{\\Delta P}{P} \\approx -D_{mod}\\,\\Delta y + \\tfrac12\\, C\\, (\\Delta y)^2, \\qquad C = \\frac{1}{P(1+y)^2}\\sum t(t+1) PV_t \\approx 10.00$$

**Worked example 2.** $\\Delta y = +1\\%$:

| Method | Price change | New price |
|---|---|---|
| Duration only | $-2.696\\%$ | 94.703 |
| Duration + convexity | $-2.696\\% + 0.5 \\times 10.00 \\times 0.0001 = -2.646\\%$ | 94.752 |
| Exact repricing at $y = 7\\%$ | $-2.646\\%$ | 94.751 |

Positive convexity: the price falls less (and rises more) than the linear estimate.

\`\`\`python
import numpy as np
t = np.array([1, 2, 3]); cf = np.array([5, 5, 105.0])
price = lambda y: (cf / (1 + y) ** t).sum()
P = price(0.06); pv = cf / 1.06 ** t
D_mac = (t * pv).sum() / P; D_mod = D_mac / 1.06
C = (t * (t + 1) * pv).sum() / (P * 1.06 ** 2)
print(P, D_mac, D_mod, C, price(0.07))     # 97.33 2.857 2.696 10.0 94.75
\`\`\`

## Link to the VN30F project

Bank stocks (a large weight in the VN30) are sensitive to interest rates: banks hold many government bonds, and the value of those holdings falls when yields rise — exactly as duration predicts. Watching the 10-year government bond yield helps you understand one source of systematic risk in the VN30.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Which is another name for the yield to maturity?",
      choices: ["Redemption yield", "Coupon rate", "Current yield", "Policy rate"],
      answer: 0,
      explanationVi: "YTM = book yield = redemption yield.",
      evidence: "The yield to maturity (YTM), book yield or redemption yield of a fixed-interest security",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "In many major markets, yields are quoted with semi-annual compounding.",
      answer: "true",
      explanationVi: "Quy ước thị trường: lợi suất năm, ghép lãi nửa năm.",
      evidence: "In a number of major markets, the convention is to quote annualized yields with semi-annual compounding.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "In general, the higher the ____, the more sensitive the bond price is to the change in interest rates.",
      answer: "duration",
      explanationVi: "Duration càng lớn → giá càng nhạy với lãi suất.",
      evidence: "In general, the higher the duration, the more sensitive the bond price is to the change in interest rates.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "yield to maturity", definition: "discount rate that equates present value of cash flows with price" },
        { term: "convexity", definition: "second derivative of bond price with respect to rates" },
        { term: "default", definition: "failure of a borrower to keep paying interest" },
      ],
      explanationVi: "Ba khái niệm của thị trường nợ.",
      evidence: "Failure of a borrower to continue paying interest is an example of default, which may be followed by bankruptcy proceedings.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "What is duration used for, according to the text?",
      choices: [
        "To compare rate risk across bonds and to construct hedges",
        "To predict the default probability of the bond issuer",
        "To set the central bank's policy rate each month",
        "To decide the coupon rate when a bond is issued",
      ],
      answer: 0,
      explanationVi: "So sánh rủi ro lãi suất giữa các trái phiếu và xây dựng phòng hộ.",
      evidence: "It is used to compare rate risk across bonds and to construct hedges",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What does Fisher–Weil duration do differently?",
      choices: [
        "It discounts each payment at its own spot rate",
        "It ignores all coupon payments of the bond",
        "It uses only the final payment at maturity",
        "It assumes yields are the same for every maturity",
      ],
      answer: 0,
      explanationVi: "Khi lợi suất khác nhau theo kỳ hạn, chiết khấu mỗi dòng tiền bằng lãi suất giao ngay riêng.",
      evidence: "When yields vary by maturity, Fisher–Weil duration discounts each payment at its own spot rate",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Convexity was based on the work of Hon-Fei Lai and popularized by Stanley Diller.",
      answer: "true",
      explanationVi: "Đúng theo bài đọc 3.",
      evidence: "Convexity was based on the work of Hon-Fei Lai and popularized by Stanley Diller.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain why a duration-only estimate of a bond's price change is not exact for a large change in yield.",
      answer:
        "Duration is the first derivative, so it gives a straight-line (first-order) approximation of a price–yield curve that is actually curved. For large yield changes the curvature, measured by convexity, adds a second-order term that duration ignores.",
      explanationVi: "Ý chính: duration tuyến tính; đường giá–lợi suất cong → cần convexity.",
      evidence: "In finance, bond convexity is a measure of the non-linear relationship of bond prices to changes in interest rates",
    },
  ],
  glossary: [
    {
      id: "yield-to-maturity",
      term: "yield to maturity",
      pos: "noun",
      definitionEn: "The single discount rate that makes the present value of a bond's cash flows equal its price.",
      meaningVi: "lợi suất đến đáo hạn (YTM)",
      exampleSentence:
        "The yield to maturity (YTM), book yield or redemption yield of a fixed-interest security is an estimate of the total rate of return anticipated to be earned by an investor who buys it at a given market price, holds it to maturity, and receives all interest payments and the capital redemption on schedule.",
      kind: "technical",
    },
    {
      id: "internal-rate-of-return",
      term: "internal rate of return",
      pos: "noun",
      definitionEn: "The discount rate at which an investment's net present value is zero.",
      meaningVi: "tỉ suất hoàn vốn nội bộ (IRR)",
      exampleSentence:
        "It is the theoretical internal rate of return, or the overall interest rate, of a bond — the discount rate at which the present value of all future cash flows from the bond is equal to the current price of the bond.",
      kind: "technical",
    },
    {
      id: "present-value",
      term: "present value",
      pos: "noun",
      definitionEn: "The value today of money received in the future, after discounting.",
      meaningVi: "giá trị hiện tại",
      exampleSentence:
        "It is the theoretical internal rate of return, or the overall interest rate, of a bond — the discount rate at which the present value of all future cash flows from the bond is equal to the current price of the bond.",
      kind: "technical",
    },
    {
      id: "duration",
      term: "duration",
      pos: "noun",
      definitionEn: "A measure of a bond price's sensitivity to interest-rate changes.",
      meaningVi: "thời lượng (duration)",
      exampleSentence: "In finance, duration is a measure of how the price of a fixed-income instrument responds to a change in interest rates.",
      kind: "technical",
    },
    {
      id: "modified-duration",
      term: "modified duration",
      pos: "noun",
      definitionEn: "The approximate percentage price change for a one-unit change in yield.",
      meaningVi: "duration điều chỉnh",
      exampleSentence: "Modified duration expresses the first-order percentage price change for a stated compounding convention.",
      kind: "technical",
    },
    {
      id: "convexity",
      term: "convexity",
      pos: "noun",
      definitionEn: "The curvature of the price–yield relationship (second derivative).",
      meaningVi: "độ lồi",
      exampleSentence: "Bond convexity is one of the most basic and widely used forms of convexity in finance.",
      kind: "technical",
    },
    {
      id: "basis-point",
      term: "basis point",
      pos: "noun",
      definitionEn: "One hundredth of a percentage point (0.01%).",
      meaningVi: "điểm cơ bản (0,01%)",
      exampleSentence:
        "It is used to compare rate risk across bonds and to construct hedges, and is often paired with convexity and the price value of a basis point.",
      kind: "technical",
    },
    {
      id: "spot-rate",
      term: "spot rate",
      pos: "noun",
      definitionEn: "The interest rate for a single payment at a given maturity, starting today.",
      meaningVi: "lãi suất giao ngay",
      exampleSentence:
        "When yields vary by maturity, Fisher–Weil duration discounts each payment at its own spot rate; Key rate duration isolates sensitivity at selected maturities; and effective or option-adjusted duration estimates sensitivity for instruments with cash flows that depend on rates.",
      kind: "technical",
    },
    {
      id: "default",
      term: "default",
      pos: "noun",
      definitionEn: "Failure to make required debt payments.",
      meaningVi: "vỡ nợ",
      exampleSentence: "Failure of a borrower to continue paying interest is an example of default, which may be followed by bankruptcy proceedings.",
      kind: "technical",
    },
    {
      id: "collateral",
      term: "collateral",
      pos: "noun",
      definitionEn: "An asset pledged to a lender in case the borrower defaults.",
      meaningVi: "tài sản bảo đảm",
      exampleSentence: "Collateral is sometimes given in the event of default.",
      kind: "technical",
    },
  ],
};
