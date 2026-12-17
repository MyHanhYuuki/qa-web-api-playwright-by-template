# Review: final, toolshop-login-screen

Biên bản review cuối của feature toolshop-login-screen trước khi commit và đưa lên repo public, gồm hai góc nhìn: QA lead (đúng và truy vết được) và PM (đủ và trình bày được).

- **Ngày · Reviewer**: 2026-12-17 · qa-reviewer (vai QA lead và vai PM)
- **Phiên bản soát**: `85e6a2c` cộng thay đổi chưa commit trong cây làm việc (`git diff 85e6a2c` và các file chưa theo dõi)
- **Kết luận**: QA lead: Cần sửa · PM: Cần sửa
- **Số phát hiện**: Nghiêm trọng 0, Lớn 4, Nhỏ 13, Nghi ngờ 0 (một phát hiện Nhỏ ghi rõ phần chưa kiểm chứng)
- **Phạm vi · Nguồn đối chiếu**: README.md, `docs/*.md` (trừ `docs/qa-kit`, `docs/input`), `qa-runs/toolshop-login-screen/*.md`, `run-results/*.json`, `evidence/`, thay đổi code trong `tests/` từ `85e6a2c`; `.claude/agents/qa-reviewer.md` mục 5 (CK-DEF, CK-FINAL)

Kết luận QA lead là Cần sửa: số liệu và kết quả chạy khớp nhau, oracle không bị nới, nhưng lệnh seed trong code khác lệnh cố định đã được duyệt ở HITL, và bug report ghi AC-6 đạt trong khi RTM tính AC-6 chưa đạt. Kết luận PM là Cần sửa: sản phẩm bàn giao gần đủ, nhưng ba lần duyệt do agent thực hiện thay chủ đồ án chưa có dòng chủ đồ án xem lại, và nhật ký dùng AI chưa ghi các sai sót của AI đã được ghi ở file khác.

## Phạm vi và cách kiểm

- Máy kiểm: `npm run typecheck` 0 lỗi; `npm run lint` 0 lỗi; `npm run test:unit` 15/15 passed; `npm run check:docs` 0 ERROR, 9 WARN (8 cảnh báo trình bày ở `docs/input/us-login.md`, tài liệu đầu vào giữ nguyên bản; 1 cảnh báo TC-015 `semi-auto` có test, đã giải thích ở `triage.md` mục "Chạy tay"); `npm run check:docs -- toolshop-login-screen` 0 ERROR, 1 WARN (TC-015 như trên).
- `npx playwright test --list`: 35 test (20 chromium gồm 19 TC và `seed.spec.ts`; 15 unit).
- `npm run rtm`: AC 1/7 đạt, TC 11/19 Passed, 4 bug mở; không báo kết quả cũ (`code_hash`, `spec_hashes` của lần chạy khớp code hiện tại). Lệnh này sinh lại `rtm.md` và `rtm-report.html` từ cùng dữ liệu vào; hai file chưa theo dõi nên không có bản trước để so.
- Tự đếm lại từ `run-results/*.json`: lần chạy chính thức `run-20261217-161051` (15 test) và `run-20261217-161109` (4 test) cùng `code_hash` `634632cc91fd`. Passed theo TC: TC-001 → 005, 007, 008, 014 → 017 = 11. Failed do bug đã biết (`test.fail()`, fail đúng dự kiến): TC-006, 009 → 013, 018, 019 = 8. Lần chạy evidence `161134`, `161154` cho cùng kết quả từng TC. Nội dung lỗi trong JSON khớp mục "Error" của `triage.md` và mục "Tần suất" của `defects.md`.
- Khoảng Wilson 95 % ở `triage.md` mục "Tần suất" tính lại: 2/2 cho 0,34 – 1,00; 0/2 cho 0,00 – 0,66. Đúng.
- Đọc toàn bộ `git diff 85e6a2c -- tests/`, `tests/data/routes.ts`, `tests/repro/toolshop-login-screen.repro.ts`, `tests/repro/repro-kit.ts` (phần guard), `tests/fixtures/index.ts` (`newContext`), `tests/utils/seed.ts`.
- Quét riêng tư trên 66 file văn bản sẽ commit (`git diff 85e6a2c --name-only` và file chưa theo dõi, bỏ ảnh và video).
- Không chạy test trình duyệt; không mở file `.env*`.

