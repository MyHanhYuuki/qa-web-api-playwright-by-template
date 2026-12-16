# Review: test-design, toolshop-login-screen

Biên bản review bước 1 (test-design) của feature toolshop-login-screen, kèm đề xuất quyết định HITL #1.

- **Ngày · Reviewer**: 2026-12-16 · qa-reviewer
- **Phiên bản soát**: không có sha (thư mục chưa là repo git); soát bản làm việc ngày 2026-12-16
- **Kết luận**: Cần sửa
- **Số phát hiện**: Nghiêm trọng 0, Lớn 8, Nhỏ 13, Nghi ngờ 1
- **Phạm vi · Nguồn đối chiếu**: đầu ra bước 1; requirement.md, intake.md, docs/input, docs/ke-hoach-kiem-thu.md, CLAUDE.md, qa-targets.json, kit (rules-core, pipeline bước 1 và HITL #1, checklist)

Kết luận Cần sửa: phạm vi và test basis đúng, oracle không bị nới; còn 8 phát hiện Lớn sửa được cục bộ (viewpoint thiếu, nguồn quyết định đích và ngân sách, một rule ghi từ hành vi hiện tại, tài khoản dùng chung có thể bị khoá).

## Phạm vi và cách kiểm (đã chạy / mở / đo những gì)
- `npm run check:docs -- toolshop-login-screen`: 0 ERROR, 0 WARN (kiểm theo bước 1).
- Đọc hết 7 file của feature, 4 file `docs/input/`, kế hoạch test, CLAUDE.md, `qa-targets.json`; đối chiếu từng AC, O-xx, Q, BUG, TVP giữa các file.
- Tự đếm: 7 AC; 23 viewpoint (19 `in`, 4 `out`); 17 câu Q&A (Answered 10, Open 7); 3 bug nghi vấn; 12 quan sát O-01 → O-12.
- **Không** gửi request tới hệ thống (ràng buộc của lượt soát này): mọi phát hiện là đối chiếu tài liệu, không có mục A kiểm chứng trên sản phẩm.

## Checklist (mục 5: mã CK, Đạt / Không đạt + bằng chứng)
| Mã | Kết quả | Bằng chứng |
|---|---|---|
| CK-REQ-01 | Đạt | requirement.md dòng 22–28: 7 dòng `- **AC-n**:`, mỗi AC một ý |
| CK-REQ-02 | Đạt | nguồn: us-login.md, ticket-LOGIN-12.md, RN-02 (requirement.md dòng 9, 44) |
| CK-REQ-03 | Đạt | mục "Chưa rõ" (dòng 34–38) đã thành Q10 → Q13, Q16 |
| CK-TD-01 | Đạt | spec-review.md bảng AC: 7/7 có testable kèm O-xx |
| CK-TD-02 | Không đạt | quan sát và bug tách đúng (O-07 → O-10, BUG-01 → 03), nhưng Business Rules dòng 22 ghi hành vi hiện tại (C2) |
| CK-TD-03 | Đạt | đủ 4 trục; 4 dòng `out` có nguồn (TVP-020 → 023) |
| CK-TD-04 | Không đạt | không có đăng xuất → Back → vào lại (B2) |
| CK-TD-05 | Không đạt một phần | có `/#/account` chưa đăng nhập (TVP-016) và token rác (TVP-017); thiếu trang con, có tham số (B3) |
| CK-TD-06 | Không đạt | không có ma trận tài khoản × trang × thao tác; vai admin chưa có quyết định (B4) |
| CK-TD-07 | Không đạt một phần | câu hỏi có context, đề xuất, ảnh hưởng; Q12 context lỗi thời (C5) |
| CK-TD-08 | Không đạt | biến thể của BUG-02, BUG-03 chưa thử nhưng đã gắn TVP (B5) |
| CK-TD-09 | Đạt một phần | priority hợp rủi ro (khoá, xác thực là high); PW-14 có bấm 2 lần (TVP-014), thiếu Enter, Back rồi gửi lại (B7) |
| CK-TD-10 | Đạt | S-01, S-02 có phạm vi, thời gian, bảng bước, debrief |
| CK-PLAN-01 | Đạt | kế hoạch mục 2, 4: mã feature, người duyệt, phạm vi trong / ngoài |
| CK-PLAN-02 | Đạt | mục 3: K × A có lý do, kỹ thuật theo rủi ro |
| CK-PLAN-03 | Đạt một phần | entry / exit / tạm dừng / chạy lại có; thiếu ngân sách khám phá (D1) |
| CK-PLAN-04 | Đạt | mục 5.1 có bảng severity / priority với ví dụ của đồ án; mục 10 ghi người quyết từng HITL |

## A. Phát hiện mới (đã kiểm chứng trên sản phẩm thật)
Không có: lượt soát này không được gửi request tới hệ thống.

## B. Thiếu sót
| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| B1 | AC-5 × AC-6 chưa phân tích: sau 3 lần sai, nếu chỉ email có thật nhận thông báo khoá thì lộ email tồn tại. Không có viewpoint, không có câu hỏi | requirement.md AC-5, AC-6; viewpoint.csv không có dòng nào ghép hai AC này | Lớn | Thêm Q18 (blocking cho viewpoint mới) và TVP mới: 3 lần sai với email không tồn tại so với customer2, phản hồi lần thứ 3 trở đi giống hệt |
| B2 | Thiếu luồng: đăng nhập → đăng xuất → Back / mở `/#/account` → đăng nhập lại | pipeline bước 1 "Bắt buộc soát"; viewpoint chỉ có TVP-018 (tải lại, Back khi còn phiên) | Lớn | Thêm TVP: sau đăng xuất, Back hoặc mở `/#/account` bị đưa về trang đăng nhập; đăng nhập lại được |
| B3 | Kiểm soát truy cập chỉ phủ `/#/account`; thiếu trang con của tài khoản và trang có tham số URL | CK-TD-05; TVP-016, 017 | Nhỏ | Mở rộng TVP-016: các trang con đọc từ menu / route của trang tài khoản (không đoán đường dẫn hàng loạt), ít nhất 1 trang có tham số |
| B4 | Không có ma trận tài khoản × trang × thao tác; tài khoản admin (thong-tin-moi-truong.md, intake mục 3) không có quyết định trong / ngoài phạm vi | CK-TD-06; pipeline bước 1 ý 7 | Lớn | Thêm ma trận vào spec-review (customer, customer2, admin, chưa đăng nhập × đăng nhập / sai / khoá / truy cập trang tài khoản); thêm TVP `out` cho admin theo quyết định HITL #1 |
| B5 | BUG-02 gắn TVP-003, 004 và BUG-03 gắn TVP-006 nhưng S-02 chỉ thử "cả hai trống" và email `abc`; O-05 (S-01) bị guard chặn nên không là bằng chứng | known-issues.md dòng BUG-02, BUG-03; spec-review O-05, O-07, O-08, bảng S-02 | Lớn | Thử các biến thể trong ngân sách (khoảng 10 request) hoặc ghi rõ "biến thể chưa thử" ở known-issues |
| B6 | Biên khoá thiếu lần sai thứ 4 (sau khi khoá, sai tiếp vẫn hiện thông báo khoá); kế hoạch mục 3 nêu biên 2, 3, 4 | ke-hoach-kiem-thu.md mục 3 "Độ sâu test"; TVP-010 (2), TVP-011 (3) | Nhỏ | Thêm TVP biên 4 hoặc gộp vào TVP-012 có nêu rõ |
| B7 | Đoán lỗi dữ liệu và thao tác gửi chưa đủ: email hoa / thường, khoảng trắng đầu cuối, gửi bằng Enter, Back rồi gửi lại | PW-14; viewpoint chỉ có TVP-014 | Nhỏ | Thêm 1–2 TVP `data` / `flow` mức medium |

## C. Không nhất quán giữa các file
| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| C1 | Q9 được đóng bằng câu trả lời không ghi người duyệt, ngày; quyết định đích (bí danh loopback) là quyết định của người ở HITL #0 (C-18, C-47). intake mục 6 chỉ có 127.0.0.1, không có mốc "Chốt HITL #0 (bổ sung)"; S-02 đã gửi request tới `localhost:8091` | q-and-a.md Q9; intake.md mục 6; qa-targets.json `loopbackAliases: true` | Lớn | Người duyệt xác nhận hồi tố ở HITL #1 (xem bảng quyết định); ghi tên, ngày vào Q9, thêm dòng vào intake mục 6 và mốc bổ sung |
| C2 | Business Rules ghi hành vi hiện tại "Thông báo lỗi duy nhất quan sát được: Invalid email or password ... cho mọi trường hợp sai": trái pipeline bước 1 ý 4, nguy cơ thành oracle cho AC-2, AC-3 (C-09, C-48) | spec-review.md dòng 22 | Lớn | Chuyển câu này sang mục Quan sát; Business Rules chỉ giữ rule từ requirement và câu trả lời đã duyệt (Q12) |
| C3 | TVP-008 dùng tài khoản customer sai mật khẩu; CLAUDE.md và kế hoạch: chỉ customer2 bị khoá. Khi BUG-01 được sửa, TVP-008 + TVP-009 + chạy lại có thể khoá customer, làm đỏ TVP-001 và mọi test cần đăng nhập. O-09 thật ra dùng customer2 | viewpoint.csv TVP-008; CLAUDE.md "Khoá tài khoản chỉ với customer2"; spec-review O-09 | Lớn | Đổi TVP-008 (và phía email có thật của TVP-009) sang customer2, xếp vào nhóm `@lockout`, seed lại trước nhóm |
| C4 | Nguồn viewpoint lỗi thời: TVP-002 → 006 trỏ O-05 (quan sát S-01 bị chặn) thay vì O-07, O-08; TVP-007 → 009 không trỏ O-09; TVP-010 → 014 không trỏ O-10; TVP-001 trỏ Q9 thay vì O-11 | viewpoint.csv cột `source` | Nhỏ | Sửa cột `source` theo danh sách việc ở cuối |
| C5 | Q12 context còn "chưa quan sát được vì Q9"; O-05 ghi "chờ Q9" mà không ghi đã được O-07, O-08 thay | q-and-a.md Q12; spec-review.md O-05 | Nhỏ | Bỏ cụm lỗi thời ở Q12; O-05 thêm "đã thay bằng O-07, O-08 (S-02)" |
| C6 | spec-review nói Q10 "chỉ ảnh hưởng thời gian khoá", q-and-a xếp Q10 blocking và đổi oracle TVP-011, 012 | spec-review.md dòng 59; q-and-a.md Q10 | Nhỏ | Sửa dòng 59: Q10 quyết oracle thông báo khoá và hành vi sau khoá |
| C7 | CLAUDE.md ghi số BUG trống tiếp theo BUG-01, known-issues ghi BUG-04; requirement.md còn "đường dẫn xác định khi khám phá" dù O-01 đã có `/#/auth/login` | CLAUDE.md "Bắt đầu chức năng mới"; requirement.md dòng 7, 12, 38 | Nhỏ | Cập nhật CLAUDE.md và requirement.md |
| C8 | Kế hoạch mục 6 "không có `.env`", CLAUDE.md cho phép `.env` cục bộ không commit | ke-hoach-kiem-thu.md mục 6; CLAUDE.md "Lệnh" | Nhỏ | Thống nhất theo CLAUDE.md |

## D. Sai kỹ thuật / sai chuẩn
| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| D1 | Ngân sách request khám phá không được chốt ở HITL #0 (intake mục 6 không có, Q5 chỉ nói lần chạy chính thức); S-01 dùng khoảng 930 request, tổng S-01 + S-02 khoảng 1090, vượt `explorationBudget: 300` | spec-review.md dòng 42; qa-targets.json; pipeline bước 1 "Orchestrator kiểm" | Lớn | Báo trong phiếu HITL #1; người duyệt chấp nhận hồi tố và chốt ngân sách khám phá (xem bảng quyết định); ghi vào intake và kế hoạch |
| D2 | q-and-a.md không theo khung: thiếu mục `## Bước 1 (HITL #1)`; Q17 (câu của setup-env) nằm trong bảng non-blocking của bước 1 | template-intake-core.md "Khung q-and-a.md"; q-and-a.md | Nhỏ | Đặt Q9 → Q16 dưới "Bước 1 (HITL #1)"; chuyển Q17 lên mục "Tiếp nhận" |
| D3 | BUG-03 mô tả "vẫn gửi request đăng nhập" như một phần lỗi; AC-3 chỉ đòi thông báo sai định dạng, không đòi chặn phía client. TVP-005 "không gọi đăng nhập thành công" mơ hồ. Nếu TC kiểm "không có request" thì oracle hẹp hơn AC (C-09) | known-issues.md BUG-03; viewpoint TVP-005 | Nhỏ | Mô tả BUG-03 theo AC; việc vẫn gửi request ghi ở cột bằng chứng; TVP-005: "có thông báo sai định dạng, không đăng nhập" |
| D4 | TVP-013, 014, 018 để mở kết quả ("có khoá không", "1 hay 2 lần", "xử lý thế nào"); viewpoint chưa có oracle | viewpoint.csv | Nhỏ | Viết lại theo câu trả lời Q11, Q16 (danh sách việc) |
| D5 | Mức dự kiến Low của BUG-02, BUG-03 lệch bảng của chính kế hoạch: "Medium = thông báo sai nghĩa; Low = chữ, định dạng". Bấm Login khi trống là thao tác thường, không phải thao tác bất thường được hạ bậc (C-16) | known-issues.md; ke-hoach-kiem-thu.md mục 5.1 | Nhỏ | Đổi mức dự kiến thành Medium (bảng quyết định) |
| D6 | S-02 gửi request bằng `curl` tới API: ngoài guard và `requestCounter` (pipeline bước 1 ý 9); con số "11 tới API" không rõ đếm bằng gì; spec-review không ghi lệnh đã chạy | spec-review.md dòng 25, 42 | Nghi ngờ | Cách kiểm: orchestrator đưa lệnh / log của S-02; lần sau gọi API qua `guardRequest()` |

## E. Đề xuất quy trình
| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| E1 | Chưa có `reviews/review-test-plan.md` mà phiếu HITL #1 cần cho Q15 (CK-KICKOFF-17) | thư mục `reviews/` gốc repo chưa có | Nhỏ | Dùng mục CK-PLAN của file này làm review kế hoạch; orchestrator tạo `reviews/review-test-plan.md` trỏ về đây nếu cần file riêng |

## Việc cần làm trước khi sang bước sau (xếp theo mức độ)
1. Lớn: B1, B2, B4, B5, C1, C2, C3, D1 (theo danh sách sửa ở mục dưới).
2. Nhỏ: B3, B6, B7, C4 → C8, D2 → D5, E1; được sửa cùng lượt cập nhật sau HITL #1.
3. Nghi ngờ: D6, orchestrator trả lời trong bảng "Xử lý sau review".
4. Có Lớn nên chạy lượt 2 (luật lượt 2), gộp với mục "Thay đổi sau HITL #1" ở review test-impl.

## Đề xuất quyết định HITL #1

Người duyệt: chủ đồ án (vai PM + QA lead, đóng vai PO). Đề xuất của phiếu hợp lý thì chấp nhận; chỗ thêm ý ghi rõ. Orchestrator phải xác nhận từng dòng với người duyệt trước khi ghi cột Trả lời (C-18).

| Mục | Quyết định | Lý do (1 dòng) |
|---|---|---|
| Q9 (xác nhận hồi tố) | Đồng ý: `localhost:8091` và `127.0.0.1:8091` là một đích (cùng máy, cùng scheme, cổng); cdnjs vẫn chặn | Cùng hệ thống riêng cục bộ đã được phép; cần chữ ký người duyệt vì là quyết định đích (C-47) |
| Q10 | Theo đề xuất, thêm: chữ "locked" không phân biệt hoa thường, câu bằng tiếng Anh; đăng nhập đúng sau khoá bị từ chối và không vào `/#/account`; khoá tới khi seed lại; thời gian khoá, cách mở khoá ghi là câu hỏi cho PO trong report BUG-01 | Bám ticket LOGIN-12 AC-1, không đặt câu chữ ticket không có |
| Q11 | Theo đề xuất: đăng nhập đúng đặt lại bộ đếm; mỗi request sai tới server tính 1 lần (bấm 2 lần gửi 2 request thì tính 2, TC đếm số request thật gửi đi) | Đúng nghĩa "liên tiếp" của ticket; đo được |
| Q12 | Theo đề xuất, nói rõ tiêu chí: AC-4 nguyên văn "Invalid email or password"; AC-2 thông báo tiếng Anh nêu email và mật khẩu là bắt buộc (vd "required" / "mandatory"); AC-3 thông báo tiếng Anh nói email sai định dạng (gắn ô email, hoặc có "format" / "valid email address"); câu chung "Invalid email or password" không đạt AC-2, AC-3; không đòi chặn request phía client | AC-4 dùng chữ màn hình theo Q2 (cùng nghĩa user story); AC-2, AC-3 giữ nguyên nghĩa user story, không nới (C-48) |
| Q13 | Theo đề xuất: giống hệt từng chữ ở UI; API cùng mã trạng thái và body; thời gian phản hồi ngoài phạm vi | AC-6 / LOGIN-12 AC-2; lộ qua API cũng là lộ |
| Q14 | Theo đề xuất: giữ chặn cdnjs; TVP-023 `out`; TVP-019 kiểm che / hiện mật khẩu qua thuộc tính ô, không kiểm hình icon | C-47; chức năng vẫn kiểm được khi icon không hiện |
| Q15 | Duyệt kế hoạch v1.0 có điều kiện: trước HITL #2 sửa 3 điểm (ngân sách khám phá, `.env` theo CLAUDE.md, ngoài phạm vi thêm quên mật khẩu và vai admin) | CK-PLAN-01 → 04 đạt hoặc đạt một phần, chỉ còn sửa nhỏ |
| Q16 | Theo đề xuất: Register, Forgot password ngoài phạm vi. TVP-018: tải lại giữ phiên; Back về trang đăng nhập khi còn phiên không làm mất phiên (mở lại `/#/account` không phải đăng nhập lại); hiện form hay tự chuyển trang chỉ ghi quan sát | RN-01; requirement không nói hành vi Back, chỉ khẳng định điều AC-1 suy ra được |
| Q18 (mới, B1) | Phản hồi từ lần sai thứ 3 trở đi (thông báo UI, mã và body API) giống hệt giữa email không tồn tại và email có thật | Ghép AC-5 với AC-6: thông báo khoá không được lộ email tồn tại |
| Vai admin (B4) | Ngoài phạm vi feature này; ghi TVP `out` | User story là khách hàng; không dùng tài khoản admin |
| Ngân sách khám phá (D1) | Chấp nhận hồi tố S-01 (khoảng 930) và S-02 (khoảng 160); từ nay 300 request mỗi phiên khám phá, đếm bằng `requestCounter` | Hệ thống riêng, cục bộ, được reset, không bên thứ ba; cần con số đo được cho lần sau |
| Tài khoản TVP-008, 009 (C3) | Dùng customer2, nhóm `@lockout` | Giữ customer không bị khoá khi BUG-01 được sửa |
| BUG-01 severity | High (giữ) | Kế hoạch 5.1: "High = không khoá đúng ngưỡng"; đoán mật khẩu vẫn tốn công nên không Critical |
| BUG-02 severity | Medium (đổi từ Low) | Kế hoạch 5.1: "Medium = thông báo sai nghĩa"; bấm Login khi trống là thao tác thường |
| BUG-03 severity | Medium (đổi từ Low) | Như BUG-02: câu chung không cho người dùng biết email sai định dạng |
| Priority BUG-01 → 03 | Không chốt ở HITL #1; bug-reporter đề xuất theo bảng kế hoạch 5.1, PO chốt ở HITL #3; BUG-01 không khoá hoàn toàn nên cân nhắc P1 ("lỗi bảo mật" của C-16) thay vì ví dụ P2 | C-16: priority chấm riêng, không suy từ severity |

Danh sách sửa cho orchestrator (sau khi người duyệt xác nhận):

1. `q-and-a.md`
   - Q10 → Q16: ghi Trả lời theo bảng trên, đổi `Answered`; Q9: thêm "xác nhận HITL #1, 2026-12-16, chủ đồ án".
   - Q12: bỏ "chưa quan sát được vì Q9" ở Context.
   - Thêm Q18 (blocking, Context AC-5, AC-6, O-09, O-10), trả lời theo bảng; sửa dòng Tổng hợp (18 câu).
   - Thêm mục `## Bước 1 (HITL #1)` chứa Q9 → Q16, Q18; chuyển Q17 lên mục "Tiếp nhận"; thêm mốc `- **Chốt HITL #1**: <ngày>, chủ đồ án`.
2. `viewpoint.csv`
   - `source`: TVP-001 `O-01;O-02;O-11`; TVP-002 → 004 `O-07;Q12`; TVP-005, 006 `O-08;Q12`; TVP-007, 008 `O-09;Q12`; TVP-009 `O-09;Q13`; TVP-010 `O-10;Q10;Q11`; TVP-011, 012 `O-10;Q10`; TVP-013, 014 `O-10;Q11`.
   - TVP-005: "có thông báo sai định dạng email, không đăng nhập".
   - TVP-008: customer2; TVP-009: phía email có thật dùng customer2.
   - TVP-013: "... thì không khoá (đăng nhập đúng đặt lại bộ đếm)"; TVP-014: "mỗi request sai gửi tới server tính 1 lần".
   - TVP-018: viết lại theo Q16; TVP-019: kiểm thuộc tính ô mật khẩu, không kiểm icon.
   - Thêm: biên lần sai thứ 4 (AC-5, high); AC-5 × AC-6 theo Q18 (AC-5;AC-6, high); đăng xuất → Back / `/#/account` → đăng nhập lại (flow, AC-1, high); trang con và trang có tham số của tài khoản (flow, medium); email hoa / thường, khoảng trắng, gửi bằng Enter (data, medium); admin `out`.
3. `known-issues.md`
   - Mức dự kiến: BUG-02, BUG-03 thành Medium; trạng thái 3 bug: "Xác nhận ở HITL #1, chờ bug-reporter".
   - BUG-03: mô tả theo AC-3, đưa "vẫn gửi request" sang cột bằng chứng.
   - BUG-02, BUG-03: ghi biến thể đã thử / chưa thử (B5).
4. `spec-review.md`
   - Business Rules dòng 22 chuyển sang mục Quan sát; thêm rule đã duyệt từ Q10 → Q13, Q18.
   - Dòng 59: sửa câu về Q10; O-05 ghi "đã thay bằng O-07, O-08".
   - Thêm ma trận tài khoản × trang × thao tác; ghi lệnh đã chạy của S-02 (D6).
5. `intake.md`: mục 6 thêm `localhost:8091` (bí danh loopback của 127.0.0.1:8091) và ngân sách khám phá 300 mỗi phiên; thêm mốc `Chốt HITL #0 (bổ sung 1)`.
6. `docs/ke-hoach-kiem-thu.md`: trạng thái "đã duyệt, HITL #1"; mục 4 thêm quên mật khẩu, vai admin vào ngoài phạm vi; mục 6 sửa câu `.env`; mục 6.1 thêm ngân sách khám phá.
7. `requirement/requirement.md`: đường dẫn `/#/auth/login`; mục "Chưa rõ" trỏ câu trả lời Q10 → Q13, Q16. `CLAUDE.md`: số BUG trống tiếp theo BUG-04.

## Xử lý sau review
| # | Cách xử lý | Người sửa | Ngày |
|---|---|---|---|
| B1 | Thêm Q18 (blocking, đã trả lời) và TVP-024 (AC-5 × AC-6) (file: q-and-a.md; viewpoint.csv) | orchestrator | 2026-12-16 |
| B2 | Thêm TVP-026: đăng xuất, Back / `/#/account`, đăng nhập lại (file: viewpoint.csv) | orchestrator | 2026-12-16 |
| B3 | Mở rộng TVP-016: trang con đọc từ menu / route, ít nhất 1 trang có tham số (file: viewpoint.csv) | orchestrator | 2026-12-16 |
| B4 | Thêm ma trận tài khoản × trang × thao tác; admin ngoài phạm vi, thêm TVP-029 `out` (file: spec-review.md; viewpoint.csv) | orchestrator | 2026-12-16 |
| B5 | Ghi BUG-02, BUG-03: biến thể TVP-003, 004, 006 "chưa thử, kiểm ở bước chạy", không khẳng định kết quả; ghi cùng chỗ trong S-02 (file: known-issues.md; spec-review.md) | orchestrator | 2026-12-16 |
| B6 | Thêm TVP-025: biên lần sai thứ 4 sau khi khoá (file: viewpoint.csv) | orchestrator | 2026-12-16 |
| B7 | Thêm TVP-027 (email hoa / thường, khoảng trắng) và TVP-028 (Enter, Back rồi gửi lại) (file: viewpoint.csv) | orchestrator | 2026-12-16 |
| C1 | Q9 ghi người duyệt, ngày 2026-12-16; thêm `localhost:8091` vào mục 6 và dòng `Chốt HITL #0 (bổ sung 1)` (file: q-and-a.md; intake.md) | orchestrator | 2026-12-16 |
| C2 | Chuyển câu "Invalid email or password" sang Quan sát (O-13); Business Rules chỉ giữ rule từ requirement và Q10 → Q13, Q18 (file: spec-review.md) | orchestrator | 2026-12-16 |
| C3 | TVP-008, TVP-009 dùng customer2, nhóm `@lockout`, seed lại trước nhóm (file: viewpoint.csv) | orchestrator | 2026-12-16 |
| C4 | Sửa cột `source` theo danh sách việc (file: viewpoint.csv) | orchestrator | 2026-12-16 |
| C5 | Bỏ cụm lỗi thời ở Q12; O-05 ghi đã thay bằng O-07, O-08 (file: q-and-a.md; spec-review.md) | orchestrator | 2026-12-16 |
| C6 | Sửa dòng Q10 trong checklist: Q10 quyết oracle thông báo khoá và hành vi sau khoá (file: spec-review.md) | orchestrator | 2026-12-16 |
| C7 | Số BUG trống tiếp theo BUG-04; đường dẫn `/#/auth/login`, mục "Chưa rõ" trỏ Q10 → Q13, Q16 (file: CLAUDE.md; requirement/requirement.md) | orchestrator | 2026-12-16 |
| C8 | Thống nhất `.env` cục bộ không commit theo CLAUDE.md (file: docs/ke-hoach-kiem-thu.md) | orchestrator | 2026-12-16 |
| D1 | Chấp nhận hồi tố S-01, S-02; chốt 300 request mỗi phiên khám phá; ghi vào intake, kế hoạch và spec-review (file: intake.md; docs/ke-hoach-kiem-thu.md; spec-review.md) | orchestrator | 2026-12-16 |
| D2 | Thêm mục `## Bước 1 (HITL #1)` (Q9 → Q16, Q18); chuyển Q17 lên Tiếp nhận; thêm dòng Chốt HITL #1; sửa Tổng hợp (18 câu) (file: q-and-a.md) | orchestrator | 2026-12-16 |
| D3 | Mô tả BUG-03 theo AC-3, việc vẫn gửi request ghi ở cột bằng chứng; TVP-005 viết lại (file: known-issues.md; viewpoint.csv) | orchestrator | 2026-12-16 |
| D4 | Viết lại TVP-013, 014, 018, 019 theo Q11, Q14, Q16 (file: viewpoint.csv) | orchestrator | 2026-12-16 |
| D5 | BUG-02, BUG-03 đổi mức dự kiến thành Medium; BUG-01 giữ High; trạng thái "Xác nhận ở HITL #1, chờ bug-reporter" (file: known-issues.md) | orchestrator | 2026-12-16 |
| D6 | Ghi lệnh S-02: 9 `curl` ngoài guard (6 sai, 1 đúng, `{}`, `abc`), 83 + 1 + 66 qua Playwright; lần sau gọi API qua `guardRequest()` (file: spec-review.md) | orchestrator | 2026-12-16 |
| E1 | Chưa tạo `reviews/review-test-plan.md`; mục CK-PLAN của file này dùng làm review kế hoạch (Q15 đã duyệt có điều kiện, đã sửa 3 điểm) (file: q-and-a.md; docs/ke-hoach-kiem-thu.md) | orchestrator | 2026-12-16 |

## Kiểm lại lượt 2
Soát ngày 2026-12-16 (qa-reviewer), không có sha (chưa là repo git): đối chiếu từng dòng "Xử lý sau review" với bản hiện tại của các file, không gửi request tới hệ thống.

- **Kết luận lượt 2**: Đạt. 22/22 phát hiện (Lớn 8, Nhỏ 13, Nghi ngờ 1) đã sửa đúng đề xuất; câu trả lời Q9 → Q16, Q18 khớp nguyên văn bảng quyết định HITL #1.
- **Máy kiểm**: `npm run check:docs -- toolshop-login-screen` 0 ERROR, 0 WARN (kiểm theo bước 2).

| # | Kết quả | Bằng chứng (bản hiện tại) |
|---|---|---|
| B1 | Đã sửa | q-and-a.md Q18 (Answered, nguyên văn bảng); viewpoint.csv TVP-024 |
| B2 | Đã sửa | viewpoint.csv TVP-026 |
| B3 | Đã sửa | viewpoint.csv TVP-016 (menu / route, ≥1 trang có tham số) |
| B4 | Đã sửa | spec-review.md mục "Ma trận tài khoản × trang × thao tác"; TVP-029 `out` |
| B5 | Đã sửa | known-issues.md BUG-02, BUG-03 ghi "Chưa thử, kiểm ở bước chạy"; spec-review.md đoạn "Biến thể chưa thử" |
| B6 | Đã sửa | viewpoint.csv TVP-025 |
| B7 | Đã sửa | viewpoint.csv TVP-027, TVP-028 |
| C1 | Đã sửa | q-and-a.md Q9 có người duyệt, ngày; intake.md dòng `Chốt HITL #0 (bổ sung 1)` và mục 6 có `localhost:8091` |
| C2 | Đã sửa | spec-review.md Business Rules chỉ còn rule từ requirement, Q10 → Q13, Q18; câu hành vi hiện tại thành O-13 |
| C3 | Đã sửa | viewpoint.csv TVP-008, TVP-009 dùng customer2, nhóm `@lockout` |
| C4 | Đã sửa | cột `source` TVP-001 → 014 khớp danh sách việc từng dòng |
| C5 | Đã sửa | Q12 Context không còn "chưa quan sát được vì Q9"; O-05 ghi "Đã thay bằng O-07, O-08" |
| C6 | Đã sửa | spec-review.md mục Review checklist, dòng câu hỏi blocking |
| C7 | Đã sửa | CLAUDE.md "Số `BUG-xx` trống tiếp theo: BUG-04"; requirement.md `/#/auth/login`, mục "Chưa rõ" trỏ Q10 → Q13, Q16, Q18 |
| C8 | Đã sửa | docs/ke-hoach-kiem-thu.md mục 6: `.env` cục bộ không commit theo CLAUDE.md |
| D1 | Đã sửa | intake.md mục 6 (ngân sách khám phá 300 mỗi phiên); kế hoạch mục 6.1; spec-review.md dòng số request |
| D2 | Đã sửa | q-and-a.md có mục "Bước 1 (HITL #1)" tách blocking / non-blocking; Q17 ở "Tiếp nhận"; dòng Chốt HITL #1; Tổng hợp tự đếm lại 21 câu, Answered 18, Open 3 |
| D3 | Đã sửa | known-issues.md BUG-03 theo AC-3, "request vẫn gửi" ở cột bằng chứng; TVP-005 viết lại |
| D4 | Đã sửa | TVP-013, 014, 018, 019 có oracle theo Q11, Q14, Q16 |
| D5 | Đã sửa | known-issues.md BUG-02, BUG-03 Medium; BUG-01 High; trạng thái "Xác nhận ở HITL #1, chờ bug-reporter" |
| D6 | Đã sửa | spec-review.md "Lệnh đã chạy và cách đếm request của S-02": 9 `curl` + 1 fixture + 149 từ trang = 159 |
| E1 | Đã xử lý | kế hoạch mục 4, 6, 6.1 đã sửa 3 điểm điều kiện của Q15; không tạo file review kế hoạch riêng |

Ghi chú mới khi soát lượt 2 (không mở lại phát hiện cũ, chuyển sang `review-test-impl.md`):
- spec-review.md đoạn lệnh S-02 ghi `curl` chạy "sau `php artisan migrate:fresh --seed`" mà không ghi ai chạy lệnh seed; Q6 chốt "người dùng chạy lệnh seed" (review-test-impl S2).
- docs/ke-hoach-kiem-thu.md mục 5 "Lịch chạy" (một lần mỗi lần seed) và mục 7 "Tiêu chí tạm dừng" (seed lại giữa lần chạy) mâu thuẫn với thứ tự seed của bước 2 (review-test-impl L2).
