# TC-008 Đoán lỗi dữ liệu: email hoa / thường, khoảng trắng đầu cuối ở email và mật khẩu

- **Kết quả**: ✅ Passed
- **Nhóm**: Đăng nhập Toolshop: nhóm thường › AC-1: đăng nhập, phiên, kiểm soát truy cập › Riêng một test, retries 0 (chạy lại không cộng dồn lần sai của customer)
- **Tags**: @AC-1 @AC-4
- **Thời điểm**: 2026-12-17T16:11:52.254Z
- **Video**: (chỉ quay video cho test có bug hoặc kết quả bất thường)

| Bước | Thao tác | Cần xem | Ảnh |
|---|---|---|---|
| 1 | Biến thể a | email viết hoa: xem trang đích / thông báo | ![01-bien-the-a.jpg](01-bien-the-a.jpg) |
| 2 | Biến thể b | email có 2 khoảng trắng đầu cuối: xem trang đích / thông báo | ![02-bien-the-b.jpg](02-bien-the-b.jpg) |
| 3 | Biến thể c | mật khẩu có 1 khoảng trắng đầu cuối: xem trang đích / thông báo | ![03-bien-the-c.jpg](03-bien-the-c.jpg) |

## Ghi nhận (annotation)

| Loại | Nội dung |
|---|---|
| quan sát | TC-008 biến thể a: nhánh vào tài khoản |
| quan sát | TC-008 biến thể b: nhánh MSG-01 |
