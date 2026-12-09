# Đề xuất giải pháp AloGolf

Khách hàng: ................................................................
Người nhận: .................................................................
Ngày lập: ...................................................................
Hiệu lực báo giá: 30 ngày
Người lập: ..................................................................

---

## 1. Hiện trạng ghi nhận

Phần này điền sau buổi khảo sát tại sân. Mỗi dòng là một việc đang tốn thời gian hoặc một con số đang phải ghép tay.

- Số hố, số đường chơi, số tee time mỗi ngày, công suất cao điểm
- Cách đặt sân hiện tại: điện thoại, Zalo, hay phần mềm
- Số caddie, cách xếp ca và phân công
- Số xe buggy, đã gắn thiết bị GPS hay chưa
- Các nguồn thu: phí sân, xe, caddie, nhà hàng, tủ đồ, hội viên
- Cách đối soát doanh thu cuối ngày và cuối tháng

## 2. Phạm vi đề xuất

Chia bốn giai đoạn để sân thấy tiến độ và dừng được ở mức phù hợp.

| Giai đoạn | Nội dung | Thời lượng |
| --- | --- | --- |
| 1. Nền tảng đặt sân | Tee time, giá theo khung giờ, đặt online, cọc hoặc trả sau, danh sách chờ, Zalo xác nhận | 2-3 tuần |
| 2. Đón khách | Check-in, bag tag, kiosk, check-out, thu tiền còn lại | 2 tuần |
| 3. Trong sân | Caddie, ca làm việc, nhận flight, bảng điểm, nhịp chơi nếu có GPS | 3-4 tuần |
| 4. Tài chính và hội viên | POS, nhà hàng, VAT, kho, tủ đồ, hội viên, báo cáo | 2-3 tuần |

Giai đoạn 3 phần nhịp chơi chỉ chạy được khi xe đã gắn thiết bị GPS và thiết bị đã được khai báo trong hệ thống.

### Trong phạm vi

- Cấu hình sân, đường chơi, hố, tee time, bảng giá
- Kết nối Zalo OA, mẫu tin xác nhận và nhắc check-in
- Kết nối một cổng thanh toán: PayOS hoặc SePay
- Cấu hình 46 module quyền theo từng nhóm nhân viên
- Đào tạo theo vai: lễ tân, starter, caddie, thu ngân, quản lý
- Chạy song song ở quầy trong hai tuần cuối

### Ngoài phạm vi

Cổng thanh toán khác ngoài PayOS và SePay; chấm công vân tay; hóa đơn điện tử; kết nối phần mềm kế toán bên ngoài; ứng dụng native riêng cho khách chơi; thiết bị GPS và công lắp đặt.

## 3. Kiến trúc đề xuất

```text
Khách chơi (web/app)      Caddie (app)        Quản lý (web)
        │                      │                    │
        └──────────── HTTPS ───┴────────────────────┘
                               │
                     Backend API (NestJS)
              ┌────────────────┼─────────────────┐
              │                │                 │
        PostgreSQL          Redis            Cloudflare R2
        (dữ liệu chính)   (cache, phiên)     (ảnh, tệp)
              │
        Realtime WebSocket ──── Bảng nhịp chơi, thông báo trong app
              │
        Pace service (Go) ──── MQTT ──── Thiết bị GPS trên xe
              │
        MongoDB (checkpoint, thời gian từng hố)
```

Các service chạy trong Docker, triển khai bằng Docker Swarm trên VPS. Mỗi service có healthcheck và cập nhật kiểu start-first để không cắt phiên đang dùng.

## 4. Kế hoạch triển khai

| Tuần | Việc chính | Kết quả bàn giao |
| --- | --- | --- |
| 1 | Khảo sát sân, chốt phạm vi, thu thập bảng giá và danh mục | Biên bản khảo sát |
| 1 | Dựng môi trường, cấu hình tổ chức và sân | Tài khoản quản lý chạy được |
| 2-3 | Cấu hình tee time, giá, khung giờ; nối Zalo và thanh toán | Một lượt đặt thật chạy hết luồng |
| 4-5 | Check-in, bag tag, kiosk, check-out | Lễ tân và kiosk dùng được |
| 5-6 | Ca caddie, phân công, app caddie, bảng điểm | Một flight chạy hết 9 hố |
| 6-7 | Khai báo thiết bị GPS, hiệu chỉnh vùng tee/fairway/green | Bảng nhịp chơi hiện đúng |
| 7-8 | POS, nhà hàng, tủ đồ, hội viên | Doanh thu một ngày khớp |
| 9 | Đào tạo theo vai, cấu hình quyền | Biên bản đào tạo |
| 10 | Chạy song song, đối soát, chốt dùng chính thức | Biên bản nghiệm thu |

Mốc không được lùi: hiệu chỉnh vùng GPS phải xong trước khi bật cảnh báo nhịp chơi. Vùng sai thì trạng thái sai, marshal sẽ mất niềm tin vào bảng.

## 5. Chi phí

