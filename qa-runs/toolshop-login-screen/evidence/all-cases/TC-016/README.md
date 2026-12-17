# TC-016 customer2 sai mật khẩu và email không tồn tại cho cùng phản hồi

- **Kết quả**: ✅ Passed
- **Nhóm**: Đăng nhập Toolshop: nhóm @lockout (customer2)
- **Tags**: @lockout @AC-4 @AC-6 @lockout
- **Thời điểm**: 2026-12-17T16:12:00.440Z
- **Video**: (chỉ quay video cho test có bug hoặc kết quả bất thường)

| Bước | Thao tác | Cần xem | Ảnh |
|---|---|---|---|
| 1 | customer2 sai mật khẩu | Nguyên văn MSG-01 | ![01-customer2-sai-mat-khau.jpg](01-customer2-sai-mat-khau.jpg) |
| 2 | Email không tồn tại | Phải giống hệt bước 1 | ![02-email-khong-ton-tai.jpg](02-email-khong-ton-tai.jpg) |

## Ghi nhận (annotation)

| Loại | Nội dung |
|---|---|
| seed | 2026-12-17T16:11:55.550Z docker --context default exec pst-laravel-api-1 php artisan migrate:fresh --seed --force → exit 0 (2.4 s; env: DOCKER_HOST, DOCKER_CONTEXT bỏ) |