## Checklist

| Mã | Kết quả | Bằng chứng |
|---|---|---|
| CK-DEF-01 | Đạt | Mỗi bug có điều kiện trước, bước đánh số, dữ liệu cụ thể (`defects.md` BUG-01 → BUG-04) |
| CK-DEF-02 | Không đạt | Mong đợi trích AC, Q10, Q12, Q18, Q20, Q23 đúng; nhưng `defects.md:85` ghi "AC-6 đạt", mâu thuẫn RTM (phát hiện L2) |
| CK-DEF-03 | Đạt | Severity khớp quyết định HITL #3 (`triage.md` mục "Quyết định HITL #3"); priority có lý do theo bảng ở `docs/ke-hoach-kiem-thu.md` mục 5.1, không chép từ severity (BUG-01 High → P2) |
| CK-DEF-04 | Đạt | Cả bốn tiêu đề dạng `[Đăng nhập] hành vi sai` |
| CK-DEF-05 | Đạt, có ghi chú | Môi trường, tần suất, TC, AC, link evidence mở được (máy kiểm mục 2 sạch). Tần suất trích cặp lần chạy đầu, không phải cặp cuối (N1) |
| CK-DEF-06 | Đạt | Mỗi bug có bảng biến thể; tái hiện độc lập bằng script riêng, ảnh ở `manual/`, tách khỏi ảnh tự động |
| CK-DEF-07 | Đạt, có ghi chú | Mọi AC có TC (7/7); số liệu RTM khớp lần chạy chính thức cuối; RTM không có mục "Lỗi". Cảnh báo 15 so với 18 của RTM đã giải thích ở `triage.md:56` |
| CK-DEF-08 | Đạt | TC-006 giữ tag `@BUG-04`, `gateThenFail`; kiểm đột biến cổng đã làm (`review-script-gen.md` N10); máy kiểm code 0 lỗi |
| CK-FINAL-01 | Không đạt | Nhóm 1 "Mọi bug mở có test bắt" chưa đạt với BUG-05 và chưa ghi ngoại lệ (N4); nhóm 2 "không còn bug High mở" chưa đạt (BUG-01) mà README chưa nêu (N11) |
| CK-FINAL-02 | Đạt | 19 TC, 11 Passed, 8 Failed, 4 bug, AC 1/7 khớp giữa `test-cases.csv`, `triage.md`, `defects.md`, `rtm.md`, `known-issues.md`, README |
| CK-FINAL-03 | Đạt | Link tương đối sạch (máy kiểm mục 2); quét riêng tư sạch (mục "Quét riêng tư") |
| CK-FINAL-04 | Đạt, có ghi chú | Dùng được làm mẫu sau khi sửa các phát hiện Lớn |
| C-48 (không nới oracle) | Đạt | `AccountPage.signOut()` chỉ chờ bước thao tác, không đổi assertion của TC-004; TC-005 kiểm đủ ba ý của expected (URL, form, không nội dung tài khoản), thêm kiểm menu người dùng và chi tiết hoá đơn, chặt hơn CSV |
| C-49 (báo x/N) | Đạt | `triage.md` mục "Tần suất": x/N, mẫu số định nghĩa rõ, có khoảng tin cậy |

## A. Phát hiện mới

| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| L1 | Lệnh seed trong code khác lệnh cố định chủ đồ án đã duyệt. Q22 và Chốt HITL #0 (bổ sung 2) duyệt nguyên văn `docker exec pst-laravel-api-1 php artisan migrate:fresh --seed --force`; code và mọi lần chạy chính thức dùng `docker --context default exec ...`. Thay đổi làm lệnh an toàn hơn (theo đề xuất N3 của review script-gen) nhưng chưa có dòng ghi nhận ở biên bản duyệt, và README hướng dẫn người đọc bằng lệnh cũ | `tests/utils/seed.ts:10`; `q-and-a.md:68` (Q22); `intake.md:17-19`; `README.md:94`; annotation `seed` của TC-016, TC-019 trong `run-20261217-161109.json` | Lớn | Thêm vào `intake.md` mục "Quyết định bổ sung ở HITL #0" một dòng: lệnh cố định đổi thành `docker --context default exec ...` ngày 2026-12-17 theo review script-gen N3, lý do (khoá đích về daemon cục bộ), người duyệt. Ghi cùng nội dung ở cột "Ảnh hưởng" của Q22. Sửa `README.md:94` sang lệnh mới và nêu hai điều kiện: container tên `pst-laravel-api-1`, Docker context `default` là daemon cục bộ |
| L2 | Bug report ghi AC-6 đạt, trong khi RTM, triage và README tính AC-6 (và AC-7) chưa đạt do BUG-01, vì TC-018 nối cả AC-5, AC-6, AC-7. Người đọc đối chiếu sẽ thấy "AC 1/7" và "AC-6 đạt" mâu thuẫn | `defects.md:85` ("AC-6 đạt"); `rtm.md:31-32`; `README.md:57` | Lớn | Sửa `defects.md:85` thành: phản hồi cho email không tồn tại giống hệt `customer2` ở cả 4 lần, đúng phần AC-6 kiểm được khi chưa có khoá; AC-6 và AC-7 vẫn tính chưa đạt vì phản hồi và thông báo lúc khoá chưa kiểm được khi BUG-01 còn. Thêm một câu cùng ý dưới bảng "Kết quả" của README |
| N3 | Thời gian tối đa của TC-005 tính sai: comment ghi "4 soft checks × 2 s" nhưng mỗi đường dẫn có 8 assertion soft và không đặt timeout riêng, nên mỗi assertion chờ theo timeout mặc định của `expect` (5 s). Khi kiểm soát truy cập hỏng ở mọi đường dẫn, mỗi đường dẫn mất khoảng 40 s, test hết giờ 90 s sau khoảng 2 đường dẫn và không báo các đường dẫn còn lại. Không ảnh hưởng kết quả hiện tại (Passed) | `tests/specs/toolshop-login-screen.spec.ts:182` (TC-005, `test.setTimeout(90_000)`) và các `expect.soft` ngay sau | Nhỏ | Đặt `{ timeout: 2_000 }` cho các `expect.soft` của TC-005 như comment đã giả định, hoặc tăng `test.setTimeout` theo số đúng (6 × (3 s + 8 × 5 s) + 30 %, khoảng 340 s) và sửa comment |
| N5 | Nguyên nhân TC-004 đỏ 2/8 lần (phát hiện L3 của review script-gen) chưa được xác định: chẩn đoán 8/8 xanh, cách sửa là chờ menu người dùng tối đa 15 s. Menu này chính là chỗ hiện "User Data not found" (BUG-05). Chưa kiểm chứng: khi nhiều phiên đăng nhập cùng lúc, việc tải dữ liệu người dùng có chậm hoặc lỗi hay không. Đây không phải nới oracle (đăng xuất là bước thao tác), nhưng là chỗ có thể che một triệu chứng của sản phẩm | `tests/pages/AccountPage.ts:32-40`; `triage.md:83`; `review-script-gen.md` mục "Xử lý sau review lượt 2", dòng L3; `q-and-a.md:88` (Q24) | Nhỏ | Ghi vào `triage.md` mục "Lỗi code test đã sửa": nguyên nhân chưa xác định, liên quan có thể với BUG-05. Khi viết report BUG-05, đo thời gian và mã phản hồi của lần tải dữ liệu người dùng khi chạy song song, rồi kết luận |

## B. Thiếu sót

| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| L3 | Ba lần duyệt do QA lead và PM (agent) thực hiện theo ủy quyền ghi "chủ đồ án xem lại sau", nhưng không file nào ghi việc xem lại đã làm hay chưa. Repo public sẽ cho thấy HITL #1, HITL #2 và bổ sung 1 của HITL #0 do agent tự duyệt | `intake.md:13`; `q-and-a.md:6-7`; `docs/ke-hoach-kiem-thu.md:6`, `:156-157` | Lớn | Chủ đồ án xem lại ba lần duyệt này, rồi ghi ở từng chỗ một dòng "Chủ đồ án xem lại <ngày>: giữ nguyên" (hoặc nội dung đổi). Nếu chưa xem lại, ghi rõ là việc còn mở ở README mục "Kết quả" |
| L4 | Nhật ký dùng AI chỉ có 1 mục (dựng đồ án ngày 2026-12-15), trong khi các file khác đã ghi nhiều sai sót của AI và cách người kiểm soát: orchestrator tự chạy seed 3 lần trước khi được phép (`intake.md:19`); phiên S-01 khoảng 930 request trước khi có ngân sách; TC-006 bản đầu xanh giả, phát hiện ở review (`q-and-a.md` Q23); lần thăm dò TC-005 khoảng 450 request, vượt ngân sách. README giới thiệu file này là "Nhật ký dùng AI", nên người đọc sẽ thấy nhật ký thiếu | `docs/ai-log.md:6`, `:12`; `intake.md:19`, `:81`, `:83`; `triage.md:181` | Lớn | Thêm vào `docs/ai-log.md` mỗi sự việc trên một dòng (ngày, việc, sai sót, người kiểm soát thế nào, file ghi chi tiết); cập nhật dòng "Số mục" |
| N4 | BUG-05 đã duyệt (Low) nhưng chưa có TC bắt, chưa có dòng trong bảng `known-issues.md` và chưa có report. Tiêu chí kết thúc nhóm 1 "Mọi bug mở có test bắt" vì vậy chưa đạt, mà chưa có dòng ghi đây là ngoại lệ đã được chấp nhận | `known-issues.md:31`; `q-and-a.md:88`; `docs/ke-hoach-kiem-thu.md:123` | Nhỏ | Ghi ở `triage.md` (mục "Sai lệch so với kế hoạch") và README: BUG-05 hoãn sang đợt sau theo quyết định Q24, tiêu chí "mọi bug mở có test bắt" chưa áp dụng cho BUG-05 trong đợt này |
| N7 | Sai lệch ngân sách của lần thăm dò TC-005 (khoảng 450 request so với 300) đã ghi trung thực, nhưng chưa có quyết định của chủ đồ án (chấp nhận hồi tố hay không), khác với S-01 và S-02 | `intake.md:83`; `triage.md:181` | Nhỏ | Ghi quyết định của chủ đồ án vào cột "Xử lý" của `intake.md:83`, dạng giống dòng S-01 |
| N11 | README chưa nêu trạng thái tiêu chí kết thúc: nhóm 2 "không còn bug Critical / High mở" chưa đạt vì BUG-01 High; không có báo cáo hoàn tất nên khuyến nghị phát hành chưa có ở đâu | `docs/ke-hoach-kiem-thu.md:127-130`; `README.md:46-68` | Nhỏ | Thêm vào README mục "Kết quả" hai dòng: tiêu chí kết thúc nhóm 1 đạt (trừ BUG-05, N4); nhóm 2 chưa đạt do BUG-01 High mở, chưa có báo cáo hoàn tất |
| N12 | README không nêu điều kiện riêng của nhóm `@lockout`: container tên `pst-laravel-api-1` trên Docker context `default`; không có lệnh docker thì nhóm bị bỏ qua kèm lý do. Người dựng Toolshop với tên dự án Docker Compose khác sẽ gặp lỗi seed | `README.md:72-94`; `tests/utils/seed.ts:10`, `:61` | Nhỏ | Thêm vào bước 1 hoặc bước 4 của README một dòng về tên container và context, và cách kiểm (`docker --context default ps`) |

## C. Không nhất quán giữa các file

| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| N1 | Tần suất trong `defects.md` trích cặp lần chạy đầu (`152503`, `152540`, `code_hash` `f2097f919abf`), còn `triage.md` trích cặp cuối (`161051`, `161109`). Cả hai đều 2/2, nhưng báo cáo bug không cho biết bug lặp lại ở cả hai phiên bản code | `defects.md:52`, `:137`, `:213`, `:288`; `triage.md:74-79` | Nhỏ | Ở từng dòng "Tự động", ghi thêm cặp lần chạy cuối, ví dụ "2/2 lần ở mỗi phiên bản code test (4 lần chạy)" kèm link `run-20261217-161051` / `161109` |
| N2 | Phiên bản code test ghi không đủ: file kết quả ghi `commit: 85e6a2c`, nhưng mọi lần chạy chính thức đều chạy trên thay đổi chưa commit (`signOut`, seed `--context default`, TC-005). `triage.md:19` chỉ nêu TC-005; `defects.md:24` chỉ ghi `85e6a2c` | `run-20261217-152540.json` (annotation seed đã có `--context default`); `triage.md:19`; `defects.md:24` | Nhỏ | Sau khi commit, ghi sha mới cạnh `code_hash` `634632cc91fd` ở `triage.md:19` và `defects.md:24`, kèm câu: lần chạy dùng code của commit này (trước khi commit), `code_hash` khớp |
| N6 | Câu trả lời Q5 ghi "300 request mỗi lần chạy chính thức", trái với Chốt HITL #0 bổ sung 1 và 3 (300 mỗi phiên khám phá, lần chạy chính thức không giới hạn). Q6 có ghi chú bổ sung, Q5 thì không | `q-and-a.md:35`; `intake.md:13-22` | Nhỏ | Thêm vào câu trả lời Q5: "Sửa sau: ngân sách áp dụng cho phiên khám phá; lần chạy chính thức không giới hạn (Chốt HITL #0 bổ sung 1, 3)" |
| N13 | `intake.md` dẫn nguồn "AGENTS.md mục 2", nhưng repo không có file `AGENTS.md` | `intake.md:42` | Nhỏ | Đổi nguồn sang `docs/qa-kit/pipeline-web-api-playwright.md` (hoặc file thật nêu topic), hoặc bỏ phần đó |

## D. Sai chuẩn tài liệu

| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| N8 | `defects.md` dùng mã nội bộ không giải thích ở lần dùng đầu: O-xx, S-xx, TVP-xxx, TD-xx, PW-xx, Q-xx. `q-and-a.md` đã có mục "Quy ước" giải thích các mã này | `defects.md:22`, `:49`, `:54` | Nhỏ | Thêm một mục ngắn "Mã tham chiếu" sau khối mở đầu của `defects.md`, chép ý từ `q-and-a.md` mục "Quy ước" |
| N9 | Thiếu mục "Lịch sử thay đổi" ở các file đã sửa hoặc tạo mới trong đợt này: `README.md`, `docs/ai-log.md`, `requirement/requirement.md` | Đếm `## Lịch sử thay đổi`: 0 ở ba file trên | Nhỏ | Thêm mục "Lịch sử thay đổi" với dòng 2026-12-17 cho từng file |
| N10 | Kế hoạch test vẫn ghi "Phiên bản 1.0 · 2026-12-15" dù đã sửa nội dung ngày 2026-12-16 (điều kiện Q15) và 2026-12-17 (ngân sách, tiêu chí) | `docs/ke-hoach-kiem-thu.md:5`, `:186-190` | Nhỏ | Nâng phiên bản (vd 1.1 cho bản sửa theo Q15, 1.2 cho bản 2026-12-17) và ghi số phiên bản vào bảng "Lịch sử thay đổi" |

## E. Đề xuất quy trình

- Khi một lệnh đã được duyệt nguyên văn ở HITL bị đổi (dù để an toàn hơn), ghi lại ở biên bản duyệt cùng lúc với sửa code (bài học từ L1).
- Khi chủ đồ án ủy quyền cổng duyệt cho agent, đặt hạn và chỗ ghi việc "xem lại sau", để không thành mục mở không ai theo dõi (bài học từ L3).

## Quét riêng tư

Phạm vi: 66 file văn bản sẽ commit (thay đổi từ `85e6a2c` và file chưa theo dõi, gồm `run-results/*.json`, `rtm-report.html`, README của `evidence/`); không quét ảnh và video.

