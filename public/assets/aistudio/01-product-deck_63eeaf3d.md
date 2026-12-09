# DOmniGuard · Bộ slide giới thiệu sản phẩm

14 slide dùng cho buổi trình bày trực tiếp với quản trị hạ tầng, đội bảo mật và người mua kỹ thuật. Mỗi dòng `##` là một slide, phần trích dẫn bên dưới là lời nói khi trình bày, không đọc lại chữ trên slide.

---

## 1. DOmniGuard canh máy chủ Linux bằng một binary thay vì một chồng sản phẩm

Bộ slide giới thiệu sản phẩm, phiên bản 0.15.1

> Chào anh chị. Buổi này tôi đi từ một tình huống rất cụ thể là máy chủ có dấu hiệu bị tấn công, đến việc hệ thống nhìn thấy gì, quyết định ra sao, ai bấm nút cuối cùng, rồi mới nói đến cách triển khai và điều kiện chạy thử.

---

## 2. Sự cố bắt đầu từ một dòng log, nhưng người trực không trả lời được ba câu hỏi

- Cảnh báo này có thật không
- Ai được phép xử lý
- Xử lý xong lấy gì chứng minh

> Một máy chủ bị dò mật khẩu lúc hai giờ sáng sinh ra vài nghìn dòng. Người trực mở ra, thấy toàn địa chỉ lạ, rồi đóng lại vì không biết bắt đầu từ đâu. Ba câu hỏi trên là chỗ mọi công cụ đều dừng.

---

## 3. DOG đọc những gì đang thật sự xảy ra trên máy

- Log SSH, nginx và syslog
- Toàn vẹn tệp, kể cả tệp mới trong thư mục upload
- Tiến trình qua tracefs, auditd và dự phòng `/proc`
- Bảng socket, gói cài đặt và truy vấn DNS

> Đây không phải dữ liệu tự khai. DOG chạy trên chính máy chủ, đọc log và tiến trình tại chỗ. Không có agent phụ, không có dịch vụ đám mây nào chen vào giữa.

---

## 4. Máy quyết định trước, mô hình ngôn ngữ diễn giải sau

- Mỗi sự kiện mang sẵn mức độ, lý do và việc cần làm
- Kết luận do code sinh ra, giống nhau mọi lần chạy
- AI agent chỉ bổ sung bằng chứng và giải thích

> Điểm này quan trọng vì hai lý do. Thứ nhất, quyết định không phụ thuộc mạng hay nhà cung cấp model. Thứ hai, cùng một sự kiện thì hôm nay và tháng sau cho cùng một kết luận, nên kiểm toán được.

---

## 5. Mọi hành động đi qua ba tầng trước khi chạm vào hệ thống

- Guardrail cứng, không tắt được bằng cấu hình
- Policy ba mức: tự chạy, cần duyệt, từ chối
- Người duyệt qua Telegram hoặc dòng lệnh

> Ví dụ dễ thấy nhất là chặn IP. DOG từ chối chặn địa chỉ nội bộ, địa chỉ quản trị, IP đang giữ phiên SSH. Ba lớp này chạy lại lần nữa ngay trước khi thi hành, phòng trường hợp trạng thái hệ thống đổi trong lúc chờ duyệt.

---

## 6. AI agent điều tra qua 48 công cụ, nhưng không tự thi hành

- 28 công cụ đọc, 20 công cụ hành động
- Cùng một giao thức MCP cho Claude, Cursor, agent nội bộ
- Công cụ hành động không khai báo thì mặc định cần duyệt

> Agent có thể xem tiến trình, đọc log, tra threat feed, dựng lại cây tiến trình. Khi muốn chặn hay cách ly, nó phải gửi yêu cầu và chờ người bấm. Không có đường tắt nào bỏ qua bước này.

---

## 7. Hành động có hậu quả đều hoàn tác được và để lại dấu vết

- Chặn IP, cách ly tệp, khoá tài khoản đều có đường lùi
- Nhật ký kiểm toán nối bằng chuỗi băm
- Sửa một dòng là phát hiện được

