# DOmniGuard · Danh mục năng lực sản phẩm

Tài liệu mô tả toàn bộ module, công cụ và giới hạn của DOmniGuard phiên bản 0.15.1. Số liệu đếm trực tiếp từ mã nguồn: 48 công cụ MCP, 29 rule MITRE trong bốn gói, 26 tiêu chí CIS, 39 package nội bộ và khoảng 63.800 dòng Go.

---

## 1. Cách đọc tài liệu

Mỗi nhóm năng lực gồm ba phần: việc nó làm, bằng chứng trong code, và giới hạn cần biết trước khi hứa với khách. Phần giới hạn mô tả đúng mức trưởng thành của từng module tại thời điểm phát hành, không nhằm từ chối trách nhiệm.

DOmniGuard không phải SIEM và không phải XDR dạng SaaS. Sản phẩm tạo ra sự kiện đã kết luận kèm bằng chứng, rồi đẩy sang hệ thống khác qua webhook, syslog hoặc Prometheus. Việc lưu log dài hạn và tương quan đa nguồn vẫn thuộc hệ thống của khách.

---

## 2. Bản đồ năng lực

| Nhóm | Việc nó làm | Package chính |
| --- | --- | --- |
| Thu thập tín hiệu | Đọc log, tệp, tiến trình, socket, gói cài, DNS | `internal/watcher`, `internal/monitor` |
| Phát hiện | Rule MITRE, Sigma, threat feed, CVE, webshell, DGA | `internal/rules`, `internal/sigma`, `internal/vuln`, `internal/malware`, `internal/dnsdetect` |
| Kết luận | Triage tất định, process lineage, ngữ cảnh container | `internal/triage`, `internal/lineage`, `internal/container` |
| Phản ứng | 20 công cụ hành động có guardrail | `internal/actions`, `internal/policy` |
| Kiểm soát | Guardrail, phê duyệt, audit chuỗi băm, giới hạn thiệt hại | `internal/approval`, `internal/audit` |
| Bề mặt AI | 48 công cụ MCP, transport HTTP/TLS, Unix socket, stdio | `internal/tools`, `internal/mcpserver` |
| Fleet | Hub mTLS, đăng ký node, policy bundle có chữ ký, miễn dịch bầy đàn | `internal/hub`, `internal/fleetbootstrap` |
| Hosting Guard | Kiểm kê website, WAF theo domain, quét webshell | `internal/sites`, `internal/waf`, `internal/malware` |
| Posture | 26 tiêu chí CIS Level 1, điểm có trọng số, báo cáo HTML | `internal/posture`, `internal/report` |
| Tích hợp | Telegram, webhook ký HMAC, syslog, Prometheus, CLI | `internal/notify`, `internal/webhook`, `internal/forward`, `internal/api` |

---

## 3. Thu thập tín hiệu

### 3.1 Toàn vẹn tệp

Theo dõi thay đổi bằng sự kiện hệ thống tệp, có quét lại định kỳ để bắt thay đổi bị bỏ sót. Khi không đăng ký được watcher, module tự chuyển sang chế độ quét thay vì dừng daemon.

Mức nghiêm trọng phân theo vị trí và loại tệp. Tệp thực thi mới trong thư mục upload là HIGH. Tệp hệ thống nhạy cảm bị sửa là CRITICAL. Nhị phân hệ thống đổi ngoài đợt cập nhật gói là HIGH. Phần còn lại là LOW. Khi nghi ngờ webshell, sự kiện đính kèm 10 dòng truy cập gần nhất để phân biệt upload hợp lệ với khai thác.

Bằng chứng: `internal/watcher/fim`.

### 3.2 Phân tích log

Ba nguồn chính là SSH, web server và syslog. Với SSH, module bắt dò mật khẩu, quét tên người dùng, đăng nhập thành công sau nhiều lần sai và đăng nhập root ngoài danh sách quản trị. Với web, module bắt bão request theo IP, quét đường dẫn nhạy cảm, chùm lỗi 4xx/5xx và đột biến số request mỗi giây toàn cục từ nhiều IP. Ngưỡng mặc định cho đột biến toàn cục là 300 request mỗi giây.

