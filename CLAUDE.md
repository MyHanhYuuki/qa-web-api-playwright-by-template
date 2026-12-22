# CLAUDE.md: toolshop-login-qa

Đồ án test màn hình đăng nhập Toolshop bằng Playwright, với pipeline AI agent.

- **Phiên bản kit**: v0.2.0 (đang hoàn thiện)
- **Topic**: web-api-playwright
- **Hệ thống test**: Toolshop, UI http://127.0.0.1:4200, API http://127.0.0.1:8091; riêng, cục bộ. Mô tả, link nguồn và giấy phép: `docs/he-thong-duoc-test.md`
- **Người duyệt**: chủ đồ án ở mọi cổng HITL; priority: chủ đồ án đóng vai PO (QA đề xuất, PO chốt)

## Đọc trước
1. `CLAUDE.md` này.
2. `docs/qa-kit/rules-core.md`, rồi `docs/qa-kit/rules-web-api-playwright.md`.
3. `docs/qa-kit/pipeline-principles-core.md`, rồi `docs/qa-kit/pipeline-web-api-playwright.md`.
4. `docs/qa-kit/lessons-learned-core.md`, rồi `docs/qa-kit/lessons-learned-web-api-playwright.md`.
5. `docs/qa-kit/doc-standard-core.md`.
6. Khi cần: `tooling-web-api-playwright.md`, `guide-*`, `mcp-web-api-playwright.md`, `glossary-*`, `template-*`, `sources-core.md` trong `docs/qa-kit/`; bản đồ `docs/qa-kit/README.md`, rồi `readme-*.md`.

Hai file nói khác nhau: theo thứ tự hiệu lực ở `docs/qa-kit/rules-core.md` mục 1.

## Cấu trúc
- Tài liệu kit: `docs/qa-kit/` (bản đồ: `docs/qa-kit/README.md`)
- Agent: `.claude/agents/`; lệnh: `.claude/commands/qa-orchestrator.md`
- Kết quả feature: `qa-runs/<feature>/`; code test: `tests/`; script: `scripts/`
- Kế hoạch test: `docs/ke-hoach-kiem-thu.md`; nhật ký AI: `docs/ai-log.md`

## Lệnh
- Đích được phép: `qa-targets.json` (commit cùng repo). Mật khẩu: biến `TOOLSHOP_CUSTOMER_PASSWORD` đặt trên dòng lệnh hoặc `.env` cục bộ (không commit).
- `npm run test:smoke`, `npm run typecheck`, `npm run lint`, `npm run check:docs -- <feature>`
- `npm run test:run -- <feature> --official`, `npm run rtm -- <feature>`

## Bắt đầu chức năng mới
- Yêu cầu test mới: chạy tiếp nhận `[0a]` trước; không gửi request tới hệ thống khi `intake.md` chưa có `Chốt HITL #0` (`docs/qa-kit/pipeline-principles-core.md` mục 3.2).
- Đặt tên `<feature>` theo `pipeline-web-api-playwright.md` mục 7.
- Số `BUG-xx` trống tiếp theo: BUG-06 (BUG-05 đã duyệt ở Q24, báo cáo ở đợt sau).
- Seed lại dữ liệu: lần chạy được tự chạy lệnh seed, chỉ trong nhóm `@lockout`, chỉ với Toolshop cục bộ, không trên CI; lệnh cố định `docker --context default exec pst-laravel-api-1 php artisan migrate:fresh --seed --force` (Q22, `Chốt HITL #0 (bổ sung 2)` và `(bổ sung 4)`).
- Khoá tài khoản chỉ với customer2. Ngân sách request: 300 mỗi phiên khám phá; lần chạy chính thức trên Toolshop cục bộ không giới hạn (`Chốt HITL #0 (bổ sung 3)`).

## Xử lý phát hiện review, báo tiến độ, tài liệu
Theo `docs/qa-kit/rules-core.md` C-24 đến C-34 (ngôn ngữ tài liệu: tiếng Việt).

## Git
- Hỏi người dùng trước mỗi commit và push (C-35). Repo public trên GitHub, chỉ push khi người dùng duyệt.
- Tác giả commit: MyHanhYuuki (email noreply của GitHub, đặt trong git config của repo); không thêm dòng `Co-Authored-By` (C-37).
- Nhánh chính: main; CI `.github/workflows/checks.yml` chạy kiểm tra không cần hệ thống được test (typecheck, lint, test đơn vị, `check:docs`, RTM khớp bản đã commit).
