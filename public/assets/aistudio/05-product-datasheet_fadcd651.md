# DOmniGuard · Bảng thông số kỹ thuật

Tài liệu dành cho đội hạ tầng, bảo mật và mua sắm kỹ thuật. Số liệu lấy từ mã nguồn phiên bản 0.15.1 và cấu hình mặc định trong `configs/config.example.yaml`, không lấy từ tài liệu tiếp thị.

---

## 1. Nhận diện sản phẩm

| Hạng mục | Giá trị |
| --- | --- |
| Tên sản phẩm | DOmniGuard, viết tắt DOG |
| Loại | Daemon bảo mật cho máy chủ Linux, có lớp điều khiển cho AI |
| Phiên bản tài liệu | 0.15.1 |
| Ngôn ngữ | Go 1.27 |
| Kích thước binary | Khoảng 17 MB, biên dịch tĩnh, `CGO_ENABLED=0` |
| Phụ thuộc runtime | Không có. Không Java, không Node.js trên máy chủ |
| Lưu trữ | SQLite chế độ WAL, một file trên đĩa |
| Giấy phép | Độc quyền, ghi trong `README.md` mục License |
| Bí danh lệnh | `dog` trỏ tới `domniguard` |

---

## 2. Nền tảng hỗ trợ

| Hạng mục | Giá trị |
| --- | --- |
| Hệ điều hành | Debian, Ubuntu, RHEL, Rocky, AlmaLinux, CentOS, Fedora, Alpine, openSUSE, SLES, Arch, Manjaro |
| Kiến trúc | amd64, arm64 |
| Trình quản lý dịch vụ | systemd, OpenRC, SysV |
| Firewall | ufw, firewalld, nftables, ipset, iptables |
| Quyền tối thiểu | root, để đọc log hệ thống và thao tác firewall |
| Ngoài phạm vi | Windows, macOS, thiết bị đầu cuối, thiết bị mạng |

---

## 3. Tài nguyên hệ thống

| Hạng mục | Ngưỡng |
| --- | --- |
| Bộ nhớ agent | Trần 256 MB theo `MemoryMax` của unit dịch vụ |
| Bộ nhớ Hub | Trần 512 MB |
| Dung lượng binary | Khoảng 17 MB |
| Dung lượng dữ liệu | Mặc định 512 MB, vượt thì xoá sự kiện cũ nhất |
| Thời gian lưu sự kiện | Mặc định 90 ngày, cấu hình được |
| Kích thước một sự kiện gửi đi | Tối đa 256 KB, cắt gọn và đánh dấu khi vượt |
| Ảnh chụp pháp y | Dưới 200 ms, tối đa 64 KB |
| Chu kỳ heartbeat | 30 giây, long-poll 25 giây |
| Đồng bộ rule | 15 phút |
| Quét lại toàn vẹn tệp | 1 giờ, cấu hình được |
| Quyết định phản xạ | Dưới một giây, không chờ mô hình ngôn ngữ |
| Vòng đệm process lineage | 5.000 mục, 15 phút |

Các ngưỡng thời gian trên là mục tiêu thiết kế ghi trong đặc tả, không phải kết quả benchmark độc lập. Repo chưa có bài đo tải công khai.

---

## 4. Giao diện và giao thức

### 4.1 MCP

| Hạng mục | Giá trị |
| --- | --- |
| Transport | Streamable HTTP `POST /mcp`, SSE `GET /mcp/sse`, định tuyến node `/mcp/nodes/{host_id}` |
| Unix socket | `/run/domniguard/mcp.sock` |
| Cầu stdio | `domniguard mcp --stdio` |
| Địa chỉ mặc định | `0.0.0.0:8443`, bắt buộc TLS nếu không phải loopback |
| Xác thực | `Authorization: Bearer <token>`, có token chỉ đọc riêng |
| Giới hạn tần suất | Mặc định 10 request mỗi giây |
| Số công cụ | 48, gồm 28 đọc và 20 hành động |
| Định dạng trả về | JSON trong `TextContent`, trường `status` nhận `ok`, `pending_approval` hoặc `error` |
| Mã lỗi | `INVALID_ARGUMENT`, `GUARDRAIL_VIOLATION`, `POLICY_DENIED`, `NOT_FOUND`, `UNSUPPORTED_PLATFORM`, `RATE_LIMITED`, `EXECUTION_FAILED` |

### 4.2 Webhook

