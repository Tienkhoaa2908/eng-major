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

export const lesson51: Lesson = {
  id: "market-microstructure",
  number: 51,
  moduleId: "m9",
  title: { en: "Market microstructure: order books, bid–ask spread and liquidity", vi: "Vi cấu trúc thị trường" },
  readingSkill: "Mô tả cơ chế",
  objectivesVi: [
    "Mô tả sổ lệnh, giá chào mua/chào bán, giá giữa và cách lệnh thị trường khớp qua nhiều mức giá.",
    "Tính chênh lệch giá mua–bán, chênh lệch tương đối và trượt giá của một lệnh lớn.",
    "Giải thích vai trò của nhà tạo lập thị trường và giao dịch tần suất cao đối với thanh khoản.",
    "Đọc mô tả cơ chế: by …ing, uses X to determine Y, aims to …, while …",
  ],
  prerequisites: ["financial-markets", "futures-options", "garch-volatility"],
  readingSkillDetail: {
    explanationVi: `Đoạn văn mô tả **cơ chế** trả lời: ai làm gì, bằng công cụ nào, để đạt gì, và hệ quả ra sao.

| Tín hiệu | Ví dụ rút gọn | Câu hỏi cần trả lời |
|---|---|---|
| **uses X to determine Y** | A matching engine uses the book to determine which orders can be executed | công cụ → chức năng |
| **by …ing** | provides liquidity by regularly quoting prices | bằng cách nào |
| **aims to …, while …** | aims to earn the spread, while managing the inventory and price risk | mục tiêu + ràng buộc |
| **By …, X make it easier for …** | By standing ready to trade on either side, market makers make it easier … | hệ quả cho người khác |

Mẹo: vẽ sơ đồ "người tham gia → hành động → kết quả". Câu hỏi kiểu "How do market makers provide liquidity?" luôn có đáp án nằm sau chữ **by**.`,
    examples: [
      "A matching engine uses the book to determine which orders can be fully or partially executed.",
      "A market maker is a firm or individual that provides liquidity by regularly quoting prices at which it is willing to buy an asset (the bid) and sell it (the ask).",
      "It aims to earn the difference between those prices, known as the bid–ask spread, while managing the inventory and price risk created by its trades.",
      "By standing ready to trade on either side, market makers make it easier for other participants (such as retail or institutional investors) to buy or sell without waiting for a matching counterparty.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does a wide bid–ask spread usually tell you about a market?",
      choices: [
        "The market is less liquid and trading costs are higher",
        "The market is very liquid and trading is almost free",
        "The price of the asset is about to rise sharply",
        "The exchange has stopped accepting new orders",
      ],
      answer: 0,
      explanationVi: "Spread là thước đo thanh khoản và chi phí giao dịch: rộng = kém thanh khoản, đắt.",
      evidence: "The size of the bid–ask spread in a security is one measure of the liquidity of the market and of the size of the transaction cost.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: in a liquid market you can sell quickly without accepting a much lower price.",
      answer: "true",
      explanationVi: "Thị trường thanh khoản: bán nhanh mà không phải giảm giá nhiều.",
      evidence: "In a liquid market, the trade-off is mild: one can sell quickly without having to accept a significantly lower price.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Market microstructure",
      level: "C1",
      source: wiki("Market microstructure", "Market_microstructure", 1375744093),
      text: `Market microstructure is a branch of finance concerned with the details of how exchange occurs in markets. While the theory of market microstructure applies to the exchange of real or financial assets, more evidence is available on the microstructure in the financial field due to the availability of transactions data from them. The major thrust of market microstructure research examines the ways in which the working processes of a market affect determinants of transaction costs, prices, quotes, volume, and trading behavior. In the twenty-first century, innovations have allowed an expansion into the study of the impact of market microstructure on the incidence of market abuse, such as insider trading, market manipulation and broker-client conflict.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Why is more evidence available on microstructure in financial markets?",
          choices: [
            "Transactions data from financial markets are available",
            "Financial markets have fewer participants than others",
            "Real assets are no longer traded on any exchange",
            "Regulators require every trader to publish research",
          ],
          answer: 0,
          explanationVi: "Lý do: có dữ liệu giao dịch. Các phương án khác không có trong bài.",
          evidence: "more evidence is available on the microstructure in the financial field due to the availability of transactions data from them",
        },
      ],
    },
    {
      id: "r2",
      title: "Order book",
      level: "B2",
      source: wiki("Order book", "Order_book", 1343328613),
      text: `An order book is the list of orders (manual or electronic) that a trading venue (in particular stock exchanges) uses to record the interest of buyers and sellers in a particular financial instrument. A matching engine uses the book to determine which orders can be fully or partially executed.`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "A ____ engine uses the order book to determine which orders can be fully or partially executed.",
          answer: "matching",
          explanationVi: "Bộ khớp lệnh (matching engine).",
          evidence: "A matching engine uses the book to determine which orders can be fully or partially executed.",
        },
      ],
    },
    {
      id: "r3",
      title: "Bid–ask spread",
      level: "B2",
      source: wiki("Bid–ask spread", "Bid%E2%80%93ask_spread", 1339662753),
      text: `The bid–ask spread (also bid–offer or bid/ask and buy/sell in the case of a market maker) is the difference between the prices quoted (either by a single market maker or in a limit order book) for an immediate sale (ask) and an immediate purchase (bid) for stocks, futures contracts, options, or currency pairs in some auction scenario. The size of the bid–ask spread in a security is one measure of the liquidity of the market and of the size of the transaction cost. If the spread is 0 then it is a frictionless asset.`,
      guided: [
        {
          id: "g3",
          type: "true-false-not-given",
          prompt: "An asset with a bid–ask spread of zero is called frictionless.",
          answer: "true",
          explanationVi: "Spread = 0 → tài sản 'không ma sát'.",
          evidence: "If the spread is 0 then it is a frictionless asset.",
        },
      ],
    },
    {
      id: "r4",
      title: "Market liquidity",
      level: "C1",
      source: wiki("Market liquidity", "Market_liquidity", 1383132987),
      text: `In business, economics or investment, market liquidity is a market's feature whereby an individual or firm can quickly purchase or sell an asset without causing a drastic change in the asset's price. Liquidity involves the trade-off between the price at which an asset can be sold, and how quickly it can be sold. In a liquid market, the trade-off is mild: one can sell quickly without having to accept a significantly lower price. In a relatively illiquid market, an asset must be discounted in order to sell quickly. A liquid asset is an asset which can be converted into cash within a relatively short period of time, or cash itself, which can be considered the most liquid asset because it can be exchanged for goods and services instantly at face value.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What happens to an asset in a relatively illiquid market if it must be sold quickly?",
          choices: [
            "It must be discounted",
            "It is converted to cash at face value",
            "It is removed from the order book",
            "It gains a higher bid price",
          ],
          answer: 0,
          explanationVi: "Thị trường kém thanh khoản: muốn bán nhanh phải giảm giá. B mô tả tiền mặt.",
          evidence: "In a relatively illiquid market, an asset must be discounted in order to sell quickly.",
        },
      ],
    },
    {
      id: "r5",
      title: "Market maker",
      level: "B2",
      source: wiki("Market maker", "Market_maker", 1386227134),
      text: `A market maker is a firm or individual that provides liquidity by regularly quoting prices at which it is willing to buy an asset (the bid) and sell it (the ask). It aims to earn the difference between those prices, known as the bid–ask spread, while managing the inventory and price risk created by its trades. By standing ready to trade on either side, market makers make it easier for other participants (such as retail or institutional investors) to buy or sell without waiting for a matching counterparty.

In U.S. markets, the U.S. Securities and Exchange Commission defines a "market maker" as a firm that stands ready to buy and sell stock on a regular and continuous basis at a publicly quoted price. A Designated Primary Market Maker (DPM) is a specialized market maker approved by an exchange to guarantee a buy or sell position in a particular assigned security, option, or option index.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "How does a market maker aim to earn money?",
          choices: [
            "By earning the bid–ask spread while managing inventory risk",
            "By predicting the long-term direction of company earnings",
            "By charging the exchange a fee for each matched order",
            "By holding large positions overnight to capture trends",
          ],
          answer: 0,
          explanationVi: "Thu chênh lệch mua–bán, đồng thời quản lý rủi ro tồn kho.",
          evidence: "It aims to earn the difference between those prices, known as the bid–ask spread, while managing the inventory and price risk created by its trades.",
        },
      ],
    },
    {
      id: "r6",
      title: "High-frequency trading",
      level: "C1",
      source: wiki("High-frequency trading", "High-frequency_trading", 1388122484),
      text: `High-frequency trading (HFT) is a type of algorithmic automated trading system in finance characterized by high speeds, high turnover rates, and high order-to-trade ratios that leverages high-frequency financial data and electronic trading tools. While there is no single definition of HFT, among its key attributes are highly sophisticated algorithms, co-location, and very short-term investment horizons in trading securities. HFT uses proprietary trading strategies carried out by computers to move in and out of positions in seconds or fractions of a second.

In 2016, HFT on average initiated 10–40% of trading volume in equities, and 10–15% of volume in foreign exchange and commodities. High-frequency traders move in and out of short-term positions at high volumes and high speeds aiming to capture sometimes a fraction of a cent in profit on every trade. HFT firms do not consume significant amounts of capital, accumulate positions or hold their portfolios overnight. As a result, HFT has a potential Sharpe ratio (a measure of reward to risk) tens of times higher than traditional buy-and-hold strategies. High-frequency traders typically compete against other HFTs, rather than long-term investors. HFT firms compensate for low profit margins by executing extremely high volumes of trades, often numbering in the millions.

A substantial body of research argues that HFT and electronic trading pose new types of challenges to the financial system. Algorithmic and high-frequency traders were both found to have contributed to volatility in the Flash Crash of May 6, 2010, when high-frequency liquidity providers rapidly withdrew from the market. Several European countries have proposed curtailing or banning HFT due to concerns about volatility. Other complaints against HFT include the argument that some HFT firms scrape profits from investors when index funds rebalance their portfolios.`,
      guided: [
        {
          id: "g6",
          type: "true-false-not-given",
          prompt: "High-frequency liquidity providers stayed in the market during the Flash Crash of May 6, 2010.",
          answer: "false",
          explanationVi: "Họ rút nhanh khỏi thị trường — góp phần gây biến động.",
          evidence: "Algorithmic and high-frequency traders were both found to have contributed to volatility in the Flash Crash of May 6, 2010, when high-frequency liquidity providers rapidly withdrew from the market.",
        },
      ],
    },
    {
      id: "r7",
      title: "Beyond the bid–ask spread (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2404.11722",
        title: "Beyond the Bid-Ask: Strategic Insights into Spread Prediction and the Global Mid-Price Phenomenon — arXiv:2404.11722",
        author: "Yifan He, Abootaleb Shirvani, Barret Shao, Svetlozar Rachev, Frank Fabozzi",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn văn abstract; dấu -- viết thành –.",
      },
      text: `This research extends the conventional concepts of the bid–ask spread (BAS) and mid-price to include the total market order book bid–ask spread (TMOBBAS) and the global mid-price (GMP). Using high-frequency trading data, we investigate these new constructs, finding that they have heavy tails and significant deviations from normality in the distributions of their log returns, which are confirmed by three different methods. We shift from a static to a dynamic analysis, employing the ARMA(1,1)-GARCH(1,1) model to capture the temporal dependencies in the return time-series, with the normal inverse Gaussian distribution used to capture the heavy tails of the returns. We apply an option pricing model to address the risks associated with the low liquidity indicated by the TMOBBAS and GMP. Additionally, we employ the Rachev ratio to evaluate the risk–return performance at various depths of the limit order book and examine tail risk interdependencies across spread levels. This study provides insights into the dynamics of financial markets, offering tools for trading strategies and systemic risk management.`,
      guided: [
        {
          id: "g7",
          type: "multiple-choice",
          prompt: "Which model do the authors use to capture temporal dependencies in the returns?",
          choices: [
            "ARMA(1,1)-GARCH(1,1)",
            "A Black–Scholes model",
            "A Rachev ratio model",
            "An ARIMA(2,0,2) model",
          ],
          answer: 0,
          explanationVi: "ARMA-GARCH (bài 47–48). Black–Scholes dùng cho rủi ro thanh khoản; Rachev ratio đo rủi ro–lợi nhuận — đúng tên nhưng sai vai trò.",
          evidence: "employing the ARMA(1,1)-GARCH(1,1) model to capture the temporal dependencies in the return time-series",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Sổ lệnh

Sổ lệnh giới hạn liệt kê lệnh chờ mua (bid) và chờ bán (ask). Lệnh **giới hạn** nằm chờ trong sổ (cung cấp thanh khoản); lệnh **thị trường** khớp ngay với lệnh đối ứng tốt nhất (lấy thanh khoản).

**Ví dụ có lời giải 1.** Sổ lệnh VN30F (bước giá 0.1 điểm):

| Giá mua (bid) | KL | Giá bán (ask) | KL |
|---|---|---|---|
| 1 299.8 | 50 | 1 300.0 | 30 |
| 1 299.7 | 80 | 1 300.1 | 60 |
| 1 299.5 | 120 | 1 300.3 | 100 |

- Spread $= 1300.0 - 1299.8 = 0.2$ điểm; giá giữa (mid) $= 1299.9$; spread tương đối $= 0.2/1299.9 \\approx 1.5$ bp.
- Lệnh **mua thị trường 70 hợp đồng**: 30 @ 1300.0 + 40 @ 1300.1 → giá trung bình $= 91\\,004/70 = 1300.057$.
- Trượt giá so với mid $= 0.157$ điểm $\\times 100\\,000 = 15\\,700$ đồng mỗi hợp đồng — **chi phí ẩn**, chưa kể phí.

## Thanh khoản có ba chiều

| Chiều | Câu hỏi | Đo bằng |
|---|---|---|
| Độ chặt (tightness) | mua rồi bán ngay mất bao nhiêu? | spread |
| Độ sâu (depth) | khớp bao nhiêu mà giá không đổi nhiều? | khối lượng ở các mức giá tốt nhất |
| Độ phục hồi (resiliency) | sau lệnh lớn, giá quay lại nhanh không? | thời gian sổ lệnh lấp lại |

## Ai cung cấp thanh khoản

- **Nhà tạo lập thị trường**: báo giá hai chiều, kiếm spread, chịu rủi ro tồn kho.
- **HFT**: phần lớn là tạo lập thị trường tốc độ cao; có thể **rút đi đúng lúc căng thẳng** (Flash Crash 2010).

\`\`\`python
import numpy as np
asks = [(1300.0, 30), (1300.1, 60), (1300.3, 100)]
def market_buy(qty, book):
    filled, cost = 0, 0.0
    for price, size in book:
        take = min(size, qty - filled)
        cost += take * price; filled += take
        if filled == qty: break
    return cost / filled
mid = (1299.8 + 1300.0) / 2
for q in (10, 70, 150):
    avg = market_buy(q, asks)
    print(q, round(avg, 3), "slippage (pts):", round(avg - mid, 3))
\`\`\`

## Liên hệ dự án VN30F

Backtest phải trừ **nửa spread + trượt giá** cho mỗi lần vào/ra lệnh; với chiến lược giao dịch nhiều lần trong ngày, chi phí này thường lớn hơn cả phí giao dịch. Tránh giả định khớp ở giá đóng cửa hoặc giá giữa (bài 56). Quy mô lệnh nên nhỏ so với khối lượng ở mức giá tốt nhất.`,
    en: `## The order book

A limit order book lists resting buy orders (bids) and sell orders (asks). **Limit** orders wait in the book (they provide liquidity); **market** orders execute immediately against the best opposite orders (they take liquidity).

**Worked example 1.** A VN30F order book (tick size 0.1 point):

| Bid | Size | Ask | Size |
|---|---|---|---|
| 1,299.8 | 50 | 1,300.0 | 30 |
| 1,299.7 | 80 | 1,300.1 | 60 |
| 1,299.5 | 120 | 1,300.3 | 100 |

- Spread $= 1300.0 - 1299.8 = 0.2$ points; mid-price $= 1299.9$; relative spread $= 0.2/1299.9 \\approx 1.5$ bp.
- A **market buy of 70 contracts**: 30 @ 1300.0 + 40 @ 1300.1 → average price $= 91\\,004/70 = 1300.057$.
- Slippage versus mid $= 0.157$ points $\\times 100\\,000 = 15{,}700$ VND per contract — a **hidden cost**, before fees.

## Liquidity has three dimensions

| Dimension | Question | Measured by |
|---|---|---|
| Tightness | how much is lost by buying and selling at once? | the spread |
| Depth | how much can trade without moving the price much? | size at the best price levels |
| Resiliency | after a large order, does the price recover quickly? | time for the book to refill |

## Who provides liquidity

- **Market makers**: quote both sides, earn the spread, carry inventory risk.
- **HFT**: mostly high-speed market making; may **withdraw exactly when markets are stressed** (the 2010 Flash Crash).

\`\`\`python
import numpy as np
asks = [(1300.0, 30), (1300.1, 60), (1300.3, 100)]
def market_buy(qty, book):
    filled, cost = 0, 0.0
    for price, size in book:
        take = min(size, qty - filled)
        cost += take * price; filled += take
        if filled == qty: break
    return cost / filled
mid = (1299.8 + 1300.0) / 2
for q in (10, 70, 150):
    avg = market_buy(q, asks)
    print(q, round(avg, 3), "slippage (pts):", round(avg - mid, 3))
\`\`\`

## Link to the VN30F project

A backtest must subtract **half the spread plus slippage** on every entry and exit; for intraday strategies this cost is often larger than the trading fees. Avoid assuming fills at the close or at the mid-price (lesson 56). Order sizes should be small relative to the size available at the best prices.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What does the major thrust of market microstructure research examine?",
      choices: [
        "How a market's working processes affect costs, prices, quotes and volume",
        "How companies decide how much of their profit to pay as dividends",
        "How central banks set the policy rate in response to inflation",
        "How long-term investors choose between stocks and government bonds",
      ],
      answer: 0,
      explanationVi: "Cơ chế vận hành của thị trường ảnh hưởng thế nào tới chi phí, giá, báo giá, khối lượng.",
      evidence: "The major thrust of market microstructure research examines the ways in which the working processes of a market affect determinants of transaction costs, prices, quotes, volume, and trading behavior.",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "HFT firms typically hold their portfolios overnight.",
      answer: "false",
      explanationVi: "HFT không giữ vị thế qua đêm.",
      evidence: "HFT firms do not consume significant amounts of capital, accumulate positions or hold their portfolios overnight.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "Cash can be considered the most ____ asset because it can be exchanged for goods and services instantly at face value.",
      answer: "liquid",
      explanationVi: "Tiền mặt là tài sản thanh khoản nhất.",
      evidence: "or cash itself, which can be considered the most liquid asset because it can be exchanged for goods and services instantly at face value",
    },
    {
      id: "q4",
      type: "multiple-choice",
      prompt: "Who do high-frequency traders typically compete against?",
      choices: [
        "Other high-frequency traders",
        "Long-term buy-and-hold investors",
        "Designated primary market makers",
        "Index funds that rebalance portfolios",
      ],
      answer: 0,
      explanationVi: "HFT chủ yếu cạnh tranh với HFT khác. B là bẫy 'đảo đối tượng'.",
      evidence: "High-frequency traders typically compete against other HFTs, rather than long-term investors.",
    },
    {
      id: "q5",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "order book", definition: "the list of buy and sell orders recorded by a trading venue" },
        { term: "bid", definition: "the price at which someone is willing to buy" },
        { term: "co-location", definition: "placing trading computers next to the exchange to cut delay" },
      ],
      explanationVi: "Ba khái niệm vi cấu trúc.",
      evidence: "An order book is the list of orders (manual or electronic) that a trading venue (in particular stock exchanges) uses to record the interest of buyers and sellers in a particular financial instrument.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "How do HFT firms compensate for their low profit margins?",
      choices: [
        "By executing extremely high volumes of trades",
        "By holding positions for several months at a time",
        "By charging investors a fee on every quote",
        "By using large amounts of borrowed capital",
      ],
      answer: 0,
      explanationVi: "Bù biên lợi nhuận thấp bằng khối lượng giao dịch cực lớn.",
      evidence: "HFT firms compensate for low profit margins by executing extremely high volumes of trades, often numbering in the millions.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "The log returns of the total market order book spread and global mid-price are close to normally distributed.",
      answer: "false",
      explanationVi: "Đuôi dày và lệch đáng kể so với phân phối chuẩn.",
      evidence: "finding that they have heavy tails and significant deviations from normality in the distributions of their log returns",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain how a large market order creates slippage and why a backtest must account for it.",
      answer:
        "A large market order uses up the volume at the best ask and then fills at worse price levels deeper in the order book, so its average price is further from the mid-price than the quoted spread suggests. A backtest that assumes fills at the mid or closing price ignores this hidden cost and will overstate the profit of the strategy.",
      explanationVi: "Đủ ý: lệnh lớn ăn qua nhiều mức giá → giá trung bình xấu hơn; backtest phải trừ chi phí này.",
      evidence: "A matching engine uses the book to determine which orders can be fully or partially executed.",
    },
  ],
  glossary: [
    {
      id: "market-microstructure",
      term: "market microstructure",
      pos: "noun",
      definitionEn: "The study of how trading mechanisms affect prices, costs and trading behaviour.",
      meaningVi: "vi cấu trúc thị trường",
      exampleSentence: "Market microstructure is a branch of finance concerned with the details of how exchange occurs in markets.",
      kind: "technical",
    },
    {
      id: "order-book",
      term: "order book",
      pos: "noun",
      definitionEn: "A venue's list of outstanding buy and sell orders.",
      meaningVi: "sổ lệnh",
      exampleSentence:
        "An order book is the list of orders (manual or electronic) that a trading venue (in particular stock exchanges) uses to record the interest of buyers and sellers in a particular financial instrument.",
      kind: "technical",
    },
    {
      id: "matching-engine",
      term: "matching engine",
      pos: "noun",
      definitionEn: "The exchange software that pairs buy and sell orders.",
      meaningVi: "bộ khớp lệnh",
      exampleSentence: "A matching engine uses the book to determine which orders can be fully or partially executed.",
      kind: "technical",
    },
    {
      id: "bid-ask-spread",
      term: "bid–ask spread",
      pos: "noun",
      definitionEn: "The gap between the best price to sell and the best price to buy.",
      meaningVi: "chênh lệch giá mua–bán",
      exampleSentence: "The size of the bid–ask spread in a security is one measure of the liquidity of the market and of the size of the transaction cost.",
      kind: "technical",
    },
    {
      id: "market-liquidity",
      term: "market liquidity",
      pos: "noun",
      definitionEn: "The ability to buy or sell quickly without moving the price much.",
      meaningVi: "thanh khoản thị trường",
      exampleSentence:
        "In business, economics or investment, market liquidity is a market's feature whereby an individual or firm can quickly purchase or sell an asset without causing a drastic change in the asset's price.",
      kind: "technical",
    },
    {
      id: "illiquid",
      term: "illiquid",
      pos: "adjective",
      definitionEn: "Hard to trade quickly without a large price concession.",
      meaningVi: "kém thanh khoản",
      exampleSentence: "In a relatively illiquid market, an asset must be discounted in order to sell quickly.",
      kind: "academic",
    },
    {
      id: "market-maker",
      term: "market maker",
      pos: "noun",
      definitionEn: "A firm that continuously quotes buy and sell prices to earn the spread.",
      meaningVi: "nhà tạo lập thị trường",
      exampleSentence:
        "A market maker is a firm or individual that provides liquidity by regularly quoting prices at which it is willing to buy an asset (the bid) and sell it (the ask).",
      kind: "technical",
    },
    {
      id: "liquidity-provider",
      term: "liquidity provider",
      pos: "noun",
      definitionEn: "A trader who posts orders that others can trade against.",
      meaningVi: "bên cung cấp thanh khoản",
      exampleSentence:
        "Algorithmic and high-frequency traders were both found to have contributed to volatility in the Flash Crash of May 6, 2010, when high-frequency liquidity providers rapidly withdrew from the market.",
      kind: "technical",
    },
    {
      id: "high-frequency-trading",
      term: "high-frequency trading",
      pos: "noun",
      definitionEn: "Automated trading at very high speed and volume with very short holding periods.",
      meaningVi: "giao dịch tần suất cao",
      exampleSentence:
        "High-frequency trading (HFT) is a type of algorithmic automated trading system in finance characterized by high speeds, high turnover rates, and high order-to-trade ratios that leverages high-frequency financial data and electronic trading tools.",
      kind: "technical",
    },
    {
      id: "mid-price",
      term: "mid-price",
      pos: "noun",
      definitionEn: "The average of the best bid and the best ask.",
      meaningVi: "giá giữa",
      exampleSentence:
        "This research extends the conventional concepts of the bid–ask spread (BAS) and mid-price to include the total market order book bid–ask spread (TMOBBAS) and the global mid-price (GMP).",
      kind: "technical",
    },
  ],
};
