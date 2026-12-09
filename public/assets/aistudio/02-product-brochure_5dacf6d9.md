# VibeERP

Phần mềm quản trị doanh nghiệp dựng theo quy trình riêng, không theo quy trình đóng gói sẵn.

Quy trình của doanh nghiệp đổi trước khi nhà cung cấp phần mềm kịp ra bản mới. VibeERP để người phụ trách tự khai báo đối tượng nghiệp vụ, trường dữ liệu, quan hệ và quy tắc; hệ thống tự dựng bảng cơ sở dữ liệu, màn hình danh sách, màn hình chi tiết, biểu mẫu in và API tương ứng.

---

## Ba việc làm được ngay trong tuần đầu

Dựng đối tượng bằng Studio. Mở trình thiết kế trên web, thêm trường, đặt quan hệ cha con, viết công thức tính. Lưu xong là có màn hình để nhập liệu, không qua lập trình.

Hoặc để AI Agent dựng hộ. Hệ thống có sẵn giao thức MCP, kèm đoạn cấu hình để dán vào Claude Code, Cursor hay Antigravity. Người phụ trách mô tả bằng tiếng Việt, công cụ gọi đúng thao tác tạo đối tượng.

Hoặc bắt đầu từ template. Năm bộ có sẵn: Kế toán Việt Nam, CRM, Bán hàng & Kho, Nhân sự & Tiền lương, Quản lý dự án. Chọn xong là có menu, danh mục, chứng từ và báo cáo để xem trong vài phút.

---

## Đã có trong bản giao

- 87 đối tượng nghiệp vụ và 28 báo cáo dựng sẵn trên nền metadata
- Bốn chế độ kế toán: TT99/2025, TT133/2016, TT88/2021 cho hộ kinh doanh, giữ TT200/2014 để đọc dữ liệu cũ
- Sổ cái ghi trong cùng giao dịch với chứng từ; tổng Nợ khác tổng Có thì không ghi được
- B01 và B02 đọc thẳng từ sổ cái, có dòng kiểm tra tổng tài sản trừ tổng nguồn vốn
- Phân quyền tới từng trường và từng nút bấm, áp cả khi gọi API và khi AI truy vấn
- Nhật ký kiểm toán ghi chênh lệch từng lần sửa, có khóa sổ theo kỳ
- Trợ lý AI hỏi số liệu bằng tiếng Việt, chạy trong đúng quyền của người hỏi
- Hai cách triển khai: cloud có VPS riêng, hoặc on-premise bằng docker compose

---

## Bảng giá

| Gói | Giá | Người dùng | Hạ tầng |
| --- | --- | --- | --- |
| Cloud Free | 0đ trong 3 tháng | 5 | Dùng chung |
| Cloud Starter | 490.000đ/tháng | 15 | 1 vCPU · 2 GB · 40 GB |
| Cloud Business | 1.290.000đ/tháng | 50 | 2 vCPU · 4 GB · 80 GB |
| Cloud Enterprise | 2.990.000đ/tháng | 500 | 4 vCPU · 8 GB · 160 GB |
| On-Premise Standard | 9.900.000đ trả một lần | 100 | 1 server nội bộ |
| On-Premise Multi-Node | 19.900.000đ trả một lần | 1.000 | tối đa 5 server |

Gói Cloud Free không cần thẻ, đủ dùng ba tháng trên dữ liệu thật. Gói Enterprise có sao lưu hằng ngày và cam kết dịch vụ 99,9%. Gói on-premise trả một lần, license vĩnh viễn.

---

## Liên hệ

Đăng ký dùng thử tại platform.vibeerp.com.

Người liên hệ: ..............................................................

Điện thoại: .................................................................

Email: .....................................................................

Khi liên hệ, chuẩn bị sẵn ba thông tin để buổi đầu chạy được việc: ngành nghề, số người dùng dự kiến, và việc nào đang phải làm bằng Excel.
