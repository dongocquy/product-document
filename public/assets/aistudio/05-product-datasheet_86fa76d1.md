# AloGolf · Bảng thông số kỹ thuật

Phiên bản tài liệu: 1.0 · Ngày: .............. · Đối tượng đọc: IT, bảo mật, vận hành của sân

Tài liệu mô tả thành phần, cổng dịch vụ, mô hình dữ liệu, bảo mật và giới hạn đã biết. Thông số lấy từ mã nguồn và tài liệu vận hành tại thời điểm lập.

---

## 1. Tổng quan

| Hạng mục | Thông số |
| --- | --- |
| Loại ứng dụng | Nền tảng điều hành sân golf nhiều tổ chức (multi-tenant theo `Organization`) |
| Kiến trúc | Monorepo Nx, backend NestJS, ba service Go, một notification service, một scheduler |
| Backend | NestJS 11, Node.js 22 |
| Web | Next.js 16 App Router, React, TypeScript, Tailwind, Radix UI |
| Mobile | Expo 57 / React Native 0.86, Expo Router; bundle `vn.dsoft.alogolf`, phiên bản 1.0.1 |
| Cơ sở dữ liệu chính | PostgreSQL, Prisma ORM: 98 model, 71 enum |
| Cache và hàng đợi nhẹ | Redis |
| Lưu trữ chuỗi thời gian | MongoDB cho checkpoint và thời gian từng hố |
| Truyền tin thiết bị | MQTT qua Mosquitto |
| Tệp và ảnh | Cloudflare R2, cấp URL có chữ ký |
| Bản đồ | Mapbox GL |
| Ngôn ngữ giao diện | Tiếng Việt mặc định, tiếng Anh thứ hai |

## 2. Thành phần và cổng

| Thành phần | Cổng | Trách nhiệm |
| --- | --- | --- |
| Backend API | 3000 (Docker map 3005) | Xác thực, dữ liệu nghiệp vụ, đặt sân, check-in, caddie, thanh toán |
| Webapp | 3002 | Giao diện quản trị, app khách chơi, kiosk, màn hình in |
| Notifications | 3006 | Thông báo trong app và đẩy sang kênh ngoài |
| Realtime | 8081 | WebSocket `/ws`, phát sự kiện flight và nhịp chơi |
| Analytics | 8082 | Nhận sự kiện và metric, lưu MongoDB |
| Pace | 8080 | Nhận GPS qua MQTT, tính vị trí và nhịp chơi |
| Scheduler | Không mở cổng | Chạy job định kỳ gọi lại backend |
| Mobile Metro | 8083 | Máy chủ phát triển app Expo |
| PostgreSQL | 5432 | Dữ liệu chính |
| Redis | 6379 | Cache, phiên, stream, read model nhịp chơi |
| MongoDB | 27017 | Checkpoint và lịch sử vị trí |
| Mosquitto MQTT | 1883 | Nhận telemetry từ thiết bị GPS trên xe |

## 3. Giao diện lập trình

| Hạng mục | Thông số |
| --- | --- |
| Kiểu API | REST/JSON, hợp đồng Zod dùng chung qua `@alogolf/api-interfaces` |
| Số controller | 81 |
| Số route handler | 444 |
| Số trang web | 153 |
| Tài liệu API | Swagger/OpenAPI sinh từ decorator |
| Mã lỗi | Bộ `ERROR_CODES` và `AppException` dùng chung |
| Xác thực liên service | Header khóa nội bộ `INTERNAL_API_KEY` |
| WebSocket | Ba loại sự kiện chính: `FLIGHT_INDEX`, `PACE_RESULT`, `FLIGHT_PACE_STATUS` |

Mỗi sự kiện realtime có `eventId` để client khử trùng lặp. Khi mất kết nối, giao diện hiển thị snapshot kèm thời điểm, không giả vờ là dữ liệu trực tiếp.

## 4. Mô hình dữ liệu

Nhóm model theo domain:

| Nhóm | Model tiêu biểu |
| --- | --- |
| Tổ chức và phân quyền | Organization, OrganizationMember, OrganizationPermissionGroup, OrganizationStaffInvite |
| Sân và đường chơi | Hole, Segment, GolfPath, OrganizationHoleCountOption |
| Tài sản | GolfCart, GpsDevice, Kiosk, Locker, BagTag, BagTagHistory |
| Đặt sân | TeeTime, Booking, BookingPlayer, BookingWaitlistEntry, PricingScheduleVersion, PricingTimeSlot |
| Flight và vòng chơi | FlightSession, FlightGuest, FlightCart, FlightHoleItinerary, FlightHoleProgress, FlightScore |
| Caddie | CaddieProfile, CaddieShiftDefinition, CaddieShiftAssignment, CaddieWorkState, CaddieShotMarker |
| Tài chính | PaymentTransaction, PaymentWebhookDelivery, VisitCheckIn, VisitCharge |
| Xã hội | Post, PostComment, FriendRequest, Follow, Story, SocialReactionDefinition |
| Hệ thống | AuditLog, ScheduledJob, AccountNotificationPreference, Integration |

Quy ước: khoá chính UUID v7, thời gian lưu `Timestamptz(6)`, mọi bảng nghiệp vụ có `organizationId` để cách ly dữ liệu sân.

