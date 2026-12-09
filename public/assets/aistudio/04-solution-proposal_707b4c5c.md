# Đề xuất giải pháp VibeERP

Khách hàng: ................................................................
Người nhận: .................................................................
Ngày lập: ...................................................................
Hiệu lực báo giá: 30 ngày kể từ ngày lập
Người lập: ..................................................................

---

## 1. Bối cảnh tiếp nhận từ buổi khảo sát

Phần này điền sau buổi làm việc đầu tiên. Giữ ngắn, mỗi dòng là một việc đang tốn thời gian hoặc một con số đang phải ghép tay.

- Số phần mềm đang dùng và chỗ dữ liệu bị đứt giữa các phần mềm
- Số người dùng theo từng nhóm nghiệp vụ
- Báo cáo nào đang lấy từ Excel, ai là người ghép số, mất bao lâu mỗi kỳ
- Chế độ kế toán đang áp dụng và năm bắt đầu
- Ràng buộc hạ tầng: dữ liệu có buộc nằm trong mạng nội bộ hay không

## 2. Phạm vi đề xuất

Đề xuất chia ba gói để khách chọn mức đầu tư. Gói B là mức thường được chọn khi có kế toán và bán hàng cùng tham gia.

| Hạng mục | Gói A: Kế toán | Gói B: Kế toán + Bán hàng | Gói C: Toàn bộ |
| --- | --- | --- | --- |
| Template Kế toán Việt Nam | Có | Có | Có |
| Template Bán hàng & Kho | Không | Có | Có |
| Template CRM | Không | Không | Có |
| Template Nhân sự & Tiền lương | Không | Không | Có |
| Template Quản lý dự án | Không | Không | Tùy chọn |
| Dựng đối tượng riêng trên Studio | 3 đối tượng | 6 đối tượng | 10 đối tượng |
| Báo cáo riêng | 2 | 4 | 6 |
| Nhập số dư đầu kỳ | Có | Có | Có |
| Đào tạo trực tiếp | 1 buổi | 2 buổi | 3 buổi |
| Chạy song song | 4 tuần | 6 tuần | 8 tuần |

### Ngoài phạm vi

Các mục sau không nằm trong đề xuất này, nếu cần thì lập phạm vi riêng: nối hóa đơn điện tử và HTKK, chữ ký số, đánh giá lại chênh lệch tỷ giá cuối kỳ, tích hợp máy chấm công, đồng bộ với phần mềm bán hàng đang chạy.

## 3. Kiến trúc đề xuất

Một tenant VibeERP, dữ liệu trong một cơ sở dữ liệu PostgreSQL. Toàn bộ đối tượng khai báo bằng metadata nên không cần dựng thêm service cho từng nghiệp vụ.

```text
Người dùng (trình duyệt)
        │ HTTPS
        ▼
ERP Runtime (Go + React)
   ├── Schema Studio
   ├── API /api/v1 (CRUD, báo cáo, quy tắc)
   ├── MCP endpoint cho AI Agent
   └── Nhật ký kiểm toán
        │
        ├── PostgreSQL 16 (dữ liệu nghiệp vụ)
        └── Platform (license, phiên bản, sao lưu R2)
```

Phương án triển khai đề xuất: [cloud / on-premise], chọn theo câu trả lời ở mục 1.

- Cloud: Platform tạo VPS riêng, Cloudflare Tunnel, SSL tự động, subdomain `{slug}.vibeerp.com`. Khách không phải quản trị máy chủ.
- On-premise: docker compose trên server của khách, license key gắn thiết bị, chỉ mở kết nối outbound HTTPS để xác thực license. Dữ liệu không ra ngoài.

## 4. Kế hoạch triển khai

| Tuần | Việc chính | Kết quả bàn giao |
| --- | --- | --- |
| 1 | Cài đặt, cấu hình tổ chức, chọn chế độ kế toán | Tenant chạy được, tài khoản admin |
| 1 | Chốt danh mục cần nhập, phân công người phụ trách hai bên | Biên bản phạm vi |
| 2-3 | Nhập danh mục, số dư đầu kỳ, bảng giá, khách hàng, hàng hóa | Dữ liệu nền đủ để phát sinh chứng từ |
| 3-5 | Dựng đối tượng và báo cáo riêng trên Studio | Đối tượng và báo cáo theo phạm vi gói |
| 5-6 | Cấu hình phân quyền, khóa sổ, quy trình duyệt | Ma trận quyền được khách ký xác nhận |
| 6-7 | Đào tạo theo nhóm nghiệp vụ | Biên bản đào tạo |
| 7-10 | Chạy song song với cách làm hiện tại | Sổ sách và báo cáo hai bên khớp |
| 11-12 | Đối soát, xử lý chênh lệch, chốt dùng chính thức | Biên bản nghiệm thu |

Mốc then chốt là tuần 10: nếu số liệu chạy song song chưa khớp, lùi thời điểm dùng chính thức thay vì cắt bớt bước đối soát.

## 5. Chi phí

### 5.1 License