| Mục | Kết quả |
|---|---|
| Mật khẩu demo của Toolshop | Không xuất hiện. Mật khẩu chỉ qua biến `TOOLSHOP_CUSTOMER_PASSWORD`; mật khẩu sai là chuỗi giả (`repro-wrong-pass`, `wrong-` + ngẫu nhiên) |
| Tên máy, tên người dùng Windows, đường dẫn cục bộ | Không có |
| Token, khoá API | Không có. Token giả `fake-token-qa`, `fake-token-repro` là dữ liệu test |
| Email | Chỉ tài khoản demo `customer2@practicesoftwaretesting.com` và email giả `@example.com` |
| Tên người | Không có tên người thật. Tên tài khoản GitHub công khai của chủ repo xuất hiện ở `CLAUDE.md:43` và `q-and-a.md` Q17 với vai tác giả commit; đây là tên sẽ hiện ở lịch sử commit public, không phải thông tin riêng |

## Việc cần làm trước khi commit và push (xếp theo mức độ)

1. Lớn: L1 (ghi nhận lệnh seed mới ở biên bản duyệt, sửa README), L2 (sửa "AC-6 đạt" ở `defects.md`), L3 (chủ đồ án xem lại ba lần duyệt ủy quyền), L4 (bổ sung nhật ký dùng AI).
2. Nhỏ, nên sửa cùng lượt vì rẻ: N1, N2, N4, N6, N7, N11, N12, N13.
3. Nhỏ, sửa sau được: N3, N5, N8, N9, N10.

## Xử lý sau review