## 5. Luồng nhịp chơi

```text
MQTT (GPS fix) → ingest → locate (hố + chặng)
   → state.Store → checkpoint (tee / fairway / green)
   → pacestatus → Redis Stream → realtime hub → trình duyệt
                       │
                       └→ MongoDB: pace_checkpoint, pace_zone_timing
```

| Giai đoạn | Cách làm |
| --- | --- |
| Nhận dữ liệu | Subscribe topic MQTT theo từng tổ chức, ghép serial thiết bị với xe và sân |
| Xác định vị trí | Dùng polygon vùng tee, fairway, green; chặn nhảy hố ngoài lộ trình flight |
| Chốt checkpoint | Tee khi thấy lần đầu; fairway và green khi đủ xe hoặc hết thời gian chờ |
| Tính trạng thái | So thời gian với định mức hố cộng ngưỡng 60, 180, 300 giây |
| Phát sự kiện | Ghi Redis Stream, đẩy qua WebSocket, khử trùng lặp theo `eventId` |

Chỉ service Pace được ghi checkpoint. Realtime chỉ vận chuyển, không tính lại trạng thái. Cách tách này giữ cho hai bên không lệch nhau khi có sự cố.

## 6. Bảo mật và phân quyền

| Kiểm soát | Cách làm |
| --- | --- |
| Xác thực | JWT access và refresh, khoá ký lưu trong Swarm secret |
| Mã hoá khoá | JWK encryption key riêng cho từng môi trường |
| Phân quyền | CASL theo subject và action; 46 module quyền chia tám nhóm |
| Cách ly dữ liệu | Kiểm tra `organizationId` ở guard và trong truy vấn |
| Liên service | Khóa nội bộ, không mở endpoint nội bộ ra Internet |
| Bí mật | Docker Swarm secret, không nằm trong biến môi trường văn bản |
| Kiểm toán | Audit log cho thao tác quan trọng, có màn hình tra cứu |
| Tệp | R2 private, cấp URL có chữ ký và thời hạn |

Chưa có chứng nhận bảo mật độc lập. Báo cáo đánh giá OWASP trong `docs/reviews/2026-08-24-security-audit-owasp.md` là bản nội bộ tháng 8/2026; một số mục đã sửa sau đó nhưng chưa có báo cáo đóng lại. Không dùng tài liệu đó như giấy chứng nhận.

## 7. Vận hành và triển khai

| Hạng mục | Thông số |
| --- | --- |
| Đóng gói | Docker image cho backend, notifications, webapp, ba service Go, scheduler |
| Điều phối production | Docker Swarm, một node manager |
| Cập nhật | `start-first`, tự rollback khi healthcheck thất bại, monitor 120 giây |
| Migration | Chạy một lần trong CI trước khi deploy stack mới |
| Môi trường | Staging và production tách biệt, cùng pipeline |
| Quan sát | OpenTelemetry cho sáu service, Prometheus metrics, SigNoz cho log, trace, host |
| Kiểm tra sống | `/healthz` ở backend và các service Go; `/ready` ở Pace |
| Số bản phát hành | 13 tag từ v1.0.2 đến v1.2.3, hơn 6.000 commit từ 3/2026 |
| Kiểm thử | 615 file spec Jest, 59 file test Go |

## 8. Tích hợp và điều kiện

| Hệ thống | Yêu cầu |
| --- | --- |
| PayOS | Tài khoản merchant, cấu hình kênh thanh toán theo tổ chức, webhook công khai |
| SePay | Tài khoản, cấu hình webhook, đối chiếu mã đơn |
| Zalo OA | OA của sân, app ID và secret, mẫu tin đã duyệt |
| Mapbox | Token công khai, giới hạn theo tên miền |
| MQTT | Broker nội bộ hoặc cloud, thiết bị GPS cấu hình đúng topic và serial |
| R2 | Bucket private, access key và secret |

## 9. Giới hạn đã biết

1. Production đang chạy một replica cho mỗi service trên một node manager. Chưa có bằng chứng chịu tải nhiều node.
2. Chưa có benchmark tải công bố; số route và số model không phải chỉ số hiệu năng.
3. App khách chơi và app caddie dùng Expo/React Native; phần quản trị chạy trên trình duyệt, chưa có app riêng cho quản lý.
4. Thanh toán chỉ có PayOS và SePay.
5. Chưa nối hóa đơn điện tử.
6. Bảng nhịp chơi cần thiết bị GPS thật; thiếu thiết bị thì chỉ dùng được chế độ caddie bấm tay.
7. Bản đồ cần token Mapbox, thiếu thì bảng điều hành mất phần bản đồ.
8. Chưa có SLA bằng văn bản trong repo; mức trong proposal là đề xuất.

## 10. Tuân thủ và dữ liệu cá nhân

Hệ thống lưu tên, số điện thoại, lịch sử chơi và ảnh của khách. Cần thống nhất với sân về thời hạn lưu, phạm vi dùng và quy trình xoá khi khách yêu cầu. Repo có màn hình `delete-account` và chính sách quyền riêng tư, nhưng việc tuân thủ đầy đủ còn phụ thuộc quy trình của sân và tư vấn pháp lý, không chỉ phần mềm.
