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
| L1 | Lớn | Dỡ ứng dụng bằng `about:blank`, rồi tải đầy đủ `/#/account` với token giả (commit a4ffe75) | script-gen | Kiểm đột biến bằng token thật: test đỏ như yêu cầu |
| L2 | Lớn | `submit()` chờ response của chính lần gửi kết thúc; assertion tự thử lại; TC-017 kiểm thêm body (a4ffe75) | script-gen | Nhóm `@lockout` 4/4 như dự kiến |
| N1 | Nhỏ | Sửa chữ TC-006 và TD-07 sang sessionStorage `auth-token`; expected giữ nguyên | test-impl | `check:docs` không thêm lỗi |
| N2 | Nhỏ | Ghi rõ test id lỗi theo ô là giả định; thêm bộ đọc chẩn đoán `[data-test$="-error"]`, không dùng trong oracle | script-gen | typecheck, lint 0 lỗi |
| N3 | Nhỏ | Bỏ `DOCKER_HOST`, `DOCKER_CONTEXT` khỏi môi trường (a4ffe75); lượt 2: lệnh cố định thêm `--context default` | script-gen, orchestrator | `docker --context default ps` thấy container `pst-laravel-api-1` |
| N4 | Nhỏ | `freshLogin` chờ nút đăng nhập tối đa 10 s; TC-013 dùng `allowMissingForm` | script-gen | typecheck 0 lỗi |
| N5 | Nhỏ | TC-002/003 chờ nút đăng nhập hoặc tiêu đề tài khoản, không chờ cố định 5 s | script-gen | Nhóm thường chạy cục bộ như dự kiến |
| N6 | Nhỏ | Điền mục locator đã quan sát trong `test-data.md` | test-impl | `check:docs` không thêm lỗi |
| N7 | Nhỏ | Chuyển sang sửa kit (bài học W11); lỗi TC-005 `draft` được miễn trừ ở đồ án này | orchestrator | Không áp dụng |
| N8 | Nhỏ | Lần chạy chính thức gồm hai lệnh: nhóm thường, rồi nhóm `@lockout` với 1 worker; kiểm đủ 14 + 4 test | executor | Kiểm ở lần chạy chính thức |
| N9 | Nhỏ | Ghi ước lượng request vào `test-data.md` (khoảng 2.900–3.000 mỗi lần chạy chính thức) | test-impl | Không áp dụng |

## Kiểm lại lượt 2

Biên bản kiểm lại phần đã sửa sau lượt 1 của bước 3 (script-gen), feature toolshop-login-screen.

- **Ngày · Reviewer**: 2026-12-17 · qa-reviewer
- **Phiên bản soát**: `85e6a2c` (sửa lượt 1 ở `a4ffe75`, BUG-04 theo Q23 ở `85e6a2c`)
- **Kết luận**: Cần sửa
- **Số phát hiện còn mở**: Nghiêm trọng 0, Lớn 1, Nhỏ 3, Nghi ngờ 0 (N7, N8 chuyển sang kit và lần chạy chính thức, không tính)
- **Phạm vi · Nguồn đối chiếu**: `git show a4ffe75`, `git show 85e6a2c`; spec, `LoginPage.ts`, `AccountPage.ts`, `fixtures/index.ts`, `seed.ts`, `known-bug.ts`, `evidence.ts` (phần highlight); test-cases.csv (TC-006), test-data.md, known-issues.md (BUG-04), q-and-a.md (Q23); PW-17, PW-18, C-48, `pipeline-principles-core.md` mục 4.2, 4.3

Kết luận Cần sửa: hai phát hiện Lớn của lượt 1 (L1, L2) đã được sửa đúng hướng, và cách tách TC-006 theo BUG-04 không nới oracle. Còn một phát hiện Lớn mới (L3, TC-004 chập chờn khi máy tải nặng) cần chẩn đoán và sửa trước lần chạy chính thức, vì lần chạy đó dùng đúng điều kiện song song đã làm test đỏ.