AloGolf không có bảng giá công khai. Đề xuất chia ba khoản để hai bên thống nhất.

| Khoản | Nội dung | Cách tính |
| --- | --- | --- |
| License | Quyền dùng phần mềm theo số hố và số người dùng | Theo báo giá của bộ phận kinh doanh |
| Triển khai | Cấu hình, kết nối, hiệu chỉnh GPS, đào tạo | Theo số người-ngày thực tế |
| Hạ tầng | VPS, lưu trữ, Mapbox, tên miền | Sân trả trực tiếp hoặc gộp vào license |

| Hạng mục | Số người-ngày | Đơn giá | Thành tiền |
| --- | --- | --- | --- |
| Khảo sát và cấu hình ban đầu | [ ] | [ ] | [ ] |
| Kết nối Zalo, thanh toán | [ ] | [ ] | [ ] |
| Hiệu chỉnh vùng GPS | [ ] | [ ] | [ ] |
| Đào tạo và chạy song song | [ ] | [ ] | [ ] |
| **Tổng triển khai** | | | **[ ]** |

Chi phí thiết bị GPS trên xe và công lắp đặt không nằm trong báo giá này.

## 6. Cam kết dịch vụ

Repo chưa có văn bản SLA. Mức sau là đề xuất để hai bên đưa vào hợp đồng; chưa có hiệu lực cam kết.

| Hạng mục | Mức đề xuất |
| --- | --- |
| Thời gian hoạt động | 99,5% theo tháng, trừ cửa sổ bảo trì đã báo trước 48 giờ |
| Thời gian phản hồi sự cố chặn vận hành | 30 phút trong giờ hoạt động của sân |
| Kênh hỗ trợ | Điện thoại, Zalo, email |
| Sao lưu cơ sở dữ liệu | Hằng ngày, giữ 14 ngày |
| Nâng cấp | Theo lịch, có bản staging chạy trước |
| Khôi phục sau sự cố | Mục tiêu 4 giờ làm việc với dữ liệu sao lưu gần nhất |

## 7. Trách nhiệm hai bên

AloGolf chịu trách nhiệm: cấu hình, kết nối, hiệu chỉnh, đào tạo, hỗ trợ trong thời gian chạy song song, bàn giao tài liệu vận hành.

Sân chịu trách nhiệm: cử một người phụ trách có quyền quyết định, cung cấp bảng giá và danh mục, bố trí nhân viên tham gia đào tạo, gắn thiết bị GPS và cấp điện, mở Zalo OA và đăng ký mẫu tin, xác nhận ma trận quyền trước khi dùng chính thức.

## 8. Tiêu chí nghiệm thu

1. Một lượt đặt từ web đi hết luồng: chọn tee time, trả tiền, nhận tin Zalo, hiện trong danh sách của lễ tân.
2. Khách quét bag tag ở kiosk mở đúng lượt chơi; quét lại khi ra về ra đúng số tiền còn lại.
3. Caddie nhận flight trên app, nhập điểm đủ 9 hố, bảng điểm hiện trong hồ sơ khách.
4. Bảng nhịp chơi hiện đúng flight đang ở hố nào với xe đã gắn thiết bị; sai số vùng nằm trong mức hai bên chấp nhận bằng văn bản.
5. Doanh thu một ngày đối soát khớp giữa POS, hóa đơn và danh sách lượt chơi.
6. Tài khoản thu ngân không có quyền sửa cấu hình giá; tài khoản marshal chỉ thấy bảng nhịp chơi.

## 9. Rủi ro và cách xử lý

| Rủi ro | Dấu hiệu | Cách xử lý |
| --- | --- | --- |
| GPS không ổn định | Xe mất tín hiệu, trạng thái nhảy hố | Kiểm tra điện và sóng trước, hiệu chỉnh vùng, chấp nhận chạy chế độ caddie bấm tay |
| Mẫu Zalo chưa duyệt | Sát ngày chạy vẫn chưa có mã mẫu | Nộp sớm từ tuần 1, tạm dùng thông báo trong app |
| Nhân viên quen sổ giấy | Tuần 8 vẫn ghi sổ song song | Chọn một ca làm mẫu, dùng kết quả ca đó để thuyết phục |
| Bảng giá thay đổi giữa chừng | Giá trên hệ thống khác bảng giá quầy | Chốt bảng giá theo khung giờ trước tuần 3 |
| Thiết bị gắn sai xe | Bảng nhịp chơi gán nhầm flight | Đối chiếu serial thiết bị với số xe, ghi biên bản bàn giao |

## 10. Bước tiếp theo

1. Sân xác nhận chạy đủ bốn giai đoạn hay dừng ở giai đoạn 2.
2. Chốt có dùng nhịp chơi GPS ngay hay bổ sung sau.
3. Cử người phụ trách hai bên.
4. Ký phụ lục phạm vi, lịch thanh toán và mức SLA đã thống nhất.
5. Khảo sát tại sân trong vòng 10 ngày làm việc sau khi ký.
