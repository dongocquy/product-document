---
title: "Dila — Datasheet kỹ thuật"
---

# Dila — Datasheet kỹ thuật

**Phiên bản tài liệu:** 1.0 · **Áp theo build:** 0.0.741 · **Nguồn:** `docs/specs/SRS-dila-ai.md`, `apps/gateway/migrations/0014_billing.sql`

> **Quy ước:** *Thực tế* = hành vi có trong mã tại build trên. *Mục tiêu thiết kế* = ngưỡng đặt ra nhưng chưa có số đo chính thức. Số đo benchmark chưa có sẽ ghi **[CHƯA ĐO]**.

## 1. Tổng quan

| Hạng mục | Giá trị |
|---|---|
| Sản phẩm | Dila (*Dedicated Intelligent Loyal Assistant*) |
| Kiến trúc | Lõi Rust một binary + app desktop Tauri 2 + Cloud (Cloudflare Workers, D1) |
| Giao diện | App desktop (SPA React 19 nhúng vào lõi), TUI, API tương thích OpenAI, ACP cho IDE, 20 kênh chat |
| Lưu trữ cục bộ | SQLite (nhúng, không cần cài thêm), tìm kiếm toàn văn FTS5 |
| Ngôn ngữ giao diện | Tiếng Việt |

## 2. Yêu cầu hệ thống

| Hạng mục | Yêu cầu |
|---|---|
| macOS | 12.0 trở lên, x86_64 và arm64. **Bản phát hành hiện có.** |
| Windows | 10 trở lên (WebView2 tải tự động). Build theo yêu cầu, chưa phát hành thường xuyên |
| Linux | AppImage. Build theo yêu cầu |
| Runtime ngoài | Không cần Python hay Node |
| RAM | ≥ 4 GB trống *(mục tiêu thiết kế)* |
| Đĩa | ≥ 300 MB *(mục tiêu thiết kế)* |
| Mạng | Bắt buộc để gọi model. App vẫn mở được khi offline và báo lỗi rõ |
| Cổng mạng | Chỉ `127.0.0.1`, cổng ngẫu nhiên. Không mở cổng ra LAN |

## 3. Hiệu năng *(mục tiêu thiết kế, [CHƯA ĐO])*

| Chỉ tiêu | Mục tiêu |
|---|---|
| Từ bấm icon đến ô chat dùng được | ≤ 5 s (SSD, mạng tốt) |
| Lõi sẵn sàng sau khi khởi động | ≤ 3 s (shell chờ tối đa 25 s) |
| Token đầu tiên hiện ra (không tính upstream) | ≤ 1,5 s |
| Tìm kiếm trên 10.000 tin nhắn | ≤ 200 ms |
| RAM khi nghỉ | ≤ 250 MB |
| Dung lượng bộ cài macOS | ≤ 60 MB |
| Dừng lượt đang chạy | ≤ 2 s |

## 4. Khả năng chịu tải và giới hạn

| Hạng mục | Giá trị thực tế |
|---|---|
| Tác vụ song song (mỗi tài khoản) | Free 1 · Starter 2 · Pro 3 · Premium 4 · Team 6 |
| Cửa sổ ngữ cảnh | Free 40.000 token · các gói trả phí 128.000 token |
| Số lần gọi mỗi phút (RPM) | Free 10 · Starter 20 · Pro 30 · Premium 40 · Team 60 |
| Phiên chạy song song trong app | Có; trạng thái sống giữ khi chuyển phiên |
| Lõi cho nhiều người dùng cùng máy | Không; mỗi người một profile |
| Tải đồng thời của Dila Cloud | **[CHƯA ĐO]** |

## 5. Bảo mật

| Hạng mục | Thực tế |
|---|---|
| Danh sách cấm tuyệt đối | `rm -rf /`, `mkfs`, `dd` ghi đĩa, fork bomb. Chặn ở **mọi** chế độ, kể cả Toàn quyền |
| Phân tầng công cụ | Tầng 1 chỉ đọc · Tầng 2 ghi trong workspace · Tầng 3 nguy hiểm. Công cụ lạ mặc định Tầng 3 |
| Chế độ duyệt | `manual`, `acceptEdits`, `auto`, `plan`, `yolo`. Ma trận 5×3 áp thống nhất cho app, TUI, API, gateway |
| Duyệt thông minh | Phân loại lệnh mơ hồ bằng model phụ. Lỗi hoặc quá hạn thì vẫn hỏi người dùng |
| Không phản hồi thẻ duyệt | Không bao giờ tự đồng ý |
| Sandbox đường dẫn | Chặn `~/.ssh`, `.env`, `..` và symlink ra ngoài thư mục cho phép |
| Nội dung từ web, email, tài liệu | Coi là dữ liệu, không phải chỉ thị |
| Điều khiển cục bộ | Máy chủ điều khiển của shell dùng token ngẫu nhiên mỗi lần chạy, so sánh token theo thời gian hằng |
| Bí mật | Token tích hợp lưu cục bộ, không ghi log, không gửi lên cloud |
| Cập nhật | Chữ ký minisign, kiểm tra trước khi cài; manifest sai chữ ký bị từ chối |
| Chứng nhận (ISO 27001, SOC 2…) | **Chưa có** |
| Kiểm thử xâm nhập độc lập | **[CHƯA CÓ]** |

