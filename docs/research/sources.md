# Kho tri thức: nguồn tài liệu tiếng Anh chuyên ngành và giấy phép

Ngày khảo sát: 29/11/2026. Đây là ghi chú để quyết định **nguồn nào được đưa nội dung vào app**, không phải tư vấn pháp lý. Trước khi nhập một tài liệu cụ thể, luôn kiểm tra lại giấy phép ghi trên chính trang/tệp đó.

## Quy tắc chung rút ra

1. **Giấy phép đi theo từng tài liệu, không theo nền tảng.** arXiv, GitHub, SSRN chỉ là nơi lưu trữ; quyền thuộc tác giả.
2. **Ba mức sử dụng trong app:**
   - **A — Nhúng nguyên văn được**: CC BY, CC BY-SA, CC0, MIT/BSD/Apache (cho tài liệu đi kèm code), tài liệu công của chính phủ Mỹ. Ghi nguồn + giấy phép + link; với CC BY-SA thì phần trích/chuyển thể cũng phải để CC BY-SA.
   - **B — Trích ngắn + link**: tài liệu không có giấy phép mở (arXiv license mặc định, SSRN, blog, docs thương mại). Chỉ trích đoạn ngắn phục vụ học (vài câu), phần còn lại người học mở link gốc. Câu hỏi, giải thích, từ vựng do mình tự viết.
   - **C — Chỉ link**: trang cấm sao chép, nội dung trả phí, sách có bản quyền.
3. **Không có file LICENSE = mặc định giữ mọi quyền.** Repo GitHub công khai không có LICENSE chỉ được xem/fork trên GitHub, không được sao chép ra ngoài.
4. Mỗi đoạn văn trong app lưu metadata: `source_url`, `license`, `author`, `retrieved_at`, `usage_level` (A/B/C).

## Bảng nguồn

| Nguồn | Nội dung dùng được | Giấy phép / điều khoản | Mức |
|---|---|---|---|
| **arXiv** (cs.LG, cs.CL, stat.ML, q-fin.*) | Abstract, introduction của paper AI/ML/quant | Theo từng bài, hiện ở trang abstract dưới mục "Download". Phần lớn dùng *arXiv perpetual non-exclusive license* (chỉ cho arXiv phân phối, **không** cho bên thứ ba dùng lại). Một số bài chọn CC BY / CC BY-SA / CC0. Bài 1991–2003 có giấy phép "assumed" tương đương non-exclusive. | A nếu CC; còn lại B |
| **Hugging Face Papers** (thay Papers with Code) | Danh sách paper trending, link code | Papers with Code bị Meta đóng 24–25/07/2025, chuyển hướng sang HF Trending Papers. Đây chỉ là chỉ mục; nội dung paper vẫn theo giấy phép arXiv. Dữ liệu lịch sử PwC còn trên GitHub/HF. | Dùng để tìm bài |
| **SSRN** (tài chính, kinh tế) | Working paper quant/finance | Điều khoản SSRN chỉ cho dùng cá nhân, phi thương mại; SSRN không giữ quyền, quyền thuộc tác giả/nhà xuất bản. Tải về thường cần đăng ký. | B (abstract ngắn + link) |
| **README/docs trên GitHub** | README, tutorial của thư viện | Theo file LICENSE của repo. Nhiều repo dùng MIT/BSD/Apache cho cả docs. Không có LICENSE → không sao chép. | A nếu có license mở |
| **scikit-learn docs** | User guide, glossary | BSD 3-Clause (cả hình trong docs) | A |
| **pandas, NumPy, SciPy docs** | User guide | BSD 3-Clause (cần kiểm tra LICENSE từng repo trước khi nhập) | A (xác minh) |
| **PyTorch docs** | Tutorials, docs | BSD-style (cần xác minh LICENSE của repo `pytorch/tutorials`) | A (xác minh) |
| **Google ML Crash Course + ML Glossary** | Định nghĩa thuật ngữ ML ngắn, chuẩn | Trang hỗ trợ của Google ghi nội dung dưới `developers.google.com/machine-learning` là CC BY 3.0, có ngoại lệ ghi riêng. Kiểm tra footer từng trang. | A (xác minh) |
| **Wikipedia (EN)** | Bài giải thích khái niệm (Sharpe ratio, overfitting, ARIMA…) | CC BY-SA 4.0 cho văn bản; hình có giấy phép riêng | A (share-alike) |
| **QuantLib docs** | Thuật ngữ định giá, phái sinh | Modified BSD | A |
| **SEC EDGAR** (10-K, 10-Q, S-1) | Văn phong tài chính thật: risk factors, MD&A | SEC: nội dung do chính phủ tạo và hồ sơ công bố trên EDGAR được tự do truy cập và tái sử dụng; lưu ý tài liệu có bản quyền của bên thứ ba nhúng trong hồ sơ. | A (đoạn ngắn) |
| **Federal Reserve / FRED docs, BIS** | Văn bản chính sách, định nghĩa chỉ số | Fed St. Louis có trang "Permitted Use" riêng; xem từng nơi | B |
| **NGSL / NGSL-Spoken** | Danh sách 2.800 từ nền tảng | CC BY-SA 4.0 (Browne, Culligan, Phillips) | A |
| **NAWL** (New Academic Word List) | ~960 từ học thuật | Trang chính thức không hiện giấy phép trong kết quả tra; nguồn thứ cấp ghi CC BY-SA 4.0 → cần xác minh | A (xác minh) |
| **Investopedia, blog thương mại** | Định nghĩa tài chính | Điều khoản thường cấm sao chép | C |
| **Sách giáo khoa mở** (ISLR/ISLP, ESL, Hyndman FPP3, Stat 110) | Chương đọc dài | Bản PDF miễn phí nhưng phần lớn **không** phải giấy phép mở (FPP3 trên OTexts: CC BY-NC-SA cho bản online — cần xác minh) | B / C |

