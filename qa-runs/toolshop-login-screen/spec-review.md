# Spec Review: toolshop-login-screen

Phân tích requirement đăng nhập Toolshop: tóm tắt, business rule, quan sát từ hai phiên khám phá, ma trận và phạm vi test.

- **Phạm vi**: 1 màn hình (`/#/auth/login`), 7 AC
- **Business rule**: 6 quy tắc (mục "Business Rules")
- **Quan sát**: O-01 → O-13, phiên khám phá S-01 và S-02 (2026-12-16)
- **Liên quan**: `requirement/requirement.md` · `q-and-a.md` · `known-issues.md` · `viewpoint.csv`

## Tóm tắt
Màn hình đăng nhập (`/#/auth/login`) của Toolshop; 7 AC từ user story Login, ticket LOGIN-12 và ghi chú RN-02.

UI gọi API ở `localhost:8091`. Bộ chặn request của đồ án (guard, chỉ cho request tới đích được phép) coi `localhost` và `127.0.0.1` cùng cổng là một đích (quyết định Q9), nên phiên S-02 quan sát được đăng nhập thật.

Ba hành vi lệch AC: không khoá tài khoản (AC-5), không báo bắt buộc (AC-2), không báo sai định dạng email (AC-3).

## Acceptance Criteria
| AC-ID | Mô tả | Testable? |
|---|---|---|
| AC-1 | Đăng nhập hợp lệ vào tài khoản | ✅ (O-11) |
| AC-2 | Bỏ trống: thông báo email, mật khẩu bắt buộc | ✅ hiện trạng lệch AC (O-07) |
| AC-3 | Email sai định dạng: thông báo | ✅ hiện trạng lệch AC (O-08) |
| AC-4 | Email lạ + mật khẩu ngẫu nhiên: thông báo sai | ✅ "Invalid email or password" (O-09) |
| AC-5 | Khoá sau 3 lần sai liên tiếp, thông báo khoá | ✅ hiện trạng lệch AC (O-10) |
| AC-6 | Không lộ email tồn tại | ✅ hai thông báo giống hệt (O-09) |
| AC-7 | Thông báo lỗi tiếng Anh | ✅ (O-07 → O-09) |