## 6. Quyền riêng tư và dữ liệu

| Dữ liệu | Nơi lưu |
|---|---|
| Hội thoại, tệp, trí nhớ, cấu hình | Máy người dùng (`~/.lgm`) |
| Token Google Drive, email | Máy người dùng |
| Danh tính, hạn mức, gói | Dila Cloud (D1) |
| Nội dung gửi tới model | Qua relay của Dila Cloud tới nhà cung cấp upstream |
| Telemetry chứa nội dung hội thoại | Không gửi khi chưa có đồng ý rõ ràng |
| Xoá dữ liệu | Xoá phiên, xoá trí nhớ theo khoá, xoá profile |

## 7. Tích hợp

| Loại | Chi tiết |
|---|---|
| Google Drive | Tải lên, tạo thư mục, liệt kê. Công cụ ẩn khi chưa kết nối |
| Email | Gmail hoặc SMTP, có đính kèm (qua sandbox) |
| MCP | stdio, HTTP, SSE; tiền tố `mcp_<server>_<tool>`; giới hạn công cụ cho phép; ngắt mạch khi server chết |
| API | Tương thích OpenAI (`lgm serve`); xác thực bắt buộc, từ chối khi thiếu token |
| IDE | ACP |
| Kênh chat | Telegram, Discord, Slack, WhatsApp, Signal, Matrix, Mattermost, Teams, BlueBubbles/iMessage, LINE, WeChat, QQ, DingTalk, Feishu, WeCom, Google Chat, SMS, Email, ntfy, Home Assistant |
| Model | Do server chọn; người dùng app không đổi nhà cung cấp. Lõi hỗ trợ OpenAI, Anthropic, Gemini và các nhà cung cấp tương thích OpenAI |
| Mở rộng | Skill (`SKILL.md`), plugin Rhai |

## 8. Gói và hạn mức

Hạn mức tính bằng **TQĐ** (token quy đổi): input không cache ×1, input trúng cache ×0,02, output ×4. Làm mới theo cửa sổ 5 giờ, tuần, tháng. Chưa dùng hết không cộng dồn.

| Gói | Giá/tháng | 5 giờ | Tuần | Tháng | Song song | RPM |
|---|---|---|---|---|---|---|
| Free | 0đ | 3 request | 250.000 | 1.000.000 | 1 | 10 |
| Starter | 99.000đ | 500.000 | 1.500.000 | 6.000.000 | 2 | 20 |
| Pro | 199.000đ | 1.000.000 | 3.250.000 | 13.000.000 | 3 | 30 |
| Premium | 399.000đ | 2.000.000 | 7.000.000 | 28.000.000 | 4 | 40 |
| Team (5 người) | 990.000đ | 5.000.000 | 18.000.000 | 72.000.000 | 6 | 60 |
| Enterprise | Hợp đồng | Theo hợp đồng | | | | |

Team: tối đa 20 người, thêm 199.000đ/người/tháng, mỗi ghế thêm cộng đúng hạn mức của một gói Pro; mỗi thành viên dùng tối đa 40% pool tuần (chủ tổ chức chỉnh được).

**Khi hết hạn mức:** relay trả `429` với `Retry-After` và `error.type = "quota_exceeded"`. Trường `reason` cho biết trần nào: `window_5h`, `week`, `month`, `turn_limit`, `member_limit`, `free_fund`, `rate`, `concurrency`. App hiện thông điệp tiếng Việt kèm giờ mở lại.

**Request** = một tin nhắn của người dùng. Một tin có thể gọi model nhiều lần, vẫn tính một request.

## 9. Cập nhật và phát hành

| Hạng mục | Giá trị |
|---|---|
| Kiểm tra bản mới | 3 giây sau khi mở, rồi mỗi 6 giờ |
| Cài đặt | Chế độ nền, hiện % tiến trình |
| Lỗi cập nhật | Báo rõ, không làm hỏng app đang chạy |
| Kênh phát hành | `dila.like.ai.vn/api/desktop/update/latest.json` |

## 10. Hỗ trợ

support@dsoft.ai.vn · Enterprise: gửi yêu cầu qua trang Bảng giá.
