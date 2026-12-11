---
title: "Dila — Product Deck"
subtitle: "Trợ lý AI chạy trên máy bạn, làm việc thật, bạn giữ quyền quyết định"
---

<!--
Product / Sales Pitch Deck — 13 slide.
Nguồn số liệu: docs/specs/SRS-dila-ai.md (build 0.0.741), apps/gateway/migrations/0014_billing.sql.
Mục [CẦN BỔ SUNG] = repo chưa có dữ liệu, điền trước khi trình bày.
Xuất PPTX: pandoc 01-product-deck.md -o dila-deck.pptx
-->

# Dila

**Trợ lý AI chạy trên máy bạn. Làm việc thật. Bạn giữ quyền quyết định.**

Đọc tệp · sửa tệp · chạy lệnh · tìm web · tải lên Google Drive · gửi email

dila.like.ai.vn

# 1. Vấn đề

- Chatbot AI chỉ **trả lời**, không **làm**. Bạn vẫn phải tự chép, tự dán, tự chạy.
- Agent AI làm được việc thì lại đòi terminal, YAML, API key. Người không chuyên không dùng nổi.
- Giao quyền cho agent thì sợ nó xoá nhầm, lộ khoá, gửi nhầm thư.
- Dữ liệu công việc phải đẩy lên một dịch vụ cloud mà bạn không kiểm soát.

::: notes
Mở bằng câu hỏi: "Anh/chị đã bao giờ copy kết quả từ chatbot sang tệp thật chưa?"
:::

# 2. Giải pháp: Dila

Một app cài trên máy. Đăng nhập một lần. Giao việc bằng tiếng Việt.

- **Làm việc thật** trên tệp và thư mục của bạn
- **Hỏi trước khi làm** việc có rủi ro, bằng lời dễ hiểu
- **Dữ liệu ở lại máy**: hội thoại và tệp lưu cục bộ, cloud chỉ giữ tài khoản và hạn mức

# 3. Dila làm được gì

| Việc | Ví dụ |
|---|---|
| Tệp và thư mục | "Gom 40 hoá đơn PDF trong thư mục này, lập bảng tổng hợp" |
| Chạy lệnh | "Chạy test và sửa chỗ lỗi" |
| Tìm kiếm web | "So sánh 3 phương án này, kèm nguồn" |
| Google Drive | "Tải báo cáo lên thư mục Khách hàng/Quý 4" |
| Email | "Gửi bản tóm tắt kèm tệp cho nhóm" |
| Việc định kỳ | "Mỗi sáng 8 giờ, gửi tóm tắt qua Telegram" |

# 4. Bạn luôn biết Dila sắp làm gì

Năm chế độ, đổi được ngay giữa phiên:

| Chế độ | Ý nghĩa |
|---|---|
| Thủ công | Hỏi trước mọi việc ghi tệp hay chạy lệnh |
| Chấp nhận sửa | Tự sửa tệp trong workspace, hỏi khi chạy code, xoá, dùng mạng |
| Tự động | Tự chạy build/test, chỉ hỏi việc nguy hiểm |
| Lập kế hoạch | Chỉ đọc, trả về kế hoạch để bạn duyệt |
| Toàn quyền | Không hỏi. Lệnh phá huỷ vẫn bị chặn |

Thẻ duyệt hiện **đúng lệnh, đúng đường dẫn, đúng nội dung**, không đổ JSON.

# 5. An toàn nhiều lớp

1. **Danh sách cấm tuyệt đối**: `rm -rf /`, `mkfs`, fork bomb bị chặn kể cả ở chế độ Toàn quyền
2. **Phân tầng công cụ**: chỉ đọc, ghi trong workspace, nguy hiểm
3. **Duyệt thông minh**: lệnh mơ hồ được kiểm tra thêm; lỗi kiểm tra thì vẫn hỏi bạn
4. **Bạn quyết định** bằng thẻ duyệt rõ ràng

Chặn truy cập `~/.ssh`, `.env` và tệp ngoài thư mục cho phép. Có checkpoint để hoàn tác (`/rollback`).

# 6. Dữ liệu của bạn ở đâu

| Ở máy bạn | Ở cloud Dila |
|---|---|
| Hội thoại, tệp, trí nhớ | Danh tính đăng nhập |
| Token Google Drive, email | Hạn mức sử dụng |
| Cấu hình, skill, plugin | Đường chuyển tiếp tới model AI |

Dila không có khoá API của nhà cung cấp model trong app. Mọi yêu cầu đi qua một cổng duy nhất, có đo hạn mức.

# 7. Dùng ở đâu cũng được

- **App desktop**: mở là chat, không cần terminal
- **Terminal (TUI)** và **IDE**: cho người kỹ thuật
- **20 kênh chat**: Telegram, Slack, Discord, WhatsApp, Teams, LINE, WeChat, Email, Google Chat…
- Một trí nhớ, một lịch sử, nhiều nơi truy cập

::: notes
Chỉ nói 20 adapter đã có trong mã. Không có adapter Zalo, đừng hứa.
:::

# 8. Mở rộng được

- **Skill**: đóng gói quy trình riêng của công ty thành một thư mục `SKILL.md`
- **MCP**: nối công cụ bên ngoài, vẫn đi qua cổng duyệt
- **Plugin**: hook tuỳ biến, không vượt được cổng bảo mật
- **Kanban và Cron**: giao việc cho agent, chạy định kỳ

# 9. Case study

> **[CẦN BỔ SUNG]** Repo chưa có khách hàng thật để trích.
> Cần: tên tổ chức (hoặc ẩn danh được cho phép), bối cảnh, việc giao cho Dila, kết quả đo được (giờ tiết kiệm, số tệp xử lý).
> Không dùng số liệu giả định trên slide trình khách.

# 10. Bảng giá

| Gói | Giá | Hạn mức |
|---|---|---|
| Free | 0đ | 3 request mỗi 5 giờ |
| Starter | 99.000đ/tháng | Nền tảng |
| Pro | 199.000đ/tháng | Gấp 2 Starter ở mức 5 giờ |
| Premium | 399.000đ/tháng | Gấp 4 Starter |
| Team | 990.000đ/tháng (5 người) | Dùng chung pool, thêm 199.000đ/người |
| Enterprise | Liên hệ | Theo hợp đồng |

Hạn mức làm mới mỗi 5 giờ, mỗi tuần, mỗi tháng. Không phí ẩn, không tự gia hạn.

# 11. Lộ trình

**Đã có (build 0.0.741):** app desktop, 5 chế độ duyệt, Drive, email, MCP, skill, cron, gateway 20 kênh, cập nhật tự động có chữ ký.

**Kế tiếp:** thanh toán trực tuyến (hiện chuyển khoản, kích hoạt thủ công) · bản Linux và Windows theo yêu cầu · app mobile (dự kiến).

> **[CẦN BỔ SUNG]** Mốc ngày cụ thể do chủ sản phẩm chốt.

# 12. Bắt đầu

1. Tải app tại **dila.like.ai.vn**
2. Đăng nhập một lần bằng email
3. Chọn thư mục làm việc, giao việc đầu tiên

Gói Free có quà dùng thử những ngày đầu.

# Liên hệ

**Dila** · dila.like.ai.vn · support@dsoft.ai.vn

Gói Enterprise: gửi yêu cầu tại trang Bảng giá, bên em phản hồi qua email hoặc điện thoại.