> Cách ly tệp lưu lại mã băm, chủ sở hữu và thời điểm sửa, nên khôi phục đúng từng byte. Nhật ký thì không sửa lén được, vì mỗi bản ghi khoá bản ghi trước đó.

---

## 8. Một Hub quản nhiều máy chủ, chỉ mở kết nối ra ngoài

- Node không mở cổng vào, không cần VPN
- Kênh mã hoá hai chiều bằng mTLS
- Rule và danh sách chặn phát đi có chữ ký

> Đây là phần dễ triển khai nhất ở môi trường khách. Máy chủ sau NAT vẫn tham gia được fleet, vì nó chủ động gọi ra Hub. Không phải xin mở cổng, không phải dựng đường hầm.

---

## 9. Nội dung website cũng được canh, không chỉ hệ điều hành

- Kiểm kê domain, docroot, PHP, WordPress
- WAF ModSecurity theo từng domain, chạy chế độ phát hiện trước
- Quét webshell, cách ly và hoàn tác được

> Nhiều vụ leo thang bắt đầu từ một file PHP lạ trong thư mục upload. DOG đọc cấu hình web server ở chế độ chỉ đọc, render rule vào thư mục riêng, và không ghi đè cấu hình của control panel.

---

## 10. Máy chủ chạy container vẫn nhìn thấy bên trong

- Sự kiện mang tên container, image, compose project
- Đọc qua Docker hoặc Podman socket
- Tạm dừng và cắt mạng container đều cần người duyệt

> DOG không cài vào trong container. Nó chạy trên host và đọc metadata runtime, nên workload không phải sửa gì. Container của chính DOG và container có nhãn bảo vệ thì bị từ chối thao tác.

---

## 11. Báo cáo CIS Level 1 đưa được cho khách và kiểm toán

- 26 tiêu chí, chấm điểm có trọng số, xếp hạng A đến E
- Mỗi tiêu chí sai kèm mã CIS và cách sửa
- Xuất HTML tự chứa, không phụ thuộc mạng

> Đây là deliverable mà đội bảo mật thường thiếu. Không cần cài thêm scanner, chỉ chạy một lệnh là có báo cáo để đính kèm hồ sơ.

---

## 12. Cài một lệnh, chạy trong 256 MB, không cần cloud

- Binary tĩnh khoảng 17 MB, SQLite trên đĩa
- Hỗ trợ amd64 và arm64, Debian đến Alpine
- Gói `.deb`, `.rpm`, npm và mirror HTTPS

> Một VPS 1 GB RAM vẫn chạy được. Không cần Elasticsearch, không cần Java, không có hóa đơn hạ tầng đi kèm.

---

## 13. DOG không làm những việc sau

- Không phải SIEM, không lưu log tập trung
- Không phải XDR dạng SaaS, không có đội trực 24/7
- Không cấp phát hosting, không quản lý domain, mail, database

> Tôi nói rõ phần này để anh chị không kỳ vọng sai. DOG tạo ra sự kiện đã kết luận kèm bằng chứng, rồi đẩy sang hệ thống khác. Phần lưu trữ dài hạn và tương quan đa nguồn vẫn thuộc SIEM của anh chị.

---

## 14. Đề xuất chạy thử một fleet nhỏ trong hai tuần

- Tuần 1 cài Hub và ba đến năm node, bật chế độ chạy thử
- Tuần 2 đo false positive rồi chuyển sang chế độ thi hành
- Cuối tuần 2 đối chiếu báo cáo CIS và nhật ký kiểm toán

> Bốn việc tôi xin anh chị quyết trong buổi này: chọn nhóm máy chủ để thử, cử một người phụ trách, cho biết có sẵn Telegram bot hay dùng kênh khác, và xác nhận máy chủ có kết nối ra ngoài tới Hub. Có đủ bốn thứ đó thì tuần sau mình bắt đầu.
