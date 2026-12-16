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
- tài khoản customer: khách; mật khẩu đọc từ biến môi trường `TOOLSHOP_CUSTOMER_PASSWORD`.
- tài khoản customer2: khách, chỉ dùng cho test khoá (HITL #0 Q5); cùng biến mật khẩu.

## Chưa rõ (ticket chưa nói)
- AC-2 đến AC-4: chữ chính xác của thông báo (dùng cho `messages.ts`): đã trả lời ở `q-and-a.md` Q12.
- AC-5: nội dung thông báo khoá; khoá tạm hay vĩnh viễn; cách mở khoá; sau khi khoá, đăng nhập đúng mật khẩu thì sao; bộ đếm có reset khi đăng nhập đúng xen giữa không: đã trả lời ở `q-and-a.md` Q10, Q11.
- AC-6: thông báo khi sai mật khẩu của email có thật và email không tồn tại có giống nhau không: đã trả lời ở `q-and-a.md` Q13, Q18.
- Có "quên mật khẩu", "nhớ đăng nhập" không: quên mật khẩu ngoài phạm vi (`q-and-a.md` Q16); đường dẫn trang đăng nhập đã biết (O-01).

## Ngoài phạm vi
- Đăng ký (RN-01), thanh toán, hiệu năng, bảo mật chuyên sâu.

## Ghi chú
- Ticket thật (us-login.md, LOGIN-12 do người dùng đưa). AC-7 đến từ RN-02 của người yêu cầu, không phải ticket.
- Kế hoạch cũ ghi khoá sau 5 lần: đã loại ở HITL #0 Q1 (chọn 3).