Sự kiện trùng được gộp theo cửa sổ cấu hình, giữ bộ đếm và tối đa 20 mẫu, rồi phát một sự kiện tổng hợp khi hết cửa sổ.

Bằng chứng: `internal/watcher/logtail`, `internal/watcher/parsers`.

### 3.3 Tiến trình và kernel

Đường chính là tracepoint `sched_process_exec` qua tracefs. Khi kernel hoặc quyền không đáp ứng, module lùi về quét `/proc` và đọc log auditd. Việc lùi này tự động, không làm lỗi khởi động.

Đây là điểm cần nói rõ với khách: bản 0.15.1 chưa nạp bytecode eBPF CO-RE. Bản này dùng tracefs và auditd, nên không bắt được mọi lời gọi syscall như `connect` hay `openat` ở mức nhân. Phần này nằm trong lộ trình, chưa phải năng lực đã có.

Bằng chứng: `internal/watcher/ebpf`, `internal/watcher/proc`.

### 3.4 Mạng và cổng

Module đọc bảng socket, phân biệt hướng vào và hướng ra, đối chiếu cổng đáng ngờ và danh sách IP xấu. Cảnh báo cổng được gộp theo chủ sở hữu, nên hai mươi cổng Docker publish sinh một thẻ duyệt thay vì hai mươi thẻ.

Mức cảnh báo theo mức phơi nhiễm chứ không theo số cổng. Cổng điều khiển như 2375, 2376, 6443, 10250 là CRITICAL. Dashboard hoặc database trên `0.0.0.0` là HIGH. Cổng lạ trên `0.0.0.0` là MEDIUM. Loopback hoặc bind vào IP cụ thể là LOW. Khuyến nghị mặc định là đóng cổng, thay vì thêm vào danh sách cho phép.

Bằng chứng: `internal/watcher/net`, `internal/ports`.

### 3.5 Gói cài đặt

Đọc cơ sở dữ liệu gói của hệ điều hành để đối chiếu với nguồn CVE. Không tự chạy cập nhật, không tự nâng cấp gói. Việc vá thuộc về khách hàng hoặc pipeline CI/CD.

Bằng chứng: `internal/watcher/pkgdb`.

### 3.6 DNS và kênh chỉ huy

Đọc log resolver có sẵn như dnsmasq, pi-hole, BIND, unbound. Không bắt gói tin, không đổi resolver, không chặn truy vấn. Hai loại cảnh báo: tên miền khớp threat feed là CRITICAL, tên miền trông như sinh tự động là MEDIUM hoặc HIGH. Mỗi domain có cooldown mặc định 30 phút để một máy bị nhiễm không làm ngập hàng đợi.

Bằng chứng: `internal/watcher/dns`, `internal/dnsdetect`.

### 3.7 Process lineage

Vòng đệm giới hạn 5.000 mục trong 15 phút, ghi quan hệ PID, PPID, tên tệp thực thi và dòng lệnh. Sự kiện HIGH và CRITICAL mang thêm chuỗi tiến trình dạng `curl ← bash ← sshd ← systemd`, kể cả khi tiến trình đã thoát.

Đây là telemetry. Bằng chứng kiểm toán nằm ở audit log và ảnh chụp pháp y, không nằm ở vòng đệm này.

Bằng chứng: `internal/lineage`.

### 3.8 Container

DOmniGuard chạy trên host và đọc metadata runtime qua Unix socket, mặc định `/var/run/docker.sock`. Sự kiện của tiến trình trong container mang thêm mã, tên, image, compose project và trạng thái. Không cài agent vào trong container, không mount socket vào workload.

Thiếu socket hoặc không đủ quyền thì sự kiện không có ngữ cảnh container, phần còn lại vẫn chạy bình thường.

Bằng chứng: `internal/container`.

---

## 4. Phát hiện

### 4.1 Rule MITRE

29 rule YAML chia bốn gói.

