# AloGolf

Phần mềm điều hành sân golf: từ lúc khách đặt tee time đến lúc thanh toán ra về, trên một hệ thống.

Sân golf thường chạy bằng năm công cụ rời: sổ tee time, bảng xếp ca caddie, bộ đàm, phần mềm bán hàng, và Excel. AloGolf gộp lại thành một luồng, để con số cuối ngày tự khớp và người trực sân nhìn được toàn cảnh.

---

## Bốn việc giảm tải rõ nhất

Khách tự đặt và trả tiền trước. Lịch tee time theo từng đường chơi, chọn 9 hoặc 18 hố, giá khác nhau theo khung giờ và ngày. Khách trả đủ, đặt cọc, hoặc trả khi ra về. Hết chỗ thì vào danh sách chờ.

Zalo xác nhận và nhắc giờ. Tin xác nhận kèm mã QR của lượt đặt, nhắc trước giờ check-in theo số phút sân cấu hình. Mỗi sân dùng Zalo OA riêng.

Kiosk quét bag tag thay vì nhập sổ. Khách đến quét thẻ để mở lượt chơi, ra về quét lại để thanh toán. Mọi lần đổi trạng thái đều lưu vết.

Bảng nhịp chơi biết flight nào chậm ngay lúc chậm. GPS trên xe buggy gửi vị trí qua MQTT; hệ thống nhận ba mốc tee, fairway, green cho từng hố và hiện sáu trạng thái từ đang chờ đến SOS.

---

## Đã có trong bản giao

Đặt sân và tee time theo giá khung giờ, theo ngày, theo đường chơi; cọc hoặc trả sau.
Check-in và check-out ở quầy lễ tân hoặc kiosk; bag tag cấp theo lượt đặt.
Caddie có lịch ca, đăng ký ca, phân công, nhận túi gậy, nhập điểm và bấm giờ cú đánh.
Nhịp chơi hiện bản đồ và danh sách flight theo thời gian thực, cảnh báo chậm theo định mức từng hố.
Tài chính gồm phí sân, xe, caddie, nhà hàng, tủ đồ; POS, hóa đơn VAT và kho.
Hội viên có gói, hợp đồng, phí định kỳ và lịch sử chơi của từng khách.
Báo cáo gồm chờ tee và thời gian chơi từng hố, thời gian round theo flight, hiệu suất đường chơi, khung giờ; xuất CSV và Excel.
Phân quyền 46 module, tám nhóm quyền, nhật ký kiểm toán.
App khách chơi để xem điểm, đặt lại, xem bảng tin và bạn chơi.
App caddie để xem lịch làm việc, flight hôm nay và bảng điểm.

---

## Điều kiện để chạy

| Hạng mục | Yêu cầu |
| --- | --- |
| GPS trên xe | Thiết bị gắn xe buggy gửi vị trí qua MQTT. Chưa có thì bắt đầu từ đặt sân, check-in và thu tiền |
| Bản đồ | Tài khoản Mapbox. Thiếu token thì bảng nhịp chơi không hiện bản đồ |
| Thanh toán | PayOS hoặc SePay. Muốn cổng khác phải viết thêm |
| Zalo | Zalo OA của sân và mẫu tin đã được Zalo duyệt |

---

## Liên hệ

Báo giá theo quy mô sân và số xe gắn thiết bị.

Người liên hệ: ..............................................................

Điện thoại: .................................................................

Email: .....................................................................

Khi liên hệ, chuẩn bị ba thông tin: số hố, số tee time mỗi ngày, và sân đã có thiết bị GPS trên xe hay chưa.
