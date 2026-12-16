# Review: test-impl, toolshop-login-screen

Biên bản review bước 2 (test-impl) của feature toolshop-login-screen, kèm đề xuất quyết định HITL #2.

- **Ngày · Reviewer**: 2026-12-16 · qa-reviewer
- **Phiên bản soát**: không có sha (thư mục chưa là repo git); soát bản làm việc ngày 2026-12-16
- **Kết luận**: Cần sửa
- **Số phát hiện**: Nghiêm trọng 0, Lớn 5, Nhỏ 6, Nghi ngờ 2
- **Phạm vi · Nguồn đối chiếu**: test-cases.csv, test-data.md, known-issues.md; viewpoint.csv, q-and-a.md, spec-review.md, requirement.md, intake.md, docs/ke-hoach-kiem-thu.md, CLAUDE.md, playwright.config.ts, qa-targets.json, kit (pipeline bước 2, PW-18, C-09, C-10, C-46, C-48)

Kết luận Cần sửa: phủ đủ viewpoint, AC và bug, oracle lấy từ AC và HITL #1; còn 5 phát hiện Lớn sửa được cục bộ (thứ tự và cô lập nhóm `@lockout`, kế hoạch mâu thuẫn với lịch seed, oracle tiếng Anh và AC-2 / AC-3 hẹp hơn câu trả lời đã duyệt, customer có thể bị khoá khi chạy lại TC-008).

## Phạm vi và cách kiểm (đã chạy / mở / đo những gì)
- `npm run check:docs -- toolshop-login-screen`: 0 ERROR, 0 WARN (kiểm theo bước 2).
- Đọc hết 19 TC, test-data.md, known-issues.md; đối chiếu từng TC với viewpoint, AC, câu trả lời Q10 → Q18 nguyên văn; đọc `playwright.config.ts` (project `chromium`: `fullyParallel: true`, `retries` 2 trên CI) và `qa-targets.json` (`allowedEmails`, domain `example.com` máy kiểm đã cho qua).
- Tự đếm: 19 TC (automatable 18, semi-auto 1; high 11, medium 7, low 1); viewpoint `in` 24 (TVP-001 → 019, 024 → 028), mỗi cái có ≥ 1 TC; AC-1 → AC-7 đều có TC; BUG-01 → 03 có TC bắt.
- **Không** gửi request tới hệ thống: mục A trống.

## Checklist (mục 5: mã CK, Đạt / Không đạt + bằng chứng)
| Mã | Kết quả | Bằng chứng |
|---|---|---|
| CK-TI-01 | Đạt | 24/24 viewpoint `in` có TC; BUG-01: TC-018 (ngưỡng 3, lần 4, đăng nhập đúng sau khoá), TC-019 (bấm đúp); BUG-02: TC-009 → 011 (3 tổ hợp trống); BUG-03: TC-012, 013 (`abc` + 3 biến thể); câu đầu `notes` có `BUG-xx` (PW-17) |
| CK-TI-02 | Đạt | Decision Table AC-2: 4/4 tổ hợp (trống cả hai, trống email, trống mật khẩu ở TC-009 → 011; đủ cả hai ở TC-014, 016); BVA khoá: 2 (TC-017), 3 và 4 (TC-018) = 3/3; State Transition: đăng nhập, tải lại, Back, đăng xuất, khoá, đặt lại bộ đếm, phiên giả: 7/7 có TC |
| CK-TI-03 | Không đạt | L3, L5, N1 |
| CK-TI-04 | Không đạt | TC-017 → 019 phụ thuộc thứ tự và trạng thái TC trước (L1) |
| CK-TI-05 | Đạt một phần | không có mật khẩu thật (TD-01, TD-02 đọc biến môi trường); priority hợp rủi ro; email cố định trái quy ước của chính test-data (N2) |
| CK-TI-06 | Đạt | gộp có lý do ở TC-016, 017, 018; TC-019 chỉ mới khi N = 2 (N5) |
| CK-TI-07 | Đạt | TC đi qua `/#/account`: known-issues không có bug của trang tài khoản cho customer, customer2 |
| CK-TI-08 | Đạt | mục "Thay đổi sau HITL #1" bên dưới |
| CK-TI-09 | Không áp dụng | chưa qua HITL #3 |

