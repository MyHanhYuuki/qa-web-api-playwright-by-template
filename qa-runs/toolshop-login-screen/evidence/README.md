# Evidence: toolshop-login-screen

Mục lục bằng chứng test của `toolshop-login-screen` theo bug và theo test case; chi tiết nằm trong README của từng thư mục.

- **Tạo bởi**: `npm run test:evidence` · 2026-12-17T16:12:19.312Z
- **Số liệu**: 19 test case · 4 thư mục bug
- **Nội dung**: ảnh khung đỏ và dòng "Cần xem"; test case có bug có thêm video
- **Tái hiện độc lập**: thư mục `manual/` của từng bug (`npm run repro`)

## Bug (theo ticket)
| Ticket_BUG | Nội dung | Thư mục |
|---|---|---|
| [id_bug_1]_BUG-01 | TC-018 | [bugs/[id_bug_1]_BUG-01/TC-018](<bugs/[id_bug_1]_BUG-01/TC-018/README.md>) |
| [id_bug_1]_BUG-01 | TC-019 | [bugs/[id_bug_1]_BUG-01/TC-019](<bugs/[id_bug_1]_BUG-01/TC-019/README.md>) |
| [id_bug_1]_BUG-01 | Tái hiện độc lập | [bugs/[id_bug_1]_BUG-01/manual](<bugs/[id_bug_1]_BUG-01/manual/README.md>) |
| [id_bug_2]_BUG-02 | TC-009 | [bugs/[id_bug_2]_BUG-02/TC-009](<bugs/[id_bug_2]_BUG-02/TC-009/README.md>) |
| [id_bug_2]_BUG-02 | TC-010 | [bugs/[id_bug_2]_BUG-02/TC-010](<bugs/[id_bug_2]_BUG-02/TC-010/README.md>) |
| [id_bug_2]_BUG-02 | TC-011 | [bugs/[id_bug_2]_BUG-02/TC-011](<bugs/[id_bug_2]_BUG-02/TC-011/README.md>) |
| [id_bug_2]_BUG-02 | Tái hiện độc lập | [bugs/[id_bug_2]_BUG-02/manual](<bugs/[id_bug_2]_BUG-02/manual/README.md>) |
| [id_bug_3]_BUG-03 | TC-012 | [bugs/[id_bug_3]_BUG-03/TC-012](<bugs/[id_bug_3]_BUG-03/TC-012/README.md>) |
| [id_bug_3]_BUG-03 | TC-013 | [bugs/[id_bug_3]_BUG-03/TC-013](<bugs/[id_bug_3]_BUG-03/TC-013/README.md>) |
| [id_bug_3]_BUG-03 | Tái hiện độc lập | [bugs/[id_bug_3]_BUG-03/manual](<bugs/[id_bug_3]_BUG-03/manual/README.md>) |
| [id_bug_4]_BUG-04 | TC-006 | [bugs/[id_bug_4]_BUG-04/TC-006](<bugs/[id_bug_4]_BUG-04/TC-006/README.md>) |
| [id_bug_4]_BUG-04 | Tái hiện độc lập | [bugs/[id_bug_4]_BUG-04/manual](<bugs/[id_bug_4]_BUG-04/manual/README.md>) |

## Tất cả test case

### Đăng nhập Toolshop: nhóm @lockout (customer2)
| Test case | Kết quả | Thư mục |
|---|---|---|
| TC-016 customer2 sai mật khẩu và email không tồn tại cho cùng phản hồi | ✅ Passed | [all-cases/TC-016](all-cases/TC-016/README.md) |
| TC-017 Biên khoá: 2 lần sai chưa khoá; đăng nhập đúng đặt lại bộ đếm | ✅ Passed | [all-cases/TC-017](all-cases/TC-017/README.md) |
| TC-018 Khoá sau đúng 3 lần sai; lần sai thứ 4 và đăng nhập đúng sau khoá; phản hồi giống email không tồn tại | ❌ Failed · Bug: BUG-01 | [all-cases/TC-018](all-cases/TC-018/README.md) |
| TC-019 Bấm Login hai lần nhanh khi sai mật khẩu: mỗi request tới server tính 1 lần | ❌ Failed · Bug: BUG-01 | [all-cases/TC-019](all-cases/TC-019/README.md) |

