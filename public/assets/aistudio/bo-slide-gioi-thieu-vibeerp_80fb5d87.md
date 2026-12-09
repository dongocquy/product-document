# VibeERP · Bộ slide giới thiệu sản phẩm

15 slide dùng cho buổi trình bày trực tiếp với khách hàng doanh nghiệp. Mỗi dòng `##` là một slide, phần trích dẫn bên dưới là lời nói khi trình bày, không đọc lại chữ trên slide.

---

## 1. VibeERP, phần mềm quản trị dựng theo quy trình riêng của từng doanh nghiệp

Bộ slide giới thiệu sản phẩm, dựng từ mã nguồn v1.0.8

> Chào anh chị. Buổi này tôi muốn đi từ chỗ anh chị đang vướng, đến cách VibeERP xử lý, rồi đến cái đang chạy được và giá. Cuối buổi tôi xin ý kiến về một đợt chạy thử.

---

## 2. Phần mềm đóng gói không hỏng, chỉ luôn chậm hơn nghiệp vụ

- Quy trình đổi trước, phần mềm đổi sau vài tháng
- Thêm một trường hay một báo cáo cũng thành dự án riêng
- Mỗi phân hệ một phần mềm, số liệu phải ghép tay bằng Excel
- Báo cáo tháng lên muộn, quyết định dựa trên số cũ

> Phần mềm cũ không kém, chỉ là nhịp đổi của doanh nghiệp nhanh hơn nhịp ra bản mới của nhà cung cấp. Tôi xin hỏi nhanh: báo cáo tháng của anh chị đang lấy từ mấy file Excel, và ai là người ghép số.

---

## 3. Đối tượng nghiệp vụ khai báo bằng JSON, hệ thống tự dựng bảng và màn hình

- Một file mô tả trường, quan hệ, quy tắc, hành động
- Database tự thêm bảng và cột lúc khởi động
- Danh sách, chi tiết, subgrid sinh ra từ metadata
- Sửa trên web, bấm lưu là hệ thống nạp lại cấu hình

> Khác ở chỗ này. Khách hàng hay phiếu chi được khai báo một lần, hệ thống dựng bảng và màn hình từ đó. Cần thêm trường, người quản trị sửa khai báo, không chờ bản phát hành.

---

## 4. Kế thừa schema giống lập trình hướng đối tượng, sửa một chỗ áp cho mọi chứng từ

- Lớp gốc giữ khóa chính và trường chống ghi đè phiên bản
- Lớp kiểm toán thêm người tạo, thời điểm, nhật ký thay đổi
- Lớp chứng từ làm gốc cho phiếu thu, phiếu chi, hóa đơn
- Trường kế thừa không ghi lại vào file con

> Cách này giữ cho hàng trăm đối tượng không bị lệch nhau. Muốn thêm một trường chung cho mọi chứng từ, sửa ở lớp gốc, các đối tượng con nhận theo, còn file khai báo của từng đối tượng vẫn sạch.

---

## 5. Hệ thống đang chạy năm phân hệ nghiệp vụ, 87 đối tượng và 28 báo cáo

- Bán hàng và kho, CRM, nhân sự - tiền lương, quản lý dự án
- Kế toán Việt Nam 33 đối tượng, 9 báo cáo sổ sách
- 88 endpoint, 84 đối tượng mở sẵn công cụ cho AI
- Tám bản phát hành v1.0.0 đến v1.0.8

> Những con số này đếm từ mã nguồn. Ngoài năm phân hệ trên còn một module sổ cái mẫu để chứng minh cách làm module. Tôi bỏ slide kiến trúc ở đây vì anh chị quan tâm kết quả hơn.

---

## 6. Ghi sổ nằm trong cùng giao dịch, lệch một đồng là không lưu được