### Phạm vi và cách kiểm
- `npm run typecheck`: 0 error. `npm run lint`: 0 error, 0 warning. `npm run test:unit`: 15/15 passed.
- `npm run check:docs -- toolshop-login-screen`: 1 ERROR (TC-005 `draft` có 0 test, đã biết, N7), 1 WARN (TC-015 `semi-auto` có test, hợp lý như lượt 1). Mục 6 (BUG id đồng bộ giữa các file) sạch sau khi thêm BUG-04.
- `npx playwright test --list`: 34 test (19 chromium, 15 unit). Chromium gồm 18 test của spec (14 nhóm thường, 4 nhóm `@lockout`) và 1 test `seed.spec.ts`; khớp 18 TC `approved` trong CSV.
- Đã đọc toàn bộ code sau sửa của các file trong phạm vi và đối chiếu với từng đề xuất của lượt 1. Không chạy test trình duyệt (Toolshop đang tắt). Các kết quả chạy do bên sửa báo (kiểm đột biến L1 đỏ; nhóm thường 13/14 trước BUG-04, TC-006 đỏ; nhóm khoá 4/4; TC-004 đỏ 2/8 lần khi máy tải nặng) được ghi là thông tin của bên sửa, không phải bằng chứng do lượt soát này tự lấy.

### Kiểm lại từng phát hiện
| # | Mức lượt 1 | Trạng thái | Bằng chứng | Ghi chú |
|---|---|---|---|---|
| L1 | Lớn | Đã sửa | Spec TC-006 ghi TD-07, gọi `page.goto('about:blank')`, kiểm `location.href` là `about:blank`, rồi mới gọi `accountPage.open()`. Bước 3 vì vậy là một lần tải trang đầy đủ, ứng dụng khởi động với token giả trong sessionStorage. Mốc của trang xuất phát không còn đúng sẵn trước bước 3 vì trang lúc đó là trang trắng | Bên sửa báo kiểm đột biến bằng token thật làm test đỏ. Theo code hiện tại, với token thật ứng dụng ở lại `/#/account`, assertion cứng `not.toHaveURL(/\/#\/account/)` fail trước `gateThenFail`, nên test vẫn đỏ thật sau khi tách BUG-04 |
| L2 | Lớn | Đã sửa | `LoginPage.submit` bắt đầu chờ response trước khi bấm, chờ `finished()` cho mọi exchange của lần gửi, rồi mới chờ mốc kết quả. TC-017 kiểm thông báo bằng `expect.soft(...).toHaveText` / `not.toHaveText` (tự thử lại) và kiểm body của chính lần gửi không có `locked`. TC-019 kiểm mọi thông báo ngay sau lần gửi của nó bằng assertion tự thử lại; request sai thứ 3 kiểm bằng `toHaveText(messageCriteria.locked)`, nên khi BUG-01 được sửa và chữ khoá hiện ra thì assertion qua và `gateThenFail` báo "đã pass ngoài dự kiến" | Ở TC-017, `toHaveText(MSG-01)` và `not.toHaveText(locked)` của lần sai 2 vẫn có thể qua ngay trên chữ cũ, nhưng phần này đã có kiểm body bù lại nên không còn chỗ bị che. Kiểm đột biến bằng `page.route` (đề xuất lượt 1) chưa có bằng chứng; với logic hiện tại, việc này không bắt buộc |
| N1 | Nhỏ | Đã sửa | test-cases.csv TC-006: title, preconditions, steps ghi sessionStorage khoá `auth-token`; notes có dòng "Thay đổi 2026-12-16"; expected giữ nguyên. Tên test khớp title mới; test-data.md TD-07 đã cập nhật | |
| N2 | Nhỏ | Đã sửa | `LoginPage.anyError` (`[data-test$="-error"]`) có trong `shownMessages()`. Thông báo lỗi của TC-009 → 013 in `JSON.stringify(shown)` nên có cả `anyError`. Giả định test id được ghi trong comment và test-data.md | Chỉ dùng để chẩn đoán, không thành oracle, đúng đề xuất |
| N3 | Nhỏ | Sửa một phần | `seed.ts` bỏ `DOCKER_HOST`, `DOCKER_CONTEXT` khỏi môi trường của lệnh seed và ghi việc này vào log | Còn thiếu `DOCKER_CONFIG` (lượt 1 đã nêu): một thư mục cấu hình khác có thể đặt `currentContext` trỏ tới daemon khác. Ngay cả khi không có biến nào, `currentContext` trong cấu hình mặc định của người dùng vẫn có thể là một context từ xa. Đề xuất: thêm `--context default` vào đầu lệnh cố định (`docker --context default exec ...`), hoặc bỏ thêm `DOCKER_CONFIG`; giữ phần ghi log |
| N4 | Nhỏ | Đã sửa | `fixtures/index.ts` `freshLogin` chờ nút tối đa `FORM_WAIT_MS` 10 s và có tuỳ chọn `allowMissingForm`. TC-013 dùng `freshLogin({ allowMissingForm: true })` với `expect.soft(... ${CORRECT})` rồi sang biến thể sau | |
| N5 | Nhỏ | Đã sửa | `loginFormAfterBack` chờ `submitButton.or(accountHeading)`; chỉ chờ thêm tối đa 5 s khi URL đã là trang đăng nhập (mốc trang cũ còn trên màn hình, PW-03). TC-002 kiểm `isVisible()` ngay trước `fill` | |
| N6 | Nhỏ | Đã sửa | test-data.md mục "Chờ bước 3" ghi tiêu đề trang tài khoản, cách đăng xuất, nút mắt, nơi lưu token; test id lỗi theo ô được ghi rõ là giả định | |
| N7 | Nhỏ | Chuyển | Việc của kit: máy kiểm tài liệu bỏ qua TC `draft` | |
| N8 | Nhỏ | Chuyển | Lần chạy chính thức dùng hai lệnh: `--grep-invert @lockout`, rồi `--grep @lockout --workers=1`; kiểm số test đã chạy là 14 + 4 (CK-EXEC-06) | |
| N9 | Nhỏ | Đã sửa | test-data.md mục "Ngân sách request (PW-24)": ước lượng khoảng 2.900 → 3.000 request, biên sai số ±20 %, trích `Chốt HITL #0 (bổ sung 3)`, executor đo lại (LPW-14) | |

