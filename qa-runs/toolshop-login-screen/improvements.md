# Đề xuất cải thiện: toolshop-login-screen

Điểm không phải bug theo AC nhưng nên cải thiện, thấy khi khám phá; gửi PO xem xét đưa vào backlog.

- **Số đề xuất**: 3 (IMP-01 → IMP-03)
- **Nguồn**: quan sát O-02, O-03, O-12 ở `spec-review.md`
- **Liên quan**: `spec-review.md` · `known-issues.md`

## Danh sách đề xuất

| Mã | Đề xuất | Nguồn |
|---|---|---|
| IMP-01 | Thanh điều hướng có nhãn "UNDEFINED" (nav-robotic-tools) và "Contakt" (nav-contact); ngoài màn hình đăng nhập, chỉ ghi nhận | O-02 |
| IMP-02 | UI nên gọi API cùng host với tài liệu môi trường (`127.0.0.1:8091`) hoặc tài liệu ghi `localhost` | O-03 |
| IMP-03 | Token đăng nhập hết hạn sau khoảng 180 ngày (`expires_in` 15600000 giây); nên ngắn hơn | O-12 |

## Lịch sử thay đổi

| Ngày | Thay đổi |
|---|---|
| 2026-12-16 | Tạo file sau phiên khám phá S-02 |
| 2026-12-17 | Thêm khối số liệu đầu file và mục "Danh sách đề xuất" |
