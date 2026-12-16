# Bug đã biết: toolshop-login-screen

Bug thấy khi khám phá (phiên S-02); số và mức đã xác nhận ở HITL #1 (2026-12-16), mô tả đầy đủ do bug-reporter viết.

- **BUG-xx** đánh số chung cả repo; số trống tiếp theo: BUG-05.

| Mã | Mô tả | Bằng chứng | Mức dự kiến | TC phải bắt | Trạng thái |
|---|---|---|---|---|---|
| BUG-01 | Không khoá tài khoản sau 3 lần sai mật khẩu liên tiếp; đăng nhập đúng sau 3 (và 6) lần sai vẫn thành công | O-10 | High (rủi ro đoán mật khẩu; ticket đã duyệt) | TVP-011, TVP-012, TVP-025 (TC-018); TVP-014 (TC-019) | Xác nhận ở HITL #1, chờ bug-reporter |
| BUG-02 | Bấm Login khi trống: không báo email và mật khẩu bắt buộc, chỉ báo "Invalid email or password". Đã thử: cả hai ô trống. Chưa thử, kiểm ở bước chạy: chỉ trống email (TVP-003), chỉ trống mật khẩu (TVP-004) | O-07 | Medium (thông báo sai nghĩa; bấm Login khi trống là thao tác thường) | TVP-002 → 004 (TC-009, TC-010, TC-011) | Xác nhận ở HITL #1, chờ bug-reporter |
| BUG-03 | Email sai định dạng: không báo email sai định dạng (AC-3), chỉ báo "Invalid email or password". Đã thử: `abc`. Chưa thử, kiểm ở bước chạy: các biến thể của TVP-006 | O-08; request đăng nhập vẫn được gửi, trả 401 | Medium (câu chung không cho người dùng biết email sai định dạng) | TVP-005 (TC-012), TVP-006 (TC-013: `user@`, `us er@example.com`, `user@@example.com`) | Xác nhận ở HITL #1, chờ bug-reporter |
| BUG-04 | Token giả trong sessionStorage `auth-token`, mở thẳng `/#/account` sau khi app khởi động lại: về trang chủ `/#/` (menu hiện "Sign in"), không về `/#/auth/login` như khi không có token. Không lộ nội dung tài khoản; `GET /users/me` trả 401 | Bước 3, fix review script-gen L1 (2026-12-16) | Low (chuyển hướng không nhất quán; không lộ dữ liệu) | TVP-017 (TC-006) | Chủ đồ án (PO) chốt ở Q23, 2026-12-16; chờ bug-reporter |

Lưu ý cho các bước sau:
- UI dùng API ở `localhost:8091`, tài liệu môi trường ghi `127.0.0.1:8091` (O-03): cấu hình môi trường, không tính bug.
- Test của BUG-01 sẽ khoá customer2 khi bug được sửa: seed lại trước mỗi lần chạy nhóm khoá.
