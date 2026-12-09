# Đề xuất triển khai DOmniGuard

Tài liệu dùng để chào thầu và thống nhất phạm vi với từng khách. Mẫu này giả định khách có một nhóm máy chủ Linux cần bảo vệ, chưa có trung tâm điều hành an ninh riêng, và muốn đưa AI vào quy trình ứng cứu nhưng chưa có cơ chế kiểm soát quyền hạn của AI.

Các mục đánh dấu `[cần điền]` phải được hai bên thống nhất trước khi ký. Những mục này không có trong mã nguồn sản phẩm, nên không thể tự suy ra.

---

## 1. Tóm tắt

DOmniGuard là daemon bảo mật chạy trên máy chủ Linux, phát hiện tấn công từ dữ liệu thật, kết luận bằng luật tất định, và mở dữ liệu cho AI agent điều tra. Mọi hành động thay đổi hệ thống phải qua người duyệt và ghi vào nhật ký chống sửa.

Đề xuất này chia việc thành bốn giai đoạn trong `[cần điền]` tuần, bắt đầu bằng một nhóm nhỏ chạy chế độ phát hiện để đo false positive, rồi mới mở rộng và chuyển sang chế độ thi hành. Mục tiêu là sau giai đoạn một, khách có dữ liệu thật để quyết định có mở rộng hay không, thay vì ký hợp đồng toàn bộ ngay từ đầu.

---

## 2. Bối cảnh và mục tiêu

### 2.1 Hiện trạng giả định

Khách đang chạy `[cần điền]` máy chủ Linux, gồm `[cần điền]` máy production và `[cần điền]` máy staging. Hệ điều hành thuộc nhóm Debian/Ubuntu và RHEL/Rocky/Alma. Một số máy chạy Docker hoặc Podman. Một số máy phục vụ website cho khách hàng.

Cảnh báo hiện có đến từ nhiều nguồn rời rạc. Người trực không có một chỗ để trả lời ba câu hỏi: cảnh báo này có thật không, ai có quyền xử lý, và sau khi xử lý lấy gì chứng minh.

### 2.2 Mục tiêu

Giảm thời gian từ lúc có dấu hiệu tấn công đến lúc có kết luận và hành động. Chuẩn hoá việc ai được làm gì, với bằng chứng lưu lại. Có báo cáo cấu hình bảo mật để đối chiếu định kỳ. Đưa AI vào hỗ trợ điều tra mà không trao quyền tự quyết.

### 2.3 Thước đo thành công

Bốn chỉ số, đo được trong giai đoạn chạy thử.

| Chỉ số | Cách đo | Ngưỡng đề xuất |
| --- | --- | --- |
| Thời gian có kết luận | Từ lúc sự kiện được ghi đến lúc có khối triage | Dưới một giây, theo đặc tả |
| Tỷ lệ false positive | Số sự kiện bị đánh dấu benign trên tổng số sự kiện HIGH trở lên | `[cần điền]`, đo trong tuần chạy thử |
| Tỷ lệ hành động có hoàn tác | Số hành động có đường lùi trên tổng số hành động đã thi hành | Ghi nhận, không đặt ngưỡng |
| Tỷ lệ máy chủ đã cài | Số node online trên tổng số máy trong phạm vi | 100% trước khi bàn giao |

Con số false positive phải đo từ môi trường thật của khách, không lấy từ tài liệu bán hàng. Repo chưa có benchmark tải và chưa có số liệu false positive trên tập dữ liệu công khai.

---

## 3. Phạm vi

### 3.1 Trong phạm vi

Cài đặt agent trên máy chủ Linux thuộc danh sách hai bên thống nhất. Cài Fleet Hub nếu khách có từ hai máy trở lên. Cấu hình chính sách phê duyệt, danh sách IP quản trị, danh sách dịch vụ được phép và danh sách tiến trình bảo vệ. Kết nối kênh cảnh báo. Chạy chế độ phát hiện trong giai đoạn đo lường. Chuyển sang chế độ thi hành sau khi hai bên xác nhận. Đào tạo người trực và bàn giao tài liệu vận hành.

### 3.2 Ngoài phạm vi

