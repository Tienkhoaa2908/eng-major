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

export const lesson49: Lesson = {
  id: "futures-options",
  number: 49,
  moduleId: "m9",
  title: { en: "Futures and options", vi: "Hợp đồng tương lai và quyền chọn" },
  readingSkill: "Điều kiện",
  objectivesVi: [
    "Phân biệt hợp đồng tương lai, hợp đồng kỳ hạn và quyền chọn; vị thế mua (long) và bán (short).",
    "Tính lãi/lỗ và đòn bẩy của một hợp đồng VN30F khi biết hệ số nhân và tỷ lệ ký quỹ.",
    "Tính payoff của quyền chọn mua/bán và dùng ngang giá put–call.",
    "Đọc câu điều kiện: if … then, depending on, on or before, (if the prediction is correct).",
  ],
  prerequisites: ["financial-markets", "returns-compounding", "monte-carlo"],
  readingSkillDetail: {
    explanationVi: `Hợp đồng tài chính là chuỗi **điều kiện**: ai được gì, khi nào, nếu giá đi đâu. Đề đọc hiểu thường đổi điều kiện để tạo câu sai.

| Tín hiệu | Ví dụ rút gọn | Cách đọc |
|---|---|---|
| **the right, but not the obligation** | the right, but not the obligation, to buy | quyền, không phải nghĩa vụ — khác futures |
| **on or before …, depending on** | on or before a specified date, depending on the style | kiểu Âu (đúng ngày) / kiểu Mỹ (trước hoặc đúng ngày) |
| **if … above …, while if … below …** | if the price at expiry is above the strike, the call will be exercised | hai nhánh — mỗi nhánh một quyền chọn |
| **(if the prediction is correct)** | will yield a profit (if the prediction is correct) | lợi nhuận chỉ có khi điều kiện đúng |

Mẹo: với mỗi câu, tự viết "nếu … thì …" bằng tiếng Việt. Câu đề bỏ mất điều kiện trong ngoặc thường là đáp án FALSE hoặc NOT GIVEN.`,
    examples: [
      "In finance, an option is a contract which conveys to its owner, the holder, the right, but not the obligation, to buy or sell a specific quantity of an underlying asset or instrument at a specified strike price on or before a specified date, depending on the style of the option.",
      "This is because if the price at expiry is above the strike price, the call will be exercised, while if it is below, the put will be exercised, and thus in either case one unit of the asset will be purchased for the strike price, exactly as in a forward contract.",
      "However, futures contracts also offer opportunities for speculation in that a trader who predicts that the price of an asset will move in a particular direction can contract to buy or sell it in the future at a price which (if the prediction is correct) will yield a profit.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does the buyer of an option get?",
      choices: [
        "The right, but not the obligation, to buy or sell the asset",
        "The obligation to buy the asset at the market price later",
        "A fixed interest payment until the contract expires",
        "Ownership of the underlying asset from the first day",
      ],
      answer: 0,
      explanationVi: "Quyền chọn = quyền, không phải nghĩa vụ. B mô tả gần với futures.",
      evidence: "the right, but not the obligation, to buy or sell a specific quantity of an underlying asset or instrument",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: a futures contract is a derivative because its value comes from an underlying asset.",
      answer: "true",
      explanationVi: "Giá trị phái sinh từ tài sản cơ sở → derivative.",
      evidence: "Because it derives its value from the value of the underlying asset, a futures contract is a derivative.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Futures contract",
      level: "C1",
      source: wiki("Futures contract", "Futures_contract", 1385327378, "; trích đoạn 1, 2, 5 và 6"),
      text: `In finance, a futures contract (often just called a future) is a standardized legal contract to buy or sell something at a predetermined price for delivery at a specified time in the future, between parties not yet known to each other. The item transacted is usually a commodity or financial instrument. The predetermined price of the contract is known as the forward price or delivery price. The specified time in the future when delivery and payment occur is known as the delivery date. Because it derives its value from the value of the underlying asset, a futures contract is a derivative. Futures contracts are widely used for hedging price risk and for speculative trading in commodities, currencies, and financial instruments.

Futures contracts are traded at futures exchanges, which act as a marketplace between buyers and sellers. The party who agrees to buy the underlying asset at the agreed futures price on the delivery date is said to be the long position holder, while the party who agrees to sell (deliver) the underlying asset at the agreed futures price on the delivery date is said to be the short position holder. As both parties risk their counter-party reneging if the price goes against them, the contract may involve both parties lodging a margin of the value of the contract with a mutually trusted third party for security. For example, in gold futures trading, the margin varies between 2% and 20% depending on the volatility of the spot market.

The original use of futures contracts mitigates the risk of price or exchange rate movements by allowing parties to fix prices or rates in advance for future transactions. This could be advantageous when (for example) a party expects to receive payment in foreign currency in the future and wishes to guard against an unfavorable movement of the currency in the interval before payment is received.

However, futures contracts also offer opportunities for speculation in that a trader who predicts that the price of an asset will move in a particular direction can contract to buy or sell it in the future at a price which (if the prediction is correct) will yield a profit. In particular, if the speculator is able to profit, then the underlying commodity that the speculator traded would have been saved during a time of surplus and sold during a time of need, offering the consumers of the commodity a more favorable distribution of the commodity over time.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Who is the short position holder in a futures contract?",
          choices: [
            "The party who agrees to sell the asset on the delivery date",
            "The party who agrees to buy the asset on the delivery date",
            "The exchange that acts as a marketplace for both sides",
            "The third party that holds the margin for security",
          ],
          answer: 0,
          explanationVi: "Short = bên cam kết bán/giao. B là long — đảo vai trò.",
          evidence: "the party who agrees to sell (deliver) the underlying asset at the agreed futures price on the delivery date is said to be the short position holder",
        },
      ],
    },
    {
      id: "r2",
      title: "Option (finance)",
      level: "B2",
      source: wiki("Option (finance)", "Option_(finance)", 1388340982),
      text: `In finance, an option is a contract which conveys to its owner, the holder, the right, but not the obligation, to buy or sell a specific quantity of an underlying asset or instrument at a specified strike price on or before a specified date, depending on the style of the option.

Options are typically acquired by purchase, as a form of compensation, or as part of a complex financial transaction. Thus, they are also a form of asset (or contingent liability) and have a valuation that may depend on a complex relationship between underlying asset price, time until expiration, market volatility, the risk-free rate of interest, and the strike price of the option.

Options may be traded between private parties in over-the-counter (OTC) transactions, or they may be exchange-traded in live, public markets in the form of standardized contracts.`,
      guided: [
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "Which factor is NOT listed as affecting an option's valuation?",
          choices: ["The holder's own trading experience", "The time until expiration", "The level of market volatility", "The risk-free rate of interest"],
          answer: 0,
          explanationVi: "Năm yếu tố: giá tài sản cơ sở, thời gian, biến động, lãi suất phi rủi ro, giá thực hiện.",
          evidence:
            "have a valuation that may depend on a complex relationship between underlying asset price, time until expiration, market volatility, the risk-free rate of interest, and the strike price of the option",
        },
      ],
    },
    {
      id: "r3",
      title: "Forward contract",
      level: "B2",
      source: wiki("Forward contract", "Forward_contract", 1363294466, "; trích đoạn đầu"),
      text: `In finance, a forward contract, or simply a forward, is a non-standardized contract between two parties to buy or sell an asset at a specified future time at a price agreed on in the contract, making it a type of derivative instrument. The party agreeing to buy the underlying asset in the future assumes a long position, and the party agreeing to sell the asset in the future assumes a short position. The price agreed upon is called the delivery price, which is equal to the forward price at the time the contract is entered into.`,
      guided: [
        {
          id: "g3",
          type: "true-false-not-given",
          prompt: "Like a futures contract, a forward contract is standardized.",
          answer: "false",
          explanationVi: "Forward: KHÔNG chuẩn hoá (thoả thuận riêng). Futures: chuẩn hoá, giao dịch trên sàn.",
          evidence: "is a non-standardized contract between two parties to buy or sell an asset at a specified future time",
        },
      ],
    },
    {
      id: "r4",
      title: "Margin (finance)",
      level: "C1",
      source: wiki("Margin (finance)", "Margin_(finance)", 1386401669),
      text: `In finance, margin is the collateral that a holder of a financial instrument has to deposit with a counterparty (most often a broker or an exchange) to cover some or all of the credit risk the holder poses for the counterparty. This risk can arise if the holder has done any of the following:

Borrowed cash from the counterparty to buy financial instruments,
Borrowed financial instruments to sell them short,
Entered into a derivative contract.

The collateral for a margin account can be the cash deposited in the account or securities provided, and represents the funds available to the account holder for further share trading. On United States futures exchanges, margins were formerly called performance bonds. Most of the exchanges today use SPAN ("Standard Portfolio Analysis of Risk") methodology, which was developed by the Chicago Mercantile Exchange in 1988, for calculating margins for options and futures.`,
      guided: [
        {
          id: "g4",
          type: "cloze",
          prompt: "On United States futures exchanges, margins were formerly called performance ____.",
          answer: "bonds",
          accept: ["bond"],
          explanationVi: "Tên cũ: performance bonds.",
          evidence: "On United States futures exchanges, margins were formerly called performance bonds.",
        },
      ],
    },
    {
      id: "r5",
      title: "Hedge (finance)",
      level: "B2",
      source: wiki("Hedge (finance)", "Hedge_(finance)", 1385993524),
      text: `In finance, a hedge is an investment or contract that reduces the risk of losing money on another investment or business activity. Taking out a hedge is called hedging. It usually means taking an opposite position in a related asset, so that a loss on one is offset by a gain on the other. Hedges can be made with futures, forward contracts, options, swaps, insurance, and other financial instruments.

Investors and businesses use hedges to manage risks such as changes in commodity prices, share prices, exchange rates, interest rates, credit and market volatility. For example, a farmer can sell wheat futures to lock in a price before harvest, and an airline can buy oil futures to fix its fuel costs. Investors also use techniques such as pairs trades and index futures to protect a share purchase against a market fall. Hedging and investing are closely linked, as a position that is a good hedge for one person can be a good investment for another. Some hedges need no financial instruments. A "natural hedge" matches revenues and costs, for example by earning and spending in the same currency.

Hedging has costs and limits. It protects against a loss, but it also gives up some or all of any gain. It rarely removes risk completely, as the other party to a contract may fail to pay and the hedge may not match the original exposure exactly. Futures markets for hedging farm prices began in the 19th century and now also cover energy, metals, currencies and interest rates.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "According to the text, what is a cost of hedging?",
          choices: [
            "It gives up some or all of any gain",
            "It always removes the risk of loss completely",
            "It can only be done with futures contracts",
            "It doubles the size of the original exposure",
          ],
          answer: 0,
          explanationVi: "Phòng hộ đổi lại mất phần lãi. B phóng đại (bài nói 'rarely removes risk completely').",
          evidence: "It protects against a loss, but it also gives up some or all of any gain.",
        },
      ],
    },
    {
      id: "r6",
      title: "Put–call parity",
      level: "C1",
      source: wiki("Put–call parity", "Put%E2%80%93call_parity", 1371091504),
      text: `In financial mathematics, the put–call parity defines a relationship between the price of a European call option and European put option, both with the identical strike price and expiry, namely that a portfolio of a long call option and a short put option is equivalent to (and hence has the same value as) a single forward contract at this strike price and expiry. This is because if the price at expiry is above the strike price, the call will be exercised, while if it is below, the put will be exercised, and thus in either case one unit of the asset will be purchased for the strike price, exactly as in a forward contract.

The validity of this relationship requires that certain assumptions be satisfied; these are specified and the relationship is derived below. In practice transaction costs and financing costs (leverage) mean this relationship will not exactly hold, but in liquid markets the relationship is close to exact.`,
      guided: [
        {
          id: "g6",
          type: "true-false-not-given",
          prompt: "Because of transaction and financing costs, put–call parity does not hold exactly in practice.",
          answer: "true",
          explanationVi: "Thực tế không chính xác tuyệt đối, nhưng gần đúng ở thị trường thanh khoản.",
          evidence: "In practice transaction costs and financing costs (leverage) mean this relationship will not exactly hold, but in liquid markets the relationship is close to exact.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Ba loại hợp đồng phái sinh

| | Kỳ hạn (forward) | Tương lai (futures) | Quyền chọn (option) |
|---|---|---|---|
| Chuẩn hoá, trên sàn | không (OTC) | có | có hoặc OTC |
| Nghĩa vụ | hai bên đều phải thực hiện | hai bên đều phải thực hiện | người mua có **quyền**, người bán có nghĩa vụ |
| Trả tiền ban đầu | thường 0 | **ký quỹ** | **phí quyền chọn** (premium) |
| Lãi/lỗ hằng ngày | cuối kỳ | **đánh giá lại theo thị trường** mỗi ngày | theo giá quyền chọn |

## VN30F: đòn bẩy qua ký quỹ

Hợp đồng tương lai chỉ số VN30 có hệ số nhân **100 000 đồng/điểm**.

**Ví dụ có lời giải 1.** Mua (long) 1 hợp đồng ở 1 300 điểm → giá trị danh nghĩa $1\\,300 \\times 100\\,000 = 130$ triệu đồng. Giả sử tỷ lệ ký quỹ 20% → ký quỹ 26 triệu.
- Chỉ số tăng lên 1 320 (+1.54%): lãi $20 \\times 100\\,000 = 2$ triệu = **+7.7%** trên ký quỹ.
- Chỉ số giảm về 1 274 (−2%): lỗ 2.6 triệu = **−10%** ký quỹ.
Đòn bẩy $= 1/0.2 = 5\\times$: biến động phần trăm của vốn gấp 5 lần biến động chỉ số.

## Payoff quyền chọn

$$\\text{Call: } \\max(S_T - K, 0) \\qquad \\text{Put: } \\max(K - S_T, 0)$$

**Ví dụ có lời giải 2.** Quyền chọn mua $K = 1\\,300$, phí 30 điểm. Đáo hạn:
- $S_T = 1\\,360$: payoff 60, lãi ròng 30.
- $S_T = 1\\,280$: payoff 0, lỗ đúng phí 30 — **lỗ tối đa bị chặn**, khác hẳn futures.

## Ngang giá put–call

$$C - P = S_0 - K e^{-rT}$$

**Ví dụ có lời giải 3.** $S_0 = K = 100$, $r = 5\\%$, $T = 1$: $C - P = 100 - 95.12 = 4.88$. Nếu $C = 10.45$ (Black–Scholes, bài 50) thì $P = 10.45 - 4.88 = 5.57$. Nếu thị trường niêm yết $P = 6.50$, có thể mua call + bán put + bán khống cổ phiếu... để kiếm chênh lệch (trước chi phí).

\`\`\`python
import numpy as np
mult, margin_rate = 100_000, 0.20
F0, F1 = 1300, np.array([1274, 1300, 1320])
pnl = (F1 - F0) * mult
print(pnl, pnl / (F0 * mult * margin_rate))   # lãi/lỗ và % trên ký quỹ
S = np.arange(1200, 1401, 50)
print(np.maximum(S - 1300, 0) - 30)            # lãi ròng quyền chọn mua
\`\`\`

## Liên hệ dự án VN30F

Backtest VN30F phải tính: hệ số nhân, ký quỹ (để tính lợi suất trên vốn), đánh giá lại hằng ngày, phí giao dịch và **cuộn hợp đồng** khi đáo hạn (thứ Năm thứ ba của tháng). Lợi suất trên ký quỹ có thể khác rất xa lợi suất của chỉ số.`,
    en: `## Three kinds of derivative contract

| | Forward | Futures | Option |
|---|---|---|---|
| Standardized, exchange-traded | no (OTC) | yes | yes or OTC |
| Obligation | both sides must perform | both sides must perform | the buyer has a **right**, the seller an obligation |
| Upfront payment | usually 0 | **margin** | **option premium** |
| Daily profit and loss | at the end | **marked to market** every day | through the option price |

## VN30F: leverage through margin

The VN30 index futures contract has a multiplier of **100,000 VND per point**.

**Worked example 1.** Buy (go long) 1 contract at 1,300 points → notional value $1\\,300 \\times 100\\,000 = 130$ million VND. Assume a 20% margin rate → margin of 26 million.
- The index rises to 1,320 (+1.54%): profit $20 \\times 100\\,000 = 2$ million = **+7.7%** on margin.
- The index falls to 1,274 (−2%): loss of 2.6 million = **−10%** of margin.
Leverage $= 1/0.2 = 5\\times$: the percentage change in capital is five times the change in the index.

## Option payoffs

$$\\text{Call: } \\max(S_T - K, 0) \\qquad \\text{Put: } \\max(K - S_T, 0)$$

**Worked example 2.** A call with $K = 1\\,300$ and a premium of 30 points. At expiry:
- $S_T = 1\\,360$: payoff 60, net profit 30.
- $S_T = 1\\,280$: payoff 0, loss equal to the premium of 30 — the **maximum loss is capped**, unlike futures.

## Put–call parity

$$C - P = S_0 - K e^{-rT}$$

**Worked example 3.** $S_0 = K = 100$, $r = 5\\%$, $T = 1$: $C - P = 100 - 95.12 = 4.88$. If $C = 10.45$ (Black–Scholes, lesson 50) then $P = 10.45 - 4.88 = 5.57$. If the market quotes $P = 6.50$, one could buy the call, sell the put and short the stock to capture the gap (before costs).

\`\`\`python
import numpy as np
mult, margin_rate = 100_000, 0.20
F0, F1 = 1300, np.array([1274, 1300, 1320])
pnl = (F1 - F0) * mult
print(pnl, pnl / (F0 * mult * margin_rate))   # P&L and % on margin
S = np.arange(1200, 1401, 50)
print(np.maximum(S - 1300, 0) - 30)            # net profit of the call
\`\`\`

## Link to the VN30F project

A VN30F backtest must account for the multiplier, the margin (to compute the return on capital), daily marking to market, trading fees and **rolling the contract** at expiry (the third Thursday of the month). The return on margin can differ greatly from the return of the index.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "In gold futures trading, what does the margin depend on?",
      choices: [
        "The volatility of the spot market",
        "The number of contracts traded",
        "The delivery date of the contract",
        "The credit score of each trader",
      ],
      answer: 0,
      explanationVi: "Ký quỹ vàng 2–20% tuỳ độ biến động thị trường giao ngay.",
      evidence: "For example, in gold futures trading, the margin varies between 2% and 20% depending on the volatility of the spot market.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "A speculator in futures always makes a profit.",
      answer: "false",
      explanationVi: "Chỉ lãi nếu dự đoán đúng — điều kiện trong ngoặc.",
      evidence: "can contract to buy or sell it in the future at a price which (if the prediction is correct) will yield a profit",
    },
    {
      id: "q3",
      type: "multiple-choice",
      prompt: "According to put–call parity, a long call plus a short put is equivalent to what?",
      choices: [
        "A single forward contract at the same strike and expiry",
        "A long put option with a lower strike price",
        "A risk-free bond that matures at the same date",
        "A short position in the underlying asset today",
      ],
      answer: 0,
      explanationVi: "Long call + short put = forward cùng giá thực hiện và kỳ hạn.",
      evidence: "a portfolio of a long call option and a short put option is equivalent to (and hence has the same value as) a single forward contract at this strike price and expiry",
    },
    {
      id: "q4",
      type: "cloze",
      prompt: "Taking an opposite position in a related asset so that a loss on one is offset by a gain on the other is called ____.",
      answer: "hedging",
      explanationVi: "Phòng hộ (hedging).",
      evidence: "Taking out a hedge is called hedging.",
    },
    {
      id: "q5",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "long position", definition: "agrees to buy the underlying asset" },
        { term: "strike price", definition: "the price at which an option can be exercised" },
        { term: "margin", definition: "collateral deposited to cover credit risk" },
      ],
      explanationVi: "Ba khái niệm hợp đồng cơ bản.",
      evidence: "The party agreeing to buy the underlying asset in the future assumes a long position, and the party agreeing to sell the asset in the future assumes a short position.",
    },
    {
      id: "q6",
      type: "true-false-not-given",
      prompt: "SPAN was developed by the Chicago Mercantile Exchange in 1988.",
      answer: "true",
      explanationVi: "SPAN: CME, 1988.",
      evidence: "Most of the exchanges today use SPAN (\"Standard Portfolio Analysis of Risk\") methodology, which was developed by the Chicago Mercantile Exchange in 1988, for calculating margins for options and futures.",
    },
    {
      id: "q7",
      type: "multiple-choice",
      prompt: "Why does a futures contract involve margin?",
      choices: [
        "Both parties risk the other side reneging if the price moves against them",
        "The exchange charges margin as its main trading fee on every contract",
        "Margin is the price that the buyer pays to own the option right",
        "Margin removes the need for any daily settlement of profits and losses",
      ],
      answer: 0,
      explanationVi: "Ký quỹ để bảo đảm khi bên kia bội ước. C là định nghĩa phí quyền chọn — nhầm khái niệm.",
      evidence: "As both parties risk their counter-party reneging if the price goes against them, the contract may involve both parties lodging a margin",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, compare the risk of buying a VN30F futures contract with buying a call option on the same index.",
      answer:
        "A long futures position gains and loses point for point with the index, so with margin leverage the loss can exceed what was expected and is not capped. A call option gives the right but not the obligation to buy, so the maximum loss is the premium paid, while the gain grows if the index rises above the strike.",
      explanationVi: "Đủ ý: futures lỗ không chặn (đòn bẩy); call lỗ tối đa = phí.",
      evidence: "the right, but not the obligation, to buy or sell a specific quantity of an underlying asset or instrument",
    },
  ],
  glossary: [
    {
      id: "futures-contract",
      term: "futures contract",
      pos: "noun",
      definitionEn: "A standardized exchange-traded contract to buy or sell an asset at a set price on a future date.",
      meaningVi: "hợp đồng tương lai",
      exampleSentence: "Because it derives its value from the value of the underlying asset, a futures contract is a derivative.",
      kind: "technical",
    },
    {
      id: "derivative",
      term: "derivative",
      pos: "noun",
      definitionEn: "A contract whose value comes from an underlying asset.",
      meaningVi: "công cụ phái sinh",
      exampleSentence:
        "In finance, a forward contract, or simply a forward, is a non-standardized contract between two parties to buy or sell an asset at a specified future time at a price agreed on in the contract, making it a type of derivative instrument.",
      kind: "technical",
    },
    {
      id: "underlying-asset",
      term: "underlying asset",
      pos: "noun",
      definitionEn: "The asset whose price determines a derivative's value.",
      meaningVi: "tài sản cơ sở",
      exampleSentence:
        "Futures contracts are traded at futures exchanges, which act as a marketplace between buyers and sellers. The party who agrees to buy the underlying asset at the agreed futures price on the delivery date is said to be the long position holder, while the party who agrees to sell (deliver) the underlying asset at the agreed futures price on the delivery date is said to be the short position holder.",
      kind: "technical",
    },
    {
      id: "strike-price",
      term: "strike price",
      pos: "noun",
      definitionEn: "The fixed price at which an option holder may buy or sell.",
      meaningVi: "giá thực hiện",
      exampleSentence:
        "In finance, an option is a contract which conveys to its owner, the holder, the right, but not the obligation, to buy or sell a specific quantity of an underlying asset or instrument at a specified strike price on or before a specified date, depending on the style of the option.",
      kind: "technical",
    },
    {
      id: "over-the-counter",
      term: "over-the-counter",
      pos: "adjective",
      definitionEn: "Traded directly between two parties rather than on an exchange.",
      meaningVi: "phi tập trung (OTC)",
      exampleSentence:
        "Options may be traded between private parties in over-the-counter (OTC) transactions, or they may be exchange-traded in live, public markets in the form of standardized contracts.",
      kind: "technical",
    },
    {
      id: "margin",
      term: "margin",
      pos: "noun",
      definitionEn: "Collateral deposited with a broker or exchange to cover credit risk.",
      meaningVi: "ký quỹ",
      exampleSentence:
        "In finance, margin is the collateral that a holder of a financial instrument has to deposit with a counterparty (most often a broker or an exchange) to cover some or all of the credit risk the holder poses for the counterparty.",
      kind: "technical",
    },
    {
      id: "collateral",
      term: "collateral",
      pos: "noun",
      definitionEn: "Assets pledged to secure an obligation.",
      meaningVi: "tài sản bảo đảm",
      exampleSentence:
        "The collateral for a margin account can be the cash deposited in the account or securities provided, and represents the funds available to the account holder for further share trading.",
      kind: "academic",
    },
    {
      id: "hedge",
      term: "hedge",
      pos: "noun",
      definitionEn: "A position that reduces the risk of losses on another position.",
      meaningVi: "vị thế phòng hộ",
      exampleSentence: "In finance, a hedge is an investment or contract that reduces the risk of losing money on another investment or business activity.",
      kind: "technical",
    },
    {
      id: "speculation",
      term: "speculation",
      pos: "noun",
      definitionEn: "Trading to profit from predicted price moves rather than to reduce risk.",
      meaningVi: "đầu cơ",
      exampleSentence:
        "However, futures contracts also offer opportunities for speculation in that a trader who predicts that the price of an asset will move in a particular direction can contract to buy or sell it in the future at a price which (if the prediction is correct) will yield a profit.",
      kind: "academic",
    },
    {
      id: "put-call-parity",
      term: "put–call parity",
      pos: "noun",
      definitionEn: "The no-arbitrage link between European call and put prices with the same strike and expiry.",
      meaningVi: "ngang giá quyền chọn mua–bán",
      exampleSentence:
        "In financial mathematics, the put–call parity defines a relationship between the price of a European call option and European put option, both with the identical strike price and expiry, namely that a portfolio of a long call option and a short put option is equivalent to (and hence has the same value as) a single forward contract at this strike price and expiry.",
      kind: "technical",
    },
  ],
};