| Gói | Số rule | Trọng tâm |
| --- | --- | --- |
| `linux-base.yaml` | 16 | Reverse shell, pipe shell, thực thi từ thư mục tạm, leo thang đặc quyền, persistence, credential access |
| `network-recon.yaml` | 5 | Quét cổng, quét dịch vụ, hành vi trinh sát mạng |
| `web-docker.yaml` | 6 | Khai thác web, container thoát ly, hành vi trong container |
| `web-guard.yaml` | 2 | Tín hiệu tầng website và WAF |

Mỗi rule có mã MITRE, tactic, kỹ thuật, biểu thức khớp và danh sách loại trừ. Rule nạp lại khi tệp thay đổi, không cần khởi động lại.

### 4.2 Sigma

Engine Sigma hỗ trợ tập con đã ghi rõ: chọn trường với `equals`, `contains`, `startswith`, `endswith`, `re`, kết hợp `and`/`or`/`not`, cú pháp `all of x*` và `1 of x*`, cùng ánh xạ logsource. Cấu trúc ngoài tập con như aggregation, `near` hay danh sách keyword bị bỏ qua kèm lý do, hiển thị trong `dog sigma list`. Rule không đoán, không xấp xỉ.

Sigma chỉ nâng mức nghiêm trọng, không hạ. Rule có mức thấp hơn sự kiện hiện tại thì giữ nguyên.

Bằng chứng: `internal/sigma`.

### 4.3 Threat intelligence

Bốn feed mặc định: FireHOL level 1, Spamhaus DROP IPv4, Spamhaus DROP IPv6 và danh sách Tor exit. Đối chiếu theo cấu trúc dữ liệu cho kết quả O(1), không quét tuần tự. AbuseIPDB là tùy chọn, có hạn mức ngày và bộ nhớ đệm.

Mất mạng vẫn trả kết quả từ bản cache cũ và đánh dấu `stale_cache`, thay vì báo lỗi trắng.

Bằng chứng: `internal/threatintel`.

### 4.4 CVE và vá ảo

Đối chiếu gói cài đặt với OSV, CISA KEV và EPSS. Mỗi CVE có trạng thái EXPOSED, SHIELDED, PATCHED hoặc IGNORED. Khi có WAF, DOG sinh rule chặn tạm gọi là vá ảo, và tự gỡ khi gói được nâng cấp.

Bằng chứng: `internal/vuln`, `internal/waf`.

### 4.5 WordPress advisory

Plugin và phiên bản đọc từ docroot được đối chiếu với feed advisory, hỗ trợ cú pháp khoảng phiên bản. Thứ tự ưu tiên là file cục bộ, rồi cache, rồi mạng, nên mất mạng vẫn có kết quả.

Module chỉ đọc. Không tự nâng cấp hay xoá plugin.

Bằng chứng: `internal/wpadvisory`.

### 4.6 Webshell và malware

Hơn 20 chữ ký PHP cộng heuristic cho thư mục upload, tmp và cache. Mỗi tệp chỉ sinh một finding, gộp mọi chữ ký khớp. Bỏ qua tệp lớn hơn ngưỡng cấu hình, bỏ qua binary, bỏ qua `.git` và `node_modules`.

Cách ly ghi lại mã băm, chủ sở hữu và thời điểm sửa, nên hoàn tác đúng từng byte.

Bằng chứng: `internal/malware`.

### 4.7 Beacon

Phát hiện kết nối ra ngoài đều đặn tới cùng một điểm cuối. Mặc định tắt, vì CDN keep-alive cũng đều đặn. Khi bật phải đo false positive trước.

Bằng chứng: `internal/watcher/net`.

---

## 5. Kết luận tất định

Mỗi sự kiện mang khối `triage` do code sinh ra trước khi gửi webhook. Khối này gồm kết luận, mức độ, độ tin cậy, tiêu đề, danh sách lý do, hành động đề xuất, câu hỏi cho người vận hành và trường `decided_by: "policy"`.

Đầu vào của quyết định là dữ kiện đã lưu. Văn bản tự do không được dùng. Cụ thể gồm danh sách quản trị theo CIDR, kết quả threat feed đã làm giàu, lịch sử đăng nhập cùng IP trong 14 ngày, cờ đăng nhập thành công sau nhiều lần sai của chính máy, mức phơi nhiễm của cổng và danh sách cổng điều khiển. Lý do loại raw log và nội dung tệp khỏi đầu vào là chúng tạo bề mặt prompt injection.