## Thay đổi sau HITL #1
Viewpoint, known-issues, spec-review, q-and-a orchestrator sửa sau HITL #1 đã soát từng dòng ở `review-test-design.md` mục "Kiểm lại lượt 2": 22/22 đúng, câu trả lời Q9 → Q16, Q18 khớp nguyên văn bảng quyết định HITL #1; TVP-005, 013, 014, 018, 019 viết lại khớp Q11, Q12, Q14, Q16.

## A. Phát hiện mới (đã kiểm chứng trên sản phẩm thật)
Không có: lượt soát này không được gửi request tới hệ thống.

## B. Thiếu sót
| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| L1 | Nhóm `@lockout` phụ thuộc thứ tự nhưng không nói cách chạy: TC-017 → 019 ghi "chạy sau TC-016", bộ đếm = 0 nhờ bước cuối của TC trước; project `chromium` chạy song song (`fullyParallel: true`); `migrate:fresh` giữa lần chạy xoá dữ liệu và token của test đang chạy song song; chế độ `serial` thì một TC lỗi làm các TC sau bị bỏ qua (che lỗi) | test-cases.csv TC-016 → 019 cột preconditions; playwright.config.ts project `chromium`; test-data.md "Trạng thái dữ liệu" | Lớn | (1) test-data và preconditions ghi: nhóm `@lockout` chạy riêng, 1 worker, không song song, `retries: 0`, sau khi nhóm thường xong, không ở chế độ `serial`; (2) TC-016, 017, 018 mở đầu bằng đăng nhập đúng TD-02 để đưa bộ đếm về 0 (Q11), bị từ chối thì báo lỗi môi trường "cần seed", không tính bug; (3) seed theo quyết định HITL #2 |
| L4 | TC-008 có thể khoá customer: biến thể c (mật khẩu có khoảng trắng) là 1 lần sai; nếu assertion cứng của biến thể c fail thì bước 4 (đăng nhập đúng để đặt lại bộ đếm) không chạy; chạy lại `-g TC-008` hay retry trên CI cộng dồn tới 3 lần sai, khi BUG-01 được sửa thì customer bị khoá và mọi TC đăng nhập đỏ | TC-008 bước 4, notes; playwright.config.ts `retries: process.env.CI ? 2 : 0` | Lớn | TC-008: kiểm từng biến thể bằng `expect.soft`; đặt lại bộ đếm sau mỗi biến thể bất kể kết quả (`finally`); `retries: 0` cho TC-008 |

## C. Không nhất quán giữa các file
| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| L2 | Kế hoạch mâu thuẫn với lịch seed của bước 2: "một lần mỗi lần seed", "Tiêu chí tạm dừng: dữ liệu bị seed lại giữa lần chạy", "người dùng seed lại"; bước 2 cần seed trước `@lockout` và seed lần hai trước TC-019 (Q21). Executor làm đúng kế hoạch thì phải dừng lần chạy | docs/ke-hoach-kiem-thu.md mục 5 "Lịch chạy", mục 6 bảng môi trường, mục 7, mục 11; q-and-a.md Q6, Q21; test-data.md "Trạng thái dữ liệu" | Lớn | Sửa kế hoạch và intake theo quyết định seed ở HITL #2 (danh sách sửa) |
| N3 | Mục "Bước 2 (HITL #2)" không tách blocking / non-blocking như khung; Q19 xếp non-blocking nhưng expected của TC-008 chờ nó; dòng mô tả đầu q-and-a không nhắc mục Bước 2 | q-and-a.md dòng 3, 7, mục Bước 2; template-intake-core.md "Khung q-and-a.md" | Nhỏ | Tách hai bảng; Q19 sang blocking (chặn duyệt TC-008); sửa dòng mô tả |
| S2 | spec-review ghi `curl` chạy "sau `php artisan migrate:fresh --seed`" ở S-02 mà không ghi ai chạy lệnh seed; Q6 chốt người dùng chạy seed | spec-review.md đoạn "Lệnh đã chạy và cách đếm request của S-02"; q-and-a.md Q6 | Nghi ngờ | Cách kiểm: orchestrator đối chiếu nhật ký phiên S-02; nếu agent tự chạy thì ghi là sai lệch so với Q6, đã được hợp thức hoá từ HITL #2 (quyết định seed) |

