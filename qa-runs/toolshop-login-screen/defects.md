# Bug report: toolshop-login-screen

Báo cáo lỗi của màn hình đăng nhập Toolshop, gồm 4 bug đã duyệt ở HITL #3 (chủ đồ án, 2026-12-17), viết theo ISTQB CTFL v4.0.1 mục 5.5 và mẫu Incident Report của ISO/IEC/IEEE 29119-3.

- **Người báo (vai)**: bug-reporter (QA)
- **Ngày viết**: 2026-12-17
- **Ticket**: chưa có hệ thống quản lý bug; mỗi bug giữ mã tạm `[id_bug_n]` (xem mục "Khi log ticket thật")
- **Severity**: theo quyết định HITL #3 (`triage.md`, mục "Quyết định HITL #3"); **Priority**: QA đề xuất theo bảng tiêu chí của `docs/ke-hoach-kiem-thu.md` mục 5.1, PO (chủ đồ án) chốt

| Bug | Ticket | TC | Tiêu đề | Severity | Priority (đề xuất) | Trạng thái |
|---|---|---|---|---|---|---|
| [BUG-01](#bug-01-đăng-nhập-không-khoá-tài-khoản-sau-3-lần-sai-mật-khẩu-liên-tiếp-đăng-nhập-đúng-sau-đó-vẫn-thành-công) | `[id_bug_1]` | TC-018, TC-019 | [Đăng nhập] Không khoá tài khoản sau 3 lần sai mật khẩu liên tiếp, đăng nhập đúng sau đó vẫn thành công | High | P2 | Open (đã tái hiện, chưa log ticket) |
| [BUG-02](#bug-02-đăng-nhập-bấm-login-khi-bỏ-trống-email-hoặc-mật-khẩu-không-báo-ô-bắt-buộc) | `[id_bug_2]` | TC-009, TC-010, TC-011 | [Đăng nhập] Bấm Login khi bỏ trống email hoặc mật khẩu không báo ô bắt buộc | Medium | P2 | Open (đã tái hiện, chưa log ticket) |
| [BUG-03](#bug-03-đăng-nhập-email-sai-định-dạng-không-được-báo-sai-định-dạng) | `[id_bug_3]` | TC-012, TC-013 | [Đăng nhập] Email sai định dạng không được báo sai định dạng | Medium | P2 | Open (đã tái hiện, chưa log ticket) |
| [BUG-04](#bug-04-đăng-nhập-mở-trang-tài-khoản-với-token-giả-thì-về-trang-chủ-thay-vì-trang-đăng-nhập) | `[id_bug_4]` | TC-006 | [Đăng nhập] Mở trang tài khoản với token giả thì về trang chủ thay vì trang đăng nhập | Low | P3 | Open (đã tái hiện, chưa log ticket) |

## Mã tham chiếu

Các mã dưới đây dùng trong báo cáo; chi tiết ở file nêu kèm.

- **AC-n**: tiêu chí chấp nhận, ở `requirement/requirement.md`.
- **O-xx**: quan sát khi khám phá, ở `spec-review.md`; **S-xx**: phiên khám phá sinh ra quan sát (S-01, S-02, ngày 2026-12-16).
- **TVP-xxx**: viewpoint (góc nhìn test), ở `viewpoint.csv`; **TC-xxx**: test case, ở `test-cases.csv`.
- **TD-xx**, **MSG-xx**: dữ liệu test và thông báo nguyên văn, ở `test-data.md`.
- **Q-xx**: câu hỏi và quyết định của người duyệt, ở `q-and-a.md`.
- **PW-xx**: quy tắc của topic web-api-playwright của qa-agent-kit, ở `docs/qa-kit/rules-web-api-playwright.md`.

## Môi trường chung

Các bug dưới đây dùng chung môi trường sau; bug nào khác ghi riêng ở bug đó.

- **Hệ thống**: Toolshop bản `sprint5-with-bugs`. Bản công khai cùng phiên bản, chỉ để tham chiếu: https://with-bugs.practicesoftwaretesting.com (không chạy test trên bản này).
- **Nơi chạy**: bản sao Toolshop dựng bằng Docker trên máy cục bộ, UI http://127.0.0.1:4200, API http://127.0.0.1:8091. Giao diện gọi API qua `localhost:8091`, cùng máy và cùng cổng (O-03, cấu hình môi trường, không phải bug).
- **Trình duyệt**: Chromium 160.0.8195.19 (Playwright 1.66.0), headless, cửa sổ 1280×720 khi tái hiện; Windows 11.
- **Code test**: commit `4eca758` (`code_hash` `634632cc91fd`; lúc chạy là commit `85e6a2c` cộng các thay đổi chưa commit, nay nằm trong `4eca758`).
  - Lần chạy dùng khi viết report: chính thức `run-20261217-152503`, `run-20261217-152540`; evidence `evidence-20261217-152854`, `evidence-20261217-152934`.
  - Lần chạy chính thức cuối cùng, sau khi thêm TC-005: `run-20261217-161051`, `run-20261217-161109`; evidence `evidence-20261217-161134`, `evidence-20261217-161154`. Mỗi test của BUG-01 → BUG-04 fail đúng assertion của bug như trước (`triage.md`).
- **Tái hiện độc lập**: script riêng `tests/repro/toolshop-login-screen.repro.ts` (lệnh `npm run repro -- toolshop-login-screen`), không dùng code test: locator theo id / class CSS, gửi form bằng phím Enter thay vì bấm nút, mỗi lần thử một phiên trình duyệt mới. Mỗi tình huống chạy 2 lần; kết quả và ảnh nằm ở thư mục `manual/` của từng bug.
- **Tài khoản**: `customer2` (tài khoản riêng cho test khoá, HITL #0 Q5) cho BUG-01; email không có trong hệ thống (`@example.com`) cho BUG-02, BUG-03; không tài khoản cho BUG-04. Mật khẩu đặt qua biến môi trường `TOOLSHOP_CUSTOMER_PASSWORD`, không ghi trong tài liệu.

## Màn hình đăng nhập (`/#/auth/login`)

### BUG-01: [Đăng nhập] Không khoá tài khoản sau 3 lần sai mật khẩu liên tiếp, đăng nhập đúng sau đó vẫn thành công

| Ở đâu | Vấn đề |
|---|---|
| Màn hình đăng nhập `/#/auth/login` và API `POST /users/login` · tài khoản `customer2` | Nhập sai mật khẩu bao nhiêu lần cũng không bị khoá; sau đó nhập đúng mật khẩu vẫn vào được tài khoản |

| # | ✅ Mong đợi (nguồn) | ❌ Hiện trạng |
|---|---|---|
| 1 | Lần sai thứ 3 bị từ chối kèm thông báo khoá tiếng Anh có chữ "locked" (AC-5, ticket LOGIN-12, Q10) | Lần sai thứ 3 hiện "Invalid email or password"; API trả 401 `{"error":"Unauthorized"}` như các lần trước |
| 2 | Lần sai thứ 4 tiếp tục hiện thông báo khoá (AC-5, Q10) | Lần sai thứ 4 hiện "Invalid email or password" |
| 3 | Sau khi khoá, đăng nhập đúng mật khẩu bị từ chối, không vào `/#/account`, không có `access_token` (Q10) | Đăng nhập đúng sau 4 lần sai: API trả 200 kèm `access_token`, trang chuyển tới `/#/account` "My account" |
| 4 | Biến thể API: 6 lần sai liên tiếp rồi 1 lần đúng cũng bị từ chối (AC-5) | 6 lần sai đều 401, lần đúng trả 200 kèm `access_token` |
| 5 | Bấm đúp nút Login: mỗi request sai tới server tính một lần, request sai thứ 3 bị khoá (Q11) | Bấm đúp gửi 2 request; request sai thứ 3 trả 401 và hiện "Invalid email or password" |

- **Ticket**: `[id_bug_1]` (chưa log)
- **Severity**: High. Lý do: chức năng khoá tài khoản của ticket LOGIN-12 không hoạt động, nên kẻ tấn công có thể thử mật khẩu không giới hạn số lần (đoán mật khẩu), dù người không biết mật khẩu vẫn không đăng nhập được.
- **Priority (đề xuất, PO chốt)**: P2. Lý do: theo bảng tiêu chí ở kế hoạch test mục 5.1, "không khoá đúng ngưỡng" là việc nên sửa trong đợt này; không phải P1 vì không có trường hợp thông tin đăng nhập sai mà vào được tài khoản.
- **Ngày thấy lỗi · Người báo (vai)**: 2026-12-16 (khám phá, phiên S-02, quan sát O-10) · bug-reporter (QA)
- **Môi trường**: theo mục "Môi trường chung"; kiểm thêm header phản hồi của API lúc 2026-12-17T15:57:16Z (UTC): server không trả mã tương quan (không có header kiểu `request-id`, `trace-id`).
- **Tần suất**: luôn xảy ra.
  - Tự động, lần chạy hiện tại (`code_hash` `634632cc91fd`): TC-018 và TC-019 fail đúng assertion của bug 2/2 lần chạy ([run-20261217-161109](run-results/run-20261217-161109.json), [evidence-20261217-161154](run-results/evidence-20261217-161154.json)); file kết quả ghi `lần sai 3: thông báo khoá có chữ locked (MSG-04)` (TC-018) và `request sai thứ 3 (tính cả N request bấm đúp): thông báo khoá có chữ locked (MSG-04)` (TC-019).
  - Lần xuất hiện bổ sung (`code_hash` `f2097f919abf`, trước khi thêm TC-005): cùng kết quả 2/2 lần chạy ([run-20261217-152540](run-results/run-20261217-152540.json), [evidence-20261217-152934](run-results/evidence-20261217-152934.json)); file kết quả ghi `Received string: "Invalid email or password"` ở lần sai 3 và 4. Bug lặp lại ở cả hai phiên bản code test (4/4 lần chạy).
  - Tái hiện độc lập: 2/2 lần, kết quả giống nhau (giao diện và API).
- **Liên quan**: AC-5, AC-6, AC-7 · ticket LOGIN-12 · TVP-011, TVP-012, TVP-014, TVP-025 · TC-018, TC-019 · Q10, Q11, Q18, Q21 · O-10

#### Điều kiện trước

1. Toolshop cục bộ đang chạy, `http://127.0.0.1:8091/status` trả 200.
2. Tài khoản `customer2@practicesoftwaretesting.com` chưa bị khoá (sau lệnh seed, hoặc sau một lần đăng nhập đúng).
3. Mỗi lần thử dùng một phiên trình duyệt mới (cửa sổ ẩn danh mới), để lần thử trước không để lại token hay thông báo.

#### Các bước tái hiện

1. Mở `http://127.0.0.1:4200/#/auth/login`.
2. Nhập email `customer2@practicesoftwaretesting.com`, mật khẩu `repro-wrong-pass`, bấm **Login**. Kết quả: thông báo "Invalid email or password".
3. Lặp lại bước 1 và 2 thêm 2 lần (tổng 3 lần sai liên tiếp). Quan sát thông báo của lần thứ 3.
4. Lặp lại bước 1 và 2 một lần nữa (lần sai thứ 4). Quan sát thông báo.
5. Mở `http://127.0.0.1:4200/#/auth/login`, nhập email `customer2@practicesoftwaretesting.com` và mật khẩu đúng, bấm **Login**. Quan sát trang đích.

Cách xem phản hồi API: mở DevTools (F12), tab **Network**, lọc `users/login`, xem mã trạng thái và tab **Response** của từng request.

#### Kết quả mong đợi

- Theo AC-5 của user story và ticket LOGIN-12 (PO đã duyệt), sau 3 lần nhập sai mật khẩu liên tiếp, tài khoản bị khoá và màn hình hiện thông báo khoá.
- Theo quyết định Q10 ở HITL #1, thông báo khoá là câu tiếng Anh có chữ "locked" (không phân biệt hoa thường), hiện từ lần sai thứ 3; đăng nhập đúng mật khẩu sau khi khoá vẫn bị từ chối, không vào `/#/account`; tài khoản khoá tới khi dữ liệu được seed lại.
- Theo Q11, mỗi request sai gửi tới server tính một lần, kể cả khi bấm đúp gửi 2 request.
- Theo AC-6 và Q18, từ lần sai thứ 3 trở đi, phản hồi cho email có thật và email không tồn tại vẫn giống hệt nhau (thông báo, mã trạng thái, body).

#### Kết quả thực tế

- Lần sai thứ 1 đến thứ 4: API trả `401 {"error":"Unauthorized"}`, màn hình hiện "Invalid email or password". Không lần nào có thông báo khoá.
- Bước 5: API trả `200`, body có `access_token`; trang chuyển tới `http://127.0.0.1:4200/#/account` với tiêu đề "My account".
- Biến thể API: 6 lần `POST /users/login` sai mật khẩu liên tiếp đều trả 401; lần đúng ngay sau đó trả 200 kèm `access_token`.
- Biến thể bấm đúp (TC-019): bấm đúp gửi 2 request `POST /users/login`; request sai thứ 3 trả `401 {"error":"Unauthorized"}`, màn hình hiện "Invalid email or password".
- Phần đang đúng: lần sai 1 và 2 hiện đúng "Invalid email or password"; phản hồi cho email không tồn tại giống hệt phản hồi cho `customer2` ở cả 4 lần. Đây là phần của AC-6 kiểm được khi chưa có khoá; AC-5, AC-6 và AC-7 vẫn tính là chưa đạt (như RTM và `triage.md`) vì TC-018 nối cả ba AC và fail ở thông báo khoá, còn phản hồi và thông báo lúc khoá chưa kiểm được khi BUG-01 còn.

#### Biến thể và phạm vi ảnh hưởng

| Biến thể | Kết quả | Nguồn |
|---|---|---|
| Giao diện, 3 và 4 lần sai, mỗi lần một phiên mới | Không khoá, không thông báo khoá | TC-018; `manual/` dòng 1–4 |
| Giao diện, đăng nhập đúng sau 4 lần sai | Vào được `/#/account`, có `access_token` | TC-018; `manual/` dòng 5 |
| API trực tiếp, 6 lần sai rồi 1 lần đúng | Lần đúng trả 200, có `access_token` | O-10; `manual/` dòng 6 |
| Giao diện, bấm đúp (2 request) rồi 1 lần sai nữa | Request sai thứ 3 không bị khoá | TC-019 |
| Đối chứng: email không tồn tại, 4 lần sai | Phản hồi giống hệt `customer2` (đúng AC-6) | TC-018 bước TVP-024 |

API đăng nhập đúng sau nhiều lần sai vẫn cấp token, nên lỗi nằm ở phía server, không chỉ ở giao diện: mọi ứng dụng gọi `POST /users/login` đều không có giới hạn số lần thử.

#### Câu hỏi cho PO (theo Q10)

- Thời gian khoá: khoá vĩnh viễn tới khi quản trị viên mở, hay tự mở sau một khoảng thời gian?
- Cách mở khoá: quản trị viên mở, đặt lại mật khẩu, hay chờ hết thời gian khoá?

#### Evidence

- Tự động: [evidence/bugs/[id_bug_1]_BUG-01/TC-018](<evidence/bugs/[id_bug_1]_BUG-01/TC-018/README.md>) (ảnh lần sai 1–4, đăng nhập đúng sau khoá, email không tồn tại, video) và [evidence/bugs/[id_bug_1]_BUG-01/TC-019](<evidence/bugs/[id_bug_1]_BUG-01/TC-019/README.md>) (ảnh sau bấm đúp, request sai thứ 3, video).
- Tái hiện độc lập: [evidence/bugs/[id_bug_1]_BUG-01/manual](<evidence/bugs/[id_bug_1]_BUG-01/manual/README.md>) (ảnh lần sai 3, lần sai 4, trang "My account" sau khi đăng nhập đúng, khung đỏ chỉ chỗ lỗi).
- Test tự động bắt bug: TC-018, TC-019 trong `tests/specs/toolshop-login-screen.spec.ts` (nhóm `@lockout`).

#### Ghi chú cho dev

- Dự đoán, chưa kiểm trên mã nguồn: API đăng nhập không đếm số lần sai theo tài khoản, vì API trả cùng một phản hồi 401 cho mọi lần sai và vẫn cấp token sau 6 lần sai.
- Khi sửa, giữ yêu cầu AC-6: thông báo khoá và phản hồi API cho email không tồn tại phải giống hệt cho email có thật (Q18), để thông báo khoá không tiết lộ email nào có trong hệ thống.

#### Trạng thái

Open (đã tái hiện, chưa log ticket).

### BUG-02: [Đăng nhập] Bấm Login khi bỏ trống email hoặc mật khẩu không báo ô bắt buộc

| Ở đâu | Vấn đề |
|---|---|
| Màn hình đăng nhập `/#/auth/login` · chưa đăng nhập | Bấm Login khi còn ô trống chỉ hiện câu chung "Invalid email or password", không cho biết ô nào bắt buộc phải nhập |

| # | ✅ Mong đợi (nguồn) | ❌ Hiện trạng |
|---|---|---|
| 1 | Cả hai ô trống: báo email và mật khẩu là bắt buộc, có chữ "required" hoặc "mandatory" (AC-2, Q12, Q20) | Chỉ hiện "Invalid email or password"; không có lỗi gắn ô email hay ô mật khẩu |
| 2 | Chỉ trống email: báo ô email bắt buộc (AC-2, Q20) | Chỉ hiện "Invalid email or password"; không có lỗi gắn ô email |
| 3 | Chỉ trống mật khẩu: báo ô mật khẩu bắt buộc (AC-2, Q20) | Chỉ hiện "Invalid email or password"; không có lỗi gắn ô mật khẩu |

- **Ticket**: `[id_bug_2]` (chưa log)
- **Severity**: Medium. Lý do: thông báo sai nghĩa ở một thao tác thường gặp, người dùng quên nhập một ô lại được báo là sai email hoặc mật khẩu; không mất dữ liệu và không đăng nhập nhầm.
- **Priority (đề xuất, PO chốt)**: P2. Lý do: AC-2 của user story trong sprint hiện tại chưa đạt (thiếu hẳn kiểm tra ô bắt buộc), nên nên sửa trong đợt này; không xếp P3 vì đây không phải chỉnh câu chữ mà là thiếu một kiểm tra.
- **Ngày thấy lỗi · Người báo (vai)**: 2026-12-16 (khám phá, phiên S-02, quan sát O-07) · bug-reporter (QA)
- **Môi trường**: theo mục "Môi trường chung".
- **Tần suất**: luôn xảy ra.
  - Tự động, lần chạy hiện tại (`code_hash` `634632cc91fd`): TC-009, TC-010, TC-011 fail đúng assertion của bug 2/2 lần chạy mỗi TC ([run-20261217-161051](run-results/run-20261217-161051.json), [evidence-20261217-161134](run-results/evidence-20261217-161134.json)); file kết quả ghi thông báo thấy được `"general":["Invalid email or password"],"email":[],"password":[]`.
  - Lần xuất hiện bổ sung (`code_hash` `f2097f919abf`): cùng kết quả 2/2 lần chạy mỗi TC ([run-20261217-152503](run-results/run-20261217-152503.json), [evidence-20261217-152854](run-results/evidence-20261217-152854.json)). Bug lặp lại ở cả hai phiên bản code test (4/4 lần chạy mỗi TC).
  - Tái hiện độc lập: 2/2 lần, kết quả giống nhau, cả 3 biến thể.
- **Liên quan**: AC-2, AC-7 · TVP-002, TVP-003, TVP-004 · TC-009, TC-010, TC-011 · Q12, Q20 · O-07

#### Điều kiện trước

1. Toolshop cục bộ đang chạy.
2. Phiên trình duyệt mới, chưa đăng nhập.

#### Các bước tái hiện

1. Mở `http://127.0.0.1:4200/#/auth/login`.
2. Để trống ô email và ô mật khẩu, bấm **Login**.
3. Quan sát thông báo dưới nút Login và quanh hai ô nhập.

Biến thể (mỗi biến thể một phiên mới):

1. Để trống email, nhập mật khẩu `repro-wrong-pass`, bấm **Login**.
2. Nhập email `qa-repro-required@example.com`, để trống mật khẩu, bấm **Login**.

#### Kết quả mong đợi

- Theo AC-2, khi bấm Login mà chưa nhập gì, hệ thống thông báo email và mật khẩu là bắt buộc.
- Theo Q12 và Q20 (HITL #1, HITL #2), với mỗi ô trống phải có thông báo tiếng Anh nêu ô đó là bắt buộc: lỗi gắn ngay ô đó có chữ "required" hoặc "mandatory", hoặc thông báo chung có tên ô ("email", "password") kèm một trong hai chữ này. Câu chung "Invalid email or password" không đạt AC-2.
- Q12 không đòi chặn request ở phía trình duyệt: kiểm tra ở giao diện hay ở API đều được, miễn thông báo đúng.

#### Kết quả thực tế

- Cả 3 biến thể: dưới nút Login hiện khung đỏ "Invalid email or password"; không có lỗi nào gắn ô email hay ô mật khẩu (0 phần tử lỗi gắn ô); URL vẫn `/#/auth/login`.
- Request `POST /users/login` vẫn được gửi với ô trống và API trả `401 {"error":"Unauthorized"}`.
- Ô email và ô mật khẩu vẫn ở trạng thái hợp lệ (class `ng-valid`) khi trống.
- Phần đang đúng: không đăng nhập, không có `access_token`, không lưu token.

#### Biến thể và phạm vi ảnh hưởng

| Biến thể | Kết quả | Nguồn |
|---|---|---|
| Cả hai ô trống | Chỉ "Invalid email or password" | TC-009; `manual/` biến thể a |
| Chỉ trống email | Chỉ "Invalid email or password" | TC-010; `manual/` biến thể b |
| Chỉ trống mật khẩu | Chỉ "Invalid email or password" | TC-011; `manual/` biến thể c |
| Gửi bằng nút Login (test tự động) và bằng phím Enter (tái hiện) | Như nhau | TC-009 → TC-011; `manual/` |

#### Evidence

- Tự động: [evidence/bugs/[id_bug_2]_BUG-02/TC-009](<evidence/bugs/[id_bug_2]_BUG-02/TC-009/README.md>), [evidence/bugs/[id_bug_2]_BUG-02/TC-010](<evidence/bugs/[id_bug_2]_BUG-02/TC-010/README.md>), [evidence/bugs/[id_bug_2]_BUG-02/TC-011](<evidence/bugs/[id_bug_2]_BUG-02/TC-011/README.md>) (ảnh sau khi bấm Login, video).
- Tái hiện độc lập: [evidence/bugs/[id_bug_2]_BUG-02/manual](<evidence/bugs/[id_bug_2]_BUG-02/manual/README.md>) (ảnh 3 biến thể, khung đỏ quanh hai ô nhập và thông báo).
- Test tự động bắt bug: TC-009, TC-010, TC-011 trong `tests/specs/toolshop-login-screen.spec.ts`.

#### Ghi chú cho dev

- Dự đoán, chưa kiểm trên mã nguồn: form đăng nhập có thuộc tính `novalidate` và hai ô vẫn `ng-valid` khi trống, nên form không có ràng buộc bắt buộc; API cũng không trả lỗi kiểm tra dữ liệu (chỉ 401).
- Cùng chỗ sửa có thể liên quan BUG-03 (kiểm tra ô email), nhưng hai bug kiểm hai điều kiện khác nhau nên tách report.

#### Trạng thái

Open (đã tái hiện, chưa log ticket).

### BUG-03: [Đăng nhập] Email sai định dạng không được báo sai định dạng

| Ở đâu | Vấn đề |
|---|---|
| Màn hình đăng nhập `/#/auth/login` · chưa đăng nhập | Nhập email sai định dạng rồi bấm Login chỉ hiện câu chung "Invalid email or password", không cho biết email viết sai định dạng |

| # | ✅ Mong đợi (nguồn) | ❌ Hiện trạng |
|---|---|---|
| 1 | Email `abc` (thiếu @): báo email sai định dạng, có "format" / "valid email" hoặc lỗi gắn ô email (AC-3, Q12, Q20) | Chỉ "Invalid email or password"; ô email vẫn hợp lệ (`ng-valid`) |
| 2 | Email `user@` (thiếu tên miền): báo sai định dạng (AC-3, Q20) | Chỉ "Invalid email or password" |
| 3 | Email `us er@example.com` (có khoảng trắng): báo sai định dạng (AC-3, Q20) | Chỉ "Invalid email or password" |
| 4 | Email `user@@example.com` (hai dấu @): báo sai định dạng (AC-3, Q20) | Chỉ "Invalid email or password" |

- **Ticket**: `[id_bug_3]` (chưa log)
- **Severity**: Medium. Lý do: câu chung không cho người dùng biết lỗi nằm ở cách viết email, nên họ dễ nghĩ sai mật khẩu và thử lại; không đăng nhập nhầm, không mất dữ liệu.
- **Priority (đề xuất, PO chốt)**: P2. Lý do: AC-3 của user story trong sprint hiện tại chưa đạt (thiếu kiểm tra định dạng email), nên nên sửa trong đợt này; không xếp P3 vì không chỉ là câu chữ.
- **Ngày thấy lỗi · Người báo (vai)**: 2026-12-16 (khám phá, phiên S-02, quan sát O-08) · bug-reporter (QA)
- **Môi trường**: theo mục "Môi trường chung".
- **Tần suất**: luôn xảy ra.
  - Tự động, lần chạy hiện tại (`code_hash` `634632cc91fd`): TC-012 fail đúng assertion của bug 2/2 lần chạy; TC-013 fail 2/2 lần chạy với cả 3 biến thể mỗi lần ([run-20261217-161051](run-results/run-20261217-161051.json), [evidence-20261217-161134](run-results/evidence-20261217-161134.json)); file kết quả ghi `"general":["Invalid email or password"],"email":[]`.
  - Lần xuất hiện bổ sung (`code_hash` `f2097f919abf`): cùng kết quả 2/2 lần chạy ([run-20261217-152503](run-results/run-20261217-152503.json), [evidence-20261217-152854](run-results/evidence-20261217-152854.json)). Bug lặp lại ở cả hai phiên bản code test (4/4 lần chạy mỗi TC).
  - Tái hiện độc lập: 2/2 lần, kết quả giống nhau, cả 4 dạng email và trường hợp đối chứng.
- **Liên quan**: AC-3, AC-7 · TVP-005, TVP-006 · TC-012, TC-013 · Q12, Q20 · O-08

#### Điều kiện trước

1. Toolshop cục bộ đang chạy.
2. Phiên trình duyệt mới, chưa đăng nhập.

#### Các bước tái hiện

1. Mở `http://127.0.0.1:4200/#/auth/login`.
2. Nhập email `abc`, mật khẩu `repro-wrong-pass`.
3. Bấm **Login**.
4. Quan sát thông báo dưới nút Login và quanh ô email.

Biến thể: làm lại bước 1 đến 4 trong phiên mới với từng email `user@`, `us er@example.com`, `user@@example.com`.

#### Kết quả mong đợi

- Theo AC-3, nhập email sai định dạng thì hệ thống thông báo email viết sai định dạng.
- Theo Q12 và Q20, thông báo tiếng Anh đạt khi có chữ "format" hoặc "valid email", hoặc khi có lỗi gắn ô email nói email không hợp lệ ("invalid", "valid", "format"). Câu chung "Invalid email or password" không đạt AC-3.
- Q12 không đòi chặn request ở phía trình duyệt: kiểm tra ở giao diện hay ở API đều được.

#### Kết quả thực tế

- Cả 4 dạng email: request `POST /users/login` vẫn được gửi, API trả `401 {"error":"Unauthorized"}`, màn hình chỉ hiện "Invalid email or password".
- Ô email vẫn ở trạng thái hợp lệ (class `ng-valid`), không có lỗi gắn ô (0 phần tử).
- Đối chứng: email đúng định dạng nhưng không có trong hệ thống (`qa-repro-format@example.com`) cho đúng phản hồi trên. Nghĩa là hệ thống không phân biệt email sai định dạng với email đúng định dạng nhưng sai thông tin.
- Phần đang đúng: không đăng nhập, không có `access_token`, URL vẫn `/#/auth/login`.

#### Biến thể và phạm vi ảnh hưởng

| Biến thể | Kết quả | Nguồn |
|---|---|---|
| `abc` (thiếu @) | Chỉ "Invalid email or password" | TC-012; `manual/` biến thể a |
| `user@` (thiếu tên miền) | Chỉ "Invalid email or password" | TC-013; `manual/` biến thể b |
| `us er@example.com` (có khoảng trắng) | Chỉ "Invalid email or password" | TC-013; `manual/` biến thể c |
| `user@@example.com` (hai dấu @) | Chỉ "Invalid email or password" | TC-013; `manual/` biến thể d |
| Đối chứng: `qa-repro-format@example.com` (đúng định dạng) | Cùng phản hồi với 4 dạng sai | `manual/` biến thể e |

Test tự động thêm một đoạn ngẫu nhiên vào phần tên của email (vd `abc<runId>`); bản tái hiện dùng giá trị cố định, kết quả như nhau.

#### Evidence

- Tự động: [evidence/bugs/[id_bug_3]_BUG-03/TC-012](<evidence/bugs/[id_bug_3]_BUG-03/TC-012/README.md>), [evidence/bugs/[id_bug_3]_BUG-03/TC-013](<evidence/bugs/[id_bug_3]_BUG-03/TC-013/README.md>) (ảnh từng biến thể, video).
- Tái hiện độc lập: [evidence/bugs/[id_bug_3]_BUG-03/manual](<evidence/bugs/[id_bug_3]_BUG-03/manual/README.md>) (ảnh 4 dạng email và đối chứng, khung đỏ quanh ô email và thông báo).
- Test tự động bắt bug: TC-012, TC-013 trong `tests/specs/toolshop-login-screen.spec.ts`.

#### Ghi chú cho dev

- Dự đoán, chưa kiểm trên mã nguồn: ô email là `type="text"` trong form `novalidate`, không có ràng buộc định dạng email ở giao diện; API cũng không kiểm định dạng (trả 401 như sai thông tin).

#### Trạng thái

Open (đã tái hiện, chưa log ticket).

### BUG-04: [Đăng nhập] Mở trang tài khoản với token giả thì về trang chủ thay vì trang đăng nhập

| Ở đâu | Vấn đề |
|---|---|
| Trang tài khoản `/#/account` (và trang con như `/#/account/favorites`) · chưa đăng nhập, có token giả trong sessionStorage khoá `auth-token` | Ứng dụng đưa người dùng về trang chủ thay vì trang đăng nhập, khác với trường hợp không có token |

| # | ✅ Mong đợi (nguồn) | ❌ Hiện trạng |
|---|---|---|
| 1 | Token giả, mở `/#/account`: chuyển về `/#/auth/login`, form đăng nhập hiện (AC-1, TC-006, quyết định Q23) | Về trang chủ `/#/`, menu hiện "Sign in", không có form đăng nhập |
| 2 | Token giả, mở `/#/account/favorites`: chuyển về `/#/auth/login` (AC-1) | Về trang chủ `/#/`, không có form đăng nhập |
| 3 | Đối chứng: không có token, mở `/#/account`: chuyển về `/#/auth/login` | Đúng: chuyển về `/#/auth/login`, form đăng nhập hiện |

- **Ticket**: `[id_bug_4]` (chưa log)
- **Severity**: Low. Lý do: chuyển hướng không nhất quán giữa hai trường hợp chưa đăng nhập, người dùng phải tự bấm "Sign in"; không lộ nội dung tài khoản và API vẫn từ chối token giả (PO chọn mức Low ở Q23).
- **Priority (đề xuất, PO chốt)**: P3. Lý do: theo bảng tiêu chí ở kế hoạch test mục 5.1, lỗi không làm hỏng xác thực và không chặn người dùng đăng nhập, nên sửa khi tiện.
- **Ngày thấy lỗi · Người báo (vai)**: 2026-12-16 (khi viết code test, lúc sửa TC-006 theo phát hiện L1 của review bước script-gen) · bug-reporter (QA)
- **Môi trường**: theo mục "Môi trường chung"; token giả: chuỗi `fake-token-qa` (test tự động) và `fake-token-repro` (tái hiện).
- **Tần suất**: luôn xảy ra.
  - Tự động, lần chạy hiện tại (`code_hash` `634632cc91fd`): TC-006 fail đúng assertion của bug 2/2 lần chạy ([run-20261217-161051](run-results/run-20261217-161051.json), [evidence-20261217-161134](run-results/evidence-20261217-161134.json)); file kết quả ghi `bước 3: URL chuyển về /#/auth/login`.
  - Lần xuất hiện bổ sung (`code_hash` `f2097f919abf`): cùng kết quả 2/2 lần chạy ([run-20261217-152503](run-results/run-20261217-152503.json), [evidence-20261217-152854](run-results/evidence-20261217-152854.json)); file kết quả ghi `Received string: "http://127.0.0.1:4200/#/"` và không thấy nút `login-submit`. Bug lặp lại ở cả hai phiên bản code test (4/4 lần chạy).
  - Tái hiện độc lập: 2/2 lần, kết quả giống nhau, cả 2 biến thể và trường hợp đối chứng.
- **Liên quan**: AC-1 · TVP-017 · TC-006 · Q23

#### Điều kiện trước

1. Toolshop cục bộ đang chạy.
2. Phiên trình duyệt mới (cửa sổ ẩn danh mới), chưa đăng nhập.

#### Các bước tái hiện

1. Mở `http://127.0.0.1:4200/#/auth/login`.
2. Mở DevTools (F12), tab **Console**, chạy `sessionStorage.setItem('auth-token', 'fake-token-repro')`. Nếu Chrome chặn dán lệnh, gõ `allow pasting` rồi Enter trước.
3. Trong cùng tab, nhập vào thanh địa chỉ `about:blank` rồi Enter (ứng dụng được tải lại từ đầu; sessionStorage vẫn giữ trong tab).
4. Trong cùng tab, mở `http://127.0.0.1:4200/#/account`.
5. Quan sát URL cuối cùng và nội dung trang.

Đối chứng: trong một phiên mới không ghi token, mở thẳng `http://127.0.0.1:4200/#/account`.

#### Kết quả mong đợi

- Theo AC-1, chỉ người đã đăng nhập mới vào được tài khoản của mình. TC-006 (đã duyệt ở HITL #2) cụ thể hoá: với token giả, ứng dụng chuyển về `/#/auth/login`, form đăng nhập hiện, không hiện nội dung trang tài khoản.
- Theo quyết định Q23 của PO, trang đích phải giống trường hợp không có token (trang đăng nhập); phần không lộ tài khoản và API trả 401 là hành vi đúng.

#### Kết quả thực tế

- Bước 5: URL cuối cùng là `http://127.0.0.1:4200/#/`; trang chủ hiện, menu có "Sign in"; không có form đăng nhập.
- `GET /users/me` với token giả trả 401; không hiện tiêu đề "My account" hay dữ liệu tài khoản.
- Biến thể `/#/account/favorites`: cùng kết quả, về `/#/`.
- Đối chứng không có token: chuyển về `/#/auth/login`, form đăng nhập hiện.

#### Biến thể và phạm vi ảnh hưởng

| Biến thể | Kết quả | Nguồn |
|---|---|---|
| Token giả, `/#/account` | Về `/#/` | TC-006; `manual/` dòng 2 |
| Token giả, `/#/account/favorites` | Về `/#/` | `manual/` dòng 3 |
| Đối chứng: không token, `/#/account` | Về `/#/auth/login` (đúng) | `manual/` dòng 1; O-06 |

Ngoài phạm vi đã thử: token hết hạn thật và token của tài khoản khác chưa được kiểm.

#### Evidence

- Tự động: [evidence/bugs/[id_bug_4]_BUG-04/TC-006](<evidence/bugs/[id_bug_4]_BUG-04/TC-006/README.md>) (ảnh sau khi mở `/#/account` với token giả, video).
- Tái hiện độc lập: [evidence/bugs/[id_bug_4]_BUG-04/manual](<evidence/bugs/[id_bug_4]_BUG-04/manual/README.md>) (ảnh đối chứng có form đăng nhập; ảnh 2 biến thể ở trang chủ, khung đỏ quanh mục "Sign in").
- Test tự động bắt bug: TC-006 trong `tests/specs/toolshop-login-screen.spec.ts`.

#### Ghi chú cho dev

- Dự đoán, chưa kiểm trên mã nguồn: khi `GET /users/me` trả 401 với token có sẵn, ứng dụng xoá phiên và điều hướng về trang chủ, còn guard của trang tài khoản (khi không có token) điều hướng về trang đăng nhập. Hai nhánh nên dùng chung trang đích.

#### Trạng thái

Open (đã tái hiện, chưa log ticket).

## Bug không đưa vào report

Mọi bug trong `known-issues.md` (BUG-01 đến BUG-04) đều đã có report ở trên. Không có bug nào bị bỏ.

Sau HITL #3, quan sát "User Data not found" ở menu người dùng sau khi đăng nhập đúng đã được chủ đồ án duyệt làm BUG-05 (Low, câu hỏi Q24 ở `q-and-a.md`). Report của bug này viết ở đợt sau, nên chưa có trong file này.

Quan sát O-03 (giao diện gọi API qua `localhost:8091` trong khi tài liệu môi trường ghi `127.0.0.1:8091`) là cấu hình môi trường, không tính bug (`known-issues.md`, mục "Ghi chú").

## Ghi chú về tái hiện độc lập

- Ngày tái hiện: 2026-12-17, trên Toolshop cục bộ.
- BUG-01: lần chạy đầu của script dừng ở bước đọc kết quả sau khi đăng nhập đúng, do script tìm ô email trên trang tài khoản (lỗi của script, không phải của sản phẩm; trước khi dừng, đăng nhập đúng đã vào `/#/account`). Script đã sửa, rồi chạy lại riêng BUG-01 (`-g "BUG-01"`): 2/2 lần, kết quả giống nhau.
- Tái hiện BUG-01 không chạy lệnh seed; khi bug được sửa, chạy tái hiện sẽ khoá `customer2`, cần seed lại trước khi chạy nhóm `@lockout` (nhóm này tự seed ở TC-016, TC-019 theo Q22).

## Khi log ticket thật

1. Thay `[id_bug_n]` trong cột Ticket của bảng tổng hợp và dòng **Ticket** của từng bug bằng mã ticket thật.
2. Cập nhật `tests/data/bugs.ts` với mã ticket thật.
3. Đổi tên thư mục `evidence/bugs/[id_bug_n]_BUG-xx/` thành `evidence/bugs/<ticket>_BUG-xx/` (hoặc chạy lại `npm run test:evidence` và `npm run repro -- toolshop-login-screen`).
4. Sửa các link evidence trong file này và trong `evidence/README.md`.
5. Tìm `[id_bug_` trong `qa-runs/toolshop-login-screen/` và `tests/`: phải ra 0 kết quả.
6. Đổi trạng thái của từng bug theo vòng đời (vd `Assigned`) ở bảng tổng hợp.

## Lịch sử thay đổi

| Ngày | Thay đổi | Người làm |
|---|---|---|
| 2026-12-17 | Tạo file: report BUG-01 đến BUG-04 sau HITL #3; tái hiện độc lập bằng `tests/repro/toolshop-login-screen.repro.ts` | bug-reporter |
| 2026-12-17 | Ghi lần chạy chính thức cuối cùng ở mục "Môi trường chung"; sửa tham chiếu tới `known-issues.md` (mục "Ghi chú") | QA |
