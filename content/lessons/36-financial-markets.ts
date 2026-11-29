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

export const lesson36: Lesson = {
  id: "financial-markets",
  number: 36,
  moduleId: "m7",
  title: { en: "Financial markets and instruments", vi: "Thị trường và công cụ tài chính" },
  readingSkill: "Định nghĩa",
  objectivesVi: [
    "Định nghĩa thị trường tài chính, cổ phiếu, trái phiếu, sàn giao dịch, chỉ số; phân biệt thị trường sơ cấp và thứ cấp.",
    "So sánh quyền của cổ đông và trái chủ (sở hữu so với chủ nợ, thứ tự thanh toán, kỳ hạn).",
    "Tính vốn hoá thị trường và một chỉ số tính theo vốn hoá; tính giá trị danh nghĩa một hợp đồng VN30F.",
    "Đọc định nghĩa có từ đồng nghĩa trong ngoặc và phép so sánh \"whereas\".",
  ],
  prerequisites: ["data-science-lifecycle"],
  readingSkillDetail: {
    explanationVi: `Bài 12 đã học khuôn định nghĩa "X is a type of Y that …". Văn bản tài chính hay thêm **từ đồng nghĩa** và **định nghĩa bằng đối chiếu**.

| Khuôn | Ví dụ rút gọn | Mẹo |
|---|---|---|
| **X (also Y, or sometimes Z) consist of …** | Stocks (also capital stock, or sometimes … shares) consist of … | ghi cả các tên gọi khác vào sổ từ |
| **X, Y, or Z is a …** | A stock exchange, securities exchange, or bourse is an exchange where … | ba tên cho cùng một khái niệm |
| **X is equal to A multiplied by B** | Market capitalization is equal to the market price per share multiplied by the number of shares | định nghĩa bằng công thức |
| **A have …, whereas B have …** | stockholders have an equity stake …, whereas bondholders have a creditor stake | định nghĩa hai khái niệm qua điểm khác nhau |
| **(i.e. …)** | (i.e. they are owners) | giải thích lại bằng từ đơn giản |

Mẹo: khi gặp *whereas*, kẻ hai cột và điền đặc điểm của từng bên — chính là bảng so sánh cổ phiếu/trái phiếu trong bài giảng.`,
    examples: [
      "Stocks (also capital stock, or sometimes interchangeably, shares) consist of all the shares by which ownership of a corporation or company is divided.",
      "A stock exchange, securities exchange, or bourse is an exchange where stockbrokers and traders can buy and sell securities, such as shares of stock, bonds and other financial instruments.",
      "Market capitalization is equal to the market price per common share multiplied by the number of common shares outstanding.",
      "Bonds and stocks are both securities, but the major difference between the two is that (capital) stockholders have an equity stake in a company (i.e. they are owners), whereas bondholders have a creditor stake in a company (i.e. they are lenders).",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does owning one share of a company mean?",
      choices: [
        "Owning a small fraction of the company",
        "Lending a small amount of money to the company",
        "Having the right to buy the company later",
        "Working for the company for a fixed period",
      ],
      answer: 0,
      explanationVi: "Cổ phiếu = quyền sở hữu một phần công ty. Cho vay (B) là trái phiếu; quyền mua sau (C) là quyền chọn.",
      evidence: "A single share of the stock means fractional ownership of the corporation in proportion to the total number of shares.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: if a company goes bankrupt, bondholders are repaid before stockholders.",
      answer: "true",
      explanationVi: "Trái chủ là chủ nợ, được ưu tiên hơn cổ đông (nhưng sau chủ nợ có bảo đảm).",
      evidence: "As creditors, bondholders have priority over stockholders.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Financial market",
      level: "B2",
      source: wiki("Financial market", "Financial_market", 1388389202),
      text: `A financial market is a marketplace where the pricing and trade of securities, commodities, currency, derivatives, or other financial products takes place. The term may refer to a specific stock or commodity exchange, or to the general process by which relevant economic activity is organized and carried out.

Historically, a financial market was a specific and isolated physical venue where trading occurred, such as the New York Stock Exchange. Today, wholly-electronic platforms such as NASDAQ are common, the majority of physical exchanges also operate online, and individual exchanges are interconnected by the broad availability of pricing information. Decentralized markets, such as those used to trade cryptocurrencies, and direct transactions of financial products (including corporate actions), also play an important role in the global financial market.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "How has the financial market changed over time, according to the text?",
          choices: [
            "From isolated physical venues to mostly electronic, connected platforms",
            "From electronic platforms back to isolated physical trading floors",
            "From decentralized markets to a single global exchange in New York",
            "From trading currencies only to trading securities only",
          ],
          answer: 0,
          explanationVi: "\"Historically … Today …\": từ sàn vật lý biệt lập sang nền tảng điện tử kết nối.",
          evidence: "Historically, a financial market was a specific and isolated physical venue where trading occurred, such as the New York Stock Exchange.",
        },
      ],
    },
    {
      id: "r2",
      title: "Stock",
      level: "C1",
      source: wiki("Stock", "Stock", 1388326249, "; trích đoạn 1 và năm câu đầu đoạn 2"),
      text: `Stocks (also capital stock, or sometimes interchangeably, shares) consist of all the shares by which ownership of a corporation or company is divided. A single share of the stock means fractional ownership of the corporation in proportion to the total number of shares. This typically entitles the shareholder (stockholder) to that fraction of the company's earnings, proceeds from liquidation of assets (after discharge of all senior claims such as secured and unsecured debt), or voting power, often dividing these up in proportion to the number of like shares each stockholder owns. Not all stock is necessarily equal, as certain classes of stock may be issued, for example, without voting rights, with enhanced voting rights, or with a certain priority to receive profits or liquidation proceeds before or after other classes of shareholders.

Stock can be bought and sold privately or on stock exchanges. Transactions of the former are closely overseen by governments and regulatory bodies to prevent fraud, protect investors, and benefit the larger economy. As new shares are issued by a company, the ownership and rights of existing shareholders are diluted in return for cash to sustain or grow the business. Companies can also buy back stock, which often lets investors recoup the initial investment plus capital gains from subsequent rises in stock price. Stock options issued by many companies as part of employee compensation do not represent ownership, but represent the right to buy ownership at a future time at a specified price.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "Employee stock options represent ownership of the company.",
          answer: "false",
          explanationVi: "Quyền chọn không phải sở hữu, chỉ là quyền mua sau này với giá định trước.",
          evidence: "Stock options issued by many companies as part of employee compensation do not represent ownership, but represent the right to buy ownership at a future time at a specified price.",
        },
      ],
    },
    {
      id: "r3",
      title: "Bond (finance)",
      level: "C1",
      source: wiki("Bond (finance)", "Bond_(finance)", 1385744116, "; trích đoạn 1–2"),
      text: `In finance, a bond is a type of security under which the issuer (debtor) owes the holder (creditor) a debt, and is obliged to provide cash flow to the creditor. This usually consists of as interest over a specified amount of time, and repaying the principal at the maturity date. The timing and the amount of cash flow provided varies, thus giving rise to different types of bonds. The interest is usually payable at fixed intervals: semiannual, annual, and less often at other periods. Thus, a bond is a form of loan or IOU. Bonds provide the borrower with external funds to finance long-term investments or, in the case of government bonds, to finance current expenditure.

Bonds and stocks are both securities, but the major difference between the two is that (capital) stockholders have an equity stake in a company (i.e. they are owners), whereas bondholders have a creditor stake in a company (i.e. they are lenders). As creditors, bondholders have priority over stockholders. This means they will be repaid in advance of stockholders, but will rank behind secured creditors, in the event of bankruptcy. Another difference is that bonds usually have a defined term, or maturity, after which the bond is redeemed, whereas stocks typically remain outstanding indefinitely. An exception is an irredeemable bond, which is a perpetuity, that is, a bond with no maturity.`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "A bond with no maturity is called an irredeemable bond, or a ____.",
          answer: "perpetuity",
          explanationVi: "Trái phiếu vĩnh cửu — không bao giờ đáo hạn.",
          evidence: "An exception is an irredeemable bond, which is a perpetuity, that is, a bond with no maturity.",
        },
      ],
    },
    {
      id: "r4",
      title: "Stock exchange",
      level: "C1",
      source: wiki("Stock exchange", "Stock_exchange", 1386885153, "; trích đoạn 1, hai câu đầu đoạn 2 và ba câu đầu đoạn 3; bỏ tham chiếu \"(see stock valuation)\""),
      text: `A stock exchange, securities exchange, or bourse is an exchange where stockbrokers and traders can buy and sell securities, such as shares of stock, bonds and other financial instruments. Stock exchanges may also provide facilities for the issue and redemption of such securities and instruments and capital events including the payment of income and dividends. Securities traded on a stock exchange include stock issued by listed companies, unit trusts, derivatives, pooled investment products and bonds. Stock exchanges often function as "continuous auction" markets with buyers and sellers consummating transactions via open outcry at a central location such as the floor of the exchange or by using an electronic system to process financial transactions.

To be able to trade a security on a particular stock exchange, the security must be listed there. Usually, there is a central location for record keeping, but trade is increasingly less linked to a physical place as modern markets use electronic communication networks, which confer the advantages of increased speed and reduced cost of transactions.

Initial public offerings of stocks and bonds to investors is done in the primary market and subsequent trading is done in the secondary market. A stock exchange is often the most important component of a stock market. Supply and demand in stock markets are driven by various factors that, as in all free markets, affect the price of stocks.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "Where is an initial public offering (IPO) done?",
          choices: ["In the primary market", "In the secondary market", "In a dark pool", "In a unit trust"],
          answer: 0,
          explanationVi: "Phát hành lần đầu: thị trường sơ cấp; mua bán sau đó: thị trường thứ cấp.",
          evidence: "Initial public offerings of stocks and bonds to investors is done in the primary market and subsequent trading is done in the secondary market.",
        },
      ],
    },
    {
      id: "r5",
      title: "Market capitalization",
      level: "B1",
      source: wiki("Market capitalization", "Market_capitalization", 1388671720),
      text: `Market capitalization, sometimes referred to as market cap, is the total value of a publicly traded company's outstanding common shares owned by stockholders.

Market capitalization is equal to the market price per common share multiplied by the number of common shares outstanding.`,
      guided: [
        {
          id: "g5",
          type: "cloze",
          prompt: "Market capitalization is sometimes referred to as market ____.",
          answer: "cap",
          explanationVi: "Viết tắt thường gặp: market cap.",
          evidence: "Market capitalization, sometimes referred to as market cap",
        },
      ],
    },
    {
      id: "r6",
      title: "Stock market index",
      level: "B2",
      source: wiki("Stock market index", "Stock_market_index", 1382138490),
      text: `In finance, a stock market index or stock index is an index that measures the performance of a stock market, or of a subset of a stock market. It helps investors compare current stock price levels with past prices to calculate market performance.

Two of the primary criteria of an index are that it is investable and transparent: The methods of its construction are specified. Investors may be able to invest in a stock market index by buying an index fund, which is structured as either a mutual fund or an exchange-traded fund, and "tracks" an index. The difference between an index fund's performance and the index, if any, is called tracking error.`,
      guided: [
        {
          id: "g6",
          type: "multiple-choice",
          prompt: "What is tracking error?",
          choices: [
            "The difference between an index fund's performance and the index",
            "The difference between a stock's price today and its past price",
            "The error made when counting the shares that are outstanding",
            "The difference between two different stock market indices",
          ],
          answer: 0,
          explanationVi: "Sai số bám sát giữa quỹ chỉ số và chỉ số nó mô phỏng.",
          evidence: "The difference between an index fund's performance and the index, if any, is called tracking error.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Bản đồ thị trường

| Loại tài sản | Người nắm giữ là | Dòng tiền | Ví dụ ở Việt Nam |
|---|---|---|---|
| **Cổ phiếu** | chủ sở hữu | cổ tức, lãi vốn | VCB, FPT, HPG trên HOSE |
| **Trái phiếu** | chủ nợ | coupon + gốc khi đáo hạn | trái phiếu Chính phủ, doanh nghiệp |
| **Phái sinh** | bên trong hợp đồng | phụ thuộc tài sản cơ sở | hợp đồng tương lai VN30F (HNX) |
| **Quỹ chỉ số / ETF** | người góp vốn | theo chỉ số | ETF mô phỏng VN30 |

**Sơ cấp** (phát hành lần đầu, tiền vào doanh nghiệp) và **thứ cấp** (nhà đầu tư mua bán với nhau trên sàn).

## Cổ phiếu và trái phiếu

| | Cổ phiếu | Trái phiếu |
|---|---|---|
| Quan hệ | sở hữu | cho vay |
| Thứ tự khi phá sản | sau cùng | trước cổ đông (sau chủ nợ có bảo đảm) |
| Kỳ hạn | vô thời hạn | có ngày đáo hạn (trừ trái phiếu vĩnh cửu) |
| Lợi nhuận | không giới hạn, rủi ro cao | cố định hơn, rủi ro thấp hơn |

## Ví dụ có lời giải 1: vốn hoá và chỉ số theo vốn hoá

Ba cổ phiếu (số liệu minh hoạ):

| Mã | Số cổ phiếu lưu hành | Giá (đồng) | Vốn hoá (tỷ đồng) |
|---|---|---|---|
| A | 1.5 tỷ | 90 000 | 135 000 |
| B | 2.0 tỷ | 30 000 | 60 000 |
| C | 0.5 tỷ | 50 000 | 25 000 |

Tổng vốn hoá $= 220\\,000$ tỷ. Tỉ trọng: A $= 61.4\\%$, B $= 27.3\\%$, C $= 11.4\\%$. Nếu ngày mai A tăng 2%, B và C đứng giá, chỉ số tăng $\\approx 0.614 \\times 2\\% = 1.23\\%$ — mã vốn hoá lớn chi phối chỉ số. (VN30 thực tế dùng vốn hoá điều chỉnh theo tỉ lệ cổ phiếu tự do chuyển nhượng và có giới hạn tỉ trọng.)

## Ví dụ có lời giải 2: giá trị danh nghĩa một hợp đồng VN30F

Hệ số nhân của hợp đồng tương lai VN30 là 100 000 đồng/điểm. Khi VN30F ở 1 300 điểm: giá trị danh nghĩa $= 1\\,300 \\times 100\\,000 = 130$ triệu đồng/hợp đồng. Chỉ số tăng 10 điểm → mỗi hợp đồng mua lãi $10 \\times 100\\,000 = 1$ triệu đồng.

\`\`\`python
import pandas as pd
df = pd.DataFrame({"shares": [1.5e9, 2.0e9, 0.5e9], "price": [90_000, 30_000, 50_000]}, index=list("ABC"))
df["mcap"] = df.shares * df.price
df["weight"] = df.mcap / df.mcap.sum()
ret = pd.Series({"A": 0.02, "B": 0.0, "C": 0.0})
print((df.weight * ret).sum())     # 0.0123
\`\`\`

## Liên hệ dự án VN30F

VN30F là hợp đồng tương lai trên chỉ số VN30 (30 mã lớn, thanh khoản cao trên HOSE). Hiểu chỉ số được tính thế nào giúp hiểu VN30F biến động theo những mã nào — và vì sao vài mã ngân hàng, bất động sản lớn có thể kéo cả thị trường.`,
    en: `## A map of the markets

| Asset class | The holder is | Cash flows | Vietnamese example |
|---|---|---|---|
| **Stocks** | an owner | dividends, capital gains | VCB, FPT, HPG on HOSE |
| **Bonds** | a creditor | coupons + principal at maturity | government and corporate bonds |
| **Derivatives** | a party to a contract | depend on the underlying asset | VN30F index futures (HNX) |
| **Index funds / ETFs** | an investor in the fund | follow the index | ETFs tracking the VN30 |

**Primary** market (first issuance; money goes to the company) and **secondary** market (investors trade with each other on the exchange).

## Stocks and bonds

| | Stocks | Bonds |
|---|---|---|
| Relationship | ownership | lending |
| Order in bankruptcy | last | before stockholders (after secured creditors) |
| Term | indefinite | a maturity date (except perpetuities) |
| Payoff | unlimited, higher risk | more fixed, lower risk |

## Worked example 1: market cap and a cap-weighted index

Three stocks (illustrative numbers):

| Ticker | Shares outstanding | Price (dong) | Market cap (billion dong) |
|---|---|---|---|
| A | 1.5 billion | 90,000 | 135,000 |
| B | 2.0 billion | 30,000 | 60,000 |
| C | 0.5 billion | 50,000 | 25,000 |

Total market cap $= 220{,}000$ billion. Weights: A $= 61.4\\%$, B $= 27.3\\%$, C $= 11.4\\%$. If A rises 2% tomorrow and B and C are flat, the index rises $\\approx 0.614 \\times 2\\% = 1.23\\%$ — large caps dominate the index. (The real VN30 uses market cap adjusted for free float, with weight caps.)

## Worked example 2: the notional value of one VN30F contract

The VN30 futures multiplier is 100,000 dong per index point. With VN30F at 1,300 points: notional value $= 1{,}300 \\times 100{,}000 = 130$ million dong per contract. A 10-point rise → each long contract gains $10 \\times 100{,}000 = 1$ million dong.

\`\`\`python
import pandas as pd
df = pd.DataFrame({"shares": [1.5e9, 2.0e9, 0.5e9], "price": [90_000, 30_000, 50_000]}, index=list("ABC"))
df["mcap"] = df.shares * df.price
df["weight"] = df.mcap / df.mcap.sum()
ret = pd.Series({"A": 0.02, "B": 0.0, "C": 0.0})
print((df.weight * ret).sum())     # 0.0123
\`\`\`

## Link to the VN30F project

VN30F is a futures contract on the VN30 index (30 large, liquid stocks on HOSE). Knowing how the index is built tells you which stocks drive VN30F — and why a few large banks and real-estate names can move the whole market.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "What is the major difference between stockholders and bondholders?",
      choices: [
        "Stockholders are owners, whereas bondholders are lenders",
        "Stockholders are lenders, whereas bondholders are owners",
        "Stockholders are repaid first if the company goes bankrupt",
        "Bondholders always receive voting rights in the company",
      ],
      answer: 0,
      explanationVi: "Cổ đông sở hữu; trái chủ cho vay. B đảo vai; C sai thứ tự; D không có trong bài.",
      evidence: "stockholders have an equity stake in a company (i.e. they are owners), whereas bondholders have a creditor stake in a company (i.e. they are lenders)",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "When a company issues new shares, the ownership of existing shareholders is diluted.",
      answer: "true",
      explanationVi: "Phát hành thêm → mỗi cổ phiếu cũ chiếm tỉ lệ sở hữu nhỏ hơn.",
      evidence: "As new shares are issued by a company, the ownership and rights of existing shareholders are diluted in return for cash to sustain or grow the business.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "To be able to trade a security on a particular stock exchange, the security must be ____ there.",
      answer: "listed",
      explanationVi: "Niêm yết.",
      evidence: "To be able to trade a security on a particular stock exchange, the security must be listed there.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "market capitalization", definition: "share price multiplied by the number of shares outstanding" },
        { term: "maturity", definition: "the date when a bond's principal is repaid" },
        { term: "secondary market", definition: "where investors trade securities after they are first issued" },
      ],
      explanationVi: "Ba khái niệm nền tảng của bài.",
      evidence: "Market capitalization is equal to the market price per common share multiplied by the number of common shares outstanding.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "How often is bond interest usually paid?",
      choices: [
        "At fixed intervals, often semiannually or annually",
        "Only once, at the maturity date of the bond",
        "Whenever the issuer decides to make a payment",
        "Every day, in proportion to the bond's price",
      ],
      answer: 0,
      explanationVi: "Thường trả lãi định kỳ: nửa năm, năm.",
      evidence: "The interest is usually payable at fixed intervals: semiannual, annual, and less often at other periods.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What are two primary criteria of a stock market index?",
      choices: [
        "It is investable and transparent",
        "It is profitable and stable",
        "It is private and secret",
        "It is large and expensive",
      ],
      answer: 0,
      explanationVi: "Có thể đầu tư theo và minh bạch về cách xây dựng.",
      evidence: "Two of the primary criteria of an index are that it is investable and transparent",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Trade on an exchange is open to anyone, not only to brokers who are members.",
      answer: "not-given",
      explanationVi: "Phần trích trong bài không nói về việc ai được giao dịch trực tiếp trên sàn.",
      evidence: "Stock exchanges often function as \"continuous auction\" markets with buyers and sellers consummating transactions via open outcry at a central location such as the floor of the exchange or by using an electronic system to process financial transactions.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, explain why a few very large companies can move a market-cap-weighted index.",
      answer:
        "In a cap-weighted index each stock's weight is its market capitalization divided by the total, so the largest companies have the biggest weights. A move in one of them changes the index by its weight times its return, which can be larger than the combined effect of many small stocks.",
      explanationVi: "Ý chính: tỉ trọng ∝ vốn hoá → mã lớn đóng góp nhiều.",
      evidence: "Market capitalization is equal to the market price per common share multiplied by the number of common shares outstanding.",
    },
  ],
  glossary: [
    {
      id: "financial-market",
      term: "financial market",
      pos: "noun",
      definitionEn: "A marketplace where securities, currencies, commodities and derivatives are priced and traded.",
      meaningVi: "thị trường tài chính",
      exampleSentence:
        "A financial market is a marketplace where the pricing and trade of securities, commodities, currency, derivatives, or other financial products takes place.",
      kind: "technical",
    },
    {
      id: "security",
      term: "security",
      pos: "noun",
      definitionEn: "A tradable financial asset such as a share or a bond.",
      meaningVi: "chứng khoán",
      exampleSentence: "Bonds and stocks are both securities, but the major difference between the two is that (capital) stockholders have an equity stake in a company (i.e. they are owners), whereas bondholders have a creditor stake in a company (i.e. they are lenders).",
      kind: "technical",
    },
    {
      id: "shareholder",
      term: "shareholder",
      pos: "noun",
      definitionEn: "A person or institution that owns shares in a company.",
      meaningVi: "cổ đông",
      exampleSentence:
        "This typically entitles the shareholder (stockholder) to that fraction of the company's earnings, proceeds from liquidation of assets (after discharge of all senior claims such as secured and unsecured debt), or voting power, often dividing these up in proportion to the number of like shares each stockholder owns.",
      kind: "technical",
    },
    {
      id: "dilute",
      term: "dilute",
      pos: "verb",
      definitionEn: "To reduce existing owners' percentage by issuing new shares.",
      meaningVi: "pha loãng (tỉ lệ sở hữu)",
      exampleSentence: "As new shares are issued by a company, the ownership and rights of existing shareholders are diluted in return for cash to sustain or grow the business.",
      kind: "technical",
    },
    {
      id: "creditor",
      term: "creditor",
      pos: "noun",
      definitionEn: "A person or institution that is owed money.",
      meaningVi: "chủ nợ",
      exampleSentence: "As creditors, bondholders have priority over stockholders.",
      kind: "technical",
    },
    {
      id: "maturity",
      term: "maturity",
      pos: "noun",
      definitionEn: "The date when a bond's principal is repaid.",
      meaningVi: "ngày đáo hạn",
      exampleSentence: "Another difference is that bonds usually have a defined term, or maturity, after which the bond is redeemed, whereas stocks typically remain outstanding indefinitely.",
      kind: "technical",
    },
    {
      id: "primary-market",
      term: "primary market",
      pos: "noun",
      definitionEn: "Where new securities are sold to investors for the first time.",
      meaningVi: "thị trường sơ cấp",
      exampleSentence: "Initial public offerings of stocks and bonds to investors is done in the primary market and subsequent trading is done in the secondary market.",
      kind: "technical",
    },
    {
      id: "market-capitalization",
      term: "market capitalization",
      pos: "noun",
      definitionEn: "Share price times the number of shares outstanding.",
      meaningVi: "vốn hoá thị trường",
      exampleSentence: "Market capitalization is equal to the market price per common share multiplied by the number of common shares outstanding.",
      kind: "technical",
    },
    {
      id: "stock-market-index",
      term: "stock market index",
      pos: "noun",
      definitionEn: "A number that tracks the performance of a group of stocks.",
      meaningVi: "chỉ số thị trường chứng khoán",
      exampleSentence: "In finance, a stock market index or stock index is an index that measures the performance of a stock market, or of a subset of a stock market.",
      kind: "technical",
    },
    {
      id: "tracking-error",
      term: "tracking error",
      pos: "noun",
      definitionEn: "How far an index fund's performance differs from its index.",
      meaningVi: "sai số bám sát chỉ số",
      exampleSentence: "The difference between an index fund's performance and the index, if any, is called tracking error.",
      kind: "technical",
    },
  ],
};
