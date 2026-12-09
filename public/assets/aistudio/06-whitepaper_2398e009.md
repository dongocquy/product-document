# Bảo vệ máy chủ Linux trong thời đại AI agent

Whitepaper kỹ thuật của DOmniGuard, phiên bản 0.15.1

---

## Tóm tắt

Ba năm gần đây, hai thứ thay đổi cùng lúc. Một là AI agent bắt đầu được trao quyền đọc dữ liệu vận hành và đề xuất hành động. Hai là số máy chủ Linux một đội nhỏ phải quản tăng nhanh hơn số người. Kết quả là một khoảng trống quản trị: cảnh báo nhiều hơn, người ít hơn, và công cụ mới nhất thì đòi trao quyền quyết định cho một mô hình ngôn ngữ.

Bài này trình bày cách DOmniGuard xử lý khoảng trống đó. Luận điểm chính gồm ba phần. Phần quyết định nên nằm trong code tất định, không nằm trong mô hình. Phần hành động phải qua người và phải hoàn tác được. Phần dữ liệu phải đủ gọn để agent đọc mà không đốt ngân sách context.

Số liệu trong bài đếm trực tiếp từ mã nguồn. Chỗ nào chưa có số đo độc lập, bài nói rõ là chưa có.

---

## 1. Vấn đề

### 1.1 Tín hiệu nằm rải rác ở nhiều tầng

Một vụ xâm nhập máy chủ thường đi qua bốn tầng. Tầng xác thực để lại log SSH. Tầng web để lại log truy cập và lỗi. Tầng hệ điều hành để lại sự kiện tiến trình và tệp. Tầng mạng để lại bảng socket và truy vấn DNS. Bốn tầng này thường do bốn công cụ khác nhau đọc, với bốn định dạng khác nhau, và không ai nối chúng lại.

Khi người trực nhận một cảnh báo, họ phải tự trả lời câu hỏi đầu tiên: tiến trình này có cha là gì, nó mở kết nối đi đâu, tệp nó vừa ghi nằm ở đâu. Nếu công cụ không có sẵn câu trả lời, người trực mất vài phút cho mỗi cảnh báo. Với vài trăm cảnh báo một đêm, không ai làm nổi.

### 1.2 Quyết định không nhất quán

Cùng một mẫu tấn công, hai người trực khác nhau cho hai kết luận khác nhau. Cùng một người, hai ngày khác nhau, cũng cho hai kết luận khác nhau. Nguyên nhân nằm ở chỗ thiếu tiêu chí viết ra được. Khi tiêu chí chỉ nằm trong đầu, không ai kiểm tra lại được, và cũng không ai dạy được người mới.

Đây là lý do các sản phẩm bảo mật trưởng thành dần chuyển từ "cảnh báo" sang "kết luận kèm lý do". Một cảnh báo nói có chuyện gì đó. Một kết luận nói chuyện gì, mức độ nào, vì sao, và nên làm gì.

### 1.3 AI agent không có cơ chế kiểm soát

Khi đưa AI vào quy trình ứng cứu, câu hỏi không còn là mô hình thông minh đến đâu. Câu hỏi là ai chịu trách nhiệm khi nó chặn nhầm một IP, hoặc tệ hơn, xoá nhầm một tệp. Đa số tích hợp hiện nay trả lời bằng cách thêm một lớp phê duyệt bằng tay, nhưng lớp đó thường mỏng, không có giới hạn thiệt hại, không có hoàn tác, và không có nhật ký chống sửa.

Một lớp phê duyệt đúng nghĩa cần bốn thứ. Guardrail cứng không tắt được. Policy tách rời khỏi code. Hành động hoàn tác được. Nhật ký kiểm chứng được. Thiếu một trong bốn, lớp phê duyệt chỉ là hình thức.

### 1.4 Chi phí hạ tầng

Nền tảng thu thập log đầy đủ thường cần vài GB RAM cho thành phần tìm kiếm, cộng dung lượng đĩa tăng theo thời gian. Một đội chạy vài chục VPS thấy chi phí này lớn hơn giá trị nhận được trong giai đoạn đầu. Nhiều đội chọn không triển khai gì, và ở lại với một công cụ chặn IP theo regex.

---

## 2. Các hướng hiện có và giới hạn của chúng

