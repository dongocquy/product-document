# Phần mềm quản trị nên theo kịp ai: doanh nghiệp hay nhà cung cấp?

Sách trắng về cách tiếp cận metadata trong phần mềm quản trị doanh nghiệp Việt Nam, viết cho giai đoạn 2026-2028.

Phiên bản: 1.0 · Ngày: .............. · Tác giả: ......................................

---

## Tóm tắt

Ba việc đang xảy ra cùng lúc ở các doanh nghiệp vừa và nhỏ Việt Nam: nghiệp vụ đổi nhanh hơn chu kỳ phát hành phần mềm, chính sách kế toán thay đổi theo thông tư, và đội ngũ bắt đầu dùng công cụ AI để làm việc hằng ngày.

Sách trắng này lập luận rằng phần mềm quản trị nên đặt định nghĩa nghiệp vụ vào dữ liệu cấu hình thay vì mã nguồn, để một thay đổi nhỏ không phải chờ một dự án. VibeERP là một hiện thực cụ thể của cách làm đó: 87 đối tượng và 28 báo cáo dựng trên cùng một cơ chế metadata, có Studio để người nghiệp vụ tự khai báo và MCP để AI Agent làm hộ.

Sách trắng cũng nói rõ giới hạn. Cách làm này không miễn phí: nó đòi quản trị schema, đòi kỷ luật đặt tên, và không giải quyết được bài toán hiệu năng thay cho thiết kế cơ sở dữ liệu.

---

## 1. Khoảng cách giữa nhịp nghiệp vụ và nhịp phát hành

Một doanh nghiệp 50 người thường có ba đến năm phần mềm: kế toán, bán hàng, nhân sự, kho, và Excel. Mỗi lần mở thêm chi nhánh, đổi chính sách giá, hay thêm một loại chứng từ, công việc rơi vào một trong ba tình huống:

1. Phần mềm làm được, nhưng phải chờ nhà cung cấp xếp lịch.
2. Phần mềm không làm được, nên nghiệp vụ chạy song song bằng Excel.
3. Phần mềm làm được nhưng tốn một dự án, chi phí lớn hơn giá trị việc cần làm.

Cả ba đều dẫn tới cùng một kết quả: dữ liệu tách khỏi quy trình, và báo cáo tháng phải ghép tay.

Phần lớn thay đổi này rất nhỏ về kỹ thuật: thêm một trường "mã dự án" vào đơn hàng, đổi cách tính chiết khấu, thêm một mẫu in. Cái tốn kém nằm ở quy trình phát hành. Mỗi thay đổi phải đi qua migration, giao diện, báo cáo, phân quyền và kiểm thử, nên nó bị đối xử như một dự án.

## 2. Vì sao phần mềm đóng gói chậm ở đúng chỗ này

Phần mềm truyền thống mã hóa nghiệp vụ thành ba lớp: bảng trong cơ sở dữ liệu, màn hình trong giao diện, và nhánh xử lý trong mã nguồn. Ba lớp này phải sửa đồng bộ. Muốn thêm một trường, lập trình viên phải viết migration, sửa form, sửa bảng danh sách, sửa báo cáo, sửa phân quyền, rồi kiểm thử lại toàn bộ.

Chi phí thật của một thay đổi nhỏ nằm ở số điểm chạm. Càng nhiều điểm chạm, càng nhiều rủi ro, càng cần một dự án để quản lý rủi ro đó.

Cách làm metadata đảo ngược quan hệ này. Định nghĩa nghiệp vụ trở thành dữ liệu. Bảng, màn hình, API, quy tắc và phân quyền đều sinh ra từ cùng một bản định nghĩa, nên chỉ có một điểm chạm.

## 3. Metadata là gì trong thực tế vận hành

Nói "metadata-driven" dễ thành khẩu hiệu. Cần cụ thể hóa bằng những gì hệ thống làm được sau khi một đối tượng được khai báo.

Trong VibeERP, một đối tượng khai báo bằng JSON Schema gồm tên, các trường, kiểu dữ liệu, quan hệ, công thức và quy tắc. Từ bản khai báo đó, hệ thống làm sáu việc:

| Việc | Cơ chế |
| --- | --- |
| Tạo bảng và cột | Migrator sinh DDL, chạy được cả PostgreSQL và SQLite |
| Mở API CRUD | Query Builder dựng truy vấn có whitelist bảng, cột; giá trị lọc tham số hóa |
| Dựng màn hình | Frontend đọc `/api/v1/metadata` để render danh sách, chi tiết, subgrid |
| Chạy quy tắc | Rules Evaluator chạy biểu thức trên công thức và điều kiện |
| Ghi kiểm toán | Mỗi lần cập nhật ghi chênh lệch vào `sys_audit_logs` |
| Cấp tool cho AI | MCP Server sinh tool từ schema, kiểm tra quyền theo người dùng |

