import React from 'react';
import { SlideDefinition } from '../allSlides';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const CAT_FOOTER = 'Công ty TNHH Công nghệ DSOFT · DOmniGuard v0.15.1 · Danh mục năng lực sản phẩm (Catalog)';

/**
 * Catalog Slide 1: Cover
 */
export function DgCat01Cover() {
  return (
    <SlideFrameDark brand="dsoft">
      <div className="flex flex-col items-center justify-center text-center px-12 -mt-6">
        <div className="mb-7 flex flex-col items-center">
          <span style={{ fontSize: '18px', fontWeight: 600, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Product Catalog · Phiên bản 0.15.1 · Công ty TNHH Công nghệ DSOFT
          </span>
          <div style={{ width: '340px', height: '1px', background: 'linear-gradient(90deg, transparent, #38BDF8, transparent)', marginTop: '10px', opacity: 0.75 }} />
        </div>

        <h1 style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '56px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.06em' }}>
          DOmniGuard · Danh mục Năng lực
        </h1>

        <p className="mt-5 max-w-4xl" style={{ fontSize: '17px', color: '#CBD5E1', lineHeight: 1.55 }}>
          Mô tả đầy đủ từng module, công cụ MCP, bằng chứng trong mã nguồn và giới hạn thực tế tại bản phát hành 0.15.1 — giúp đội kỹ thuật và khách hàng nắm rõ mức độ trưởng thành của từng phần.
        </p>

        <div className="mt-10 grid grid-cols-5 gap-4">
          {[
            ['48', 'Công cụ MCP (28 đọc · 20 hành động)'],
            ['29', 'Rule MITRE trong 4 gói YAML'],
            ['26', 'Tiêu chí CIS Level 1'],
            ['39', 'Package nội bộ trong internal/'],
            ['~63.800', 'Dòng mã Go nguồn'],
          ].map(([val, sub]) => (
            <div key={sub} className="rounded-xl px-4 py-4 text-left" style={{ width: '195px', background: 'rgba(13,25,50,0.82)', border: '1px solid rgba(56,189,248,0.42)', borderTop: '5px solid #1AE5BE' }}>
              <div className="font-mono text-2xl font-extrabold text-[#56E0C4]">{val}</div>
              <div style={{ fontSize: '12px', color: '#E2E8F0', marginTop: '5px', lineHeight: 1.38 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

/**
 * Catalog Slide 2: 1 & 2. Bản đồ 10 nhóm năng lực
 */
export function DgCat02CapabilityMap() {
  const rows = [
    ['Thu thập tín hiệu', 'Đọc log, tệp, tiến trình, socket, gói cài đặt và DNS', 'internal/watcher, internal/monitor'],
    ['Phát hiện', 'Rule MITRE, Sigma, threat feed, CVE, webshell, DGA', 'internal/rules, sigma, vuln, malware, dnsdetect'],
    ['Kết luận', 'Triage tất định, process lineage, ngữ cảnh container', 'internal/triage, lineage, container'],
    ['Phản ứng', '20 công cụ hành động đi qua guardrail và policy', 'internal/actions, internal/policy'],
    ['Kiểm soát', 'Guardrail cứng, phê duyệt HITL, audit chuỗi băm, rate limit', 'internal/approval, internal/audit'],
    ['Bề mặt AI', '48 công cụ MCP · HTTP/TLS, SSE, Unix socket, stdio', 'internal/tools, internal/mcpserver'],
    ['Fleet Hub', 'Hub mTLS, đăng ký node, policy bundle ký Ed25519, bầy đàn', 'internal/hub, internal/fleetbootstrap'],
    ['Hosting Guard', 'Kiểm kê website chỉ đọc, WAF ModSecurity, quét webshell', 'internal/sites, waf, malware'],
    ['Posture', '26 tiêu chí CIS Level 1, chấm điểm trọng số, báo cáo HTML', 'internal/posture, internal/report'],
    ['Tích hợp', 'Telegram, webhook HMAC, syslog RFC 5424, Prometheus, CLI', 'internal/notify, webhook, forward, api'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="1 & 2. Bản đồ 10 nhóm năng lực & Ánh xạ mã nguồn"
      subtitle="Mỗi nhóm đi kèm bằng chứng package nội bộ và ranh giới rõ ràng: DOmniGuard không thay SIEM hay XDR SaaS"
      footerLeft={CAT_FOOTER}
      footerRight="2 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div className="grid grid-cols-12 px-5 py-2.5 text-white font-bold" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '13.2px' }}>
          <div className="col-span-2">Nhóm</div>
          <div className="col-span-6">Chức năng thực thi</div>
          <div className="col-span-4">Package chính</div>
        </div>
        <div className="divide-y divide-slate-200">
          {rows.map(([grp, desc, pkg], i) => (
            <div key={grp} className="grid grid-cols-12 px-5 py-2 items-center" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
              <div className="col-span-2 font-extrabold text-[#1E3A8A]" style={{ fontSize: '12.8px' }}>{grp}</div>
              <div className="col-span-6 text-[#0F172A] pr-2" style={{ fontSize: '12.6px' }}>{desc}</div>
              <div className="col-span-4 font-mono text-[11.2px] text-[#0D9488] font-semibold">{pkg}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 3: 3. Thu thập tín hiệu (8 nguồn telemetry)
 */
export function DgCat03Telemetry() {
  const items = [
    ['3.1 Toàn vẹn tệp (FIM)', 'Sự kiện FS + quét định kỳ; tự lùi sang quét nếu thiếu watcher. File thực thi ở upload (HIGH) đính 10 dòng web log; tệp hệ thống (CRITICAL).', '#1D4ED8'],
    ['3.2 Phân tích Log', 'SSH (dò mật khẩu, quét user, login sau sai, root ngoài admin), Web (bão IP, quét path, lỗi 4xx/5xx, đột biến toàn cục 300 rps) & Syslog. Gộp tối đa 20 mẫu.', '#0284C7'],
    ['3.3 Tiến trình & Kernel', 'Tracepoint sched_process_exec qua tracefs; tự lùi sang /proc & auditd. Chưa nạp bytecode eBPF CO-RE ở v0.15.1.', '#0D9488'],
    ['3.4 Mạng & Cổng', 'Phân mức theo phơi nhiễm: cổng điều khiển 2375/2376/6443/10250 (CRITICAL), DB 0.0.0.0 (HIGH), lạ 0.0.0.0 (MEDIUM), loopback (LOW). Gộp theo chủ sở hữu.', '#16A34A'],
    ['3.5 Gói cài đặt (pkgdb)', 'Đọc CSDL gói hệ điều hành đối chiếu CVE — chỉ đọc, không tự nâng cấp gói.', '#EA580C'],
    ['3.6 DNS & Kênh chỉ huy', 'Đọc log dnsmasq, pi-hole, BIND, unbound. Khớp feed (CRITICAL), DGA (MEDIUM/HIGH), cooldown 30 phút/domain.', '#DC2626'],
    ['3.7 Process Lineage', 'Vòng đệm 5.000 mục / 15 phút ghi chuỗi curl ← bash ← sshd ← systemd kể cả khi tiến trình đã thoát.', '#7C3AED'],
    ['3.8 Container Context', 'Đọc metadata qua /var/run/docker.sock (Docker/Podman) trên host — gắn tên, image, compose project mà không sửa container.', '#0F172A'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="3. Thu thập tín hiệu — Tám nguồn Telemetry tại chỗ"
      subtitle="Đọc đồng thời tầng xác thực, web, tệp, tiến trình, mạng, gói cài đặt, DNS và ngữ cảnh container"
      footerLeft={CAT_FOOTER}
      footerRight="3 / 10"
    >
      <div className="grid grid-cols-2 gap-3.5 py-1">
        {items.map(([title, desc, color]) => (
          <div key={title} className="rounded-xl bg-white px-4 py-3 flex flex-col justify-between" style={{ border: '1px solid #CBD5E1', borderLeft: `6px solid ${color}` }}>
            <div style={{ fontSize: '13.8px', fontWeight: 800, color }}>{title}</div>
            <p style={{ fontSize: '12.4px', color: '#334155', marginTop: '4px', lineHeight: 1.4 }}>{desc}</p>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 4: 4. Bảy năng lực Phát hiện
 */
export function DgCat04Detection() {
  const mitre = [
    ['linux-base.yaml', '16', 'Reverse shell, pipe shell, thực thi từ /tmp, leo thang, persistence, credential'],
    ['network-recon.yaml', '5', 'Quét cổng, quét dịch vụ, hành vi trinh sát mạng'],
    ['web-docker.yaml', '6', 'Khai thác web, thoát ly container, hành vi bất thường trong container'],
    ['web-guard.yaml', '2', 'Tín hiệu tầng website và tường lửa ứng dụng WAF'],
  ];

  const engines = [
    ['4.2 Sigma Engine', 'Hỗ trợ tập con chuẩn (equals, contains, startswith, endswith, re, and/or/not, all/1 of x*); chỉ nâng mức nghiêm trọng, không hạ.'],
    ['4.3 Threat Intel O(1)', '4 feed mặc định: FireHOL L1, Spamhaus DROP IPv4/IPv6, Tor exit + AbuseIPDB tùy chọn. Mất mạng dùng cache cũ gắn nhãn stale_cache.'],
    ['4.4 CVE & Vá ảo', 'Đối chiếu OSV, CISA KEV, EPSS (EXPOSED/SHIELDED/PATCHED/IGNORED); sinh rule WAF tạm và tự gỡ khi nâng cấp gói.'],
    ['4.5–4.7 WP · Webshell · Beacon', 'WordPress advisory ưu tiên file cục bộ; 20+ chữ ký PHP webshell + heuristic; Beacon mặc định tắt tránh nhiễu CDN keep-alive.'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="4. Phát hiện mối đe doạ — 29 Rule MITRE, Sigma, Threat Intel & CVE"
      subtitle="Nạp lại rule nóng khi tệp YAML thay đổi; kết hợp tình báo mạng O(1) và vá ảo tức thời qua WAF"
      footerLeft={CAT_FOOTER}
      footerRight="4 / 10"
    >
      <div className="grid grid-cols-12 gap-5 h-full py-1">
        <div className="col-span-6 rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #CBD5E1' }}>
          <div className="px-5 py-3 text-white font-bold" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '13.8px' }}>
            4.1 Bốn gói YAML — 29 Rule MITRE ATT&amp;CK
          </div>
          <div className="divide-y divide-slate-200 flex-1">
            {mitre.map(([file, cnt, desc], i) => (
              <div key={file} className="px-5 py-3.5" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-extrabold text-[#1D4ED8]">{file}</span>
                  <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded bg-sky-100 text-sky-900">{cnt} rules</span>
                </div>
                <p style={{ fontSize: '12.6px', color: '#475569', marginTop: '4px', lineHeight: 1.4 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-6 space-y-3">
          {engines.map(([title, desc], i) => (
            <div key={title} className="rounded-xl bg-white p-4" style={{ border: '1px solid #CBD5E1', borderLeft: '6px solid #0D9488' }}>
              <div style={{ fontSize: '14px', fontWeight: 800, color: '#0F766E' }}>{title}</div>
              <p style={{ fontSize: '12.6px', color: '#334155', marginTop: '4px', lineHeight: 1.42 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 5: 5. Kết luận tất định & 7. Năm cơ chế Kiểm soát
 */
export function DgCat05TriageAndControls() {
  const controls = [
    ['7.1 Guardrail cứng', 'Không tắt được bằng cấu hình: chặn IP quản trị/nội bộ/loopback, PID hệ thống & DOG, sandbox đường dẫn, cấm sh -c. Chạy lại ngay lúc thi hành.'],
    ['7.2 Policy 3 mức', 'auto_execute · require_approval · deny. Công cụ hành động chưa khai báo mặc định require_approval; dry_run xem trước không chạm máy.'],
    ['7.3 Phê duyệt HITL', 'Hạn duyệt mặc định 15 phút; gộp trùng sự kiện cùng công cụ & mục tiêu để tránh bấm nhiều thẻ giống nhau trên Telegram/CLI.'],
    ['7.4 Audit chuỗi băm', 'Mỗi bản ghi khoá bản ghi trước bằng hash; lệnh dog audit verify chỉ đích danh dòng bị sửa. Ghi lần gọi, quyết định, trạng thái, thời lượng.'],
    ['7.5 Giới hạn thiệt hại', 'Trần số lần chặn IP, dừng tiến trình và hành động mỗi giờ — vượt trần trả mã RATE_LIMITED thay vì thi hành tiếp.'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="5. Kết luận tất định (Triage) & 7. Năm cơ chế Kiểm soát"
      subtitle="Quyết định nằm trong code tất định để chống prompt injection; mọi hành động đi qua năm lớp kiểm soát nghiêm ngặt"
      footerLeft={CAT_FOOTER}
      footerRight="5 / 10"
    >
      <div className="grid grid-cols-12 gap-5 h-full py-1">
        <div className="col-span-5 rounded-2xl bg-slate-950 p-5 text-white flex flex-col justify-between" style={{ border: '1px solid #334155' }}>
          <div>
            <div className="font-mono text-xs font-extrabold text-emerald-400">5. KHỐI TRIAGE TẤT ĐỊNH (internal/triage)</div>
            <p className="mt-3 text-[13.2px] text-slate-200 leading-relaxed">
              Sinh trước khi đẩy webhook: chứa kết luận, mức độ, độ tin cậy, lý do, hành động đề xuất, câu hỏi cho người trực và <span className="font-mono text-sky-300">decided_by: &quot;policy&quot;</span>.
            </p>
            <div className="mt-4 rounded-xl p-3.5" style={{ backgroundColor: 'rgba(30, 58, 138, 0.5)', border: '1px solid rgba(56,189,248,0.35)' }}>
              <div className="text-xs font-bold text-sky-300">Đầu vào an toàn (không dùng raw log)</div>
              <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">
                CIDR quản trị · kết quả threat feed · lịch sử đăng nhập 14 ngày · cờ đăng nhập thành công sau nhiều lần sai · mức phơi nhiễm cổng.
              </p>
            </div>
          </div>
          <div className="rounded-xl p-3.5 mt-3" style={{ backgroundColor: 'rgba(154, 52, 18, 0.35)', border: '1px solid #FB923C' }}>
            <div className="text-xs font-bold text-orange-300">Khi AI agent bất đồng</div>
            <p className="text-xs text-orange-100 mt-1 leading-relaxed">
              <span className="font-mono">record_triage_result</span> bật cờ <span className="font-mono">verdict_overridden</span> và yêu cầu nêu bằng chứng mới.
            </p>
          </div>
        </div>

        <div className="col-span-7 space-y-2.5">
          {controls.map(([title, desc]) => (
            <div key={title} className="rounded-xl bg-white px-5 py-3" style={{ border: '1px solid #CBD5E1', borderLeft: '6px solid #1D4ED8' }}>
              <div style={{ fontSize: '13.8px', fontWeight: 800, color: '#1E3A8A' }}>{title}</div>
              <p style={{ fontSize: '12.6px', color: '#334155', marginTop: '3px', lineHeight: 1.4 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 6: 6. Hai mươi công cụ Phản ứng & Hoàn tác
 */
export function DgCat06ActionTools() {
  const left = [
    ['ban_ip_firewall', 'Chặn IP/CIDR trên firewall', 'unban_ip'],
    ['unban_ip', 'Gỡ chặn IP/CIDR', '—'],
    ['ban_ips_batch', 'Chặn lô 1–100 IP/CIDR', 'unban_ip'],
    ['quarantine_file', 'Cách ly tệp giữ metadata', 'restore_quarantined_file'],
    ['restore_quarantined_file', 'Khôi phục đúng byte & quyền', '—'],
    ['rate_limit_ip_nginx', 'Giới hạn IP Nginx an toàn', 'Xoá rule & reload'],
    ['kill_process', 'Dừng tiến trình không bảo vệ', 'Không thể'],
    ['restart_service', 'Khởi động lại dịch vụ cho phép', 'Không thể'],
    ['delete_file', 'Xoá 1 tệp (không đệ quy)', 'Không thể'],
    ['lock_system_user', 'Khoá user không đặc quyền', 'unlock_system_user'],
  ];

  const right = [
    ['unlock_system_user', 'Mở khoá tài khoản', '—'],
    ['reboot_server', 'Hẹn khởi động lại máy', 'Không thể'],
    ['rollback_action', 'Lùi một hành động đã chạy', '—'],
    ['allowlist_expected_port *', 'Cho phép nhóm cổng có hạn', 'dog ports revoke'],
    ['allowlist_expected_process *', 'Cho phép binary thuộc root', 'rollback_action'],
    ['isolate_host_network *', 'Cô lập mạng giữ SSH & Hub', 'release_host_isolation'],
    ['release_host_isolation', 'Gỡ cô lập mạng', '—'],
    ['pause_container *', 'Tạm dừng tiến trình container', 'Mở lại container'],
    ['disconnect_container_network *', 'Cắt mạng container khỏi user net', 'Không hoàn tác'],
    ['cloudflare_under_attack', 'Bật Under Attack Mode có hạn', 'Tự khôi phục lease'],
  ];

  const renderCol = (rows: string[][]) => (
    <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
      <div className="grid grid-cols-12 px-3.5 py-2 text-white font-bold text-[11.5px]" style={{ backgroundColor: '#1E3A8A' }}>
        <div className="col-span-5">Công cụ</div>
        <div className="col-span-4">Tác dụng</div>
        <div className="col-span-3">Hoàn tác</div>
      </div>
      <div className="divide-y divide-slate-200">
        {rows.map(([tool, desc, undo], i) => (
          <div key={tool} className="grid grid-cols-12 px-3.5 py-2 items-center text-[11.2px]" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
            <div className="col-span-5 font-mono font-bold text-[#0F172A] pr-1 truncate">{tool}</div>
            <div className="col-span-4 text-[#334155] pr-1">{desc}</div>
            <div className={`col-span-3 font-semibold ${undo.includes('Không thể') || undo.includes('Không hoàn') ? 'text-[#DC2626]' : 'text-[#0D9488]'}`}>{undo}</div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <SlideFrameLight
      brand="dsoft"
      title="6. Danh mục đầy đủ 20 Công cụ Phản ứng & Khả năng Hoàn tác"
      subtitle="Năm công cụ gắn dấu (*) luôn bắt buộc người duyệt và không bao giờ tự chạy dưới bất kỳ cấu hình nào"
      footerLeft={CAT_FOOTER}
      footerRight="6 / 10"
    >
      <div className="grid grid-cols-2 gap-4 py-1">
        {renderCol(left)}
        {renderCol(right)}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 7: 8. Bề mặt MCP 48 công cụ & 9. Fleet Hub
 */
export function DgCat07McpAndFleet() {
  return (
    <SlideFrameLight
      brand="dsoft"
      title="8. Bề mặt MCP (48 Công cụ) & 9. Fleet Hub mTLS"
      subtitle="Chống prompt injection trên dữ liệu máy chủ và điều phối đa node không mở cổng inbound"
      footerLeft={CAT_FOOTER}
      footerRight="7 / 10"
    >
      <div className="grid grid-cols-2 gap-6 h-full py-1">
        <div className="rounded-2xl bg-white p-5 flex flex-col justify-between" style={{ border: '1px solid #93C5FD', borderTop: '6px solid #1D4ED8' }}>
          <div>
            <h3 style={{ fontSize: '16.5px', fontWeight: 800, color: '#1E3A8A' }}>8. Bề mặt MCP (28 Đọc · 20 Hành động)</h3>
            <ul className="mt-3 space-y-2.5" style={{ fontSize: '13px', color: '#334155', lineHeight: 1.45 }}>
              <li><strong>28 công cụ đọc:</strong> tài nguyên, tiến trình, mạng/cổng, log khai báo, file sandbox, hash baseline, dịch vụ, IP bị chặn, sự kiện/timeline, threat intel, CVE, ảnh chụp pháp y, triage, website, WAF, malware, container, lineage, WordPress.</li>
              <li><strong>5 Transport:</strong> HTTP TLS <span className="font-mono text-xs">/mcp</span> · SSE <span className="font-mono text-xs">/mcp/sse</span> · Node routing <span className="font-mono text-xs">/mcp/nodes/{'{host_id}'}</span> · Unix socket <span className="font-mono text-xs">/run/domniguard/mcp.sock</span> · <span className="font-mono text-xs">domniguard mcp --stdio</span>.</li>
              <li><strong>Token chỉ đọc riêng:</strong> gọi công cụ hành động trả <span className="font-mono text-xs font-bold text-red-700">POLICY_DENIED</span>.</li>
              <li><strong>Chống prompt injection:</strong> đánh dấu dữ liệu máy chủ không tin cậy &amp; loại bỏ ký tự điều khiển.</li>
            </ul>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 flex flex-col justify-between" style={{ border: '1px solid #6EE7B7', borderTop: '6px solid #0D9488' }}>
          <div>
            <h3 style={{ fontSize: '16.5px', fontWeight: 800, color: '#0F766E' }}>9. Fleet Hub (internal/hub &amp; fleetbootstrap)</h3>
            <ul className="mt-3 space-y-2.5" style={{ fontSize: '13px', color: '#334155', lineHeight: 1.45 }}>
              <li><strong>Đăng ký nguyên tử:</strong> mã tham gia <span className="font-mono text-xs">dgc_...</span> có hạn dùng, tiêu thụ 1 lần duy nhất.</li>
              <li><strong>Zero-Inbound mTLS:</strong> TLS 1.2+ xác thực hai chiều; node chủ động gọi ra Hub, không mở cổng vào và không cần VPN.</li>
              <li><strong>Policy Bundle Ed25519:</strong> phát rule và allowlist có chữ ký số; node xác minh trước khi nạp.</li>
              <li><strong>Miễn dịch bầy đàn:</strong> lệnh chặn lan sang các node khác, tự động loại trừ IP Hub, IP node, dải CDN và allowlist.</li>
              <li><strong>Giao diện &amp; Bot Hub:</strong> Web UI, API quản trị, Prometheus và bot Telegram (<span className="font-mono text-xs">/fleet /node /vuln /herd /isolation</span>).</li>
            </ul>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 8: 10. Hosting Guard & 11. Posture CIS L1
 */
export function DgCat08HostingAndPosture() {
  return (
    <SlideFrameLight
      brand="dsoft"
      title="10. Hosting Guard & 11. Posture CIS Level 1"
      subtitle="Canh tầng website không chạm control panel và xuất báo cáo CIS 26 tiêu chí phục vụ kiểm toán"
      footerLeft={CAT_FOOTER}
      footerRight="8 / 10"
    >
      <div className="grid grid-cols-2 gap-6 h-full py-1">
        <div className="rounded-2xl bg-white p-6 flex flex-col justify-between" style={{ border: '1px solid #FDBA74', borderTop: '6px solid #EA580C' }}>
          <div>
            <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#9A3412' }}>10. Hosting Guard (sites · waf · malware)</h3>
            <ul className="mt-3.5 space-y-3" style={{ fontSize: '13.4px', color: '#334155', lineHeight: 1.48 }}>
              <li><strong>Kiểm kê website chỉ đọc:</strong> domain, docroot, ứng dụng, phiên bản PHP, TLS, chủ sở hữu cho Nginx, Apache, OpenLiteSpeed — không sửa, không reload web server.</li>
              <li><strong>WAF ModSecurity OWASP CRS:</strong> render vào <span className="font-mono text-xs">/etc/domniguard/waf/&lt;domain&gt;.conf</span> để panel thêm 1 dòng include. Mặc định <span className="font-mono text-xs font-bold">detect</span>, chuyển <span className="font-mono text-xs font-bold">block</span> sau khi đo false positive, hỗ trợ exception theo rule ID.</li>
              <li><strong>Quét webshell &amp; Ranh giới MCP:</strong> cách ly hoàn tác đúng byte; MCP chỉ có 3 công cụ đọc, đổi policy qua CLI để ghi audit.</li>
            </ul>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 flex flex-col justify-between" style={{ border: '1px solid #A78BFA', borderTop: '6px solid #7C3AED' }}>
          <div>
            <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#5B21B6' }}>11. Posture &amp; Báo cáo (posture · report)</h3>
            <ul className="mt-3.5 space-y-3" style={{ fontSize: '13.4px', color: '#334155', lineHeight: 1.48 }}>
              <li><strong>26 tiêu chí CIS Level 1:</strong> chấm điểm có trọng số theo mức nghiêm trọng, xếp hạng A đến E. Chỉ đọc, không chạy lệnh hệ thống và không ghi tệp.</li>
              <li><strong>Hướng dẫn khắc phục cụ thể:</strong> mỗi tiêu chí chưa đạt gắn mã CIS và cách sửa rõ ràng.</li>
              <li><strong>HTML tự chứa offline:</strong> không phụ thuộc CDN, escape toàn bộ đầu vào — đính kèm trực tiếp vào hồ sơ kiểm toán.</li>
              <li><strong>4 định dạng báo cáo định kỳ:</strong> văn bản, HTML Telegram, CSV và JSON (gửi kèm tệp qua bot).</li>
            </ul>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 9: 12. Tích hợp & 13. Dòng lệnh CLI
 */
export function DgCat09IntegrationsAndCli() {
  const channels = [
    ['Webhook HMAC', 'POST JSON ≤256 KB, HMAC(timestamp.body), chống phát lại 300s, retry 10 lần backoff'],
    ['Webhook GitHub-style', 'X-Hub-Signature-256 trên body, Idempotency-Key, payload ≤64 KiB'],
    ['Syslog RFC 5424', 'UDP / TCP / Unix socket (plain, cef, json); hàng đợi có trần không nghẽn phát hiện'],
    ['Telegram & Vira AI', 'Cảnh báo + nút duyệt + báo cáo đính kèm; domniguard vira connect (OAuth thiết bị)'],
    ['Prometheus & CLI', 'Endpoint /metrics cục bộ & trên Hub; CLI quản lý trọn vòng đời (bí danh dog)'],
  ];

  const cli = [
    ['Vận hành', 'status, report, doctor, config show/set, validate-config, version'],
    ['Vòng đời', 'setup, upgrade, uninstall, run'],
    ['Điều tra', 'actions, audit show/verify, triage, lineage, dns explain'],
    ['Website', 'sites, waf, scan, guard'],
    ['Hạ tầng', 'containers, posture, ports, isolation'],
    ['Tình báo', 'intel, vuln, sigma, wp-vuln'],
    ['Fleet & AI', 'hub, fleet, join-code, nodes, herd, isolate · mcp, vira, tools'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="12. Tích hợp thông báo & 13. Hệ thống dòng lệnh CLI (bí danh dog)"
      subtitle="Đẩy sự kiện đã kết luận ra SIEM / Prometheus / Telegram / Vira AI và thao tác trọn vòng đời từ dòng lệnh"
      footerLeft={CAT_FOOTER}
      footerRight="9 / 10"
    >
      <div className="grid grid-cols-12 gap-5 h-full py-1">
        <div className="col-span-6 rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div className="px-4 py-2.5 text-white font-bold text-sm" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}>
            12. Kênh tích hợp &amp; thông báo
          </div>
          <div className="divide-y divide-slate-200">
            {channels.map(([k, v], i) => (
              <div key={k} className="px-4 py-3" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="font-extrabold text-[#1E3A8A] text-[13px]">{k}</div>
                <div className="text-[#334155] text-[12.2px] mt-0.5 leading-snug">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-6 rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div className="px-4 py-2.5 text-white font-bold text-sm" style={{ background: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)' }}>
            13. Nhóm lệnh CLI (sudo dog = sudo domniguard)
          </div>
          <div className="divide-y divide-slate-200">
            {cli.map(([grp, cmds], i) => (
              <div key={grp} className="grid grid-cols-12 px-4 py-2.5 items-center" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="col-span-3 font-extrabold text-[#0F766E] text-[12.5px]">{grp}</div>
                <div className="col-span-9 font-mono text-[11.2px] text-[#0F172A]">{cmds}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 10: 14. Giới hạn cần nói trước & 15. Phân phối, SBOM, cosign
 */
export function DgCat10LimitsAndSupplyChain() {
  const limits = [
    ['eBPF CO-RE', 'Chưa có — dùng tracefs, auditd và dự phòng /proc'],
    ['Windows, macOS', 'Không thuộc phạm vi sản phẩm'],
    ['HA nhiều Hub & Multi-tenant', 'Chưa có — 1 Hub phục vụ 1 fleet / 1 khách riêng'],
    ['RBAC, SSO trên Web UI', 'Chưa có tại phiên bản 0.15.1'],
    ['SOC 2 / ISO 27001 / PCI DSS', 'Chưa có chứng nhận độc lập'],
    ['Benchmark tải & YARA C', 'Chưa đo tải công khai; chưa có engine YARA thật'],
    ['Lưu log tập trung', 'Không làm — thuộc phạm vi SIEM của khách hàng'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="14. Giới hạn cần nói trước (v0.15.1) & 15. Chuỗi cung ứng"
      subtitle="Công bố trung thực những gì chưa có và đảm bảo chuỗi cung ứng phần mềm bằng GPG, SBOM CycloneDX và cosign"
      footerLeft={CAT_FOOTER}
      footerRight="10 / 10"
    >
      <div className="grid grid-cols-12 gap-5 h-full py-1">
        <div className="col-span-7 rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #FDBA74' }}>
          <div className="px-5 py-2.5 text-white font-bold text-sm" style={{ background: 'linear-gradient(90deg, #EA580C 0%, #DC2626 100%)' }}>
            14. Giới hạn hiện trạng v0.15.1
          </div>
          <div className="divide-y divide-slate-200">
            {limits.map(([k, v], i) => (
              <div key={k} className="grid grid-cols-12 px-4 py-2.5 items-center text-[12.5px]" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#FFFBF5' }}>
                <div className="col-span-5 font-extrabold text-[#9A3412]">{k}</div>
                <div className="col-span-7 text-[#475569]">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-5 rounded-2xl bg-slate-950 p-5 text-white flex flex-col justify-between" style={{ border: '1px solid #334155' }}>
          <div>
            <div className="font-mono text-xs font-extrabold text-emerald-400">15. PHÂN PHỐI &amp; CHUỖI CUNG ỨNG</div>
            <ul className="mt-3.5 space-y-3 text-[13px] text-slate-200 leading-relaxed">
              <li>• <strong>4 kênh cài đặt:</strong> kho APT (.deb amd64/arm64), kho RPM (.rpm), npm (Node.js 18+) và mirror HTTPS — cả APT/RPM đều ký GPG.</li>
              <li>• <strong>SBOM CycloneDX &amp; Cosign keyless:</strong> đi kèm mỗi bản phát hành cho <span className="font-mono text-sky-300">SHA256SUMS</span> và SBOM. Xác minh bằng <span className="font-mono text-emerald-300">cosign verify-blob</span> rồi <span className="font-mono text-emerald-300">sha256sum -c</span>.</li>
              <li>• <strong>Nâng cấp sạch:</strong> gọi thẳng <span className="font-mono text-sky-300">apt</span> hoặc <span className="font-mono text-sky-300">dnf</span>, không thay binary lén và bảo toàn <span className="font-mono text-emerald-300">/etc/domniguard</span>.</li>
            </ul>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

export const DOMNIGUARD_CATALOG_SECTIONS = [
  { id: 'cover', label: 'Tổng quan & Bản đồ', startSlide: 1 },
  { id: 'detect', label: 'Thu thập & Phát hiện', startSlide: 3 },
  { id: 'control', label: 'Triage & 20 Actions', startSlide: 5 },
  { id: 'mcp-fleet', label: 'MCP, Fleet & Hosting', startSlide: 7 },
  { id: 'cli-limits', label: 'CLI, Giới hạn & SBOM', startSlide: 9 },
];

export const DOMNIGUARD_CATALOG_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Trang bìa', shortTitle: 'Bìa — DOmniGuard Catalog v0.15.1', theme: 'dark', component: DgCat01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Bản đồ', shortTitle: '1 & 2. Bản đồ 10 nhóm năng lực', theme: 'light', component: DgCat02CapabilityMap },
  { pageNumber: 3, section: 'architecture', sectionLabel: 'Thu thập', shortTitle: '3. Tám nguồn Telemetry tại chỗ', theme: 'light', component: DgCat03Telemetry },
  { pageNumber: 4, section: 'architecture', sectionLabel: 'Phát hiện', shortTitle: '4. 29 MITRE, Sigma, Threat Intel, CVE', theme: 'light', component: DgCat04Detection },
  { pageNumber: 5, section: 'security', sectionLabel: 'Kiểm soát', shortTitle: '5. Triage tất định & 7. 5 lớp kiểm soát', theme: 'light', component: DgCat05TriageAndControls },
  { pageNumber: 6, section: 'security', sectionLabel: 'Hành động', shortTitle: '6. Danh mục 20 công cụ Phản ứng', theme: 'light', component: DgCat06ActionTools },
  { pageNumber: 7, section: 'architecture', sectionLabel: 'MCP & Fleet', shortTitle: '8. Bề mặt MCP 48 tools & 9. Fleet Hub', theme: 'light', component: DgCat07McpAndFleet },
  { pageNumber: 8, section: 'demo', sectionLabel: 'Web & CIS', shortTitle: '10. Hosting Guard & 11. Posture CIS L1', theme: 'light', component: DgCat08HostingAndPosture },
  { pageNumber: 9, section: 'demo', sectionLabel: 'Tích hợp', shortTitle: '12. Thông báo & 13. Dòng lệnh CLI', theme: 'light', component: DgCat09IntegrationsAndCli },
  { pageNumber: 10, section: 'results', sectionLabel: 'Giới hạn', shortTitle: '14. Giới hạn v0.15.1 & 15. SBOM/Cosign', theme: 'light', component: DgCat10LimitsAndSupplyChain },
];