| Hướng | Làm tốt | Thiếu |
| --- | --- | --- |
| Chặn IP theo log | Nhẹ, cài nhanh, hiệu quả với dò mật khẩu | Chỉ thấy một loại tín hiệu, không có ngữ cảnh, không có bằng chứng |
| Nền tảng thu thập log | Đầy đủ, tương quan đa nguồn, tuân thủ | Nặng, cần người biết đọc, chi phí hạ tầng cao |
| EDR thương mại | Sâu ở mức nhân, có đội hỗ trợ | Tính phí theo thiết bị, giả định có SOC phía sau |
| Quan sát container | Sâu ở mức syscall trong container | Tập trung Kubernetes, không phủ tầng hệ điều hành và website |
| AI agent tự do | Linh hoạt, hiểu ngữ cảnh | Không có ràng buộc, không hoàn tác, không kiểm toán |

Điểm chung của các hướng này là chúng giải quyết một tầng. Không hướng nào giải quyết đồng thời ba việc: đọc dữ liệu thật trên máy, kết luận nhất quán, và kiểm soát hành động của AI.

---

## 3. Nguyên tắc thiết kế

### 3.1 Máy quyết định, mô hình diễn giải

Mỗi sự kiện đi kèm một khối kết luận do code sinh ra, gọi là triage. Khối này chứa mức độ, lý do, hành động đề xuất, câu hỏi cho người vận hành và trường `decided_by` ghi rõ nguồn là policy.

Đầu vào của quyết định là dữ kiện đã lưu. Cụ thể là danh sách quản trị theo CIDR, kết quả threat feed đã làm giàu, lịch sử đăng nhập cùng IP trong 14 ngày, cờ đăng nhập thành công sau nhiều lần sai, mức phơi nhiễm của cổng. Không đọc raw log hay nội dung tệp làm đầu vào, vì đó là bề mặt để kẻ tấn công chèn chỉ thị.

Lợi ích thứ nhất là tốc độ. Quyết định xong trong vòng chưa tới một giây, không phụ thuộc mạng hay nhà cung cấp model. Lợi ích thứ hai là khả năng kiểm toán. Cùng một sự kiện cho cùng một kết luận, nên khi khách hỏi vì sao hệ thống chặn IP này, câu trả lời nằm trong một đoạn code đọc được, thay vì một lần chạy mô hình không tái lập được.

Mô hình vẫn có việc. Nó đọc bằng chứng, đặt câu hỏi, và diễn giải cho người không chuyên. Khi bất đồng với policy, hệ thống ghi nhận cờ `verdict_overridden` và yêu cầu nêu bằng chứng mới. Mô hình được phép bất đồng, không được phép im lặng bất đồng.

### 3.2 Bằng chứng trước, kết luận sau

Mỗi sự kiện mang theo dữ liệu thô đủ để người khác kiểm tra lại. Khi sự kiện ở mức CRITICAL, hệ thống chụp ảnh pháp y gồm cây tiến trình, file descriptor đang mở, socket, ngữ cảnh tệp và log gần nhất. Ảnh chụp giới hạn dưới 200 ms và 64 KB để không làm chậm đường phát hiện.

Nguyên tắc này đặt ra một ràng buộc ngược: bằng chứng phải đủ, nhưng không được biến mọi cảnh báo thành một gói dữ liệu khổng lồ. Cách xử lý là phân tầng. Sự kiện mặc định gọn. Ảnh chụp pháp y chỉ sinh khi mức đủ cao. Dữ liệu nặng chỉ trả khi có yêu cầu rõ ràng.

### 3.3 Hành động phải hoàn tác được

Bốn hành động có đường lùi trực tiếp: chặn IP, cách ly tệp, khoá tài khoản, giới hạn tần suất Nginx. Cách ly tệp lưu mã băm, chủ sở hữu và thời điểm sửa, nên khôi phục đúng từng byte. Chặn IP có lệnh gỡ. Khoá tài khoản có lệnh mở.

Ba hành động không hoàn tác được: dừng tiến trình, xoá tệp, khởi động lại máy. Với ba hành động này, hệ thống không hứa điều mình không làm được. Kết quả trả về ghi rõ giới hạn đó, và cả ba luôn nằm ở mức cần người duyệt.

Cách tiếp cận này quan trọng hơn vẻ ngoài. Một hệ thống hứa hoàn tác mọi thứ sẽ bị phát hiện nói sai ở lần đầu tiên gặp hành động không lùi được. Một hệ thống nói rõ giới hạn của từng hành động thì người vận hành biết lúc nào phải cẩn thận.

