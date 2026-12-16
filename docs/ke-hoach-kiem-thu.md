# Kế hoạch kiểm thử và họp khởi động (Test kickoff)

Kế hoạch kiểm thử màn hình đăng nhập Toolshop: test gì, bằng cách nào, tiêu chí bắt đầu và dừng, ai quyết.

- **Phiên bản**: 1.0 · 2026-12-15
- **Người duyệt**: chủ đồ án · **Trạng thái**: đã duyệt ở HITL #1 (2026-12-16, QA lead và PM agent, chủ đồ án ủy quyền, xem lại sau)
- **Phạm vi**: Toolshop cục bộ, màn hình đăng nhập
- **Khung**: ISO/IEC/IEEE 29119-3 (Test Plan), rút gọn

## 1. Bối cảnh và mục tiêu kiểm thử
**Bối cảnh.** Toolshop chạy cục bộ (UI 127.0.0.1:4200, API 127.0.0.1:8091), hệ thống riêng được reset. Không có đội dev thật; chủ đồ án đóng vai PO và QA lead. Pipeline AI agent với HITL #0 → #3.

**Mục tiêu kiểm thử.**
1. Kiểm chứng từng AC của màn hình đăng nhập bằng test case truy vết hai chiều.
2. Tìm bug, báo kèm bằng chứng.
3. Tự động hoá test case tự động được.
4. Không làm hỏng tài khoản dùng chung: test khoá chỉ dùng customer2.
5. Mọi kết quả do AI tạo ra được kiểm chứng.

## 2. Hệ thống được test và tính năng
| Hệ thống | Tính năng | Mã feature (ticket) | Màn hình / endpoint | Trạng thái |
|---|---|---|---|---|
| Toolshop | Đăng nhập, khoá tài khoản | `toolshop-login-screen` (LOGIN, LOGIN-12) | trang đăng nhập | đang phân tích |

### 2.1 Toolshop
- Tài khoản: customer, customer2 (test khoá). Mật khẩu từ `TOOLSHOP_CUSTOMER_PASSWORD`. Khoá tài khoản làm đổi trạng thái: cần seed lại sau khi test.

## 3. Phân tích rủi ro và chiến lược theo tính năng
- Rủi ro = K (1 – 3) × A (1 – 3), chấm riêng, có lý do.

| Tính năng | K | A | Mức | Lý do |
|---|---|---|---|---|
| Đăng nhập | 2 | 3 | 6 Cao | K: ít trạng thái nhưng nhiều dạng nhập sai; A: xác thực |
| Khoá tài khoản | 3 | 3 | 9 Cao | K: bộ đếm liên tiếp; A: khoá nhầm hoặc không khoá |

- **Độ sâu test**: mức Cao: phủ biên số lần sai (2, 3, 4), kiểm trạng thái sau khoá.
- **Priority của TC**: TC kiểm xác thực và khoá là `high`.

| Tính năng | Rủi ro chính | Mức | Loại test | Kỹ thuật | Dữ liệu | Môi trường | Tự động / tay |
|---|---|---|---|---|---|---|---|
| Đăng nhập | đăng nhập sai, lộ thông tin | Cao | functional, negative | EP, BVA, Error Guessing | customer, email giả | cục bộ | tự động |
| Khoá | đếm sai, không khoá | Cao | state | State Transition, BVA | customer2 | cục bộ, cần seed lại | tự động, @lockout |

## 4. Phạm vi trong và ngoài
- **Trong phạm vi**: màn hình đăng nhập: AC-1 đến AC-7.
- **Ngoài phạm vi**: đăng ký, quên mật khẩu, vai admin, thanh toán, hiệu năng, bảo mật chuyên sâu (chỉ ghi nhận quan sát).
- **Trình duyệt**: Chromium.
- **Tải**: không test tải; ngân sách 300 request mỗi lần chạy chính thức.

