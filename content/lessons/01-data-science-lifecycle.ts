import type { Lesson } from "../../lib/content-types";

const WIKI = "Wikipedia contributors";
const RETRIEVED = "2026-11-29";

export const lesson01: Lesson = {
  id: "data-science-lifecycle",
  number: 1,
  moduleId: "m1",
  title: { en: "What is data science? The data life cycle", vi: "Data science là gì: vòng đời dữ liệu" },
  readingSkill: "Nhận diện định nghĩa",
  objectivesVi: [
    "Định nghĩa data science và phân biệt nó với thống kê theo các quan điểm khác nhau.",
    "Kể tên và sắp xếp sáu giai đoạn của quy trình CRISP-DM.",
    "Giải thích vì sao quy trình phân tích dữ liệu có tính lặp (cyclic).",
    "Nhận diện các cấu trúc câu dùng để định nghĩa trong văn bản học thuật.",
  ],
  prerequisites: [],
  readingSkillDetail: {
    explanationVi: `Văn bản học thuật thường **định nghĩa** khái niệm trước khi dùng. Nhận ra câu định nghĩa giúp bạn biết ngay đâu là ý quan trọng nhất của đoạn.

Các mẫu thường gặp:

- **X is a/an + danh từ chung + that/who/which …** — xếp X vào một nhóm rồi nêu đặc điểm riêng.
- **X, known as Y, …** — giới thiệu tên viết tắt hoặc tên gọi khác.
- **X describes/defines Y as …** — một tác giả cụ thể định nghĩa theo quan điểm riêng.
- **…, i.e., …** (*id est* — nghĩa là) — diễn đạt lại cho rõ.

Mẹo: khi gặp câu định nghĩa, gạch dưới **nhóm chung** (field, professional, process model) và **đặc điểm phân biệt** (mệnh đề sau *that/who*).`,
    examples: [
      "A data scientist is a professional who creates programming code and combines it with statistical knowledge to summarize data.",
      "The Cross-industry standard process for data mining, known as CRISP-DM, is an open standard process model that describes common approaches used by data mining experts.",
      "He describes data science as an applied field growing out of traditional statistics.",
      "the data science problem-solving paradigm, i.e., the data science method",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: which of these is closest to the goal of data science?",
      choices: ["Extracting knowledge from data to solve problems", "Storing large amounts of data efficiently in databases", "Building faster computers to process big data", "Proving theorems about probability and statistics"],
      answer: 0,
      explanationVi: "Data science hướng tới rút ra tri thức từ dữ liệu và dùng nó để giải quyết vấn đề ở lĩnh vực khác.",
      evidence: "extracting knowledge from typically large data sets and applying the knowledge from that data to solve problems in other application domains",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: in a standard data mining process, the steps must always be done in a strict order.",
      answer: "false",
      explanationVi: "Các giai đoạn của CRISP-DM không cố định thứ tự; thường phải quay lại giai đoạn trước.",
      evidence: "The sequence of the phases is not strict and moving back and forth between different phases is usually required.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "Data science",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Data_science",
        title: "Data science — Wikipedia",
        author: WIKI,
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu và mục Foundations, revision 1382779177.",
      },
      text: `Data science is an interdisciplinary academic field that uses statistics, scientific computing, scientific methods, processing, scientific visualization, algorithms, coding (like Python, SQL, and R), and systems to extract or extrapolate knowledge from potentially noisy, structured, or unstructured data. A data scientist is a professional who creates programming code and combines it with statistical knowledge to summarize data.

Data science is an interdisciplinary field focused on extracting knowledge from typically large data sets and applying the knowledge from that data to solve problems in other application domains. The field encompasses preparing data for analysis, formulating data science problems, analyzing data, and summarizing these findings. As such, it incorporates skills from computer science, mathematics, data visualization, graphic design, communication, and business.

Vasant Dhar writes that statistics emphasizes quantitative data and description. In contrast, data science deals with quantitative and qualitative data (e.g., from images, text, sensors, transactions, customer information, etc.) and emphasizes prediction and action. Andrew Gelman of Columbia University has described statistics as a non-essential part of data science. Stanford professor David Donoho writes that data science is not distinguished from statistics by the size of datasets or use of computing and that many graduate programs misleadingly advertise their analytics and statistics training as the essence of a data-science program. He describes data science as an applied field growing out of traditional statistics.`,
      guided: [
        {
          id: "g1",
          type: "true-false-not-given",
          prompt: "According to Vasant Dhar, data science emphasizes prediction and action.",
          answer: "true",
          explanationVi: "Dhar đối lập: thống kê nhấn mạnh mô tả, còn data science nhấn mạnh dự đoán và hành động.",
          evidence: "data science deals with quantitative and qualitative data (e.g., from images, text, sensors, transactions, customer information, etc.) and emphasizes prediction and action",
        },
        {
          id: "g2",
          type: "multiple-choice",
          prompt: "How does David Donoho describe data science?",
          choices: ["As an applied field growing out of traditional statistics", "As a new discipline defined by very large datasets", "As a branch of computer science separate from statistics", "As a business practice rather than a scientific field"],
          answer: 0,
          explanationVi: "Donoho cho rằng kích thước dữ liệu hay việc dùng máy tính không phải điểm phân biệt; data science lớn lên từ thống kê truyền thống.",
          evidence: "He describes data science as an applied field growing out of traditional statistics.",
        },
      ],
    },
    {
      id: "r2",
      title: "CRISP-DM: a process model for data mining",
      level: "B2",
      source: {
        url: "https://en.wikipedia.org/wiki/Cross-industry_standard_process_for_data_mining",
        title: "Cross-industry standard process for data mining — Wikipedia",
        author: WIKI,
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu và mục Major phases, revision 1376004303.",
      },
      text: `The Cross-industry standard process for data mining, known as CRISP-DM, is an open standard process model that describes common approaches used by data mining experts. It is the most widely-used analytics model.
In 2015, IBM released a new methodology called Analytics Solutions Unified Method for Data Mining/Predictive Analytics (also known as ASUM-DM), which refines and extends CRISP-DM.

CRISP-DM breaks the process of data mining into six major phases:
Business Understanding
Data Understanding
Data Preparation
Modeling
Evaluation
Deployment

The sequence of the phases is not strict and moving back and forth between different phases is usually required. The arrows in the process diagram indicate the most important and frequent dependencies between phases. The outer circle in the diagram symbolizes the cyclic nature of data mining itself. A data mining process continues after a solution has been deployed. The lessons learned during the process can trigger new, often more focused business questions, and subsequent data mining processes will benefit from the experiences of previous ones.`,
      guided: [
        {
          id: "g3",
          type: "cloze",
          prompt: "CRISP-DM breaks the process of data mining into six major ____.",
          answer: "phases",
          accept: ["phase"],
          explanationVi: "Phase = giai đoạn. CRISP-DM có sáu giai đoạn chính.",
          evidence: "CRISP-DM breaks the process of data mining into six major phases:",
        },
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What does the outer circle in the CRISP-DM diagram represent?",
          choices: ["The cyclic nature of data mining", "The fixed order of the six phases", "The flow of data between phases", "The final deployment to users"],
          answer: 0,
          explanationVi: "Vòng tròn ngoài tượng trưng cho tính chu kỳ: kết thúc một vòng lại mở ra câu hỏi mới.",
          evidence: "The outer circle in the diagram symbolizes the cyclic nature of data mining itself.",
        },
      ],
    },
    {
      id: "r3",
      title: "A framework for understanding data science (abstract)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/2403.00776",
        title: "A framework for understanding data science — arXiv:2403.00776",
        author: "Michael L. Brodie",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Abstract nguyên văn.",
      },
      text: `The objective of this research is to provide a framework with which the data science community can understand, define, and develop data science as a field of inquiry. The framework is based on the classical reference framework (axiology, ontology, epistemology, methodology) used for 200 years to define knowledge discovery paradigms and disciplines in the humanities, sciences, algorithms, and now data science. I augmented it for automated problem-solving with (methods, technology, community). The resulting data science reference framework is used to define the data science knowledge discovery paradigm in terms of the philosophy of data science addressed in previous papers and the data science problem-solving paradigm, i.e., the data science method, and the data science problem-solving workflow, both addressed in this paper. The framework is a much called for unifying framework for data science as it contains the components required to define data science. For insights to better understand data science, this paper uses the framework to define the emerging, often enigmatic, data science problem-solving paradigm and workflow, and to compare them with their well-understood scientific counterparts, scientific problem-solving paradigm and workflow.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "What is the main aim of the paper?",
          choices: ["To provide a framework to understand, define and develop data science", "To propose a new machine learning method for data science problems", "To compare data science with traditional statistics in practice", "To survey how companies currently use data science in their work"],
          answer: 0,
          explanationVi: "Câu đầu của abstract thường nêu mục tiêu: “The objective of this research is to …”.",
          evidence: "The objective of this research is to provide a framework with which the data science community can understand, define, and develop data science as a field of inquiry.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Data science là gì?

Ba đoạn đọc cho ba góc nhìn:

1. **Bách khoa** (Wikipedia): data science là lĩnh vực **liên ngành** dùng thống kê, lập trình, thuật toán và trực quan hoá để **rút ra tri thức** từ dữ liệu — kể cả dữ liệu nhiễu, có cấu trúc hay phi cấu trúc — rồi **áp dụng** tri thức đó vào bài toán thực.
2. **Quy trình** (CRISP-DM): công việc dữ liệu đi theo sáu giai đoạn và **lặp lại**.
3. **Nghiên cứu** (Brodie, 2024): giới học thuật vẫn đang tranh luận data science là một *paradigm* riêng hay chỉ là phần mở rộng của thống kê.

### Data science khác thống kê ở đâu?

| Quan điểm | Ý chính |
|---|---|
| Vasant Dhar | Thống kê: dữ liệu định lượng, **mô tả**. Data science: cả định lượng lẫn định tính (ảnh, văn bản, cảm biến), nhấn mạnh **dự đoán và hành động**. |
| Andrew Gelman | Thống kê là phần *không thiết yếu* của data science. |
| David Donoho | Kích thước dữ liệu hay việc dùng máy tính **không** phải điểm khác biệt; data science là lĩnh vực ứng dụng **lớn lên từ thống kê**. |

Không cần chọn phe. Điều đáng nhớ: data science = **thống kê + tính toán + hiểu lĩnh vực + truyền đạt**, hướng tới quyết định.

### Vòng đời dữ liệu theo CRISP-DM

1. **Business Understanding** — hiểu câu hỏi kinh doanh/nghiên cứu, tiêu chí thành công.
2. **Data Understanding** — thu thập, khám phá ban đầu, kiểm tra chất lượng.
3. **Data Preparation** — làm sạch, chọn biến, biến đổi (thường chiếm phần lớn thời gian).
4. **Modeling** — chọn và huấn luyện mô hình.
5. **Evaluation** — mô hình có trả lời đúng câu hỏi ở bước 1 không?
6. **Deployment** — đưa vào sử dụng thật, theo dõi.

Thứ tự **không cứng**: đánh giá kém thì quay lại chuẩn bị dữ liệu; triển khai xong lại nảy ra câu hỏi mới → vòng mới.

### Ví dụ có lời giải: dự án backtest VN30F theo CRISP-DM

| Giai đoạn | Việc cụ thể |
|---|---|
| Business Understanding | Câu hỏi: chiến lược momentum ngắn hạn trên VN30F có Sharpe > 1 sau phí không? |
| Data Understanding | Tải giá phút/ngày, kiểm tra ngày đáo hạn, khoảng trống dữ liệu. |
| Data Preparation | Nối hợp đồng (roll), xử lý giá thiếu, tính lợi suất. |
| Modeling | Viết luật tín hiệu, chạy backtest. |
| Evaluation | Sharpe, drawdown, kiểm tra overfitting (bài 39, 57). |
| Deployment | Paper trading, theo dõi sai lệch so với backtest. |

Kết quả Evaluation xấu → quay lại Data Preparation (có lỗi dữ liệu?) hoặc Business Understanding (câu hỏi sai?). Đó chính là tính **cyclic**.

### Từ khoá học thuật trong abstract

Abstract của Brodie dùng nhiều từ triết học khoa học: *axiology* (giá trị), *ontology* (cái gì tồn tại), *epistemology* (làm sao biết), *methodology* (phương pháp), *paradigm* (khuôn mẫu tư duy). Không cần thuộc hết — cần nhận ra **cấu trúc abstract**: mục tiêu → cơ sở → đóng góp → ứng dụng.`,
    en: `## What is data science?

The three readings offer three viewpoints:

1. **Encyclopedia** (Wikipedia): data science is an **interdisciplinary** field that uses statistics, programming, algorithms and visualization to **extract knowledge** from data — noisy, structured or unstructured — and **apply** that knowledge to real problems.
2. **Process** (CRISP-DM): data work moves through six phases and **repeats**.
3. **Research** (Brodie, 2024): scholars still debate whether data science is a paradigm of its own or an extension of statistics.

### How does data science differ from statistics?

| View | Main idea |
|---|---|
| Vasant Dhar | Statistics: quantitative data, **description**. Data science: quantitative and qualitative data (images, text, sensors), emphasis on **prediction and action**. |
| Andrew Gelman | Statistics is a *non-essential* part of data science. |
| David Donoho | Dataset size or computing is **not** the difference; data science is an applied field **growing out of statistics**. |

You do not need to pick a side. Remember: data science = **statistics + computing + domain knowledge + communication**, aimed at decisions.

### The data life cycle in CRISP-DM

1. **Business Understanding** — the business or research question and success criteria.
2. **Data Understanding** — collection, first exploration, quality checks.
3. **Data Preparation** — cleaning, feature selection, transformation (often most of the time).
4. **Modeling** — choose and train models.
5. **Evaluation** — does the model answer the question from step 1?
6. **Deployment** — real use and monitoring.

The order is **not strict**: poor evaluation sends you back to data preparation; deployment raises new questions → a new cycle.

### Worked example: a VN30F backtest project as CRISP-DM

| Phase | Concrete work |
|---|---|
| Business Understanding | Question: does a short-term momentum strategy on VN30F futures reach a Sharpe ratio above 1 after costs? |
| Data Understanding | Download minute/daily prices, check expiry dates and data gaps. |
| Data Preparation | Roll contracts, handle missing prices, compute returns. |
| Modeling | Write signal rules, run the backtest. |
| Evaluation | Sharpe, drawdown, overfitting checks (lessons 39, 57). |
| Deployment | Paper trading; monitor the gap between live and backtest results. |

A bad evaluation sends you back to data preparation (a data bug?) or business understanding (the wrong question?). That is the **cyclic** nature.

### Academic vocabulary in the abstract

Brodie's abstract uses philosophy-of-science words: *axiology* (values), *ontology* (what exists), *epistemology* (how we know), *methodology* (methods), *paradigm* (a model of thinking). You do not need to memorize them all — learn to see the **abstract structure**: aim → basis → contribution → application.`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "Which list best matches the skills that data science incorporates, according to the Foundations section?",
      choices: ["Computer science, mathematics, data visualization and communication", "Statistics and programming, but not visualization or communication", "Database management, accounting, business law and communication", "Mathematics and physics, but not computer science or visualization"],
      answer: 0,
      explanationVi: "Đoạn văn liệt kê: computer science, mathematics, data visualization, graphic design, communication, business.",
      evidence: "it incorporates skills from computer science, mathematics, data visualization, graphic design, communication, and business",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "Andrew Gelman considers statistics an essential part of data science.",
      answer: "false",
      explanationVi: "Gelman nói ngược lại: thống kê là phần *non-essential* (không thiết yếu).",
      evidence: "Andrew Gelman of Columbia University has described statistics as a non-essential part of data science.",
    },
    {
      id: "q3",
      type: "true-false-not-given",
      prompt: "In 2015, IBM released a methodology that extends CRISP-DM.",
      answer: "true",
      explanationVi: "ASUM-DM của IBM (2015) “refines and extends CRISP-DM”.",
      evidence: "In 2015, IBM released a new methodology called Analytics Solutions Unified Method for Data Mining/Predictive Analytics (also known as ASUM-DM), which refines and extends CRISP-DM.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "quantitative data", definition: "data measured as numbers" },
        { term: "qualitative data", definition: "data such as text or images, described in words or categories" },
        { term: "deployment", definition: "putting a solution into real use" },
      ],
      explanationVi: "Quantitative = định lượng (số); qualitative = định tính (văn bản, ảnh, nhãn); deployment = triển khai.",
      evidence: "In contrast, data science deals with quantitative and qualitative data (e.g., from images, text, sensors, transactions, customer information, etc.) and emphasizes prediction and action.",
    },
    {
      id: "q5",
      type: "cloze",
      prompt: "A data mining process continues after a solution has been ____.",
      answer: "deployed",
      explanationVi: "Deploy = triển khai. Sau khi triển khai, quá trình vẫn tiếp tục — tính chu kỳ.",
      evidence: "A data mining process continues after a solution has been deployed.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "Which CRISP-DM phase comes first?",
      choices: ["Business Understanding", "Data Understanding", "Data Preparation", "Modeling"],
      answer: 0,
      explanationVi: "Mọi dự án bắt đầu từ câu hỏi: Business Understanding.",
      evidence: "Business Understanding",
    },
    {
      id: "q7",
      type: "short-summary",
      prompt: "In one or two sentences, explain what Brodie's paper uses its framework for.",
      answer:
        "The paper uses its reference framework to define the data science problem-solving paradigm and workflow, and to compare them with the scientific problem-solving paradigm and workflow.",
      explanationVi: "Ý chính nằm ở câu cuối: dùng framework để định nghĩa paradigm/workflow của data science và so sánh với phương pháp khoa học.",
      evidence: "this paper uses the framework to define the emerging, often enigmatic, data science problem-solving paradigm and workflow",
    },
  ],
  glossary: [
    {
      id: "interdisciplinary",
      term: "interdisciplinary",
      pos: "adjective",
      definitionEn: "Combining two or more academic fields.",
      meaningVi: "liên ngành",
      exampleSentence:
        "Data science is an interdisciplinary field focused on extracting knowledge from typically large data sets and applying the knowledge from that data to solve problems in other application domains.",
      kind: "academic",
    },
    {
      id: "unstructured",
      term: "unstructured",
      pos: "adjective",
      definitionEn: "Not organized in a predefined table or schema, such as free text, images or audio.",
      meaningVi: "phi cấu trúc",
      exampleSentence:
        "Data science is an interdisciplinary academic field that uses statistics, scientific computing, scientific methods, processing, scientific visualization, algorithms, coding (like Python, SQL, and R), and systems to extract or extrapolate knowledge from potentially noisy, structured, or unstructured data.",
      kind: "technical",
    },
    {
      id: "data-set",
      term: "data set",
      pos: "noun",
      definitionEn: "A collection of related data, usually organized as a table.",
      meaningVi: "tập dữ liệu",
      exampleSentence:
        "Data science is an interdisciplinary field focused on extracting knowledge from typically large data sets and applying the knowledge from that data to solve problems in other application domains.",
      kind: "technical",
    },
    {
      id: "quantitative",
      term: "quantitative",
      pos: "adjective",
      definitionEn: "Measured or expressed as numbers.",
      meaningVi: "định lượng",
      exampleSentence: "Vasant Dhar writes that statistics emphasizes quantitative data and description.",
      kind: "academic",
    },
    {
      id: "qualitative",
      term: "qualitative",
      pos: "adjective",
      definitionEn: "Described in words, categories or images rather than numbers.",
      meaningVi: "định tính",
      exampleSentence:
        "In contrast, data science deals with quantitative and qualitative data (e.g., from images, text, sensors, transactions, customer information, etc.) and emphasizes prediction and action.",
      kind: "academic",
    },
    {
      id: "prediction",
      term: "prediction",
      pos: "noun",
      definitionEn: "An estimate of an unknown or future value made from data.",
      meaningVi: "dự đoán",
      exampleSentence:
        "In contrast, data science deals with quantitative and qualitative data (e.g., from images, text, sensors, transactions, customer information, etc.) and emphasizes prediction and action.",
      kind: "technical",
    },
    {
      id: "phase",
      term: "phase",
      pos: "noun",
      definitionEn: "A distinct stage in a process.",
      meaningVi: "giai đoạn",
      exampleSentence: "CRISP-DM breaks the process of data mining into six major phases:",
      kind: "academic",
    },
    {
      id: "deploy",
      term: "deploy",
      pos: "verb",
      definitionEn: "To put a system or model into real use.",
      meaningVi: "triển khai",
      exampleSentence: "A data mining process continues after a solution has been deployed.",
      kind: "technical",
    },
    {
      id: "framework",
      term: "framework",
      pos: "noun",
      definitionEn: "A basic structure of ideas used to organize and understand something.",
      meaningVi: "khung (lý thuyết)",
      exampleSentence:
        "The framework is a much called for unifying framework for data science as it contains the components required to define data science.",
      kind: "academic",
    },
    {
      id: "workflow",
      term: "workflow",
      pos: "noun",
      definitionEn: "The sequence of steps through which a piece of work passes.",
      meaningVi: "quy trình làm việc",
      exampleSentence:
        "For insights to better understand data science, this paper uses the framework to define the emerging, often enigmatic, data science problem-solving paradigm and workflow, and to compare them with their well-understood scientific counterparts, scientific problem-solving paradigm and workflow.",
      kind: "academic",
    },
  ],
};