### 3.4 Kênh ra ngoài, không mở cổng vào

Máy chủ trong nhiều môi trường nằm sau NAT, không có địa chỉ công khai, và việc mở cổng vào cần qua nhiều lớp phê duyệt. Fleet của DOmniGuard đảo chiều: node chủ động gọi ra Hub qua mTLS, Hub không gọi vào node.

Hệ quả vận hành là triển khai nhanh hơn nhiều. Không cần VPN, không cần mở cổng, không cần đổi firewall biên. Hệ quả bảo mật là bề mặt tấn công của Hub nhỏ hơn, vì không có listener chờ kết nối từ ngoài vào node.

Đánh đổi là Hub phải có địa chỉ cố định và chứng chỉ TLS. Nếu Hub chết, node vẫn phát hiện và chặn cục bộ, nhưng không nhận lệnh từ xa. Đây là đánh đổi có chủ đích, đã ghi trong đặc tả.

### 3.5 Kinh tế context cho AI

Một bài học đến từ chính quá trình phát triển. Một sự kiện 836 byte từng làm agent tốn 201.000 token, vì công cụ đọc trả về dữ liệu thô. Con số này không phải lý thuyết, nó xảy ra trong vận hành thật.

Từ đó, mọi công cụ đọc tuân theo bốn quy tắc. Chỉ trả trường làm thay đổi quyết định, dữ liệu nặng phải là tùy chọn. Không lặp lại thứ prompt đã có. Gộp thay vì liệt kê, ví dụ nhiều socket giống nhau thành một dòng kèm số lượng. Ẩn nhiễu hệ thống nhưng không ẩn bằng chứng, ví dụ socket loopback là nhiễu, còn kết nối từ ngoài vào cổng nội bộ thì không.

Có test khẳng định ngân sách byte cho cửa sổ mặc định, hiện là 10 sự kiện không quá 3.000 byte. Mục đích là để lần sau không ai vô tình nhồi lại payload vào đường đọc.

### 3.6 Ranh giới rõ với các lớp khác

DOmniGuard không cố thay thế SIEM. Sản phẩm không lưu log thô dài hạn và không làm tương quan đa nguồn quy mô lớn. Nó tạo ra sự kiện đã kết luận kèm bằng chứng, rồi đẩy sang hệ thống khác qua webhook hoặc syslog.

DOmniGuard cũng không thay control panel. Sản phẩm đọc cấu hình web server, render rule vào thư mục riêng, và in dòng include cho người vận hành. Việc tạo domain, cấp quota, quản lý mail và database vẫn thuộc panel.

Ranh giới này giữ sản phẩm nhỏ. Một sản phẩm cố làm mọi thứ sẽ nặng, đắt, và cuối cùng không làm tốt việc nào.

---

## 4. Kiến trúc tham chiếu

```text
        AI agent (MCP)          Telegram           SIEM / Prometheus
             │                     │                      │
             ▼                     ▼                      ▼
   ┌────────────────────────────────────────────────────────────┐
   │ DOmniGuard trên máy chủ Linux                              │
   │                                                            │
   │  MCP server ──► Guardrail ──► Policy ──► Phê duyệt HITL    │
   │       ▲                                        │           │
   │       │                                        ▼           │
   │  Watcher · Monitor · Rule · Threat intel ──► Executor      │
   │       │                                        │           │
   │       └──────► Triage tất định ◄───────────────┘           │
   │                                                            │
   │  SQLite WAL: sự kiện · outbox · audit chuỗi băm · phê duyệt│
   └───────────────────────────┬────────────────────────────────┘
                               │ mTLS, node gọi ra ngoài
                               ▼
   ┌────────────────────────────────────────────────────────────┐
   │ Fleet Hub: đăng ký node · sự kiện · lệnh · policy bundle   │
   │ có chữ ký · giao diện web · Prometheus                     │
   └────────────────────────────────────────────────────────────┘
```

Luồng một sự kiện đi qua năm bước. Watcher phát hiện. Rule và threat intel làm giàu. Triage tính kết luận. Outbox lưu cục bộ rồi gửi webhook. Nếu có hành động, yêu cầu vào hàng đợi phê duyệt và chờ người quyết.

