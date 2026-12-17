# TC-003 Giữ phiên: tải lại trang và Back về trang đăng nhập không làm mất phiên

- **Kết quả**: ✅ Passed
- **Nhóm**: Đăng nhập Toolshop: nhóm thường › AC-1: đăng nhập, phiên, kiểm soát truy cập
- **Tags**: @AC-1
- **Thời điểm**: 2026-12-17T16:11:43.406Z
- **Video**: (chỉ quay video cho test có bug hoặc kết quả bất thường)

| Bước | Thao tác | Cần xem | Ảnh |
|---|---|---|---|
| 1 | Sau F5 | Tải lại: vẫn ở trang tài khoản | ![01-sau-f5.jpg](01-sau-f5.jpg) |
| 2 | Sau Back | Quan sát: form hiện hay tự chuyển trang (không là điều kiện đạt) | ![02-sau-back.jpg](02-sau-back.jpg) |
| 3 | Mở thẳng /#/account | Không phải đăng nhập lại | ![03-mo-thang-account.jpg](03-mo-thang-account.jpg) |

## Ghi nhận (annotation)

| Loại | Nội dung |
|---|---|
| quan sát | TC-003 bước 3: sau Back form đăng nhập hiện (http://127.0.0.1:4200/#/auth/login) |