Thiết kế lại hạ tầng mạng, firewall biên và VPN của khách. Vá lỗ hổng hệ điều hành hoặc nâng cấp gói phần mềm. Vận hành trung tâm điều hành an ninh 24/7. Xử lý sự cố trên hệ thống không cài agent. Cấu hình và vận hành nền tảng AI phía trên nếu khách dùng bên thứ ba. Tích hợp với SIEM ngoài phạm vi cấu hình webhook hoặc syslog.

---

## 4. Kiến trúc triển khai

### 4.1 Mô hình một máy

Chỉ chạy daemon trên máy chủ, không cần Hub. Phù hợp VPS đơn lẻ hoặc môi trường thử nghiệm. Cảnh báo đi thẳng qua webhook hoặc Telegram.

### 4.2 Mô hình fleet

Một Hub đặt tại `[cần điền]`, nhiều node gọi ra ngoài qua mTLS. Node không mở cổng vào. Phù hợp nhóm máy sau NAT hoặc môi trường không cho mở cổng trực tiếp.

```text
   AI agent (MCP)        Telegram         Prometheus / SIEM
        │                   │                    │
        ▼                   ▼                    ▼
   ┌──────────────────────────────────────────────────────┐
   │ DOmniGuard trên từng máy chủ                         │
   │  MCP server → Guardrail → Policy → Phê duyệt HITL    │
   │  Watcher · Monitor · Rule · Threat intel · Triage    │
   │  SQLite WAL: sự kiện, outbox, audit chuỗi băm        │
   └────────────────────────┬─────────────────────────────┘
                            │ mTLS, node gọi ra ngoài
                            ▼
   ┌──────────────────────────────────────────────────────┐
   │ Fleet Hub: đăng ký node, sự kiện, lệnh, policy       │
   │ bundle có chữ ký, giao diện web, Prometheus          │
   └──────────────────────────────────────────────────────┘
```

### 4.3 Yêu cầu hạ tầng

Máy chủ chạy Linux, quyền root, có kết nối ra ngoài tới Hub hoặc tới đích webhook. Hub cần `[cần điền]` vCPU, `[cần điền]` GB RAM, dung lượng đĩa `[cần điền]` GB và một tên miền hoặc địa chỉ IP cố định. Cổng Hub cấu hình được, trình cài mặc định `:9443`. Giao diện quản trị và API cho node dùng chung cổng này.

---

## 5. Lộ trình

| Giai đoạn | Nội dung | Thời lượng | Kết quả bàn giao |
| --- | --- | --- | --- |
| 0. Khảo sát | Đếm máy, xác định hệ điều hành, firewall, dịch vụ trọng yếu, kênh cảnh báo, danh sách IP quản trị | `[cần điền]` ngày | Biên bản khảo sát và danh sách máy trong phạm vi |
| 1. Cài đặt và chạy thử | Cài Hub và tối đa `[cần điền]` node, cấu hình policy, chạy chế độ phát hiện | `[cần điền]` tuần | Node online, cảnh báo chạy, báo cáo false positive tuần đầu |
| 2. Đo lường và tinh chỉnh | Đo false positive, chỉnh ngưỡng, thêm ngoại lệ có kiểm soát, huấn luyện người trực | `[cần điền]` tuần | Bảng ngưỡng đã chốt, biên bản nghiệm thu giai đoạn 1 |
| 3. Mở rộng | Cài phần còn lại của fleet, bật Hosting Guard nếu có, bật chế độ thi hành | `[cần điền]` tuần | Toàn bộ node online, chạy chế độ thi hành |
| 4. Bàn giao | Chạy báo cáo CIS, kiểm tra audit, đào tạo, bàn giao tài liệu | `[cần điền]` ngày | Hồ sơ nghiệm thu và tài liệu vận hành |

Điểm dừng giữa giai đoạn 1 và 2 là bắt buộc. Nếu false positive vượt ngưỡng hai bên đã thống nhất, dừng lại để chỉnh thay vì mở rộng.

---

## 6. Sản phẩm bàn giao

Danh sách máy chủ trong phạm vi, kèm hệ điều hành, phiên bản và trạng thái cài đặt.

Bộ cấu hình đã chốt, gồm policy, danh sách IP quản trị, danh sách dịch vụ, danh sách tiến trình bảo vệ và ngưỡng cảnh báo.