| Hạng mục | Giá trị |
| --- | --- |
| Phương thức | POST JSON, tối đa 256 KB |
| Loại bản tin | `security_event`, `action_result` |
| Chữ ký mặc định | `X-DOmniGuard-Signature: sha256=HMAC(timestamp.body)` |
| Chữ ký kiểu GitHub | `X-Hub-Signature-256` trên body, kèm `Idempotency-Key` |
| Chống phát lại | Từ chối lệch thời gian quá 300 giây |
| Gửi lại | Tối đa 10 lần, backoff có nhiễu, tôn trọng `Retry-After` |
| Payload kiểu GitHub | Tối đa 64 KiB |

### 4.3 Syslog và Prometheus

Syslog hỗ trợ UDP, TCP và Unix socket, định dạng `plain`, `cef` hoặc `json`, theo RFC 5424. Hàng đợi có giới hạn, collector chết thì bỏ và đếm số bỏ, không chặn pipeline phát hiện.

Prometheus có endpoint cục bộ `GET /metrics` và endpoint trên Hub.

### 4.4 Fleet

| Hạng mục | Giá trị |
| --- | --- |
| Chiều kết nối | Node gọi ra Hub, không mở cổng vào |
| Bảo mật kênh | TLS 1.2 trở lên, mTLS |
| Cổng Hub | Cấu hình được, trình cài mặc định `:9443` |
| Đăng ký | Mã tham gia `dgc_...`, có hạn dùng, tiêu thụ nguyên tử |
| Phân phối rule | Bundle ký Ed25519, node xác minh trước khi áp dụng |
| Miễn dịch bầy đàn | Lệnh chặn lan sang node khác, bỏ qua IP Hub, IP node, dải CDN, danh sách cho phép |
| Heartbeat | 30 giây, có báo phiên bản node |

---

## 5. Lưu trữ và dữ liệu

SQLite chế độ WAL, một kết nối ghi để tránh khoá dưới tải. Mọi sự kiện được lưu cục bộ trước khi gửi ra ngoài, nên khởi động lại không mất dữ liệu chờ gửi.

Không xoá theo thời hạn với bốn loại dữ liệu: phê duyệt, danh sách chặn, baseline và cách ly tệp. Đây là bằng chứng kiểm toán, không phải log vận hành.

Dữ liệu nằm trên máy khách hàng. DOmniGuard không gửi ra ngoài trừ đích đã cấu hình.

---

## 6. Phạm vi phát hiện

| Nhóm | Năng lực |
| --- | --- |
| Toàn vẹn tệp | Sự kiện hệ thống tệp, quét lại định kỳ, phân mức theo vị trí và loại tệp, đính 10 dòng truy cập khi nghi webshell |
| Log SSH | Dò mật khẩu, quét tên người dùng, đăng nhập thành công sau nhiều lần sai, root login ngoài danh sách quản trị |
| Log web | Bão request theo IP, quét đường dẫn nhạy cảm, chùm lỗi 4xx/5xx, đột biến toàn cục mặc định 300 request mỗi giây |
| Tiến trình | Tracepoint `sched_process_exec` qua tracefs, dự phòng `/proc` và auditd |
| Mạng | Hướng vào và hướng ra, cổng đáng ngờ, danh sách IP xấu, SYN flood, connection flood |
| Rule | 29 rule MITRE trong bốn gói, nạp lại khi tệp thay đổi |
| Sigma | Tập con đã ghi rõ, cấu trúc ngoài tập con bị bỏ kèm lý do |
| Threat feed | FireHOL level 1, Spamhaus DROP IPv4 và IPv6, Tor exit, AbuseIPDB tùy chọn |
| CVE | OSV, CISA KEV, EPSS, vá ảo qua WAF |
| WordPress | Plugin và phiên bản đối chiếu advisory, ưu tiên file cục bộ rồi cache |
| Webshell | Hơn 20 chữ ký PHP cộng heuristic upload, tmp, cache |
| DNS | Tên miền khớp feed là CRITICAL, DGA là MEDIUM hoặc HIGH, cooldown 30 phút |
| Container | Ngữ cảnh container gắn vào sự kiện, đọc qua Docker hoặc Podman socket |
| Beacon | Tùy chọn, mặc định tắt |

---

## 7. Bề mặt hành động

20 công cụ hành động, chia theo mức rủi ro.

| Mức | Công cụ |
| --- | --- |
| Tự chạy theo mặc định | `ban_ip_firewall` trong ngưỡng thời gian, `ban_ips_batch` trong ngưỡng, `quarantine_file`, `rate_limit_ip_nginx`, `rollback_action` |
| Cần người duyệt theo mặc định | `kill_process`, `restart_service`, `delete_file`, `lock_system_user`, `reboot_server`, cùng các công cụ hành động không khai báo trong policy |
| Luôn cần người duyệt | `allowlist_expected_port`, `allowlist_expected_process`, `isolate_host_network`, `pause_container`, `disconnect_container_network` |

