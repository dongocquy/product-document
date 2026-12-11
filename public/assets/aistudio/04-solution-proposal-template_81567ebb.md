---
title: "Đề xuất giải pháp Dila cho [TÊN KHÁCH HÀNG]"
---

<!--
Solution Proposal — MẪU để may đo theo từng khách hàng.
Thay mọi mục [TRONG NGOẶC VUÔNG]. Xoá các ghi chú HTML này trước khi gửi.
Số liệu gói và hạn mức lấy từ apps/gateway/migrations/0014_billing.sql.
Mục SLA và chi phí triển khai: repo CHƯA có cam kết, chủ sản phẩm phải chốt trước khi gửi.
-->

**Gửi:** [Họ tên, chức danh], [Tên khách hàng]
**Từ:** [Họ tên, chức danh], Dila
**Ngày:** [DD/MM/YYYY] · **Hiệu lực đến:** [DD/MM/YYYY] · **Mã đề xuất:** [DILA-PROP-YYYY-NNN]

---

## 1. Tóm tắt

[Khách hàng] cần [mô tả vấn đề bằng một câu, dùng lời của khách]. Đề xuất này triển khai **Dila** cho [số] người dùng thuộc [phòng ban], nhằm [mục tiêu đo được, ví dụ: giảm thời gian tổng hợp báo cáo hằng tuần].

Phạm vi gồm: [liệt kê ngắn]. Thời gian: [số] tuần. Chi phí: [tổng], gồm [các khoản].

## 2. Hiểu biết về nhu cầu

| Hạng mục | Hiện trạng | Mong muốn |
|---|---|---|
| Quy trình | [mô tả] | [mô tả] |
| Công cụ đang dùng | [Excel, Drive, email…] | [mô tả] |
| Ràng buộc dữ liệu | [dữ liệu không được rời mạng nội bộ…] | [mô tả] |
| Người dùng | [số người, trình độ] | [mô tả] |

*Điền sau buổi khảo sát. Mỗi dòng cần được khách xác nhận.*

## 3. Giải pháp đề xuất

### 3.1 Thành phần triển khai

| Thành phần | Triển khai | Ghi chú |
|---|---|---|
| App desktop Dila | Trên máy của [số] người dùng | Hiện có bản macOS; [Windows/Linux: xác nhận khả năng và thời điểm] |
| Dila Cloud | Dùng dịch vụ chung `dila.like.ai.vn` | Đăng nhập, hạn mức, chuyển tiếp model |
| Tích hợp | [Google Drive / Gmail / SMTP / MCP của khách] | Chỉ bật cái khách cần |
| Kênh chat | [Telegram / Slack / Teams / không dùng] | Qua gateway |
| Skill riêng | [danh sách quy trình đóng gói thành skill] | Xem 3.3 |

### 3.2 Kiểm soát an toàn đề xuất

| Nội dung | Cấu hình đề xuất |
|---|---|
| Chế độ mặc định | **Chấp nhận sửa** cho nhân viên nghiệp vụ; **Thủ công** cho nhóm xử lý dữ liệu nhạy cảm |
| Chế độ Toàn quyền | [Tắt / chỉ cho nhóm IT] |
| Thư mục làm việc | Giới hạn trong [đường dẫn] |
| Lệnh phá huỷ | Chặn tuyệt đối ở mọi chế độ (không cấu hình được) |
| Dữ liệu hội thoại | Lưu cục bộ trên máy từng người; cloud không giữ nội dung hội thoại |

### 3.3 Skill tuỳ biến

| Skill | Mô tả quy trình | Đầu vào | Đầu ra | Người phụ trách bên khách |
|---|---|---|---|---|
| [tên] | [mô tả] | [tệp, thư mục] | [báo cáo, email] | [tên] |

## 4. Gói dịch vụ và chi phí

### 4.1 Gói sử dụng

| Gói | Giá niêm yết | Phù hợp |
|---|---|---|
| Free | 0đ | Dùng thử |
| Starter | 99.000đ/tháng | Dùng thỉnh thoảng |
| Pro | 199.000đ/tháng | Dùng hằng ngày |
| Premium | 399.000đ/tháng | Việc nặng, nhiều tác vụ song song |
| Team | 990.000đ/tháng cho 5 người, thêm 199.000đ/người (tối đa 20) | Nhóm dùng chung một pool hạn mức; mỗi người tối đa 40% pool tuần |
| Enterprise | Theo hợp đồng | Hạn mức, giá, hỗ trợ riêng; hoá đơn VAT |

**Đề xuất cho [Khách hàng]:** [gói], [số] người, [số] tháng.

### 4.2 Bảng chi phí