## D. Sai kỹ thuật / sai chuẩn
| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| L3 | Oracle tiếng Anh hẹp hơn RN-02, Q10: "chỉ gồm ký tự ASCII in được" làm câu tiếng Anh có dấu nháy cong (’), ngoặc kép cong, gạch dài, dấu ba chấm thành fail giả (C-10, LC-16) | TC-015 expected; TC-018 expected "chỉ ký tự ASCII in được"; q-and-a Q10 "câu bằng tiếng Anh" | Lớn | Thay bằng: chữ cái chỉ thuộc bảng chữ Latin cơ bản a–z, A–Z (không chữ có dấu, không chữ ngoài Latin); dấu câu in được, kể cả ’ “ ” – …; câu chưa có trong MSG-xx thì người đọc xác nhận (M2) |
| L5 | Expected AC-2, AC-3 hẹp hơn Q12: Q12 nêu "required" / "mandatory" là ví dụ (vd) nhưng TC-009 → 011 bắt buộc chữ có tên ô; lỗi gắn ô kiểu "This field is required" (không tên ô) bị tính fail. TC-012, 013 ngược lại rộng hơn AC-3: "lỗi gắn ô `email`" với chữ bất kỳ (trừ MSG-01) là đạt | TC-009 → 013 expected; q-and-a.md Q12, Q20 | Lớn | Sửa theo quyết định Q20 ở dưới; ghi lối M2 vào `notes` của TC-009 → 013 |
| N1 | Mã 200 lấy từ quan sát O-11, AC-1 không nói; đổi sang 201 hay 2xx khác là fail giả | TC-001 bước 3, TC-017 bước 2, 4 "trả 200 kèm `access_token`" | Nhỏ | "trả mã 2xx kèm `access_token`"; oracle chính vẫn là `GET /users/me` trả email của mình |
| N2 | Email cố định dùng lại giữa TC và giữa lần chạy, trái quy ước của test-data ("mỗi email không tồn tại dùng cho đúng một TC, kèm `<runId>`", Q18): `abc` dùng ở TC-012 và TC-015; biến thể TD-06 cố định. Nếu bộ đếm theo email lưu ngoài DB, lần chạy thứ 2 trở đi có thể nhận thông báo khoá thay vì thông báo sai định dạng | test-data.md TD-05, TD-06, "Quy ước"; TC-012, 013, 015 | Nhỏ | Thêm `<runId>` vào email sai định dạng (vd `abc<runId>`, `user<runId>@`, `us er<runId>@example.com`, `user<runId>@@example.com`); TC-015 dùng bản riêng của TD-05 |
| N4 | Chữ tiêu đề trang tài khoản (oracle nhận diện trang) để "ghi ở bước 3", chưa nguyên văn | TC-001 → 004 expected | Nhỏ | Ghi chữ hoặc locator vào test-data (`MSG-05` hay TD) khi script-gen đọc được; không đổi oracle AC-1 |
| N5 | TC-019 khi N = 1 (UI chặn bấm đúp) trùng TC-018 bước 1; điểm mới chỉ khi N = 2 | TC-019 steps; C-46 | Nhỏ | `notes` ghi: N là quan sát; N = 1 thì TC-019 chỉ xác nhận lại ngưỡng 3, kết quả vẫn ghi |
| N6 | TC-018 gộp 5 viewpoint; lỗi đầu tiên khó chỉ ra viewpoint nào | TC-018 | Nhỏ | Mỗi bước bọc `test.step` mang mã TVP; giữ gộp theo C-46 |
| S1 | TC-005 cần ≥ 1 trang tài khoản có tham số URL; trang có tham số thường cần bản ghi có sẵn (hoá đơn, tin nhắn) của customer, chưa rõ seed có | TC-005 preconditions; test-data.md TD-08 | Nghi ngờ | Cách kiểm: script-gen đọc menu / route ở bước 3; không có bản ghi thì dùng id không tồn tại hay ghi câu hỏi, không tạo dữ liệu |

## E. Đề xuất quy trình
| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| E1 | Không thêm | – | – | Quyết định seed của HITL #2 cần dòng `Chốt HITL #0 (bổ sung 2)` vì đổi Q6 (đã nêu trong danh sách sửa) |

## Việc cần làm trước khi sang bước sau (xếp theo mức độ)
1. Lớn: L1, L2, L3, L4, L5 (danh sách sửa ở mục dưới).
2. Nhỏ: N1 → N6; sửa cùng lượt.
3. Nghi ngờ: S1 kiểm ở bước 3; S2 orchestrator trả lời trong bảng "Xử lý sau review".
4. Lượt 1 có Lớn nên chạy lượt 2 (luật lượt 2), chỉ soát các TC và file trong danh sách sửa.