Hệ quả quan trọng nhất là thay đổi rẻ đi đến mức có thể thử. Một doanh nghiệp có thể dựng một đối tượng nháp, cho ba người dùng thử trong một buổi, rồi sửa hoặc bỏ. Với phần mềm đóng gói, việc "thử" này tốn một dự án nên hiếm khi xảy ra.

### 3.1 Kế thừa để tránh lặp

Mọi đối tượng nghiệp vụ kế thừa từ ba lớp base: `BaseObject`, `AuditedBaseObject`, `BaseDocument`. Trường chung như mã, tên, trạng thái, người tạo, thời gian tạo nằm ở lớp cha. Lớp con chỉ khai báo phần riêng.

Cách này có một hệ quả kỹ thuật đáng nói: trường kế thừa được phân giải lúc chạy và không được ghi lại vào file schema con. Nếu ghi lại, mỗi lần đổi lớp cha sẽ phải sửa hàng chục file, và hai nguồn sự thật sẽ lệch nhau. Quy tắc "không persist trường kế thừa" vì thế là ràng buộc kiến trúc, cần giữ nguyên khi sửa code.

### 3.2 Một định nghĩa, nhiều nơi dùng

Cùng một schema phục vụ giao diện web, API cho ứng dụng ngoài, báo cáo, phân quyền theo trường và tool cho AI. Nếu năm nơi này có năm định nghĩa riêng, chúng sẽ lệch nhau trong vòng vài tháng. Metadata giải quyết bài toán nhất quán, không chỉ bài toán tốc độ.

## 4. 2026: áp lực từ chính sách kế toán

Thông tư 99/2025 áp dụng cho doanh nghiệp từ đầu năm 2026, bên cạnh TT133/2016 cho doanh nghiệp nhỏ và vừa, TT88/2021 cho hộ kinh doanh, và TT200/2014 còn dùng để đọc dữ liệu cũ.

Mỗi chế độ có hệ thống tài khoản, mẫu biểu và cách hạch toán khác nhau. TT99 dùng 215 tài khoản và mẫu B01 với 38 chỉ tiêu; TT133 dùng 121 tài khoản và mẫu B01-DNN với 27 chỉ tiêu; TT88 không có công nợ và thuế GTGT được khấu trừ, hóa đơn mua cộng thẳng vào chi phí.

Với phần mềm đóng gói, đổi chế độ kế toán thường là một dự án chuyển đổi dữ liệu. Với cách làm metadata, chế độ kế toán là một tham số của đơn vị kế toán, và bộ chỉ tiêu báo cáo là dữ liệu có ngày hiệu lực. Thay đổi chính sách trở thành thêm một dòng dữ liệu, không phải sửa mã nguồn.

Mọi thứ không vì thế mà tự động đúng. Chứng từ cũ vẫn phải đối soát, số dư vẫn phải chuyển, và người hành nghề vẫn phải kiểm tra. Phần mềm chỉ giữ cho phần cấu hình không trở thành nút thắt.

## 5. AI Agent như kênh triển khai thứ hai

Từ 2024, một nhóm công cụ mới xuất hiện: Claude Code, Cursor, Antigravity và các client MCP khác. Chúng gọi được hàm, sửa được file, chạy được lệnh, khác với chatbot chỉ trả lời câu hỏi.

VibeERP mở một endpoint MCP sinh tool trực tiếp từ schema. Người phụ trách có thể mô tả bằng tiếng Việt: "tạo đối tượng Hợp đồng thuê sân gồm các trường này, quan hệ với khách hàng", và công cụ gọi đúng thao tác tạo schema. Đây là kênh thứ hai bên cạnh Studio trên web.

Ba điều cần nói rõ để không thổi phồng:

Tool MCP chạy dưới khóa của người gọi. Nhân viên bán hàng hỏi doanh số sẽ ra số trong phạm vi của mình, không ra toàn công ty. Quản trị viên thu hồi khóa là cắt được quyền ngay.

AI dựng được đối tượng, nhưng không biết doanh nghiệp nên ghi nhận doanh thu vào thời điểm nào. Câu hỏi đó vẫn cần kế toán trưởng.

Schema sửa qua AI hay qua Studio đều đi qua cùng một API và cùng một bảng kiểm toán. Không có đường tắt.

