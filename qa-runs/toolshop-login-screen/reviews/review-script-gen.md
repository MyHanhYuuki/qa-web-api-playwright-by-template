# Review: script-gen, toolshop-login-screen

Biên bản review bước 3 (script-gen) của feature toolshop-login-screen, lượt 1.

- **Ngày · Reviewer**: 2026-12-16 · qa-reviewer
- **Phiên bản soát**: không có sha (thư mục chưa là repo git); soát bản làm việc ngày 2026-12-16
- **Kết luận**: Cần sửa
- **Số phát hiện**: Nghiêm trọng 0, Lớn 2, Nhỏ 9, Nghi ngờ 0
- **Phạm vi · Nguồn đối chiếu**: spec, Page Object, `seed.ts`, `toolshop-api.ts`, fixtures, `tests/data`; test-cases.csv, test-data.md, known-issues.md, q-and-a.md (Q11, Q16, Q18 → Q22), intake.md (gồm `Chốt HITL #0 (bổ sung 3)`), CLAUDE.md, PW-03, PW-17, PW-18, PW-24, C-48

Kết luận Cần sửa: oracle bám đúng TC và Q&A, không nới; mẫu `gateThenFail` đặt đúng; còn 2 phát hiện Lớn sửa được cục bộ (TC-006 có thể không fail được, đọc thông báo cũ trong cùng phiên ở TC-019 / TC-017).

## Phạm vi và cách kiểm (đã chạy / mở / đo những gì)
- `npm run typecheck`: 0 error. `npm run lint`: 0 error, 0 warning.
- `npm run test:unit`: 15/15 passed.
- `npm run check:docs -- toolshop-login-screen`: 1 ERROR (TC-005 `automatable` có 0 test; TC-005 `draft`, đúng như dự kiến, xem N7), 1 WARN (TC-015 `semi-auto` có test: hợp lý, phần tự động + M2).
- `npx playwright test tests/specs/toolshop-login-screen.spec.ts --project=chromium --list`: 18 test, tự đếm 18 TC `approved` trong CSV (TC-001 → 004, 006 → 019); mỗi TC đúng 1 test, tên bắt đầu bằng TC id.
- Đọc hết 9 file trong phạm vi và `known-bug.ts`, `target-guard.ts` (phần loopback), `playwright.config.ts`, `qa-targets.json`, `scripts/run-tests.mjs` (phần grep / workers).
- **Không** chạy test trình duyệt tới Toolshop (theo giao việc; lần chạy chính thức do orchestrator làm). Hai phát hiện L1, L2 chưa kiểm trên sản phẩm; liên quan oracle và `test.fail()` nên theo `pipeline-principles-core.md` mục 4.3 xếp Lớn, kèm cách kiểm.
- Tự đếm request ước lượng (N9): 24 lần mở trang ở nhóm thường, 21 ở nhóm `@lockout`, khoảng 65 request mỗi lần mở → khoảng 2.900 request, cộng `GET /users/me`, `/status`; khoảng 45 `POST /users/login`.

