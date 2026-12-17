# TC-019 Bấm Login hai lần nhanh khi sai mật khẩu: mỗi request tới server tính 1 lần

- **Kết quả**: ❌ Failed · Bug: BUG-01
- **Nhóm**: Đăng nhập Toolshop: nhóm @lockout (customer2)
- **Tags**: @lockout @AC-5 @BUG-01 @lockout
- **Thời điểm**: 2026-12-17T16:12:19.128Z
- **Video**: [video.webm](video.webm)

| Bước | Thao tác | Cần xem | Ảnh |
|---|---|---|---|
| 1 | Sau bấm đúp | N = 2 request | ![01-sau-bam-dup.jpg](01-sau-bam-dup.jpg) |
| 2 | Request sai thứ 3 | Phải là thông báo khoá | ![02-request-sai-thu-3.jpg](02-request-sai-thu-3.jpg) |

## Ghi nhận (annotation)

| Loại | Nội dung |
|---|---|
| seed | 2026-12-17T16:12:10.264Z docker --context default exec pst-laravel-api-1 php artisan migrate:fresh --seed --force → exit 0 (2.5 s; env: DOCKER_HOST, DOCKER_CONTEXT bỏ) |
| quan sát | TC-019: bấm đúp gửi N = 2 POST /users/login |
| quan sát | TC-019: request sai thứ 3 trả 401 {"error":"Unauthorized"} |
