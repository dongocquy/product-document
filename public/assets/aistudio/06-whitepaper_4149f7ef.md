# Nhịp chơi không phải cảm giác: đo bằng gì và trả giá ra sao

Sách trắng về quản trị nhịp chơi tại sân golf Việt Nam.

Phiên bản: 1.0 · Ngày: .............. · Tác giả: ......................................

---

## Tóm tắt

Phần lớn sân golf Việt Nam quản nhịp chơi bằng bộ đàm và kinh nghiệm của marshal. Cách làm này phát hiện chậm, không để lại dữ liệu, và phụ thuộc vào người trực ca.

AloGolf đo nhịp chơi bằng vị trí xe buggy: mỗi hố có ba mốc tee, fairway, green; mỗi flight có một trạng thái tại một thời điểm; mọi checkpoint được lưu lại. Từ dữ liệu đó, sân trả lời được ba câu hỏi mà trước đây chỉ trả lời bằng cảm giác: hố nào tắc, khung giờ nào chậm, flight nào cần can thiệp ngay.

Sách trắng nói cả phần khó: thiết bị phải đủ, vùng phải hiệu chỉnh đúng, marshal phải tin bảng, và hệ thống phải chịu được chuyện GPS mất tín hiệu.

---

## 1. Vì sao nhịp chơi là bài toán tiền, không chỉ bài toán trải nghiệm

Một sân golf bán tee time. Mỗi khung giờ có số chỗ cố định. Nếu một flight chậm 20 phút, chỗ đó không mất ngay, nhưng dây chuyền phía sau bị đẩy: flight kế tiếp chờ ở tee, nhà hàng dồn khách vào cùng một lúc, khách cuối ngày về muộn.

Sân thường xử lý bằng ba cách: giãn tee time, tăng giá giờ cao điểm, hoặc thêm marshal. Cả ba đều là cách chấp nhận vấn đề thay vì nhìn thấy nó.

Điểm mấu chốt: sân không thiếu nỗ lực, thiếu dữ liệu. Marshal đi một vòng sân mất 15-20 phút. Giữa hai lần đi, không ai biết flight nào đang tắc. Khi biết thì đã muộn để điều chỉnh trong ngày.

## 2. Vì sao ghi chép tay không giải quyết được

Nhiều sân đã thử ghi giờ vào tee và giờ kết thúc. Cách này có ba chỗ hỏng:

Mẫu quá thưa. Chỉ có giờ vào tee và giờ kết thúc thì không biết chậm ở hố nào. Một vòng 18 hố chậm 30 phút có thể do một hố tắc 25 phút, hoặc do cả vòng chậm đều.

Người ghi bận. Vào giờ cao điểm, người ghi chính là người đang phải xử lý sự cố. Dữ liệu thiếu đúng lúc cần nhất.

Không đối chiếu được. Sổ giấy không nối được với lượt đặt, với caddie, với hóa đơn. Cuối tháng muốn biết khung 7-9 giờ sáng có chậm hơn khung 12-14 giờ không thì phải ngồi đếm.

## 3. Cách đo bằng vị trí xe

AloGolf dùng thiết bị GPS gắn trên xe buggy. Thiết bị gửi vị trí qua MQTT. Hệ thống làm bốn việc theo thứ tự:

| Bước | Việc làm | Kết quả |
| --- | --- | --- |
| Nhận | Đọc toạ độ, tốc độ, thời điểm; ghép serial thiết bị với xe và sân | Biết xe nào đang ở đâu |
| Định vị | So toạ độ với vùng tee, fairway, green của từng hố | Biết hố hiện tại và chặng hiện tại |
| Chốt mốc | Ghi checkpoint khi xe vào vùng, khi đủ xe, hoặc khi hết thời gian chờ | Có mốc thời gian cho từng hố |
| Tính trạng thái | So thời gian chơi với định mức hố cộng ngưỡng cảnh báo | Một trạng thái cho mỗi flight |