## Checklist (mục 5: mã CK, Đạt / Không đạt + bằng chứng)
| Mã | Kết quả | Bằng chứng |
|---|---|---|
| CK-SG-01 | Đạt | 18/18 test có tên `TC-xxx <title CSV>`; tag AC khớp `linked_ac`; `@BUG-01` ở TC-018, 019; `@BUG-02` ở TC-009 → 011; `@BUG-03` ở TC-012, 013; `@smoke` ở TC-001, 014 và `@security` ở TC-006 khớp cột `tags`; `@lockout` ở TC-016 → 019 |
| CK-SG-02 | Đạt | Đối chiếu từng expected: mã 2xx (không cố định 200), `GET /users/me` trả email (TC-001, 002, 004, 008); MSG-01 nguyên văn; MSG-02 / MSG-03 theo Q20 (`messageCriteria`), MSG-01 luôn fail (Q12); MSG-04 `/locked/i`; Q13, Q18 so chữ + mã + body; Q16 chỉ quan sát; Q19 hai nhánh. Không assertion nào hạ theo hành vi hiện tại (C-48) |
| CK-SG-03 | Đạt | `getByTestId` (`data-test`) cho form, menu; `getByRole('heading', { name: 'My account', level: 1 })`; nút mắt `locator('app-password-input').getByRole('button')` có lý do (nút chỉ có icon, không tên); không XPath, không `.nth()` |
| CK-SG-04 | Đạt một phần | `goto()` chờ `login-submit`; `signOut()` chờ form; `reload` chờ tiêu đề tài khoản. TC-006 dùng mốc của trang xuất phát (L1) |
| CK-SG-05 | Đạt | Không `waitForTimeout`; `expect.poll` có `intervals` cho `/status`; chờ có giới hạn 5 s ở `loginFormAfterBack` chỉ cho quan sát (N5) |
| CK-SG-06 | Đạt | `gateThenFail` ở cuối TC-009 → 013, 018, 019, không gọi trong vòng lặp; phần đang đúng mang `CORRECT`; biến thể dùng `expect.soft`, phiên mới mỗi biến thể (TC-013, 018). Xem L2 về tính đúng khi BUG-01 được sửa |
| CK-SG-07 | Đạt | `test.setTimeout` theo số phiên (60 → 240 s, gồm seed 180 s); TC-013 có điểm treo khi thiếu nút (N4) |
| CK-SG-08 | Đạt | typecheck, lint 0 error; 2 `eslint-disable-next-line` có lý do đứng vững (`fixtures/index.ts` chỗ duy nhất tạo context có guard; `LoginPage.submit` `.first()` trên chuỗi `or`) |
| CK-SG-09 | Đạt | Page Object không có assertion nghiệp vụ; dữ liệu ở `tests/data`; mỗi test tự tạo phiên, email kèm `runId` |
| CK-SG-10 | Đạt | spec import `test`, `expect` từ `../fixtures`; email lấy từ `users` / `loginData`; không thư viện mới |
| CK-SG-11 | Không đạt | L1 (TC-006), L2 (TC-019, TC-017) |
| CK-SG-12 | Đạt | `evidence.shot` sau thao tác, mỗi biến thể / mỗi lần gửi của TC-013, 016, 018; ghi chú đúng (bước Q16 ghi "không là điều kiện đạt") |
| CK-SG-13 | Đạt một phần | Không `expect` trong `catch`, không mock chính thứ đang test; `toMatch(/^\S+$/)` cho token kiểm giá trị; xem L1, L2 |
| CK-SG-14 | Đạt | Đăng nhập kiểm bằng nguồn độc lập `GET /users/me` qua `request` có guard (PW-33); không tạo dữ liệu cần dọn |
| Guard C-47 | Đạt | `context`, `request` bọc guard ở fixtures; `newContext` / `freshLogin` qua `guardContext`; `getMe`, `/status` dùng `request` của fixture; `apiBaseUrl()` gọi `assertAllowedUrl` |
| Seed Q22 | Đạt một phần | Chỉ tag `@lockout` (`seedLockoutData` dòng 37), không trên CI, API loopback cổng 8091 + `isAllowedUrl`, `workers === 1`, lệnh cố định qua `execFileSync` không shell, chờ `/status` 200, log giờ + mã thoát vào console, annotation `seed`, file đính kèm; thiếu docker thì skip có lý do. Còn N3 |
| Bí mật | Đạt | Mật khẩu chỉ từ `TOOLSHOP_CUSTOMER_PASSWORD` (`passwordOf`); thiếu biến thì `test.skip` có lý do; `check:docs` mục 8 sạch |

## A. Phát hiện mới (đã kiểm chứng trên sản phẩm thật)
Không có: lượt soát này không được chạy trình duyệt tới Toolshop.

