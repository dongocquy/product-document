# VibeERP · Bảng thông số kỹ thuật

Phiên bản tài liệu: 1.0 · Ngày: .............. · Đối tượng đọc: IT, bảo mật, vận hành của khách hàng

Tài liệu mô tả thành phần, yêu cầu hạ tầng, giao diện lập trình và giới hạn đã biết của VibeERP. Thông số lấy từ mã nguồn tại thời điểm lập; phiên bản cụ thể ghi trong `/api/v1/health`.

---

## 1. Tổng quan

| Hạng mục | Thông số |
| --- | --- |
| Loại ứng dụng | Nền tảng quản trị doanh nghiệp điều khiển bằng metadata |
| Mô hình triển khai | Cloud một tenant một VPS, hoặc on-premise một server |
| Ngôn ngữ backend | Go 1.26.4 |
| Thư viện chính | Gin 1.12.0, GORM 1.31.2, expr-lang 1.18.1 |
| Frontend | React 18, Vite, TypeScript, Ant Design |
| Cơ sở dữ liệu | PostgreSQL 16; SQLite cho môi trường phát triển hoặc chạy thử |
| Giao thức | REST/JSON trên HTTPS; MCP over HTTP cho AI Agent |
| Xác thực | JWT HS256; tài khoản nội bộ hoặc AWS Cognito |
| Ngôn ngữ giao diện | Tiếng Việt, tiếng Anh |

## 2. Thành phần hệ thống

| Thành phần | Trách nhiệm |
| --- | --- |
| ERP Runtime | Máy chủ Go phục vụ API, phục vụ bản build frontend, chạy migration và seed |
| Schema Registry | Nạp file schema, phân giải kế thừa, cung cấp metadata cho API và giao diện |
| Migrator | Sinh DDL theo schema, chạy được cả PostgreSQL và SQLite |
| Query Builder | Dựng truy vấn có whitelist bảng và cột, tham số hóa toàn bộ giá trị lọc |
| Rules Evaluator | Chạy biểu thức `expr-lang` cho công thức, điều kiện hiển thị, điều kiện bật nút |
| Reporting | Chạy báo cáo, dựng mẫu in, xuất Excel, PDF, CSV, JSON |
| MCP Server | Sinh tool từ schema cho AI Agent, kiểm tra quyền theo từng người dùng |
| Platform | Control plane trên Cloudflare Workers: license, provision, phiên bản, sao lưu |
| Object Storage | Cloudflare R2 cho bản sao lưu và tệp đính kèm |

## 3. Yêu cầu hạ tầng

### 3.1 Cloud

| Gói | vCPU | RAM | Ổ cứng | Người dùng |
| --- | --- | --- | --- | --- |
| Cloud Starter | 1 | 2 GB | 40 GB NVMe | 15 |
| Cloud Business | 2 | 4 GB | 80 GB NVMe | 50 |
| Cloud Enterprise | 4 | 8 GB | 160 GB NVMe | 500 |

Mỗi tenant cloud có VPS riêng, subdomain `{slug}.vibeerp.com`, SSL tự động qua Cloudflare Tunnel. Không cần mở cổng vào từ Internet.

### 3.2 On-premise

| Hạng mục | Yêu cầu tối thiểu |
| --- | --- |
| Hệ điều hành | Linux x86_64 có Docker và Docker Compose v2 |
| CPU / RAM | 2 vCPU / 4 GB cho dưới 50 người dùng |
| Ổ cứng | 40 GB, tách volume cho dữ liệu PostgreSQL |
| Cơ sở dữ liệu | PostgreSQL 16 chạy cùng compose hoặc dùng server sẵn có |
| Kết nối ra ngoài | HTTPS tới Platform để xác thực license khi khởi động |
| Cổng vào | Chỉ cần cổng 80/443 nếu có reverse proxy nội bộ |
| Xuất PDF | Cài Chrome/Chromium trên máy chủ, hoặc trỏ `GOTENBERG_URL` sang dịch vụ Gotenberg |

Nếu bật kiểm tra license mà không kết nối được Platform, ERP dừng khởi động. Đây là hành vi cố ý, ghi trong `license/checker.go`.

## 4. Giao diện lập trình

Tiền tố `/api/v1`. Mọi endpoint trừ nhóm xác thực đều yêu cầu JWT.

| Nhóm | Endpoint tiêu biểu | Việc làm |
| --- | --- | --- |
| Sức khỏe | `GET /health` | Trả trạng thái và phiên bản đang chạy |
| Xác thực | `POST /auth/login`, `/auth/register`, `/auth/verify`, `/auth/forgot-password` | Đăng nhập, đăng ký, xác thực, đặt lại mật khẩu |
| Metadata | `GET /metadata`, `PUT /metadata/:entity`, `POST /metadata/reload` | Đọc và cập nhật schema, nạp lại không cần khởi động lại |
| Dữ liệu | `POST /entities/:entity/query`, `/aggregate`, `/import` | Truy vấn, tổng hợp, nhập dữ liệu |
| Bản ghi | `GET/POST/PUT/DELETE /entities/:entity[/:id]` | CRUD theo metadata |
| Hành động | `POST /entities/:entity/:id/actions/:actionId` | Chạy action như ghi sổ, bỏ ghi sổ |
| Kiểm toán | `GET /entities/:entity/:id/audit`, `GET /audit` | Xem lịch sử thay đổi |
| Báo cáo | `POST /reports/:id/data`, `/reports/preview-pdf` | Lấy dữ liệu, xem trước, xuất PDF |
| Phân quyền | `GET/POST /security/roles`, `/security/users` | Quản lý vai trò và người dùng |
| Thông báo | `GET /notifications/inapp`, `/notifications/rules` | Thông báo trong ứng dụng và quy tắc gửi |
| MCP | Nhóm endpoint riêng có middleware xác thực riêng | Cấp tool cho AI Agent |

