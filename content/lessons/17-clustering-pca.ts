import type { Lesson } from "../../lib/content-types";

const RETRIEVED = "2026-11-29";

export const lesson17: Lesson = {
  id: "clustering-pca",
  number: 17,
  moduleId: "m3",
  title: { en: "Clustering and principal component analysis", vi: "Phân cụm và PCA" },
  readingSkill: "Mô tả quy trình",
  objectivesVi: [
    "Mô tả từng bước thuật toán k-means (Lloyd) và chạy tay đến khi hội tụ; tính inertia.",
    "Nêu hạn chế của k-means: phải chọn k, giả định cụm lồi, nhạy với thang đo và số chiều.",
    "Giải thích PCA: thành phần chính, phương sai giải thích; tính PCA cho ma trận hiệp phương sai 2×2.",
    "Diễn giải thành phần chính thứ nhất của lợi suất cổ phiếu như nhân tố thị trường.",
  ],
  prerequisites: ["expectation-variance", "feature-engineering", "ml-problem-framing"],
  readingSkillDetail: {
    explanationVi: `Mô tả thuật toán = mô tả **quy trình**: các bước theo thứ tự, điều kiện lặp và điều kiện dừng.

| Tín hiệu | Chức năng | Ví dụ rút gọn |
|---|---|---|
| **The first step …, The second step …** | đánh số bước | The first step chooses the initial centroids |
| **After initialization, …** | chuyển giai đoạn | After initialization, K-means consists of looping … |
| **looping between / repeats** | vòng lặp | repeats these last two steps |
| **until …** | điều kiện dừng | until this value is less than a threshold |
| **In other words, …** | diễn đạt lại cho dễ hiểu | it repeats until the centroids do not move significantly |
| **prior to / before** | thứ tự giữa hai quy trình | running PCA prior to k-means clustering |

Mẹo: chép quy trình thành sơ đồ **khởi tạo → [bước A → bước B] lặp → dừng khi …**. Nếu đoạn văn có hai chữ "first step" (như docs k-means), đọc kỹ: bước "first" thứ hai là bước đầu *trong vòng lặp*.`,
    examples: [
      "The first step chooses the initial centroids, with the most basic method being to choose k samples from the dataset X.",
      "After initialization, K-means consists of looping between the two other steps.",
      "The difference between the old and the new centroids are computed and the algorithm repeats these last two steps until this value is less than a threshold.",
      "In other words, it repeats until the centroids do not move significantly.",
    ],
  },
  warmup: [
    {
      id: "w1",
      type: "multiple-choice",
      prompt: "Guess: what does clustering do with stocks that have no labels?",
      choices: [
        "Groups stocks that move together",
        "Predicts tomorrow's price of each stock",
        "Labels each stock as buy or sell",
        "Removes stocks with missing data",
      ],
      answer: 0,
      explanationVi: "Phân cụm là học không giám sát: tìm nhóm tự nhiên, không cần nhãn.",
      evidence: "For example, we want to identify the clusters of the stocks that move together.",
    },
    {
      id: "w2",
      type: "true-false-not-given",
      prompt: "Guess: PCA can reduce many correlated features to a few new directions.",
      answer: "true",
      explanationVi: "PCA gộp các đặc trưng tương quan thành vài thành phần chính giữ phần lớn phương sai.",
      evidence: "PCA is a form of feature selection by collapsing correlated features.",
    },
  ],
  readings: [
    {
      id: "r1",
      title: "k-means clustering",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/K-means_clustering",
        title: "K-means clustering — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích phần mở đầu, revision 1380990513: hai câu đầu đoạn 1, đoạn 2 và đoạn 3.",
      },
      text: `k-means clustering is a method of vector quantization, originally from signal processing, that aims to partition n observations into k clusters in which each observation belongs to the cluster with the nearest mean (cluster centers or cluster centroid). This results in a partitioning of the data space into Voronoi cells.

The problem is computationally difficult (NP-hard); however, efficient heuristic algorithms converge quickly to a local optimum. These are usually similar to the expectation–maximization algorithm for mixtures of Gaussian distributions via an iterative refinement approach employed by both k-means and Gaussian mixture modeling. They both use cluster centers to model the data; however, k-means clustering tends to find clusters of comparable spatial extent, while the Gaussian mixture model allows clusters to have different shapes.

The unsupervised k-means algorithm has a loose relationship to the k-nearest neighbor classifier, a popular supervised machine learning technique for classification that is often confused with k-means due to the name. Applying the 1-nearest neighbor classifier to the cluster centers obtained by k-means classifies new data into the existing clusters. This is known as nearest centroid classifier or Rocchio algorithm.`,
      guided: [
        {
          id: "g1",
          type: "multiple-choice",
          prompt: "How does k-means differ from a Gaussian mixture model?",
          choices: ["k-means tends to find clusters of comparable size; Gaussian mixtures allow different shapes", "Gaussian mixtures find clusters of comparable size; k-means allows different shapes", "k-means models clusters with centers; Gaussian mixtures do not use centers at all", "k-means is a supervised method; Gaussian mixture modeling is an unsupervised one"],
          answer: 0,
          explanationVi: "\"however … while …\" đối lập hai phương pháp: k-means thích cụm tròn cỡ tương đương.",
          evidence:
            "however, k-means clustering tends to find clusters of comparable spatial extent, while the Gaussian mixture model allows clusters to have different shapes",
        },
      ],
    },
    {
      id: "r2",
      title: "scikit-learn: K-means",
      level: "C1",
      source: {
        url: "https://scikit-learn.org/stable/modules/clustering.html#k-means",
        title: "Clustering — scikit-learn documentation",
        author: "The scikit-learn developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích mục K-means trong doc/modules/clustering.rst của repo scikit-learn/scikit-learn (BSD-3-Clause); bỏ ký hiệu reStructuredText, hình và câu chứa công thức inertia; μ_j viết thành μj.",
      },
      text: `The KMeans algorithm clusters data by trying to separate samples in n groups of equal variance, minimizing a criterion known as the inertia or within-cluster sum-of-squares (see below). This algorithm requires the number of clusters to be specified. It scales well to large numbers of samples and has been used across a large range of application areas in many different fields.

The k-means algorithm divides a set of N samples X into K disjoint clusters C, each described by the mean μj of the samples in the cluster. The means are commonly called the cluster "centroids"; note that they are not, in general, points from X, although they live in the same space.

Inertia can be recognized as a measure of how internally coherent clusters are. It suffers from various drawbacks:
Inertia makes the assumption that clusters are convex and isotropic, which is not always the case. It responds poorly to elongated clusters, or manifolds with irregular shapes.
Inertia is not a normalized metric: we just know that lower values are better and zero is optimal. But in very high-dimensional spaces, Euclidean distances tend to become inflated (this is an instance of the so-called "curse of dimensionality"). Running a dimensionality reduction algorithm such as PCA prior to k-means clustering can alleviate this problem and speed up the computations.

K-means is often referred to as Lloyd's algorithm. In basic terms, the algorithm has three steps. The first step chooses the initial centroids, with the most basic method being to choose k samples from the dataset X. After initialization, K-means consists of looping between the two other steps. The first step assigns each sample to its nearest centroid. The second step creates new centroids by taking the mean value of all of the samples assigned to each previous centroid. The difference between the old and the new centroids are computed and the algorithm repeats these last two steps until this value is less than a threshold. In other words, it repeats until the centroids do not move significantly.`,
      guided: [
        {
          id: "g2",
          type: "cloze",
          prompt: "Inside the loop, the second step creates new centroids by taking the ____ value of all the samples assigned to each previous centroid.",
          answer: "mean",
          accept: ["average"],
          explanationVi: "Cập nhật tâm cụm = trung bình các điểm trong cụm — vì vậy tên là k-*means*.",
          evidence: "The second step creates new centroids by taking the mean value of all of the samples assigned to each previous centroid.",
        },
      ],
    },
    {
      id: "r3",
      title: "Principal component analysis",
      level: "C1",
      source: {
        url: "https://en.wikipedia.org/wiki/Principal_component_analysis",
        title: "Principal component analysis — Wikipedia",
        author: "Wikipedia contributors",
        license: "CC BY-SA 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Phần mở đầu, revision 1388542726.",
      },
      text: `Principal component analysis (PCA) is a linear dimensionality reduction technique with applications in exploratory data analysis, visualization and data preprocessing.

The data are linearly transformed onto a new coordinate system such that the directions (principal components) capturing the largest variation in the data can be easily identified. PCA is a form of feature selection by collapsing correlated features.

The principal components of a collection of points in a real coordinate space are a sequence of p unit vectors, where the i-th vector is the direction of a line that best fits the data while being orthogonal to the first i−1 vectors. Here, a best-fitting line is defined as one that minimizes the average squared perpendicular distance from the points to the line. These directions (i.e., principal components) constitute an orthonormal basis in which different individual dimensions of the data are linearly uncorrelated. Many studies use the first two principal components in order to plot the data in two dimensions and to visually identify clusters of closely related data points.

Principal component analysis has applications in many fields such as population genetics, microbiome studies, and atmospheric science.`,
      guided: [
        {
          id: "g3",
          type: "true-false-not-given",
          prompt: "Different principal components are linearly uncorrelated with each other.",
          answer: "true",
          explanationVi: "Các thành phần chính trực giao → dữ liệu chiếu lên chúng không tương quan tuyến tính.",
          evidence: "These directions (i.e., principal components) constitute an orthonormal basis in which different individual dimensions of the data are linearly uncorrelated.",
        },
      ],
    },
    {
      id: "r4",
      title: "scikit-learn: exact PCA",
      level: "C1",
      source: {
        url: "https://scikit-learn.org/stable/modules/decomposition.html#pca",
        title: "Decomposing signals in components — scikit-learn documentation",
        author: "The scikit-learn developers",
        license: "BSD-3-Clause",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Trích mục Exact PCA and probabilistic interpretation trong doc/modules/decomposition.rst của repo scikit-learn/scikit-learn (BSD-3-Clause); bỏ ký hiệu reStructuredText.",
      },
      text: `PCA is used to decompose a multivariate dataset in a set of successive orthogonal components that explain a maximum amount of the variance. In scikit-learn, PCA is implemented as a transformer object that learns n components in its fit method, and can be used on new data to project it on these components.

PCA centers but does not scale the input data for each feature before applying the SVD. The optional parameter whiten=True makes it possible to project the data onto the singular space while scaling each component to unit variance. This is often useful if the models down-stream make strong assumptions on the isotropy of the signal: this is for example the case for Support Vector Machines with the RBF kernel and the K-Means clustering algorithm.`,
      guided: [
        {
          id: "g4",
          type: "multiple-choice",
          prompt: "What does scikit-learn's PCA do to the input data before applying the SVD?",
          choices: ["It centers but does not scale each feature", "It scales but does not center each feature", "It both centers and scales each feature", "It scales each component to unit variance"],
          answer: 0,
          explanationVi: "Chỉ trừ trung bình; nếu các đặc trưng khác thang đo, bạn phải tự chuẩn hoá trước (bài 11).",
          evidence: "PCA centers but does not scale the input data for each feature before applying the SVD.",
        },
      ],
    },
    {
      id: "r5",
      title: "Clusters of stocks that move together (abstract excerpt)",
      level: "C1",
      source: {
        url: "https://arxiv.org/abs/1803.09514",
        title: "Cluster analysis of stocks using price movements of high frequency data from National Stock Exchange — arXiv:1803.09514",
        author: "Charu Sharma, Amber Habib, Sunil Bowry",
        license: "CC BY 4.0",
        usage: "A",
        retrievedAt: RETRIEVED,
        note: "Câu 1–3 và 7–9 của abstract.",
      },
      text: `This paper aims to develop new techniques to describe joint behavior of stocks, beyond regression and correlation. For example, we want to identify the clusters of the stocks that move together. Our work is based on applying Kernel Principal Component Analysis(KPCA) and Functional Principal Component Analysis(FPCA) to high frequency data from NSE.

There were two prominent clusters that showed up in our analysis, one corresponding to the banking sector and another corresponding to the IT sector. The other smaller clusters were seen from the automobile industry and the energy sector. IT sector was seen interacting with these small clusters.`,
      guided: [
        {
          id: "g5",
          type: "multiple-choice",
          prompt: "Which two sectors formed the prominent clusters?",
          choices: ["Banking and IT", "Automobile and energy", "Energy and banking", "IT and automobile"],
          answer: 0,
          explanationVi: "Hai cụm lớn: ngân hàng và IT; ô tô và năng lượng là cụm nhỏ.",
          evidence: "There were two prominent clusters that showed up in our analysis, one corresponding to the banking sector and another corresponding to the IT sector.",
        },
      ],
    },
  ],
  lecture: {
    vi: `## Học không giám sát

Không có nhãn $y$; mục tiêu là tìm **cấu trúc** trong $X$: nhóm (phân cụm) hoặc vài hướng chính (giảm chiều).

## k-means (thuật toán Lloyd)

1. **Khởi tạo**: chọn $k$ tâm cụm (ví dụ $k$ mẫu ngẫu nhiên).
2. **Gán**: mỗi điểm về tâm gần nhất.
3. **Cập nhật**: tâm mới = trung bình các điểm của cụm.
4. Lặp 2–3 **cho đến khi** tâm gần như không đổi.

Mục tiêu: nhỏ nhất hoá **inertia** $\\sum_i \\min_j \\lVert x_i - \\mu_j \\rVert^2$.

**Ví dụ có lời giải 1.** Điểm một chiều: $1, 2, 3, 10, 11, 12$; $k = 2$; tâm ban đầu $\\mu_1 = 1$, $\\mu_2 = 2$.

| Vòng | Gán cụm | Tâm mới |
|---|---|---|
| 1 | {1} ; {2, 3, 10, 11, 12} | $\\mu_1 = 1$, $\\mu_2 = 38/5 = 7.6$ |
| 2 | {1, 2, 3} ; {10, 11, 12} | $\\mu_1 = 2$, $\\mu_2 = 11$ |
| 3 | không đổi | hội tụ |

Inertia cuối $= (1 + 0 + 1) + (1 + 0 + 1) = 4$. Ở vòng 2, điểm 3 về cụm 1 vì $|3 - 1| = 2 < |3 - 7.6| = 4.6$.

Hạn chế: phải chọn $k$ (dùng elbow hoặc silhouette), chỉ hội tụ về **tối ưu địa phương** (chạy nhiều lần khởi tạo: \`n_init\`), giả định cụm lồi, nhạy với thang đo → chuẩn hoá trước.

## PCA

Tìm các hướng trực giao giữ **phương sai lớn nhất**: thành phần chính là vector riêng của ma trận hiệp phương sai, phương sai theo hướng đó là giá trị riêng.

**Ví dụ có lời giải 2: hai cổ phiếu.** Lợi suất đã chuẩn hoá, tương quan $0.8$: $\\Sigma = \\begin{pmatrix} 1 & 0.8 \\\\ 0.8 & 1 \\end{pmatrix}$.

1. Giá trị riêng: $1 + 0.8 = 1.8$ và $1 - 0.8 = 0.2$; tổng $= 2$.
2. PC1 $= (1, 1)/\\sqrt2$ giải thích $1.8/2 = 90\\%$ phương sai — hai mã cùng lên/xuống: **nhân tố thị trường**.
3. PC2 $= (1, -1)/\\sqrt2$ giải thích $10\\%$ — **chênh lệch** giữa hai mã (cơ sở của pairs trading, bài 54).

Kiểm tra: $\\Sigma (1,1)^\\top = (1.8, 1.8)^\\top = 1.8\\,(1,1)^\\top$ ✓.

\`\`\`python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.cluster import KMeans

R = returns.pivot(index="date", columns="ticker", values="ret").dropna()  # ngày × mã
pca = make_pipeline(StandardScaler(), PCA(n_components=3)).fit(R)
pca[-1].explained_variance_ratio_      # PC1 thường ~ 30–50% với cổ phiếu
km = KMeans(n_clusters=4, n_init=10).fit(StandardScaler().fit_transform(R.T))  # cụm các mã
km.labels_, km.inertia_
\`\`\`

## Liên hệ dự án VN30F

PCA trên ma trận lợi suất VN30: PC1 ≈ thị trường (gần như cùng dấu với mọi mã), các PC sau thường tương ứng nhóm ngành (ngân hàng, bất động sản…). Phân cụm các mã giúp đa dạng hoá danh mục và tìm cặp cho pairs trading. Nhớ: chỉ \`fit\` PCA/scaler trên dữ liệu train (bài 12).`,
    en: `## Unsupervised learning

There is no label $y$; the goal is to find **structure** in $X$: groups (clustering) or a few main directions (dimensionality reduction).

## k-means (Lloyd's algorithm)

1. **Initialise**: choose $k$ centroids (e.g. $k$ random samples).
2. **Assign**: each point to its nearest centroid.
3. **Update**: each new centroid = the mean of its cluster's points.
4. Repeat 2–3 **until** the centroids barely move.

Objective: minimise the **inertia** $\\sum_i \\min_j \\lVert x_i - \\mu_j \\rVert^2$.

**Worked example 1.** One-dimensional points $1, 2, 3, 10, 11, 12$; $k = 2$; initial centroids $\\mu_1 = 1$, $\\mu_2 = 2$.

| Round | Assignment | New centroids |
|---|---|---|
| 1 | {1} ; {2, 3, 10, 11, 12} | $\\mu_1 = 1$, $\\mu_2 = 38/5 = 7.6$ |
| 2 | {1, 2, 3} ; {10, 11, 12} | $\\mu_1 = 2$, $\\mu_2 = 11$ |
| 3 | unchanged | converged |

Final inertia $= (1 + 0 + 1) + (1 + 0 + 1) = 4$. In round 2, point 3 joins cluster 1 because $|3 - 1| = 2 < |3 - 7.6| = 4.6$.

Limitations: you must choose $k$ (elbow or silhouette), it only reaches a **local optimum** (run several initialisations: \`n_init\`), it assumes convex clusters, and it is sensitive to scale → standardize first.

## PCA

Find orthogonal directions that keep the **largest variance**: the principal components are the eigenvectors of the covariance matrix, and the variance along each is its eigenvalue.

**Worked example 2: two stocks.** Standardized returns with correlation $0.8$: $\\Sigma = \\begin{pmatrix} 1 & 0.8 \\\\ 0.8 & 1 \\end{pmatrix}$.

1. Eigenvalues: $1 + 0.8 = 1.8$ and $1 - 0.8 = 0.2$; total $= 2$.
2. PC1 $= (1, 1)/\\sqrt2$ explains $1.8/2 = 90\\%$ of the variance — both stocks move up and down together: the **market factor**.
3. PC2 $= (1, -1)/\\sqrt2$ explains $10\\%$ — the **spread** between the two (the basis of pairs trading, lesson 54).

Check: $\\Sigma (1,1)^\\top = (1.8, 1.8)^\\top = 1.8\\,(1,1)^\\top$ ✓.

\`\`\`python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.cluster import KMeans

R = returns.pivot(index="date", columns="ticker", values="ret").dropna()  # dates × tickers
pca = make_pipeline(StandardScaler(), PCA(n_components=3)).fit(R)
pca[-1].explained_variance_ratio_      # PC1 is often ~30–50% for stocks
km = KMeans(n_clusters=4, n_init=10).fit(StandardScaler().fit_transform(R.T))  # cluster the tickers
km.labels_, km.inertia_
\`\`\`

## Link to the VN30F project

PCA on the VN30 return matrix: PC1 ≈ the market (almost the same sign for every stock); later PCs often match sector groups (banks, real estate…). Clustering the tickers helps diversify a portfolio and find pairs for pairs trading. Remember: \`fit\` PCA and scalers on training data only (lesson 12).`,
  },
  quiz: [
    {
      id: "q1",
      type: "multiple-choice",
      prompt: "In k-means, which cluster does each observation belong to?",
      choices: ["The cluster with the nearest mean", "The cluster with the most points", "The cluster chosen at random", "The cluster with the widest spread"],
      answer: 0,
      explanationVi: "Mỗi điểm thuộc cụm có tâm (trung bình) gần nhất.",
      evidence: "each observation belongs to the cluster with the nearest mean",
    },
    {
      id: "q2",
      type: "true-false-not-given",
      prompt: "The KMeans algorithm requires the number of clusters to be specified.",
      answer: "true",
      explanationVi: "Phải chọn k trước — một hạn chế chính của k-means.",
      evidence: "This algorithm requires the number of clusters to be specified.",
    },
    {
      id: "q3",
      type: "cloze",
      prompt: "K-means is often referred to as ____'s algorithm.",
      answer: "Lloyd",
      explanationVi: "Thuật toán Lloyd: khởi tạo → (gán → cập nhật) lặp.",
      evidence: "K-means is often referred to as Lloyd's algorithm.",
    },
    {
      id: "q4",
      type: "match-term",
      prompt: "Match each term with its meaning.",
      pairs: [
        { term: "centroid", definition: "the mean of the samples in a cluster" },
        { term: "inertia", definition: "the within-cluster sum-of-squares" },
        { term: "principal component", definition: "a direction capturing the largest remaining variation" },
      ],
      explanationVi: "Tâm cụm, tổng bình phương trong cụm, hướng phương sai lớn nhất.",
      evidence: "The means are commonly called the cluster \"centroids\"; note that they are not, in general, points from X, although they live in the same space.",
    },
    {
      id: "q5",
      type: "true-false-not-given",
      prompt: "Finding the exact k-means solution is computationally easy.",
      answer: "false",
      explanationVi: "Bài toán là NP-hard; thuật toán heuristic chỉ hội tụ về tối ưu địa phương.",
      evidence: "The problem is computationally difficult (NP-hard); however, efficient heuristic algorithms converge quickly to a local optimum.",
    },
    {
      id: "q6",
      type: "multiple-choice",
      prompt: "What can help k-means when Euclidean distances become inflated in very high-dimensional spaces?",
      choices: ["Running PCA before k-means clustering", "Running k-means before PCA", "Increasing the number of clusters", "Lowering the convergence threshold"],
      answer: 0,
      explanationVi: "Giảm chiều trước (PCA) giảm \"lời nguyền số chiều\" và tăng tốc.",
      evidence: "Running a dimensionality reduction algorithm such as PCA prior to k-means clustering can alleviate this problem and speed up the computations.",
    },
    {
      id: "q7",
      type: "true-false-not-given",
      prompt: "Sharma et al. found the largest clusters in the automobile and energy sectors.",
      answer: "false",
      explanationVi: "Ô tô và năng lượng là các cụm nhỏ; hai cụm nổi bật là ngân hàng và IT.",
      evidence: "The other smaller clusters were seen from the automobile industry and the energy sector.",
    },
    {
      id: "q8",
      type: "short-summary",
      prompt: "In two or three sentences, describe the steps of the k-means algorithm.",
      answer:
        "First, choose k initial centroids, for example k random samples. Then repeat two steps: assign each sample to its nearest centroid, and recompute each centroid as the mean of its assigned samples. Stop when the centroids no longer move significantly.",
      explanationVi: "Đủ: khởi tạo, gán, cập nhật, điều kiện dừng.",
      evidence: "In other words, it repeats until the centroids do not move significantly.",
    },
  ],
  glossary: [
    {
      id: "cluster",
      term: "cluster",
      pos: "noun",
      definitionEn: "A group of observations that are more similar to each other than to those in other groups.",
      meaningVi: "cụm",
      exampleSentence:
        "k-means clustering is a method of vector quantization, originally from signal processing, that aims to partition n observations into k clusters in which each observation belongs to the cluster with the nearest mean (cluster centers or cluster centroid).",
      kind: "technical",
    },
    {
      id: "centroid",
      term: "centroid",
      pos: "noun",
      definitionEn: "The centre (mean) of a cluster.",
      meaningVi: "tâm cụm",
      exampleSentence: "The means are commonly called the cluster \"centroids\"; note that they are not, in general, points from X, although they live in the same space.",
      kind: "technical",
    },
    {
      id: "inertia",
      term: "inertia",
      pos: "noun",
      definitionEn: "The sum of squared distances from each point to its cluster centroid.",
      meaningVi: "inertia (tổng bình phương trong cụm)",
      exampleSentence:
        "The KMeans algorithm clusters data by trying to separate samples in n groups of equal variance, minimizing a criterion known as the inertia or within-cluster sum-of-squares (see below).",
      kind: "technical",
    },
    {
      id: "unsupervised",
      term: "unsupervised",
      pos: "adjective",
      definitionEn: "Learning from data without labels.",
      meaningVi: "không giám sát",
      exampleSentence:
        "The unsupervised k-means algorithm has a loose relationship to the k-nearest neighbor classifier, a popular supervised machine learning technique for classification that is often confused with k-means due to the name.",
      kind: "technical",
    },
    {
      id: "converge",
      term: "converge",
      pos: "verb",
      definitionEn: "To settle on a stable value as an iterative algorithm runs.",
      meaningVi: "hội tụ",
      exampleSentence: "The problem is computationally difficult (NP-hard); however, efficient heuristic algorithms converge quickly to a local optimum.",
      kind: "academic",
    },
    {
      id: "coherent",
      term: "coherent",
      pos: "adjective",
      definitionEn: "Fitting together well; here, with points close to each other.",
      meaningVi: "chặt chẽ, gắn kết",
      exampleSentence: "Inertia can be recognized as a measure of how internally coherent clusters are.",
      kind: "academic",
    },
    {
      id: "curse-of-dimensionality",
      term: "curse of dimensionality",
      pos: "noun",
      definitionEn: "Problems that appear in high dimensions, e.g. distances become large and less informative.",
      meaningVi: "lời nguyền số chiều",
      exampleSentence:
        "But in very high-dimensional spaces, Euclidean distances tend to become inflated (this is an instance of the so-called \"curse of dimensionality\").",
      kind: "technical",
    },
    {
      id: "dimensionality-reduction",
      term: "dimensionality reduction",
      pos: "noun",
      definitionEn: "Representing data with fewer variables while keeping most of the information.",
      meaningVi: "giảm chiều",
      exampleSentence:
        "Principal component analysis (PCA) is a linear dimensionality reduction technique with applications in exploratory data analysis, visualization and data preprocessing.",
      kind: "technical",
    },
    {
      id: "principal-component",
      term: "principal component",
      pos: "noun",
      definitionEn: "A direction of maximum remaining variance, orthogonal to the earlier ones.",
      meaningVi: "thành phần chính",
      exampleSentence:
        "The data are linearly transformed onto a new coordinate system such that the directions (principal components) capturing the largest variation in the data can be easily identified.",
      kind: "technical",
    },
    {
      id: "orthogonal",
      term: "orthogonal",
      pos: "adjective",
      definitionEn: "At right angles; having zero dot product.",
      meaningVi: "trực giao",
      exampleSentence:
        "PCA is used to decompose a multivariate dataset in a set of successive orthogonal components that explain a maximum amount of the variance.",
      kind: "technical",
    },
  ],
};
