# Kiểm thử màn hình đăng nhập Toolshop (Playwright)

Đồ án kiểm thử một tính năng, đăng nhập của web shop Toolshop, bằng Playwright (UI và API), dựng từ mẫu qa-agent-kit topic `web-api-playwright`.

- **Hệ thống được test**: Toolshop `sprint5-with-bugs`, chạy cục bộ bằng Docker
- **Phạm vi**: màn hình đăng nhập, 7 AC, 19 test case
- **Kết quả**: 11 Passed, 8 Failed do 4 bug đã biết (BUG-01 → BUG-04)
- **Công cụ**: Playwright, TypeScript, Node.js
- **Phiên bản kit**: qa-agent-kit v0.2.0, bản trước khi đưa các bài học của đồ án này về kit. Kit về sau có thể khác ở cách chạy chính thức và mẫu tài liệu; đồ án giữ nguyên phiên bản đã dùng.
- **Cập nhật**: 2026-12-18

## Summary (English)

- **System under test**: Toolshop `sprint5-with-bugs` (Practice Software Testing), run locally with Docker
- **Scope**: login screen `/#/auth/login` and login API `POST /users/login`, 7 AC, 19 test cases
- **Outcome**: last official run 2026-12-17: 11 Passed, 8 Failed due to 4 known bugs (BUG-01 → BUG-04); AC met 1/7
- **Approach**: full test process on a single feature with Playwright (UI and API), TypeScript, built from the qa-agent-kit template, topic `web-api-playwright`; each step has an executing agent, a reviewing agent and a human approval gate (HITL #0 → #3)
- **How to run**: section [Cách chạy](#cách-chạy) (in Vietnamese)
- **Documents**: [test plan](docs/ke-hoach-kiem-thu.md), [triage](qa-runs/toolshop-login-screen/triage.md), [bug reports](qa-runs/toolshop-login-screen/defects.md), [traceability matrix](qa-runs/toolshop-login-screen/rtm.md)

## Tóm tắt

Đồ án chạy trọn quy trình kiểm thử trên một tính năng duy nhất là đăng nhập: tiếp nhận yêu cầu, phân tích đặc tả và khám phá, thiết kế test case, viết test tự động, chạy chính thức, phân loại kết quả, viết bug report và ma trận truy vết.

Mục đích là kiểm tra mẫu qa-agent-kit, topic `web-api-playwright`, từ đầu đến cuối trên một hệ thống thật. Mỗi bước có agent thực hiện, agent soát lại và cổng duyệt của người (HITL #0 → #3).

## Hệ thống được test

- **Toolshop** (Practice Software Testing), bản `sprint5-with-bugs`: web shop bán dụng cụ, có cài sẵn lỗi để luyện kiểm thử.
- **Bản công khai để tham chiếu**: https://with-bugs.practicesoftwaretesting.com (cùng phiên bản; chỉ dùng để đối chiếu, bản công khai có thể mới hơn).
- **Mã nguồn**: https://github.com/testsmith-io/practice-software-testing
- **Nơi chạy test**: bản sao Toolshop chạy bằng Docker trên máy cục bộ, UI http://127.0.0.1:4200, API http://127.0.0.1:8091. Test chỉ gửi request tới các đích trong `qa-targets.json`.

Đồ án dùng hai bản Toolshop có cùng mã nguồn và cùng bộ lỗi cài sẵn:

| | Bản công khai | Bản chạy test |
|---|---|---|
| Địa chỉ | https://with-bugs.practicesoftwaretesting.com | http://127.0.0.1:4200 (UI), http://127.0.0.1:8091 (API) |
| Người dựng và vận hành | Tác giả Toolshop host sẵn trên Internet | Người chạy đồ án tự dựng bằng Docker từ mã nguồn gốc |
| Phiên bản | `sprint5-with-bugs` (có thể được cập nhật mới hơn) | `sprint5-with-bugs` |
| Vai trò trong đồ án | Để người đọc xem trực tiếp sản phẩm được test | Nơi chạy toàn bộ test và thu bằng chứng |

Bản `sprint5-with-bugs` có lỗi được cài sẵn ở nhiều chỗ ngoài tính năng đăng nhập. Ví dụ trên trang chủ:

- logo trên thanh menu và biểu tượng cạnh mục "Search" không hiển thị, vì hai thẻ ảnh trỏ tới file `broken.png` không tồn tại;
- tiêu đề bộ lọc ghi "Sorth" thay cho "Sort", mục menu ghi "Contakt" thay cho "Contact".

Các lỗi này nằm ngoài phạm vi của đồ án nên không được báo cáo.

Lý do không chạy test trên bản công khai:

1. Nhóm test khoá tài khoản seed lại cơ sở dữ liệu Toolshop.
2. Một lần chạy gửi khoảng 3.000 request, trong đó có nhiều lần đăng nhập sai; lưu lượng này không được gửi tới máy chủ công khai của người khác.
3. Dữ liệu của bản demo công khai dùng chung với nhiều người, nên kết quả trên đó không lặp lại được.

Chi tiết: `docs/he-thong-duoc-test.md`.

## Phạm vi

**Trong phạm vi**

- Màn hình đăng nhập `/#/auth/login` và API đăng nhập `POST /users/login`.
- Thông báo lỗi: bỏ trống, email sai định dạng, sai thông tin, thông báo bằng tiếng Anh, không tiết lộ email có tồn tại hay không.
- Khoá tài khoản sau 3 lần sai mật khẩu liên tiếp (ticket LOGIN-12).
- Chuyển hướng sau đăng nhập, giữ phiên, đăng xuất, kiểm soát truy cập trang tài khoản khi chưa đăng nhập.

**Ngoài phạm vi**

- Đăng ký, quên mật khẩu, vai quản trị, giỏ hàng, thanh toán.
- Hiệu năng, kiểm thử tải, bảo mật chuyên sâu.

## Kết quả

Lần chạy chính thức cuối cùng: 2026-12-17, 19/19 test case đã chạy.

| Chỉ số | Giá trị |
|---|---|
| Test case | 19 |
| Passed | 11 |
| Failed | 8, đều do bug đã biết |
| Bug mới ngoài danh sách | 0 |
| Not run | 0 |
| AC đạt | 1/7 |

Chỉ AC-4 đạt. AC-1, AC-2, AC-3 chưa đạt vì có bug (BUG-04, BUG-02, BUG-03). AC-5, AC-6 và AC-7 chưa đạt vì TC-018 nối cả ba AC và fail do BUG-01: phản hồi và thông báo lúc tài khoản bị khoá chưa kiểm được khi BUG-01 còn.

| Bug | Nội dung | Severity |
|---|---|---|
| BUG-01 | Không khoá tài khoản sau 3 lần sai mật khẩu liên tiếp; đăng nhập đúng sau đó vẫn thành công | High |
| BUG-02 | Bấm Login khi bỏ trống email hoặc mật khẩu không báo ô bắt buộc | Medium |
| BUG-03 | Email sai định dạng không được báo sai định dạng | Medium |
| BUG-04 | Mở trang tài khoản với token giả thì về trang chủ thay vì trang đăng nhập | Low |

Ngoài bốn bug trên, một quan sát khác (menu người dùng hiện "User Data not found" sau khi đăng nhập đúng) đã được duyệt là BUG-05, severity Low; bug report sẽ viết ở đợt sau.

**Tiêu chí kết thúc** (`docs/ke-hoach-kiem-thu.md` mục 7): chưa đạt toàn bộ. BUG-01 mức High còn mở, và chưa có báo cáo hoàn tất. Mục đích của đồ án là kiểm tra mẫu qa-agent-kit, nên feature được để mở cùng các bug đã biết. Nhóm tiêu chí quy trình đạt, trừ ngoại lệ đã chấp nhận: BUG-05 chưa có test bắt (xem `known-issues.md`).

Chi tiết: `qa-runs/toolshop-login-screen/triage.md` (kết quả, quyết định HITL #3, giới hạn đã biết), `defects.md` và `rtm.md` trong cùng thư mục.

## Cách chạy

**Yêu cầu**: Node.js, Docker, Git.

1. Dựng Toolshop cục bộ:
   - clone https://github.com/testsmith-io/practice-software-testing;
   - chạy bản `sprint5-with-bugs` bằng Docker theo README của repo đó, sao cho UI ở http://127.0.0.1:4200 và API ở http://127.0.0.1:8091;
   - Toolshop không đi kèm repo này vì giấy phép của Toolshop không cho phân phối lại.
2. Cài gói của đồ án:

   ```bash
   npm ci
   npx playwright install chromium
   ```

3. Đặt mật khẩu tài khoản khách của Toolshop vào biến môi trường `TOOLSHOP_CUSTOMER_PASSWORD` trên dòng lệnh (không ghi vào file commit). Mật khẩu lấy từ tài liệu của Toolshop.
4. Chạy lần chạy chính thức, gồm hai lệnh theo thứ tự:

   ```bash
   npm run test:run -- toolshop-login-screen --official --grep-invert @lockout
   npm run test:run -- toolshop-login-screen --official --grep @lockout --workers=1
   ```

   - Lệnh đầu chạy nhóm thường.
   - Lệnh sau chạy nhóm khoá tài khoản `@lockout` với một worker.
   - Nhóm này cần container API của Toolshop tên `pst-laravel-api-1` (tên dự án Docker Compose là `pst`) trên Docker context `default`; kiểm bằng `docker --context default ps`.
   - Máy không có lệnh `docker` thì nhóm bị bỏ qua kèm lý do; tên container khác thì lệnh seed báo lỗi môi trường.
   - Nhóm này **seed lại cơ sở dữ liệu của Toolshop cục bộ** hai lần bằng lệnh cố định `docker --context default exec pst-laravel-api-1 php artisan migrate:fresh --seed --force`, nên mọi dữ liệu đã đổi trên Toolshop cục bộ sẽ mất.
   - Nhóm này không chạy trên CI.
5. Sinh lại ma trận truy vết và kiểm tài liệu:

   ```bash
   npm run rtm -- toolshop-login-screen
   npm run check:docs -- toolshop-login-screen
   ```

Kết quả chạy ghi vào `qa-runs/toolshop-login-screen/run-results/`.

### Kiểm tra tự động (CI)

Workflow `.github/workflows/checks.yml` chạy ở mỗi lần push lên `main` và mỗi pull request.

- **Kiểm**: `typecheck`, `lint`, `test:unit`, `check:docs`; `rtm` dựng lại từ kết quả lần chạy chính thức đã commit và phải khớp bản trong `qa-runs/`.
- **Không kiểm**: test tới Toolshop; kết quả đó là của lần chạy chính thức cục bộ.
- **Bảng tóm tắt**: lấy từ kết quả thật của từng bước.

## Bản đồ repo

| Đường dẫn | Nội dung |
|---|---|
| `docs/he-thong-duoc-test.md` | Hệ thống được test, nguồn, lý do chạy cục bộ, giấy phép |
| `docs/ke-hoach-kiem-thu.md` | Kế hoạch kiểm thử: phạm vi, rủi ro, cách tiếp cận, tiêu chí bắt đầu và dừng |
| `docs/ai-log.md` | Nhật ký dùng AI |
| `docs/input/` | Tài liệu đầu vào nguyên bản: user story, ticket, kế hoạch test cũ, thông tin môi trường |
| `docs/qa-kit/` | Tài liệu của qa-agent-kit: luật, pipeline, mẫu, bài học |
| `qa-runs/toolshop-login-screen/intake.md` | Biên bản tiếp nhận yêu cầu, đích được phép, ngân sách request |
| `qa-runs/toolshop-login-screen/requirement/requirement.md` | Requirement: user story và 7 AC |
| `qa-runs/toolshop-login-screen/spec-review.md` | Phân tích đặc tả và quan sát khi khám phá |
| `qa-runs/toolshop-login-screen/q-and-a.md` | Phiếu hỏi đáp và quyết định của người duyệt |
| `qa-runs/toolshop-login-screen/viewpoint.csv` | Viewpoint (góc nhìn test) theo AC |
| `qa-runs/toolshop-login-screen/test-cases.csv` | 19 test case |
| `qa-runs/toolshop-login-screen/test-data.md` | Dữ liệu test và thông báo nguyên văn |
| `qa-runs/toolshop-login-screen/known-issues.md` | Bug thấy trước lần chạy chính thức |
| `qa-runs/toolshop-login-screen/improvements.md` | Đề xuất cải thiện, không phải bug |
| `qa-runs/toolshop-login-screen/triage.md` | Phân loại kết quả lần chạy chính thức, quyết định HITL #3 |
| `qa-runs/toolshop-login-screen/defects.md` | Bug report BUG-01 → BUG-04 |
| `qa-runs/toolshop-login-screen/rtm.md` | Ma trận truy vết AC → test case → kết quả → bug (sinh tự động) |
| `qa-runs/toolshop-login-screen/evidence/` | Ảnh, video, tái hiện độc lập theo bug và theo test case |
| `qa-runs/toolshop-login-screen/reviews/` | Biên bản review từng bước |
| `tests/specs/` | Test Playwright của feature |
| `tests/pages/`, `tests/data/`, `tests/fixtures/`, `tests/utils/` | Page Object, dữ liệu test, fixture, guard đích được phép, helper seed |
| `tests/repro/` | Script tái hiện bug độc lập với code test |
| `scripts/` | Script chạy chính thức, evidence, RTM, kiểm tài liệu |
| `qa-targets.json` | Danh sách đích được phép |

## Giấy phép của Toolshop

Toolshop (Practice Software Testing) có giấy phép riêng: không được dùng cho mục đích thương mại, host công khai hay phân phối lại nếu chưa có cho phép bằng văn bản của tác giả (xem LICENSE trong repo gốc). Repo này không chứa mã nguồn hay ảnh Docker của Toolshop; người chạy tự clone repo gốc và dựng theo hướng dẫn của repo đó.

## Lịch sử thay đổi

| Ngày | Thay đổi |
|---|---|
| 2026-12-15 | Tạo README của đồ án |
| 2026-12-17 | Cập nhật kết quả lần chạy chính thức cuối, trạng thái tiêu chí kết thúc, điều kiện của nhóm `@lockout` và các AC đạt / chưa đạt |
| 2026-12-18 | Thêm bảng so sánh bản công khai và bản chạy test, và ví dụ về các lỗi cài sẵn ngoài phạm vi trên trang chủ |
| 2026-12-18 | Ghi phiên bản kit dùng để dựng đồ án |
| 2026-12-22 | Thêm mục "Kiểm tra tự động (CI)" |
| 2026-12-24 | Thêm mục Summary (English) |
