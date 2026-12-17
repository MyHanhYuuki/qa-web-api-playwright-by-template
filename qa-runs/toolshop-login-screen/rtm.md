# RTM: toolshop-login-screen

Ma trận truy vết AC → viewpoint → test case → kết quả → bug của `toolshop-login-screen`, tạo tự động bằng `npm run rtm` (không sửa tay).

- **Lần chạy**: gốc (full) [run-20261217-161051.json](run-results/run-20261217-161051.json); gộp tập con mới hơn: [run-20261217-161109.json](run-results/run-20261217-161109.json)
- **Nguồn**: [requirement](requirement/requirement.md) · [viewpoint.csv](viewpoint.csv) · [test-cases.csv](test-cases.csv) · [defects.md](defects.md)

## ⚠️ Cảnh báo
- Số test trong lần chạy gốc run-20261217-161051.json (15) khác số TC automatable trong test-cases.csv (18)

## Tóm tắt
| Chỉ số | Giá trị |
|---|---|
| AC có test case | **7/7** (100%) |
| AC đạt (mọi TC liên quan đều Passed) | **1/7** (14%) |
| Test case | 19: ✅ Passed 11 · ❌ Failed 8 |
| Flaky · cần làm tay | 0 · 1 |
| Viewpoint | 24 trong phạm vi, đều có TC · 5 ngoài phạm vi |
| Bug đang mở | [BUG-04](defects.md#bug-04-đăng-nhập-mở-trang-tài-khoản-với-token-giả-thì-về-trang-chủ-thay-vì-trang-đăng-nhập), [BUG-02](defects.md#bug-02-đăng-nhập-bấm-login-khi-bỏ-trống-email-hoặc-mật-khẩu-không-báo-ô-bắt-buộc), [BUG-03](defects.md#bug-03-đăng-nhập-email-sai-định-dạng-không-được-báo-sai-định-dạng), [BUG-01](defects.md#bug-01-đăng-nhập-không-khoá-tài-khoản-sau-3-lần-sai-mật-khẩu-liên-tiếp-đăng-nhập-đúng-sau-đó-vẫn-thành-công) |

> **Kết quả** so với expected của test case. Test của bug đã biết dùng `test.fail()`: Playwright và file run ghi "passed" (fail đúng dự kiến), còn RTM ghi **Failed** vì web chưa làm đúng expected.

## Theo AC
| AC | Yêu cầu | Viewpoint | TC | Passed | Failed | Khác | Bug | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| AC-1 | Người dùng chưa đăng nhập, ở trang đăng nhập, nhập thông tin hợp lệ thì được đăng nhập vào tài khoản của mình. | 8 | 8 | 7 | 1 | 0 | [BUG-04](defects.md#bug-04-đăng-nhập-mở-trang-tài-khoản-với-token-giả-thì-về-trang-chủ-thay-vì-trang-đăng-nhập) | ❌ Chưa đạt (có bug) |
| AC-2 | Bấm nút Login khi chưa nhập gì thì hệ thống thông báo email và mật khẩu là bắt buộc. | 3 | 3 | 0 | 3 | 0 | [BUG-02](defects.md#bug-02-đăng-nhập-bấm-login-khi-bỏ-trống-email-hoặc-mật-khẩu-không-báo-ô-bắt-buộc) | ❌ Chưa đạt (có bug) |
| AC-3 | Nhập email sai định dạng thì hệ thống thông báo email viết sai định dạng. | 2 | 2 | 0 | 2 | 0 | [BUG-03](defects.md#bug-03-đăng-nhập-email-sai-định-dạng-không-được-báo-sai-định-dạng) | ❌ Chưa đạt (có bug) |
| AC-4 | Nhập email đúng định dạng và mật khẩu ngẫu nhiên (khách không có trong cơ sở dữ liệu) thì hệ thống thông báo có gì đó sai với email hoặc mật khẩu. | 3 | 3 | 3 | 0 | 0 | – | ✅ Đạt |
| AC-5 | Sau 3 lần nhập sai mật khẩu liên tiếp, tài khoản bị khoá và hệ thống hiển thị thông báo khoá. | 7 | 3 | 1 | 2 | 0 | [BUG-01](defects.md#bug-01-đăng-nhập-không-khoá-tài-khoản-sau-3-lần-sai-mật-khẩu-liên-tiếp-đăng-nhập-đúng-sau-đó-vẫn-thành-công) | ❌ Chưa đạt (có bug) |
| AC-6 | Thông báo lỗi đăng nhập không tiết lộ email có tồn tại hay không. | 3 | 2 | 1 | 1 | 0 | [BUG-01](defects.md#bug-01-đăng-nhập-không-khoá-tài-khoản-sau-3-lần-sai-mật-khẩu-liên-tiếp-đăng-nhập-đúng-sau-đó-vẫn-thành-công) | ❌ Chưa đạt (có bug) |
| AC-7 | Mọi thông báo lỗi của màn hình đăng nhập bằng tiếng Anh. | 1 | 2 | 1 | 1 | 0 | [BUG-01](defects.md#bug-01-đăng-nhập-không-khoá-tài-khoản-sau-3-lần-sai-mật-khẩu-liên-tiếp-đăng-nhập-đúng-sau-đó-vẫn-thành-công) | ❌ Chưa đạt (có bug) |

## Chi tiết
| AC | Viewpoint | Test case | Kỹ thuật | Tự động | Kết quả | Lần chạy | Bug |
|---|---|---|---|---|---|---|---|
| AC-1 | TVP-001 | [TC-001](evidence/all-cases/TC-001/README.md) Happy path: customer đăng nhập bằng email và mật khẩu hợp lệ | EP | automatable | ✅ Passed | run-20261217-161051 | – |
| AC-1 | TVP-028 | [TC-002](evidence/all-cases/TC-002/README.md) Thao tác gửi: đăng nhập bằng phím Enter, rồi Back và gửi lại form | Error Guessing | automatable | ✅ Passed | run-20261217-161051 | – |
| AC-1 | TVP-018 | [TC-003](evidence/all-cases/TC-003/README.md) Giữ phiên: tải lại trang và Back về trang đăng nhập không làm mất phiên | State Transition | automatable | ✅ Passed | run-20261217-161051 | – |
| AC-1 | TVP-026 | [TC-004](evidence/all-cases/TC-004/README.md) Đăng xuất rồi Back hoặc mở /#/account thì về trang đăng nhập; đăng nhập lại được | State Transition | automatable | ✅ Passed | run-20261217-161051 | – |
| AC-1 | TVP-016 | [TC-005](evidence/all-cases/TC-005/README.md) Kiểm soát truy cập: chưa đăng nhập mở trang tài khoản và trang con thì về trang đăng nhập | EP | automatable | ✅ Passed | run-20261217-161051 | – |
| AC-1 | TVP-017 | [TC-006](evidence/all-cases/TC-006/README.md) Kiểm soát truy cập: token giả trong sessionStorage (khoá auth-token) không vào được trang tài khoản | Error Guessing | automatable | ❌ Failed (bug đã biết) | run-20261217-161051 | [BUG-04](defects.md#bug-04-đăng-nhập-mở-trang-tài-khoản-với-token-giả-thì-về-trang-chủ-thay-vì-trang-đăng-nhập) |
| AC-1 | TVP-019 | [TC-007](evidence/all-cases/TC-007/README.md) Ô mật khẩu che ký tự, nút mắt hiện / ẩn mật khẩu | State Transition | automatable | ✅ Passed | run-20261217-161051 | – |
| AC-1 | TVP-027 | [TC-008](evidence/all-cases/TC-008/README.md) Đoán lỗi dữ liệu: email hoa / thường, khoảng trắng đầu cuối ở email và mật khẩu | Error Guessing | automatable | ✅ Passed | run-20261217-161051 | – |
| AC-2 | TVP-002 | [TC-009](evidence/all-cases/TC-009/README.md) Bấm Login khi cả email và mật khẩu trống | Decision Table | automatable | ❌ Failed (bug đã biết) | run-20261217-161051 | [BUG-02](defects.md#bug-02-đăng-nhập-bấm-login-khi-bỏ-trống-email-hoặc-mật-khẩu-không-báo-ô-bắt-buộc) |
| AC-2 | TVP-003 | [TC-010](evidence/all-cases/TC-010/README.md) Bấm Login khi chỉ trống email, mật khẩu có giá trị | Decision Table | automatable | ❌ Failed (bug đã biết) | run-20261217-161051 | [BUG-02](defects.md#bug-02-đăng-nhập-bấm-login-khi-bỏ-trống-email-hoặc-mật-khẩu-không-báo-ô-bắt-buộc) |
| AC-2 | TVP-004 | [TC-011](evidence/all-cases/TC-011/README.md) Bấm Login khi chỉ trống mật khẩu, email hợp lệ | Decision Table | automatable | ❌ Failed (bug đã biết) | run-20261217-161051 | [BUG-02](defects.md#bug-02-đăng-nhập-bấm-login-khi-bỏ-trống-email-hoặc-mật-khẩu-không-báo-ô-bắt-buộc) |
| AC-3 | TVP-005 | [TC-012](evidence/all-cases/TC-012/README.md) Email sai định dạng thiếu @ | EP | automatable | ❌ Failed (bug đã biết) | run-20261217-161051 | [BUG-03](defects.md#bug-03-đăng-nhập-email-sai-định-dạng-không-được-báo-sai-định-dạng) |
| AC-3 | TVP-006 | [TC-013](evidence/all-cases/TC-013/README.md) Biến thể email sai định dạng: thiếu tên miền, có khoảng trắng, hai dấu @ | EP | automatable | ❌ Failed (bug đã biết) | run-20261217-161051 | [BUG-03](defects.md#bug-03-đăng-nhập-email-sai-định-dạng-không-được-báo-sai-định-dạng) |
| AC-4 | TVP-027 | [TC-008](evidence/all-cases/TC-008/README.md) Đoán lỗi dữ liệu: email hoa / thường, khoảng trắng đầu cuối ở email và mật khẩu | Error Guessing | automatable | ✅ Passed | run-20261217-161051 | – |
| AC-4 | TVP-007 | [TC-014](evidence/all-cases/TC-014/README.md) Email đúng định dạng không có trong hệ thống, mật khẩu ngẫu nhiên | EP | automatable | ✅ Passed | run-20261217-161051 | – |
| AC-4 | TVP-008;TVP-009 | [TC-016](evidence/all-cases/TC-016/README.md) customer2 sai mật khẩu và email không tồn tại cho cùng phản hồi | EP | automatable | ✅ Passed | run-20261217-161109 | – |
| AC-5 | TVP-010;TVP-013 | [TC-017](evidence/all-cases/TC-017/README.md) Biên khoá: 2 lần sai chưa khoá; đăng nhập đúng đặt lại bộ đếm | BVA | automatable | ✅ Passed | run-20261217-161109 | – |
| AC-5 | TVP-011;TVP-025;TVP-012;TVP-024;TVP-015 | [TC-018](evidence/all-cases/TC-018/README.md) Khoá sau đúng 3 lần sai; lần sai thứ 4 và đăng nhập đúng sau khoá; phản hồi giống email không tồn tại | State Transition | automatable | ❌ Failed (bug đã biết) | run-20261217-161109 | [BUG-01](defects.md#bug-01-đăng-nhập-không-khoá-tài-khoản-sau-3-lần-sai-mật-khẩu-liên-tiếp-đăng-nhập-đúng-sau-đó-vẫn-thành-công) |
| AC-5 | TVP-014 | [TC-019](evidence/all-cases/TC-019/README.md) Bấm Login hai lần nhanh khi sai mật khẩu: mỗi request tới server tính 1 lần | Error Guessing | automatable | ❌ Failed (bug đã biết) | run-20261217-161109 | [BUG-01](defects.md#bug-01-đăng-nhập-không-khoá-tài-khoản-sau-3-lần-sai-mật-khẩu-liên-tiếp-đăng-nhập-đúng-sau-đó-vẫn-thành-công) |
| AC-6 | TVP-008;TVP-009 | [TC-016](evidence/all-cases/TC-016/README.md) customer2 sai mật khẩu và email không tồn tại cho cùng phản hồi | EP | automatable | ✅ Passed | run-20261217-161109 | – |
| AC-6 | TVP-011;TVP-025;TVP-012;TVP-024;TVP-015 | [TC-018](evidence/all-cases/TC-018/README.md) Khoá sau đúng 3 lần sai; lần sai thứ 4 và đăng nhập đúng sau khoá; phản hồi giống email không tồn tại | State Transition | automatable | ❌ Failed (bug đã biết) | run-20261217-161109 | [BUG-01](defects.md#bug-01-đăng-nhập-không-khoá-tài-khoản-sau-3-lần-sai-mật-khẩu-liên-tiếp-đăng-nhập-đúng-sau-đó-vẫn-thành-công) |
| AC-7 | TVP-015 | [TC-015](evidence/all-cases/TC-015/README.md) Thông báo lỗi của màn hình đăng nhập bằng tiếng Anh | EP | semi-auto | ✅ Passed | run-20261217-161051 | – |
| AC-7 | TVP-011;TVP-025;TVP-012;TVP-024;TVP-015 | [TC-018](evidence/all-cases/TC-018/README.md) Khoá sau đúng 3 lần sai; lần sai thứ 4 và đăng nhập đúng sau khoá; phản hồi giống email không tồn tại | State Transition | automatable | ❌ Failed (bug đã biết) | run-20261217-161109 | [BUG-01](defects.md#bug-01-đăng-nhập-không-khoá-tài-khoản-sau-3-lần-sai-mật-khẩu-liên-tiếp-đăng-nhập-đúng-sau-đó-vẫn-thành-công) |

## Viewpoint ngoài phạm vi (đã cân nhắc, không test lần này)
| Viewpoint | AC | Nội dung | Nguồn quyết định |
|---|---|---|---|
| TVP-020 | - | Bảo mật chuyên sâu: SQL injection, XSS trong ô email và mật khẩu | intake mục 5 (ngoài phạm vi) |
| TVP-021 | - | Đăng ký tài khoản (liên kết Register your account) | RN-01 |
| TVP-022 | - | Quên mật khẩu (liên kết Forgot your Password?) | Q16;Q15 |
| TVP-023 | - | Tài nguyên bên thứ ba (cdnjs font-awesome) tải được | O-04;C-47 |
| TVP-029 | - | Tài khoản admin (vai khác) đăng nhập và quyền theo vai | Q15; HITL #1 (user story là khách hàng) |
