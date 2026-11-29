import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-29";

export const lesson09: Lesson = {
  id: "exploratory-data-analysis",
  number: 9,
  moduleId: "m2",
  title: { en: "Exploratory data analysis and visualization", vi: "Phân tích khám phá và trực quan hoá" },
  readingSkill: "Mô tả số liệu, xu hướng",
  objectivesVi: [
    "Giải thích mục đích của EDA và khác biệt với kiểm định giả thuyết truyền thống.",
    "Tính tóm tắt năm số, IQR và ngưỡng 1.5 × IQR để phát hiện ngoại lai; đọc một box plot.",
    "Dùng describe() và các hàm thống kê mô tả của pandas, hiểu tham số skipna và axis.",
    "Viết 2–3 câu tiếng Anh mô tả phân phối và xu hướng của một chuỗi lợi suất.",
  ],
  prerequisites: ["expectation-variance", "tabular-data-pandas"],
  readingSkillDetail: {
    explanationVi: `Mô tả số liệu là kỹ năng dùng hằng ngày trong báo cáo phân tích (và trong IELTS Writing Task 1).

| Nhóm | Cụm từ | Ví dụ |
|---|---|---|
| Khoảng | range from … to …, lie between | Returns ranged from −3.0% to 4.5%. |
| Trung tâm | a median / mean of … | with a median of 0.2% |
| Độ phân tán | spread, dispersion, variability | The spread widened in March. |
| Ngoại lai | differ significantly from the rest | two outliers differ significantly from the rest |
| Xu hướng tăng | increase, rise, grow; *increasing*, *growing* | a growing number of libraries |
| Xu hướng giảm | decrease, fall, decline | volume declined sharply |
| Mức độ | sharply, steadily, slightly | rose slightly |

Mẹo: một câu mô tả tốt có **đại lượng + con số + đơn vị + so sánh** (ví dụ: *The median return was 0.2%, slightly below the mean of 0.24%*).`,
    examples: [
      "The spacings in each subsection of the box plot indicate the degree of dispersion (spread) and skewness of the data, which are usually described using the five-number summary.",
      "Outliers that differ significantly from the rest of the dataset may be plotted as individual points beyond the whiskers on the box plot.",
      "The increasing availability of large but noisy data sets with a large number of heterogeneous variables leads to the increasing interest in the automation of common tasks for data analysis.",
      "There is a growing number of libraries that attempt to automate some of the typical Exploratory Data Analysis tasks to make the search for new insights easier and faster.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what is the main goal of exploratory data analysis?",
      choices: ["To see what the data can tell us before formal modeling", "To test a hypothesis that was chosen before seeing the data", "To check the assumptions needed for fitting a chosen model", "To remove outliers and missing values from the data set"],
      answer: 0,
      explanationVi: "EDA là \"nhìn\" dữ liệu trước — tóm tắt, vẽ, tìm bất thường — rồi mới mô hình hoá.",
      evidence: "but primarily EDA is for seeing what the data can tell beyond the formal modeling",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: a box plot shows the median and quartiles of the data.",
      answer: "true",
      explanationVi: "Hộp đi từ Q1 tới Q3, vạch giữa là trung vị.",
      evidence: "a box plot or boxplot is a method for demonstrating graphically the locality, spread and skewness groups of numerical data through their quartiles",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Exploratory data analysis",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Exploratory_data_analysis",
        title: "Exploratory data analysis — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1387745927.",
      },
      text: `In statistics, exploratory data analysis (EDA) or exploratory analytics is an approach of analyzing data sets to summarize their main characteristics, often using statistical graphics and other data visualization methods. A statistical model can be used or not, but primarily EDA is for seeing what the data can tell beyond the formal modeling and thereby contrasts with traditional hypothesis testing, in which a model is supposed to be selected before the data is seen and tested. Exploratory data analysis has been promoted by John Tukey since 1970 to encourage statisticians to explore the data, and possibly formulate hypotheses that could lead to new data collection and experiments. EDA is different from initial data analysis (IDA), which focuses more narrowly on checking assumptions required for model fitting and hypothesis testing, and handling missing values and making transformations of variables as needed. EDA encompasses IDA.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "How is initial data analysis (IDA) related to EDA?",
          choices: ["IDA is a narrower part of EDA", "EDA is a narrower part of IDA", "IDA and EDA do not overlap at all", "IDA is done only after EDA ends"],
          answer: 0,
          explanationVi: "IDA tập trung hẹp hơn (kiểm tra giả định, xử lý giá trị thiếu) và nằm trong EDA.",
          evidence: "EDA encompasses IDA.",
        },
      ],
    },
    {
      id: "r2",
      title: "Box plot",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Box_plot",
        title: "Box plot — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1388200496; thêm dấu cách bị thiếu sau \"quartiles.\" (do bỏ chú thích).",
      },
      text: `In descriptive statistics, a box plot or boxplot is a method for demonstrating graphically the locality, spread and skewness groups of numerical data through their quartiles. In addition to the box on a box plot, there can be lines (which are called whiskers) extending from the box indicating variability outside the upper and lower quartiles, thus, the plot is also called the box-and-whisker plot and the box-and-whisker diagram. Outliers that differ significantly from the rest of the dataset may be plotted as individual points beyond the whiskers on the box plot. Box plots are non-parametric: they display variation in samples of a statistical population without making any assumptions of the underlying statistical distribution (though Tukey's box plot assumes symmetry for the whiskers and normality for their length).

The spacings in each subsection of the box plot indicate the degree of dispersion (spread) and skewness of the data, which are usually described using the five-number summary. In addition, the box plot allows one to visually estimate various L-estimators, notably the interquartile range, midhinge, range, mid-range, and trimean. Box plots can be drawn either horizontally or vertically.`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "The lines extending from the box are called ____.",
          answer: "whiskers",
          accept: ["whisker"],
          explanationVi: "Whiskers (\"ria\") kéo ra ngoài Q1 và Q3; điểm nằm ngoài ria được vẽ riêng là ngoại lai.",
          evidence: "there can be lines (which are called whiskers) extending from the box",
        },
      ],
    },
    {
      id: "r3",
      title: "pandas: descriptive statistics",
      level: "B2",
      source: {
        url: "https://pandas.pydata.org/docs/user_guide/basics.html#descriptive-statistics",
        title: "Essential basic functionality — pandas documentation",
        author: "The pandas development team",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích mục Descriptive statistics và Summarizing data: describe trong doc/source/user_guide/basics.rst của repo pandas-dev/pandas (BSD-3-Clause); bỏ ký hiệu reStructuredText và các khối code, thay dấu hai chấm đứng trước khối code bằng dấu chấm.",
      },
      text: `There exists a large number of methods for computing descriptive statistics and other related operations on Series, DataFrame. Most of these are aggregations (hence producing a lower-dimensional result) like sum, mean, and quantile, but some of them, like cumsum and cumprod, produce an object of the same size. Generally speaking, these methods take an axis argument, just like ndarray.{sum, std, ...}, but the axis can be specified by name or integer:
Series: no axis argument needed
DataFrame: "index" (axis=0, default), "columns" (axis=1)

All such methods have a skipna option signaling whether to exclude missing data (True by default).

There is a convenient describe function which computes a variety of summary statistics about a Series or the columns of a DataFrame (excluding NAs of course). You can select specific percentiles to include in the output. By default, the median is always included.

For a non-numerical Series object, describe will give a simple summary of the number of unique values and most frequently occurring values.`,
      guided: [
        {
          id: "g3",
          type: "multiple-choice",
          prompt: "Which method produces an object of the same size rather than an aggregation?",
          choices: ["cumsum", "sum", "mean", "quantile"],
          answer: 0,
          explanationVi: "cumsum (tổng luỹ kế) trả về một giá trị cho mỗi hàng; sum/mean/quantile gộp lại thành ít giá trị hơn.",
          evidence: "but some of them, like cumsum and cumprod, produce an object of the same size",
        },
      ],
    },
    {
      id: "r4",
      title: "Automating exploratory data analysis (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/1904.02101",
        title: "The Landscape of R Packages for Automated Exploratory Data Analysis — arXiv:1904.02101",
        author: "Mateusz Staniak, Przemyslaw Biecek",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Toàn bộ abstract.",
      },
      text: `The increasing availability of large but noisy data sets with a large number of heterogeneous variables leads to the increasing interest in the automation of common tasks for data analysis. The most time-consuming part of this process is the Exploratory Data Analysis, crucial for better domain understanding, data cleaning, data validation, and feature engineering. There is a growing number of libraries that attempt to automate some of the typical Exploratory Data Analysis tasks to make the search for new insights easier and faster. In this paper, we present a systematic review of existing tools for Automated Exploratory Data Analysis (autoEDA). We explore the features of twelve popular R packages to identify the parts of analysis that can be effectively automated with the current tools and to point out new directions for further autoEDA development.`,
      guided: [
        {
          id: "g4",
          type: "true-false-not-given",
          prompt: "The authors review twelve R packages for automated EDA.",
          answer: "true",
          explanationVi: "Họ khảo sát tính năng của 12 gói R phổ biến.",
          evidence: "We explore the features of twelve popular R packages",
        },
      ],
    },
  ],
  lecture: {
    vi: `## EDA: nhìn trước khi mô hình hoá

John Tukey cổ vũ EDA từ năm 1970: tóm tắt và vẽ dữ liệu để **thấy** cấu trúc, bất thường và ý tưởng giả thuyết — trái với kiểm định truyền thống, nơi mô hình được chọn *trước* khi thấy dữ liệu.

Danh sách kiểm tra EDA cho một bảng dữ liệu:

1. Kích thước, kiểu dữ liệu, số giá trị thiếu mỗi cột.
2. Thống kê mô tả: \`df.describe()\` (count, mean, std, min, 25%, 50%, 75%, max).
3. Phân phối từng biến: histogram, box plot.
4. Quan hệ giữa các biến: scatter plot, ma trận tương quan (bài 3).
5. Theo thời gian: line plot, rolling mean / rolling std.

## Tóm tắt năm số và quy tắc 1.5 × IQR

Tóm tắt năm số: min, $Q_1$, trung vị, $Q_3$, max. Khoảng tứ phân vị $\\text{IQR} = Q_3 - Q_1$. Điểm nằm ngoài

$$[\\,Q_1 - 1.5\\,\\text{IQR},\\ Q_3 + 1.5\\,\\text{IQR}\\,]$$

được vẽ riêng như **ngoại lai** (quy ước của Tukey).

## Ví dụ có lời giải

Lợi suất 9 ngày (%), đã sắp xếp: $-3.0,\\ -1.2,\\ -0.5,\\ -0.1,\\ 0.2,\\ 0.4,\\ 0.8,\\ 1.1,\\ 4.5$.

1. Trung vị (phần tử thứ 5) $= 0.2$. Với nội suy tuyến tính của pandas (vị trí $8q$): $Q_1$ = phần tử thứ 3 $= -0.5$, $Q_3$ = phần tử thứ 7 $= 0.8$.
2. $\\text{IQR} = 0.8 - (-0.5) = 1.3$; $1.5 \\times 1.3 = 1.95$.
3. Ngưỡng: $-0.5 - 1.95 = -2.45$ và $0.8 + 1.95 = 2.75$ → ngoại lai: $-3.0$ và $4.5$.
4. Trung bình $= 2.2/9 \\approx 0.24 > $ trung vị $0.2$ → bị kéo bởi ngày $+4.5\\%$.

Mô tả bằng tiếng Anh: *Daily returns ranged from −3.0% to 4.5%, with a median of 0.2%. Two days, −3.0% and 4.5%, lie outside the whiskers and are flagged as outliers; the mean (0.24%) is slightly above the median.*

\`\`\`python
import pandas as pd
r = pd.Series([-3.0, -1.2, -0.5, -0.1, 0.2, 0.4, 0.8, 1.1, 4.5])
r.describe()                      # 25% -0.5, 50% 0.2, 75% 0.8
q1, q3 = r.quantile([0.25, 0.75])
iqr = q3 - q1
r[(r < q1 - 1.5 * iqr) | (r > q3 + 1.5 * iqr)]   # -3.0, 4.5
r.plot.box()
\`\`\`

## Liên hệ dự án VN30F

Lợi suất VN30F có **đuôi dày** (bài 2): quy tắc 1.5 × IQR sẽ gắn cờ nhiều ngày "ngoại lai" là thật chứ không phải lỗi — đừng xoá tự động; hãy kiểm tra xem đó là sự kiện thị trường hay lỗi dữ liệu (bài 8). Và làm EDA **chỉ trên phần train**: nhìn toàn bộ dữ liệu rồi mới chọn chiến lược là một dạng look-ahead.`,
    en: `## EDA: look before you model

John Tukey promoted EDA from 1970: summarise and plot the data to **see** structure, anomalies and ideas for hypotheses — unlike traditional testing, where the model is chosen *before* the data are seen.

An EDA checklist for a table:

1. Shape, data types, number of missing values per column.
2. Descriptive statistics: \`df.describe()\` (count, mean, std, min, 25%, 50%, 75%, max).
3. Distribution of each variable: histogram, box plot.
4. Relations between variables: scatter plots, the correlation matrix (lesson 3).
5. Over time: line plots, rolling mean / rolling std.

## The five-number summary and the 1.5 × IQR rule

The five-number summary: min, $Q_1$, median, $Q_3$, max. Interquartile range $\\text{IQR} = Q_3 - Q_1$. Points outside

$$[\\,Q_1 - 1.5\\,\\text{IQR},\\ Q_3 + 1.5\\,\\text{IQR}\\,]$$

are drawn individually as **outliers** (Tukey's convention).

## Worked example

Nine daily returns (%), sorted: $-3.0,\\ -1.2,\\ -0.5,\\ -0.1,\\ 0.2,\\ 0.4,\\ 0.8,\\ 1.1,\\ 4.5$.

1. Median (5th value) $= 0.2$. With pandas' linear interpolation (position $8q$): $Q_1$ = 3rd value $= -0.5$, $Q_3$ = 7th value $= 0.8$.
2. $\\text{IQR} = 0.8 - (-0.5) = 1.3$; $1.5 \\times 1.3 = 1.95$.
3. Fences: $-0.5 - 1.95 = -2.45$ and $0.8 + 1.95 = 2.75$ → outliers: $-3.0$ and $4.5$.
4. Mean $= 2.2/9 \\approx 0.24 >$ median $0.2$ → pulled up by the $+4.5\\%$ day.

In words: *Daily returns ranged from −3.0% to 4.5%, with a median of 0.2%. Two days, −3.0% and 4.5%, lie outside the whiskers and are flagged as outliers; the mean (0.24%) is slightly above the median.*

\`\`\`python
import pandas as pd
r = pd.Series([-3.0, -1.2, -0.5, -0.1, 0.2, 0.4, 0.8, 1.1, 4.5])
r.describe()                      # 25% -0.5, 50% 0.2, 75% 0.8
q1, q3 = r.quantile([0.25, 0.75])
iqr = q3 - q1
r[(r < q1 - 1.5 * iqr) | (r > q3 + 1.5 * iqr)]   # -3.0, 4.5
r.plot.box()
\`\`\`

## Link to the VN30F project

VN30F returns have **fat tails** (lesson 2): the 1.5 × IQR rule will flag many genuine "outlier" days that are not errors — do not delete them automatically; check whether each is a market event or a data error (lesson 8). And do EDA **on the training part only**: looking at all the data before choosing a strategy is a form of look-ahead.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Who has promoted exploratory data analysis since 1970?",
      choices: ["John Tukey", "Thomas Bayes", "Wes McKinney", "Pierre-Simon Laplace"],
      answer: 0,
      explanationVi: "Tukey — cũng là người phổ biến box plot.",
      evidence: "Exploratory data analysis has been promoted by John Tukey since 1970",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "In EDA, a model must be selected before the data are seen.",
      answer: "false",
      explanationVi: "Đó là đặc điểm của kiểm định giả thuyết truyền thống, ngược với EDA.",
      evidence:
        "and thereby contrasts with traditional hypothesis testing, in which a model is supposed to be selected before the data is seen and tested",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "The box plot allows one to visually estimate various L-estimators, notably the ____ range.",
      answer: "interquartile",
      explanationVi: "IQR = Q3 − Q1, chính là chiều dài của hộp.",
      evidence: "notably the interquartile range, midhinge, range, mid-range, and trimean",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each part of a box plot with its meaning.",
      pairs: [
        { term: "box", definition: "spans the lower to the upper quartile" },
        { term: "whiskers", definition: "lines showing variability outside the quartiles" },
        { term: "individual points", definition: "outliers beyond the whiskers" },
      ],
      explanationVi: "Hộp = Q1..Q3; ria = biến động ngoài hộp; điểm rời = ngoại lai.",
      evidence:
        "In addition to the box on a box plot, there can be lines (which are called whiskers) extending from the box indicating variability outside the upper and lower quartiles",
    },
    {
      id: "q5",
      type: "true-false-not-given",
      prompt: "Box plots require the data to follow a normal distribution.",
      answer: "false",
      explanationVi: "Box plot là phi tham số: không giả định phân phối nền.",
      evidence: "Box plots are non-parametric: they display variation in samples of a statistical population without making any assumptions of the underlying statistical distribution",
    },
    {
      id: "q6",
      type: "true-false-not-given",
      prompt: "In pandas, descriptive statistics methods include missing values by default.",
      answer: "false",
      explanationVi: "skipna=True mặc định → bỏ qua giá trị thiếu.",
      evidence: "All such methods have a skipna option signaling whether to exclude missing data (True by default).",
    },
    {
      id: "q7",
      type: "multiple-choice",
      prompt: "What does describe() return for a non-numerical Series?",
      choices: ["The number of unique values and the most frequent values", "The mean, standard deviation and selected percentiles", "The count of missing values and the data type", "The minimum, maximum and median of the values"],
      answer: 0,
      explanationVi: "Với dữ liệu chữ (ví dụ cột ticker), describe cho count, unique, top, freq.",
      evidence: "For a non-numerical Series object, describe will give a simple summary of the number of unique values and most frequently occurring values.",
    },
    {
      id: "q8",
      type: "multiple-choice",
      prompt: "According to Staniak and Biecek, what is the most time-consuming part of data analysis?",
      choices: ["Exploratory Data Analysis", "Data cleaning", "Feature engineering", "Data validation"],
      answer: 0,
      explanationVi: "EDA tốn thời gian nhất, nên có nhu cầu tự động hoá (autoEDA).",
      evidence: "The most time-consuming part of this process is the Exploratory Data Analysis",
    },
  ],
  glossary: [
    {
      id: "summarize",
      term: "summarize",
      pos: "verb",
      definitionEn: "To describe the main features of data briefly, e.g. with a few statistics.",
      meaningVi: "tóm tắt",
      exampleSentence:
        "In statistics, exploratory data analysis (EDA) or exploratory analytics is an approach of analyzing data sets to summarize their main characteristics, often using statistical graphics and other data visualization methods.",
      kind: "academic",
    },
    {
      id: "exploratory-data-analysis",
      term: "exploratory data analysis",
      pos: "noun",
      definitionEn: "Summarising and plotting data to discover patterns, anomalies and hypotheses before formal modelling.",
      meaningVi: "phân tích dữ liệu khám phá (EDA)",
      exampleSentence:
        "Exploratory data analysis has been promoted by John Tukey since 1970 to encourage statisticians to explore the data, and possibly formulate hypotheses that could lead to new data collection and experiments.",
      kind: "technical",
    },
    {
      id: "quartile",
      term: "quartile",
      pos: "noun",
      definitionEn: "One of three values (Q1, median, Q3) that split sorted data into four equal parts.",
      meaningVi: "tứ phân vị",
      exampleSentence:
        "In descriptive statistics, a box plot or boxplot is a method for demonstrating graphically the locality, spread and skewness groups of numerical data through their quartiles.",
      kind: "technical",
    },
    {
      id: "whisker",
      term: "whisker",
      pos: "noun",
      definitionEn: "A line extending from the box of a box plot towards the extreme non-outlier values.",
      meaningVi: "ria (của box plot)",
      exampleSentence:
        "Outliers that differ significantly from the rest of the dataset may be plotted as individual points beyond the whiskers on the box plot.",
      kind: "technical",
    },
    {
      id: "outlier",
      term: "outlier",
      pos: "noun",
      definitionEn: "An observation far from the rest of the data.",
      meaningVi: "giá trị ngoại lai",
      exampleSentence:
        "Outliers that differ significantly from the rest of the dataset may be plotted as individual points beyond the whiskers on the box plot.",
      kind: "technical",
    },
    {
      id: "skewness",
      term: "skewness",
      pos: "noun",
      definitionEn: "Asymmetry of a distribution; a long right tail means positive skew.",
      meaningVi: "độ lệch (bất đối xứng) của phân phối",
      exampleSentence:
        "The spacings in each subsection of the box plot indicate the degree of dispersion (spread) and skewness of the data, which are usually described using the five-number summary.",
      kind: "technical",
    },
    {
      id: "interquartile-range",
      term: "interquartile range",
      pos: "noun",
      definitionEn: "Q3 minus Q1; the spread of the middle half of the data.",
      meaningVi: "khoảng tứ phân vị (IQR)",
      exampleSentence:
        "In addition, the box plot allows one to visually estimate various L-estimators, notably the interquartile range, midhinge, range, mid-range, and trimean.",
      kind: "technical",
    },
    {
      id: "descriptive-statistics",
      term: "descriptive statistics",
      pos: "noun",
      definitionEn: "Numbers that summarise data, such as the mean, standard deviation and quantiles.",
      meaningVi: "thống kê mô tả",
      exampleSentence:
        "There exists a large number of methods for computing descriptive statistics and other related operations on Series, DataFrame.",
      kind: "technical",
    },
    {
      id: "aggregation",
      term: "aggregation",
      pos: "noun",
      definitionEn: "Combining many values into one, e.g. a sum or a mean.",
      meaningVi: "phép gộp (tổng hợp)",
      exampleSentence:
        "Most of these are aggregations (hence producing a lower-dimensional result) like sum, mean, and quantile, but some of them, like cumsum and cumprod, produce an object of the same size.",
      kind: "technical",
    },
    {
      id: "heterogeneous",
      term: "heterogeneous",
      pos: "adjective",
      definitionEn: "Made of parts of different kinds or types.",
      meaningVi: "không đồng nhất",
      exampleSentence:
        "The increasing availability of large but noisy data sets with a large number of heterogeneous variables leads to the increasing interest in the automation of common tasks for data analysis.",
      kind: "academic",
    },
  ],
};
