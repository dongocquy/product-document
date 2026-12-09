# DOmniGuard

Daemon bảo mật cho máy chủ Linux. Một binary, một file cấu hình, không cần hạ tầng phụ.

Phiên bản 0.15.1 · `github.com/dongocquy/DOmniGuard`

---

## Máy chủ của bạn đang bị tấn công, và người trực không biết bắt đầu từ đâu

Một đợt dò mật khẩu SSH tạo ra vài nghìn dòng log mỗi đêm. Một file PHP lạ xuất hiện trong thư mục upload. Một tiến trình lạ mở kết nối ra ngoài lúc ba giờ sáng. Công cụ chặn IP theo regex thì chỉ thấy một loại tín hiệu. Nền tảng thu thập log thì cần vài GB RAM và một người biết đọc. EDR thương mại thì tính phí theo thiết bị và giả định phía sau có trung tâm điều hành.

DOmniGuard chọn điểm giữa. Sản phẩm chạy trên từng máy chủ, đọc dữ liệu thật tại chỗ, kết luận bằng luật tất định, rồi mở dữ liệu đó cho AI agent điều tra. Mọi hành động thay đổi hệ thống vẫn phải qua người duyệt.

---

## Sáu nhóm năng lực chính

### Phát hiện trên máy chủ

Theo dõi toàn vẹn tệp, log SSH và web, tiến trình qua tracefs hoặc auditd, bảng socket, gói cài đặt và truy vấn DNS. 29 rule YAML theo MITRE ATT&CK chia bốn gói, cộng engine Sigma cho tập con đã ghi rõ.

### Kết luận tất định

Mỗi sự kiện mang sẵn mức độ, lý do, việc cần làm và câu hỏi cho người vận hành. Phần này do code sinh ra, không chờ mô hình ngôn ngữ, nên cùng một sự kiện luôn cho cùng một kết luận.

### Phản ứng có kiểm soát

20 công cụ hành động gồm chặn IP, chặn theo lô, cách ly tệp, dừng tiến trình, khoá tài khoản, cô lập mạng, tạm dừng container. Guardrail cứng chạy trước policy và chạy lại trước khi thi hành.

### Hoàn tác và kiểm toán

Chặn IP, cách ly tệp, khoá tài khoản, giới hạn Nginx đều có đường lùi. Nhật ký kiểm toán nối bằng chuỗi băm, sửa một dòng là phát hiện được.

### Fleet không mở cổng vào

Node chỉ gọi ra Hub qua mTLS. Rule và danh sách chặn phát đi có chữ ký Ed25519. Không cần VPN, không cần mở cổng vào.

### Hosting Guard

Kiểm kê website ở chế độ chỉ đọc, WAF ModSecurity theo từng domain, quét webshell có cách ly và hoàn tác. Không ghi đè cấu hình control panel.

---

## Những con số kiểm chứng được

| Hạng mục | Giá trị |
| --- | --- |
| Kích thước binary | Khoảng 17 MB, biên dịch tĩnh, không runtime |
| Bộ nhớ agent | Trần 256 MB theo unit dịch vụ |
| Công cụ MCP | 48, gồm 28 đọc và 20 hành động |
| Rule MITRE | 29 rule, bốn gói YAML, thêm engine Sigma |
| Tiêu chí CIS | 26 tiêu chí Level 1, chấm điểm có trọng số |
| Lưu trữ | SQLite WAL, mặc định 90 ngày, trần 512 MB |
| Nền tảng | Linux amd64 và arm64, từ Debian đến Alpine |
| Phân phối | `.deb`, `.rpm`, npm, mirror HTTPS, SBOM và chữ ký cosign |

---

## Ai dùng phù hợp

Đội vận hành từ vài chục đến vài trăm máy chủ Linux, người ít nhưng máy nhiều. Nhà cung cấp hosting cần canh website khách mà không thay control panel. Doanh nghiệp muốn đưa AI vào quy trình ứng cứu nhưng chưa có cơ chế kiểm soát quyền của AI.

## Ai không nên dùng

Đơn vị cần một SIEM lưu log tập trung thay Splunk hay Elastic. Đơn vị cần đội trực 24/7 và cam kết SLA của nhà cung cấp. Đơn vị muốn EDR cho Windows, macOS hay thiết bị đầu cuối. Ba nhóm này nằm ngoài phạm vi sản phẩm.

---

## Triển khai

```bash
curl -sSL https://domniguard-qna.pages.dev/apt/install.sh | sudo bash
sudo domniguard setup
```

Hoặc gói `.deb` / `.rpm` từ kho ký GPG, hoặc npm với Node.js 18 trở lên. Bản nâng cấp không ghi đè `/etc/domniguard`, nên cấu hình và bí mật của khách giữ nguyên qua mọi lần `apt upgrade`.

---

## Liên hệ

Điền thông tin liên hệ của đơn vị cung cấp trước khi gửi: tên, điện thoại, email, website.

Tài liệu chi tiết hơn nằm trong cùng thư mục này, gồm bộ slide, danh mục năng lực, đề xuất triển khai, bảng thông số kỹ thuật và whitepaper.