## Business Rules
- Khoá sau 3 lần nhập sai mật khẩu liên tiếp (ticket LOGIN-12 AC-1, HITL #0 Q1).
- Thông báo lỗi tiếng Anh (RN-02).
- Thông báo theo Q12:
  - AC-4, sai thông tin: nguyên văn "Invalid email or password".
  - AC-2: thông báo tiếng Anh nêu email và mật khẩu là bắt buộc.
  - AC-3: thông báo tiếng Anh nói email sai định dạng.
  - Câu chung "Invalid email or password" không đạt AC-2, AC-3.
- Thông báo khoá: có chữ "locked" (không phân biệt hoa thường), tiếng Anh; đăng nhập đúng sau khoá bị từ chối; khoá tới khi seed lại (Q10).
- Thông báo email không tồn tại và email có thật sai mật khẩu giống hệt từng chữ, API cùng mã và body (Q13); từ lần sai thứ 3 trở đi phản hồi vẫn giống hệt giữa hai loại email (Q18).
- Bộ đếm sai: đăng nhập đúng đặt lại bộ đếm; mỗi request sai gửi tới server tính 1 lần (Q11).

## Quan sát thực tế (từ khám phá)
- **S-01**: script Playwright ở thư mục nháp; request tới host ngoài `127.0.0.1` bị chặn.
- **S-02**: spec tạm dùng fixture có guard của đồ án và lệnh `curl` tới API; dữ liệu được seed lại trước mỗi lượt thử khoá.

| # | Thao tác | Kết quả quan sát | Ghi chú |
|---|---|---|---|
| O-01 | Mở `http://127.0.0.1:4200/#/auth/login` | Trang đăng nhập hiện form; định tuyến dạng hash (`/#/...`); tiêu đề "Practice Software Testing - Toolshop - v5.0 with bugs"; `lang=en` | Đường dẫn trang đăng nhập đã biết |
| O-02 | Đọc cấu trúc form | `data-test`: `email` (text), `password` (password, có nút mắt), `login-submit`, `register-link`, `forgot-password-link`; thông báo `notification-bar` | `testIdAttribute=data-test` đúng |
| O-03 | Mở trang và bấm Login với dữ liệu giả | UI gọi `GET http://localhost:8091/users/me` (2 lần) và `POST http://localhost:8091/users/login`; host `localhost` ngoài danh sách đích nên guard chặn | Bị chặn, không gửi; không quan sát được kết quả đăng nhập; Q9 |
| O-04 | Mở trang | Gọi thêm GET `https://cdnjs.cloudflare.com/.../font-awesome/.../all.min.css` (bên thứ ba) | Bị chặn: bên thứ ba, ngoài danh sách đích; Q14 |
| O-05 | Bấm Login khi trống; email `not-an-email`; email hợp lệ + mật khẩu trống; email trống + mật khẩu; (API bị chặn) | Không thấy thông báo nào trong form | Không phân biệt được "kiểm tra phía client không có" hay "thông báo đến từ API đã bị chặn" (lúc đó Q9 chưa có câu trả lời); 2 lần chạy cùng kết quả. Đã thay bằng O-07, O-08 (S-02); O-05 không là bằng chứng |
| O-06 | Mở `/#/account` khi chưa đăng nhập | Chuyển về `/#/auth/login` | Đúng mong đợi kiểm soát truy cập |
| O-07 | Bấm Login khi cả hai ô trống | Chỉ hiện "Invalid email or password"; không có thông báo bắt buộc ở ô nào; API trả 401 `{"error":"Unauthorized"}` cho body rỗng | Lệch AC-2 |
| O-08 | Nhập email `abc`, rời ô, bấm Login | Ô email vẫn hợp lệ (`ng-valid`), không có thông báo sai định dạng; request đăng nhập vẫn gửi, trả 401; hiện "Invalid email or password" | Lệch AC-3 |
| O-09 | Email không tồn tại; email customer2 với mật khẩu sai | Cả hai: 401 `{"error":"Unauthorized"}` và "Invalid email or password", giống hệt từng chữ | Đúng AC-4, AC-6 |
| O-10 | customer2 sai mật khẩu 3 lần qua UI rồi đăng nhập đúng; sau khi seed lại, sai 6 lần qua API rồi đăng nhập đúng | Lần đúng luôn trả 200 và vào `/#/account`; không có thông báo khoá ở bất kỳ lần nào | Lệch AC-5: không khoá |
| O-11 | Đăng nhập đúng (customer2, customer) | Chuyển tới `/#/account`; API trả `access_token` kiểu bearer | Đúng AC-1 |
| O-12 | Đọc response đăng nhập | `expires_in` = 15600000 giây (khoảng 180 ngày) | Ghi nhận, ngoài phạm vi (IMP-03) |
| O-13 | Mọi trường hợp sai | Thông báo lỗi duy nhất đã quan sát: "Invalid email or password" (`data-test=login-error`) | Hành vi hiện tại, không là rule hay oracle (chuyển từ Business Rules); oracle theo Q12 |

Số request tới đích:

- S-01: khoảng 930, khám phá trước khi có ngân sách.
- S-02: khoảng 160 (cách đếm ở mục "Phiên khám phá"), trong ngân sách khám phá 300 request mỗi phiên.
- Cả hai phiên được chấp nhận hồi tố (`intake.md`, Chốt HITL #0 bổ sung 1).

## Dependencies
- API `127.0.0.1:8091`, UI gọi `localhost:8091` (cùng máy, cùng cổng; guard coi là một đích).
- Lệnh seed của Toolshop để đặt lại trạng thái khoá tài khoản.

## Phạm vi test
- Trong phạm vi: AC-1 đến AC-7, kiểm soát truy cập trang tài khoản.
- Ngoài phạm vi: đăng ký, quên mật khẩu, vai admin, thanh toán, bảo mật chuyên sâu, tài nguyên bên thứ ba.

## Ma trận tài khoản × trang × thao tác
| Tài khoản | Đăng nhập đúng | Đăng nhập sai | Khoá (3 lần sai) | Truy cập trang tài khoản |
|---|---|---|---|---|
| Chưa đăng nhập | – | TVP-002 → 007 | – | TVP-016, 017 |
| customer | TVP-001, 018, 026, 028 | TVP-027 | không dùng (khoá chỉ customer2) | TVP-018, 026 |
| customer2 | TVP-010, 013 | TVP-008, 009 | TVP-011, 012, 024, 025 | TVP-012 (sau khoá) |
| admin | ngoài phạm vi (TVP-029) | ngoài phạm vi | ngoài phạm vi | ngoài phạm vi |

## Review checklist
- [x] Chức năng mô tả đủ: ⚠️ AC-5 không nói thời gian khoá và cách mở khoá (Q10)
- [x] AC đo lường được: ⚠️ AC-2, AC-3 không có câu chữ chuẩn; oracle là "có thông báo nêu đúng lỗi" (Q12)
- [x] Validation và error handling: ✅ có AC-2 đến AC-4
- [x] Ràng buộc kỹ thuật: ✅ host `localhost` cùng cổng được guard chấp nhận (Q9 đã đóng)
- [x] Dependency: ✅ liệt kê
- [x] Edge cases: ⚠️ thiếu bộ đếm khi đăng nhập đúng xen giữa (Q11)
- [x] Câu hỏi blocking: ✅ Q9 đã đóng; Q10 đã trả lời ở HITL #1, gồm oracle của thông báo khoá và hành vi sau khoá (thời gian khoá, cách mở khoá là câu hỏi cho PO trong report BUG-01)

## Phiên khám phá
### S-01: Quan sát màn hình đăng nhập và thông báo lỗi
- **Phạm vi**: `/#/auth/login`, UI cục bộ; không gửi POST đăng nhập
- **Ngoài phạm vi**: khoá tài khoản thật (cần câu trả lời Q9)
- **Thời gian**: 30 phút
- **Kỹ thuật kèm**: đoán lỗi

| Bước đã làm | Quan sát (O-xx) | Biến thể đã thử | Loại |
|---|---|---|---|
| mở trang, đọc cấu trúc | O-01, O-02 | 2 lần | bình thường |
| gửi form với đầu vào sai | O-03, O-05 | trống, sai định dạng, trống một ô | câu hỏi (Q9, Q12) |
| mở `/#/account` chưa đăng nhập | O-06 | 1 lần | bình thường |

**Debrief S-01**:

- Đã phủ: cấu trúc form và kiểm soát truy cập.
- Chưa phủ: thông báo thật, đăng nhập, khoá.
- Rủi ro mới: UI dùng host `localhost`.
- Câu hỏi phát sinh: Q9 đến Q16. Phiên S-02 chạy sau khi Q9 có câu trả lời.

### S-02: Thông báo lỗi thật và hành vi khoá
- **Phạm vi**: `/#/auth/login` và `POST /users/login`, tài khoản customer2
- **Ngoài phạm vi**: đăng ký, quên mật khẩu
- **Thời gian**: 20 phút
- **Kỹ thuật kèm**: đoán lỗi, phân tích giá trị biên

| Bước đã làm | Quan sát (O-xx) | Biến thể đã thử | Loại |
|---|---|---|---|
| bấm Login khi trống | O-07 | cả hai ô trống | bug (BUG-02) |
| email sai định dạng | O-08 | `abc` | bug (BUG-03) |
| email lạ, email thật sai mật khẩu | O-09 | 2 trường hợp | bình thường |
| sai liên tiếp rồi đăng nhập đúng | O-10 | 3 lần qua UI, 6 lần qua API | bug (BUG-01) |
| đăng nhập đúng | O-11, O-12 | customer, customer2 | bình thường |

**Debrief S-02**:

- Đã phủ: AC-1 đến AC-7.
- Ba hành vi lệch AC ghi ở `known-issues.md`.
- Q10 → Q18 đã trả lời ở HITL #1 (2026-12-16).

**Lệnh đã chạy và cách đếm request của S-02**:
- API, bằng `curl` từ cùng máy tới `http://127.0.0.1:8091/users/login`, ngoài guard và `requestCounter`: sau `php artisan migrate:fresh --seed`, 6 POST với customer2 + mật khẩu sai (mỗi lần 401 `{"error":"Unauthorized"}`), 1 POST với mật khẩu đúng (200), 1 POST với body `{}` (401, cùng body), 1 POST với email `abc` (401, cùng body): 9 request.
- Playwright: 83 request từ trang (thao tác UI) + 1 request API qua fixture `request` có guard + 66 request từ trang (thăm dò kiểm tra ô nhập); số này tính tới guard, không tính `curl`.
- Tổng: 83 + 66 request từ trang, 1 qua fixture, 9 `curl` = 159, tức "khoảng 160".
- Số request tới API: 10 (9 `curl` + 1 qua fixture).
- Sau S-02, các lệnh gọi API khi khám phá đi qua `guardRequest()` để được guard kiểm và được đếm.

**Biến thể không thử trong S-02**: TVP-003 (chỉ trống email), TVP-004 (chỉ trống mật khẩu), TVP-006 (các biến thể sai định dạng email). Phiên khám phá không khẳng định kết quả nào cho chúng; các biến thể này được kiểm ở lần chạy chính thức (TC-010, TC-011, TC-013, xem `triage.md`).

## Lịch sử thay đổi

| Ngày | Thay đổi |
|---|---|
| 2026-12-16 | Tạo file sau phiên S-01; cập nhật sau phiên S-02 và HITL #1 |
| 2026-12-16 | Sau review bước test-design: thêm cách đếm request của S-02 (phát hiện D6; con số "11 tới API" cũ sửa thành 10) và ghi rõ biến thể chưa thử (phát hiện B5) |
| 2026-12-17 | Viết lại cho dễ đọc: thêm khối số liệu đầu file; tách nhãn phiên khám phá và debrief thành danh sách; ghi biến thể chưa thử đã được kiểm ở lần chạy chính thức |