## B. Thiếu sót
| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| N9 | Ngân sách request: lần chạy chính thức (2 nhóm) ước lượng khoảng 2.900 → 3.000 request (45 lần mở phiên × ~65 request, cộng `/users/me`, `/status`, khoảng 45 `POST /users/login`). Lúc bắt đầu soát, CLAUDE.md ghi "300 request mỗi lần chạy chính thức"; trong lúc soát chủ đồ án đã chốt `Chốt HITL #0 (bổ sung 3)`: 300 chỉ cho phiên khám phá, lần chạy chính thức trên Toolshop cục bộ không giới hạn, nên không còn chặn. Còn thiếu: ước lượng chưa ghi vào `test-data.md` (PW-24) | intake.md `Chốt HITL #0 (bổ sung 3)`; CLAUDE.md mục "Bắt đầu chức năng mới" ý cuối (bản mới); spec TC-008 (6 phiên), TC-013, 015 (3), TC-016 → 019 (4 + 5 + 10 + 2); test-data.md không có mục ngân sách | Nhỏ | Ghi ước lượng có biên sai số và trích `bổ sung 3` vào `test-data.md`; executor đo lại ở lần chạy đầu (LPW-14) |
| N6 | Mục "Chờ bước 3" của `test-data.md` còn trống: chữ / locator tiêu đề trang tài khoản (N4 của TC-001), tên khoá token và nơi lưu (TD-07 "tên khoá đọc ở bước 3"), nguồn của test id `email-error` / `password-error` chỉ nằm trong comment code | test-data.md mục "Chờ bước 3", TD-07; `LoginPage.ts` dòng 13–14, 29, 44; `AccountPage.ts` dòng 6 | Nhỏ | Ghi vào `test-data.md`: tiêu đề `<h1 data-test="page-title">My account</h1>`; token ở `sessionStorage['auth-token']`; test id lỗi theo ô và nguồn (đọc từ đâu, chưa thấy trên bản này vì BUG-02, 03) |

## C. Không nhất quán giữa các file
| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| N1 | TC-006 và TD-07 ghi token trong **localStorage**, UI giữ token ở **sessionStorage** `auth-token`. Test ghi cả hai nơi: chấp nhận được, không nới oracle (expected là bước 3 về trang đăng nhập, không đổi), nhưng tên test và tài liệu nói sai nơi lưu | test-cases.csv TC-006 title, preconditions, steps; test-data.md TD-07; spec dòng 174–179; `LoginPage.writeToken` | Nhỏ | Test-impl sửa TC-006 / TD-07 thành "khoá token `auth-token` (sessionStorage, nơi UI đọc; ghi thêm localStorage)"; đổi tên test theo title mới; ghi vào mục "Thay đổi" vì đổi chữ của TC đã duyệt, expected giữ nguyên |
| N2 | Test id `email-error`, `password-error` là giả định (chưa thấy trên bản này vì BUG-02, 03). Nếu bản sửa hiện lỗi theo ô bằng test id khác: (a) không có thông báo chung thì `submit()` hết giờ, đỏ, khó chẩn đoán; (b) vẫn có `login-error` thì assertion MSG-02 / MSG-03 fail, `gateThenFail` vẫn báo "fail như dự kiến": bug đã sửa mà vẫn hiện là còn | `LoginPage.ts` dòng 29–31, 42–43, 76; spec dòng 251–253, 284–285 | Nhỏ | Ghi nguồn test id (N6); thêm vào `shownMessages()` một bộ đọc dự phòng chỉ để chẩn đoán (vd mọi `[data-test$="-error"]` trong form, ghi annotation khi có chữ mà không thuộc 3 locator); executor đọc ảnh của TC-009 → 013 theo PW-19 khi các TC này bỗng đổi kết quả |