AI agent được phép bất đồng, nhưng phải nói ra. Công cụ `record_triage_result` trả lại kết luận của policy và bật cờ `verdict_overridden` khi lệch, kèm yêu cầu nêu bằng chứng mới.

Bằng chứng: `internal/triage`.

---

## 6. Phản ứng

20 công cụ hành động, tất cả đi qua guardrail, policy và audit.

| Công cụ | Việc nó làm | Hoàn tác |
| --- | --- | --- |
| `ban_ip_firewall` | Chặn IP hoặc CIDR trên firewall đang dùng | `unban_ip` |
| `unban_ip` | Gỡ chặn | Không cần |
| `ban_ips_batch` | Chặn 1 đến 100 IP hoặc CIDR trong một lần | `unban_ip` |
| `quarantine_file` | Cách ly tệp nghi vấn, giữ metadata gốc | `restore_quarantined_file` |
| `restore_quarantined_file` | Khôi phục tệp về đúng đường dẫn, quyền, chủ sở hữu | Không cần |
| `rate_limit_ip_nginx` | Giới hạn tần suất theo IP, kiểm tra cấu hình trước khi reload | Xoá rule và reload |
| `kill_process` | Dừng tiến trình không bảo vệ | Không thể |
| `restart_service` | Khởi động lại dịch vụ trong danh sách cho phép | Không thể |
| `delete_file` | Xoá một tệp, không xoá đệ quy | Không thể |
| `lock_system_user` | Khoá tài khoản không đặc quyền | `unlock_system_user` |
| `unlock_system_user` | Mở khoá tài khoản | Không cần |
| `reboot_server` | Hẹn khởi động lại máy | Không thể |
| `rollback_action` | Lùi một hành động đã thi hành | Không cần |
| `allowlist_expected_port` | Cho phép một nhóm cổng trong thời hạn, gắn fingerprint | `dog ports revoke` |
| `allowlist_expected_process` | Cho phép một tệp thực thi thuộc root, chặn shell và interpreter | `rollback_action` |
| `isolate_host_network` | Cô lập mạng khẩn cấp, giữ SSH quản trị và Hub | `release_host_isolation` |
| `release_host_isolation` | Gỡ cô lập | Không cần |
| `pause_container` | Tạm dừng mọi tiến trình trong container | Mở lại container |
| `disconnect_container_network` | Cắt mạng của container khỏi network người dùng | Không hoàn tác được |
| `cloudflare_under_attack` | Bật Under Attack Mode có thời hạn | Tự khôi phục theo lease |

Ba công cụ luôn cần người duyệt và không bao giờ tự chạy: hai công cụ allowlist và công cụ cô lập mạng. Hai công cụ container cũng luôn cần duyệt.

---

## 7. Kiểm soát

### 7.1 Guardrail cứng

Không tắt được bằng cấu hình. Gồm chặn địa chỉ quản trị, địa chỉ nội bộ và địa chỉ loopback; chặn PID hệ thống, PID của chính DOG và tiến trình bảo vệ; sandbox đường dẫn kèm danh sách tệp nhạy cảm bị cấm đọc; kiểm tra tham số nghiêm ngặt, không cho `sh -c`.

Guardrail chạy trước policy và chạy lại ngay trước khi thi hành, phòng trường hợp trạng thái đổi trong lúc chờ duyệt, ví dụ PID bị tái sử dụng.

### 7.2 Policy ba mức

`auto_execute`, `require_approval` và `deny`. Công cụ hành động không khai báo trong policy mặc định rơi vào `require_approval`. Chế độ `dry_run` ghi audit và hiện bản xem trước nhưng không chạm hệ thống.

### 7.3 Phê duyệt

Yêu cầu chờ duyệt có thời hạn, mặc định 15 phút. Hai sự kiện cùng đề xuất một công cụ trên cùng mục tiêu chỉ tạo một yêu cầu, tránh làm người trực bấm nhiều thẻ giống nhau. Kênh duyệt là Telegram hoặc CLI.

### 7.4 Audit chuỗi băm

