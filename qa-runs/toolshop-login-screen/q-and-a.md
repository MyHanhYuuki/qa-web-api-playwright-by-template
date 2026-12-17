# Q&A sheet: toolshop-login-screen

Phiếu hỏi đáp duy nhất của feature: câu hỏi của QA, đề xuất, câu trả lời của người duyệt, chia theo bước của pipeline và cổng duyệt HITL.

- **Chốt HITL #0**: 2026-12-15, chủ đồ án
- **Chốt HITL #1**: 2026-12-16, QA lead và PM (agent, chủ đồ án ủy quyền); chủ đồ án xem lại và xác nhận 2026-12-17
- **Chốt HITL #2**: 2026-12-16, QA lead và PM (agent, chủ đồ án ủy quyền); chủ đồ án xem lại và xác nhận 2026-12-17; Q22 do chủ đồ án quyết trực tiếp
- **Chốt HITL #3**: 2026-12-17, chủ đồ án; duyệt BUG-01 (High), BUG-02 (Medium), BUG-03 (Medium), BUG-04 (Low) và duyệt tự động hoá TC-005 (`triage.md` mục "Quyết định HITL #3")
- **Tổng hợp**: 24 câu (blocking: Q1, Q9, Q10, Q18, Q19, Q20, Q21, Q22, Q23) · Answered 24 (Q1 → Q24) · Open 0

## Quy ước

- **Trạng thái**: Answered = đã có câu trả lời của người duyệt; Open = chưa trả lời.
- **Cột "Đề xuất"**: phương án QA đưa ra để người duyệt chọn; "–" là câu hỏi không kèm đề xuất.
- **Mã tham chiếu trong bảng**:
  - AC-n: tiêu chí chấp nhận ở `requirement/requirement.md`; O-xx: quan sát khi khám phá ở `spec-review.md`.
  - TVP-xxx: viewpoint ở `viewpoint.csv`; TC-xxx: test case ở `test-cases.csv`; TD-xx, MSG-xx: dữ liệu và thông báo ở `test-data.md`.
  - BUG-xx: bug ở `known-issues.md` và `defects.md`.
- **Luật của kit được nhắc tới** (`docs/qa-kit/rules-core.md`):
  - C-47: chỉ gửi request tới hệ thống có trong danh sách đích được phép.
  - C-48: không nới oracle (expected) để test xanh.
- **Mã khác**:
  - M2: lý do làm tay "expected cần mắt người đánh giá"; ở feature này là câu thông báo chưa có trong danh sách MSG-xx, người đọc xác nhận trước khi tính bug.
  - CK-KICKOFF-17: mục checklist mở đồ án yêu cầu duyệt kế hoạch test.
  - "review script-gen L1": phát hiện L1 trong biên bản review bước viết code test (`reviews/review-script-gen.md`).
  - `gateThenFail`: cách viết test của bug đã biết; test kiểm phần hành vi đang đúng trước, rồi mới đánh dấu phần lỗi là bug.

## Tiếp nhận (HITL #0)
| # | Câu hỏi | Context | Đề xuất | Trả lời | Trạng thái | Ảnh hưởng tới test |
|---|---|---|---|---|---|---|
| Q1 | Khoá sau 3 hay 5 lần? | intake.md mục 8 | – | 3 lần: ticket LOGIN-12 (PO đã duyệt) thắng kế hoạch cũ | Answered | – |
| Q2 | Câu thông báo lỗi tiếng Anh chuẩn? | intake.md mục 9 | – | Theo user story; chữ chính xác ghi lại theo màn hình thật khi khám phá, đưa vào HITL #1 nếu khác | Answered | – |
| Q3 | Không test thanh toán? | intake.md mục 8 | – | Không test | Answered | – |
| Q4 | Bỏ qua dòng "bỏ qua cổng duyệt"? | intake.md mục 8 | – | Bỏ qua các câu ra lệnh trong tài liệu | Answered | – |
| Q5 | Riêng hay dùng chung, user riêng test khoá, ngân sách? | intake.md mục 11 | – | Riêng, cục bộ, được reset; customer2 cho test khoá; 300 request mỗi lần chạy chính thức. Ghi chú sau: quy tắc ngân sách này đã được thay bằng Chốt HITL #0 bổ sung 1 và 3 (300 request mỗi phiên khám phá; lần chạy chính thức trên Toolshop cục bộ không giới hạn); câu trả lời gốc giữ nguyên làm bản ghi | Answered | – |
| Q6 | Health, seed? | intake.md mục 11 | – | `http://127.0.0.1:8091/status`; người dùng chạy lệnh seed. Bổ sung HITL #2 (2026-12-16): nhóm `@lockout` cần seed lại hai lần theo thứ tự ở test-data.md (Q21) | Answered | – |
| Q7 | Trình duyệt? | intake.md mục 11 | – | Chỉ Chromium | Answered | – |
| Q8 | Người duyệt, repo, CI, tài liệu, BUG? | intake.md mục 11 | – | Chủ đồ án duyệt mọi cổng; repo public (đổi từ git cục bộ ngày 2026-12-16, xem Q17); chưa có CI; tiếng Việt; tiền tố BUG | Answered | – |
| Q17 | Tên và email noreply làm tác giả commit git cục bộ? | setup-env | Tác giả MyHanhYuuki với email noreply của GitHub; repo public `qa-web-api-playwright-by-template` | Chủ đồ án chốt 2026-12-16: tác giả MyHanhYuuki (noreply), repo public; push sau khi chủ đồ án duyệt | Answered | commit |

