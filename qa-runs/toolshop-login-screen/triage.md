# Triage: toolshop-login-screen

Báo cáo phân loại kết quả lần chạy chính thức của bộ test màn hình đăng nhập Toolshop và quyết định ở cổng duyệt bug HITL #3.

- **Phạm vi**: 19 TC, lần chạy chính thức cuối cùng ngày 2026-12-17 (hai lệnh: nhóm thường và nhóm `@lockout`)
- **Kết quả**: 11 Passed · 8 Failed (bug đã biết BUG-01 → BUG-04) · 0 bug mới · 0 Not run; flaky 0, script-issue 0
- **Môi trường**: Toolshop cục bộ (UI http://127.0.0.1:4200, API http://127.0.0.1:8091); lỗi môi trường 0
- **Quyết định**: HITL #3, chủ đồ án, 2026-12-17
- **Nguồn**: [run-20261217-161051](run-results/run-20261217-161051.json), [run-20261217-161109](run-results/run-20261217-161109.json)

## Hệ thống được test

- **Hệ thống**: Toolshop bản `sprint5-with-bugs`. Bản công khai cùng phiên bản, chỉ để tham chiếu: https://with-bugs.practicesoftwaretesting.com (không chạy test trên bản này; bản công khai có thể mới hơn). Mã nguồn: https://github.com/testsmith-io/practice-software-testing.
- **Môi trường chạy**: bản sao Toolshop chạy bằng Docker trên máy cục bộ, UI http://127.0.0.1:4200, API http://127.0.0.1:8091.
- **Lý do không dùng bản công khai**:
  1. Nhóm test khoá tài khoản seed lại cơ sở dữ liệu.
  2. Một lần chạy gửi khoảng 3.000 request, trong đó có nhiều lần đăng nhập sai; lưu lượng này không được gửi tới máy chủ công khai của người khác.
  3. Dữ liệu dùng chung của bản công khai làm kết quả không lặp lại được.
- **Phiên bản code test**: commit `85e6a2c` cộng các thay đổi chưa commit lúc chạy (TC-005, `signOut`, lệnh seed), nay nằm trong commit `4eca758`; `code_hash` `634632cc91fd`. Lần chạy chính thức và lần chạy evidence dưới đây có cùng `code_hash` và `spec_hashes`.
- **Người phân loại**: executor-playwright

## Triage Report: run-20261217-161051 và run-20261217-161109

Lần chạy chính thức gồm hai lệnh. Nhóm `@lockout` (TC-016 → TC-019, khoá tài khoản customer2) phải chạy riêng, một worker, sau nhóm thường.

| Lần chạy | Lệnh | Số test dự kiến | Số test đã chạy |
|---|---|---|---|
| [run-20261217-161051](run-results/run-20261217-161051.json) | `npm run test:run -- toolshop-login-screen --official --grep-invert @lockout` | 15 | 15 |
| [run-20261217-161109](run-results/run-20261217-161109.json) | `npm run test:run -- toolshop-login-screen --official --grep @lockout --workers=1` | 4 | 4 |

- Tổng 19 test, bằng số TC `approved` trong `test-cases.csv` (19/19 TC đã chạy).
- Nhóm `@lockout` tự seed lại cơ sở dữ liệu hai lần, trước TC-016 và trước TC-019. Việc này theo quyết định của chủ đồ án ở câu hỏi Q22: lần chạy được tự chạy một lệnh seed cố định, chỉ trong nhóm này, chỉ với Toolshop cục bộ. Cả hai lần seed thoát mã 0 (ghi trong annotation của TC-016, TC-019).
- Retry 0, flaky 0, skipped 0, lỗi môi trường 0.

### Summary
| Status | Count |
|--------|-------|
| passed | 11 |
| flaky | 0 |
| script-issue | 0 |
| real-bug | 8 (cả 8 là bug đã biết, fail đúng assertion của bug) |
| env-issue | 0 |
| spec-gap | 0 |

Kết quả theo test case, so với expected của test case:

- **11 Passed**.
- **8 Failed**: bug đã biết, mỗi test fail đúng assertion của bug.
- **0 Failed mới**, 0 Blocked, 0 Not run.

Playwright ghi 19/19 "passed" vì 8 test của bug đã biết dùng `test.fail()` (fail đúng dự kiến). Theo test case, 8 test này là **Failed**.

### RTM

- `rtm.md` sinh từ hai lần chạy trên: AC đạt **1/7**, TC **11/19** Passed, **4** bug mở (BUG-01 → BUG-04).
- RTM cảnh báo lần chạy gốc có 15 test, khác số 18 TC `automatable` trong `test-cases.csv`. Đây là giới hạn đã biết của script RTM: lần chạy chính thức chia làm hai lệnh (nhóm `@lockout` cần một worker), script lấy lần chạy nhóm thường làm lần chạy gốc và gộp nhóm `@lockout` như một tập con, nhưng vẫn so số test của lần chạy gốc với tổng số TC. Sau khi gộp, cả 19 TC đều có kết quả.

### Lần chạy evidence (đối chiếu)
| Lần chạy | Lệnh | Kết quả |
|---|---|---|
| [evidence-20261217-161134](run-results/evidence-20261217-161134.json) | `npm run test:evidence -- toolshop-login-screen --official --grep-invert @lockout` | 15 test; cùng kết quả từng TC với run-20261217-161051 |
| [evidence-20261217-161154](run-results/evidence-20261217-161154.json) | `npm run test:evidence -- toolshop-login-screen --official --grep @lockout --workers=1` | 4 test; cùng kết quả từng TC với run-20261217-161109 (hai lần seed thoát mã 0) |

Mỗi test của bug đã biết dừng ở cùng các assertion của bug trong cả hai lần chạy. Không test nào dừng ở phần "(dự kiến đúng)", tức phần hành vi đang đúng được kiểm trước khi đánh dấu bug. Không có lỗi `Test timeout`, `strict mode violation`, `Target page… closed` hay `ReferenceError`.

### Tần suất

Kết quả báo dạng x/N, theo luật C-49 của kit cho kết quả có thể không tất định.

- **Mẫu số**: N = 2 lần chạy độc lập của cùng code test (lần chạy chính thức và lần chạy evidence); không tính lần chạy thử.
- **Khoảng tin cậy**: khoảng Wilson 95 %, tính bằng script Node một dòng. Với N = 2, khoảng còn rộng; con số chỉ cho thấy lỗi tái hiện ở mọi lần chạy, không đo tỉ lệ chính xác.
- Code test trước khi thêm TC-005 cũng cho cùng kết quả 2/2 (mục "Lịch sử thay đổi").

| TC | Bug | Fail đúng assertion của bug | Khoảng Wilson 95 % |
|---|---|---|---|
| TC-006 | BUG-04 | 2/2 | 0,34 – 1,00 |
| TC-009, TC-010, TC-011 | BUG-02 | 2/2 mỗi TC | 0,34 – 1,00 mỗi TC |
| TC-012, TC-013 | BUG-03 | 2/2 mỗi TC (TC-013: cả 3 biến thể mỗi lần) | 0,34 – 1,00 mỗi TC |
| TC-018, TC-019 | BUG-01 | 2/2 mỗi TC | 0,34 – 1,00 mỗi TC |
| TC-004 | không | 0/2 lần fail | 0,00 – 0,66 |
| TC-005 | không | 0/2 lần fail | 0,00 – 0,66 |

TC-004 từng đỏ 2/8 lần khi máy tải nặng (phát hiện L3 của lượt soát thứ hai ở `reviews/review-script-gen.md`). Sau khi `AccountPage.signOut()` chờ có giới hạn cho menu người dùng hiện, TC-004 đạt ở mọi lần chạy chính thức và evidence. TC-004 không có nhãn `flaky` vì không có lần fail nào trong các lần chạy chính thức.

Nguyên nhân TC-004 từng đỏ 2/8 lần khi máy tải nặng chưa được xác định:

- Chẩn đoán chạy lại cho 8/8 lần xanh; cách sửa là cho `AccountPage.signOut()` chờ tối đa 15 giây để menu người dùng hiện.
- Menu này cũng là phần tử hiện "User Data not found" (BUG-05), nên thời gian chờ dài có thể che một triệu chứng của sản phẩm: việc tải dữ liệu người dùng chậm hoặc lỗi khi nhiều phiên đăng nhập cùng lúc.
- Đăng xuất là bước thao tác của TC-004, không phải assertion, nên oracle không bị nới.
- Việc tiếp theo, ở đợt BUG-05: chạy song song nhiều phiên, đo thời gian và mã phản hồi của lần tải dữ liệu người dùng, rồi kết luận.

## Flaky
| TC ID | Title | Evidence (trace lần fail, lần chạy lại) | Bằng chứng nguyên nhân phía test |
|---|---|---|---|
| Không có | | | |

## Script Issues (→ healer-playwright)
Không có.

## Real Bugs (→ HITL #3)
Cả 8 test Failed là bug đã biết: BUG-01 → BUG-03 xác nhận ở HITL #1 (2026-12-16), BUG-04 do chủ đồ án chốt ở câu hỏi Q23 (2026-12-16). Severity của cả bốn bug được duyệt ở HITL #3 (2026-12-17); bug report ở `defects.md`.

Về bằng chứng: test của bug đã biết kết thúc với kết quả "đúng dự kiến", nên Playwright không giữ trace (trường `trace` là `null`). Bằng chứng gồm nội dung lỗi đầy đủ (`error_details`) trong file kết quả, ảnh từng bước và video trong `evidence/`.

### TC-018: Khoá sau đúng 3 lần sai; lần sai thứ 4 và đăng nhập đúng sau khoá
- **Error**: `lần sai 3: thông báo khoá có chữ locked (MSG-04)`; `lần sai 4: …`; `đăng nhập đúng sau khoá: không vào /#/account`; `đăng nhập đúng sau khoá: không có access_token`
- **Expected** (AC-5, AC-6, AC-7; Q10): lần sai 3 và 4 hiện thông báo khoá có chữ "locked"; đăng nhập đúng sau đó bị từ chối, không có `access_token`.
- **Actual**: lần sai 3 và 4 hiện "Invalid email or password"; đăng nhập đúng sau 4 lần sai vào được `/#/account` (Received `http://127.0.0.1:4200/#/account`) và response có `access_token`.
- **Phần đang đúng**: lần sai 1, 2 hiện đúng MSG-01, không có chữ "locked"; phản hồi của email không tồn tại (TD-10) giống phản hồi của customer2.
- **Tầng**: backend. API cấp `access_token` cho lần đăng nhập đúng sau 4 lần sai liên tiếp, tức phía server không khoá.
- **Evidence**: [evidence/all-cases/TC-018](evidence/all-cases/TC-018/README.md) (ảnh bước 3, 4, 5 và video)
- **Severity**: High (BUG-01)

### TC-019: Bấm Login hai lần nhanh khi sai mật khẩu
- **Error**: `request sai thứ 3 (tính cả N request bấm đúp): thông báo khoá có chữ locked (MSG-04)`
- **Expected** (AC-5; Q10, Q11): mỗi request sai tới server tính một lần; request sai thứ 3 hiện thông báo khoá.
- **Actual**: bấm đúp gửi N = 2 request `POST /users/login`; request sai thứ 3 trả 401 `{"error":"Unauthorized"}` và hiện "Invalid email or password".
- **Tầng**: backend (cùng nguyên nhân với TC-018: không có cơ chế khoá).
- **Evidence**: [evidence/all-cases/TC-019](evidence/all-cases/TC-019/README.md)
- **Severity**: High (BUG-01)

### TC-009, TC-010, TC-011: Bấm Login khi email và / hoặc mật khẩu trống
- **Error**: `ô email trống phải báo bắt buộc (MSG-02)` (TC-009, TC-010); `ô password trống phải báo bắt buộc (MSG-02)` (TC-009, TC-011); `MSG-01 không đạt AC-2 (Q12)` (cả ba)
- **Expected** (AC-2; Q12, Q20): với mỗi ô trống có lỗi chứa "required" hoặc "mandatory", gắn ô đó hoặc kèm tên ô.
- **Actual**: chỉ một thông báo chung "Invalid email or password"; không có lỗi gắn ô `email` hay `password`.
- **Phần đang đúng**: không đăng nhập, URL vẫn `/#/auth/login`, không có `access_token`.
- **Tầng**: chưa rõ. Requirement không quy định kiểm ô trống ở phía client hay server (Q12 không đòi chặn request phía client).
- **Evidence**: [TC-009](evidence/all-cases/TC-009/README.md), [TC-010](evidence/all-cases/TC-010/README.md), [TC-011](evidence/all-cases/TC-011/README.md)
- **Severity**: Medium (BUG-02)

### TC-012, TC-013: Email sai định dạng
- **Error**: `phải báo email sai định dạng (MSG-03)`; `MSG-01 không đạt AC-3 (Q12)` (TC-012 với `abc…`; TC-013 với cả 3 biến thể `user…@`, `us er…@example.com`, `user…@@example.com`)
- **Expected** (AC-3; Q12, Q20): thông báo có "format" hoặc "valid email", hoặc lỗi gắn ô `email` nói email không hợp lệ.
- **Actual**: chỉ "Invalid email or password"; không có lỗi gắn ô `email`.
- **Phần đang đúng**: không đăng nhập, URL vẫn `/#/auth/login`, không có `access_token`.
- **Tầng**: chưa rõ. Khi khám phá (O-08), request đăng nhập vẫn được gửi và API trả 401, tức không bên nào báo lỗi định dạng; requirement không quy định bên nào phải kiểm.
- **Evidence**: [TC-012](evidence/all-cases/TC-012/README.md), [TC-013](evidence/all-cases/TC-013/README.md)
- **Severity**: Medium (BUG-03)

### TC-006: Token giả trong sessionStorage không vào được trang tài khoản
- **Error**: `bước 3: URL chuyển về /#/auth/login` (Received `http://127.0.0.1:4200/#/`); `bước 3: form đăng nhập hiện` (không thấy `login-submit`)
- **Expected** (AC-1): URL chuyển về `/#/auth/login`, form đăng nhập hiện, không hiện nội dung trang tài khoản.
- **Actual**: ứng dụng về trang chủ `/#/`, menu hiện "Sign in"; không về trang đăng nhập như khi không có token.
- **Phần đang đúng**: không ở lại `/#/account`, không hiện tiêu đề trang tài khoản, `GET /users/me` với token giả trả 401. Không lộ dữ liệu.
- **Tầng**: frontend (API từ chối token giả đúng; điều hướng sau đó do ứng dụng web quyết).
- **Evidence**: [evidence/all-cases/TC-006](evidence/all-cases/TC-006/README.md)
- **Severity**: Low (BUG-04)

## Environment Issues (→ tạm dừng)
Không có. Trước các lần chạy, UI http://127.0.0.1:4200 và API `/status` đều trả 200.

## Spec Gaps (→ q-and-a.md, HITL #3)
Không có.

## Bug đã biết
Một test đánh dấu bug đã biết chỉ được tính là bug khi nó fail đúng ở assertion của bug, không fail ở chỗ khác (luật PW-19 của kit).

| TC ID | BUG-xx | Fail đúng assertion của bug? (PW-19) | Đã có trong `defects.md`? |
|---|---|---|---|
| TC-018 | BUG-01 | Có: lần sai 3, 4 không báo khoá; đăng nhập đúng sau khoá vẫn vào được | Có |
| TC-019 | BUG-01 | Có: request sai thứ 3 không báo khoá | Có |
| TC-009 | BUG-02 | Có: hai ô trống không báo bắt buộc; MSG-01 | Có |
| TC-010 | BUG-02 | Có: ô email trống không báo bắt buộc; MSG-01 | Có |
| TC-011 | BUG-02 | Có: ô mật khẩu trống không báo bắt buộc; MSG-01 | Có |
| TC-012 | BUG-03 | Có: không báo sai định dạng; MSG-01 | Có |
| TC-013 | BUG-03 | Có: cả 3 biến thể không báo sai định dạng; MSG-01 | Có |
| TC-006 | BUG-04 | Có: URL về `/#/`, không có form đăng nhập | Có |

## Lỗi code test đã sửa
| TC ID | Lỗi | Sửa ở đâu (bước, agent) | Lần chạy lại |
|---|---|---|---|
| TC-004 | Đỏ 2/8 lần khi máy tải nặng, dừng ở bước đăng xuất khi menu người dùng chưa hiện | Bước viết code test, sau lượt soát thứ hai: `AccountPage.signOut()` chờ tối đa 15 giây cho menu và mở lại menu tới khi thấy mục Sign out (orchestrator, `reviews/review-script-gen.md` mục "Xử lý sau review lượt 2") | Đạt ở run-20261217-152503, evidence-20261217-152854, run-20261217-161051 và evidence-20261217-161134 |

## Chạy tay
Mã M1–M7 là lý do một TC cần phần làm tay: M1 là TC `semi-auto` (một phần cần người), M2 là expected cần mắt người đánh giá.

| TC ID | Lý do (M1–M7) | Kết quả (Passed / Failed / Blocked) | File `manual-*.json` | Cần người duyệt xác nhận? (M2, M7) |
|---|---|---|---|---|
| TC-015 | M1 (`semi-auto`): phần người đọc chỉ áp dụng cho câu thông báo chưa có trong danh sách MSG-xx | Không cần làm tay: các lần chạy chỉ ghi nhận MSG-01 "Invalid email or password" (annotation "Chỉ có MSG-01, không cần đọc thêm"); phần chữ Latin và nguyên văn MSG-01 đã kiểm tự động, Passed | Không có | Không |
| TC-018 | M2: câu thông báo khoá chưa có trong MSG-xx cần người đọc | Không cần làm tay: không có thông báo khoá nào hiện ra (lần sai 3, 4 đều là MSG-01, chính là BUG-01) | Không có | Không |

Ảnh evidence của TC-006 và TC-018 được xem bằng mắt: nội dung khớp kết quả test (trang chủ với menu "Sign in"; trang "My account" sau khi đăng nhập đúng sau 4 lần sai). Không có dấu hiệu kết quả đáng ngờ (M6).

## needs-manual-fix (chờ người duyệt)
Không có.

## Giới hạn đã biết của code test (cho đợt sau)

- **Thời gian chờ của TC-005**: `test.setTimeout(90_000)` của TC-005 quá ngắn nếu kiểm soát truy cập hỏng ở mọi đường dẫn.
  - Mỗi đường dẫn có 8 assertion `expect.soft`, mỗi assertion chờ theo timeout mặc định của `expect` (5 giây), tức khoảng 40 giây mỗi đường dẫn, với 6 đường dẫn.
  - Test sẽ hết giờ sau khoảng 2 đường dẫn và không báo các đường dẫn còn lại.
  - Không ảnh hưởng kết quả hiện tại (Passed).
  - Dự kiến sửa cùng đợt BUG-05; code chưa đổi để các lần chạy chính thức ở trên vẫn khớp `code_hash`.

## Sai lệch so với kế hoạch
- Lần thăm dò Toolshop cục bộ ngày 2026-12-17 để đọc trang con của tài khoản cho TC-005 dùng khoảng 450 request trong một phiên, vượt ngân sách 300 request mỗi phiên khám phá. Chỉ gửi tới Toolshop cục bộ. Sai lệch ghi ở `intake.md` mục 6; chủ đồ án chấp nhận hồi tố ngày 2026-12-17 (Chốt HITL #0, bổ sung 4).

## Đề xuất trình HITL #3
Bảng dưới là đề xuất của QA trước cổng duyệt; quyết định ở mục "Quyết định HITL #3".

| # | Việc | Đề xuất của QA | Lý do |
|---|---|---|---|
| 1 | BUG-01 (TC-018, TC-019): không khoá tài khoản sau 3 lần sai mật khẩu | Duyệt, severity High | Fail 2/2 lần chạy ở đúng assertion của bug; server cấp `access_token` sau 4 lần sai, mở đường đoán mật khẩu |
| 2 | BUG-02 (TC-009 → TC-011): ô trống không báo bắt buộc | Duyệt, severity Medium | Fail 2/2 lần chạy; thông báo sai nghĩa ở thao tác thường gặp |
| 3 | BUG-03 (TC-012, TC-013): email sai định dạng không báo sai định dạng | Duyệt, severity Medium | Fail 2/2 lần chạy, cả 4 dạng email sai; câu chung không cho người dùng biết lỗi nằm ở email |
| 4 | BUG-04 (TC-006): token giả về trang chủ thay vì trang đăng nhập | Duyệt, severity Low | Fail 2/2 lần chạy; không lộ dữ liệu, `GET /users/me` trả 401; chủ đồ án đã chọn mức Low ở Q23 |
| 5 | TC-005 (kiểm soát truy cập trang tài khoản và trang con khi chưa đăng nhập), lúc đó ở trạng thái `draft`, chưa tự động hoá | Duyệt TC-005 và tự động hoá ở một vòng bổ sung trước khi đóng feature | TC có priority high, là TC duy nhất của viewpoint TVP-016 cho AC-1. Dữ liệu cần đã có: route `/#/account/invoices/:id` tồn tại và customer đã seed có hoá đơn 7, 6, 5, 4, 2, đủ điều kiện "ít nhất 1 trang có tham số URL" của TD-08 |

## Quyết định HITL #3
| TC ID | Duyệt / Bác / Hoãn | Nguyên nhân khi bác (code test sai / expected sai / ngoài requirement) | Đường đi tiếp | Người duyệt, ngày |
|---|---|---|---|---|
| TC-018, TC-019 | Duyệt: BUG-01, mức High | Không áp dụng | Viết báo cáo bug (bug-reporter) | Chủ đồ án, 2026-12-17 |
| TC-009, TC-010, TC-011 | Duyệt: BUG-02, mức Medium | Không áp dụng | Viết báo cáo bug (bug-reporter) | Chủ đồ án, 2026-12-17 |
| TC-012, TC-013 | Duyệt: BUG-03, mức Medium | Không áp dụng | Viết báo cáo bug (bug-reporter) | Chủ đồ án, 2026-12-17 |
| TC-006 | Duyệt: BUG-04, mức Low | Không áp dụng | Viết báo cáo bug (bug-reporter) | Chủ đồ án, 2026-12-17 |
| TC-005 | Duyệt TC, chuyển `approved` | Không áp dụng | Tự động hoá và chạy chính thức riêng (`-g TC-005`) trước khi đóng feature | Chủ đồ án, 2026-12-17 |

Kết quả sau quyết định:

- Bug report của BUG-01 → BUG-04 ở `defects.md`.
- TC-005 đã tự động hoá và nằm trong lần chạy chính thức cuối cùng (Passed).
- Sau HITL #3, chủ đồ án duyệt thêm một quan sát làm BUG-05 (Low): menu người dùng hiện "User Data not found" sau khi đăng nhập đúng. Bug report viết ở đợt sau (câu hỏi Q24 ở `q-and-a.md`).

## Lịch sử thay đổi

| Ngày | Thay đổi |
|---|---|
| 2026-12-17 | Lần chạy chính thức đầu tiên với 18 test (TC-005 lúc đó `draft`): [run-20261217-152503](run-results/run-20261217-152503.json) (nhóm thường, 14 test) và [run-20261217-152540](run-results/run-20261217-152540.json) (`@lockout`, 4 test), `code_hash` `f2097f919abf`; đối chiếu bằng [evidence-20261217-152854](run-results/evidence-20261217-152854.json) và [evidence-20261217-152934](run-results/evidence-20261217-152934.json). Kết quả: 10 Passed, 8 Failed (bug đã biết, 2/2 lần chạy mỗi TC), 1 Not run (TC-005). Phiếu HITL #3 lập trên các lần chạy này |
| 2026-12-17 | Vòng bổ sung TC-005 sau HITL #3: [run-20261217-160537](run-results/run-20261217-160537.json) và [evidence-20261217-160612](run-results/evidence-20261217-160612.json) (`-g "TC-005"`), Passed 2/2; mỗi lần mở 6 đường dẫn (`/#/account` và 5 đường dẫn của TD-08) trong phiên chưa đăng nhập, cả 6 chuyển về `/#/auth/login`. Vòng này thêm `tests/data/routes.ts`, nên `code_hash` đổi và các lần chạy trước không còn khớp code (luật C-05 của kit: kết quả lấy từ lần chạy khớp phiên bản code hiện tại) |
| 2026-12-17 | Chạy lại toàn bộ lần chạy chính thức trên code mới: run-20261217-161051 và run-20261217-161109, đối chiếu bằng evidence-20261217-161134 và evidence-20261217-161154. Báo cáo cập nhật theo các lần chạy này; ghi sai lệch ngân sách của lần thăm dò TC-005; ghi quan sát được duyệt làm BUG-05 |