Mỗi bản ghi khoá bản ghi trước bằng hàm băm. Lệnh `dog audit verify` phát hiện đúng bản ghi bị sửa. Audit ghi lần gọi công cụ, quyết định, trạng thái và thời lượng.

### 7.5 Giới hạn thiệt hại

Trần số lần chặn, số lần dừng tiến trình và số hành động mỗi giờ. Vượt trần trả mã `RATE_LIMITED` thay vì thi hành tiếp.

---

## 8. Bề mặt MCP

48 công cụ chia hai nhóm.

Nhóm đọc gồm 28 công cụ. Nhóm này đo tài nguyên hệ thống, liệt kê tiến trình và chi tiết tiến trình, kiểm tra kết nối mạng và cổng lắng nghe, đọc log theo tên đã khai báo, đọc nội dung tệp trong sandbox, kiểm tra mã băm và so baseline, xem trạng thái dịch vụ, liệt kê IP bị chặn, xem sự kiện gần đây, trạng thái hành động và hành động chờ duyệt, dựng timeline sự kiện, tra danh tiếng IP và IOC, xem lỗ hổng của node và chi tiết CVE, kích hoạt quét gói, lấy ảnh chụp pháp y, ghi kết luận triage, kiểm kê website, xem trạng thái WAF và phát hiện malware, liệt kê container và chi tiết container, xem process lineage, và kiểm tra plugin WordPress.

Nhóm hành động gồm 20 công cụ đã liệt kê ở mục 6.

Transport gồm HTTP có TLS tại `/mcp`, SSE tại `/mcp/sse`, định tuyến theo node tại `/mcp/nodes/{host_id}`, Unix socket tại `/run/domniguard/mcp.sock` và cầu stdio qua `domniguard mcp --stdio`. Token chỉ đọc là token riêng, gọi công cụ hành động sẽ trả `POLICY_DENIED`.

Dữ liệu do máy chủ trả về được đánh dấu không tin cậy và loại bỏ ký tự điều khiển. Mục đích là để nội dung do kẻ tấn công đặt vào log không đánh lừa được agent.

---

## 9. Fleet Hub

Node đăng ký bằng mã tham gia có hạn dùng, tiêu thụ nguyên tử nên dùng lại sẽ bị từ chối. Kênh truyền dùng TLS 1.2 trở lên và mTLS. Node chỉ mở kết nối ra ngoài, không cần mở cổng vào và không cần VPN.

Hub phát rule và allowlist dưới dạng bundle ký Ed25519. Node xác minh chữ ký trước khi áp dụng. Miễn dịch bầy đàn cho phép một node phát hiện thì lệnh chặn lan sang các node khác, có bỏ qua IP của Hub, IP của node, dải CDN và danh sách cho phép.

Hub có giao diện web, API quản trị, endpoint Prometheus và bot Telegram riêng với các lệnh `/fleet`, `/node`, `/vuln`, `/herd`, `/isolation`.

Bằng chứng: `internal/hub`, `internal/fleetbootstrap`.

---

## 10. Hosting Guard

Kiểm kê website ở chế độ chỉ đọc: domain, docroot, ứng dụng, phiên bản PHP, TLS và chủ sở hữu. Hỗ trợ nginx, Apache và OpenLiteSpeed. Không sửa, không reload web server.

WAF dùng ModSecurity với OWASP Core Rule Set. Rule của từng domain render vào `waf.fragment_dir`, mặc định `/etc/domniguard/waf/<domain>.conf`, và control panel thêm đúng một dòng include. Chế độ mặc định là `detect`, ghi log mà không chặn. Chuyển sang `block` sau khi đo false positive. Exception theo rule ID.

Quét webshell trên docroot, có cách ly và hoàn tác. MCP chỉ có ba công cụ đọc cho phần này. Muốn đổi chính sách thì dùng CLI để có audit.

Bằng chứng: `internal/sites`, `internal/waf`, `internal/malware`.

---

## 11. Posture và báo cáo

26 tiêu chí CIS Level 1, chấm điểm có trọng số theo mức nghiêm trọng, xếp hạng A đến E. Mỗi tiêu chí sai kèm mã CIS và cách sửa. Chỉ đọc, không chạy lệnh hệ thống, không ghi file.