Mọi công cụ đều chạy qua guardrail cứng trước policy, và guardrail chạy lại ngay trước khi thi hành.

---

## 8. Kiểm soát bảo mật

### 8.1 Xác thực và phân quyền

MCP dùng Bearer token, có token chỉ đọc riêng. Fleet dùng mTLS, token lưu dạng băm, mã tham gia có hạn dùng và tiêu thụ nguyên tử. So sánh token và chữ ký theo hằng thời gian.

### 8.2 Guardrail cứng

Không tắt được bằng cấu hình. Gồm chặn địa chỉ quản trị, địa chỉ nội bộ, loopback và IP đang giữ phiên SSH; chặn PID hệ thống, PID của chính DOG và tiến trình bảo vệ; sandbox đường dẫn kèm danh sách tệp nhạy cảm; kiểm tra tham số nghiêm ngặt, không cho `sh -c`.

### 8.3 Bảo vệ dữ liệu

Tệp bí mật phải có quyền 0600, lỏng hơn thì từ chối khởi động. Đường dẫn đọc được phân giải liên kết tượng trưng trước khi kiểm tra, chống path traversal. Dữ liệu máy chủ trả về AI được đánh dấu không tin cậy và loại bỏ ký tự điều khiển.

### 8.4 Audit

Nhật ký nối bằng chuỗi băm, `dog audit verify` phát hiện bản ghi bị sửa. Ghi lần gọi công cụ, quyết định, trạng thái và thời lượng.

### 8.5 Giới hạn thiệt hại

Trần số lần chặn, dừng tiến trình và hành động mỗi giờ. Vượt trần trả `RATE_LIMITED`.

### 8.6 Unit dịch vụ

Chạy quyền tối thiểu, không nâng quyền, hệ thống tệp chỉ đọc trừ đường dẫn cho phép.

---

## 9. Phân phối và chuỗi cung ứng

| Kênh | Chi tiết |
| --- | --- |
| APT | Gói `.deb` cho amd64 và arm64, kho ký GPG, tự thêm nguồn khi cài |
| RPM | Gói `.rpm` cho x86_64 và aarch64, `gpgcheck=1`, `repo_gpgcheck=1` |
| npm | `domniguard`, `domniguard-linux-x64`, `domniguard-linux-arm64` |
| Mirror HTTPS | Dùng khi không muốn đi qua npm registry |
| GitHub Releases | Binary trực tiếp, kèm `SHA256SUMS` |

Mỗi bản phát hành kèm SBOM CycloneDX và chữ ký cosign keyless cho `SHA256SUMS` và SBOM. Kiểm tra bằng `cosign verify-blob` rồi `sha256sum -c`.

Nâng cấp qua package manager gọi `apt` hoặc `dnf`, không thay binary trực tiếp. Cấu hình trong `/etc/domniguard` không bị ghi đè.

---

## 10. Giới hạn đã biết

| Hạng mục | Hiện trạng |
| --- | --- |
| eBPF CO-RE | Chưa nạp bytecode. Dùng tracefs, auditd, dự phòng `/proc` |
| YARA | Chưa có engine thật, cần thư viện C |
| HA nhiều Hub | Chưa có. Một Hub phục vụ một fleet |
| Đa khách hàng trên một Hub | Chưa có |
| RBAC, SSO giao diện web | Chưa có |
| Chứng nhận SOC 2, ISO 27001, PCI DSS | Chưa có |
| Benchmark tải độc lập | Chưa có |
| Windows, macOS | Không thuộc phạm vi |
| Lưu log tập trung | Không làm, thuộc SIEM của khách |
| Vá hệ điều hành | Không tự làm |

---

## 11. Yêu cầu mạng

Máy chủ cần kết nối ra ngoài tới Hub trên cổng đã cấu hình, hoặc tới đích webhook, hoặc tới API Telegram nếu dùng bot. Không cần mở cổng vào cho Hub.

Hub cần một địa chỉ cố định và chứng chỉ TLS. Nếu đặt sau reverse proxy, khai báo URL công khai trong cấu hình.

Threat feed và CVE feed cần truy cập HTTPS định kỳ. Mất mạng thì dùng cache cũ và đánh dấu `stale_cache`, không dừng phát hiện.