## Ưu tiên đề xuất cho phiên bản đầu

1. **Glossary**: Google ML Glossary + scikit-learn glossary + Wikipedia → từ vựng AI/DS có định nghĩa chuẩn (mức A, ghi nguồn).
2. **Đọc hiểu ngắn**: abstract arXiv có giấy phép CC BY (lọc qua API arXiv theo trường license), README của repo MIT/BSD/Apache (scikit-learn, pandas, QuantLib, backtrader, vectorbt…).
3. **Quant finance**: đoạn ngắn từ 10-K trên EDGAR, Wikipedia; SSRN/arXiv q-fin chỉ trích ngắn + link.
4. **Lớp từ vựng nền**: NGSL + NAWL để đánh dấu từ "học thuật chung" khác với "thuật ngữ chuyên ngành".

## Nguồn

- [arXiv license help](https://info.arxiv.org/help/license/) · [arXiv reuse requests](https://info.arxiv.org/help/license/reuse.html) · [arXiv non-exclusive license](https://arxiv.org/licenses/nonexclusive-distrib/1.0/license.html) · [arXiv blog về CC options](https://blog.arxiv.org/2020/11/09/arxiv-authors-now-have-a-new-license-option)
- [Papers with Code shutdown record](https://www.codesota.com/papers-with-code/shutdown)
- [SSRN: Can I re-purpose content](https://www.elsevier.support/ssrn/answer/can-i-repurpose-content-available-on-ssrn) · [SSRN terms](https://www.elsevier.support/ssrn/answer/what-are-ssrn-terms-and-conditions)
- [scikit-learn FAQ](https://scikit-learn.org/1.9/faq.html) · [scikit-learn GitHub](https://github.com/scikit-learn/scikit-learn/)
- [Google ML Education license](https://support.google.com/machinelearningeducation/answer/7652594) · [ML Glossary](https://developers.google.com/machine-learning/glossary/)
- [QuantLib license](https://www.quantlib.org/license.shtml)
- [SEC Webmaster FAQ](https://www.sec.gov/about/webmaster-frequently-asked-questions) · [Fed St. Louis Permitted Use](https://www.stlouisfed.org/education/permitted-use)
- [NGSL](https://www.newgeneralservicelist.com/new-general-service-list) · [NAWL](https://www.newgeneralservicelist.com/new-academic-word-list)
- [GitHub Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service)