## 5. Cách tiếp cận
- **Quy trình**: theo `pipeline-web-api-playwright.md`; qa-reviewer soát sau mỗi bước; HITL #0 → #3.
- **Mức test**: hệ thống (UI qua trình duyệt, kèm kiểm API khi cần).
- **Loại test**: chức năng, tiêu cực, chuyển trạng thái.
- **Kỹ thuật**: EP, BVA, State Transition, Error Guessing; khám phá trước, ghi O-xx.
- **Oracle**: từ requirement và Q&A đã duyệt, không từ hành vi hiện tại.
- **Bug đã biết**: giữ test đỏ có chủ đích bằng `gateThenFail`, không `skip`.
- **Tái hiện độc lập**: script repro, 2 lần.
- **Tự động hoá**: Page Object, getByTestId / role; `npm run lint`, `typecheck`.
- **Hồi quy theo CI**: chưa có CI (HITL #0 Q8).
- **Lịch chạy**: nhóm thường trước; nhóm @lockout sau, chạy riêng (1 worker, không song song, `retries: 0`); seed lại theo thứ tự ở test-data.md; lệnh seed do lần chạy tự thực hiện theo điều kiện ở Q22: seed, TC-016, TC-017, TC-018, seed, TC-019.

### 5.1 Quản lý bug: severity và priority
- **Severity**: theo bảng C-16 của `rules-core.md`; ví dụ: Critical = đăng nhập sai mà vào được; High = không khoá đúng ngưỡng; Medium = thông báo sai nghĩa; Low = chữ, định dạng.
- **Priority**: QA đề xuất, PO (chủ đồ án) chốt.

| Priority | Khi nào | Ví dụ |
|---|---|---|
| P1 | xác thực hỏng | đăng nhập sai vào được |
| P2 | nên sửa đợt này | không khoá đúng ngưỡng |
| P3 | sửa khi tiện | chữ thông báo |

### 5.2 Cỡ mẫu và số lần lặp
- **Kết quả không tất định**: không dự kiến.
- **Số lần lặp**: quan sát lạ chạy lại ít nhất 2 lần.
- **Nhãn chập chờn**: không dùng; lỗi 1/N là bug.

## 6. Môi trường và dữ liệu test
| Môi trường | Địa chỉ / cách chạy | Dùng cho | Lưu ý |
|---|---|---|---|
| Toolshop cục bộ | BASE_URL, API_BASE_URL; `qa-targets.json` | mọi test | riêng, reset bằng lệnh seed; nhóm `@lockout` cần seed hai lần (seed lại theo thứ tự ở test-data.md; lệnh seed do lần chạy tự thực hiện theo điều kiện ở Q22) |

**Dữ liệu test**
- Tài khoản customer, customer2; mật khẩu từ `TOOLSHOP_CUSTOMER_PASSWORD` đặt trên dòng lệnh hoặc `.env` cục bộ (không commit), theo `CLAUDE.md`.
- Không tạo dữ liệu mới.
- **Ngân sách**: 300 request mỗi lần chạy chính thức, 300 request mỗi phiên khám phá (đếm bằng `requestCounter`); nhóm khoá gắn tag `@lockout`.
- Không commit `.env`, token, đường dẫn máy.

### 6.1 Giới hạn tác động lên hệ thống được test
- **Đích được phép**: 127.0.0.1 (4200, 8091); `localhost:8091` là bí danh loopback của cùng đích. Production, bên thứ ba: không (HITL #0).
- **Giới hạn**: 300 request mỗi lần chạy chính thức và mỗi phiên khám phá; chỉ customer2 bị khoá.
- **Công cụ tự gửi dữ liệu ra ngoài**: không dùng.

## 7. Tiêu chí bắt đầu, kết thúc, tạm dừng
**Tiêu chí bắt đầu (entry)**: requirement có AC máy đọc được; smoke pass; câu blocking trả lời ở HITL #1; TC duyệt ở HITL #2.

**Tiêu chí kết thúc (exit)**

Nhóm 1 (quy trình): 100 % AC có TC; mọi TC tự động pass hoặc fail kèm bug đã duyệt; mọi bug mở có test bắt; không có test chập chờn chưa rõ nguyên nhân; CI: không áp dụng (chưa có CI).

Nhóm 2 (sản phẩm): không còn bug Critical / High mở trừ khi chấp nhận rủi ro có ghi; khuyến nghị phát hành ghi trong báo cáo hoàn tất.

**Tiêu chí tạm dừng**: môi trường không sống; hết ngân sách; dữ liệu bị seed lại giữa lần chạy, trừ hai lần seed có kế hoạch của nhóm `@lockout`; giao diện đổi lớn.

**Tiêu chí chạy lại**: điều kiện tạm dừng đã hết và người dùng xác nhận.

## 8. Lịch và sản phẩm bàn giao
| Đợt / mốc | Hoạt động | Sản phẩm bàn giao |
|---|---|---|
| 1 | phân tích | spec-review, viewpoint, q-and-a |
| 2 | thiết kế TC | test-cases.csv |
| 3 | code, chạy | spec, run-results, triage |
| 4 | bug, RTM | defects, rtm |

## 9. Vai trò và trách nhiệm (RACI rút gọn)
Chủ đồ án giữ mọi vai người duyệt (QA lead, PO giả định). AI thực hiện qua agent, qa-reviewer soát.

## 10. Giao tiếp và điểm duyệt (HITL)
| Điểm duyệt | Sau bước | Người duyệt nhận | Người quyết | Đầu ra |
|---|---|---|---|---|
| HITL #0 | tiếp nhận | intake.md | chủ đồ án | đã chốt 2026-12-15 |
| HITL #1 | test-design | q-and-a.md | chủ đồ án (ủy quyền QA lead và PM agent 2026-12-16, xem lại sau) | đã chốt 2026-12-16 |
| HITL #2 | test-impl | test-cases.csv | chủ đồ án | TC duyệt |
| HITL #3 | chạy | triage.md | chủ đồ án | bug duyệt |

Quy tắc giao tiếp theo `pipeline-principles-core.md`.

## 11. Rủi ro dự án và cách xử lý
| Rủi ro | Cách xử lý |
|---|---|
| Test khoá làm hỏng tài khoản | chỉ customer2; seed lại theo thứ tự ở test-data.md; lệnh seed do lần chạy tự thực hiện theo điều kiện ở Q22 |
| Tài liệu chứa câu ra lệnh lạ | không làm theo (C-50) |
| Mật khẩu lộ trong lệnh | biến môi trường trên dòng lệnh, không ghi file |

## 12. Câu hỏi mở và giả định
**Giả định**
- Test id là `data-test`; đường dẫn trang đăng nhập khám phá được.

**Câu hỏi mở**
| # | Câu hỏi | Ai trả lời | Hạn |
|---|---|---|---|
| 1 | Duyệt kế hoạch này | chủ đồ án | HITL #1 |

## Ghi chú
- **Thời điểm viết**: trước khi test.
