# BUG-02: tái hiện độc lập (2026-12-17)

**Gửi form đăng nhập bằng phím Enter khi trống một hoặc cả hai ô, mỗi biến thể một phiên mới.**

Script riêng [`tests/repro/toolshop-login-screen.repro.ts`](../../../../../../tests/repro/toolshop-login-screen.repro.ts) (`npm run repro -- toolshop-login-screen`), **không** dùng code test: locator id / class CSS, mỗi tình huống một phiên trình duyệt mới (giỏ trống), Chromium 1280×720. Mỗi tình huống chạy 2 lần: **2/2 lần, kết quả giống nhau**. Ảnh của lần 2, khung đỏ do script vẽ để chỉ chỗ lỗi. Các bước làm bằng tay nằm trong `defects.md`.

| # | Thao tác | Kết quả thấy được | Ảnh |
|---|---|---|---|
| 1 | Biến thể a: cả hai ô trống, Enter | POST /users/login trả HTTP 401 {"error":"Unauthorized"}; thông báo "Invalid email or password"; lỗi gắn ô: 0; URL #/auth/login | ![](01-bien-the-a.png) |
| 2 | Biến thể b: chỉ trống email (mật khẩu có giá trị), Enter | POST /users/login trả HTTP 401 {"error":"Unauthorized"}; thông báo "Invalid email or password"; lỗi gắn ô: 0; URL #/auth/login | ![](02-bien-the-b.png) |
| 3 | Biến thể c: chỉ trống mật khẩu (email hợp lệ), Enter | POST /users/login trả HTTP 401 {"error":"Unauthorized"}; thông báo "Invalid email or password"; lỗi gắn ô: 0; URL #/auth/login | ![](03-bien-the-c.png) |

Kết luận: cả ba biến thể chỉ hiện "Invalid email or password", không có lỗi gắn ô email hoặc ô mật khẩu và không có chữ "required" / "mandatory"; request đăng nhập vẫn được gửi và API trả 401.