Báo cáo CIS Level 1 cho từng máy, định dạng HTML tự chứa.

Báo cáo false positive của giai đoạn chạy thử, kèm danh sách ngoại lệ đã thêm và lý do.

Hướng dẫn vận hành cho người trực, gồm cách đọc cảnh báo, cách duyệt hành động, cách hoàn tác và cách kiểm tra nhật ký.

Biên bản đào tạo và biên bản nghiệm thu theo tiêu chí ở mục 9.

---

## 7. Mô hình chi phí

Repo không có bảng giá, nên mục này để trống có chủ đích. Đơn vị cung cấp điền theo cấu trúc sau.

| Hạng mục | Cách tính | Đơn giá |
| --- | --- | --- |
| Giấy phép agent | Theo số máy chủ hoặc theo fleet | `[cần điền]` |
| Giấy phép Hub | Theo số Hub hoặc theo fleet | `[cần điền]` |
| Cài đặt và cấu hình | Theo giai đoạn 0 đến 2 | `[cần điền]` |
| Mở rộng và bàn giao | Theo giai đoạn 3 và 4 | `[cần điền]` |
| Hỗ trợ định kỳ | Theo tháng hoặc theo năm | `[cần điền]` |
| Đào tạo thêm | Theo buổi | `[cần điền]` |

Giấy phép hiện tại của sản phẩm là độc quyền theo ghi chú trong `README.md`. Điều khoản thương mại cụ thể do hai bên ký riêng.

---

## 8. Cam kết dịch vụ đề xuất

Repo không có văn bản SLA. Bảng dưới là mức đề xuất để hai bên thương lượng. Cam kết chỉ có hiệu lực khi hai bên ký.

| Hạng mục | Mức đề xuất | Ghi chú |
| --- | --- | --- |
| Thời gian phản hồi sự cố P1 | `[cần điền]` giờ | P1 là mất dữ liệu hoặc máy chủ bị chiếm quyền |
| Thời gian phản hồi sự cố P2 | `[cần điền]` giờ | P2 là cảnh báo HIGH chưa xác định được nguyên nhân |
| Kênh tiếp nhận | Telegram nhóm, email, điện thoại | Thống nhất trong biên bản |
| Thời gian khắc phục | Không cam kết cố định | Phụ thuộc bản chất sự cố |
| Cập nhật bản vá | Theo bản phát hành | Qua apt hoặc dnf |
| Thời gian bảo trì | `[cần điền]` | Thông báo trước `[cần điền]` ngày |

Một điểm phải nói rõ: DOmniGuard không kèm đội trực 24/7. Nếu khách cần mô hình đó, hai bên phải thoả thuận riêng hoặc dùng đối tác vận hành.

---

## 9. Tiêu chí nghiệm thu

Đặc tả sản phẩm có 32 tiêu chí nghiệm thu, kiểm chứng được trong môi trường khách mà không cần đọc mã nguồn. Đề xuất này chọn ra nhóm tiêu chí bắt buộc cho từng giai đoạn.

### 9.1 Giai đoạn 1

Cấu hình sai bị từ chối kèm mã lỗi và chỉ đúng trường. Tệp bí mật có quyền 0644 bị từ chối. Sửa cấu hình nóng có hiệu lực trong 2 giây. Đăng nhập SSH thất bại nhiều lần sinh đúng sự kiện và đúng mức. Cổng lạ sinh cảnh báo, tiến trình tin cậy đủ năm điều kiện thì không sinh cảnh báo. MCP không token trả 401, token chỉ đọc gọi công cụ hành động trả `POLICY_DENIED`.

### 9.2 Giai đoạn 2

Yêu cầu cần duyệt trả `pending_approval`, Telegram nhận thẻ có nút, duyệt thì chạy, từ chối thì dừng, quá hạn thì hết hiệu lực. Chạy thử không tạo mã hành động và không chạm hệ thống. Chặn IP nội bộ hoặc IP quản trị bị từ chối kèm `GUARDRAIL_VIOLATION`. Hoàn tác chặn IP, cách ly tệp, khoá tài khoản thành công và đánh dấu hành động gốc.