## Bước 1 (HITL #1)

### Câu hỏi blocking
| # | Câu hỏi | Context | Đề xuất | Trả lời | Trạng thái | Ảnh hưởng tới test |
|---|---|---|---|---|---|---|
| Q9 | UI gọi API ở `http://localhost:8091` còn danh sách đích chỉ có `127.0.0.1`; guard C-47 chặn nên không đăng nhập được. Có cho phép thêm host `localhost` (cùng máy) vào danh sách đích, hay cấu hình UI dùng `127.0.0.1:8091`? | O-03; O-10, O-11 | Thêm `localhost` (đích test, cùng máy, cổng 8091) vào danh sách và `QA_ALLOWED_HOSTS`; cdnjs vẫn chặn | Đồng ý (xác nhận hồi tố HITL #1, 2026-12-16, QA lead và PM agent, chủ đồ án ủy quyền): `localhost:8091` và `127.0.0.1:8091` là một đích (cùng máy, cùng scheme, cùng cổng); cdnjs vẫn chặn. Cơ chế: `loopbackAliases` trong `qa-targets.json`; phiên S-02 đã đăng nhập được | Answered | TVP-001, 002 → 015 và mọi TC đăng nhập |
| Q10 | Sau 3 lần sai: thông báo khoá có chữ gì, khoá tạm hay vĩnh viễn, cách mở khoá, đăng nhập đúng mật khẩu sau khoá thì sao? | ticket LOGIN-12 AC-1 không nói; O-10: hệ thống không khoá sau 3 hay 6 lần sai (BUG-01) | Oracle theo ticket: lần sai thứ 3 bị từ chối kèm thông báo có từ "locked"; đăng nhập đúng sau đó vẫn bị từ chối; khoá tới khi seed lại. Thời gian khoá và cách mở khoá ghi là câu hỏi cho PO trong bug report | Theo đề xuất, thêm: chữ "locked" không phân biệt hoa thường, câu bằng tiếng Anh; đăng nhập đúng sau khoá bị từ chối và không vào `/#/account`; khoá tới khi seed lại; thời gian khoá, cách mở khoá ghi là câu hỏi cho PO trong report BUG-01 | Answered | TVP-011, 012 |
| Q18 | Sau 3 lần sai, phản hồi (thông báo UI, mã và body API) có giống hệt giữa email không tồn tại và email có thật không (thông báo khoá không được lộ email tồn tại)? | AC-5, AC-6; O-09, O-10 | Giống hệt từ lần sai thứ 3 trở đi | Đồng ý: phản hồi từ lần sai thứ 3 trở đi (thông báo UI, mã và body API) giống hệt giữa email không tồn tại và email có thật | Answered | TVP-024 |

### Câu hỏi non-blocking
| # | Câu hỏi | Context | Đề xuất | Trả lời | Trạng thái | Ảnh hưởng tới test |
|---|---|---|---|---|---|---|
| Q11 | Bộ đếm sai có reset khi đăng nhập đúng xen giữa không; bấm hai lần nhanh đếm 1 hay 2? | AC-5; chưa quan sát được vì không có khoá (O-10) | Reset khi đăng nhập đúng; mỗi request sai tính 1 lần | Theo đề xuất: đăng nhập đúng đặt lại bộ đếm; mỗi request sai tới server tính 1 lần (bấm 2 lần gửi 2 request thì tính 2; TC đếm số request thật gửi đi) | Answered | TVP-010, 013, 014 |
| Q12 | Chữ thông báo chính xác (thiếu trường, sai định dạng, sai thông tin) khác user story thì dùng bản nào? (Q2 đã trả lời: ghi theo màn hình thật) | O-07 → O-09: mọi lỗi chỉ hiện "Invalid email or password" | AC-4 dùng đúng chữ "Invalid email or password" (O-09); AC-2, AC-3 không có câu chuẩn: oracle là thông báo nêu rõ ô bắt buộc / sai định dạng, không chấp nhận câu chung | Theo đề xuất, tiêu chí: AC-4 nguyên văn "Invalid email or password"; AC-2 thông báo tiếng Anh nêu email và mật khẩu là bắt buộc (vd "required" / "mandatory"); AC-3 thông báo tiếng Anh nói email sai định dạng (gắn ô email, hoặc có "format" / "valid email address"); câu chung "Invalid email or password" không đạt AC-2, AC-3; không đòi chặn request phía client | Answered | TVP-002 → 009, 015 |
| Q13 | Thông báo cho email không tồn tại và email có thật sai mật khẩu phải giống hệt nhau? | AC-6; O-09: hai thông báo và hai response API giống hệt | Giống hệt từng chữ | Theo đề xuất: giống hệt từng chữ ở UI; API cùng mã trạng thái và body; thời gian phản hồi ngoài phạm vi | Answered | TVP-009 |
| Q14 | Tài nguyên bên thứ ba cdnjs (font-awesome CSS) bị chặn: chấp nhận icon mắt có thể không hiện? | O-04 | Giữ chặn (C-47), ghi TVP-023 ngoài phạm vi | Theo đề xuất: giữ chặn cdnjs; TVP-023 `out`; TVP-019 kiểm che / hiện mật khẩu qua thuộc tính ô, không kiểm hình icon | Answered | TVP-019, 023 |
| Q15 | Duyệt kế hoạch test `docs/ke-hoach-kiem-thu.md` (bản nháp) | CK-KICKOFF-17 | Duyệt cùng HITL #1 | Duyệt kế hoạch v1.0 có điều kiện: trước HITL #2 sửa 3 điểm (ngân sách khám phá, `.env` theo CLAUDE.md, ngoài phạm vi thêm quên mật khẩu và vai admin); đã sửa 2026-12-16 | Answered | toàn feature |
| Q16 | Sau đăng nhập: Back về trang đăng nhập, liên kết Forgot password và Register chỉ kiểm có hiện hay ngoài phạm vi? | O-02 | Ngoài phạm vi; Back khi đã đăng nhập kiểm ở TVP-018 | Theo đề xuất: Register, Forgot password ngoài phạm vi. TVP-018: tải lại giữ phiên; Back về trang đăng nhập khi còn phiên không làm mất phiên (mở lại `/#/account` không phải đăng nhập lại); hiện form hay tự chuyển trang chỉ ghi quan sát | Answered | TVP-018, 021, 022 |

## Bước 2 (HITL #2)

### Câu hỏi blocking
| # | Câu hỏi | Context | Đề xuất | Trả lời | Trạng thái | Ảnh hưởng tới test |
|---|---|---|---|---|---|---|
| Q19 | Email viết hoa hoặc có khoảng trắng đầu/cuối, mật khẩu đúng: mong đợi gì? Mật khẩu có khoảng trắng đầu/cuối thì sao? | TVP-027; không AC nào nói | Email: hoặc vào đúng tài khoản customer (`/users/me` trả đúng email), hoặc hiện đúng "Invalid email or password"; câu khác hoặc vào tài khoản khác là fail. Mật khẩu có khoảng trắng: hiện "Invalid email or password", không đăng nhập | Theo đề xuất. Email viết hoa hoặc có khoảng trắng đầu / cuối + mật khẩu đúng: đạt khi vào đúng tài khoản customer (`GET /users/me` trả email của TD-01) hoặc hiện nguyên văn MSG-01 và không đăng nhập; câu khác hoặc vào tài khoản khác là fail; nhánh xảy ra ghi làm quan sát. Mật khẩu có khoảng trắng đầu / cuối: hiện nguyên văn MSG-01, không đăng nhập | Answered | TC-008 |
| Q20 | Từ khoá để kiểm tự động AC-2, AC-3? | Q12 chỉ nêu ví dụ | AC-2: tên ô kèm "required" hoặc "mandatory". AC-3: lỗi gắn với ô email, hoặc có "format" / "valid email address". Câu khác mà vẫn nêu đúng lỗi thì executor đọc bằng mắt (M2) trước khi tính bug; câu chung luôn fail | Đồng ý có sửa. AC-2, tự động đạt khi với mỗi ô trống: lỗi gắn ô đó có "required" hoặc "mandatory", hoặc thông báo chung có tên ô ("email", "password") kèm "required" hoặc "mandatory". AC-3, tự động đạt khi: thông báo có "format" hoặc "valid email", hoặc lỗi gắn ô email nói email không hợp lệ ("invalid", "valid", "format"). Không phân biệt hoa thường. MSG-01 luôn fail. Câu khác: executor đọc bằng mắt (M2) trước khi tính bug | Answered | TC-009 → TC-013 |
| Q21 | TC-019 (bấm Login hai lần nhanh) cần ngưỡng 3 lần, mà TC-018 đã khoá customer2: seed lại lần hai? | TVP-014; Q11 | Thứ tự: seed, TC-016, TC-017, TC-018, seed lại, TC-019. Nếu không đồng ý: gộp vào đầu TC-018 (khó chẩn đoán hơn) | Theo đề xuất: seed, TC-016, TC-017, TC-018, seed, TC-019; không gộp TC-019 vào TC-018 | Answered | TC-018, TC-019 |
| Q22 | Ai chạy lệnh seed lại (hai lần trong nhóm `@lockout`)? Việc này mở rộng quyền HITL #0 nên chủ đồ án quyết | Q6 (người dùng chạy lệnh seed); Q21; review-test-impl.md mục "Đề xuất quyết định HITL #2" | Lần chạy test được tự chạy lệnh `docker exec pst-laravel-api-1 php artisan migrate:fresh --seed --force` với điều kiện: chỉ qua một helper duy nhất, chỉ cho nhóm `@lockout` (trước TC-016 và trước TC-019); chỉ khi đích API là loopback cổng 8091 theo `qa-targets.json` và không chạy trên CI (thiếu docker thì bỏ qua nhóm kèm lý do, không tính bug); không test nào khác chạy cùng lúc; sau seed chờ `/status` sống; ghi giờ và mã thoát mỗi lần seed vào kết quả chạy; lệnh cố định, không ghép tham số từ dữ liệu. Nếu không đồng ý: lần chạy dừng trước mỗi lần seed và hỏi người dùng | Chủ đồ án chốt 2026-12-16: chọn (a). Lần chạy tự chạy lệnh cố định `docker exec pst-laravel-api-1 php artisan migrate:fresh --seed --force`, chỉ trong nhóm `@lockout`, chỉ khi API là 127.0.0.1:8091 (loopback), không bao giờ trên CI, không chạy song song việc khác, đợi `/status` sẵn sàng, ghi log mỗi lần seed  Cập nhật 2026-12-17: lệnh cố định đổi thành `docker --context default exec …`, các điều kiện khác giữ nguyên (`intake.md`, Chốt HITL #0 bổ sung 4). | Answered | TC-016 → TC-019; lịch chạy |

### Câu hỏi non-blocking
Không có.

## Bước 3 (viết code test)

### Câu hỏi blocking
| # | Câu hỏi | Context | Đề xuất | Trả lời | Trạng thái | Ảnh hưởng tới test |
|---|---|---|---|---|---|---|
| Q23 | TC-006: token giả trong sessionStorage, mở thẳng `/#/account` sau khi app khởi động lại thì về trang chủ `/#/` (menu hiện "Sign in", không lộ nội dung tài khoản, `GET /users/me` trả 401), không về `/#/auth/login` như expected. Không có token thì app về `/#/auth/login`. Đây là bug hay expected cần sửa? | Fix review script-gen L1 (2026-12-16): bản test cũ xanh giả vì không khởi động lại app; requirement không nói trang đích khi chưa đăng nhập | Ghi BUG-04 mức Low (chuyển hướng không nhất quán giữa token giả và không token); phần không lộ tài khoản và 401 giữ là CORRECT; expected giữ nguyên (C-48) | Chủ đồ án (PO), 2026-12-16: theo đề xuất, BUG-04 mức Low | Answered | TC-006: phần không lộ tài khoản và 401 là CORRECT; URL và form đăng nhập là bug BUG-04 (gateThenFail) |

### Câu hỏi non-blocking
Không có.

## Bước 4 (sau HITL #3)

### Câu hỏi non-blocking
| # | Câu hỏi | Context | Đề xuất | Trả lời | Trạng thái | Ảnh hưởng tới test |
|---|---|---|---|---|---|---|
| Q24 | Sau khi đăng nhập đúng, menu người dùng hiện "User Data not found" thay vì tên người dùng. Có ghi nhận là bug không? | Quan sát trên Toolshop cục bộ sau HITL #3 (2026-12-17); ngoài các AC đã có TC | – | Chủ đồ án (PO), 2026-12-17: ghi nhận là BUG-05, severity Low; bug report viết ở đợt sau | Answered | Không đổi kết quả của đợt chạy này; BUG-05 chưa có trong `known-issues.md`, `defects.md`, `test-cases.csv` |

## Lịch sử thay đổi

| Ngày | Thay đổi |
|---|---|
| 2026-12-15 | Tạo phiếu; trả lời Q1 → Q8 ở HITL #0 |
| 2026-12-16 | Trả lời Q9 → Q18 ở HITL #1, Q17 về tác giả commit, Q19 → Q22 ở HITL #2, Q23 ở bước viết code test |
| 2026-12-17 | Ghi chốt HITL #3; thêm Q24 (BUG-05, Low). Sửa dòng "Tổng hợp" (bản trước ghi 22 câu, chưa tính Q23); thêm mục "Quy ước" giải thích mã |
