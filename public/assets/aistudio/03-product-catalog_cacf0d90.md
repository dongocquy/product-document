# AloGolf · Danh mục phân hệ và màn hình

Tài liệu liệt kê những gì sân nhận được khi triển khai, chia theo nhóm quyền trong hệ thống. Danh sách module lấy từ `libs/shared/api-interfaces/src/lib/business-modules.ts`.

## 1. Năm bề mặt người dùng

| Bề mặt | Ai dùng | Chạy trên |
| --- | --- | --- |
| Bảng điều hành | Chủ sân, quản lý, lễ tân, starter, marshal, thu ngân | Trình duyệt, đường dẫn `/business` |
| App caddie | Caddie ngoài sân | Điện thoại, Expo/React Native, và bản web `/caddy` |
| App khách chơi | Golfer | Điện thoại và bản web `/social` |
| Kiosk | Khách tự phục vụ tại sân | Tablet hoặc máy đặt tại quầy `/kiosk` |
| Quản trị hệ thống | Đội kỹ thuật | `/system`, tách khỏi dữ liệu sân |

Có thêm màn hình in riêng cho phiếu đặt sân.

## 2. Danh mục 46 module

### 2.1 Vận hành sân (11)

| Module | Việc làm |
| --- | --- |
| Tee time | Mở lịch, đặt chỗ, giữ chỗ theo khung giờ |
| Đặt sân | Danh sách lượt đặt, xác nhận, huỷ, đổi |
| Check-in | Tiếp nhận khách, gán bag tag, mở lượt chơi |
| Quản lý flight | Tạo, sửa, ghép flight, đổi caddie hoặc xe giữa chừng |
| Starter tạo flight | Màn hình riêng cho starter ở tee |
| Điều caddie | Ghép caddie vào flight theo ca và tay nghề |
| Check-out | Chốt lượt chơi, thu tiền còn lại, đóng flight |
| Bảng nhịp chơi | Bản đồ và danh sách flight theo thời gian thực |
| Flight đã huỷ | Tra cứu lý do và người huỷ |
| Biến động flight | Lịch sử đổi caddie, đổi xe, lý do |
| Danh sách flight | Màn hình cũ giữ cho app di động và đường dẫn trực tiếp |

### 2.2 Caddie (5)

| Module | Việc làm |
| --- | --- |
| Ca làm việc | Định nghĩa ca, đăng ký ca, duyệt ca |
| Lịch caddie | Xếp lịch theo ngày, theo nhóm |
| Hồ sơ caddie | Thông tin, tay nghề, đánh giá, đội nhóm |
| Nghiệp vụ caddie | Nhận flight, nhận túi, nhập điểm, bấm giờ cú đánh |
| Báo cáo caddie | Số flight, số giờ, đánh giá |

### 2.3 Khách hàng và hội viên (5)

| Module | Việc làm |
| --- | --- |
| Golfer | Hồ sơ người chơi, lịch sử vòng đấu |
| Hội viên | Danh sách hội viên, trạng thái |
| Gói chơi | Gói theo số buổi hoặc theo kỳ |
| Hợp đồng | Hợp đồng hội viên, thời hạn, điều khoản |
| Phí định kỳ | Khoản phí, kỳ thu, công nợ |

### 2.4 Tài chính (5)

| Module | Việc làm |
| --- | --- |
| POS | Bán hàng tại quầy, gắn vào lượt chơi |
| Hóa đơn | Danh sách hóa đơn, trạng thái phát hành |
| VAT | Bảng kê và tổng hợp thuế |
| Nhà hàng | Order món, gộp vào hóa đơn lượt chơi |
| Kho | Nhập xuất vật tư, tồn kho |

### 2.5 Tài sản (6)

| Module | Việc làm |
| --- | --- |
| Xe buggy | Danh sách xe, trạng thái, lịch sử |
| Thiết bị | Thiết bị GPS, gán vào xe, theo dõi tín hiệu |
| Kiosk | Thiết bị kiosk, mã ghép nối, trạng thái |
| Tủ đồ | Khu tủ, tủ, lịch sử gán và trả |
| Bag tag | Cấp thẻ, in, thu hồi, lịch sử trạng thái |
| Bảo trì | Lịch bảo trì xe và thiết bị |

### 2.6 Báo cáo (2)

| Module | Việc làm |
| --- | --- |
| Báo cáo analytics | Năm nhóm: sự kiện chuyển hố, phân tích thời gian, thời gian round, flight theo đường, tốc độ chơi |
| Báo cáo caddie | Hiệu suất và đánh giá caddie |

### 2.7 Cấu hình (11)

Cấu hình sân và đường chơi, tee time, ca caddie, cổng thanh toán, ngưỡng cảnh báo nhịp chơi, Zalo OA, phân quyền, nhật ký kiểm toán, và ba bộ lý do: huỷ flight, đổi caddie hoặc xe, bỏ hố hoặc kết thúc sớm.

### 2.8 Nhân sự (1)

Quản lý tài khoản nhân viên, gán nhóm quyền, khoá hoặc mở tài khoản.

## 3. Vận hành trong sân

### 3.1 Nhịp chơi

Hệ thống nhận vị trí từ thiết bị GPS trên xe qua MQTT, xác định xe đang ở hố nào và ở chặng nào: tee, fairway hay green. Mỗi flight có một trạng thái duy nhất tại một thời điểm:

| Trạng thái | Nghĩa |
| --- | --- |
| Đang chuẩn bị | Xe đang di chuyển ra tee hoặc giữa các hố |
| Chờ phát bóng | Đã tới tee, chờ vào fairway |
| Đang chơi | Trong fairway hoặc green, trong định mức |
| Hơi chậm | Vượt định mức hố từ 1 đến 3 phút |
| Chậm | Vượt định mức nhiều hơn |
| SOS | Vượt ngưỡng nghiêm trọng, cần can thiệp |

Ngưỡng mặc định cộng thêm 60, 180 và 300 giây so với thời gian định mức của hố. Sân chỉnh được trong cấu hình cảnh báo.

### 3.2 Bấm giờ cú đánh

Sân có thể bật các mốc bấm giờ cho caddie: mỗi mốc có tên, thứ tự, bắt buộc hay không. Caddie bấm bắt đầu và kết thúc trên app; dữ liệu vào báo cáo và file Excel xuất ra.

## 4. Tích hợp

| Hệ thống | Việc dùng |
| --- | --- |
| PayOS, SePay | Nhận thanh toán online, webhook xác nhận |
| Zalo OA và ZNS | Tin xác nhận đặt sân, nhắc check-in |
| Mapbox | Bản đồ sân và bản đồ nhịp chơi |
| MQTT | Nhận vị trí từ thiết bị GPS trên xe |
| Cloudflare R2 | Lưu ảnh và tệp đính kèm |
| SigNoz | Log, metric, trace cho đội kỹ thuật |

## 5. Ngoài phạm vi hiện tại

Chưa có cổng thanh toán ngoài PayOS và SePay. Chưa có chấm công vân tay. Chưa có kết nối hóa đơn điện tử. Bảng giá không nằm trong repo, báo giá theo quy mô sân.