### 9.3 Giai đoạn 3

Agent đăng ký bằng mã tham gia thành công, mã hết hạn hoặc dùng lại bị từ chối. mTLS bật thì thiếu chứng chỉ client trả 403. Rule bundle sai chữ ký bị từ chối. Cô lập mạng giữ được SSH quản trị và mTLS về Hub, hết thời hạn thì tự mở.

### 9.4 Giai đoạn 4

Sửa một dòng audit thì `domniguard audit verify` phát hiện đúng bản ghi. Nâng cấp giữ nguyên cấu hình và bí mật. Gỡ cài đặt thông báo rời fleet, không tạo cảnh báo mất kết nối giả. Báo cáo CIS chạy được và mở được trên máy không có mạng.

---

## 10. Phân công trách nhiệm

R là người thực hiện, A là người chịu trách nhiệm cuối, C là người được hỏi ý, I là người được thông báo.

| Việc | Khách | Đơn vị cung cấp |
| --- | --- | --- |
| Cấp quyền root và tài khoản truy cập | A, R | C |
| Mở kết nối ra ngoài tới Hub | A, R | C |
| Cài đặt Hub và agent | C | A, R |
| Chốt danh sách IP quản trị và dịch vụ trọng yếu | A, R | C |
| Cấu hình policy và ngưỡng | C | A, R |
| Kết nối Telegram hoặc kênh cảnh báo | A, R | C |
| Chạy chế độ phát hiện và đo false positive | A | R |
| Quyết định chuyển sang chế độ thi hành | A | C |
| Đào tạo người trực | C | A, R |
| Vận hành hằng ngày sau bàn giao | A, R | C |
| Vá lỗ hổng hệ điều hành | A, R | I |

---

## 11. Rủi ro

| Rủi ro | Khả năng | Ảnh hưởng | Cách xử lý |
| --- | --- | --- | --- |
| False positive cao trong tuần đầu | Trung bình | Người trực mất tin | Đo trước khi chuyển sang thi hành, thêm ngoại lệ có ghi vết |
| Máy chủ không mở được kết nối ra ngoài | Thấp | Không tham gia fleet | Kiểm tra trước ở giai đoạn khảo sát, dùng chế độ một máy nếu cần |
| Khách dùng firewall hoặc dịch vụ ngoài danh sách hỗ trợ | Thấp | Một số hành động không chạy | Ghi nhận ở khảo sát, dùng webhook hoặc syslog thay thế |
| Mất Hub | Thấp | Không nhận lệnh từ xa | Agent vẫn phát hiện và chặn cục bộ, đây là thiết kế có chủ đích |
| Người trực duyệt sai | Trung bình | Hành động không mong muốn | Đào tạo, dùng hoàn tác, audit chuỗi băm để truy vết |
| Chưa có chứng nhận bảo mật | Cao | Vướng mua sắm | Nêu rõ từ đầu, bổ sung hồ sơ kỹ thuật thay thế |

---

## 12. Giả định và trách nhiệm

Khách chịu trách nhiệm cấp quyền truy cập, mở đường mạng và cử người phối hợp trong các mốc đã thống nhất. Đơn vị cung cấp chịu trách nhiệm cài đặt đúng phạm vi, cấu hình đúng chính sách và đào tạo đủ để người trực tự vận hành.

Mọi thay đổi phạm vi phát sinh trong quá trình triển khai phải được ghi thành phụ lục, không tự động gộp vào hợp đồng chính.

---

## 13. Bảo mật và tuân thủ

Dữ liệu nằm trên máy khách hàng. DOmniGuard không gửi dữ liệu ra ngoài trừ đích đã cấu hình, gồm webhook, Hub và Telegram. Bí mật đọc từ tệp quyền 0600, từ chối khởi động nếu quyền lỏng hơn. So sánh token và chữ ký theo hằng thời gian. Kênh fleet dùng TLS 1.2 trở lên và mTLS.

Sản phẩm hiện chưa có chứng nhận SOC 2, ISO 27001 hay PCI DSS. Báo cáo CIS Level 1 ghi nhận cấu hình, và không thay thế chứng nhận tuân thủ. Khách cần chứng nhận thì hai bên phải lên kế hoạch riêng.