Xuất HTML tự chứa, không phụ thuộc CDN, mọi đầu vào được escape. Dùng được để gửi khách hoặc đính kèm hồ sơ kiểm toán.

Báo cáo định kỳ có bốn định dạng: văn bản, HTML cho Telegram, CSV và JSON. Có thể đính kèm tệp qua bot.

Bằng chứng: `internal/posture`, `internal/report`.

---

## 12. Tích hợp và thông báo

| Kênh | Chi tiết |
| --- | --- |
| Webhook | POST JSON tối đa 256 KB, chữ ký HMAC trên `timestamp.body`, cửa sổ chống phát lại 300 giây, gửi lại tối đa 10 lần với backoff |
| Webhook kiểu GitHub | `X-Hub-Signature-256` trên body, kèm `Idempotency-Key`, payload tối đa 64 KiB |
| Syslog | UDP, TCP hoặc Unix socket, định dạng `plain`, `cef` hoặc `json`, hàng đợi có giới hạn nên collector chết không làm nghẽn phát hiện |
| Telegram | Cảnh báo, thẻ phê duyệt có nút, lệnh vận hành, báo cáo đính kèm |
| Prometheus | Endpoint cục bộ và trên Hub |
| CLI | Toàn bộ vòng đời từ cài đặt đến điều tra |

Có tích hợp sẵn với nền tảng AI Vira qua lệnh `domniguard vira connect`, dùng OAuth thiết bị và webhook ký HMAC.

---

## 13. Dòng lệnh

Nhóm lệnh theo việc.

| Nhóm | Lệnh |
| --- | --- |
| Vận hành | `status`, `report`, `doctor`, `config show`, `config set`, `validate-config`, `version` |
| Vòng đời | `setup`, `upgrade`, `uninstall`, `run` |
| Điều tra | `actions`, `audit show`, `audit verify`, `triage`, `lineage`, `dns explain` |
| Bảo vệ website | `sites`, `waf`, `scan`, `guard` |
| Hạ tầng | `containers`, `posture`, `ports`, `isolation` |
| Tình báo | `intel`, `vuln`, `sigma`, `wp-vuln` |
| Fleet | `hub`, `fleet`, `hub join-code`, `hub nodes`, `hub herd`, `hub isolate` |
| AI | `mcp`, `vira`, `tools` |

Bí danh `dog` được tạo khi cài, nên `sudo dog status` tương đương `sudo domniguard status`.

---

## 14. Giới hạn cần nói trước

| Hạng mục | Hiện trạng 0.15.1 |
| --- | --- |
| eBPF CO-RE | Chưa có. Dùng tracefs, auditd và dự phòng `/proc` |
| Windows, macOS | Không thuộc phạm vi |
| HA nhiều Hub | Chưa có. Một Hub phục vụ một fleet |
| Đa khách hàng trên một Hub | Chưa có. Mỗi khách cần một Hub riêng |
| RBAC, SSO trên giao diện web | Chưa có |
| Chứng nhận SOC 2, ISO 27001, PCI DSS | Chưa có |
| Benchmark tải độc lập | Chưa có. Ngưỡng thời gian là mục tiêu thiết kế |
| YARA nội dung tệp | Chưa có engine thật, cần thư viện C |
| Lưu log tập trung | Không làm. Thuộc SIEM của khách |

---

## 15. Phân phối và vòng đời

Bốn kênh cài đặt: kho APT với gói `.deb` cho amd64 và arm64, kho RPM với gói `.rpm`, npm cho Node.js 18 trở lên, và mirror HTTPS. Cả hai kho đều ký GPG, apt và dnf từ chối index bị sửa.

Mỗi bản phát hành kèm SBOM CycloneDX và chữ ký cosign keyless cho `SHA256SUMS` và SBOM. Kiểm tra bằng `cosign verify-blob` rồi `sha256sum -c`.

Nâng cấp qua package manager gọi `apt` hoặc `dnf`, không thay binary trực tiếp, nên cơ sở dữ liệu gói luôn là nguồn sự thật. Cấu hình trong `/etc/domniguard` không bị ghi đè.