- Phiếu kế toán kiểm tổng Nợ bằng tổng Có trước khi ghi
- Chỉ nhận tài khoản hạch toán, ngày phải nằm trong kỳ đang mở
- Ghi sổ sinh dòng sổ cái, bỏ ghi sổ xóa đúng các dòng đó
- Hóa đơn mua bán vào thẳng công nợ, doanh thu hoặc chi phí, thuế GTGT

> Chỗ này quan trọng với kế toán trưởng. Nếu bước ghi sổ lỗi giữa đường, cả phiếu và các dòng sổ cái cùng quay lại, không có chuyện phiếu đã lưu mà sổ thiếu dòng. Sổ cái cũng không xóa được qua màn hình, chỉ gỡ bằng cách bỏ ghi sổ.

---

## 7. Chọn chế độ kế toán một lần, tài khoản và bút toán đi theo chế độ đó

- TT99/2025 cho doanh nghiệp, áp dụng từ đầu năm 2026
- TT133/2016 cho doanh nghiệp nhỏ và vừa
- TT88/2021 cho hộ kinh doanh, hóa đơn hạch toán như tiền mặt
- Giữ thêm TT200/2014 để đọc dữ liệu cũ

> Cùng một hệ thống, cùng một bộ chứng từ, nhưng tài khoản ngầm định khác nhau theo chế độ của công ty. Hộ kinh doanh không có công nợ và thuế GTGT được khấu trừ, nên hóa đơn mua được cộng vào chi phí. Làm đúng chỗ này ngay từ đầu thì không phải sửa tay từng bút toán về sau.

---

## 8. B01 và B02 tính thẳng từ sổ cái, không qua bảng tính trung gian

- Nhật ký chung, sổ chi tiết, bảng cân đối số phát sinh
- B01 có dòng kiểm tra tổng tài sản trừ tổng nguồn vốn
- Thiết kế báo cáo dạng band, xuất PDF và Excel
- Font tiếng Việt nhúng sẵn, in được mã vạch và QR

> Bảng cân đối kế toán và báo cáo kết quả kinh doanh đọc trực tiếp số dư và phát sinh trên sổ cái. Dòng kiểm tra ở B01 ra số 0 nghĩa là hai bên khớp. Chứng từ in ra đúng mẫu, không phải xuất Excel rồi căn lại.

---

## 9. Phân quyền xuống tới từng trường, từng nút bấm và từng dòng dữ liệu

- Năm lớp quyền: loại, chứng từ, trường, hành động, menu
- Lọc theo công ty hoặc chi nhánh ngay trong câu truy vấn
- Mỗi lần sửa lưu lại chênh lệch vào nhật ký kiểm toán
- Khóa sổ theo kỳ, chặn ghi lùi ngày

> Ví dụ thực tế: kế toán viên xem được cột lương nhưng không sửa, thủ quỹ chỉ thấy phiếu thu chi của chi nhánh mình, kiểm toán viên chỉ đọc. Những giới hạn này áp cả khi gọi API và khi AI truy vấn, không chỉ ẩn trên màn hình.

---

## 10. Module kế toán Việt Nam dựng bằng khai báo, không sửa lõi

- 33 đối tượng và 9 báo cáo gói trong một thư mục module
- Nối với lõi qua manifest, hook và provider báo cáo
- Module sổ cái mẫu thứ hai làm cùng cách
- Bật tắt từng module theo từng khách hàng

> Đây là kiểm chứng nội bộ, chưa phải khách hàng tham chiếu. Giá trị của nó là chứng minh phần kế toán nặng nhất cũng dựng được bằng khai báo, nên phần riêng của anh chị sẽ nhẹ hơn nhiều. Nếu anh chị đồng ý, đợt chạy thử của mình sẽ là case đầu tiên.

---

## 11. Trợ lý AI chỉ thấy đúng phần dữ liệu người đăng nhập được xem

- Mỗi đối tượng sinh công cụ tìm, tổng hợp, xem, tạo, sửa, chạy hành động
- Công cụ hiện theo quyền từng người, không có quyền thì không có tool
- Tổng hợp theo nhóm, theo tháng, có lũy kế và cây tài khoản
- AI tự thiết kế schema, có hàng đợi để người duyệt