Giá lấy từ bảng `license_plans` của Platform, đơn vị VND.

| Phương án | Cách tính | Thành tiền năm đầu |
| --- | --- | --- |
| Cloud Starter | 490.000 × 12 | 5.880.000 |
| Cloud Business | 1.290.000 × 12 | 15.480.000 |
| Cloud Enterprise | 2.990.000 × 12 | 35.880.000 |
| On-Premise Standard | trả một lần | 9.900.000 |
| On-Premise Multi-Node | trả một lần | 19.900.000 |

Gói Cloud Free dùng miễn phí 90 ngày, tối đa 5 người, hạ tầng dùng chung. Có thể bắt đầu bằng gói này rồi nâng cấp, dữ liệu giữ nguyên.

### 5.2 Dịch vụ triển khai

Phần này báo giá theo khối lượng thực tế của gói đã chọn.

| Hạng mục | Số người-ngày | Đơn giá | Thành tiền |
| --- | --- | --- | --- |
| Khảo sát và lập phạm vi | [ ] | [ ] | [ ] |
| Cài đặt, cấu hình, nhập danh mục | [ ] | [ ] | [ ] |
| Dựng đối tượng và báo cáo riêng | [ ] | [ ] | [ ] |
| Đào tạo và chạy song song | [ ] | [ ] | [ ] |
| **Tổng** | | | **[ ]** |

Chi phí hạ tầng on-premise do khách trả trực tiếp cho nhà cung cấp server. Chi phí cloud đã nằm trong license.

## 6. Cam kết dịch vụ

| Hạng mục | Cloud Starter / Business | Cloud Enterprise | On-Premise |
| --- | --- | --- | --- |
| Cam kết thời gian hoạt động | Không cam kết bằng văn bản | 99,9% | Theo hạ tầng của khách |
| Sao lưu | Theo chính sách của Platform | Hằng ngày | Khách tự cấu hình, có script mẫu |
| Kênh hỗ trợ | Email và Zalo giờ hành chính | Email, Zalo, điện thoại | Email và Zalo |
| Phản hồi khi hệ thống dừng | Trong 8 giờ làm việc | Trong 4 giờ | Trong 8 giờ làm việc |
| Nâng cấp phiên bản | Tự động theo bản phát hành | Theo lịch khách duyệt | Khách chủ động |

Mức 99,9% chỉ áp cho gói Enterprise vì đó là mức Platform công bố trong `features_json` của gói. Các gói còn lại không có cam kết bằng văn bản. Thời gian phản hồi trong bảng là mức đề xuất để hai bên thống nhất khi ký hợp đồng, không phải mức đang niêm yết.

## 7. Trách nhiệm hai bên

VibeERP chịu trách nhiệm: cài đặt, cấu hình, dựng đối tượng và báo cáo theo phạm vi, đào tạo, hỗ trợ trong thời gian chạy song song, bàn giao tài liệu vận hành.

Khách hàng chịu trách nhiệm: cử một người phụ trách có quyền quyết định nghiệp vụ, cung cấp dữ liệu danh mục và số dư đầu kỳ, bố trí người dùng tham gia đào tạo, xác nhận ma trận phân quyền trước khi dùng chính thức, thanh toán đúng hạn.## 8. Tiêu chí nghiệm thu

1. Đăng nhập được bằng tài khoản của từng nhóm người dùng, thấy đúng menu và đúng trường theo ma trận quyền đã ký.
2. Phát sinh được một chứng từ mẫu cho mỗi loại trong phạm vi, ghi sổ thành công.
3. Báo cáo trong phạm vi ra đúng số so với bản chạy song song, sai lệch bằng 0 hoặc đã giải thích từng dòng.
4. B01 cân bằng, dòng kiểm tra tổng tài sản trừ tổng nguồn vốn ra 0.
5. Đối tượng và báo cáo riêng dựng trên Studio chạy được sau khi khởi động lại hệ thống.

## 9. Rủi ro và cách xử lý

| Rủi ro | Dấu hiệu | Cách xử lý |
| --- | --- | --- |
| Dữ liệu danh mục về muộn | Tuần 3 chưa nhập xong | Lùi mốc chạy song song, không lùi bước đối soát |
| Người dùng quen cách cũ | Tuần 7 vẫn nhập Excel song song | Chọn một nhóm làm trước, dùng kết quả nhóm đó để thuyết phục |
| Chế độ kế toán chọn sai | B01 ra chỉ tiêu không dùng | Đổi chế độ trên đơn vị kế toán trước khi phát sinh chứng từ |
| Phạm vi phình ra | Yêu cầu thêm ngoài biên bản | Lập phụ lục phạm vi và báo giá riêng |

## 10. Bước tiếp theo

1. Khách xác nhận gói A, B hay C.
2. Chọn cloud hay on-premise.
3. Cử người phụ trách hai bên.
4. Ký phụ lục phạm vi và lịch thanh toán.
5. Khởi động tuần 1 trong vòng 10 ngày làm việc sau khi ký.