Mã lỗi trả về theo cấu trúc thống nhất, không trả stacktrace ra ngoài.

## 5. Mô hình dữ liệu

- Đối tượng khai báo bằng JSON Schema trong `erp/schemas` và `erp/modules/<module>/schemas`.
- Kế thừa ba tầng: `BaseObject`, `AuditedBaseObject`, `BaseDocument`. Trường kế thừa được phân giải lúc chạy và không ghi lại vào file con.
- Tên trường trong JSON dùng camelCase, cột trong cơ sở dữ liệu dùng snake_case, chuyển đổi tự động.
- Quan hệ nhiều-một trả thêm trường `{field}_display` để giao diện hiển thị tên thay vì id.
- Khoá lạc quan: trường `optimistic_lock_field` tăng mỗi lần cập nhật, chặn ghi đè khi hai người sửa cùng lúc.

## 6. Bảo mật và kiểm soát truy cập

| Kiểm soát | Cách làm |
| --- | --- |
| Chống SQL injection | Whitelist bảng và cột qua Schema Registry; giá trị lọc truyền bằng tham số |
| Xác thực | JWT HS256, kiểm tra cả thuật toán trong header; mật khẩu băm một chiều |
| Quản trị | Đăng nhập hai lớp cho tài khoản admin Platform |
| License on-premise | Key gắn `device_id`, xác thực outbound, từ chối khi thiết bị không khớp |
| Phân quyền | Theo vai trò, theo trường, theo nút; lọc phạm vi công ty hoặc chi nhánh trong câu truy vấn |
| Kiểm toán | Ghi chênh lệch từng lần sửa vào `sys_audit_logs`; khóa sổ theo kỳ |
| Bí mật cấu hình | Đọc từ biến môi trường, không nhúng trong mã nguồn |

Chưa có: chứng nhận ISO 27001 hoặc SOC 2, mã hóa cơ sở dữ liệu ở tầng ứng dụng, xoay khóa tự động theo lịch. Nếu khách cần, ghi thành hạng mục riêng trong proposal.

## 7. Sao lưu và phục hồi

- Bản sao lưu lưu trên Cloudflare R2, có bảng `backups` và `backup_policies` ghi từng bản, phạm vi và thời điểm.
- Gói Enterprise có sao lưu hằng ngày theo cấu hình Platform.
- On-premise: khách cấu hình lịch `pg_dump`, có thể đẩy lên R2 hoặc kho nội bộ.
- Phục hồi: dựng lại PostgreSQL từ bản dump, khởi động ERP; migration chạy tự động khi phiên bản schema thay đổi.

## 8. Tích hợp

| Hệ thống | Chiều | Ghi chú |
| --- | --- | --- |
| AWS Cognito | ERP gọi Cognito | Tùy chọn, tắt bằng `COGNITO_ENABLED=false` |
| Cloudflare R2 | ERP ghi R2 | Sao lưu và tệp đính kèm |
| Platform VibeERP | ERP gọi Platform | Xác thực license, lấy profile provision, kiểm tra phiên bản |
| MCP Client | Client gọi ERP | Claude Code, Cursor, Antigravity hoặc client MCP bất kỳ |
| Gotenberg | ERP gọi Gotenberg | Xuất PDF khi máy chủ không có Chrome |
| Email/SMS/Webhook | ERP gửi dịch vụ ngoài | Cấu hình trong mục thông báo |

Chưa có kết nối đóng gói sẵn cho hóa đơn điện tử, HTKK, chữ ký số, ngân hàng hoặc máy chấm công.

## 9. Vận hành

| Việc | Cách làm |
| --- | --- |
| Kiểm tra sống | `GET /api/v1/health` trả phiên bản và trạng thái |
| Xem log | Log ra stdout, thu gom bằng Docker hoặc hệ thống log của khách |
| Nâng cấp | Cloud tự động theo bản phát hành; on-premise thay image rồi khởi động lại |
| Nạp lại schema | `POST /api/v1/metadata/reload`, không cần downtime |
| Khóa sổ | Cấu hình kỳ kế toán, chặn ghi lùi ngày |

## 10. Giới hạn đã biết

1. Chưa có benchmark tải công bố. Các con số người dùng trong bảng gói là giới hạn license; chưa có kết quả đo hiệu năng.
2. SQLite chỉ dùng cho phát triển và chạy thử; production nên dùng PostgreSQL.
3. Xuất PDF cần Chrome/Chromium hoặc Gotenberg trên máy chủ.
4. Hóa đơn điện tử, HTKK, chữ ký số chưa nối.
5. Đánh giá lại chênh lệch tỷ giá cuối kỳ chưa có.
6. Năm tài chính lệch tháng Một chưa hỗ trợ khi nhóm theo kỳ.
7. Chưa có ứng dụng di động native; giao diện chạy trên trình duyệt di động.

## 11. Tuân thủ

Phần mềm hỗ trợ nghiệp vụ theo TT99/2025, TT133/2016, TT88/2021 và giữ TT200/2014 để đọc dữ liệu cũ. Việc tuân thủ của một đơn vị cụ thể còn phụ thuộc chứng từ, quy trình và người hành nghề, không chỉ phần mềm. VibeERP không cung cấp dịch vụ kiểm toán hay tư vấn thuế.