> Trợ lý này không phải ô chat gắn thêm bên ngoài. Mọi truy vấn đi qua đúng lớp phân quyền của hệ thống, nên nhân viên bán hàng hỏi doanh số sẽ ra số của mình, không ra toàn công ty. Phần thiết kế schema thì AI đề xuất, người duyệt mới áp vào.

---

## 12. Triển khai trên cloud của VibeERP hoặc trên server của anh chị, cùng một bản

- Cloud cấp VPS riêng, tên miền riêng, SSL tự động
- On-premise chạy docker compose, license xác thực lúc khởi động
- Sao lưu lên kho lưu trữ, kiểm tra toàn vẹn khi phục hồi
- Cổng quản trị có đăng nhập hai lớp, mỗi license gắn một thiết bị

> Khác biệt duy nhất giữa hai cách là ai giữ server và trả tiền hạ tầng. Tính năng và cách dựng đối tượng giống nhau. Bên on-premise, máy chủ chỉ mở kết nối ra ngoài để xác thực license, không cần mở cổng vào từ Internet.

---

## 13. Gói nhỏ nhất 490 nghìn một tháng, ba tháng đầu dùng miễn phí

| Gói | Giá | Người dùng | Hạ tầng |
| --- | --- | --- | --- |
| Cloud Free | 0đ trong 3 tháng | 5 | Dùng chung |
| Cloud Starter | 490.000đ/tháng | 15 | 1 vCPU · 2 GB · 40 GB |
| Cloud Business | 1.290.000đ/tháng | 50 | 2 vCPU · 4 GB · 80 GB |
| Cloud Enterprise | 2.990.000đ/tháng | 500 | 4 vCPU · 8 GB · 160 GB |
| On-Premise Standard | 9.900.000đ trả một lần | 100 | 1 server nội bộ |
| On-Premise Multi-Node | 19.900.000đ trả một lần | 1.000 | tối đa 5 server |

> Gói Cloud Free đủ để anh chị dựng thử trên dữ liệu thật trong ba tháng, không cần thẻ. Gói on-premise trả một lần, license vĩnh viễn, phù hợp đơn vị buộc dữ liệu nằm trong mạng nội bộ. Gói Enterprise có cam kết dịch vụ và sao lưu hằng ngày.

---

## 14. Vài thứ chưa có, nói trước để anh chị tính đường

- Chưa tự động đánh giá lại chênh lệch tỷ giá cuối kỳ
- Chưa nối hóa đơn điện tử, HTKK và chữ ký số
- Năm tài chính lệch tháng Một chưa hỗ trợ khi nhóm theo kỳ
- Quyền vượt khóa sổ đang chờ chốt chính sách

> Bốn điểm này nằm trong danh sách nợ kỹ thuật của sản phẩm, tôi không giấu. Có bảng tỷ giá và trường nguyên tệ trên bút toán, nhưng phần đánh giá lại cuối kỳ chưa làm. Hóa đơn điện tử và HTKK cần viết adapter theo nhà cung cấp anh chị đang dùng. Mục nào cần trong ba tháng tới thì mình đưa vào phạm vi đợt chạy thử luôn.

---

## 15. Đề xuất chạy thử ba tháng trên dữ liệu thật rồi mới quyết

- Tuần 1-2 cài đặt, nhập danh mục và số dư đầu kỳ
- Tuần 3-6 dựng đối tượng riêng của anh chị trên Studio
- Tuần 7-10 chạy song song với cách làm hiện tại
- Tuần 11-12 so khớp số liệu, chốt dùng chính thức

> Bốn việc tôi xin anh chị quyết trong buổi này: chọn chế độ kế toán, chọn cloud hay on-premise, cử một người phụ trách phía anh chị, và cho mượn một bộ dữ liệu thật đã che tên. Có đủ bốn thứ đó thì tuần sau mình bắt đầu được.
