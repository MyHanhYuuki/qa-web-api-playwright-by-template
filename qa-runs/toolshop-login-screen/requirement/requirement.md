# LOGIN: Đăng nhập khách hàng (US Login + LOGIN-12)

Yêu cầu cho màn hình đăng nhập Toolshop, gộp user story Login và ticket LOGIN-12 (khoá tài khoản): 7 AC, các điểm chưa rõ.

- **Loại**: Feature · **Sprint**: hiện tại (LOGIN-12) · **Priority**: High
- **Target URL**: http://127.0.0.1:4200
- **Màn hình**: Đăng nhập (`/#/auth/login`)
- **Phụ thuộc**: API http://127.0.0.1:8091
- **Nguồn đặc tả**: us-login.md; ticket-LOGIN-12.md (đã duyệt PO); thông báo lỗi tiếng Anh theo RN-02 của `intake.md`

## Màn hình
- Đăng nhập: `/#/auth/login`

## User story
**Là** khách hàng,

**tôi muốn** đăng nhập,

**để** theo dõi đơn hàng và quản lý thông tin cá nhân.

## Acceptance Criteria
- **AC-1**: Người dùng chưa đăng nhập, ở trang đăng nhập, nhập thông tin hợp lệ thì được đăng nhập vào tài khoản của mình.
- **AC-2**: Bấm nút Login khi chưa nhập gì thì hệ thống thông báo email và mật khẩu là bắt buộc.
- **AC-3**: Nhập email sai định dạng thì hệ thống thông báo email viết sai định dạng.
- **AC-4**: Nhập email đúng định dạng và mật khẩu ngẫu nhiên (khách không có trong cơ sở dữ liệu) thì hệ thống thông báo có gì đó sai với email hoặc mật khẩu.
- **AC-5**: Sau 3 lần nhập sai mật khẩu liên tiếp, tài khoản bị khoá và hệ thống hiển thị thông báo khoá.
- **AC-6**: Thông báo lỗi đăng nhập không tiết lộ email có tồn tại hay không.
- **AC-7**: Mọi thông báo lỗi của màn hình đăng nhập bằng tiếng Anh.

## Tài khoản test
- Tài khoản customer: khách; mật khẩu đọc từ biến môi trường `TOOLSHOP_CUSTOMER_PASSWORD`.
- Tài khoản customer2: khách, chỉ dùng cho test khoá tài khoản (quyết định ở câu hỏi Q5, HITL #0); cùng biến mật khẩu.

## Điểm ticket chưa nói rõ
Các điểm dưới đây đã có câu trả lời trong `q-and-a.md`.

- AC-2 đến AC-4, chữ chính xác của thông báo (dùng cho `tests/data/messages.ts`): Q12.
- AC-5, nội dung thông báo khoá; khoá tạm hay vĩnh viễn; cách mở khoá; đăng nhập đúng mật khẩu sau khi khoá; bộ đếm có reset khi đăng nhập đúng xen giữa hay không: Q10, Q11.
- AC-6, thông báo khi sai mật khẩu của email có thật và của email không tồn tại có giống nhau hay không: Q13, Q18.
- "Quên mật khẩu" và "nhớ đăng nhập": quên mật khẩu ngoài phạm vi (Q16); đường dẫn trang đăng nhập đã biết (quan sát O-01).

## Ngoài phạm vi
- Đăng ký (ghi chú RN-01 của người yêu cầu), thanh toán, hiệu năng, bảo mật chuyên sâu.

## Ghi chú
- Yêu cầu gộp từ hai tài liệu thật do người yêu cầu cung cấp (không phải ticket mô phỏng): `docs/input/us-login.md` và `docs/input/ticket-LOGIN-12.md`.
- AC-7 đến từ ghi chú RN-02 của người yêu cầu (thông báo lỗi bằng tiếng Anh), không đến từ ticket.
- Kế hoạch test cũ ghi khoá sau 5 lần; HITL #0 chọn 3 lần theo ticket LOGIN-12 (Q1).

## Lịch sử thay đổi

| Ngày | Thay đổi |
|---|---|
| 2026-12-17 | Bản gộp user story Login và ticket LOGIN-12 với 7 AC, các điểm chưa rõ và ghi chú nguồn của AC-7 |
