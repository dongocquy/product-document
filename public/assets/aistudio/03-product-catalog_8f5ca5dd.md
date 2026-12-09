# VibeERP · Danh mục sản phẩm và module

Tài liệu này liệt kê những gì bán được, cái nào có sẵn khi tạo tài khoản và cái nào dựng thêm. Số đối tượng và mã báo cáo lấy trực tiếp từ `erp/modules/*` và `erp/schemas/*`.

## 1. Sản phẩm gồm hai phần

| Phần | Vai trò | Ai dùng |
| --- | --- | --- |
| Platform | Đăng ký, phát hành license, provision hạ tầng cloud, xác thực license on-premise, quản lý phiên bản ERP | Người mua, người quản trị hợp đồng |
| ERP Runtime | Ứng dụng metadata: Studio, đối tượng nghiệp vụ, CRUD, quy tắc, báo cáo, phân quyền, MCP | Nhân viên nghiệp vụ, quản trị ERP |

Khác biệt giữa cloud và on-premise nằm ở ai giữ server và cách trả tiền. Sau khi cài xong, hai bên dùng cùng một bộ tính năng.

## 2. Năm template khởi tạo

Mỗi template seed sẵn danh mục, chứng từ và báo cáo. Không template nào seed số liệu nghiệp vụ như đơn hàng hay số dư; số dư đầu kỳ do kế toán tự lập phiếu rồi ghi sổ.

| Template | Đối tượng | Báo cáo | Nội dung chính |
| --- | --- | --- | --- |
| Kế toán Việt Nam | 33 | 9 (KT-001…009) | Hệ thống tài khoản theo chế độ, 12 kỳ, chứng từ, sổ cái, thuế GTGT, B01, B02 |
| CRM - Khách hàng | 8 | 3 (CRM-001…003) | Khách tiềm năng, khách hàng, liên hệ, cơ hội, phễu 6 giai đoạn, lịch chăm sóc |
| Bán hàng & Kho | 15 | 3 (BK-001…003) | Hàng hóa, đơn bán, đơn mua, phiếu nhập xuất, thẻ kho, tồn kho |
| Nhân sự & Tiền lương | 12 | 3 (HR-001…003) | Hồ sơ, phòng ban, hợp đồng, chấm công, bảng lương, BHXH và thuế TNCN |
| Quản lý dự án | 7 | 3 (PM-001…003) | Dự án, mốc, công việc, timesheet, rủi ro, vấn đề |
| Trống | 0 | 0 | Không có gì, tự dựng bằng Studio hoặc AI |

Tổng cộng 75 đối tượng trong template. Cộng thêm 8 đối tượng mẫu bán hàng của lõi và 4 đối tượng của module minh họa sổ cái, hệ thống có 87 đối tượng nghiệp vụ và 28 báo cáo.

### 2.1 Kế toán Việt Nam

Bốn chế độ, chọn một lúc tạo:

| Chế độ | Áp dụng | Ghi chú |
| --- | --- | --- |
| TT99/2025 | Doanh nghiệp, từ đầu năm 2026 | 215 tài khoản, B01 38 chỉ tiêu, B02 |
| TT133/2016 | Doanh nghiệp nhỏ và vừa | 121 tài khoản, B01-DNN 27 chỉ tiêu |
| TT88/2021 | Hộ kinh doanh | Sổ S1-S7, hóa đơn hạch toán như tiền mặt |
| TT200/2014 | Giữ để đọc dữ liệu cũ | Không dùng cho năm tài chính mới |

Đối tượng tiêu biểu: hệ thống tài khoản, đơn vị kế toán, kỳ kế toán, phiếu thu, phiếu chi, phiếu kế toán, hóa đơn bán, hóa đơn mua, sổ cái, số dư đầu kỳ, chỉ tiêu báo cáo tài chính, biểu thuế TNCN, tỷ lệ bảo hiểm.

### 2.2 CRM - Khách hàng