### TC-006 sau khi tách BUG-04 (Q23), đối chiếu C-48 và PW-18
- **C-48, không nới oracle**: expected của TC-006 trong CSV giữ nguyên (URL `/#/auth/login`, form đăng nhập hiện, không hiện tiêu đề trang tài khoản). Cả ba ý vẫn là assertion trong spec với đúng nội dung của expected. Hai ý URL và form chỉ được khai báo là bug đã biết BUG-04 sau quyết định của chủ đồ án (PO) ở Q23, có lý do trỏ về test basis: requirement không nêu trang đích, và hai trường hợp không có token và có token giả cho trang đích khác nhau. Phần thêm mới chặt hơn chứ không lỏng hơn: một assertion cứng "không ở lại `/#/account`" và kiểm `GET /users/me` với token giả trả 401. Đạt.
- **PW-18, cổng trước `test.fail()`**: phần đang đúng (không hiện tiêu đề tài khoản, 401) mang `CORRECT`; phần bug (URL, form) giữ tên thường. `gateThenFail` được gọi một lần ở cuối, sau ảnh evidence, và không có `test.fail()` nào trước cổng. Assertion cứng "không ở lại `/#/account`" đứng trước mọi phần soft, nên nếu token giả được chấp nhận (lỗi bảo mật thật) thì test đỏ thật, không bị tính là BUG-04. Khi BUG-04 được sửa, hai assertion bug qua và `test.fail()` làm test báo "đã pass ngoài dự kiến", đúng tín hiệu PW-17. Đạt.
- **PW-17**: có tag `@BUG-04`; `tests/data/bugs.ts` có `BUG-04`; câu đầu cột `notes` của TC-006 có `BUG-04`; known-issues.md có dòng BUG-04 mức Low; mục 6 của máy kiểm tài liệu sạch. Đạt.
- **Còn thiếu (N10)**: PW-18 yêu cầu kiểm đột biến cổng một lần (cố ý làm sai phần `CORRECT`, test phải đỏ). Lần kiểm đột biến của L1 dùng token thật và đỏ ở assertion cứng, không đi qua cổng; vì vậy chưa có bằng chứng cổng của TC-006 bắt được lỗi ở phần `CORRECT`.
- `evidence.shot` highlight `submitButton` trong khi nút này không có trên trang chủ: `Evidence` dùng `locator.all()` nên không bị treo (`tests/utils/evidence.ts`, phần highlight). Không có vấn đề.

