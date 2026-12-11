---
title: "Dila — Danh mục sản phẩm và module"
---

# Danh mục sản phẩm Dila

Dila gồm ba thành phần độc lập, nối với nhau bằng hợp đồng giao diện rõ ràng. Bạn chọn bề mặt hợp với cách làm việc của mình.

## 1. Toàn cảnh

| Mã | Thành phần | Dành cho | Chạy ở đâu |
|---|---|---|---|
| **D1** | Lõi Dila (CLI, TUI, API, ACP, gateway) | Người kỹ thuật, vận hành | Máy cá nhân, VPS |
| **D2** | App desktop Dila | Người dùng phổ thông | macOS (hiện có), Windows và Linux theo yêu cầu |
| **D3** | Dila Cloud (đăng nhập, hạn mức, relay model, cập nhật) | Mọi người dùng, quản trị | Cloudflare |
| — | Kênh chat (20 adapter) | Nhóm làm việc qua chat | Qua D1 |
| — | Mobile | — | Dự kiến, chưa phát hành |

## 2. Các module chức năng

| Module | Làm gì | Có trong |
|---|---|---|
| **Hội thoại agent** | Vòng lặp hỏi, gọi công cụ, quan sát; trả lời theo thời gian thực; nén ngữ cảnh | D1, D2 |
| **Duyệt và an toàn** | 5 chế độ, 3 tầng công cụ, danh sách cấm tuyệt đối, thẻ duyệt tiếng Việt | D1, D2 |
| **Tệp và lệnh** | Đọc, ghi, sửa, tìm tệp; chạy lệnh có timeout; tiến trình nền; checkpoint và `/rollback` | D1, D2 |
| **Tích hợp** | Google Drive, Gmail/SMTP, MCP. Công cụ chỉ xuất hiện khi đã kết nối | D2 |
| **Phiên và trí nhớ** | Lưu từng lượt vào SQLite, tìm kiếm toàn văn (có tiếng Việt có dấu), trí nhớ dài hạn, nhiều profile | D1, D2 |
| **Điều khiển lượt** | `/steer`, `/queue`, `/background`, `/stop`, `/retry`, `/undo`, `/goal` | D1, D2 |
| **Skill** | Đóng gói quy trình bằng `SKILL.md`, tự phát hiện | D1, D2 |
| **Cron** | Việc định kỳ, trả kết quả về kênh chọn trước | D1 |
| **Kanban** | Bảng việc, giao thẻ cho agent | D1 |
| **Giọng nói** | Đọc văn bản thành tiếng | D1, D2 |
| **Plugin** | Hook tuỳ biến (Rhai), không vượt cổng bảo mật | D1 |
| **Gateway** | 20 kênh: Telegram, Discord, Slack, WhatsApp, Signal, Matrix, Mattermost, Teams, iMessage/BlueBubbles, LINE, WeChat, QQ, DingTalk, Feishu, WeCom, Google Chat, SMS, Email, ntfy, Home Assistant | D1 |
| **Cập nhật** | Kiểm tra mỗi 6 giờ, chữ ký minisign, cài nền | D2 |
| **Tài khoản và hạn mức** | Đăng nhập thiết bị, xem hạn mức, nâng gói | D3 |
| **Quản trị** | Catalog model, nhà cung cấp, gói cước, theo dõi sử dụng | D3 |

## 3. Chọn gói theo nhu cầu

| Nhu cầu | Gói gợi ý |
|---|---|
| Làm quen, việc nhẹ | Free |
| Dùng đều đặn mỗi tuần | Starter |
| Dùng hằng ngày | Pro |
| Việc nặng, nhiều tác vụ song song | Premium |
| Nhóm cần dùng chung hạn mức | Team |
| Tổ chức lớn, hoá đơn VAT, hỗ trợ triển khai | Enterprise |

Chi tiết số liệu từng gói: xem Datasheet (mục Gói và hạn mức).

## 4. Liên hệ

dila.like.ai.vn · support@dsoft.ai.vn