Đối tượng tiêu biểu: khách tiềm năng, khách hàng, người liên hệ, cơ hội bán hàng, hoạt động chăm sóc, nguồn khách, ngành nghề, giai đoạn phễu. Seed sẵn 6 giai đoạn, 6 nguồn và 9 ngành nghề.

### 2.3 Bán hàng & Kho

Đối tượng tiêu biểu: hàng hóa, nhóm hàng, đơn vị tính, kho, đơn bán, đơn mua, phiếu nhập, phiếu xuất, thẻ kho, tồn kho, khách hàng, nhà cung cấp, bảng giá. Ghi kho bị chặn nếu làm tồn âm; bỏ ghi kho phiếu nhập bị chặn nếu hàng đã xuất.

### 2.4 Nhân sự & Tiền lương

Đối tượng tiêu biểu: nhân viên, phòng ban, chức danh, hợp đồng lao động, chấm công tháng, bảng lương, phụ cấp, ngày lễ. Tham số bảo hiểm và biểu thuế TNCN 2026 lưu theo ngày hiệu lực, không viết cứng trong code.

### 2.5 Quản lý dự án

Đối tượng tiêu biểu: dự án, thành viên, mốc, công việc, timesheet, rủi ro, vấn đề, loại dự án.

## 3. Năng lực lõi dùng chung cho mọi module

| Năng lực | Có gì |
| --- | --- |
| Thiết kế đối tượng | Studio trên web: trường, kiểu dữ liệu, quan hệ, công thức, quy tắc, màn hình |
| Kế thừa schema | BaseObject, AuditedBaseObject, BaseDocument; trường kế thừa không ghi lại vào file con |
| Màn hình tự sinh | Danh sách, chi tiết, subgrid cha-con, bộ lọc nhiều điều kiện, chọn cột |
| Báo cáo | 28 báo cáo dựng sẵn; trình thiết kế mẫu in kéo thả; xuất PDF, Excel, CSV, JSON |
| Quy tắc nghiệp vụ | Biểu thức `expr-lang`, helper SUM, COUNT, LEN, AVG chạy cả backend và frontend |
| Phân quyền | Theo menu, chứng từ, trường, nút bấm; lọc theo công ty hoặc chi nhánh trong câu truy vấn |
| Nhật ký kiểm toán | Ghi chênh lệch từng lần sửa, khóa sổ theo kỳ, chặn ghi lùi ngày |
| MCP cho AI | Tự sinh tool từ schema; AI đọc, tạo, sửa, chạy báo cáo trong đúng quyền người dùng |
| Đa ngôn ngữ | Giao diện tiếng Việt và tiếng Anh |

## 4. Nền tảng và license

| Hạng mục | Chi tiết |
| --- | --- |
| Đăng ký và đăng nhập | Tài khoản Platform, xác thực qua AWS Cognito hoặc tài khoản nội bộ |
| Provision cloud | Tạo VPS riêng trên Vultr, Cloudflare Tunnel, SSL tự động, subdomain `{slug}.vibeerp.com` |
| License on-premise | Key gắn thiết bị, xác thực outbound HTTPS khi khởi động, fail-closed nếu bật kiểm tra |
| Sao lưu | Chính sách sao lưu lên Cloudflare R2, có bảng theo dõi từng bản |
| Bảo vệ quản trị | Đăng nhập hai lớp cho tài khoản admin, khóa đăng nhập tenant sau nhiều lần sai |
| Quản lý phiên bản | Bảng `erp_releases` theo SemVer, tenant cloud pin phiên bản |

## 5. Chưa nằm trong phạm vi

Nối hóa đơn điện tử, HTKK và chữ ký số chưa có. Đánh giá lại chênh lệch tỷ giá cuối kỳ chưa có. Năm tài chính lệch tháng Một chưa hỗ trợ khi nhóm theo kỳ. Quyền vượt khóa sổ đang chờ chốt chính sách. Bốn mục này nằm trong `docs/no-ky-thuat-core-framework.md` và được nêu lại trong proposal.