Triage chạy trước webhook. Nhờ vậy kết luận có sẵn trước khi bất kỳ AI agent nào đọc. Agent nhận một sự kiện đã có ý kiến, thay vì một đống dữ liệu thô.

---

## 5. Kiểm chứng kỹ thuật

### 5.1 Số liệu đếm từ mã nguồn

| Hạng mục | Giá trị | Cách đếm |
| --- | --- | --- |
| Công cụ MCP | 48, gồm 28 đọc và 20 hành động | Đếm lời gọi đăng ký công cụ trong `internal/tools` |
| Rule MITRE | 29, bốn gói YAML | Đếm `id` trong `configs/rules/*.yaml` |
| Tiêu chí CIS | 26, Level 1 | Đếm `ID` trong `internal/posture/posture.go` |
| Threat feed mặc định | 4 | Đọc `configs/config.example.yaml` |
| Package nội bộ | 39 | Đếm thư mục trong `internal/` |
| Dòng Go | Khoảng 63.800 | `wc -l` trên toàn bộ tệp `.go` |
| Tệp test | 109 | Đếm `*_test.go` |

Bốn con số đầu là hợp đồng giữa tài liệu và code. Chúng được kiểm lại bằng lệnh ghi trong `README.md` của thư mục tài liệu này.

### 5.2 So sánh định tính

Bảng dưới lấy từ tài liệu đối chiếu nội bộ, đếm trên code phiên bản 0.9.2 và cập nhật theo các bản sau. Cột đối thủ mô tả năng lực công bố của họ, không phải kết quả đo độc lập.

| Sản phẩm | Telemetry runtime | Container | Lỗ hổng và tuân thủ | Phản ứng | Chi phí |
| --- | --- | --- | --- | --- | --- |
| DOmniGuard 0.15.1 | tracefs, auditd, FIM, logtail, socket, gói cài, DNS | Đọc metadata, có công cụ tạm dừng và cắt mạng | KEV, OSV, EPSS, vá ảo, CIS 26 tiêu chí | 20 hành động, guardrail, HITL, hoàn tác, fleet | Một binary, 256 MB |
| Fail2Ban | Log văn bản | Không | Không | Chặn IP theo regex | Rất nhẹ |
| CrowdSec | Log cộng WAF | Không | Không | Bouncer, chia sẻ cộng đồng | Nhẹ |
| OSSEC | Log, FIM, kiểm tra rootkit | Không | Policy cơ bản | Script phản ứng | Trung bình |
| Wazuh | Log, FIM, syscollector, auditd | Một phần | Phát hiện lỗ hổng mạnh, SCA đầy đủ | Script, SOAR bên ngoài | Nặng |
| Falco | eBPF đa syscall | Rất sâu | Không | Chỉ cảnh báo | Nhẹ |
| osquery | SQL trên hệ điều hành | Một phần | Kiểm kê, lỗ hổng | Chủ yếu đọc | Nhẹ |
| EDR SaaS | eBPF hoặc sensor nhân | Sâu | Nhiều | Cô lập, dừng, hoàn tác | Cao |

Điểm khác biệt của DOmniGuard nằm ở chỗ kết hợp bốn thứ trong cùng một binary: daemon tự chủ, bề mặt MCP cho AI, guardrail ba tầng có hoàn tác, và fleet chỉ mở kết nối ra ngoài.

### 5.3 Những gì chưa đo

Chưa có benchmark tải. Con số 256 MB là trần cấu hình. Mức tiêu thụ thực dưới tải cao nhất chưa được đo. Con số dưới một giây cho quyết định phản xạ là mục tiêu thiết kế ghi trong đặc tả.

Chưa có đo false positive trên tập dữ liệu công khai. Tỷ lệ này phụ thuộc môi trường, nên phải đo tại khách trong giai đoạn chạy thử.

Chưa có chứng nhận bảo mật độc lập. Báo cáo CIS ghi nhận cấu hình, và không thay thế chứng nhận tuân thủ.

Chưa có case study khách hàng thật. Phần này sẽ bổ sung khi có khách cho phép công bố.

---

## 6. Xu hướng công nghệ và vị trí của sản phẩm

### 6.1 MCP trở thành giao diện chuẩn cho agent

