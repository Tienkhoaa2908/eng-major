# eng-major — hướng dẫn cho agent

Web app học tiếng Anh chuyên ngành AI, Data Science và Quant Finance (sau này mở rộng IELTS). Người dùng là sinh viên Khoa học Dữ liệu ở Việt Nam; trả lời bằng tiếng Việt.

## BẮT BUỘC: danh tính GitHub

Mọi thao tác trên GitHub và git trong repo này (commit, push, tag, PR, issue, comment, release) **phải đứng tên tài khoản GitHub `Tienkhoaa2908`**.

- Git author/committer: `Tienkhoaa2908 <236086801+Tienkhoaa2908@users.noreply.github.com>`. Kiểm tra bằng `git config user.name` và `git config user.email` trước khi commit; sai thì dừng và báo người dùng, không tự đổi sang danh tính khác.
- `gh` / GitHub MCP phải đăng nhập bằng `Tienkhoaa2908` (`gh auth status`). Nếu chưa đăng nhập hoặc đăng nhập tài khoản khác: **dừng lại, nhờ người dùng tự đăng nhập**. Không tự nhập token, mật khẩu hay mã xác thực.
- Không dùng `--author` khác, không sửa danh tính commit cũ, không force-push lên `main`.
- Chỉ push, mở PR, tạo issue khi người dùng đồng ý trong phiên.

## Nội dung và bản quyền

Mỗi passage phải có metadata nguồn và giấy phép; xem `docs/research/sources.md` (mức A/B/C). Không nhập nguyên văn tài liệu không có giấy phép mở.

## Tài liệu

- `docs/research/sources.md` — nguồn tài liệu và giấy phép
- `docs/research/reference-repos.md` — repo tham khảo
- `docs/superpowers/specs/` — thiết kế đã duyệt
- `docs/curriculum.md` — chương trình 60 bài
- `docs/content-authoring.md` — quy trình soạn bài (bắt buộc đọc trước khi thêm nội dung)
