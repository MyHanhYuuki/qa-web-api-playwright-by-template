# Nhật ký dùng AI (AI usage log)

Nhật ký dùng AI của đồ án: AI đã làm gì, sai ở đâu, người kiểm soát thế nào.

- **Công cụ**: Claude Code; script Playwright (không dùng MCP playwright-test)
- **Số mục**: 6 (#1 → #6)
- **Cách ghi**: mỗi mục một dòng ở "Tổng hợp"; mục quan trọng có thêm phần "Chi tiết"

## Tổng hợp
| # | Ngày | Việc | AI đóng góp | Sai sót / rủi ro phát hiện | Kiểm soát của người |
|---|---|---|---|---|---|
| 1 | 2026-12-15 | Mở đồ án từ kit v0.1.0, topic web-api-playwright | Copy kit bằng script, dựng bước 0 | Bộ khung ban đầu (starter) không có lockfile nên `npm ci` lỗi; fixture còn code của đồ án mẫu SauceDemo | Người dùng duyệt ở HITL #0 |
| 2 | 2026-12-16 | Phiên khám phá S-01 | Chạy script khám phá Toolshop cục bộ | Dùng khoảng 930 request, trước khi có ngân sách khám phá | Ghi ở `intake.md` mục 6; chấp nhận hồi tố ở Chốt HITL #0 bổ sung 1 |
| 3 | 2026-12-16 | Phiên khám phá S-02 | Orchestrator tự chạy lệnh seed lại dữ liệu Toolshop cục bộ 3 lần | Chạy trước khi chủ đồ án quyết ở Q22; lệch với câu trả lời Q6 (người dùng chạy lệnh seed) | Ghi ở `intake.md` và Q22; chủ đồ án chấp nhận hồi tố ở Chốt HITL #0 bổ sung 2 |
| 4 | 2026-12-16 | Viết code test TC-006 | Viết test TC-006 (token giả, mở `/#/account`) | Bản đầu xanh giả: trang chỉ đổi hash nên ứng dụng không khởi động lại, guard luôn chuyển về trang đăng nhập | review script-gen phát hiện L1 (`reviews/review-script-gen.md`); sửa bằng `about:blank` rồi tải đầy đủ; kiểm đột biến bằng token thật, test đỏ như yêu cầu; tách BUG-04 theo Q23 |
| 5 | 2026-12-16 | Viết code test TC-012, TC-013 | Viết assertion cho thông báo sai định dạng email bằng biểu thức chính quy `/valid email/` | Biểu thức khớp nhầm câu "Invalid email or password" (chứa "valid email"), làm test xanh giả | AI tự phát hiện khi tự kiểm lúc viết code test; sửa bằng `\b` ở `tests/data/messages.ts` và có chú thích |
| 6 | 2026-12-17 | Thăm dò TC-005 | Đọc các trang con của tài khoản trên Toolshop cục bộ | Dùng khoảng 450 request trong một phiên, vượt ngân sách 300 request mỗi phiên khám phá | Ghi ở `intake.md` mục 6 và `triage.md` mục "Sai lệch so với kế hoạch"; chỉ gửi tới Toolshop cục bộ; quyết định của chủ đồ án về việc chấp nhận hồi tố còn chờ |

## Chi tiết

Chưa có mục cần ghi chi tiết.

## Ghi chú
- AI được dùng có kiểm soát: mọi kết quả AI tạo ra đều được kiểm chứng trước khi chấp nhận.

## Lịch sử thay đổi

| Ngày | Thay đổi |
|---|---|
| 2026-12-15 | Tạo nhật ký với mục #1 |
| 2026-12-17 | Thêm mục #2 → #6: các sai sót của AI đã ghi ở `intake.md`, `reviews/review-script-gen.md` và `triage.md` |