Ba mốc trên một hố cho phép tách hai loại thời gian khác nhau: thời gian chờ ở tee và thời gian chơi trong hố. Đây là điểm quan trọng nhất về mặt quản trị, vì cách xử lý hai loại này khác nhau. Chờ tee nhiều nghĩa là lịch phát bóng quá dày. Chơi trong hố lâu nghĩa là hố khó, caddie chậm, hoặc khách chơi chậm.

Nếu chỉ đo tổng thời gian vòng, hai nguyên nhân này trộn vào nhau và không sửa được cái nào.

## 4. Sáu trạng thái và ngưỡng

Mỗi flight có một trạng thái tại một thời điểm:

| Trạng thái | Điều kiện |
| --- | --- |
| Đang chuẩn bị | Xe di chuyển ra tee hoặc giữa các hố |
| Chờ phát bóng | Đã tới tee, chưa vào fairway |
| Đang chơi | Trong fairway hoặc green, trong định mức |
| Hơi chậm | Vượt định mức hố từ 60 giây |
| Chậm | Vượt định mức từ 180 giây |
| SOS | Vượt định mức từ 300 giây |

Ba ngưỡng này là mặc định, sân chỉnh được theo điều kiện thực tế. Sân đồi núi có thể cần ngưỡng rộng hơn sân đồng bằng. Điều quan trọng là ngưỡng phải được chốt với marshal trước khi bật, không phải bật rồi mới giải thích.

Trạng thái được tính từ checkpoint đã chốt, không tính từ vị trí tức thời. Cách này tránh chuyện một lần GPS nhảy làm flight đổi màu liên tục.

## 5. Dữ liệu mở ra những câu hỏi mới

Khi đã có checkpoint cho từng hố, sân trả lời được những câu mà trước đây phải họp:

- Hố nào có thời gian chơi trung bình cao nhất, và cao vào khung giờ nào
- Tỷ lệ flight bỏ qua fairway ở hố nào, dấu hiệu hố quá dài hoặc thiết kế chặng không hợp lý
- Thời gian chuyển giữa hai hố nào dài bất thường, dấu hiệu thiếu đường hoặc tắc cục bộ
- Khung giờ nào có tỷ lệ chậm cao nhất, để điều chỉnh khoảng cách tee time
- Flight nào chậm thường xuyên, để làm việc với caddie hoặc với khách

Báo cáo trong hệ thống chia năm nhóm: sự kiện chuyển hố, phân tích thời gian, thời gian round theo flight, flight theo đường, và tốc độ chơi. Xuất được CSV và Excel để đưa vào cuộc họp vận hành.

## 6. Phần khó nhất không phải phần mềm

Ba việc dưới đây quyết định hệ thống có dùng được hay không, và đều không phải việc lập trình.

Đủ thiết bị. Không gắn GPS cho toàn bộ xe thì bảng nhịp chơi chỉ đúng một phần. Sân có 20 xe, gắn 10 xe thì 10 flight không thấy. Nên gắn theo nhóm xe chạy khung giờ cao điểm trước, hoặc gắn toàn bộ rồi mới bật.

Hiệu chỉnh vùng. Vùng tee, fairway, green phải vẽ theo đúng sân thật. Vẽ sai thì xe đang ở green bị tính là fairway, và trạng thái sai ngay từ dữ liệu gốc. Việc này cần một người ra sân, không làm được từ văn phòng.

Niềm tin của marshal. Nếu bảng báo chậm một flight đang chơi bình thường, marshal sẽ bỏ qua bảng. Người triển khai phải ngồi cùng marshal vài ngày, đối chiếu từng cảnh báo với thực tế, và sửa ngưỡng trước khi yêu cầu dùng chính thức.

Có một cơ chế dự phòng: caddie bấm tay mốc cú đánh hoặc mốc hố. Khi GPS mất tín hiệu, dữ liệu tay vẫn vào hệ thống. Hai nguồn này không thay thế nhau hoàn toàn, nhưng giúp sân không bị mù hoàn toàn khi thiết bị hỏng.

## 7. Nối nhịp chơi với phần còn lại

Đo nhịp chơi chỉ có giá trị khi nối được với ba thứ khác:

