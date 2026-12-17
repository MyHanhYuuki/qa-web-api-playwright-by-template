# BUG-04: tái hiện độc lập (2026-12-17)

**Mở thẳng trang tài khoản khi chưa đăng nhập, có và không có token giả trong sessionStorage (khoá auth-token), mỗi tình huống một phiên mới.**

Script riêng [`tests/repro/toolshop-login-screen.repro.ts`](../../../../../../tests/repro/toolshop-login-screen.repro.ts) (`npm run repro -- toolshop-login-screen`), **không** dùng code test: locator id / class CSS, mỗi tình huống một phiên trình duyệt mới (giỏ trống), Chromium 1280×720. Mỗi tình huống chạy 2 lần: **2/2 lần, kết quả giống nhau**. Ảnh của lần 2, khung đỏ do script vẽ để chỉ chỗ lỗi. Các bước làm bằng tay nằm trong `defects.md`.

| # | Thao tác | Kết quả thấy được | Ảnh |
|---|---|---|---|
| 1 | Đối chứng: không có token, mở /#/account | URL cuối #/auth/login; form đăng nhập có; tiêu đề trang tài khoản (không có); menu "Sign in" hiện; GET /users/me: 401 | ![](01-doi-chung-khong-token.png) |
| 2 | Biến thể a: token giả trong sessionStorage auth-token, mở /#/account | URL cuối #/; form đăng nhập không có; tiêu đề trang tài khoản (không có); menu "Sign in" hiện; GET /users/me: 401 | ![](02-token-gia-a.png) |
| 3 | Biến thể b: token giả trong sessionStorage auth-token, mở /#/account/favorites | URL cuối #/; form đăng nhập không có; tiêu đề trang tài khoản (không có); menu "Sign in" hiện; GET /users/me: 401 | ![](03-token-gia-b.png) |

Kết luận: không có token thì ứng dụng chuyển về trang đăng nhập; có token giả thì ứng dụng về trang chủ #/ (menu "Sign in"), không hiện form đăng nhập. Nội dung tài khoản không hiện và API từ chối token giả.
