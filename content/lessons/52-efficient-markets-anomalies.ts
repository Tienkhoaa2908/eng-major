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

export const lesson52: Lesson = {
  id: "efficient-markets-anomalies",
  number: 52,
  moduleId: "m10",
  title: { en: "Efficient markets and anomalies", vi: "Thị trường hiệu quả và các bất thường" },
  readingSkill: "Lập luận, phản biện",
  objectivesVi: [
    "Phát biểu giả thuyết thị trường hiệu quả (EMH) và ba dạng yếu, bán mạnh, mạnh.",
    "Kiểm định dạng yếu bằng tự tương quan và runs test trên số liệu nhỏ.",
    "Giải thích vì sao nhiều 'bất thường' không đem lại lợi nhuận thực: chi phí, cổ phiếu nhỏ kém thanh khoản, suy giảm sau khi công bố.",
    "Đọc lập luận và phản biện: however, as a result, does not necessarily, by itself does not disprove.",
  ],
  prerequisites: ["capm-factor-models", "stationarity-autocorrelation", "hypothesis-testing"],
  readingSkillDetail: {
    explanationVi: `Văn bản học thuật về EMH là một **cuộc tranh luận**: có luận điểm, bằng chứng, và phản biện. Đề IELTS hay hỏi "What is the writer's view?" hoặc "Which claim is challenged?".

| Tín hiệu | Ví dụ rút gọn | Chức năng |
|---|---|---|
| **A direct implication is …** | it is impossible to "beat the market" consistently | hệ quả của luận điểm |
| **however, come with many caveats** | These "anomalies", however, come with many caveats. | mở phần phản biện |
| **As a result, … despite …** | many anomalies do not offer profits, despite the presence of predictability | kết luận của phản biện |
| **does not necessarily / by itself does not disprove** | return predictability by itself does not disprove the EMH | chặn suy luận quá đà |
| **Academics have not reached a consensus** | prominent academics continuing to advocate … | còn tranh cãi → câu NOT GIVEN dễ xuất hiện |

Mẹo: khi thấy "by itself does not …", câu đề khẳng định chắc chắn ("proves", "always") gần như luôn FALSE.`,
    examples: [
      "A direct implication is that it is impossible to \"beat the market\" consistently on a risk-adjusted basis since market prices should only react to new information.",
      "As a result, many anomalies do not offer profits, despite the presence of predictability.",
      "Relatedly, return predictability by itself does not disprove the efficient market hypothesis, as one needs to show predictability over and above that implied by a particular model of risk.",
      "Academics have not reached a consensus on the underlying cause, with prominent academics continuing to advocate for selection bias, mispricing, and risk-based theories.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does the efficient-market hypothesis state?",
      choices: [
        "Asset prices reflect all available information",
        "Asset prices always rise over the long run",
        "Asset prices are set by the largest investors",
        "Asset prices move only on company earnings",
      ],
      answer: 0,
      explanationVi: "EMH: giá phản ánh mọi thông tin sẵn có.",
      evidence: "The efficient-market hypothesis (EMH) is a hypothesis in financial economics that states that asset prices reflect all available information.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: most documented anomalies are found in large, liquid stocks.",
      answer: "false",
      explanationVi: "Ngược lại: hầu hết ở cổ phiếu nhỏ, kém thanh khoản.",
      evidence: "Almost all documented anomalies focus on illiquid, small stocks.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Efficient-market hypothesis",
      level: "C1",
      source: wiki("Efficient-market hypothesis", "Efficient-market_hypothesis", 1387875091),
      text: `The efficient-market hypothesis (EMH) is a hypothesis in financial economics that states that asset prices reflect all available information. A direct implication is that it is impossible to "beat the market" consistently on a risk-adjusted basis since market prices should only react to new information.

Because the EMH is formulated in terms of risk adjustment, it only makes testable predictions when coupled with a particular model of risk. As a result, research in financial economics since at least the 1990s has focused on market anomalies, that is, deviations from specific models of risk.

The idea that financial market returns are difficult to predict goes back to Louis Bachelier (1900), Benoit Mandelbrot (1963), and Paul Samuelson (1965), but is closely associated with Eugene Fama of the Chicago school of economics, in part due to his influential 1970 review of the theoretical and empirical research. The EMH provides the basic logic for modern risk-based theories of asset prices, and frameworks such as consumption-based asset pricing and intermediary asset pricing can be thought of as the combination of a model of risk with the EMH.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "Why does the EMH make testable predictions only when coupled with a model of risk?",
          choices: [
            "Because it is formulated in terms of risk adjustment",
            "Because it was first proposed by Louis Bachelier",
            "Because market prices react only to old information",
            "Because anomalies were unknown before the 1990s",
          ],
          answer: 0,
          explanationVi: "EMH nói về lợi nhuận đã điều chỉnh rủi ro → cần một mô hình rủi ro (vấn đề 'joint hypothesis').",
          evidence: "Because the EMH is formulated in terms of risk adjustment, it only makes testable predictions when coupled with a particular model of risk.",
        },
      ],
    },
    {
      id: "r2",
      title: "Random walk hypothesis",
      level: "B2",
      source: wiki("Random walk hypothesis", "Random_walk_hypothesis", 1378704873),
      text: `The random walk hypothesis is a financial theory which states that the prices of financial assets, particularly those in the stock market, follow a random walk. According to this hypothesis, price variations occur in an essentially random manner, which implies that they cannot be systematically predicted or consistently exploited to achieve returns above those of the overall market.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "Under the random walk hypothesis, price changes can be systematically predicted.",
          answer: "false",
          explanationVi: "Biến động giá ngẫu nhiên → không dự đoán có hệ thống được.",
          evidence: "price variations occur in an essentially random manner, which implies that they cannot be systematically predicted or consistently exploited",
        },
      ],
    },
    {
      id: "r3",
      title: "Market anomaly",
      level: "C1",
      source: wiki("Market anomaly", "Market_anomaly", 1383244624, "; trích ba đoạn đầu, bỏ tham chiếu \"(see List of …)\""),
      text: `A market anomaly in a financial market is predictability that seems to be inconsistent with (typically risk-based) theories of asset prices. Standard theories include the capital asset pricing model and the Fama-French Three Factor Model, but a lack of agreement among academics about the proper theory leads many to refer to anomalies without a reference to a benchmark theory (Daniel and Hirschleifer 2015 and Barberis 2018, for example). Indeed, many academics simply refer to anomalies as "return predictors", avoiding the problem of defining a benchmark theory.

Academics have documented more than 150 return predictors. These "anomalies", however, come with many caveats. Almost all documented anomalies focus on illiquid, small stocks. Moreover, the studies do not account for trading costs. As a result, many anomalies do not offer profits, despite the presence of predictability. Additionally, return predictability declines substantially after the publication of a predictor, and thus may not offer profits in the future. Finally, return predictability may be due to cross-sectional or time-variation in risk, and thus does not necessarily provide a good investment opportunity. Relatedly, return predictability by itself does not disprove the efficient market hypothesis, as one needs to show predictability over and above that implied by a particular model of risk.

The four primary explanations for market anomalies are (1) mispricing, (2) unmeasured risk, (3) limits to arbitrage, and (4) selection bias. Academics have not reached a consensus on the underlying cause, with prominent academics continuing to advocate for selection bias, mispricing, and risk-based theories.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "What happens to return predictability after a predictor is published?",
          choices: [
            "It declines substantially",
            "It becomes much stronger",
            "It moves to large stocks",
            "It stays exactly the same",
          ],
          answer: 0,
          explanationVi: "Sau khi công bố, khả năng dự báo giảm mạnh — nhà đầu tư khai thác hết.",
          evidence: "Additionally, return predictability declines substantially after the publication of a predictor, and thus may not offer profits in the future.",
        },
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "Which is NOT one of the four primary explanations for market anomalies?",
          choices: ["Perfect information", "Mispricing", "Limits to arbitrage", "Selection bias"],
          answer: 0,
          explanationVi: "Bốn giải thích: định giá sai, rủi ro chưa đo, giới hạn arbitrage, thiên lệch chọn mẫu.",
          evidence: "The four primary explanations for market anomalies are (1) mispricing, (2) unmeasured risk, (3) limits to arbitrage, and (4) selection bias.",
        },
      ],
    },
    {
      id: "r4",
      title: "Calendar effect",
      level: "B2",
      source: wiki("Calendar effect", "Calendar_effect", 1378054296),
      text: `A calendar effect (or calendar anomaly) is the difference in behavior of a system that is related to the calendar such as the day of the week, time of the month, time of the year, time within the U.S. presidential cycle, or decade within the century. It is most often used in a financial context to describe a market anomaly; traders may use market timing to profit from moves in stock prices based on the calendar.`,
      guided: [
        {
          id: "g5",
          type: "cloze",
          prompt: "Traders may use market ____ to profit from calendar-based moves in stock prices.",
          answer: "timing",
          explanationVi: "Canh thời điểm thị trường (market timing).",
          evidence: "traders may use market timing to profit from moves in stock prices based on the calendar",
        },
      ],
    },
    {
      id: "r5",
      title: "Weak-form efficiency in India (abstract)",
      level: "B2",
      source: {
        url: "https://arxiv.org/abs/2012.01160",
        title: "A Study on the Efficiency of the Indian Stock Market — arXiv:2012.01160",
        author: "Devansh Jain, Manthan Patel, Aman Narsaria, Siddharth Malik",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn văn abstract.",
      },
      text: `The efficiency of the stock market has a significant impact on the potential return on investment. An efficient market eliminates the possibility of arbitrage and unexploited profit opportunities. This study analyzes the weak form efficiency of the Indian Stock market based on the two major Indian stock exchanges, viz., BSE and NSE. The daily closing values of Sensex and Nifty indices for the period from April 2010 to March 2019 are used to perform the Runs test, the Autocorrelation test, and the Autoregression test. The study confirms that the Indian Stock market is weak form inefficient and can thus be outperformed.`,
      guided: [
        {
          id: "g6",
          type: "multiple-choice",
          prompt: "Which test is NOT listed in the Indian market study?",
          choices: ["The Dickey–Fuller test", "The Runs test", "The Autocorrelation test", "The Autoregression test"],
          answer: 0,
          explanationVi: "Ba kiểm định: Runs, tự tương quan, tự hồi quy. ADF (bài 46) không được nhắc.",
          evidence: "are used to perform the Runs test, the Autocorrelation test, and the Autoregression test",
        },
      ],
    },
    {
      id: "r6",
      title: "Market efficiency with the Kalman filter, including Vietnam (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2404.16449",
        title: "Analysis of market efficiency in main stock markets: using Karman-Filter as an approach — arXiv:2404.16449",
        author: "Beier Liu, Haiyun Zhu",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn văn abstract (tiêu đề gốc viết \"Karman-Filter\").",
      },
      text: `In this study, we utilize the Kalman-Filter analysis to assess market efficiency in major stock markets. The Kalman-Filter operates in two stages, assuming that the data contains a consistent trendline representing the true market value prior to being affected by noise. Unlike traditional methods, it can forecast stock price movements effectively. Our findings reveal significant portfolio returns in emerging markets such as Korea, Vietnam, and Malaysia, as well as positive returns in developed markets like the UK, Europe, Japan, and Hong Kong. This suggests that the Kalman-Filter-based price reversal indicator yields promising results across various market types.`,
      guided: [
        {
          id: "g7",
          type: "true-false-not-given",
          prompt: "The study found significant portfolio returns in Vietnam.",
          answer: "true",
          explanationVi: "Việt Nam nằm trong nhóm thị trường mới nổi có lợi nhuận danh mục đáng kể. Lưu ý: chưa chắc đã trừ chi phí.",
          evidence: "Our findings reveal significant portfolio returns in emerging markets such as Korea, Vietnam, and Malaysia",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Ba dạng của EMH

| Dạng | Giá phản ánh | Hệ quả nếu đúng |
|---|---|---|
| Yếu | toàn bộ **giá và khối lượng quá khứ** | phân tích kỹ thuật không thắng |
| Bán mạnh | thêm mọi **thông tin công khai** (báo cáo tài chính, tin tức) | phân tích cơ bản không thắng |
| Mạnh | thêm cả **thông tin nội bộ** | không ai thắng một cách nhất quán |

**Vấn đề giả thuyết kép.** Muốn nói "thị trường không hiệu quả" phải chứng minh lợi nhuận vượt mức **sau khi điều chỉnh rủi ro** — nghĩa là phải chọn một mô hình rủi ro (CAPM, Fama–French, bài 41). Bác bỏ có thể do thị trường sai **hoặc** do mô hình rủi ro sai.

## Kiểm định dạng yếu: runs test

**Ví dụ có lời giải 1.** Dấu lợi suất 10 ngày: $+ + - + - - + + + -$ → 6 chuỗi (run); $n_1 = 6$ ngày tăng, $n_2 = 4$ ngày giảm.
- $E[R] = \\frac{2n_1n_2}{n} + 1 = 5.8$
- $\\text{Var}(R) = \\frac{2n_1n_2(2n_1n_2 - n)}{n^2(n-1)} = 2.03$
- $z = (6 - 5.8)/\\sqrt{2.03} = 0.14$ → không bác bỏ "ngẫu nhiên". Quá ít chuỗi (xu hướng kéo dài) hoặc quá nhiều chuỗi (đảo chiều liên tục) mới là dấu hiệu không hiệu quả.

## Lập luận phản biện về "bất thường"

| Luận điểm | Phản biện trong bài đọc |
|---|---|
| "Có hơn 150 biến dự báo lợi suất" | phần lớn ở cổ phiếu nhỏ, kém thanh khoản |
| "Chiến lược có lợi nhuận" | nghiên cứu không tính chi phí giao dịch |
| "Hiệu ứng vẫn còn" | giảm mạnh sau khi công bố |
| "Dự báo được = thị trường kém hiệu quả" | có thể chỉ là phần bù rủi ro thay đổi theo thời gian |

\`\`\`python
import numpy as np
from statsmodels.sandbox.stats.runs import runstest_1samp
from statsmodels.stats.diagnostic import acorr_ljungbox
rng = np.random.default_rng(3)
r = rng.normal(0.0004, 0.012, 1500)            # thay bằng lợi suất VN30 thật
print(runstest_1samp(r, cutoff=0))             # (z, p)
print(acorr_ljungbox(r, lags=[5, 10]))
\`\`\`

## Liên hệ dự án VN30F

Paper về bộ lọc Kalman cho thấy lợi nhuận đáng kể ở Việt Nam — đọc với tinh thần phản biện: có trừ phí, trượt giá (bài 51), có kiểm tra ngoài mẫu (bài 14), có điều chỉnh cho số lần thử (bài 57) không? Một thị trường mới nổi có thể kém hiệu quả **trên giấy** nhưng chi phí giao dịch ăn hết lợi nhuận.`,
    en: `## The three forms of the EMH

| Form | Prices reflect | Implication if true |
|---|---|---|
| Weak | all **past prices and volumes** | technical analysis cannot win |
| Semi-strong | also all **public information** (financial statements, news) | fundamental analysis cannot win |
| Strong | also **private (insider) information** | nobody wins consistently |

**The joint-hypothesis problem.** To claim "the market is inefficient" you must show excess returns **after adjusting for risk** — which means choosing a risk model (CAPM, Fama–French, lesson 41). A rejection may mean the market is wrong **or** the risk model is wrong.

## Testing the weak form: the runs test

**Worked example 1.** Signs of 10 daily returns: $+ + - + - - + + + -$ → 6 runs; $n_1 = 6$ up days, $n_2 = 4$ down days.
- $E[R] = \\frac{2n_1n_2}{n} + 1 = 5.8$
- $\\text{Var}(R) = \\frac{2n_1n_2(2n_1n_2 - n)}{n^2(n-1)} = 2.03$
- $z = (6 - 5.8)/\\sqrt{2.03} = 0.14$ → do not reject "random". Too few runs (long trends) or too many runs (constant reversals) would signal inefficiency.

## Arguing against "anomalies"

| Claim | Counter-argument in the reading |
|---|---|
| "There are over 150 return predictors" | most are in small, illiquid stocks |
| "The strategy is profitable" | the studies ignore trading costs |
| "The effect persists" | it declines sharply after publication |
| "Predictable = inefficient" | it may just be a time-varying risk premium |

\`\`\`python
import numpy as np
from statsmodels.sandbox.stats.runs import runstest_1samp
from statsmodels.stats.diagnostic import acorr_ljungbox
rng = np.random.default_rng(3)
r = rng.normal(0.0004, 0.012, 1500)            # replace with real VN30 returns
print(runstest_1samp(r, cutoff=0))             # (z, p)
print(acorr_ljungbox(r, lags=[5, 10]))
\`\`\`

## Link to the VN30F project

The Kalman-filter paper reports significant returns in Vietnam — read it critically: were fees and slippage (lesson 51) deducted, was it tested out of sample (lesson 14), was it adjusted for the number of trials (lesson 57)? An emerging market can be inefficient **on paper** while trading costs eat all the profit.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Which economist is the idea of hard-to-predict returns most closely associated with?",
      choices: ["Eugene Fama", "Louis Bachelier", "Paul Samuelson", "Benoit Mandelbrot"],
      answer: 0,
      explanationVi: "Ý tưởng có từ Bachelier, Mandelbrot, Samuelson nhưng gắn chặt nhất với Fama (bài tổng quan 1970).",
      evidence: "but is closely associated with Eugene Fama of the Chicago school of economics, in part due to his influential 1970 review",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Return predictability by itself proves that the efficient market hypothesis is wrong.",
      answer: "false",
      explanationVi: "'by itself does not disprove' — cần chứng minh vượt quá mức mô hình rủi ro cho phép.",
      evidence: "Relatedly, return predictability by itself does not disprove the efficient market hypothesis",
    },
    {
      id: "q3",
      type: "true-false-not-given",
      prompt: "Academics agree that mispricing is the main cause of market anomalies.",
      answer: "false",
      explanationVi: "Chưa có đồng thuận.",
      evidence: "Academics have not reached a consensus on the underlying cause",
    },
    {
      id: "q4",
      type: "cloze",
      prompt: "Many academics simply refer to anomalies as \"return ____\".",
      answer: "predictors",
      accept: ["predictor"],
      explanationVi: "'return predictors' — tránh phải chọn lý thuyết chuẩn.",
      evidence: "Indeed, many academics simply refer to anomalies as \"return predictors\", avoiding the problem of defining a benchmark theory.",
    },
    {
      id: "q5",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "market anomaly", definition: "predictability inconsistent with risk-based theories of prices" },
        { term: "weak form efficiency", definition: "past prices cannot be used to earn excess returns" },
        { term: "calendar effect", definition: "return patterns linked to days, months or years" },
      ],
      explanationVi: "Ba khái niệm của bài.",
      evidence: "A market anomaly in a financial market is predictability that seems to be inconsistent with (typically risk-based) theories of asset prices.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What did the Indian market study conclude?",
      choices: [
        "The market is weak form inefficient and can be outperformed",
        "The market is fully efficient in all three forms",
        "The market cannot be tested with daily closing values",
        "The market only shows calendar effects in March",
      ],
      answer: 0,
      explanationVi: "Kết luận: kém hiệu quả dạng yếu.",
      evidence: "The study confirms that the Indian Stock market is weak form inefficient and can thus be outperformed.",
    },
    {
      id: "q7",
      type: "multiple-choice",
      prompt: "Why might predictability not provide a good investment opportunity?",
      choices: [
        "It may be due to time-variation in risk",
        "It is always too small to measure",
        "It only appears in developed markets",
        "It disappears when prices are rounded",
      ],
      answer: 0,
      explanationVi: "Có thể chỉ là phần bù rủi ro thay đổi — lãi cao vì gánh rủi ro cao.",
      evidence: "Finally, return predictability may be due to cross-sectional or time-variation in risk, and thus does not necessarily provide a good investment opportunity.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two sentences, give the main argument that many anomalies are not real profit opportunities.",
      answer:
        "Most documented anomalies are found in small, illiquid stocks and the studies ignore trading costs, so the predictability often disappears once realistic costs are deducted. In addition, predictability falls sharply after publication and may simply reflect risk, so it does not by itself prove that the market is inefficient.",
      explanationVi: "Đủ ý: cổ phiếu nhỏ + chi phí + suy giảm sau công bố + có thể là rủi ro.",
      evidence: "As a result, many anomalies do not offer profits, despite the presence of predictability.",
    },
  ],
  glossary: [
    {
      id: "efficient-market-hypothesis",
      term: "efficient-market hypothesis",
      pos: "noun",
      definitionEn: "The theory that asset prices reflect all available information.",
      meaningVi: "giả thuyết thị trường hiệu quả",
      exampleSentence: "The efficient-market hypothesis (EMH) is a hypothesis in financial economics that states that asset prices reflect all available information.",
      kind: "technical",
    },
    {
      id: "risk-adjusted",
      term: "risk-adjusted",
      pos: "adjective",
      definitionEn: "Measured after taking account of the risk taken.",
      meaningVi: "đã điều chỉnh rủi ro",
      exampleSentence:
        "A direct implication is that it is impossible to \"beat the market\" consistently on a risk-adjusted basis since market prices should only react to new information.",
      kind: "academic",
    },
    {
      id: "market-anomaly",
      term: "market anomaly",
      pos: "noun",
      definitionEn: "A return pattern that standard risk-based theories cannot explain.",
      meaningVi: "bất thường thị trường",
      exampleSentence: "A market anomaly in a financial market is predictability that seems to be inconsistent with (typically risk-based) theories of asset prices.",
      kind: "technical",
    },
    {
      id: "return-predictor",
      term: "return predictor",
      pos: "noun",
      definitionEn: "A variable that helps forecast future returns.",
      meaningVi: "biến dự báo lợi suất",
      exampleSentence: "Academics have documented more than 150 return predictors.",
      kind: "technical",
    },
    {
      id: "caveat",
      term: "caveat",
      pos: "noun",
      definitionEn: "A warning or condition that limits a claim.",
      meaningVi: "lưu ý, điều kiện kèm theo",
      exampleSentence: "These \"anomalies\", however, come with many caveats.",
      kind: "academic",
    },
    {
      id: "mispricing",
      term: "mispricing",
      pos: "noun",
      definitionEn: "A gap between the market price and the fair value of an asset.",
      meaningVi: "định giá sai",
      exampleSentence:
        "Academics have not reached a consensus on the underlying cause, with prominent academics continuing to advocate for selection bias, mispricing, and risk-based theories.",
      kind: "technical",
    },
    {
      id: "limits-to-arbitrage",
      term: "limits to arbitrage",
      pos: "noun",
      definitionEn: "Costs and risks that stop traders from removing mispricing.",
      meaningVi: "giới hạn kinh doanh chênh lệch",
      exampleSentence:
        "The four primary explanations for market anomalies are (1) mispricing, (2) unmeasured risk, (3) limits to arbitrage, and (4) selection bias.",
      kind: "technical",
    },
    {
      id: "consensus",
      term: "consensus",
      pos: "noun",
      definitionEn: "General agreement among a group.",
      meaningVi: "sự đồng thuận",
      exampleSentence:
        "Academics have not reached a consensus on the underlying cause, with prominent academics continuing to advocate for selection bias, mispricing, and risk-based theories.",
      kind: "academic",
    },
    {
      id: "weak-form",
      term: "weak form",
      pos: "noun",
      definitionEn: "The version of the EMH in which prices reflect all past trading data.",
      meaningVi: "dạng yếu",
      exampleSentence:
        "This study analyzes the weak form efficiency of the Indian Stock market based on the two major Indian stock exchanges, viz., BSE and NSE.",
      kind: "technical",
    },
    {
      id: "calendar-effect",
      term: "calendar effect",
      pos: "noun",
      definitionEn: "A return pattern linked to the calendar, such as the day of the week.",
      meaningVi: "hiệu ứng lịch",
      exampleSentence:
        "A calendar effect (or calendar anomaly) is the difference in behavior of a system that is related to the calendar such as the day of the week, time of the month, time of the year, time within the U.S. presidential cycle, or decade within the century.",
      kind: "technical",
    },
  ],
};