Giá trị thật của kênh này nằm ở chỗ người nghiệp vụ mô tả được cái mình cần mà không phải học cú pháp schema, và người kỹ thuật không phải làm phiên dịch.

## 6. Đo bằng gì sau 12 tuần

Không có con số benchmark chung nào đáng tin cho mọi doanh nghiệp, nên cách đúng là để khách tự đo trên dữ liệu của mình. Bốn chỉ số sau đo được mà không cần công cụ đặc biệt:

| Chỉ số | Cách đo | Kỳ vọng hợp lý |
| --- | --- | --- |
| Thời gian từ yêu cầu đến màn hình dùng được | Ghi ngày yêu cầu và ngày người dùng nhập được bản ghi đầu tiên | Giảm so với cách làm cũ, mức giảm tùy độ phức tạp |
| Số báo cáo còn phải ghép Excel | Đếm đầu kỳ và cuối kỳ | Giảm, không cần về 0 |
| Thời gian khóa sổ tháng | Ghi ngày bắt đầu và ngày chốt sổ | Ngắn lại, chủ yếu nhờ bỏ bước ghép số |
| Số lần sửa dữ liệu sau khóa sổ | Đếm từ nhật ký kiểm toán | Giảm, vì thấy được ai sửa cái gì |

Đừng đặt mục tiêu "giảm 50% thời gian". Mục tiêu đó không kiểm chứng được và tạo áp lực báo cáo sai.

## 7. Rủi ro của chính cách làm này

Một sách trắng chỉ nói ưu điểm là sách trắng để bán. Bốn rủi ro sau là thật, cần có người quản lý.

Schema loạn: ai cũng tạo được đối tượng nghĩa là ai cũng tạo được đối tượng trùng tên, sai kiểu, thiếu quan hệ. Cần quy ước đặt tên, người duyệt schema, và định kỳ rà soát. Studio không thay được quản trị dữ liệu.

Hiệu năng không tự đến: một đối tượng khai báo dễ dàng vẫn có thể thiếu index hoặc quan hệ sai. Metadata giúp dựng nhanh, không giúp truy vấn nhanh. Với bảng lớn, vẫn cần người biết thiết kế cơ sở dữ liệu.

Khóa nhà cung cấp: nếu schema chỉ sống trong một sản phẩm, việc chuyển đi rất tốn kém. VibeERP lưu schema dạng JSON trong repo và xuất được ra file, nhưng phần quy tắc và mẫu in vẫn gắn với cú pháp của sản phẩm.

Kỳ vọng sai: metadata không biến một doanh nghiệp chưa có quy trình thành có quy trình. Metadata chỉ làm cho việc hiện thực quy trình rẻ hơn. Nếu đầu vào là một quy trình mơ hồ, đầu ra là một phần mềm mơ hồ nhanh hơn.

## 8. Kết luận

Ba điểm, gọn lại như sau.

Thứ nhất, phần mềm quản trị nên để định nghĩa nghiệp vụ ở nơi người nghiệp vụ sửa được, vì đó là nơi thay đổi phát sinh.

Thứ hai, cách làm metadata chỉ đáng tin khi đi kèm quản trị schema, kiểm toán và phân quyền chặt. Nếu thiếu ba thứ đó, nó chỉ là công cụ tạo bảng nhanh.

Thứ ba, AI Agent là kênh triển khai đáng thử, nhưng giá trị nằm ở chỗ rút ngắn khoảng cách giữa người mô tả và hệ thống, không nằm ở chỗ thay thế người ra quyết định.

Doanh nghiệp muốn kiểm chứng thì nên chạy thử 12 tuần trên một nghiệp vụ hẹp, đo bốn chỉ số ở mục 6, rồi quyết định mở rộng. Đó là cách đánh giá trung thực hơn mọi bản demo.

---

## Phụ lục: nguồn số liệu

| Số liệu | Nguồn trong repo |
| --- | --- |
| 87 đối tượng, 28 báo cáo | Đếm `*.schema.json` (trừ 3 base) và `*.report.json` |
| 215 / 121 tài khoản, 38 / 27 chỉ tiêu | `docs/template-khoi-tao-erp.md` |
| Ba lớp base và quy tắc không persist trường kế thừa | `erp/schemas/base/*.schema.json`, `docs/huong-dan-xay-module.md` |
| Cơ chế migrate, query, rules, audit, MCP | `erp/backend/internal/{migrator,query,rules,engine,mcp}` |
| Bảng gói và giá | `platform/migrations/0003_plans_billing_sepay.sql`, `0004_free_trial_shared_vps.sql` |
