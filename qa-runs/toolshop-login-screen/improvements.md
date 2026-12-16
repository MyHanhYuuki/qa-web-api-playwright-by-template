# Đề xuất cải thiện: toolshop-login-screen

Điểm không phải bug theo AC nhưng nên cải thiện, thấy khi khám phá.

| Mã | Đề xuất | Nguồn |
|---|---|---|
| IMP-01 | Thanh điều hướng có nhãn "UNDEFINED" (nav-robotic-tools) và "Contakt" (nav-contact); ngoài màn hình đăng nhập, chỉ ghi nhận | O-02 |
| IMP-02 | UI nên gọi API cùng host với tài liệu môi trường (`127.0.0.1:8091`) hoặc tài liệu ghi `localhost` | O-03 |
| IMP-03 | Token đăng nhập hết hạn sau khoảng 180 ngày (`expires_in` 15600000 giây); nên ngắn hơn | O-12 |