### Đăng nhập Toolshop: nhóm thường › AC-1: đăng nhập, phiên, kiểm soát truy cập
| Test case | Kết quả | Thư mục |
|---|---|---|
| TC-001 Happy path: customer đăng nhập bằng email và mật khẩu hợp lệ | ✅ Passed | [all-cases/TC-001](all-cases/TC-001/README.md) |
| TC-002 Thao tác gửi: đăng nhập bằng phím Enter, rồi Back và gửi lại form | ✅ Passed | [all-cases/TC-002](all-cases/TC-002/README.md) |
| TC-003 Giữ phiên: tải lại trang và Back về trang đăng nhập không làm mất phiên | ✅ Passed | [all-cases/TC-003](all-cases/TC-003/README.md) |
| TC-004 Đăng xuất rồi Back hoặc mở /#/account thì về trang đăng nhập; đăng nhập lại được | ✅ Passed | [all-cases/TC-004](all-cases/TC-004/README.md) |
| TC-005 Kiểm soát truy cập: chưa đăng nhập mở trang tài khoản và trang con thì về trang đăng nhập | ✅ Passed | [all-cases/TC-005](all-cases/TC-005/README.md) |
| TC-006 Kiểm soát truy cập: token giả trong sessionStorage (khoá auth-token) không vào được trang tài khoản | ❌ Failed · Bug: BUG-04 | [all-cases/TC-006](all-cases/TC-006/README.md) |
| TC-007 Ô mật khẩu che ký tự, nút mắt hiện / ẩn mật khẩu | ✅ Passed | [all-cases/TC-007](all-cases/TC-007/README.md) |

### Đăng nhập Toolshop: nhóm thường › AC-1: đăng nhập, phiên, kiểm soát truy cập › Riêng một test, retries 0 (chạy lại không cộng dồn lần sai của customer)
| Test case | Kết quả | Thư mục |
|---|---|---|
| TC-008 Đoán lỗi dữ liệu: email hoa / thường, khoảng trắng đầu cuối ở email và mật khẩu | ✅ Passed | [all-cases/TC-008](all-cases/TC-008/README.md) |

### Đăng nhập Toolshop: nhóm thường › AC-2: bỏ trống (BUG-02)
| Test case | Kết quả | Thư mục |
|---|---|---|
| TC-009 Bấm Login khi cả email và mật khẩu trống | ❌ Failed · Bug: BUG-02 | [all-cases/TC-009](all-cases/TC-009/README.md) |
| TC-010 Bấm Login khi chỉ trống email, mật khẩu có giá trị | ❌ Failed · Bug: BUG-02 | [all-cases/TC-010](all-cases/TC-010/README.md) |
| TC-011 Bấm Login khi chỉ trống mật khẩu, email hợp lệ | ❌ Failed · Bug: BUG-02 | [all-cases/TC-011](all-cases/TC-011/README.md) |

### Đăng nhập Toolshop: nhóm thường › AC-3: email sai định dạng (BUG-03)
| Test case | Kết quả | Thư mục |
|---|---|---|
| TC-012 Email sai định dạng thiếu @ | ❌ Failed · Bug: BUG-03 | [all-cases/TC-012](all-cases/TC-012/README.md) |
| TC-013 Biến thể email sai định dạng: thiếu tên miền, có khoảng trắng, hai dấu @ | ❌ Failed · Bug: BUG-03 | [all-cases/TC-013](all-cases/TC-013/README.md) |

### Đăng nhập Toolshop: nhóm thường › AC-4, AC-7: sai thông tin, thông báo tiếng Anh
| Test case | Kết quả | Thư mục |
|---|---|---|
| TC-014 Email đúng định dạng không có trong hệ thống, mật khẩu ngẫu nhiên | ✅ Passed | [all-cases/TC-014](all-cases/TC-014/README.md) |
| TC-015 Thông báo lỗi của màn hình đăng nhập bằng tiếng Anh | ✅ Passed | [all-cases/TC-015](all-cases/TC-015/README.md) |