## D. Sai kỹ thuật / sai chuẩn
| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| L1 | TC-006 có thể không fail được khi sản phẩm sai. Trang đang ở `/#/auth/login`; `accountPage.open()` = `page.goto('/#/account')` chỉ đổi hash nên là điều hướng trong cùng tài liệu, ứng dụng **không khởi động lại**. Nếu ứng dụng giữ trạng thái đăng nhập trong bộ nhớ từ lúc khởi động (đọc storage một lần), guard luôn chuyển về trang đăng nhập dù token giả được chấp nhận khi tải trang mới: test xanh giả. Thêm nữa `submitButton` visible và `accountHeading` hidden là mốc của **trang xuất phát** nên đúng ngay lập tức (PW-03); chỉ còn `toHaveURL` thật sự kiểm | spec dòng 174–186; `AccountPage.open()` dòng 150–152; `LoginPage.goto()` | Lớn | Cho ứng dụng khởi động với token giả: ghi token rồi `page.reload()` (hoặc `context.addInitScript` ghi token trước `goto`) rồi mới mở `/#/account`; đây cũng là cách kẻ tấn công thật làm. Kiểm đột biến một lần ở thư mục nháp: thay TD-07 bằng token thật của customer (lấy qua `POST /users/login`), test phải đỏ; nếu vẫn xanh thì test không kiểm được gì |
| L2 | Đọc thông báo cũ khi gửi nhiều lần trong **cùng phiên**. `submit()` chờ sự kiện response (có header là xong, UI chưa chắc đã xử lý body), rồi chờ `outcome`; `login-error` của lần trước vẫn hiện nên `waitFor` xong ngay, `shownMessages()` đọc chữ cũ. TC-019 bước 2: khi N = 1, `lp2` gửi lần 2 và lần 3 trên cùng trang; khi BUG-01 được sửa, lần 3 có thể còn đọc MSG-01 cũ → assertion khoá fail → `gateThenFail` báo "fail như dự kiến": bug đã sửa vẫn hiện là còn (xanh giả của trạng thái bug, CK-EXEC-04 không bắt được). TC-017 bước 1, 3 (2 lần sai cùng phiên): khoá sai ở lần 2 có thể bị che vì đọc chữ MSG-01 cũ; chỉ kiểm chữ, không kiểm body | `LoginPage.submit` dòng 71–78; spec TC-019 dòng 502–507, 516; TC-017 dòng 419–425 | Lớn | (1) Trong `submit()`: chờ `response.finished()` của mọi exchange trước khi đọc; (2) kiểm thông báo bằng assertion tự thử lại (`await expect.soft(lp.generalError).toHaveText(messageCriteria.locked)`) thay vì đọc một lần; (3) kiểm thêm body của exchange (`/locked/i` ở request sai thứ 3, không có ở thứ 1, 2), như TC-019 đã làm cho phần CORRECT; hoặc mỗi lần sai dùng phiên mới như TC-018. Kiểm một lần ở thư mục nháp: `page.route` trả body khoá cho request thứ 3, TC-019 phải pass phần bug |
| N3 | Lệnh seed "cố định" nhưng `execFileSync` kế thừa toàn bộ môi trường: `DOCKER_HOST` / `DOCKER_CONTEXT` trỏ máy khác thì `migrate:fresh` chạy ở daemon đó, trong khi guard chỉ kiểm URL API. Không kiểm container `pst-laravel-api-1` là container phục vụ cổng 8091 | `seed.ts` dòng 10, 45; Q22 "chỉ khi API là 127.0.0.1:8091" | Nhỏ | Truyền `env` đã bỏ `DOCKER_HOST`, `DOCKER_CONTEXT`, `DOCKER_CONFIG` (hoặc thêm `--context default` vào lệnh cố định); ghi vào log; tuỳ chọn: kiểm `docker port` / nhãn compose trước khi seed |
| N4 | `freshLogin()` → `goto()` chờ `login-submit` không giới hạn; nếu một biến thể không có nút, test treo tới hết giờ 60 s, biến thể sau không chạy; nhánh "không thấy nút: ghi lỗi rồi sang biến thể sau" của TC-013 bước 2 không bao giờ tới | `fixtures/index.ts` dòng 57–62; `LoginPage.goto` dòng 48–51; spec dòng 306–308 | Nhỏ | `freshLogin({ wait: false })` hoặc `goto()` chờ có giới hạn ngắn (vd 10 s) rồi để `expect.soft(... ${CORRECT})` ghi lỗi; giữ nguyên thứ tự biến thể |
| N5 | `loginFormAfterBack` chờ cố định tới 5 s khi ứng dụng ở lại trang tài khoản (mỗi lần chạy TC-002, 003 mất thêm 5 s); TC-002 nếu form hiện thoáng qua rồi ứng dụng tự chuyển trang thì `fill` có thể chập chờn | spec dòng 43–49, 101–107, 131 | Nhỏ | Chờ một trong hai mốc riêng (`submitButton.or(accountHeading)`) rồi đọc mốc nào hiện; bước gửi lại kiểm `isVisible()` ngay trước `fill` |

