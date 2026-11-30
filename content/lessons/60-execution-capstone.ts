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

export const lesson60: Lesson = {
  id: "execution-capstone",
  number: 60,
  moduleId: "m11",
  title: { en: "Order execution, algorithmic trading and a capstone: reading a whole paper", vi: "Thực thi lệnh, giao dịch thuật toán và capstone đọc trọn một paper" },
  readingSkill: "Cấu trúc paper IMRaD",
  objectivesVi: [
    "Tính VWAP, TWAP và implementation shortfall cho một lệnh VN30F lớn.",
    "Ước lượng tác động giá bằng mô hình căn bậc hai.",
    "Nhận diện cấu trúc IMRaD trong một abstract: mục tiêu, phương pháp, kết quả, kết luận.",
    "Đọc phản biện trọn một paper bằng danh sách kiểm tra của module 10–11 (chi phí, rò rỉ, số lần thử, mẫu).",
  ],
  prerequisites: ["market-microstructure", "backtesting-costs", "risk-management-var-kelly"],
  readingSkillDetail: {
    explanationVi: `**IMRaD** (Introduction, Methods, Results, and Discussion) là khung của hầu hết paper nghiên cứu. Một abstract tốt cũng đi đúng thứ tự đó — mỗi phần có **động từ tín hiệu** riêng.

| Phần | Động từ / cụm tín hiệu | Ví dụ (paper vàng, bài 4) |
|---|---|---|
| Introduction — câu hỏi | We test whether …, We examine … | We test whether simple, interpretable state variables … can generate durable out-of-sample alpha |
| Methods — cách làm | Using …, we convert …, through … | Using a rolling 10-year training and 6-month testing walk-forward … |
| Results — con số | delivers, yields, confirm | the strategy delivers a Sharpe ratio of 2.88 |
| Discussion — kết luận | We conclude that …, can transform … | We conclude that forecast-to-fill engineering … can transform … |

Bài 4 bạn đọc abstract này để **tìm ý chính**. Bây giờ đọc lại để **phản biện**: mỗi con số ở phần Results cần câu hỏi nào từ bài 51–59?`,
    examples: [
      "We test whether simple, interpretable state variables-trend and momentum-can generate durable out-of-sample alpha in one of the world's most liquid assets, gold.",
      "Using a rolling 10-year training and 6-month testing walk-forward from 2015 to 2025 (2,793 trading days), we convert a smoothed trend-momentum regime signal into volatility-targeted, friction-aware positions through fractional, impact-adjusted Kelly sizing and ATR-based exits.",
      "Out of sample, the strategy delivers a Sharpe ratio of 2.88 and a maximum drawdown of 0.52 percent, net of 0.7 basis-point linear cost and a square-root impact term (gamma = 0.02).",
      "We conclude that forecast-to-fill engineering-linking transparent signals to executable trades with explicit risk, cost, and impact control-can transform modest predictability into allocator-grade, billion-dollar-scalable alpha.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does IMRaD stand for?",
      choices: [
        "Introduction, Methods, Results, and Discussion",
        "Ideas, Models, Reviews, and Data",
        "Introduction, Measurement, Ranking, and Design",
        "Inputs, Methods, References, and Datasets",
      ],
      answer: 0,
      explanationVi: "Bốn phần chuẩn của bài báo nghiên cứu.",
      evidence: "In scientific writing, IMRAD or IMRaD (Introduction, Methods, Results, and Discussion) is a common organizational structure for the format of a document.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: implementation shortfall includes commissions and taxes.",
      answer: "true",
      explanationVi: "Chênh lệch giá quyết định và giá thực hiện cuối cùng, gồm cả phí, thuế.",
      evidence: "implementation shortfall is the difference between the decision price and the final execution price (including commissions, taxes, etc.) for a trade",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Algorithmic trading",
      level: "C1",
      source: wiki("Algorithmic trading", "Algorithmic_trading", 1388357414, "; trích đoạn 1 và 2"),
      text: `Algorithmic trading is a method of executing orders using automated pre-programmed trading instructions accounting for variables such as time, price, and volume. This type of trading attempts to leverage the speed and computational resources of computers relative to human traders. In the 21st century, algorithmic trading has been gaining traction with both retail and institutional traders. A 2019 study showed that around 92% of trading in the Forex market was performed by trading algorithms rather than humans.

It is widely used by investment banks, pension funds, mutual funds, and hedge funds, which may need to spread out the execution of large orders or carry out trades too quickly for human traders to react. However, it is also available to private traders using simple retail tools. Algorithmic trading is widely used in equities, futures, cryptocurrency, and foreign exchange markets.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Why may large institutions use trading algorithms?",
          choices: [
            "To spread out the execution of large orders",
            "To avoid paying any trading commissions",
            "To trade only in the foreign exchange market",
            "To keep human traders informed of every order",
          ],
          answer: 0,
          explanationVi: "Chia nhỏ lệnh lớn hoặc giao dịch nhanh hơn con người.",
          evidence: "which may need to spread out the execution of large orders or carry out trades too quickly for human traders to react",
        },
      ],
    },
    {
      id: "r2",
      title: "Implementation shortfall",
      level: "B2",
      source: wiki("Implementation shortfall", "Implementation_shortfall", 1361868390),
      text: `In financial markets, implementation shortfall is the difference between the decision price and the final execution price (including commissions, taxes, etc.) for a trade. This is also known as the "slippage". Agency trading is largely concerned with minimizing implementation shortfall and finding liquidity.`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "Implementation shortfall is also known as the \"____\".",
          answer: "slippage",
          explanationVi: "Còn gọi là trượt giá (bài 56).",
          evidence: "This is also known as the \"slippage\".",
        },
      ],
    },
    {
      id: "r3",
      title: "VWAP and TWAP",
      level: "B2",
      source: {
        ...wiki("Volume-weighted average price", "Volume-weighted_average_price", 1376121382),
        note: "Phần mở đầu, revision 1376121382; ghép với phần mở đầu bài Time-weighted average price (revision 1362016836, https://en.wikipedia.org/wiki/Time-weighted_average_price), CC BY-SA 4.0.",
      },
      text: `In finance, volume-weighted average price (VWAP) is the ratio of the total value traded in a security to the total volume of transactions over a defined period, typically a single trading session. It is a measure of the average price at which the security has traded during that period, weighted by transaction size, and is used both as an execution benchmark and as a technical indicator.

In finance, time-weighted average price (TWAP) is the average price of a security over a specified time. TWAP is also sometimes used to describe a TWAP card, that is a strategy that will attempt to execute an order and achieve the TWAP or better. A TWAP strategy underpins more sophisticated ways of buying and selling than simply executing orders en masse: for example, dumping a huge number of shares in one block is likely to affect market perceptions, with an adverse effect on the price.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "Why is dumping a huge number of shares in one block a bad idea?",
          choices: [
            "It is likely to affect market perceptions and hurt the price",
            "It is not allowed under any exchange's trading rules",
            "It makes the VWAP impossible to calculate that day",
            "It always earns a worse price than the TWAP benchmark",
          ],
          answer: 0,
          explanationVi: "Lệnh khối lớn ảnh hưởng nhận thức thị trường → giá bất lợi. D phóng đại ('always').",
          evidence: "dumping a huge number of shares in one block is likely to affect market perceptions, with an adverse effect on the price",
        },
      ],
    },
    {
      id: "r4",
      title: "IMRaD and the abstract",
      level: "B2",
      source: {
        ...wiki("IMRAD", "IMRAD", 1380982830),
        note: "Phần mở đầu, revision 1380982830 (bỏ phiên âm rỗng); ghép với đoạn đầu bài Abstract (summary) (revision 1370807176, https://en.wikipedia.org/wiki/Abstract_(summary)), CC BY-SA 4.0.",
      },
      text: `In scientific writing, IMRAD or IMRaD (Introduction, Methods, Results, and Discussion) is a common organizational structure for the format of a document. IMRaD is the most prominent norm for the structure of a scientific journal article of the original research type.

An abstract is a brief summary of a research article, thesis, review, conference proceeding, or any in-depth analysis of a particular subject and is often used to help the reader quickly ascertain the paper's purpose. When used, an abstract always appears at the beginning of a manuscript or typescript, acting as the point-of-entry for any given academic paper or patent application.`,
      guided: [
        {
          id: "g4",
          type: "true-false-not-given",
          prompt: "When an abstract is used, it always appears at the beginning of the manuscript.",
          answer: "true",
          explanationVi: "Abstract luôn ở đầu, là điểm vào của bài báo.",
          evidence: "When used, an abstract always appears at the beginning of a manuscript or typescript, acting as the point-of-entry for any given academic paper or patent application.",
        },
      ],
    },
    {
      id: "r5",
      title: "Capstone: Forecast-to-Fill in gold futures (full abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2511.08571",
        title: "Forecast-to-Fill: Benchmark-Neutral Alpha and Billion-Dollar Capacity in Gold Futures (2015-2025) — arXiv:2511.08571",
        author: "Mainak Singha, Jose Aguilera-Toste, Vinayak Lahiri",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn văn abstract (cũng dùng ở bài 4).",
      },
      text: `We test whether simple, interpretable state variables-trend and momentum-can generate durable out-of-sample alpha in one of the world's most liquid assets, gold. Using a rolling 10-year training and 6-month testing walk-forward from 2015 to 2025 (2,793 trading days), we convert a smoothed trend-momentum regime signal into volatility-targeted, friction-aware positions through fractional, impact-adjusted Kelly sizing and ATR-based exits. Out of sample, the strategy delivers a Sharpe ratio of 2.88 and a maximum drawdown of 0.52 percent, net of 0.7 basis-point linear cost and a square-root impact term (gamma = 0.02). A regression on spot-gold returns yields a 43 percent annualized return (CAGR approximately 43 percent) and a 37 percent alpha (Sharpe = 2.88, IR = 2.09) at a 15 percent volatility target with beta approximately 0.03, confirming benchmark-neutral performance. Bootstrap confidence intervals ([2.49, 3.27]) and SPA tests (p = 0.000) confirm statistical significance and robustness to latency, reversal, and cost stress. We conclude that forecast-to-fill engineering-linking transparent signals to executable trades with explicit risk, cost, and impact control-can transform modest predictability into allocator-grade, billion-dollar-scalable alpha.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "Which sentence of the abstract belongs to the Methods part of IMRaD?",
          choices: [
            "Using a rolling 10-year training and 6-month testing walk-forward …",
            "We test whether simple, interpretable state variables …",
            "Out of sample, the strategy delivers a Sharpe ratio of 2.88 …",
            "We conclude that forecast-to-fill engineering …",
          ],
          answer: 0,
          explanationVi: "Using … we convert … = phương pháp. B: Introduction; C: Results; D: Discussion.",
          evidence: "Using a rolling 10-year training and 6-month testing walk-forward from 2015 to 2025 (2,793 trading days)",
        },
        {
          id: "g6",
          type: "multiple-choice",
          prompt: "What does a beta of approximately 0.03 indicate here?",
          choices: [
            "The strategy's returns barely move with spot gold",
            "The strategy is three percent riskier than gold",
            "The strategy earns 3% more than gold each year",
            "The strategy holds only 3% of its capital in gold",
          ],
          answer: 0,
          explanationVi: "Beta gần 0 → trung tính với benchmark (bài 41).",
          evidence: "at a 15 percent volatility target with beta approximately 0.03, confirming benchmark-neutral performance",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Thực thi lệnh lớn

| Thước đo / thuật toán | Định nghĩa | Khi nào dùng |
|---|---|---|
| VWAP | $\\sum p_i q_i / \\sum q_i$ trong phiên | chuẩn so sánh phổ biến; chia lệnh theo hồ sơ khối lượng |
| TWAP | trung bình giá theo thời gian; chia đều lệnh theo thời gian | khi không có dự báo khối lượng tốt |
| Implementation shortfall | (giá thực hiện − giá quyết định) × khối lượng + phí | đo **toàn bộ** chi phí từ lúc ra quyết định |

**Ví dụ có lời giải 1 (VWAP).** Khớp trong phiên: 100 HĐ @ 1 300, 300 HĐ @ 1 302, 100 HĐ @ 1 305 → VWAP $= (130\\,000 + 390\\,600 + 130\\,500)/500 = 1\\,302.2$.

**Ví dụ có lời giải 2 (implementation shortfall).** Quyết định mua 50 HĐ khi giá 1 300; giá khớp trung bình 1 301.2 → shortfall $= 1.2 \\times 50 \\times 100\\,000 = 6$ triệu đồng, chưa kể phí.

**Ví dụ có lời giải 3 (tác động căn bậc hai).** Tác động $\\approx \\sigma_{\\text{ngày}} \\sqrt{Q/V}$: $\\sigma = 1.5\\%$, lệnh bằng 1% khối lượng ngày → $1.5\\% \\times 0.1 = 0.15\\%$ ≈ 2 điểm ở mức 1 300. Gấp 4 lệnh → tác động chỉ gấp 2, nhưng **chi phí tổng** gấp 8.

\`\`\`python
import numpy as np
px = np.array([1300, 1302, 1305]); qty = np.array([100, 300, 100])
print("VWAP:", (px * qty).sum() / qty.sum())
decision, fills = 1300, np.full(50, 1301.2)
print("IS (VND):", (fills.mean() - decision) * len(fills) * 100_000)
sigma, part = 0.015, np.array([0.005, 0.01, 0.04])
print("impact %:", (sigma * np.sqrt(part) * 100).round(3))
\`\`\`

## Capstone: đọc phản biện trọn một paper

Áp dụng danh sách kiểm tra của bài 56–59 cho abstract về vàng:

| Câu hỏi | Bài viết nói | Cần kiểm tra thêm |
|---|---|---|
| Ngoài mẫu? | walk-forward 10 năm train / 6 tháng test | ✔ thiết kế tốt |
| Chi phí? | 0.7 bp + tác động căn bậc hai | thấp cho futures vàng? thử chi phí gấp đôi |
| Số lần thử? | không nêu | bao nhiêu biến thể tín hiệu, tham số ATR? (bài 57) |
| Rủi ro? | MDD 0.52% với mục tiêu biến động 15% | **rất bất thường**: biến động 15%/năm mà drawdown < 1% |
| Ý nghĩa thống kê? | bootstrap CI [2.49, 3.27], SPA p = 0.000 | CI có tính đến tự tương quan và số lần thử? |
| Kết luận? | "billion-dollar-scalable alpha" | tuyên bố mạnh — so với cụm từ rào đón ở bài 59 |

Kết luận đọc: thiết kế walk-forward và mô hình chi phí là điểm mạnh; Sharpe 2.88 cùng drawdown 0.52% là con số cần **tái lập** trước khi tin. Paper kiểm toán 91 bài (bài 56) cho thấy vì sao: phần lớn nghiên cứu thiếu số lần thử và kiểm soát rò rỉ.

## Liên hệ dự án VN30F — tổng kết khoá học

Dự án VN30F hoàn chỉnh đi qua đúng thứ tự IMRaD: **câu hỏi** (bài 52–53) → **dữ liệu và phương pháp** không rò rỉ (bài 46–48, 58) → **kết quả** sau chi phí, có khoảng tin cậy và số lần thử (bài 56–57) → **thảo luận** giới hạn và rủi ro (bài 59) → **thực thi** với VWAP/TWAP và đo implementation shortfall (bài 60).`,
    en: `## Executing large orders

| Measure / algorithm | Definition | When to use |
|---|---|---|
| VWAP | $\\sum p_i q_i / \\sum q_i$ over the session | a common benchmark; slice the order by the volume profile |
| TWAP | the time-averaged price; slice the order evenly over time | when there is no good volume forecast |
| Implementation shortfall | (execution price − decision price) × quantity + fees | measures the **whole** cost from the moment of decision |

**Worked example 1 (VWAP).** Fills in the session: 100 contracts @ 1,300, 300 @ 1,302, 100 @ 1,305 → VWAP $= (130\\,000 + 390\\,600 + 130\\,500)/500 = 1\\,302.2$.

**Worked example 2 (implementation shortfall).** Decide to buy 50 contracts at 1,300; average fill 1,301.2 → shortfall $= 1.2 \\times 50 \\times 100\\,000 = 6$ million VND, before fees.

**Worked example 3 (square-root impact).** Impact $\\approx \\sigma_{\\text{daily}} \\sqrt{Q/V}$: $\\sigma = 1.5\\%$ and an order equal to 1% of daily volume → $1.5\\% \\times 0.1 = 0.15\\%$ ≈ 2 points at 1,300. A 4× larger order → only 2× the impact, but 8× the **total cost**.

\`\`\`python
import numpy as np
px = np.array([1300, 1302, 1305]); qty = np.array([100, 300, 100])
print("VWAP:", (px * qty).sum() / qty.sum())
decision, fills = 1300, np.full(50, 1301.2)
print("IS (VND):", (fills.mean() - decision) * len(fills) * 100_000)
sigma, part = 0.015, np.array([0.005, 0.01, 0.04])
print("impact %:", (sigma * np.sqrt(part) * 100).round(3))
\`\`\`

## Capstone: critically reading a whole paper

Apply the checklist from lessons 56–59 to the gold abstract:

| Question | The paper says | Still to check |
|---|---|---|
| Out of sample? | walk-forward, 10-year train / 6-month test | ✔ good design |
| Costs? | 0.7 bp + square-root impact | low for gold futures? try doubled costs |
| Number of trials? | not stated | how many signal variants and ATR settings? (lesson 57) |
| Risk? | MDD 0.52% with a 15% volatility target | **very unusual**: 15% annual volatility yet drawdown < 1% |
| Statistical significance? | bootstrap CI [2.49, 3.27], SPA p = 0.000 | does the CI allow for autocorrelation and the number of trials? |
| Conclusion? | "billion-dollar-scalable alpha" | a strong claim — compare with the hedging language in lesson 59 |

Reading verdict: the walk-forward design and the cost model are strengths; a Sharpe of 2.88 together with a 0.52% drawdown is a number to **reproduce** before believing. The audit of 91 papers (lesson 56) shows why: most studies lack trial counts and leakage controls.

## Link to the VN30F project — course wrap-up

A complete VN30F project follows the IMRaD order: a **question** (lessons 52–53) → leakage-free **data and methods** (lessons 46–48, 58) → **results** after costs, with confidence intervals and trial counts (lessons 56–57) → a **discussion** of limits and risk (lesson 59) → **execution** with VWAP/TWAP and measured implementation shortfall (lesson 60).`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "According to a 2019 study, roughly what share of Forex trading was performed by algorithms?",
      choices: ["About 92%", "About 29%", "About 50%", "About 9%"],
      answer: 0,
      explanationVi: "Khoảng 92%.",
      evidence: "A 2019 study showed that around 92% of trading in the Forex market was performed by trading algorithms rather than humans.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Algorithmic trading is available only to large institutions.",
      answer: "false",
      explanationVi: "Nhà đầu tư cá nhân cũng dùng được bằng công cụ bán lẻ.",
      evidence: "However, it is also available to private traders using simple retail tools.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "VWAP is used both as an execution benchmark and as a technical ____.",
      answer: "indicator",
      explanationVi: "Vừa là chuẩn so sánh thực thi, vừa là chỉ báo kỹ thuật.",
      evidence: "and is used both as an execution benchmark and as a technical indicator",
    },
    {
      id: "q4",
      type: "multiple-choice",
      prompt: "What is agency trading largely concerned with?",
      choices: [
        "Minimizing implementation shortfall and finding liquidity",
        "Maximizing the number of trades made each session",
        "Predicting the direction of the market each morning",
        "Lowering the commissions charged by exchanges",
      ],
      answer: 0,
      explanationVi: "Giảm implementation shortfall và tìm thanh khoản.",
      evidence: "Agency trading is largely concerned with minimizing implementation shortfall and finding liquidity.",
    },
    {
      id: "q5",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "VWAP", definition: "total value traded divided by total volume over a period" },
        { term: "implementation shortfall", definition: "the gap between decision price and final execution price" },
        { term: "IMRaD", definition: "the Introduction–Methods–Results–Discussion structure of a paper" },
      ],
      explanationVi: "Ba khái niệm chính của bài cuối.",
      evidence: "In finance, volume-weighted average price (VWAP) is the ratio of the total value traded in a security to the total volume of transactions over a defined period, typically a single trading session.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "Which statistical evidence does the gold-futures abstract report?",
      choices: [
        "Bootstrap confidence intervals and SPA tests",
        "A Bonferroni correction for every trial",
        "A deflated Sharpe ratio and trial count",
        "A Ljung–Box test on the strategy returns",
      ],
      answer: 0,
      explanationVi: "Bootstrap CI [2.49, 3.27] và SPA test. Không nêu số lần thử hay deflated Sharpe — điểm cần hỏi thêm.",
      evidence: "Bootstrap confidence intervals ([2.49, 3.27]) and SPA tests (p = 0.000) confirm statistical significance and robustness to latency, reversal, and cost stress.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The gold-futures paper reports how many strategy variants were tested before the final one.",
      answer: "not-given",
      explanationVi: "Abstract không nói số lần thử.",
      evidence: "We test whether simple, interpretable state variables-trend and momentum-can generate durable out-of-sample alpha in one of the world's most liquid assets, gold.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two or three sentences, give your critical verdict on the gold-futures abstract using what you learned in lessons 56–59.",
      answer:
        "The study uses a sound walk-forward design and models both linear costs and square-root market impact, which are real strengths. However, a Sharpe ratio of 2.88 with only a 0.52 percent maximum drawdown at a 15 percent volatility target is unusually good, and the abstract does not report how many variants were tried, so the result should be reproduced and deflated before the strong claim of billion-dollar-scalable alpha is accepted.",
      explanationVi: "Đủ ý: điểm mạnh (walk-forward, chi phí) + điểm đáng ngờ (Sharpe/MDD, thiếu số lần thử) + kết luận thận trọng.",
      evidence: "Out of sample, the strategy delivers a Sharpe ratio of 2.88 and a maximum drawdown of 0.52 percent, net of 0.7 basis-point linear cost and a square-root impact term (gamma = 0.02).",
    },
  ],
  glossary: [
    {
      id: "algorithmic-trading",
      term: "algorithmic trading",
      pos: "noun",
      definitionEn: "Executing orders with automated, pre-programmed instructions.",
      meaningVi: "giao dịch thuật toán",
      exampleSentence:
        "Algorithmic trading is a method of executing orders using automated pre-programmed trading instructions accounting for variables such as time, price, and volume.",
      kind: "technical",
    },
    {
      id: "implementation-shortfall",
      term: "implementation shortfall",
      pos: "noun",
      definitionEn: "The total cost between the decision price and the final execution price.",
      meaningVi: "chi phí thực thi (implementation shortfall)",
      exampleSentence: "Agency trading is largely concerned with minimizing implementation shortfall and finding liquidity.",
      kind: "technical",
    },
    {
      id: "decision-price",
      term: "decision price",
      pos: "noun",
      definitionEn: "The market price at the moment the decision to trade is made.",
      meaningVi: "giá tại thời điểm quyết định",
      exampleSentence:
        "In financial markets, implementation shortfall is the difference between the decision price and the final execution price (including commissions, taxes, etc.) for a trade.",
      kind: "technical",
    },
    {
      id: "vwap",
      term: "volume-weighted average price",
      pos: "noun",
      definitionEn: "Average traded price weighted by the size of each trade.",
      meaningVi: "giá bình quân gia quyền theo khối lượng (VWAP)",
      exampleSentence:
        "In finance, volume-weighted average price (VWAP) is the ratio of the total value traded in a security to the total volume of transactions over a defined period, typically a single trading session.",
      kind: "technical",
    },
    {
      id: "execution-benchmark",
      term: "execution benchmark",
      pos: "noun",
      definitionEn: "A reference price used to judge how well an order was executed.",
      meaningVi: "chuẩn so sánh thực thi",
      exampleSentence:
        "It is a measure of the average price at which the security has traded during that period, weighted by transaction size, and is used both as an execution benchmark and as a technical indicator.",
      kind: "technical",
    },
    {
      id: "en-masse",
      term: "en masse",
      pos: "adverb",
      definitionEn: "All together at once.",
      meaningVi: "cùng một lúc, ồ ạt",
      exampleSentence:
        "A TWAP strategy underpins more sophisticated ways of buying and selling than simply executing orders en masse: for example, dumping a huge number of shares in one block is likely to affect market perceptions, with an adverse effect on the price.",
      kind: "academic",
    },
    {
      id: "imrad",
      term: "IMRaD",
      pos: "noun",
      definitionEn: "The Introduction, Methods, Results and Discussion structure of research papers.",
      meaningVi: "cấu trúc IMRaD",
      exampleSentence: "IMRaD is the most prominent norm for the structure of a scientific journal article of the original research type.",
      kind: "academic",
    },
    {
      id: "abstract",
      term: "abstract",
      pos: "noun",
      definitionEn: "A short summary at the start of a research paper.",
      meaningVi: "tóm tắt (abstract)",
      exampleSentence:
        "An abstract is a brief summary of a research article, thesis, review, conference proceeding, or any in-depth analysis of a particular subject and is often used to help the reader quickly ascertain the paper's purpose.",
      kind: "academic",
    },
    {
      id: "ascertain",
      term: "ascertain",
      pos: "verb",
      definitionEn: "To find out for certain.",
      meaningVi: "xác định, nắm được",
      exampleSentence:
        "An abstract is a brief summary of a research article, thesis, review, conference proceeding, or any in-depth analysis of a particular subject and is often used to help the reader quickly ascertain the paper's purpose.",
      kind: "academic",
    },
    {
      id: "benchmark-neutral",
      term: "benchmark-neutral",
      pos: "adjective",
      definitionEn: "Having almost no exposure to the benchmark's movements (beta near zero).",
      meaningVi: "trung tính với chỉ số chuẩn",
      exampleSentence:
        "A regression on spot-gold returns yields a 43 percent annualized return (CAGR approximately 43 percent) and a 37 percent alpha (Sharpe = 2.88, IR = 2.09) at a 15 percent volatility target with beta approximately 0.03, confirming benchmark-neutral performance.",
      kind: "technical",
    },
  ],
};