## Đề xuất quyết định HITL #2

Người duyệt: QA lead và PM (agent, chủ đồ án ủy quyền HITL #1 và #2; chủ đồ án xem lại sau). Orchestrator ghi cột Trả lời nguyên văn theo bảng (C-18).

| Mục | Quyết định | Lý do (1 dòng) |
|---|---|---|
| Q19 | Theo đề xuất. Email viết hoa hoặc có khoảng trắng đầu / cuối + mật khẩu đúng: đạt khi vào đúng tài khoản customer (`GET /users/me` trả email của TD-01) hoặc hiện nguyên văn MSG-01 và không đăng nhập; câu khác hoặc vào tài khoản khác là fail; nhánh xảy ra ghi làm quan sát. Mật khẩu có khoảng trắng đầu / cuối: hiện nguyên văn MSG-01, không đăng nhập | Không AC nào quy định chuẩn hoá email nên chấp nhận cả hai nhánh an toàn; mật khẩu là chuỗi chính xác, sai thì theo AC-4, AC-6 |
| Q20 | Đồng ý có sửa. AC-2, tự động đạt khi với mỗi ô trống: lỗi gắn ô đó có "required" hoặc "mandatory", hoặc thông báo chung có tên ô ("email", "password") kèm "required" hoặc "mandatory". AC-3, tự động đạt khi: thông báo có "format" hoặc "valid email", hoặc lỗi gắn ô email nói email không hợp lệ ("invalid", "valid", "format"). Không phân biệt hoa thường. MSG-01 luôn fail. Câu khác: executor đọc bằng mắt (M2) trước khi tính bug | Q12 nêu chữ khoá là ví dụ nên danh sách tự động không được hẹp hơn (C-10, LC-16); lỗi gắn ô với chữ bất kỳ thì rộng hơn AC-3 (C-48) |
| Q21 | Theo đề xuất: seed, TC-016, TC-017, TC-018, seed, TC-019; không gộp TC-019 vào TC-018 | Giữ TC-019 chẩn đoán được; thêm một lần seed tốn vài giây khi lần chạy tự seed |
| Ai chạy lệnh seed | Lần chạy test được tự chạy `docker exec pst-laravel-api-1 php artisan migrate:fresh --seed --force`, với điều kiện: chỉ qua một helper duy nhất, chỉ cho nhóm `@lockout` (trước TC-016 và trước TC-019); chỉ khi đích API là loopback cổng 8091 theo `qa-targets.json` và không chạy trên CI (thiếu docker thì bỏ qua nhóm kèm lý do, không tính bug); không test nào khác chạy cùng lúc; sau seed chờ `/status` sống; ghi giờ và mã thoát của mỗi lần seed vào kết quả chạy; lệnh cố định, không ghép tham số từ dữ liệu | Hệ thống riêng, cục bộ, được reset (Q5); seed tay hai lần giữa lần chạy dễ sai thời điểm và chặn chạy không người trực; lệnh phá dữ liệu chỉ trong container cục bộ. Đổi Q6 nên ghi `Chốt HITL #0 (bổ sung 2)`; chủ đồ án không đồng ý khi xem lại thì quay về: lần chạy dừng trước mỗi lần seed và hỏi người dùng |
| TC duyệt ngay | TC-002, TC-003, TC-004, TC-006, TC-007, TC-014: `approved` | Expected từ AC-1, AC-4, TVP đã duyệt; không dính phát hiện nào |
| TC duyệt sau khi sửa | TC-001 (N1, N4), TC-005 (S1 kiểm ở bước 3), TC-008 (L4, Q19), TC-009 → 013 (L5, N2), TC-015 (L3, N2), TC-016 → 019 (L1, L3, N1, N5, N6): `approved` sau khi test-impl sửa theo danh sách và lượt 2 kiểm phần đã sửa | Chỉ sửa cục bộ, không đổi phạm vi hay test basis; không TC nào phải làm lại |

Danh sách sửa cho orchestrator (sau khi xác nhận bảng trên):

1. `q-and-a.md`
   - Q19, Q20, Q21: ghi Trả lời theo bảng, đổi `Answered`; thêm `- **Chốt HITL #2**: 2026-12-16, QA lead và PM (agent, chủ đồ án ủy quyền; chủ đồ án xem lại sau)`.
   - Mục "Bước 2 (HITL #2)": tách bảng blocking (Q19, Q20, Q21) / non-blocking; Tổng hợp: 21 câu (blocking: Q19, Q20, Q21), Answered 21, Open 0; dòng mô tả đầu nhắc mục Bước 2.
   - Q6: thêm câu "Bổ sung HITL #2 (2026-12-16): lần chạy test tự chạy lệnh seed cho nhóm `@lockout`, điều kiện ở review-test-impl".
2. `test-cases.csv` (do test-impl sửa, giữ `status = draft` tới khi lượt 2 xong, rồi orchestrator đổi `approved`)
   - TC-001, TC-017: "trả 200" → "trả mã 2xx" (N1).
   - TC-008: expected bỏ "(chờ HITL #2)", ghi theo Q19; bước 4 "sau mỗi biến thể, bất kể kết quả"; notes thêm `expect.soft`, `retries: 0` (L4).
   - TC-009 → 011: expected AC-2 theo Q20 (lỗi gắn ô có "required" / "mandatory", hoặc thông báo chung có tên ô kèm chữ đó); TC-012, 013: expected AC-3 theo Q20; notes thêm "câu khác: M2 trước khi tính bug" (L5).
   - TC-015, TC-018: thay "ASCII in được" bằng tiêu chí L3.
   - TC-016, 017, 018: preconditions mở đầu "đăng nhập đúng TD-02 đưa bộ đếm về 0 (Q11); bị từ chối thì lỗi môi trường, cần seed"; bỏ "chạy sau TC-0xx" làm điều kiện duy nhất (L1).
   - TC-019: preconditions "ngay sau lần seed thứ hai (Q21)"; notes thêm N5.
   - TC-018: notes thêm `test.step` theo TVP (N6).
   - TC-012, 013, 015: dữ liệu email có `<runId>` (N2).
3. `test-data.md`
   - "Trạng thái dữ liệu": thứ tự seed, TC-016, 017, 018, seed, TC-019; nhóm `@lockout` chạy riêng, 1 worker, không song song, `retries: 0`, không `serial`, sau nhóm thường; seed do lần chạy tự chạy qua helper (điều kiện như bảng) (L1, Q21).
   - MSG-02, MSG-03: thay "chờ HITL #2" bằng tiêu chí Q20; MSG-04 và tiêu chí tiếng Anh theo L3.
   - TD-05, TD-06: thêm `<runId>`; tách bản TD-05 cho TC-015 (N2).
   - Thêm chữ / locator tiêu đề trang tài khoản khi bước 3 đọc được (N4, có thể làm ở bước 3).
4. `intake.md`: thêm `- **Chốt HITL #0 (bổ sung 2)**: 2026-12-16, QA lead và PM (agent, chủ đồ án ủy quyền; chủ đồ án xem lại sau); lần chạy test tự chạy lệnh seed cục bộ cho nhóm @lockout`; dòng "Endpoint sức khỏe / seed" trỏ Q6 bổ sung.
5. `docs/ke-hoach-kiem-thu.md` (L2)
   - Mục 5 "Lịch chạy": nhóm thường trước; nhóm `@lockout` sau, seed trước TC-016 và trước TC-019.
   - Mục 6 bảng môi trường và mục 11 rủi ro: "reset bằng lệnh seed do lần chạy test tự chạy cho nhóm `@lockout` (HITL #2); ngoài nhóm đó người dùng chạy".
   - Mục 7 tiêu chí tạm dừng: "dữ liệu bị seed lại giữa lần chạy, trừ lần seed có kế hoạch của nhóm `@lockout`".
6. `CLAUDE.md` mục "Bắt đầu chức năng mới": thêm "Seed lại (`migrate:fresh`) chỉ qua helper của nhóm `@lockout`, cục bộ, không trên CI".
7. Không đổi `known-issues.md` (cột TC khớp TC-009 → 013, 018, 019).

## Xử lý sau review
| # | Cách xử lý | Người sửa | Ngày |
|---|---|---|---|
| L1 | Ghi nhóm `@lockout` chạy riêng, 1 worker, không song song, `retries: 0`, không `serial`, sau nhóm thường; TC-016, 017, 018 mở đầu bằng đăng nhập đúng TD-02 đưa bộ đếm về 0, bị từ chối thì lỗi môi trường "cần seed"; thứ tự seed ghi theo Q21. Ai chạy lệnh seed chưa chốt: chờ chủ đồ án quyết (Q22) (file: test-data.md; test-cases.csv) | orchestrator | 2026-12-16 |
| L2 | Sửa mục 5 (lịch chạy), mục 6 (bảng môi trường), mục 7 (tiêu chí tạm dừng, trừ hai lần seed có kế hoạch) và mục 11 theo thứ tự seed; ai chạy lệnh seed ghi trung tính, chờ Q22. Một phần: `intake.md` chưa sửa vì dòng `Chốt HITL #0 (bổ sung 2)` đổi quyền HITL #0, do chủ đồ án quyết (file: docs/ke-hoach-kiem-thu.md) | orchestrator | 2026-12-16 |
| L3 | Thay "ASCII in được" bằng tiêu chí: chữ cái chỉ thuộc a–z, A–Z, dấu câu in được kể cả ’ “ ” – …, câu chưa có ở MSG-xx thì người đọc xác nhận (M2) (file: test-cases.csv TC-015, TC-018; test-data.md) | orchestrator | 2026-12-16 |
| L4 | TC-008: expected theo Q19, bỏ "chờ HITL #2"; bước 4 "sau mỗi biến thể, bất kể kết quả (`finally`)"; notes thêm `expect.soft`, `retries: 0` (file: test-cases.csv) | orchestrator | 2026-12-16 |
| L5 | TC-009 → 013 sửa expected theo Q20 (lỗi gắn ô hoặc thông báo chung có tên ô kèm "required" / "mandatory"; AC-3 có "format" / "valid email" hoặc lỗi gắn ô email nói không hợp lệ); notes thêm "Câu khác: M2 trước khi tính bug"; MSG-02, MSG-03 theo Q20 (file: test-cases.csv; test-data.md) | orchestrator | 2026-12-16 |
| N1 | TC-001, TC-017: "trả 200" đổi thành "trả mã 2xx" (file: test-cases.csv) | orchestrator | 2026-12-16 |
| N2 | Email sai định dạng thêm `<runId>` (TD-05, TD-06, TC-012, 013); tách TD-13 `abc-i18n-<runId>` cho TC-015 (file: test-data.md; test-cases.csv) | orchestrator | 2026-12-16 |
| N3 | Tách mục Bước 2 thành bảng blocking (Q19 → Q22) và non-blocking (không có); sửa dòng mô tả đầu và Tổng hợp: 22 câu, Answered 21, Open 1 (Q22) (file: q-and-a.md) | orchestrator | 2026-12-16 |
| N4 | Chờ bước 3: thêm mục "Chờ bước 3" ở test-data.md ghi chỗ điền chữ hoặc locator tiêu đề trang tài khoản; TC-001 notes nhắc (file: test-data.md; test-cases.csv) | orchestrator | 2026-12-16 |
| N5 | TC-019 notes: N là quan sát; N = 1 thì chỉ xác nhận lại ngưỡng 3, kết quả vẫn ghi (file: test-cases.csv) | orchestrator | 2026-12-16 |
| N6 | TC-018 notes: mỗi bước bọc `test.step` mang mã TVP; giữ gộp theo C-46 (file: test-cases.csv) | orchestrator | 2026-12-16 |
| S1 | Chưa kiểm: kiểm ở bước 3 khi script-gen đọc menu / route; không có bản ghi thì dùng id không tồn tại hoặc ghi câu hỏi, không tạo dữ liệu (TC-005 giữ `draft`) | orchestrator | 2026-12-16 |
| S2 | Chưa kiểm nhật ký phiên S-02 (không đọc được từ file); nếu agent tự chạy lệnh seed thì là sai lệch so với Q6, việc hợp thức hoá chờ Q22 | orchestrator | 2026-12-16 |
| E1 | Không áp dụng: không có đề xuất; dòng `Chốt HITL #0 (bổ sung 2)` và dòng CLAUDE.md về seed chưa thêm, chờ chủ đồ án quyết Q22 | orchestrator | 2026-12-16 |
| HITL #2 | Q19, Q20, Q21 ghi Answered kèm dòng `Chốt HITL #2`; TC-002, 003, 004, 006, 007, 014 đổi `approved`, các TC khác giữ `draft` tới lượt 2 (file: q-and-a.md; test-cases.csv) | orchestrator | 2026-12-16 |

## Kiểm lại lượt 2

Lượt 2 soát phần đã sửa theo từng dòng của bảng "Xử lý sau review", đối chiếu bản làm việc ngày 2026-12-16 (thư mục chưa là repo git, không có `git diff`).

- **Kết luận lượt 2**: Đạt có một việc nhỏ còn lại (bảng "Xử lý sau review" chưa cập nhật theo quyết định Q22); 12 TC được chuyển `approved`, TC-005 giữ `draft`
- **Đã chạy**: `npm run check:docs -- toolshop-login-screen`: 0 ERROR, 0 WARN. Không gửi request tới hệ thống, không đọc `.env`.

| # | Kết quả | Bằng chứng |
|---|---|---|
| L1 | Đã sửa | test-data.md "Trạng thái dữ liệu", "Nhóm `@lockout`", "Đưa bộ đếm về 0": thứ tự seed, TC-016, 017, 018, seed, TC-019; 1 worker, `retries: 0`, không `serial`, sau nhóm thường; TC-016, 017, 018 preconditions mở đầu bằng đăng nhập đúng TD-02, bị từ chối thì lỗi môi trường; TC-019 "ngay sau lần seed thứ hai". Không còn "chạy sau TC-0xx" là điều kiện duy nhất (TC-018 còn nhắc "sau TC-016, 017 trong cùng lần seed" nhưng có thêm bước mở đầu) |
| L2 | Đã sửa | ke-hoach-kiem-thu.md mục 5 (dòng "Lịch chạy"), mục 6 (bảng môi trường), mục 7 (tiêu chí tạm dừng "trừ hai lần seed có kế hoạch"), mục 11 (rủi ro khoá): khớp Q21, Q22. intake.md có dòng `Chốt HITL #0 (bổ sung 2)` do chủ đồ án, ghi nhận cả lần seed tự chạy ở S-02. CLAUDE.md mục "Bắt đầu chức năng mới" có dòng seed (nhóm `@lockout`, cục bộ, không CI, Q22). Phần "Một phần" của dòng L2 trong bảng xử lý đã được lấp |
| L3 | Đã sửa | TC-015 và TC-018 expected, test-data.md mục "Tiêu chí câu tiếng Anh": chữ cái chỉ a–z, A–Z, dấu câu in được kể cả ’ “ ” – …, câu chưa có ở MSG-xx thì M2. Không còn "ASCII in được" (grep) |
| L4 | Đã sửa | TC-008: expected theo Q19 (a, b hai nhánh; c MSG-01), bỏ "chờ HITL #2"; bước 4 "sau mỗi biến thể, bất kể kết quả (khối `finally`)"; notes có `expect.soft`, `retries: 0`; khớp nguyên văn Q19 |
| L5 | Đã sửa | TC-009 → 011 expected AC-2 và TC-012, 013 expected AC-3 khớp nguyên văn Q20 (kể cả nhánh "thông báo chung có tên ô", "invalid / valid / format", MSG-01 luôn fail); notes mỗi TC có "Câu khác: M2 trước khi tính bug"; MSG-02, MSG-03 cùng tiêu chí |
| N1 | Đã sửa | TC-001 bước 3, TC-017 bước 2, 4: "mã 2xx kèm `access_token`"; `GET /users/me` vẫn là oracle chính |
| N2 | Đã sửa | TD-05, TD-06 có `<runId>`; TD-13 `abc-i18n-<runId>` riêng cho TC-015; TC-012, 013, 015 dùng đúng ID; TD-03 liệt kê TC-012 → 019 |
| N3 | Đã sửa | q-and-a.md: mục "Bước 2" có bảng blocking (Q19 → Q22) và "non-blocking: Không có"; dòng mô tả đầu nhắc mục Bước 2; Tổng hợp 22 câu, Answered 22, Open 0 (tự đếm: Q1 → Q22 đều `Answered`) |
| N4 | Hoãn hợp lệ | test-data.md "Chờ bước 3", TC-001 notes; chủ đề đã cho phép làm ở bước 3 (TC-002 → 004 đã `approved` cùng cách) |
| N5 | Đã sửa | TC-019 notes: N là quan sát, N = 1 thì chỉ xác nhận lại ngưỡng 3 |
| N6 | Đã sửa | TC-018 notes: `test.step` mang mã TVP-011, 025, 012, 024, 015 |
| S1 | Chưa kiểm (đúng kế hoạch) | TC-005 preconditions: danh sách trang con đọc ở bước 3, TD-08; cần script-gen đọc menu / route. Giữ `draft` |
| S2 | Đã xử lý | intake.md `Chốt HITL #0 (bổ sung 2)` ghi nhận orchestrator tự chạy seed 3 lần ở S-02, lệch Q6, nay hợp thức hoá; spec-review.md không cần sửa |
| E1 | Đã làm | Dòng `Chốt HITL #0 (bổ sung 2)` có; dòng CLAUDE.md về seed có |
| Q19 → Q22 | Đúng | Cả 4 `Answered`, câu trả lời Q19, Q20, Q21 khớp bảng đề xuất HITL #2; Q22 do chủ đồ án quyết (chọn a), điều kiện khớp mục "Ai chạy lệnh seed"; Q6 có câu bổ sung HITL #2 |

**C-48 (không nới oracle theo hành vi hiện tại)**: đã đối chiếu expected của TC-001, 008 → 013, 015 → 019 với AC và Q10, Q11, Q12, Q18, Q19, Q20. Không expected nào lấy từ hành vi hiện tại của sản phẩm: MSG-01 luôn fail ở TC-009 → 013 (BUG-02, 03 vẫn bắt được); ngưỡng khoá 3 và lần đúng sau khoá bị từ chối ở TC-018 vẫn giữ (BUG-01 vẫn bắt được); biến thể a, b của TC-008 chấp nhận hai nhánh theo Q19, không nhánh nào nới ngoài Q19. Mã 2xx thay 200 là phần AC-1 không quy định (N1), không làm test hết khả năng fail. Không phát hiện oracle bị nới.

### Phát hiện còn lại
| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| R2-1 | Bảng "Xử lý sau review" ở trên lỗi thời so với trạng thái file: dòng L1, L2, S2, E1 vẫn ghi "chờ Q22", "chưa sửa intake", "chưa thêm dòng CLAUDE.md"; dòng N3 ghi "Answered 21, Open 1"; dòng HITL #2 ghi các TC khác giữ `draft` | review-test-impl.md mục "Xử lý sau review" so với intake.md, CLAUDE.md, q-and-a.md dòng Tổng hợp | Nhỏ | Orchestrator cập nhật các dòng đó thành "đã xử lý, Q22 chủ đồ án chốt"; số liệu N3 sửa thành 22 / 22 / 0 |
| R2-2 | intake.md dòng "Endpoint sức khỏe / seed: Thiếu, Q6" chưa trỏ tới câu bổ sung (danh sách sửa mục 4 yêu cầu) | intake.md mục có dòng này | Nhỏ | Đổi thành "Có: `/status`; seed theo Q6, Q22" |

### Kết luận lượt 2
**Đạt** (không còn Nghiêm trọng, Lớn; 2 mục Nhỏ ở trên là hồ sơ, không chặn).

TC có thể chuyển `approved` (12): TC-001, TC-008, TC-009, TC-010, TC-011, TC-012, TC-013, TC-015, TC-016, TC-017, TC-018, TC-019.
Giữ `draft`: TC-005 (S1 chưa kiểm, cần đọc menu / route ở bước 3). Đã `approved` từ trước: TC-002, 003, 004, 006, 007, 014.
Lưu ý khi duyệt: TC-009 → 013 và TC-018, 019 là test dự kiến FAIL vì BUG-01 → 03, duyệt là duyệt oracle, không phải duyệt kết quả.

## Orchestrator tự kiểm
| # | Cách xử lý | Người sửa | Ngày |
|---|---|---|---|
| R2-1 | Q22 đã có trả lời của chủ đồ án (phương án a); các dòng L1, L2, S2, E1, N3 và HITL #2 ở bảng "Xử lý sau review" ghi "chờ Q22" / "Open 1" là trạng thái trước quyết định, nay đã đóng: q-and-a.md Open 0, intake.md có `Chốt HITL #0 (bổ sung 2)`, CLAUDE.md có dòng seed | orchestrator | 2026-12-16 |
| R2-2 | intake.md mục 11, dòng "Endpoint sức khỏe / seed" trỏ tới Q6, Q22 và mốc bổ sung 2 | orchestrator | 2026-12-16 |
| Duyệt | 12 TC chuyển `approved` theo lượt 2; TC-005 giữ `draft` tới khi bước 3 kiểm S1 | orchestrator | 2026-12-16 |