| # | Mức | Cách xử lý | Người xử lý | Kết quả tự kiểm |
|---|---|---|---|---|
| L1 | Lớn | Chủ đồ án duyệt lệnh seed mới `docker --context default exec …` (intake.md, Chốt HITL #0 bổ sung 4); README ghi đúng lệnh mới | orchestrator | README và seed.ts cùng lệnh |
| L2 | Lớn | `defects.md`: bỏ "AC-6 đạt", ghi AC-5, AC-6, AC-7 chưa đạt vì TC-018 fail do BUG-01; README mục "Kết quả" thêm đoạn nêu AC đạt (chỉ AC-4) và lý do các AC còn lại | doc-writer | `check:docs` 0 ERROR; khớp `rtm.md` |
| L3 | Lớn | Chủ đồ án xác nhận HITL #0 bổ sung 1, HITL #1, HITL #2 ngày 2026-12-17; ghi ở intake.md, q-and-a.md, ke-hoach-kiem-thu.md | orchestrator | Không còn chữ "xem lại sau" |
| L4 | Lớn | `docs/ai-log.md`: thêm mục #2 → #6 (S-01, seed 3 lần ở S-02, TC-006 xanh giả, regex `/valid email/`, thăm dò TC-005); cập nhật "Số mục" | doc-writer | Số liệu đối chiếu `intake.md`, `review-script-gen.md`, `triage.md`; `check:docs` 0 ERROR |
| N1 | Nhỏ | `defects.md`: dòng "Tần suất" của 4 bug trích cặp `161051` / `161109` và evidence `161134` / `161154` là hiện tại; cặp `1525xx` ghi là lần xuất hiện bổ sung | doc-writer | Đối chiếu từng TC với JSON của 4 lần chạy; `check:docs` 0 ERROR |
| N2 | Nhỏ | Ghi commit `4eca758` cạnh `code_hash` `634632cc91fd` ở triage.md và defects.md | orchestrator | `check:docs` 0 ERROR |
| N3 | Nhỏ | `triage.md`: thêm mục "Giới hạn đã biết của code test"; sửa code cùng đợt BUG-05, chưa đổi code để các lần chạy chính thức vẫn khớp `code_hash` | doc-writer | `check:docs` 0 ERROR |
| N4 | Nhỏ | `known-issues.md` (mục "Ghi chú", dạng văn xuôi) và `docs/ke-hoach-kiem-thu.md` (tiêu chí nhóm 1): ghi ngoại lệ BUG-05; README nhắc lại | doc-writer | `check:docs` 0 ERROR (kiểm mã BUG-xx đạt) |
| N5 | Nhỏ | `triage.md`: ghi nguyên nhân TC-004 đỏ 2/8 chưa xác định, thời gian chờ 15 giây có thể che triệu chứng BUG-05, việc theo dõi ở đợt BUG-05 | doc-writer | `check:docs` 0 ERROR |
| N6 | Nhỏ | `q-and-a.md`: giữ nguyên câu trả lời Q5, thêm ghi chú trong cùng ô: quy tắc ngân sách đã được thay bằng Chốt HITL #0 bổ sung 1 và 3 | doc-writer | `check:docs` 0 ERROR |
| N7 | Nhỏ | Chủ đồ án chấp nhận hồi tố lần thăm dò TC-005 (bổ sung 4); ghi ở intake.md mục 6 và triage.md | orchestrator | `check:docs` 0 ERROR |
| N8 | Nhỏ | `defects.md`: thêm mục "Mã tham chiếu" giải thích AC, O, S, TVP, TC, TD, MSG, Q, PW | doc-writer | `check:docs` 0 ERROR |
| N9 | Nhỏ | Thêm mục "Lịch sử thay đổi" vào `README.md`, `docs/ai-log.md`, `requirement/requirement.md` | doc-writer | `check:docs` 0 ERROR |
| N10 | Nhỏ | `docs/ke-hoach-kiem-thu.md`: phiên bản 1.2 · 2026-12-17; bảng lịch sử ghi bản 1.0, 1.1, 1.2 | doc-writer | `check:docs` 0 ERROR |
| N11 | Nhỏ | README mục "Kết quả": nêu trạng thái tiêu chí kết thúc (chưa đạt toàn bộ: BUG-01 High mở, chưa có báo cáo hoàn tất; feature mở cùng bug đã biết vì mục đích kiểm tra mẫu), trỏ tới `triage.md` | doc-writer | `check:docs` 0 ERROR |
| N12 | Nhỏ | README bước 4: nêu điều kiện của `@lockout` (container `pst-laravel-api-1`, Docker context `default`, dự án Compose `pst`, cách kiểm) | doc-writer | `check:docs` 0 ERROR |
| N13 | Nhỏ | `intake.md`: đổi nguồn "AGENTS.md mục 2" sang `docs/qa-kit/kickoff-checklist-core.md` (CK-KICKOFF-01) | doc-writer | `check:docs` 0 ERROR; file được dẫn tồn tại |

## Kiểm lại lượt 2

- **Ngày · Reviewer**: 2026-12-17 · qa-reviewer (vai QA lead và vai PM)
- **Phạm vi**: chỉ kiểm từng dòng của bảng "Xử lý sau review" và chỗ sửa có gây vấn đề mới không; không soát lại toàn bộ đồ án.
- **Máy kiểm**: `npm run check:docs -- toolshop-login-screen` 0 ERROR, 1 WARN (TC-015, như lượt 1); `npm run check:docs` 0 ERROR, 9 WARN (như lượt 1); `npm run rtm -- toolshop-login-screen`: AC 1/7, TC 11/19 Passed, 4 bug mở, không báo kết quả cũ (`code_hash` `634632cc91fd` vẫn khớp); `SEED_ARGS` ở `tests/utils/seed.ts:10` trùng nguyên văn lệnh ở `README.md`, `intake.md` (bổ sung 4) và `CLAUDE.md:35`; quét riêng tư các file đã sửa: không có tên người dùng máy, đường dẫn cục bộ, mật khẩu demo.

| # | Kết quả kiểm lại | Bằng chứng |
|---|---|---|
| L1 | Đã xử lý | `intake.md` Chốt HITL #0 (bổ sung 4) do chủ đồ án duyệt; `README.md` bước 4 và `CLAUDE.md:35` dùng lệnh mới, trùng `SEED_ARGS` |
| L2 | Đã xử lý | `defects.md:97` ghi AC-5, AC-6, AC-7 chưa đạt; README mục "Kết quả" nêu chỉ AC-4 đạt; khớp RTM |
| L3 | Đã xử lý | Dòng "chủ đồ án xem lại và xác nhận 2026-12-17" ở `intake.md` (bổ sung 1, 4), `q-and-a.md:6-7`, `docs/ke-hoach-kiem-thu.md:6`, `:156-157`; không còn chữ "xem lại sau" |
| L4 | Đã xử lý | `docs/ai-log.md` mục #1 → #6, "Số mục: 6"; số liệu khớp `intake.md` mục 6 và `triage.md` |
| N1 | Đã xử lý | Dòng "Tần suất" của 4 bug trích cặp `161051` / `161109` và evidence `161134` / `161154`; cặp `1525xx` là lần xuất hiện bổ sung |
| N2 | Để sau commit, đúng như bảng | – |
| N3 | Ghi là giới hạn đã biết, code chưa đổi | `triage.md` mục "Giới hạn đã biết của code test"; `code_hash` không đổi |
| N4 | Đã xử lý | `known-issues.md:32`, `docs/ke-hoach-kiem-thu.md:123`, README mục "Kết quả" |
| N5 | Đã xử lý | `triage.md:85-89` |
| N6 | Đã xử lý | `q-and-a.md:35` có ghi chú sau trong cùng ô |
| N7 | Đã xử lý | `intake.md:25`, `:87`; `triage.md:196` |
| N8 | Đã xử lý | `defects.md` mục "Mã tham chiếu" |
| N9 | Đã xử lý | Mục "Lịch sử thay đổi" có ở `README.md`, `docs/ai-log.md`, `requirement/requirement.md` |
| N10 | Đã xử lý | `docs/ke-hoach-kiem-thu.md` bản 1.2, bảng lịch sử ghi 1.0, 1.1, 1.2 |
| N11 | Đã xử lý | README mục "Kết quả", đoạn "Tiêu chí kết thúc" |
| N12 | Đã xử lý | README bước 4: container, dự án Compose, context `default`, cách kiểm |
| N13 | Đã xử lý | `intake.md:46` dẫn `docs/qa-kit/kickoff-checklist-core.md` (CK-KICKOFF-01), file và mã tồn tại |

**Phát hiện còn lại**

| # | Vấn đề | Bằng chứng | Mức | Đề xuất |
|---|---|---|---|---|
| R1 | Khối mở đầu của `intake.md` còn ghi "Chốt bổ sung: ba lần, cùng ngày 2026-12-16", trong khi nay có bốn lần (bổ sung 4 ngày 2026-12-17). Phát sinh từ lần sửa L1, L3, N7 | `intake.md:9` | Nhỏ | Sửa thành "bốn lần: ba lần ngày 2026-12-16, một lần ngày 2026-12-17" |
| R2 | Mục "Lịch sử thay đổi" của `intake.md` chưa có dòng cho Chốt HITL #0 (bổ sung 4) | `intake.md:143` | Nhỏ | Thêm vào dòng 2026-12-17: chốt bổ sung 4 (lệnh seed mới, chấp nhận hồi tố lần thăm dò TC-005, xác nhận các lần duyệt ủy quyền) |
| R3 | Câu trả lời Q22 vẫn trích lệnh seed cũ `docker exec ...` mà không trỏ tới bổ sung 4; lượt 1 (L1) đề xuất ghi ở cột "Ảnh hưởng" của Q22, bảng xử lý không nhắc. Người đọc phiếu hỏi đáp riêng lẻ sẽ thấy lệnh khác code | `q-and-a.md:68` | Nhỏ | Thêm ghi chú sau trong cùng ô như cách đã làm ở Q5: "Lệnh đổi thành `docker --context default exec ...` ở Chốt HITL #0 (bổ sung 4), 2026-12-17" |

- **Kết luận QA lead**: Đạt. Mọi phát hiện Lớn đã xử lý và kiểm chứng được; số liệu, RTM và `code_hash` khớp; lệnh seed trong code trùng lệnh đã duyệt. R1 → R3 là Nhỏ, nên sửa cùng lượt trước commit vì rẻ.
- **Kết luận PM**: Đạt. Sản phẩm bàn giao đủ, các lần duyệt ủy quyền đã được chủ đồ án xác nhận, nhật ký dùng AI đầy đủ, README nêu đúng trạng thái tiêu chí kết thúc. R1 → R3 không chặn commit; N2 làm ngay sau commit.
