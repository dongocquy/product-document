import React from 'react';
import { SlideDefinition } from '../allSlides';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const DS_FOOTER = 'Công ty TNHH Công nghệ DSOFT · DOmniGuard v0.15.1 · Bảng thông số kỹ thuật (Product Datasheet)';

/**
 * Datasheet Slide 1: Cover
 */
export function DgDs01Cover() {
  return (
    <SlideFrameDark brand="dsoft">
      <div className="flex flex-col items-center justify-center text-center px-12 -mt-6">
        <div className="mb-7 flex flex-col items-center">
          <span style={{ fontSize: '18px', fontWeight: 600, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Product Datasheet · Phiên bản 0.15.1 · Công ty TNHH Công nghệ DSOFT
          </span>
          <div style={{ width: '340px', height: '1px', background: 'linear-gradient(90deg, transparent, #38BDF8, transparent)', marginTop: '10px', opacity: 0.75 }} />
        </div>

        <h1 style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '56px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.06em' }}>
          DOmniGuard · Bảng Thông số Kỹ thuật
        </h1>

        <p className="mt-5 max-w-4xl" style={{ fontSize: '17px', color: '#CBD5E1', lineHeight: 1.55 }}>
          Dành cho đội hạ tầng, bảo mật và mua sắm kỹ thuật. Toàn bộ số liệu trích xuất trực tiếp từ mã nguồn v0.15.1 và <span className="font-mono text-sky-300">configs/config.example.yaml</span>.
        </p>

        <div className="mt-10 grid grid-cols-4 gap-5">
          {[
            ['Ngôn ngữ & Binary', 'Go 1.27 · ~17 MB (CGO=0)'],
            ['RAM & Lưu trữ', '256 MB Agent · SQLite WAL'],
            ['Giao thức AI', '48 MCP Tools · 5 Transport'],
            ['Chuỗi cung ứng', 'GPG · SBOM · Cosign'],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl px-4 py-4 text-left" style={{ width: '238px', background: 'rgba(13,25,50,0.82)', border: '1px solid rgba(56,189,248,0.42)', borderTop: '5px solid #38BDF8' }}>
              <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase' }}>{k}</div>
              <div className="font-mono mt-1.5" style={{ fontSize: '14px', fontWeight: 800, color: '#56E0C4' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

/**
 * Datasheet Slide 2: 1. Nhận diện sản phẩm & 2. Nền tảng hỗ trợ
 */
export function DgDs02IdentityAndPlatforms() {
  const idRows = [
    ['Tên / Viết tắt', 'DOmniGuard (DOG) · bí danh lệnh dog → domniguard'],
    ['Loại & Phiên bản', 'Daemon bảo mật Linux có lớp điều khiển cho AI · v0.15.1'],
    ['Ngôn ngữ & Binary', 'Go 1.27 · ~17 MB biên dịch tĩnh (CGO_ENABLED=0), 0 runtime phụ'],
    ['Lưu trữ & Giấy phép', 'SQLite WAL một file trên đĩa · Giấy phép độc quyền (DSOFT)'],
  ];

  const platRows = [
    ['Hệ điều hành Linux', 'Debian, Ubuntu, RHEL, Rocky, AlmaLinux, CentOS, Fedora, Alpine, openSUSE, SLES, Arch, Manjaro'],
    ['Kiến trúc CPU', 'amd64 và arm64'],
    ['Trình quản lý dịch vụ', 'systemd, OpenRC và SysV'],
    ['Backend Firewall (5)', 'ufw, firewalld, nftables, ipset, iptables'],
    ['Quyền & Ngoài phạm vi', 'Yêu cầu quyền root (đọc log & firewall) · Không hỗ trợ Windows, macOS, endpoint'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="1. Nhận diện sản phẩm & 2. Nền tảng hệ điều hành hỗ trợ"
      subtitle="Một file thực thi Go tĩnh duy nhất — không Java, không Node.js, tương thích hầu hết bản phân phối Linux"
      footerLeft={DS_FOOTER}
      footerRight="2 / 10"
    >
      <div className="space-y-4 py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div className="px-5 py-2.5 text-white font-bold text-sm" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}>
            1. Nhận diện sản phẩm
          </div>
          <div className="divide-y divide-slate-200">
            {idRows.map(([k, v], i) => (
              <div key={k} className="grid grid-cols-12 px-5 py-2.5 items-center text-[13px]" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="col-span-3 font-extrabold text-[#1E3A8A]">{k}</div>
                <div className="col-span-9 text-[#0F172A] font-medium">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div className="px-5 py-2.5 text-white font-bold text-sm" style={{ background: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)' }}>
            2. Nền tảng hỗ trợ
          </div>
          <div className="divide-y divide-slate-200">
            {platRows.map(([k, v], i) => (
              <div key={k} className="grid grid-cols-12 px-5 py-2.5 items-center text-[13px]" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="col-span-3 font-extrabold text-[#0F766E]">{k}</div>
                <div className="col-span-9 text-[#0F172A] font-medium">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 3: 3. Tài nguyên hệ thống & 5. Lưu trữ dữ liệu
 */
export function DgDs03ResourcesAndStorage() {
  const resources = [
    ['Bộ nhớ Agent / Hub', 'Trần 256 MB (MemoryMax) · Hub trần 512 MB'],
    ['Dung lượng Binary / Dữ liệu', 'Binary ~17 MB · DB mặc định trần 512 MB (xoá sự kiện cũ nhất)'],
    ['Thời gian lưu sự kiện', 'Mặc định 90 ngày, cấu hình linh hoạt'],
    ['Kích thước sự kiện / Ảnh pháp y', 'Sự kiện gửi đi ≤ 256 KB · Ảnh pháp y < 200 ms & ≤ 64 KB'],
    ['Heartbeat & Đồng bộ', 'Heartbeat 30s (long-poll 25s) · Đồng bộ rule 15 phút · Quét FIM 1 giờ'],
    ['Triage & Process Lineage', 'Quyết định phản xạ < 1 giây (mục tiêu thiết kế) · Lineage 5.000 mục / 15 phút'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="3. Tài nguyên hệ thống & 5. Lưu trữ SQLite WAL tại chỗ"
      subtitle="Các ngưỡng thời gian là mục tiêu thiết kế ghi trong đặc tả (chưa có benchmark tải công khai)"
      footerLeft={DS_FOOTER}
      footerRight="3 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div className="grid grid-cols-12 px-5 py-2.5 text-white font-bold text-sm" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}>
            <div className="col-span-4">Hạng mục tài nguyên</div>
            <div className="col-span-8">Ngưỡng &amp; Thông số</div>
          </div>
          <div className="divide-y divide-slate-200">
            {resources.map(([k, v], i) => (
              <div key={k} className="grid grid-cols-12 px-5 py-3 items-center text-[13.2px]" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="col-span-4 font-extrabold text-[#1E3A8A]">{k}</div>
                <div className="col-span-8 text-[#0F172A] font-medium">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl p-5 mt-4" style={{ backgroundColor: '#F0FDF4', border: '1px solid #86EFAC' }}>
          <div style={{ fontSize: '14px', fontWeight: 800, color: '#166534' }}>5. Lưu trữ bền vững &amp; 4 loại bằng chứng không xóa theo hạn</div>
          <p style={{ fontSize: '13.2px', color: '#14532D', marginTop: '5px', lineHeight: 1.5 }}>
            SQLite chế độ WAL dùng 1 kết nối ghi tránh lock dưới tải; sự kiện lưu cục bộ trước khi gửi outbox nên khởi động lại không mất dữ liệu. Bốn bảng bằng chứng kiểm toán <strong>không bao giờ bị xóa theo hạn 90 ngày</strong>: phê duyệt (approvals), danh sách chặn, baseline và cách ly tệp.
          </p>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 4: 4.1 MCP & 4.2 Webhook
 */
export function DgDs04McpAndWebhook() {
  const mcpRows = [
    ['Transport', 'POST /mcp (Streamable HTTP) · GET /mcp/sse · /mcp/nodes/{host_id} · /run/domniguard/mcp.sock · domniguard mcp --stdio'],
    ['Địa chỉ & Xác thực', 'Mặc định 0.0.0.0:8443 (bắt buộc TLS nếu khác loopback) · Authorization: Bearer <token> (có token chỉ đọc riêng)'],
    ['Giới hạn & Công cụ', 'Mặc định 10 req/s · 48 công cụ (28 đọc + 20 hành động) · JSON trong TextContent (ok / pending_approval / error)'],
    ['7 Mã lỗi chuẩn', 'INVALID_ARGUMENT · GUARDRAIL_VIOLATION · POLICY_DENIED · NOT_FOUND · UNSUPPORTED_PLATFORM · RATE_LIMITED · EXECUTION_FAILED'],
  ];

  const whRows = [
    ['Phương thức & Loại', 'POST JSON tối đa 256 KB · bản tin security_event và action_result'],
    ['Chữ ký mặc định', 'X-DOmniGuard-Signature: sha256=HMAC(timestamp.body) · chống phát lại 300 giây'],
    ['Chữ ký kiểu GitHub', 'X-Hub-Signature-256 trên body kèm Idempotency-Key · payload tối đa 64 KiB'],
    ['Cơ chế gửi lại', 'Tối đa 10 lần retry với exponential backoff có nhiễu, tôn trọng Retry-After'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="4.1–4.2 Giao diện MCP Server & Webhook ký HMAC"
      subtitle="Chuẩn hoá giao tiếp giữa máy chủ Linux, AI Agent và các hệ thống cảnh báo bên ngoài"
      footerLeft={DS_FOOTER}
      footerRight="4 / 10"
    >
      <div className="space-y-4 py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #93C5FD' }}>
          <div className="px-5 py-2.5 text-white font-bold text-sm" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}>
            4.1 Giao thức MCP (Model Context Protocol)
          </div>
          <div className="divide-y divide-slate-200">
            {mcpRows.map(([k, v], i) => (
              <div key={k} className="grid grid-cols-12 px-5 py-2.5 items-center text-[12.6px]" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="col-span-3 font-extrabold text-[#1E3A8A]">{k}</div>
                <div className="col-span-9 font-mono text-[11.6px] text-[#0F172A] leading-snug">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #6EE7B7' }}>
          <div className="px-5 py-2.5 text-white font-bold text-sm" style={{ background: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)' }}>
            4.2 Webhook ký số HMAC &amp; Chống phát lại
          </div>
          <div className="divide-y divide-slate-200">
            {whRows.map(([k, v], i) => (
              <div key={k} className="grid grid-cols-12 px-5 py-2.5 items-center text-[12.6px]" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="col-span-3 font-extrabold text-[#0F766E]">{k}</div>
                <div className="col-span-9 text-[#0F172A] leading-snug">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 5: 4.3 Syslog/Prometheus & 4.4 Fleet Hub mTLS
 */
export function DgDs05SyslogAndFleet() {
  const fleetRows = [
    ['Chiều kết nối', 'Node chủ động gọi ra Hub — tuyệt đối không mở cổng vào (zero-inbound)'],
    ['Bảo mật kênh truyền', 'TLS 1.2 trở lên kết hợp xác thực chứng chỉ hai chiều mTLS'],
    ['Cổng Hub', 'Cấu hình linh hoạt, trình cài đặt mặc định :9443'],
    ['Đăng ký node', 'Mã tham gia dgc_... có thời hạn và tiêu thụ nguyên tử 1 lần'],
    ['Phân phối Policy / Rule', 'Bundle ký chữ ký số Ed25519 — node xác minh trước khi nạp'],
    ['Miễn dịch bầy đàn & Heartbeat', 'Lan truyền lệnh chặn (trừ IP Hub, node, CDN, allowlist) · Heartbeat 30 giây kèm phiên bản'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="4.3 Syslog, Prometheus & 4.4 Giao thức Fleet Hub mTLS"
      subtitle="Đẩy telemetry sang hạ tầng giám sát sẵn có và quản lý hàng trăm node an toàn qua kênh ra ngoài"
      footerLeft={DS_FOOTER}
      footerRight="5 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-2 gap-5">
          <div className="rounded-2xl bg-white p-5" style={{ border: '1px solid #93C5FD', borderTop: '6px solid #1D4ED8' }}>
            <div style={{ fontSize: '15px', fontWeight: 800, color: '#1E3A8A' }}>Syslog RFC 5424</div>
            <p style={{ fontSize: '13.2px', color: '#334155', marginTop: '6px', lineHeight: 1.48 }}>
              Hỗ trợ UDP, TCP và Unix socket; ba định dạng <span className="font-mono font-bold">plain</span>, <span className="font-mono font-bold">cef</span> và <span className="font-mono font-bold">json</span>. Hàng đợi có giới hạn: nếu collector chết thì bỏ và đếm số bỏ, không làm nghẽn pipeline phát hiện.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5" style={{ border: '1px solid #6EE7B7', borderTop: '6px solid #0D9488' }}>
            <div style={{ fontSize: '15px', fontWeight: 800, color: '#0F766E' }}>Prometheus Metrics</div>
            <p style={{ fontSize: '13.2px', color: '#334155', marginTop: '6px', lineHeight: 1.48 }}>
              Cung cấp endpoint cục bộ <span className="font-mono font-bold">GET /metrics</span> trên từng node và endpoint tổng hợp trực tiếp trên Fleet Hub để đưa vào Grafana.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white overflow-hidden mt-4" style={{ border: '1px solid #CBD5E1' }}>
          <div className="px-5 py-2.5 text-white font-bold text-sm" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0D9488 100%)' }}>
            4.4 Thông số Fleet Hub &amp; Miễn dịch bầy đàn
          </div>
          <div className="divide-y divide-slate-200">
            {fleetRows.map(([k, v], i) => (
              <div key={k} className="grid grid-cols-12 px-5 py-2.5 items-center text-[12.8px]" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="col-span-4 font-extrabold text-[#1E3A8A]">{k}</div>
                <div className="col-span-8 text-[#0F172A]">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 6: 6. Phạm vi phát hiện (14 nhóm)
 */
export function DgDs06DetectionScope() {
  const rows = [
    ['Toàn vẹn tệp (FIM)', 'FS events + quét định kỳ, đính 10 dòng web log khi nghi webshell'],
    ['Log SSH', 'Dò mật khẩu, quét user, login sau nhiều lần sai, root ngoài admin'],
    ['Log Web', 'Bão request IP, quét path nhạy cảm, chùm 4xx/5xx, đột biến 300 rps'],
    ['Tiến trình', 'Tracepoint sched_process_exec (tracefs), dự phòng /proc & auditd'],
    ['Mạng', 'Vào/ra, cổng đáng ngờ, IP xấu, SYN flood và connection flood'],
    ['Rule MITRE & Sigma', '29 rule MITRE (4 gói, nạp lại nóng) + tập con Sigma ghi rõ'],
    ['Threat Feed & CVE', 'FireHOL L1, Spamhaus IPv4/v6, Tor exit, AbuseIPDB · OSV/KEV/EPSS + vá ảo WAF'],
    ['WP · Webshell · DNS · Container', 'WP advisory · 20+ chữ ký PHP · DNS/DGA (30p) · Docker/Podman socket · Beacon (tắt mặc định)'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="6. Phạm vi phát hiện — 14 nhóm tín hiệu và tình báo mối đe doạ"
      subtitle="Phủ đồng thời tầng xác thực, web, tệp, tiến trình, mạng, lỗ hổng CVE, DNS và container ngay trên host"
      footerLeft={DS_FOOTER}
      footerRight="6 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div className="grid grid-cols-12 px-5 py-2.5 text-white font-bold text-[13.2px]" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}>
          <div className="col-span-4">Nhóm phát hiện</div>
          <div className="col-span-8">Năng lực cụ thể tại v0.15.1</div>
        </div>
        <div className="divide-y divide-slate-200">
          {rows.map(([k, v], i) => (
            <div key={k} className="grid grid-cols-12 px-5 py-3 items-center text-[13px]" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
              <div className="col-span-4 font-extrabold text-[#1E3A8A]">{k}</div>
              <div className="col-span-8 text-[#0F172A]">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 7: 7. Bề mặt 20 công cụ hành động theo 3 mức rủi ro
 */
export function DgDs07ActionTiers() {
  const tiers = [
    {
      level: 'MỨC 1 · TỰ CHẠY THEO MẶC ĐỊNH (AUTO_EXECUTE)',
      color: '#0D9488',
      tools: ['ban_ip_firewall (trong ngưỡng thời gian)', 'ban_ips_batch (trong ngưỡng)', 'quarantine_file', 'rate_limit_ip_nginx', 'rollback_action'],
      note: 'Các hành động hoàn tác trực tiếp được, có trần tốc độ theo giờ và chạy qua guardrail cứng.',
    },
    {
      level: 'MỨC 2 · CẦN NGƯỜI DUYỆT THEO MẶC ĐỊNH (REQUIRE_APPROVAL)',
      color: '#1D4ED8',
      tools: ['kill_process', 'restart_service', 'delete_file', 'lock_system_user', 'reboot_server', 'Mọi công cụ hành động chưa khai báo trong policy'],
      note: 'Hành động tác động dịch vụ hoặc không hoàn tác được — yêu cầu xác nhận qua Telegram hoặc CLI.',
    },
    {
      level: 'MỨC 3 · LUÔN BẮT BUỘC NGƯỜI DUYỆT (KHÔNG BAO GIỜ TỰ CHẠY)',
      color: '#DC2626',
      tools: ['allowlist_expected_port', 'allowlist_expected_process', 'isolate_host_network', 'pause_container', 'disconnect_container_network'],
      note: 'Năm công cụ nhạy cảm nhất — hệ thống khoá cứng ở mức cần con người duyệt, không cho phép ghi đè tự chạy.',
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="7. Phân tầng rủi ro cho 20 Công cụ Hành động"
      subtitle="Mọi công cụ đều chạy qua guardrail cứng trước policy và chạy lại guardrail ngay trước thời điểm thi hành"
      footerLeft={DS_FOOTER}
      footerRight="7 / 10"
    >
      <div className="space-y-4 py-1">
        {tiers.map((t) => (
          <div key={t.level} className="rounded-2xl bg-white p-5" style={{ border: '1px solid #CBD5E1', borderLeft: `7px solid ${t.color}` }}>
            <div className="font-mono text-xs font-extrabold" style={{ color: t.color }}>{t.level}</div>
            <div className="flex flex-wrap gap-2 mt-2.5">
              {t.tools.map((tool) => (
                <span key={tool} className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-900 border border-slate-200">
                  {tool}
                </span>
              ))}
            </div>
            <p style={{ fontSize: '12.6px', color: '#475569', marginTop: '8px' }}>{t.note}</p>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 8: 8. Sáu lớp Kiểm soát bảo mật
 */
export function DgDs08SecurityControls() {
  const items = [
    ['8.1 Xác thực & Phân quyền', 'MCP Bearer token + token chỉ đọc riêng; Fleet mTLS + token băm + join code nguyên tử; so sánh token & chữ ký theo hằng thời gian.'],
    ['8.2 Guardrail cứng', 'Không tắt được bằng cấu hình: bảo vệ admin IP, nội bộ, loopback, IP SSH hiện hành, PID hệ thống/DOG, sandbox đường dẫn & cấm sh -c.'],
    ['8.3 Bảo vệ dữ liệu', 'Tệp bí mật bắt buộc quyền 0600 (lỏng hơn từ chối chạy); phân giải symlink chống path traversal; đánh dấu dữ liệu trả AI không tin cậy & lọc ký tự điều khiển.'],
    ['8.4 Audit chuỗi băm', 'Nhật ký nối bằng chuỗi hash; dog audit verify chỉ rõ dòng sửa lén; lưu đủ công cụ, quyết định, trạng thái và thời lượng.'],
    ['8.5 Giới hạn thiệt hại', 'Trần số lần chặn IP, dừng tiến trình và tổng hành động mỗi giờ — vượt trần trả mã RATE_LIMITED.'],
    ['8.6 Hardening Unit dịch vụ', 'Chạy đặc quyền tối thiểu, không nâng quyền và hệ thống tệp chỉ đọc ngoại trừ các đường dẫn được cấp phép.'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="8. Sáu lớp Kiểm soát bảo mật & Hardening của DOmniGuard"
      subtitle="Phòng thủ chiều sâu bảo vệ chính daemon, bí mật cấu hình và chống lạm quyền từ cả AI lẫn tác nhân bên ngoài"
      footerLeft={DS_FOOTER}
      footerRight="8 / 10"
    >
      <div className="grid grid-cols-2 gap-4 py-1">
        {items.map(([k, v], i) => (
          <div key={k} className="rounded-xl bg-white p-4 flex flex-col justify-between" style={{ border: '1px solid #CBD5E1', borderTop: `5px solid ${i % 2 === 0 ? '#1D4ED8' : '#0D9488'}` }}>
            <div style={{ fontSize: '14.2px', fontWeight: 800, color: '#0F172A' }}>{k}</div>
            <p style={{ fontSize: '12.8px', color: '#334155', marginTop: '6px', lineHeight: 1.46 }}>{v}</p>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 9: 9. Phân phối & 11. Yêu cầu mạng
 */
export function DgDs09SupplyChainAndNetwork() {
  const channels = [
    ['Kho APT (.deb)', 'amd64 & arm64 · kho ký GPG, tự thêm nguồn khi cài'],
    ['Kho RPM (.rpm)', 'x86_64 & aarch64 · gpgcheck=1 & repo_gpgcheck=1'],
    ['npm Packages', 'domniguard, domniguard-linux-x64, domniguard-linux-arm64'],
    ['Mirror HTTPS & GitHub', 'Binary trực tiếp kèm SHA256SUMS, SBOM CycloneDX & chữ ký cosign keyless'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="9. Phân phối, Chuỗi cung ứng & 11. Yêu cầu mạng"
      subtitle="Xác minh toàn vẹn trước khi cài bằng cosign verify-blob và sha256sum -c; nâng cấp qua apt/dnf không mất cấu hình"
      footerLeft={DS_FOOTER}
      footerRight="9 / 10"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1">
        <div className="col-span-7 flex flex-col justify-between gap-4">
          <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
            <div className="px-5 py-2.5 text-white font-bold text-sm" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}>
              9. Bốn kênh phân phối chính thức
            </div>
            <div className="divide-y divide-slate-200">
              {channels.map(([k, v], i) => (
                <div key={k} className="grid grid-cols-12 px-5 py-3 items-center text-[12.8px]" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                  <div className="col-span-4 font-extrabold text-[#1E3A8A]">{k}</div>
                  <div className="col-span-8 text-[#334155]">{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl p-4" style={{ backgroundColor: '#F0FDF4', border: '1px solid #86EFAC' }}>
            <div className="text-xs font-extrabold text-[#166534] uppercase">Nâng cấp chuẩn Package Manager</div>
            <p className="text-[12.8px] text-[#14532D] mt-1 leading-relaxed">
              Gọi thẳng <span className="font-mono font-bold">apt</span> / <span className="font-mono font-bold">dnf</span>, tuyệt đối không ghi đè thư mục <span className="font-mono font-bold">/etc/domniguard</span>.
            </p>
          </div>
        </div>

        <div className="col-span-5 rounded-2xl bg-white p-5 flex flex-col justify-between" style={{ border: '1px solid #6EE7B7', borderTop: '6px solid #0D9488' }}>
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0F766E' }}>11. Yêu cầu kết nối mạng</h3>
            <ul className="mt-3.5 space-y-3 text-[13.2px] text-[#334155] leading-relaxed">
              <li><strong>Agent (Node):</strong> Chỉ cần kết nối outbound tới cổng Hub cấu hình (mặc định :9443), hoặc đích webhook, hoặc API Telegram. <strong>Không cần mở cổng vào</strong>.</li>
              <li><strong>Fleet Hub:</strong> Cần địa chỉ IP/tên miền cố định và chứng chỉ TLS; nếu qua reverse proxy thì khai báo URL công khai trong cấu hình.</li>
              <li><strong>Threat &amp; CVE Feeds:</strong> Cần HTTPS định kỳ; khi mất mạng vẫn chạy bình thường từ cache cũ và gắn nhãn <span className="font-mono text-xs font-bold">stale_cache</span>.</li>
            </ul>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 10: 10. Mười giới hạn đã biết
 */
export function DgDs10KnownLimits() {
  const limits = [
    ['01 · eBPF CO-RE', 'Chưa nạp bytecode — dùng tracefs, auditd và dự phòng /proc'],
    ['02 · YARA nội dung tệp', 'Chưa có engine thật vì cần thư viện C (trái mục tiêu binary tĩnh)'],
    ['03 · HA nhiều Hub', 'Chưa có — hiện một Hub phục vụ một fleet độc lập'],
    ['04 · Đa khách hàng (Multi-tenant)', 'Chưa có trên cùng một Hub — mỗi đơn vị dùng Hub riêng'],
    ['05 · RBAC & SSO Web UI', 'Chưa hỗ trợ trên giao diện web tại phiên bản 0.15.1'],
    ['06 · Chứng nhận bảo mật', 'Chưa có chứng nhận độc lập SOC 2, ISO 27001 hoặc PCI DSS'],
    ['07 · Benchmark tải độc lập', 'Chưa có bài đo tải công khai — ngưỡng thời gian là mục tiêu thiết kế'],
    ['08 · Windows & macOS', 'Không thuộc phạm vi sản phẩm (chuyên dụng Linux Server)'],
    ['09 · Lưu log tập trung', 'Không làm thay SIEM — đẩy sự kiện qua webhook / syslog'],
    ['10 · Tự vá hệ điều hành', 'Chỉ phát hiện lỗ hổng & đề xuất, việc nâng cấp gói thuộc khách hàng'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="10. Mười giới hạn đã biết tại phiên bản 0.15.1"
      subtitle="Công bố đầy đủ cho đội hạ tầng, bảo mật và mua sắm kỹ thuật trước khi đưa vào kế hoạch triển khai"
      footerLeft={DS_FOOTER}
      footerRight="10 / 10"
    >
      <div className="grid grid-cols-2 gap-3 py-1">
        {limits.map(([title, desc]) => (
          <div key={title} className="rounded-xl bg-white px-4 py-3" style={{ border: '1px solid #FDBA74', borderLeft: '6px solid #EA580C' }}>
            <div style={{ fontSize: '13.4px', fontWeight: 800, color: '#9A3412' }}>{title}</div>
            <div style={{ fontSize: '12.4px', color: '#475569', marginTop: '2px', lineHeight: 1.38 }}>{desc}</div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

export const DOMNIGUARD_DATASHEET_SECTIONS = [
  { id: 'cover', label: 'Nhận diện & OS', startSlide: 1 },
  { id: 'resources', label: 'Tài nguyên & MCP', startSlide: 3 },
  { id: 'fleet', label: 'Fleet & Phát hiện', startSlide: 5 },
  { id: 'actions', label: '20 Actions & Bảo mật', startSlide: 7 },
  { id: 'supply', label: 'Phân phối & Giới hạn', startSlide: 9 },
];

export const DOMNIGUARD_DATASHEET_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Trang bìa', shortTitle: 'Bìa — DOmniGuard Datasheet v0.15.1', theme: 'dark', component: DgDs01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Nền tảng', shortTitle: '1. Nhận diện & 2. Nền tảng Linux hỗ trợ', theme: 'light', component: DgDs02IdentityAndPlatforms },
  { pageNumber: 3, section: 'architecture', sectionLabel: 'Tài nguyên', shortTitle: '3. Tài nguyên hệ thống & 5. SQLite WAL', theme: 'light', component: DgDs03ResourcesAndStorage },
  { pageNumber: 4, section: 'architecture', sectionLabel: 'MCP & Webhook', shortTitle: '4.1 MCP Server & 4.2 Webhook HMAC', theme: 'light', component: DgDs04McpAndWebhook },
  { pageNumber: 5, section: 'architecture', sectionLabel: 'Fleet', shortTitle: '4.3 Syslog/Prometheus & 4.4 Fleet mTLS', theme: 'light', component: DgDs05SyslogAndFleet },
  { pageNumber: 6, section: 'demo', sectionLabel: 'Phát hiện', shortTitle: '6. Phạm vi phát hiện 14 nhóm tín hiệu', theme: 'light', component: DgDs06DetectionScope },
  { pageNumber: 7, section: 'security', sectionLabel: 'Hành động', shortTitle: '7. Phân tầng 20 công cụ hành động', theme: 'light', component: DgDs07ActionTiers },
  { pageNumber: 8, section: 'security', sectionLabel: 'Bảo mật', shortTitle: '8. Sáu lớp Kiểm soát bảo mật', theme: 'light', component: DgDs08SecurityControls },
  { pageNumber: 9, section: 'results', sectionLabel: 'Phân phối', shortTitle: '9. Chuỗi cung ứng & 11. Yêu cầu mạng', theme: 'light', component: DgDs09SupplyChainAndNetwork },
  { pageNumber: 10, section: 'results', sectionLabel: 'Giới hạn', shortTitle: '10. Mười giới hạn đã biết (v0.15.1)', theme: 'light', component: DgDs10KnownLimits },
];
