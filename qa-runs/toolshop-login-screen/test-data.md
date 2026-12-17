# Test Data Catalog: toolshop-login-screen

Dữ liệu và thông báo dùng cho 19 test case của màn hình đăng nhập; không có mật khẩu thật, mật khẩu đọc từ biến môi trường.

- **Mã dữ liệu**: TD-01 → TD-13, MSG-01 → MSG-04
- **Thông tin đăng nhập**: tên tài khoản ở `tests/data/users.ts`; mật khẩu chỉ đọc từ biến môi trường `TOOLSHOP_CUSTOMER_PASSWORD`
- **Thông báo**: `tests/data/messages.ts`
- **Expected**: theo câu trả lời Q10, Q12, Q20 (HITL #1, HITL #2)
- **Liên quan**: `test-cases.csv` · `q-and-a.md`

## Quy ước

- Mật khẩu không ghi trong mã hay tài liệu; dữ liệu test tập trung ở `tests/data/` (luật PW-06 của kit).
- `<runId>`: mã của lần chạy, thêm vào dữ liệu sinh ra để mỗi lần chạy và mỗi TC dùng giá trị riêng.

## Trạng thái dữ liệu và nhóm `@lockout`

- **Thứ tự seed lại** (Q21): seed, TC-016, TC-017, TC-018, seed, TC-019. Lần chạy tự chạy lệnh seed theo điều kiện ở Q22.
- **Nhóm `@lockout`**: chạy riêng sau khi nhóm thường xong, 1 worker, không song song, `retries: 0`, không dùng chế độ `serial`.
- **Đưa bộ đếm về 0**: TC-016, TC-017, TC-018 mở đầu bằng một lần đăng nhập đúng với TD-02 (Q11). Nếu lần đăng nhập này bị từ chối, test báo lỗi môi trường "cần seed", không tính bug.

## Dữ liệu
| ID | Tên | Dữ liệu | Dùng cho |
|---|---|---|---|
| TD-01 | Khách customer | `users.customer` + mật khẩu từ `TOOLSHOP_CUSTOMER_PASSWORD`; không dùng để sai mật khẩu quá 1 lần liên tiếp | TC-001 → TC-008 |
| TD-02 | Khách customer2 (chỉ nhóm `@lockout`) | `users.customer2` + mật khẩu từ `TOOLSHOP_CUSTOMER_PASSWORD` | TC-016 → TC-019 |
| TD-03 | Mật khẩu sai | `wrong-` + 8 ký tự ngẫu nhiên tạo mỗi lần chạy; script kiểm khác giá trị `TOOLSHOP_CUSTOMER_PASSWORD` | TC-007, TC-010, TC-012 → TC-019 |
| TD-04 | Email không tồn tại (AC-4) | `qa-ac4-<runId>@example.com` | TC-014 |
| TD-05 | Email sai định dạng thiếu @ | `abc<runId>` (gốc `abc` đã thử ở O-08) | TC-012 |
| TD-06 | Biến thể email sai định dạng | `user<runId>@` (thiếu tên miền); `us er<runId>@example.com` (khoảng trắng); `user<runId>@@example.com` (hai dấu @) | TC-013 |
| TD-07 | Token giả | `fake-token-qa` ghi vào khoá token `auth-token` của sessionStorage (nơi UI giữ token, quan sát trên hệ thống); test ghi thêm vào localStorage | TC-006 |
| TD-08 | Trang con của tài khoản | 5 đường dẫn ở bảng "TD-08: trang con của tài khoản" bên dưới; `accountRoutes.subPages` trong `tests/data/routes.ts` | TC-005 |
| TD-09 | Email không tồn tại (AC-6) | `qa-ac6-<runId>@example.com` | TC-016 |
| TD-10 | Email không tồn tại (AC-5 × AC-6) | `qa-lock-<runId>@example.com` | TC-018 |
| TD-11 | Email hợp lệ, mật khẩu trống (AC-2) | `qa-required-<runId>@example.com` | TC-011 |
| TD-12 | Email không tồn tại (AC-7) | `qa-ac7-<runId>@example.com` | TC-015 |
| TD-13 | Email sai định dạng thiếu @ (bản riêng của TC-015) | `abc-i18n-<runId>` | TC-015 |

Quy ước:
- Mỗi email không tồn tại dùng cho đúng một TC, kèm `<runId>` của lần chạy: theo Q18, từ lần sai thứ 3 email không tồn tại phải nhận cùng phản hồi khoá như email có thật, nên dùng chung một email giữa các TC hay giữa các lần chạy sẽ làm sai kết quả.
- Biến thể của TC-008 tạo từ TD-01 lúc chạy (viết hoa toàn bộ email; thêm khoảng trắng đầu cuối), không ghi email ra file.

## TD-08: trang con của tài khoản
Các đường dẫn được đọc từ menu người dùng và route của `/#/account` trên Toolshop cục bộ, trong phiên đăng nhập bằng TD-01.

TC-005 gồm hai bước:

1. Mở `/#/account` (`accountRoutes.home`).
2. Mở lần lượt các đường dẫn dưới đây.

| Đường dẫn | Trang | Tham số URL |
|---|---|---|
| `/#/account/favorites` | Sản phẩm yêu thích | Không |
| `/#/account/profile` | Hồ sơ | Không |
| `/#/account/invoices` | Danh sách hoá đơn | Không |
| `/#/account/messages` | Tin nhắn | Không |
| `/#/account/invoices/7` | Chi tiết hoá đơn, tiêu đề `General Information` | `:id` = 7, hoá đơn của customer đã seed (customer có hoá đơn 7, 6, 5, 4, 2) |

## Thông báo nguyên văn
| ID | Nội dung |
|---|---|
| MSG-01 | `Invalid email or password` (nguyên văn, AC-4, Q12; `messages.invalidCredentials`) |
| MSG-02 | Chưa có câu chuẩn (AC-2, Q12, Q20). Tự động đạt khi với mỗi ô trống: lỗi gắn ô đó có `required` hoặc `mandatory`, hoặc thông báo chung có tên ô (`email`, `password`) kèm `required` hoặc `mandatory`; không phân biệt hoa thường. MSG-01 luôn fail. Câu khác: người đọc xác nhận (M2) trước khi tính bug |
| MSG-03 | Chưa có câu chuẩn (AC-3, Q12, Q20). Tự động đạt khi: thông báo có `format` hoặc `valid email`, hoặc lỗi gắn ô `email` nói email không hợp lệ (`invalid`, `valid`, `format`); không phân biệt hoa thường. MSG-01 luôn fail. Câu khác: người đọc xác nhận (M2) trước khi tính bug |
| MSG-04 | Chưa có câu chuẩn (AC-5, Q10). Tiêu chí: câu tiếng Anh có chữ `locked`, không phân biệt hoa thường |

## Tiêu chí câu tiếng Anh (RN-02, Q10)
- Chữ cái chỉ thuộc bảng chữ Latin cơ bản a–z, A–Z: không chữ có dấu, không chữ ngoài Latin.
- Dấu câu in được được chấp nhận, kể cả dấu nháy cong, ngoặc kép cong, gạch dài, dấu ba chấm.
- Câu chưa có trong MSG-xx: người đọc xác nhận là câu tiếng Anh (M2).

## Locator và giá trị đọc trên hệ thống
Các giá trị dưới đây đọc trên Toolshop cục bộ khi viết code test, trừ dòng ghi "Giả định".

| Mục | Giá trị | Nguồn |
|---|---|---|
| Tiêu đề trang tài khoản (oracle nhận diện trang ở TC-001 → 004) | `<h1 data-test="page-title">My account</h1>`; test dùng `getByRole('heading', { name: 'My account', level: 1 })` | Quan sát; `tests/pages/AccountPage.ts` |
| Đăng xuất | menu người dùng `nav-user-menu` → mục `nav-sign-out` | Quan sát; `AccountPage.signOut()` |
| Nút mắt của ô mật khẩu | nút duy nhất trong `app-password-input` (chỉ có icon, không có tên) | Quan sát; `LoginPage.eyeButton` |
| Nơi lưu token | sessionStorage, khoá `auth-token` (không phải localStorage) | Quan sát sau một lần đăng nhập thật; `LoginPage.TOKEN_KEY` |
| Lỗi gắn ô `email-error`, `password-error` | Giả định, chưa thấy: bản này không hiện lỗi theo ô (BUG-02, BUG-03); đặt theo cách đặt tên `<ô>-error` của `login-error` đã thấy. Thông báo lỗi khi test fail kèm mọi `[data-test$="-error"]` để chẩn đoán (không là oracle) | `LoginPage.emailError`, `passwordError`, `anyError` |

## Ngân sách request
Mục này theo luật PW-24 của kit: ước lượng số request và ghi ngân sách trước khi chạy.

- **Ước lượng**:
  - Khoảng 65 request mỗi lần mở một phiên trình duyệt mới (trang, tài nguyên, API khởi động).
  - Lần chạy chính thức (nhóm thường + nhóm `@lockout`) mở khoảng 45 phiên: khoảng 2.900 → 3.000 request, cộng `GET /users/me`, `GET /status`; trong đó khoảng 45 `POST /users/login`.
  - Biên sai số khoảng ±20 %. Theo bài học LPW-14 của kit (ước lượng thường thấp hơn thực tế), executor đo lại ở lần chạy đầu.
- **Ngân sách**: lần chạy chính thức trên Toolshop cục bộ không giới hạn; 300 request chỉ áp dụng cho mỗi phiên khám phá (`Chốt HITL #0 (bổ sung 3)`, `intake.md`).

## Lịch sử thay đổi

| Ngày | Thay đổi |
|---|---|
| 2026-12-16 → 2026-12-17 | Tạo danh mục ở bước thiết kế test; bổ sung MSG-02 → MSG-04, các giá trị đọc trên hệ thống khi viết code test và bảng TD-08 (trang con của tài khoản) cho TC-005 |
| 2026-12-17 | Viết lại cho dễ đọc. Đổi tên mục: "Chờ bước 3: locator và giá trị đã đọc" thành "Locator và giá trị đọc trên hệ thống"; "Ngân sách request (PW-24)" thành "Ngân sách request". Các nhãn dài ở đầu file chuyển xuống mục "Quy ước" và "Trạng thái dữ liệu và nhóm `@lockout`" |