Lượt đặt. Biết flight chậm thuộc khung giờ nào, khách đặt qua kênh nào, có phải khách quen hay không.

Caddie. Biết flight chậm có đi kèm caddie mới hay caddie đang quá tải. Dữ liệu này dùng để đào tạo, không dùng để phạt.

Thanh toán. Biết một ngày thu bao nhiêu trên bao nhiêu tee time đã bán, để tính doanh thu trên mỗi giờ sân. Đây là chỉ số quan trọng hơn tổng doanh thu.

AloGolf có cả bốn phần trong một hệ thống, nên việc nối dữ liệu có sẵn, không cần dự án tích hợp.

## 8. Giới hạn cần nói trước

Độ chính xác GPS. Thiết bị dân dụng có sai số vài mét đến vài chục mét. Vùng tee và green nhỏ, nên sai số có thể làm chậm thời điểm chốt mốc. Hệ thống bù bằng thời gian chờ và quy tắc chốt, nhưng không loại bỏ hoàn toàn.

Thiết bị hỏng và mất điện. Xe hỏng, pin yếu, mất sóng đều làm mất dữ liệu. Cần quy trình kiểm tra thiết bị đầu ngày và ghi nhận xe không có tín hiệu.

Một node production. Ở phiên bản hiện tại, production chạy một replica mỗi service trên một node manager. Chưa có bằng chứng chịu tải nhiều node. Sân có quy mô rất lớn cần khảo sát riêng.

Không thay được quyết định vận hành. Hệ thống báo flight chậm. Việc có kéo flight đó lại, đổi caddie, hay chấp nhận chậm vì lý do thời tiết vẫn là quyết định của người trực sân.

## 9. Cách đánh giá sau 12 tuần

Đừng đặt mục tiêu "giảm 20% thời gian vòng" ngay từ đầu. Hãy đo bốn thứ trong 12 tuần đầu:

| Chỉ số | Cách đo | Dùng để làm gì |
| --- | --- | --- |
| Tỷ lệ flight có đủ dữ liệu GPS | Số flight có checkpoint chia tổng flight | Biết thiết bị và vùng đã đủ chưa |
| Thời gian chờ tee trung bình theo khung giờ | Từ checkpoint tee của từng flight | Quyết định giãn hay dồn tee time |
| Số cảnh báo chậm mỗi ngày | Đếm trên bảng điều hành | Biết ngưỡng có hợp lý không |
| Tỷ lệ cảnh báo marshal xác nhận là đúng | Ghi lại trong hai tuần đầu | Biết có tin được bảng không |

Khi bốn chỉ số này ổn, mới bàn tới chuyện giảm thời gian vòng. Giảm trước khi đo được thì chưa biết đó là cải tiến hay may mắn.

## 10. Kết luận

Nhịp chơi là thứ sân nào cũng cảm nhận được nhưng ít sân đo được. Cảm nhận đủ để biết hôm nay chậm. Chỉ số mới đủ để biết chậm ở đâu, vì sao, và sửa cái gì.

Ba điều kiện để đo được: thiết bị đủ, vùng đúng, người trực tin bảng. Thiếu một trong ba thì hệ thống thành màn hình trang trí.

AloGolf làm phần đo và phần nối dữ liệu. Phần còn lại là vận hành của sân, và đó là phần quyết định.

---

## Phụ lục: nguồn số liệu

| Nội dung | Nguồn trong repo |
| --- | --- |
| Kiến trúc nhịp chơi, ba mốc, sáu trạng thái | `docs/pace-of-play.md` |
| Ngưỡng mặc định 60/180/300 giây | `docs/pace-of-play.md`, `apps/pace/internal/course/loader.go` |
| Quy tắc chốt checkpoint | `docs/pace-of-play.md` mục 2.4 |
| Sự kiện realtime | `docs/pace-of-play.md` mục 3 |
| Năm nhóm báo cáo | `apps/webapp/src/app/(admin)/business/analytics-reports/page.tsx` |
| Trạng thái hiển thị tiếng Việt | `apps/webapp/messages/vi/pace-dashboard.json` |
| Triển khai một node, start-first | `docker-stack.prod.yml` |