Giao thức Model Context Protocol đang được nhiều công cụ lập trình hỗ trợ. Một sản phẩm bảo mật hưởng lợi ở chỗ không phải viết tích hợp riêng cho từng agent. Cùng một bộ công cụ phục vụ Claude, Cursor, agent nội bộ hoặc nền tảng AI của khách.

Rủi ro đi kèm là nội dung do kẻ tấn công đặt vào log có thể trở thành chỉ thị cho agent. DOmniGuard xử lý bằng cách đánh dấu dữ liệu máy chủ là không tin cậy và loại bỏ ký tự điều khiển trước khi trả về.

### 6.2 Tất định quay lại làm trung tâm

Sau giai đoạn thử nghiệm mô hình ngôn ngữ trong vận hành, nhiều đội nhận ra rằng phần quyết định không nên giao cho mô hình. Mô hình giỏi diễn giải và đặt câu hỏi. Mô hình không giỏi đảm bảo cùng một đầu vào cho cùng một đầu ra, và không đưa ra được lý do kiểm toán được.

DOmniGuard đặt phần quyết định trong code và giữ mô hình ở vai trò diễn giải. Đây là hướng đi ngược với trào lưu "để agent tự lo", và đó là điểm mạnh khi làm việc với đội bảo mật.

### 6.3 Chuỗi cung ứng phần mềm trở thành điều kiện mua sắm

Khách doanh nghiệp ngày càng yêu cầu SBOM và chữ ký số trước khi cài phần mềm bảo mật. DOmniGuard phát hành SBOM CycloneDX và chữ ký cosign keyless cho mỗi bản. Đây là yêu cầu kỹ thuật đã thành điều kiện mua sắm.

### 6.4 Fleet đảo chiều kết nối

Mô hình node gọi ra Hub phù hợp với thực tế hạ tầng: máy chủ nằm sau NAT, không có IP công khai, firewall biên ít khi mở thêm cổng cho một công cụ mới. Hướng này cũng giảm bề mặt tấn công của Hub.

---

## 7. Giới hạn và việc cần làm tiếp

### 7.1 Giới hạn kỹ thuật

Chưa có eBPF CO-RE. Đây là khoảng trống lớn nhất so với các sản phẩm quan sát container. Bản hiện tại dùng tracefs, auditd và dự phòng `/proc`, đủ cho phần lớn tín hiệu nhưng không bắt được mọi syscall và có chi phí CPU cao hơn khi quét.

Chưa có YARA. Việc quét nội dung tệp theo chữ ký YARA cần thư viện C, đi ngược mục tiêu binary tĩnh. Đây là đánh đổi có chủ đích, đã ghi trong lộ trình.

Chưa có HA nhiều Hub và đa khách hàng. Một Hub phục vụ một fleet. Với khách có nhiều đơn vị trực thuộc, cần một Hub riêng cho từng đơn vị.

### 7.2 Giới hạn vận hành

Không kèm đội trực 24/7. Khách tự vận hành hoặc qua đối tác. Đây là mô hình sản phẩm đã chọn.

Không tự vá hệ điều hành. Phát hiện lỗ hổng và đề xuất, nhưng việc nâng cấp gói thuộc khách.

### 7.3 Việc cần đo trong giai đoạn tới

Đo mức tiêu thụ bộ nhớ và CPU dưới tải thật, gồm trường hợp nhiều sự kiện đồng thời. Đo false positive trên từng nhóm khách. Đo thời gian từ lúc sự kiện phát đến lúc có kết luận trong điều kiện mạng chậm.

Ba phép đo này quyết định phần lớn giá trị thương mại của sản phẩm, nên cần làm trước khi mở rộng tính năng.

---

## 8. Kết luận

Bài toán bảo vệ máy chủ Linux có đủ công cụ. Chỗ thiếu là một lớp nối các tín hiệu lại, kết luận nhất quán, và kiểm soát hành động của AI. DOmniGuard chọn làm đúng lớp đó, giữ binary nhỏ, giữ dữ liệu tại chỗ, và giữ người ở vị trí quyết định cuối cùng.

Ba nguyên tắc quyết định thành công của hướng này. Máy quyết định để kết luận kiểm toán được. Hành động phải hoàn tác được hoặc phải nói rõ là không. Dữ liệu trả cho AI phải gọn, vì context là chi phí thật.

Phần còn thiếu, gồm eBPF, HA và chứng nhận, là việc của các bản sau. Bài này không hứa những thứ đó đã có.
