# Bug đã biết: toolshop-login-screen

Bug thấy trong lúc phân tích và khám phá, trước lần chạy chính thức; mỗi bug có test case bắt được.

- **Bug**: 4 (BUG-01 → BUG-04); số trống tiếp theo: BUG-06 (BUG-05 đã cấp, xem mục "Ghi chú")
- **Severity**: High 1, Medium 2, Low 1
- **Trạng thái**: xác nhận ở HITL #1 và câu hỏi Q23 (2026-12-16); severity chốt ở HITL #3 (2026-12-17)
- **Bước sau**: bug report đầy đủ ở `defects.md`
- **Nguồn**: phiên khám phá S-02 (`spec-review.md`); bước viết code test (BUG-04)

## Bug đã biết trước lần chạy chính thức

Cột "Mức" ghi severity đã chốt ở HITL #3; cột "TC bắt bug" ghi viewpoint và test case phải fail khi bug còn.

| Mã | Mô tả | Bằng chứng | Mức | TC bắt bug | Trạng thái |
|---|---|---|---|---|---|
| BUG-01 | Không khoá tài khoản sau 3 lần sai mật khẩu liên tiếp; đăng nhập đúng sau 3 (và 6) lần sai vẫn thành công | O-10 | High (rủi ro đoán mật khẩu; ticket đã duyệt) | TVP-011, TVP-012, TVP-025 (TC-018); TVP-014 (TC-019) | Duyệt ở HITL #3; report ở `defects.md` |
| BUG-02 | Bấm Login khi trống: không báo email và mật khẩu bắt buộc, chỉ báo "Invalid email or password". Khi khám phá chỉ thử cả hai ô trống; chỉ trống email (TVP-003) và chỉ trống mật khẩu (TVP-004) được kiểm ở lần chạy chính thức | O-07 | Medium (thông báo sai nghĩa; bấm Login khi trống là thao tác thường) | TVP-002 → 004 (TC-009, TC-010, TC-011) | Duyệt ở HITL #3; report ở `defects.md` |
| BUG-03 | Email sai định dạng: không báo email sai định dạng (AC-3), chỉ báo "Invalid email or password". Khi khám phá chỉ thử `abc`; các biến thể của TVP-006 được kiểm ở lần chạy chính thức | O-08; request đăng nhập vẫn được gửi, trả 401 | Medium (câu chung không cho người dùng biết email sai định dạng) | TVP-005 (TC-012), TVP-006 (TC-013: `user@`, `us er@example.com`, `user@@example.com`) | Duyệt ở HITL #3; report ở `defects.md` |
| BUG-04 | Token giả trong sessionStorage `auth-token`, mở thẳng `/#/account` sau khi app khởi động lại: về trang chủ `/#/` (menu hiện "Sign in"), không về `/#/auth/login` như khi không có token. Không lộ nội dung tài khoản; `GET /users/me` trả 401 | Thấy khi viết code test TC-006 (phát hiện L1 của review bước script-gen, 2026-12-16) | Low (chuyển hướng không nhất quán; không lộ dữ liệu) | TVP-017 (TC-006) | Chủ đồ án (PO) chốt ở Q23, 2026-12-16; duyệt ở HITL #3; report ở `defects.md` |

## Cấp số bug

- Số BUG-xx đánh chung cho cả repo.
- BUG-05 đã được cấp cho quan sát ở Q24 (mục "Ghi chú"), nên số trống tiếp theo là BUG-06.

## Ghi chú

- UI dùng API ở `localhost:8091`, còn tài liệu môi trường ghi `127.0.0.1:8091` (O-03). Đây là cấu hình môi trường, không tính bug.
- Test của BUG-01 khoá customer2 khi bug được sửa. Vì vậy nhóm test khoá (`@lockout`) seed lại dữ liệu trước khi chạy.
- Sau HITL #3 có thêm một quan sát: sau khi đăng nhập đúng, menu người dùng hiện "User Data not found" thay vì tên người dùng. Quan sát đã được chủ đồ án duyệt làm BUG-05 (Low, câu hỏi Q24 ở `q-and-a.md`), báo cáo ở đợt sau; chưa có trong bảng trên.
- BUG-05 chưa có test case bắt lỗi. Đây là ngoại lệ được chấp nhận so với tiêu chí kết thúc "mọi bug mở có test bắt" (`docs/ke-hoach-kiem-thu.md` mục 7): bug report và test của BUG-05 được viết ở đợt sau (Q24).

## Lịch sử thay đổi

| Ngày | Thay đổi |
|---|---|
| 2026-12-16 | Tạo file với BUG-01 → BUG-03 sau phiên S-02; xác nhận ở HITL #1. Thêm BUG-04 sau quyết định Q23 |
| 2026-12-17 | Ghi ngoại lệ BUG-05 chưa có test bắt. Cập nhật trạng thái sau HITL #3; ghi quan sát được duyệt làm BUG-05 (Q24). Viết lại cho dễ đọc: mục "Lưu ý cho các bước sau" đổi thành "Ghi chú" |
