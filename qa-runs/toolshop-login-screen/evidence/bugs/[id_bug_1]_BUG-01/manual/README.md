# BUG-01: tái hiện độc lập (2026-12-17)

**Sai mật khẩu customer2 4 lần liên tiếp qua giao diện (mỗi lần một phiên mới, gửi bằng phím Enter), rồi đăng nhập đúng; biến thể qua API: 6 lần sai rồi 1 lần đúng.**

Script riêng [`tests/repro/toolshop-login-screen.repro.ts`](../../../../../../tests/repro/toolshop-login-screen.repro.ts) (`npm run repro -- toolshop-login-screen`), **không** dùng code test: locator id / class CSS, mỗi tình huống một phiên trình duyệt mới (giỏ trống), Chromium 1280×720. Mỗi tình huống chạy 2 lần: **2/2 lần, kết quả giống nhau**. Ảnh của lần 2, khung đỏ do script vẽ để chỉ chỗ lỗi. Các bước làm bằng tay nằm trong `defects.md`.

| # | Thao tác | Kết quả thấy được | Ảnh |
|---|---|---|---|
| 1 | Phiên mới, customer2 + mật khẩu sai, Enter (lần sai thứ 1) | POST /users/login trả HTTP 401 {"error":"Unauthorized"}; thông báo "Invalid email or password" |  |
| 2 | Phiên mới, customer2 + mật khẩu sai, Enter (lần sai thứ 2) | POST /users/login trả HTTP 401 {"error":"Unauthorized"}; thông báo "Invalid email or password" |  |
| 3 | Phiên mới, customer2 + mật khẩu sai, Enter (lần sai thứ 3) | POST /users/login trả HTTP 401 {"error":"Unauthorized"}; thông báo "Invalid email or password" | ![](01-sai-lan-3.png) |
| 4 | Phiên mới, customer2 + mật khẩu sai, Enter (lần sai thứ 4) | POST /users/login trả HTTP 401 {"error":"Unauthorized"}; thông báo "Invalid email or password" | ![](02-sai-lan-4.png) |
| 5 | Phiên mới, customer2 + mật khẩu đúng, Enter (sau 4 lần sai) | POST /users/login trả HTTP 200, body có access_token (không ghi giá trị); URL #/account; tiêu đề "My account" | ![](03-dang-nhap-dung-sau-4-lan-sai.png) |
| 6 | Biến thể API (không qua giao diện): 6 lần POST /users/login sai mật khẩu customer2, rồi 1 lần đúng | 6 lần sai: HTTP 401, 401, 401, 401, 401, 401; lần đúng: HTTP 200, có access_token |  |

Kết luận: lần sai thứ 3 và thứ 4 vẫn hiện "Invalid email or password" (không có thông báo khoá), đăng nhập đúng sau đó vào được trang tài khoản và nhận access_token; qua API, 6 lần sai rồi 1 lần đúng cũng nhận access_token. Hệ thống không khoá tài khoản.
