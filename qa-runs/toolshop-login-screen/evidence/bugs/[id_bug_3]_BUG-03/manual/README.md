# BUG-03: tái hiện độc lập (2026-12-17)

**Nhập email sai định dạng (4 dạng) và một email đúng định dạng làm đối chứng, mật khẩu sai, gửi bằng phím Enter, mỗi biến thể một phiên mới.**

Script riêng [`tests/repro/toolshop-login-screen.repro.ts`](../../../../../../tests/repro/toolshop-login-screen.repro.ts) (`npm run repro -- toolshop-login-screen`), **không** dùng code test: locator id / class CSS, mỗi tình huống một phiên trình duyệt mới (giỏ trống), Chromium 1280×720. Mỗi tình huống chạy 2 lần: **2/2 lần, kết quả giống nhau**. Ảnh của lần 2, khung đỏ do script vẽ để chỉ chỗ lỗi. Các bước làm bằng tay nằm trong `defects.md`.

| # | Thao tác | Kết quả thấy được | Ảnh |
|---|---|---|---|
| 1 | Biến thể a: email `abc` (thiếu @), Enter | POST /users/login trả HTTP 401 {"error":"Unauthorized"}; thông báo "Invalid email or password"; ô email ng-valid; lỗi gắn ô: 0 | ![](01-bien-the-a.png) |
| 2 | Biến thể b: email `user@` (thiếu tên miền), Enter | POST /users/login trả HTTP 401 {"error":"Unauthorized"}; thông báo "Invalid email or password"; ô email ng-valid; lỗi gắn ô: 0 | ![](02-bien-the-b.png) |
| 3 | Biến thể c: email `us er@example.com` (có khoảng trắng), Enter | POST /users/login trả HTTP 401 {"error":"Unauthorized"}; thông báo "Invalid email or password"; ô email ng-valid; lỗi gắn ô: 0 | ![](03-bien-the-c.png) |
| 4 | Biến thể d: email `user@@example.com` (hai dấu @), Enter | POST /users/login trả HTTP 401 {"error":"Unauthorized"}; thông báo "Invalid email or password"; ô email ng-valid; lỗi gắn ô: 0 | ![](04-bien-the-d.png) |
| 5 | Biến thể e: email `qa-repro-format@example.com` (đối chứng: đúng định dạng, không có trong hệ thống), Enter | POST /users/login trả HTTP 401 {"error":"Unauthorized"}; thông báo "Invalid email or password"; ô email ng-valid; lỗi gắn ô: 0 | ![](05-bien-the-e.png) |

Kết luận: bốn dạng email sai định dạng cho đúng phản hồi của email đúng định dạng (đối chứng): request vẫn gửi, API trả 401, chỉ hiện "Invalid email or password", ô email vẫn ng-valid, không có lỗi gắn ô.
