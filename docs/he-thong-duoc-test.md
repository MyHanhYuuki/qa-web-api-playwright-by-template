# Hệ thống được test: Toolshop (Practice Software Testing)

Đồ án test trên Toolshop, một web shop bán dụng cụ được dựng sẵn để luyện kiểm thử phần mềm. Đồ án chỉ test **một tính năng: đăng nhập**.

## Nguồn

| Mục | Link |
|---|---|
| Trang chủ dự án | https://practicesoftwaretesting.com |
| Mã nguồn (GitHub) | https://github.com/testsmith-io/practice-software-testing |
| Bản có lỗi cài sẵn (sprint 5 with bugs) | https://with-bugs.practicesoftwaretesting.com |
| API của bản có lỗi, kèm Swagger | https://api-with-bugs.practicesoftwaretesting.com/api/documentation |

Đồ án **không** gửi request tới các trang công khai ở trên. Mọi lần chạy đều nhắm vào bản Toolshop dựng bằng Docker trên máy của người chạy:

| Thành phần | Địa chỉ cục bộ |
|---|---|
| Web (Angular) | http://127.0.0.1:4200 |
| REST API (Laravel) | http://127.0.0.1:8091 (kiểm sống: `/status`) |

Danh sách đích được phép nằm ở `qa-targets.json`.

## Mô tả sơ lược

Toolshop là một cửa hàng trực tuyến bán dụng cụ: búa, kìm, máy khoan, đồ bảo hộ…
- **Khách vãng lai** xem danh mục, tìm và lọc sản phẩm, thêm vào giỏ.
- **Khách đã đăng nhập** còn có trang tài khoản (My account), gồm hồ sơ, sản phẩm yêu thích, hoá đơn và tin nhắn. Khách cũng có thể đặt hàng.
- **Quản trị viên** quản lý sản phẩm, đơn hàng và người dùng.

Kiến trúc gồm web Angular gọi REST API Laravel. API có tài liệu Swagger.

Dự án phát hành theo từng sprint, sprint sau thêm tính năng (sprint 1 đến sprint 5). Đồ án dùng **sprint5-with-bugs**: bản sprint 5 có cài sẵn lỗi để người học tự tìm.

## Phạm vi của đồ án

- **Trong phạm vi:**
  - màn hình đăng nhập `/#/auth/login`;
  - API đăng nhập;
  - chuyển hướng sau khi đăng nhập;
  - đăng xuất;
  - khoá tài khoản sau 3 lần sai (ticket LOGIN-12).
- **Ngoài phạm vi:** đăng ký, quên mật khẩu, giỏ hàng, thanh toán và trang quản trị.
- Chi tiết ở `qa-runs/toolshop-login-screen/intake.md` và `requirement/requirement.md`.

## Giấy phép

Toolshop có giấy phép riêng và **không** được dùng cho mục đích thương mại, host công khai hay phân phối lại nếu chưa được tác giả cho phép bằng văn bản (xem LICENSE trong repo gốc). Vì vậy đồ án này **không** chứa mã nguồn hay ảnh Docker của Toolshop. Người chạy tự clone repo gốc và dựng bằng Docker theo README của repo đó.