## E. Đề xuất quy trình
| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| N7 | `check:docs` báo ERROR cho TC-005 `draft` (máy kiểm không bỏ TC `draft`); để nguyên thì mọi lần soát sau đều có 1 ERROR đã biết | `check:docs` mục 4 | Nhỏ | Orchestrator ghi miễn trừ vào bảng "Xử lý sau review"; về lâu dài script bỏ qua TC `status = draft` (việc của kit, không sửa ở bước này) |
| N8 | `npm run test:run -- toolshop-login-screen --official` chạy cả spec với số worker mặc định: nhóm `@lockout` bị skip có lý do (`workers !== 1`), RTM thấy 4 TC skip. Lần chạy chính thức cần 2 lệnh (nhóm thường `--grep-invert @lockout`; nhóm khoá `--grep @lockout --workers=1`) mà script không tự tách | `run-tests.mjs` dòng 44–61; spec dòng 9–13; `seed.ts` dòng 25–27 | Nhỏ | Orchestrator giao executor đúng 2 lệnh trên và kiểm số test đã chạy = 14 + 4 (CK-EXEC-06) |

## Việc cần làm trước khi sang bước sau (xếp theo mức độ)
1. Lớn: L1 (TC-006 khởi động lại với token giả, kiểm đột biến), L2 (đọc thông báo sau khi body xử lý xong, kiểm body ở TC-019 / TC-017).
2. Nhỏ: N1 → N9, sửa cùng lượt hoặc ghi vào "Xử lý sau review".
3. Theo mục 4.3: còn Lớn nên chưa chạy chính thức; sửa xong thì lượt 2 chỉ soát L1, L2 và phần đã đổi.

## Ghi chú về các điểm mở script-gen nêu
- (1) localStorage / sessionStorage: ghi cả hai nơi là hợp lý; vấn đề thật là điều hướng không khởi động lại (L1) và chữ của TC (N1).
- (2) Test id lỗi theo ô: chấp nhận tạm, rủi ro xanh giả khi bug được sửa nằm ở N2.
- (3) Ngân sách request: đã có quyết định `Chốt HITL #0 (bổ sung 3)` trong lúc soát; chỉ còn ghi ước lượng vào `test-data.md` (N9).
- `gateThenFail`: khi bug được sửa và mọi assertion qua, `test.fail()` làm test báo "đã pass ngoài dự kiến" (đỏ), đúng tín hiệu PW-17 / CK-EXEC-04; test chỉ xanh sau khi gỡ `gateThenFail` ở HITL #3. Rủi ro còn lại là bug đã sửa mà test vẫn "fail như dự kiến" do đọc sai (L2, N2).

## Xử lý sau review
| # | Mức | Cách xử lý | Người xử lý | Kết quả tự kiểm |
|---|---|---|---|---|
| L1 | Lớn | | | |
| L2 | Lớn | | | |
| N1 | Nhỏ | | | |
| N2 | Nhỏ | | | |
| N3 | Nhỏ | | | |
| N4 | Nhỏ | | | |
| N5 | Nhỏ | | | |
| N6 | Nhỏ | | | |
| N7 | Nhỏ | | | |
| N8 | Nhỏ | | | |
| N9 | Nhỏ | | | |