### Phát hiện mới
| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| L3 | TC-004 chập chờn khi máy tải nặng: bên sửa báo đỏ 2/8 lần, dừng ở `AccountPage.signOut()` khi chờ `nav-user-menu`. Theo code, `signOut()` bấm `nav-user-menu` ngay sau khi tiêu đề trang tài khoản hiện, không có mốc nào cho biết menu người dùng đã sẵn sàng. Trong bản này tên trên menu là "User Data not found", tức menu phụ thuộc một lần tải dữ liệu người dùng riêng. Nguyên nhân chưa xác định: có thể do script (bấm khi menu chưa sẵn sàng, hoặc bấm `nav-sign-out` khi menu chưa mở), cũng có thể do sản phẩm (menu không hiện khi lần tải dữ liệu người dùng chậm hoặc bị từ chối, nhất là khi TC-001 → 004 và TC-008 cùng đăng nhập `customer` song song). Nhóm thường của lần chạy chính thức chạy song song với số worker mặc định, tức đúng điều kiện đã làm test đỏ | `tests/pages/AccountPage.ts :: signOut`; spec TC-004 bước 1; `playwright.config.ts` (`fullyParallel: true`, `retries: 0` khi không chạy trên CI, `workers` mặc định); báo cáo chạy của bên sửa | Lớn | Theo `pipeline-principles-core.md` mục 4.3, nếu chạy chính thức khi còn chỗ dễ làm sai kết quả thì phải chạy lại và chụp lại evidence. (1) Chẩn đoán ở thư mục nháp: `-g TC-004 --repeat-each=8`, chạy song song, thêm `CPU_THROTTLE=4`, bật trace; ở lần đỏ, đọc trace xem `nav-user-menu` có trên DOM không và response của lần tải dữ liệu người dùng trả mã gì (đặc biệt 401 / 429). (2) Nếu do script: `signOut()` chờ `nav-user-menu` hiện với giới hạn rõ và thông báo lỗi riêng, mở menu theo kiểu thử lại tới khi `nav-sign-out` hiện (`expect(async () => { ... }).toPass({ timeout })`), rồi mới bấm. (3) Nếu do sản phẩm (menu không hiện): ghi quan sát và hỏi PO ở q-and-a.md trước khi tính bug; không nới thời gian chờ để che. Sau khi sửa, chạy lại đúng lệnh chẩn đoán, yêu cầu 8/8 xanh |
| N10 | Kiểm đột biến cổng PW-18 của TC-006 chưa có bằng chứng (xem mục TC-006 ở trên) | PW-18 ý "Kiểm đột biến cổng một lần"; spec TC-006 | Nhỏ | Ở một lần chạy thử không ghi vào `qa-runs/`, trong bản nháp không commit: truyền token thật của customer cho `getMe` ở assertion 401 (phần `CORRECT`); test phải đỏ với thông báo "Cổng PW-18". Ghi kết quả vào bảng "Xử lý sau review" |
| N11 | Bảng "Xử lý sau review" của lượt 1 vẫn trống, dù các phát hiện đã được sửa ở `a4ffe75` | Mục "Xử lý sau review" ở trên; C-24 | Nhỏ | Bên sửa điền cách xử lý, người xử lý và kết quả tự kiểm cho L1 → N9, và thêm dòng cho L3, N10, N11 |

### Việc cần làm trước lần chạy chính thức (xếp theo mức độ)
1. Lớn: L3. Chẩn đoán TC-004 khi máy tải nặng rồi sửa theo nguyên nhân tìm được. Lượt soát tiếp chỉ kiểm phần thay đổi của `AccountPage.signOut()` / TC-004 và kết quả lệnh chẩn đoán.
2. Nhỏ: N3 (phần còn lại), N10, N11; sửa cùng lượt hoặc ghi vào "Xử lý sau review". Các mục này không chặn lần chạy chính thức.
3. Chuyển: N7 (kit), N8 (hai lệnh chạy chính thức, kiểm 14 + 4 test đã chạy).

### Xử lý sau review lượt 2
| # | Mức | Cách xử lý | Người xử lý | Kết quả tự kiểm |
|---|---|---|---|---|
| L3 | Lớn | Chạy chẩn đoán TC-004 lặp 8 lần song song khi máy không tải: 8/8 đạt, không tái hiện được. Nguyên nhân khả dĩ là menu người dùng chỉ hiện sau khi ứng dụng tải xong dữ liệu người dùng, chậm hơn tiêu đề trang tài khoản khi nhiều phiên đăng nhập cùng lúc. Đăng xuất là bước thao tác, không phải oracle, nên `signOut()` chờ có giới hạn (15 s) cho menu hiện và mở lại menu tới khi thấy mục Sign out. Menu không bao giờ hiện thì test vẫn đỏ với thông báo rõ | orchestrator | typecheck, lint 0 lỗi; theo dõi ở lần chạy chính thức |
| N3 | Nhỏ | Lệnh seed cố định thành `docker --context default exec pst-laravel-api-1 php artisan migrate:fresh --seed --force` | orchestrator | `docker --context default ps` thấy đủ container của Toolshop |
| N10 | Nhỏ | Kiểm đột biến cổng PW-18 một lần: tạm đổi kỳ vọng phần CORRECT (`/users/me` trả 401) thành 200 | orchestrator | Cổng báo "phần (dự kiến đúng) phải xanh", test đỏ thật, không bị tính là BUG-04; đã hoàn nguyên |
| N11 | Nhỏ | Điền bảng "Xử lý sau review" của lượt 1 | orchestrator | Đủ 11 dòng |
