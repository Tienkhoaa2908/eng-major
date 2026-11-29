import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-29";

export const lesson07: Lesson = {
  id: "tabular-data-pandas",
  number: 7,
  moduleId: "m2",
  title: { en: "Tabular data, tidy data and pandas", vi: "Dữ liệu dạng bảng, tidy data và pandas" },
  readingSkill: "Đọc tài liệu API",
  objectivesVi: [
    "Nêu ba quy tắc của tidy data và nhận ra năm kiểu dữ liệu “bừa bộn” thường gặp.",
    "Phân biệt Series và DataFrame; chuyển bảng rộng (wide) sang dạng dài (long) bằng melt.",
    "Dùng groupby theo mô hình split–apply–combine để tính lợi suất trung bình theo mã.",
    "Đọc một trang tài liệu API: tìm nhanh cấu trúc dữ liệu, chức năng chính và giá trị mặc định.",
  ],
  prerequisites: ["data-science-lifecycle"],
  readingSkillDetail: {
    explanationVi: `Tài liệu thư viện (API docs) viết theo khuôn khá cố định. Biết khuôn thì đọc nhanh gấp đôi.

| Dấu hiệu trong docs | Cho bạn biết |
|---|---|
| **X provides / offers …** | thư viện cung cấp gì |
| **is well suited for …** | nên dùng khi nào |
| **The two primary data structures …** | các lớp (class) cốt lõi cần học trước |
| danh sách gạch đầu dòng sau **does well / Features** | chức năng chính, mỗi dòng ≈ một nhóm hàm |
| **by default**, **default** | hành vi khi bạn không truyền tham số |
| tên trong ngoặc: *(1-dimensional)*, *(represented as NaN)* | định nghĩa ngắn gọn ngay tại chỗ |

Mẹo: đọc docs theo thứ tự **cấu trúc dữ liệu → chức năng → ví dụ code**. Gặp tên hàm lạ (\`melt\`, \`groupby\`), tra phần *Parameters* và *Returns* trước khi đọc phần giải thích dài.`,
    examples: [
      "The two primary data structures of pandas, Series (1-dimensional) and DataFrame (2-dimensional), handle the vast majority of typical use cases in finance, statistics, social science, and many areas of engineering.",
      "Easy handling of missing data (represented as NaN) in floating point as well as non-floating point data",
      "Powerful, flexible group by functionality to perform split-apply-combine operations on data sets, for both aggregating and transforming data",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what share of data analysis time is often said to go into cleaning and preparing data?",
      choices: ["About 80%", "About 5%", "About 20%", "About 50%"],
      answer: 0,
      explanationVi: "Câu nói quen thuộc: 80% thời gian phân tích dữ liệu dành cho làm sạch và chuẩn bị. Vì vậy cấu trúc dữ liệu tốt tiết kiệm rất nhiều công sức.",
      evidence: "It is often said that 80% of data analysis is spent on the cleaning and preparing data.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: pandas is built on top of NumPy.",
      answer: "true",
      explanationVi: "pandas dựng trên NumPy: mỗi cột số bên trong là một mảng NumPy.",
      evidence: "The library is built upon another library, NumPy.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Pandas (software)",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Pandas_(software)",
        title: "Pandas (software) — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1388551322.",
      },
      text: `Pandas (styled as pandas) is a software library written for the Python programming language for data manipulation and analysis. In particular, it offers data structures and operations for manipulating numerical tables and time series. It is free software released under the three-clause BSD license. The name is derived from the term "panel data", an econometrics term for data sets that include observations over multiple time periods for the same individuals, as well as a play on the phrase "Python data analysis". Wes McKinney started building what would become Pandas at AQR Capital while he was a researcher there from 2007 to 2010.

The development of Pandas introduced into Python many comparable features of working with DataFrames that were established in the R programming language. The library is built upon another library, NumPy.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "What does \"panel data\" mean, according to the text?",
          choices: ["Observations over multiple time periods for the same individuals", "Observations of many different individuals at a single point in time", "Data tables displayed side by side in separate panels", "A time series of one individual over a single period"],
          answer: 0,
          explanationVi: "Panel data = cùng một nhóm đối tượng được quan sát qua nhiều kỳ (ví dụ 30 mã VN30 qua nhiều ngày).",
          evidence: "an econometrics term for data sets that include observations over multiple time periods for the same individuals",
        },
      ],
    },
    {
      id: "r2",
      title: "Tidy data",
      level: "C1",
      source: {
        url: "https://tidyr.tidyverse.org/articles/tidy-data.html",
        title: "Tidy data (tidyr vignette)",
        author: "Hadley Wickham and the tidyr authors",
        license: "MIT",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích các mục Data tidying, Data semantics, Tidy data và đầu mục Tidying messy datasets trong vignettes/tidy-data.Rmd của repo tidyverse/tidyr (giấy phép MIT); bỏ ký hiệu markdown, lược các đoạn code R.",
      },
      text: `It is often said that 80% of data analysis is spent on the cleaning and preparing data. And it's not just a first step, but it must be repeated many times over the course of analysis as new problems come to light or new data is collected. To get a handle on the problem, this paper focuses on a small, but important, aspect of data cleaning that I call data tidying: structuring datasets to facilitate analysis.

A dataset is a collection of values, usually either numbers (if quantitative) or strings (if qualitative). Values are organised in two ways. Every value belongs to a variable and an observation. A variable contains all values that measure the same underlying attribute (like height, temperature, duration) across units. An observation contains all values measured on the same unit (like a person, or a day, or a race) across attributes.

Tidy data is a standard way of mapping the meaning of a dataset to its structure. A dataset is messy or tidy depending on how rows, columns and tables are matched up with observations, variables and types. In tidy data:
1. Each variable is a column; each column is a variable.
2. Each observation is a row; each row is an observation.
3. Each value is a cell; each cell is a single value.

Real datasets can, and often do, violate the three precepts of tidy data in almost every way imaginable. While occasionally you do get a dataset that you can start analysing immediately, this is the exception, not the rule. This section describes the five most common problems with messy datasets, along with their remedies:
Column headers are values, not variable names.
Multiple variables are stored in one column.
Variables are stored in both rows and columns.
Multiple types of observational units are stored in the same table.
A single observational unit is stored in multiple tables.`,
      guided: [
        {
          id: "g2",
          type: "true-false-not-given",
          prompt: "According to the author, most real datasets are already tidy and ready to analyse.",
          answer: "false",
          explanationVi: "Tác giả nói dữ liệu dùng được ngay là ngoại lệ, không phải quy luật.",
          evidence: "While occasionally you do get a dataset that you can start analysing immediately, this is the exception, not the rule.",
        },
      ],
    },
    {
      id: "r3",
      title: "pandas: package overview",
      level: "B2",
      source: {
        url: "https://pandas.pydata.org/docs/getting_started/overview.html",
        title: "Package overview — pandas documentation",
        author: "The pandas development team",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích doc/source/getting_started/overview.rst trong repo pandas-dev/pandas (BSD-3-Clause); bỏ ký hiệu reStructuredText và chữ đậm, lược một số câu và mục danh sách.",
      },
      text: `pandas is a Python package that provides fast, flexible, and expressive data structures designed to make working with "relational" or "labeled" data both easy and intuitive. It aims to be the fundamental high-level building block for Python's practical, real-world data analysis.

pandas is well suited for many different kinds of data:
Tabular data with heterogeneously-typed columns, as in an SQL table or Excel spreadsheet
Ordered and unordered (not necessarily fixed-frequency) time series data.
Arbitrary matrix data (homogeneously typed or heterogeneous) with row and column labels

The two primary data structures of pandas, Series (1-dimensional) and DataFrame (2-dimensional), handle the vast majority of typical use cases in finance, statistics, social science, and many areas of engineering. pandas is built on top of NumPy and is intended to integrate well within a scientific computing environment with many other 3rd party libraries.

Here are just a few of the things that pandas does well:
Easy handling of missing data (represented as NaN) in floating point as well as non-floating point data
Automatic and explicit data alignment: objects can be explicitly aligned to a set of labels, or the user can simply ignore the labels and let Series, DataFrame, etc. automatically align the data for you in computations
Powerful, flexible group by functionality to perform split-apply-combine operations on data sets, for both aggregating and transforming data
Intuitive merging and joining data sets
Flexible reshaping and pivoting of data sets
Time series-specific functionality: date range generation and frequency conversion, moving window statistics, date shifting, and lagging.`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "The two primary data structures of pandas are Series (1-dimensional) and ____ (2-dimensional).",
          answer: "DataFrame",
          accept: ["data frame", "dataframe"],
          explanationVi: "Series là một cột có nhãn; DataFrame là bảng gồm nhiều Series chung chỉ mục.",
          evidence: "The two primary data structures of pandas, Series (1-dimensional) and DataFrame (2-dimensional)",
        },
      ],
    },
    {
      id: "r4",
      title: "Exploring dataframes visually (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2105.00121",
        title: "Lux: Always-on Visualization Recommendations for Exploratory Dataframe Workflows — arXiv:2105.00121",
        author:
          "Doris Jung-Lin Lee, Dixin Tang, Kunal Agarwal, Thyne Boonmark, Caitlyn Chen, Jake Kang, Ujjaini Mukhopadhyay, Jerry Song, Micah Yong, Marti A. Hearst, Aditya G. Parameswaran",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Bốn câu đầu của abstract.",
      },
      text: `Exploratory data science largely happens in computational notebooks with dataframe APIs, such as pandas, that support flexible means to transform, clean, and analyze data. Yet, visually exploring data in dataframes remains tedious, requiring substantial programming effort for visualization and mental effort to determine what analysis to perform next. We propose Lux, an always-on framework for accelerating visual insight discovery in dataframe workflows. When users print a dataframe in their notebooks, Lux recommends visualizations to provide a quick overview of the patterns and trends and suggests promising analysis directions.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What problem does Lux try to solve?",
          choices: ["Visual exploration of dataframes takes too much effort", "Cleaning and transforming dataframes takes too much code", "Printing large dataframes in notebooks is far too slow", "Dataframe APIs such as pandas are difficult to install"],
          answer: 0,
          explanationVi: "\"Yet … remains tedious\" nêu vấn đề: vẽ biểu đồ khám phá dữ liệu trong dataframe tốn nhiều công lập trình.",
          evidence: "Yet, visually exploring data in dataframes remains tedious, requiring substantial programming effort for visualization",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Dữ liệu dạng bảng và ba quy tắc tidy

Hầu hết dữ liệu trong data science và quant là **bảng**: hàng × cột. Cùng một dữ liệu có thể bày theo nhiều cách; *tidy data* là cách bày chuẩn:

| Quy tắc | Ý nghĩa với dữ liệu giá cổ phiếu |
|---|---|
| Mỗi **biến** là một cột | \`date\`, \`ticker\`, \`close\`, \`volume\` |
| Mỗi **quan sát** là một hàng | một cặp (ngày, mã) |
| Mỗi **giá trị** là một ô | một con số, không gộp "100/102" vào một ô |

Bảng **rộng** (mỗi mã một cột) dễ nhìn nhưng vi phạm quy tắc 1: tên cột \`FPT\`, \`VNM\` thực ra là *giá trị* của biến \`ticker\` (lỗi số 1 trong năm lỗi của Wickham).

## Series và DataFrame

- **Series**: mảng một chiều có nhãn (index). Ví dụ: giá đóng cửa của FPT theo ngày.
- **DataFrame**: bảng hai chiều, mỗi cột là một Series dùng chung index.
- Thiếu dữ liệu được biểu diễn bằng **NaN**; phép tính tự **căn theo nhãn** (*data alignment*), nên hai Series lệch ngày vẫn cộng đúng ngày với ngày.

## Ví dụ có lời giải: từ bảng rộng sang tidy, rồi groupby

Giá đóng cửa ba ngày:

| date | FPT | VNM |
|---|---|---|
| 24/11 | 100 | 60.0 |
| 25/11 | 102 | 60.6 |
| 26/11 | 99 | 61.2 |

1. \`melt\` → 6 hàng (3 ngày × 2 mã), cột \`date, ticker, close\`.
2. Lợi suất theo mã: $r_t = P_t / P_{t-1} - 1$.
   - FPT: $102/100 - 1 = 2.00\\%$; $99/102 - 1 \\approx -2.94\\%$.
   - VNM: $60.6/60 - 1 = 1.00\\%$; $61.2/60.6 - 1 \\approx 0.99\\%$.
3. Trung bình theo mã (split → apply → combine): FPT $\\approx (2.00 - 2.94)/2 = -0.47\\%$; VNM $\\approx 0.995\\%$.

\`\`\`python
import pandas as pd
wide = pd.DataFrame({
    "date": ["2026-11-24", "2026-11-25", "2026-11-26"],
    "FPT": [100, 102, 99],
    "VNM": [60.0, 60.6, 61.2],
})
long = wide.melt(id_vars="date", var_name="ticker", value_name="close")
long["ret"] = long.groupby("ticker")["close"].pct_change()
long.groupby("ticker")["ret"].mean()   # FPT -0.0047, VNM 0.0100
\`\`\`

Chú ý \`groupby("ticker")\` trước \`pct_change\`: nếu quên, lợi suất hàng đầu tiên của VNM sẽ bị tính từ giá cuối của FPT — một lỗi rất hay gặp.

## Liên hệ dự án VN30F

Dữ liệu VN30 nên lưu dạng **tidy/long**: một hàng cho mỗi (ngày, mã) với cột OHLCV. Khi cần ma trận lợi suất cho tối ưu danh mục, \`pivot\` sang dạng rộng *ở bước cuối*. Tên "pandas" đến từ *panel data* — đúng kiểu dữ liệu nhiều mã × nhiều ngày này; thư viện ra đời tại quỹ AQR Capital.`,
    en: `## Tabular data and the three tidy rules

Most data in data science and quant finance are **tables**: rows × columns. The same data can be laid out in many ways; *tidy data* is the standard layout:

| Rule | Meaning for stock-price data |
|---|---|
| Each **variable** is a column | \`date\`, \`ticker\`, \`close\`, \`volume\` |
| Each **observation** is a row | one (date, ticker) pair |
| Each **value** is a cell | one number; never "100/102" in one cell |

A **wide** table (one column per ticker) is easy to look at but breaks rule 1: the column names \`FPT\`, \`VNM\` are really *values* of the variable \`ticker\` (problem 1 of Wickham's five).

## Series and DataFrame

- **Series**: a labelled one-dimensional array (with an index). Example: FPT's closing prices by date.
- **DataFrame**: a two-dimensional table; each column is a Series sharing the same index.
- Missing data are represented as **NaN**; arithmetic **aligns on labels** (*data alignment*), so two Series with different dates still add date by date.

## Worked example: from wide to tidy, then groupby

Three days of closing prices:

| date | FPT | VNM |
|---|---|---|
| 24/11 | 100 | 60.0 |
| 25/11 | 102 | 60.6 |
| 26/11 | 99 | 61.2 |

1. \`melt\` → 6 rows (3 days × 2 tickers), columns \`date, ticker, close\`.
2. Returns per ticker: $r_t = P_t / P_{t-1} - 1$.
   - FPT: $102/100 - 1 = 2.00\\%$; $99/102 - 1 \\approx -2.94\\%$.
   - VNM: $60.6/60 - 1 = 1.00\\%$; $61.2/60.6 - 1 \\approx 0.99\\%$.
3. Mean per ticker (split → apply → combine): FPT $\\approx (2.00 - 2.94)/2 = -0.47\\%$; VNM $\\approx 0.995\\%$.

\`\`\`python
import pandas as pd
wide = pd.DataFrame({
    "date": ["2026-11-24", "2026-11-25", "2026-11-26"],
    "FPT": [100, 102, 99],
    "VNM": [60.0, 60.6, 61.2],
})
long = wide.melt(id_vars="date", var_name="ticker", value_name="close")
long["ret"] = long.groupby("ticker")["close"].pct_change()
long.groupby("ticker")["ret"].mean()   # FPT -0.0047, VNM 0.0100
\`\`\`

Note the \`groupby("ticker")\` before \`pct_change\`: without it, VNM's first return would be computed from FPT's last price — a very common bug.

## Link to the VN30F project

Store VN30 data in **tidy/long** form: one row per (date, ticker) with OHLCV columns. When you need a return matrix for portfolio optimisation, \`pivot\` to wide form *as the last step*. The name "pandas" comes from *panel data* — exactly this many-tickers × many-days kind of data; the library was born at the fund AQR Capital.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Where does the name \"pandas\" come from?",
      choices: ["The term \"panel data\"", "The animal chosen as its logo", "An R package with the same name", "A trading desk at AQR Capital"],
      answer: 0,
      explanationVi: "Tên gọi bắt nguồn từ \"panel data\" và cũng là cách chơi chữ \"Python data analysis\".",
      evidence: "The name is derived from the term \"panel data\"",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Pandas is released under the MIT license.",
      answer: "false",
      explanationVi: "pandas dùng giấy phép BSD ba điều khoản, không phải MIT.",
      evidence: "It is free software released under the three-clause BSD license.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "In tidy data, each observation is a ____; each row is an observation.",
      answer: "row",
      explanationVi: "Quy tắc 2: mỗi quan sát là một hàng.",
      evidence: "Each observation is a row; each row is an observation.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "variable", definition: "all values that measure the same attribute across units" },
        { term: "observation", definition: "all values measured on the same unit across attributes" },
        { term: "value", definition: "a single number or string stored in one cell" },
      ],
      explanationVi: "Biến = theo cột (cùng thuộc tính); quan sát = theo hàng (cùng đơn vị); giá trị = một ô.",
      evidence:
        "A variable contains all values that measure the same underlying attribute (like height, temperature, duration) across units. An observation contains all values measured on the same unit (like a person, or a day, or a race) across attributes.",
    },
    {
      id: "q5",
      type: "multiple-choice",
      prompt: "Which pandas feature performs split-apply-combine operations?",
      choices: ["group by", "data alignment", "date shifting", "HDF5 input/output"],
      answer: 0,
      explanationVi: "groupby chia dữ liệu theo nhóm, áp hàm cho từng nhóm rồi gộp kết quả.",
      evidence: "Powerful, flexible group by functionality to perform split-apply-combine operations on data sets",
    },
    {
      id: "q6",
      type: "true-false-not-given",
      prompt: "A table whose column headers are ticker names (FPT, VNM, …) is a common type of messy data.",
      answer: "true",
      explanationVi: "Tên mã là giá trị của biến ticker; đặt chúng làm tiêu đề cột là lỗi \"column headers are values\".",
      evidence: "Column headers are values, not variable names.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Lux recommends visualizations when users print a dataframe in their notebooks.",
      answer: "true",
      explanationVi: "Đó là tính năng \"always-on\" của Lux.",
      evidence: "When users print a dataframe in their notebooks, Lux recommends visualizations",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In one or two sentences, explain what makes a dataset tidy.",
      answer:
        "A dataset is tidy when each variable is a column, each observation is a row and each cell holds a single value, so the structure of the table matches its meaning.",
      explanationVi: "Đủ ba quy tắc + ý \"cấu trúc khớp với ý nghĩa\" là đạt.",
      evidence: "Tidy data is a standard way of mapping the meaning of a dataset to its structure.",
    },
  ],
  glossary: [
    {
      id: "data-manipulation",
      term: "data manipulation",
      pos: "noun",
      definitionEn: "Changing the form of data: selecting, filtering, reshaping, joining and aggregating it.",
      meaningVi: "xử lý / biến đổi dữ liệu",
      exampleSentence:
        "Pandas (styled as pandas) is a software library written for the Python programming language for data manipulation and analysis.",
      kind: "technical",
    },
    {
      id: "time-series",
      term: "time series",
      pos: "noun",
      definitionEn: "A sequence of observations ordered in time, such as daily closing prices.",
      meaningVi: "chuỗi thời gian",
      exampleSentence: "In particular, it offers data structures and operations for manipulating numerical tables and time series.",
      kind: "technical",
    },
    {
      id: "panel-data",
      term: "panel data",
      pos: "noun",
      definitionEn: "Data that follow the same individuals (people, firms, stocks) over several time periods.",
      meaningVi: "dữ liệu bảng (panel)",
      exampleSentence:
        "The name is derived from the term \"panel data\", an econometrics term for data sets that include observations over multiple time periods for the same individuals, as well as a play on the phrase \"Python data analysis\".",
      kind: "technical",
    },
    {
      id: "variable",
      term: "variable",
      pos: "noun",
      definitionEn: "An attribute measured across units; in a tidy table, one column.",
      meaningVi: "biến",
      exampleSentence: "Every value belongs to a variable and an observation.",
      kind: "academic",
    },
    {
      id: "observation",
      term: "observation",
      pos: "noun",
      definitionEn: "All values measured on the same unit; in a tidy table, one row.",
      meaningVi: "quan sát",
      exampleSentence: "Every value belongs to a variable and an observation.",
      kind: "academic",
    },
    {
      id: "tidy-data",
      term: "tidy data",
      pos: "noun",
      definitionEn: "Data laid out so that each variable is a column, each observation a row and each value a cell.",
      meaningVi: "dữ liệu gọn (tidy data)",
      exampleSentence: "Tidy data is a standard way of mapping the meaning of a dataset to its structure.",
      kind: "technical",
    },
    {
      id: "dataframe",
      term: "DataFrame",
      pos: "noun",
      definitionEn: "A two-dimensional labelled table in pandas whose columns are Series.",
      meaningVi: "DataFrame (bảng dữ liệu hai chiều)",
      exampleSentence:
        "The two primary data structures of pandas, Series (1-dimensional) and DataFrame (2-dimensional), handle the vast majority of typical use cases in finance, statistics, social science, and many areas of engineering.",
      kind: "technical",
    },
    {
      id: "data-alignment",
      term: "data alignment",
      pos: "noun",
      definitionEn: "Matching values by their labels (index) before computing, so rows for the same date are combined.",
      meaningVi: "căn chỉnh dữ liệu theo nhãn",
      exampleSentence:
        "Automatic and explicit data alignment: objects can be explicitly aligned to a set of labels, or the user can simply ignore the labels and let Series, DataFrame, etc. automatically align the data for you in computations",
      kind: "technical",
    },
    {
      id: "reshaping",
      term: "reshaping",
      pos: "noun",
      definitionEn: "Changing a table between wide and long layouts (melt, pivot, stack).",
      meaningVi: "đổi hình dạng bảng",
      exampleSentence: "Flexible reshaping and pivoting of data sets",
      kind: "technical",
    },
    {
      id: "tedious",
      term: "tedious",
      pos: "adjective",
      definitionEn: "Slow, repetitive and tiring to do.",
      meaningVi: "tẻ nhạt, mất công",
      exampleSentence:
        "Yet, visually exploring data in dataframes remains tedious, requiring substantial programming effort for visualization and mental effort to determine what analysis to perform next.",
      kind: "general",
    },
  ],
};