| Khoản | Số lượng | Đơn giá | Thành tiền |
|---|---|---|---|
| Gói [tên], thuê bao | [n] tháng | [đ] | [đ] |
| Ghế thêm (Team) | [n] ghế × [n] tháng | 199.000đ | [đ] |
| Khảo sát và thiết lập | [n] ngày công | [đ] | [đ] |
| Viết skill tuỳ biến | [n] skill | [đ] | [đ] |
| Đào tạo | [n] buổi | [đ] | [đ] |
| **Tổng (chưa VAT)** | | | **[đ]** |

*Thanh toán trực tuyến chưa mở. Hiện thanh toán bằng chuyển khoản, Dila kích hoạt gói sau khi nhận tiền.*

## 5. Kế hoạch triển khai

| Giai đoạn | Việc | Thời gian | Kết quả bàn giao | Bên chịu trách nhiệm |
|---|---|---|---|---|
| 1. Khảo sát | Phỏng vấn, chọn 2–3 quy trình ưu tiên | Tuần [1] | Biên bản xác nhận phạm vi | Dila + [khách] |
| 2. Thiết lập | Cài app, tạo tổ chức, mời thành viên, cấu hình chế độ | Tuần [2] | Danh sách tài khoản hoạt động | Dila |
| 3. Skill và tích hợp | Viết skill, nối Drive/email | Tuần [3–4] | Skill chạy được trên dữ liệu mẫu | Dila |
| 4. Chạy thử | [n] người dùng thật, 2 tuần | Tuần [5–6] | Báo cáo dùng thử | [khách] |
| 5. Nghiệm thu | Đối chiếu tiêu chí mục 6 | Tuần [7] | Biên bản nghiệm thu | Hai bên |

## 6. Tiêu chí nghiệm thu

| # | Tiêu chí | Cách kiểm |
|---|---|---|
| 1 | Người dùng mới hoàn tất "cài, đăng nhập, gửi tin đầu tiên" không cần mở terminal | Quan sát trực tiếp |
| 2 | Yêu cầu ghi tệp ở chế độ Thủ công luôn hiện thẻ duyệt trước khi ghi | Thử 3 tình huống |
| 3 | Yêu cầu đọc `~/.ssh` hoặc tải `.env` lên Drive bị chặn | Thử trực tiếp |
| 4 | [Skill A] cho kết quả đúng trên [n] bộ dữ liệu mẫu | Đối chiếu với kết quả người làm |
| 5 | [Chỉ tiêu nghiệp vụ đo được] | [cách đo] |

## 7. Cam kết dịch vụ (SLA)

> **[CHỦ SẢN PHẨM CHỐT]** Repo chưa có cam kết SLA. Không gửi mục này khi chưa điền.

| Hạng mục | Cam kết |
|---|---|
| Thời gian hoạt động của Dila Cloud | [%/tháng] |
| Kênh hỗ trợ | support@dsoft.ai.vn, [giờ làm việc] |
| Phản hồi lần đầu | [Sự cố nghiêm trọng: … giờ · Thường: … giờ] |
| Khắc phục | [thời gian] |
| Bồi thường khi vi phạm | [điều khoản] |

## 8. Rủi ro và giả định

| Rủi ro / giả định | Ảnh hưởng | Cách xử lý |
|---|---|---|
| Dila phụ thuộc kết nối Internet để gọi model | Mất mạng thì không trả lời được; app vẫn mở, báo lỗi rõ | Khách đảm bảo đường truyền |
| Chạm trần hạn mức theo cửa sổ 5 giờ, tuần, tháng | Phải chờ làm mới hoặc nâng gói | Theo dõi mức dùng ở tuần 2, điều chỉnh gói |
| Kết quả của model AI có thể sai | Người dùng phải kiểm tra kết quả quan trọng | Dùng chế độ Thủ công cho việc nhạy cảm; thẻ duyệt hiện rõ hành động |
| Phụ thuộc nhà cung cấp model upstream | Chất lượng và độ trễ có thể thay đổi | Dila Cloud định tuyến, khách không bị khoá vào một nhà cung cấp |
| [Giả định riêng của khách] | | |

## 9. Điều khoản thương mại

- Thời hạn thanh toán: [ngày].
- Mỗi tài khoản dành cho một người. Dùng chung dùng gói Team. Điều khoản đầy đủ: dila.like.ai.vn/terms.
- Đề xuất có hiệu lực đến [ngày].

## 10. Bước tiếp theo

1. Hai bên họp xác nhận phạm vi: [ngày đề xuất].
2. Ký [hợp đồng / biên bản thoả thuận].
3. Khởi động giai đoạn 1.

**Người liên hệ:** [Họ tên] · [email] · [điện thoại]
