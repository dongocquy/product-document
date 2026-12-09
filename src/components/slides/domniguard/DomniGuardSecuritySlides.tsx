import React from 'react';
import { DsoftLogo, SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

/**
 * DOmniGuard Slide 7: Cơ chế Kiểm soát AI — Policy 3 Tầng & Guardrail 2 Lớp (6 / 14)
 */
export function DgSlide07AiGovernance() {
  const topTiers = [
    {
      num: '01',
      name: 'always_allow',
      badge: '28 Tool Đọc & Triage',
      badgeText: '#1D4ED8',
      ribbonGradient: 'linear-gradient(135deg, #2563EB 0%, #1E3A8A 100%)',
      borderColor: '#3B82F6',
      bottomGradient: 'linear-gradient(90deg, #1D4ED8 0%, #60A5FA 100%)',
      bulletColor: '#3B82F6',
      bullets: [
        'Đọc metrics, tiến trình, mạng, log, hash, CIS & CVE',
        'Denylist cứng chặn đọc /etc/shadow, .env, *.pem, *.key',
        'Chỉ trả tên biến môi trường, tuyệt đối không lộ giá trị',
        'Mọi lệnh đọc đều ghi audit & hỗ trợ route host_id',
      ],
    },
    {
      num: '02',
      name: 'auto_execute',
      badge: 'Thực thi Tự động có Giới hạn',
      badgeText: '#0D9488',
      ribbonGradient: 'linear-gradient(135deg, #0D9488 0%, #22C55E 100%)',
      borderColor: '#4ADE80',
      bottomGradient: 'linear-gradient(90deg, #0D9488 0%, #65D05B 100%)',
      bulletColor: '#22C55E',
      bullets: [
        'Chạy ngay với các phản xạ tin cậy đã khai báo trước',
        'Bắt buộc qua Guardrail #1 + #2 trước khi tác động',
        'Khống chế Blast Radius theo giờ chống ban tràn lan',
        'Không bao giờ ban security.admin_ips & hạ tầng lõi',
      ],
    },
    {
      num: '03',
      name: 'require_approval',
      badge: 'Mặc định Fail-Closed',
      badgeText: '#E11D48',
      ribbonGradient: 'linear-gradient(135deg, #F43F5E 0%, #FB923C 100%)',
      borderColor: '#FDBA74',
      bottomGradient: 'linear-gradient(90deg, #F43F5E 0%, #FDBA74 100%)',
      bulletColor: '#F43F5E',
      bullets: [
        'Tool lạ bị deny; action tool chưa khai báo bắt buộc duyệt',
        'Tạo thẻ PENDING gửi Telegram/Hub, tự gộp thẻ trùng',
        'isolate_host_network luôn bắt buộc duyệt (CFG022)',
        'Chạy lại toàn bộ Guardrail #2 ngay tại thời điểm duyệt',
      ],
    },
  ];

  const bottomSafeguards = [
    {
      num: '04',
      name: 'Shadow Mode (dry_run)',
      ribbonGradient: 'linear-gradient(135deg, #60A5FA 0%, #93C5FD 100%)',
      borderColor: '#93C5FD',
      bottomGradient: 'linear-gradient(90deg, #60A5FA 0%, #A5F3FC 100%)',
      bulletColor: '#60A5FA',
      text: 'Bật dry_run 3–7 ngày đầu để quan sát audit [DRY-RUN], tinh chỉnh expected_ports và giảm false positive trước khi cho phép hành động thật.',
    },
    {
      num: '05',
      name: 'Hoàn tác tức thì (Rollback)',
      ribbonGradient: 'linear-gradient(135deg, #FDBA74 0%, #FED7AA 100%)',
      borderColor: '#FED7AA',
      bottomGradient: 'linear-gradient(90deg, #FDBA74 0%, #FFEDD5 100%)',
      bulletColor: '#FDBA74',
      text: 'Hỗ trợ rollback cho ban_ip_firewall, quarantine_file, lock_system_user, rate_limit_ip_nginx, isolate_host_network, allowlist & Cloudflare Under Attack.',
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Kiểm soát AI Agent — Policy 3 Tầng & Guardrail 2 Lớp"
      subtitle="Thứ tự quyết định: reason/ai_analysis → Guardrail #1 → Policy → Dry-run → Blast Radius → Phê duyệt → Guardrail #2"
      footerLeft="Công ty TNHH Công nghệ DSOFT · DOmniGuard · Tài liệu Giải pháp Kỹ thuật"
      footerRight="6 / 14"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-3 gap-6">
          {topTiers.map((tier) => (
            <div
              key={tier.num}
              className="relative rounded-2xl bg-white overflow-hidden flex flex-col justify-between"
              style={{
                border: `1px solid ${tier.borderColor}`,
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
              }}
            >
              <div
                className="absolute top-0 left-0"
                style={{
                  width: '68px',
                  height: '58px',
                  background: tier.ribbonGradient,
                  clipPath: 'polygon(0 0, 100% 0, 0 100%)',
                }}
              />
              <span
                className="absolute top-2 left-2.5 tabular-nums text-white"
                style={{ fontSize: '18px', fontWeight: 800, lineHeight: 1 }}
              >
                {tier.num}
              </span>

              <div className="px-6 pt-5 pb-6">
                <h3
                  className="pl-10 font-mono"
                  style={{
                    fontSize: '20px',
                    fontWeight: 800,
                    color: '#0F172A',
                  }}
                >
                  {tier.name}
                </h3>

                <div
                  className="mt-3 rounded-full py-2 px-4 text-center"
                  style={{
                    backgroundColor: '#E2E8F0',
                    color: tier.badgeText,
                    fontSize: '14.5px',
                    fontWeight: 700,
                  }}
                >
                  {tier.badge}
                </div>

                <ul className="mt-4 space-y-3">
                  {tier.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        className="shrink-0 mt-1.5"
                        style={{
                          width: '7px',
                          height: '7px',
                          backgroundColor: tier.bulletColor,
                          display: 'inline-block',
                        }}
                      />
                      <span style={{ fontSize: '14.5px', color: '#1E293B', lineHeight: 1.4 }}>
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ height: '7px', background: tier.bottomGradient }} />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6 mt-5">
          {bottomSafeguards.map((item) => (
            <div
              key={item.num}
              className="relative rounded-2xl bg-white overflow-hidden flex flex-col justify-between"
              style={{
                border: `1px solid ${item.borderColor}`,
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
              }}
            >
              <div
                className="absolute top-0 left-0"
                style={{
                  width: '66px',
                  height: '56px',
                  background: item.ribbonGradient,
                  clipPath: 'polygon(0 0, 100% 0, 0 100%)',
                }}
              />
              <span
                className="absolute top-2 left-2.5 tabular-nums text-white"
                style={{ fontSize: '18px', fontWeight: 800, lineHeight: 1 }}
              >
                {item.num}
              </span>

              <div className="px-6 pt-4 pb-5">
                <h3
                  className="pl-10"
                  style={{
                    fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                    fontSize: '21px',
                    fontWeight: 800,
                    color: '#0F172A',
                  }}
                >
                  {item.name}
                </h3>
                <div className="mt-3.5 flex items-start gap-3">
                  <span
                    className="shrink-0 mt-1.5"
                    style={{
                      width: '7px',
                      height: '7px',
                      backgroundColor: item.bulletColor,
                      display: 'inline-block',
                    }}
                  />
                  <span style={{ fontSize: '14.5px', color: '#1E293B', lineHeight: 1.45 }}>
                    {item.text}
                  </span>
                </div>
              </div>

              <div style={{ height: '7px', background: item.bottomGradient }} />
            </div>
          ))}
        </div>

        <div
          className="text-center pt-4"
          style={{ fontSize: '15.5px', fontWeight: 700, color: '#B43B24' }}
        >
          Mọi lượt gọi MCP tool — kể cả bị chặn (deny), chỉ đọc hay dry-run — đều ghi nhật ký kiểm
          toán Hash Chain v2 bất biến.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * DOmniGuard Slide 8: Chi tiết 4 Phân hệ Chuyên sâu (7 / 14)
 */
export function DgSlide08CoreModules() {
  const modules = [
    {
      title: 'Fleet Hub & Miễn dịch Bầy đàn',
      sub: 'Phân hệ cụm · :9443 mTLS · Ed25519',
      headerGradient: 'linear-gradient(90deg, #5BB7EB 0%, #0D47A1 100%)',
      borderColor: '#3B82F6',
      bulletColor: '#2563EB',
      bullets: [
        '1 Hub điều phối nhiều Agent, máy đích không mở cổng inbound',
        '1 node bị đánh → Hub tự chặn IP trên toàn cụm trong vài giây',
        'Phân phối Policy Bundle ký Ed25519 (sync mỗi 15 phút)',
        'Web UI /ui, lệnh Telegram /fleet, /herd, Prometheus & Grafana',
      ],
    },
    {
      title: 'Hosting Guard & WordPress',
      sub: 'Phân hệ Web · Read-only · ModSecurity',
      headerGradient: 'linear-gradient(90deg, #0D9488 0%, #6CD158 100%)',
      borderColor: '#4ADE80',
      bulletColor: '#16A34A',
      bullets: [
        'Kiểm kê tự động Nginx, Apache, OpenLiteSpeed (domain, TLS, PHP)',
        'Quét plugin WordPress có lỗ hổng (hỗ trợ cache offline)',
        'Sinh sẵn fragment WAF ModSecurity theo từng domain',
        'Chỉ đọc cấu hình — không ghi đè, không tự reload web server',
      ],
    },
    {
      title: 'Container Guard (Docker)',
      sub: 'Phân hệ Container · /proc cgroup & Unix Socket',
      headerGradient: 'linear-gradient(90deg, #F86D5E 0%, #FDBA74 100%)',
      borderColor: '#FDBA74',
      bulletColor: '#F43F5E',
      bullets: [
        'Gắn tên container, image & compose service vào mọi sự kiện PID',
        'Phát hiện container bị chiếm đào coin hoặc beacon ra C2',
        '2 tool đọc + 2 tool hành động (pause / ngắt mạng) cần phê duyệt',
        'Từ chối tác động lên container domniguard và container bảo vệ',
      ],
    },
    {
      title: 'CVE Intelligence & Vá ảo',
      sub: 'Phân hệ Lỗ hổng · CISA KEV + OSV + EPSS',
      headerGradient: 'linear-gradient(90deg, #6EA0F7 0%, #99EEF5 100%)',
      borderColor: '#7DD3FC',
      bulletColor: '#60A5FA',
      bullets: [
        'Lập inventory gói dpkg / rpm / apk / pacman theo từng máy chủ',
        'Đối chiếu lỗ hổng theo CISA KEV, OSV.dev và xác suất EPSS',
        'Biên dịch rule vá ảo cve-<ID>.yaml ký Ed25519 đẩy xuống node',
        '3 tool MCP tra cứu lỗ hổng & kích hoạt quét tức thời theo host',
      ],
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Chi tiết 4 Phân hệ Chuyên sâu DOmniGuard"
      subtitle="Mở rộng bảo vệ từ hệ điều hành đến cụm máy chủ, website hosting, container và lỗ hổng CVE"
      footerLeft="Công ty TNHH Công nghệ DSOFT · DOmniGuard · Tài liệu Giải pháp Kỹ thuật"
      footerRight="7 / 14"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-2 gap-6">
          {modules.map((mod) => (
            <div
              key={mod.title}
              className="rounded-2xl bg-white overflow-hidden flex flex-col"
              style={{
                border: `1px solid ${mod.borderColor}`,
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
              }}
            >
              <div
                className="px-6 py-4 text-center text-white"
                style={{ background: mod.headerGradient }}
              >
                <h3
                  style={{
                    fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                    fontSize: '20.5px',
                    fontWeight: 800,
                    lineHeight: 1.2,
                  }}
                >
                  {mod.title}
                </h3>
                <div
                  style={{
                    fontSize: '13px',
                    fontStyle: 'italic',
                    opacity: 0.92,
                    marginTop: '3px',
                  }}
                >
                  {mod.sub}
                </div>
              </div>

              <div className="px-7 py-5 bg-white flex-1">
                <ul className="space-y-3">
                  {mod.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        className="shrink-0 mt-1.5"
                        style={{
                          width: '6.5px',
                          height: '6.5px',
                          backgroundColor: mod.bulletColor,
                          display: 'inline-block',
                        }}
                      />
                      <span style={{ fontSize: '14.8px', color: '#1E293B', lineHeight: 1.38 }}>
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div
          className="text-center pt-3"
          style={{ fontSize: '15.5px', color: '#B43B24' }}
        >
          <span style={{ fontWeight: 800 }}>Chuẩn vận hành: </span>
          <span>
            26 tiêu chí CIS Linux Level 1 · CISA KEV / OSV / EPSS · Policy ký Ed25519 · mTLS
            Zero-Inbound
          </span>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * DOmniGuard Slide 9: Kiến trúc An toàn Zero Trust & Khung Tiêu chuẩn (8 / 14)
 */
export function DgSlide09ZeroTrustEcosystem() {
  const pillars = [
    { vi: 'Danh tính', en: '(Identity)', color: '#EA580C', active: false, icon: 'shield' },
    { vi: 'Thiết bị', en: '(Device)', color: '#FFFFFF', active: true, icon: 'laptop' },
    { vi: 'Mạng', en: '(Network)', color: '#059669', active: false, icon: 'globe' },
    { vi: 'Dữ liệu', en: '(Data)', color: '#D97706', active: false, icon: 'folder' },
    { vi: 'Ứng dụng', en: '(Application)', color: '#0284C7', active: false, icon: 'app' },
    { vi: 'Giám sát', en: '(Visibility)', color: '#FFFFFF', active: true, icon: 'chart' },
    { vi: 'Tự động hóa', en: '(Automation)', color: '#FFFFFF', active: true, icon: 'bolt' },
  ];

  const laws = [
    'NĐ 85/2016/NĐ-CP về bảo đảm ATTT theo cấp độ',
    'Luật ANM số 116/2025/QH15',
    'Luật Dữ liệu số 60/2024/QH15',
    'Luật CĐS số 148/2025/QH15',
    'Luật Bảo vệ bí mật nhà nước số 117/2025/QH15',
    'Tuân thủ CIS Linux Level 1 & tiêu chuẩn SOC đơn vị',
  ];

  return (
    <div
      className="slide-canvas relative flex flex-col justify-between overflow-hidden"
      style={{
        background: 'radial-gradient(circle at 26% 48%, #0E2B5C 0%, #091224 62%, #070E1C 100%)',
        color: '#F8FAFC',
        padding: '26px 40px 22px 40px',
      }}
    >
      <div className="shrink-0">
        <div className="flex items-start justify-between">
          <div>
            <h1
              style={{
                fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                fontSize: '31px',
                fontWeight: 800,
                color: '#FFFFFF',
                lineHeight: 1.18,
              }}
            >
              DOmniGuard trong Kiến trúc An toàn Zero Trust
            </h1>
            <p
              style={{
                fontSize: '15px',
                fontWeight: 600,
                color: '#94A3B8',
                marginTop: '6px',
              }}
            >
              Lớp bảo vệ &amp; thực thi có kiểm soát trên máy chủ Linux phát triển bởi Công ty TNHH
              Công nghệ DSOFT
            </p>
          </div>
          <div className="-mt-2">
            <DsoftLogo variant="dark" />
          </div>
        </div>
        <div
          style={{
            height: '1.5px',
            backgroundColor: '#64748B',
            marginTop: '12px',
            opacity: 0.65,
          }}
        />
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-12 gap-5 pt-3">
        {/* LEFT: DOmniGuard Fleet Hub & Zero Trust Architecture */}
        <div className="col-span-8 relative flex flex-col justify-between">
          <div className="flex flex-col items-center relative z-10">
            <div
              className="rounded-xl px-5 py-2.5 text-center shadow-lg"
              style={{
                background: 'linear-gradient(180deg, #E2F1FD 0%, #C7E0F4 100%)',
                border: '1px solid #93C5FD',
                width: '410px',
              }}
            >
              <div style={{ fontSize: '17px', fontWeight: 800, color: '#0F172A' }}>
                01 · <span style={{ color: '#0284C7', fontStyle: 'italic' }}>DOmniGuard Fleet Hub.</span>
              </div>
              <div
                className="mt-1.5 rounded-md py-1 px-4 text-white"
                style={{
                  backgroundColor: '#1E2A64',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
              >
                Điều phối tập trung · Policy Ed25519 · Miễn dịch Bầy đàn
              </div>
            </div>

            <div className="flex items-center justify-center gap-7 h-7" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  style={{
                    width: '1.5px',
                    height: '28px',
                    background: 'linear-gradient(180deg, #38BDF8 0%, rgba(56,189,248,0.15) 100%)',
                  }}
                />
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-between gap-3 z-10 -mt-2">
            <div
              className="absolute inset-x-24 -inset-y-4 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(34, 197, 94, 0.25) 0%, rgba(14, 165, 233, 0.14) 55%, transparent 75%)',
              }}
            />

            <div className="flex flex-col gap-6 w-[184px] relative z-10">
              <div className="rounded-xl bg-white px-3.5 py-3 shadow-md">
                <div style={{ fontSize: '12px', color: '#1E293B', lineHeight: 1.35 }}>
                  Từ <strong>SIEM NẶNG</strong>
                  <br />
                  sang <strong>1 FILE GO TĨNH</strong>
                </div>
              </div>
              <div className="rounded-xl bg-white px-3.5 py-3 shadow-md">
                <div style={{ fontSize: '12px', color: '#1E293B', lineHeight: 1.35 }}>
                  Từ <strong>MỞ CỔNG</strong>
                  <br />
                  sang <strong>ZERO INBOUND</strong>
                </div>
              </div>
            </div>

            <div className="flex-1 flex flex-col items-center relative z-10">
              <div
                className="w-full max-w-[338px] rounded-xl px-4 pt-2.5 pb-3 text-center shadow-xl"
                style={{
                  background: 'linear-gradient(180deg, #E0F2FE 0%, #BAE6FD 100%)',
                  border: '1px solid #7DD3FC',
                }}
              >
                <div style={{ fontSize: '13px', fontWeight: 800, color: '#0F172A' }}>
                  TRUNG TÂM BẢO VỆ MÁY CHỦ LINUX
                </div>
                <div
                  className="mt-0.5"
                  style={{
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    fontSize: '25px',
                    fontWeight: 800,
                    color: '#0F172A',
                    letterSpacing: '0.03em',
                    lineHeight: 1.12,
                  }}
                >
                  DOmni<span style={{ color: '#0284C7' }}>Guard</span>
                </div>
                <div style={{ fontSize: '11.5px', fontWeight: 600, color: '#334155', marginBottom: '8px' }}>
                  Phát hiện · Điều tra MCP · Thực thi có kiểm soát
                </div>
                {/* Crisp Dark Telemetry Panel Preview */}
                <div className="rounded-lg bg-slate-950 border border-slate-700 p-2.5 text-left font-mono text-[10px] text-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between text-sky-400 border-b border-slate-800 pb-1">
                    <span>HUB :9443 (mTLS)</span>
                    <span className="text-emerald-400">HERD IMMUNITY ON</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 text-center">
                    <div className="rounded bg-slate-900 py-1 px-1">
                      <div className="text-emerald-400 font-bold">48</div>
                      <div className="text-[9px] text-slate-400">MCP Tools</div>
                    </div>
                    <div className="rounded bg-slate-900 py-1 px-1">
                      <div className="text-sky-400 font-bold">≤256MB</div>
                      <div className="text-[9px] text-slate-400">Agent RAM</div>
                    </div>
                    <div className="rounded bg-slate-900 py-1 px-1">
                      <div className="text-amber-400 font-bold">5 Lớp</div>
                      <div className="text-[9px] text-slate-400">Guardrail</div>
                    </div>
                  </div>
                  <div className="text-[9.5px] text-slate-400 truncate">
                    $ sudo dog audit verify → hash-chain v2 OK (Ed25519)
                  </div>
                </div>
              </div>
              <div
                style={{
                  width: '360px',
                  height: '16px',
                  borderRadius: '9999px',
                  background: 'linear-gradient(180deg, #E2E8F0 0%, #94A3B8 100%)',
                  marginTop: '-5px',
                  boxShadow: '0 6px 24px rgba(56, 189, 248, 0.45)',
                }}
              />
            </div>

            <div className="flex flex-col gap-6 w-[184px] relative z-10">
              <div className="rounded-xl bg-white px-3.5 py-3 shadow-md">
                <div style={{ fontSize: '12px', color: '#1E293B', lineHeight: 1.35 }}>
                  Từ <strong>PHẢN ỨNG LẺ</strong>
                  <br />
                  sang <strong>MIỄN DỊCH CỤM</strong>
                </div>
              </div>
              <div className="rounded-xl bg-white px-3.5 py-3 shadow-md">
                <div style={{ fontSize: '12px', color: '#1E293B', lineHeight: 1.35 }}>
                  Từ <strong>KHÓ KIỂM SOÁT</strong>
                  <br />
                  sang <strong>DUYỆT &amp; ROLLBACK</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-1">
            <div className="flex items-center justify-between px-4 mb-1">
              <span style={{ fontSize: '16px', fontWeight: 800, color: '#38BDF8', fontStyle: 'italic' }}>
                02 · MCP &amp; HOOKS
              </span>
              <div className="flex-1 mx-4 flex items-center gap-2">
                <div className="flex-1 border-t border-dashed border-sky-400/50" />
                <span style={{ fontSize: '12px', fontWeight: 700, color: '#E2E8F0' }}>
                  Trụ cột Zero Trust DOmniGuard đóng góp trực tiếp
                </span>
                <div className="flex-1 border-t border-dashed border-sky-400/50" />
              </div>
              <span style={{ fontSize: '16px', fontWeight: 800, color: '#38BDF8', fontStyle: 'italic' }}>
                Integration.
              </span>
            </div>

            <div
              className="rounded-2xl p-2 grid grid-cols-7 gap-2"
              style={{
                border: '2px solid rgba(56, 189, 248, 0.55)',
                background: 'rgba(15, 30, 62, 0.65)',
              }}
            >
              {pillars.map((p) => (
                <div
                  key={p.vi}
                  className="rounded-xl px-1.5 py-2.5 flex flex-col items-center justify-center text-center"
                  style={{
                    background: p.active
                      ? 'linear-gradient(180deg, #F59E0B 0%, #EA580C 100%)'
                      : 'linear-gradient(180deg, #F0F9FF 0%, #BAE6FD 100%)',
                    color: p.active ? '#FFFFFF' : '#0F172A',
                    boxShadow: p.active ? '0 4px 14px rgba(249, 115, 22, 0.45)' : 'none',
                  }}
                >
                  <div style={{ fontSize: '11.5px', fontWeight: 800, lineHeight: 1.2 }}>{p.vi}</div>
                  <div
                    style={{
                      fontSize: '10px',
                      fontWeight: 600,
                      opacity: p.active ? 0.95 : 0.78,
                      marginTop: '2px',
                    }}
                  >
                    {p.en}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center relative z-10 mt-1">
            <div className="w-[75%] h-3 border-x border-b border-dashed border-slate-400/60" />
            <div
              className="rounded-xl px-6 py-2 text-center shadow-lg -mt-1"
              style={{
                backgroundColor: '#F7F5EE',
                border: '1px solid #CBD5E1',
                width: '360px',
              }}
            >
              <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#0F172A' }}>
                03 · <span style={{ color: '#1E3A8A', fontStyle: 'italic' }}>MODULE</span> bảo vệ máy chủ.
              </div>
              <div
                className="mt-1 rounded-md py-1 px-3 text-white"
                style={{ backgroundColor: '#1E2A64', fontSize: '11.5px', fontWeight: 600 }}
              >
                FIM · Hosting Guard · Container · CVE Vá ảo · Isolation
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Standards & Vietnamese Laws */}
        <div
          className="col-span-4 rounded-2xl px-5 py-4 flex flex-col justify-between"
          style={{
            background: 'linear-gradient(180deg, rgba(28, 45, 92, 0.85) 0%, rgba(19, 32, 68, 0.92) 100%)',
            border: '1.5px solid #60A5FA',
          }}
        >
          <div className="text-center">
            <h2
              style={{
                fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                fontSize: '18.5px',
                fontWeight: 800,
                color: '#F97316',
                letterSpacing: '0.02em',
              }}
            >
              KHUNG TIÊU CHUẨN ÁP DỤNG
            </h2>
          </div>

          <div className="relative flex items-center justify-center my-1" style={{ height: '192px' }}>
            <svg width="350" height="190" viewBox="0 0 350 190" className="overflow-visible">
              <circle cx="140" cy="72" r="56" fill="#0EA5E9" fillOpacity="0.34" />
              <circle cx="210" cy="72" r="56" fill="#6366F1" fillOpacity="0.34" />
              <circle cx="175" cy="126" r="56" fill="#F97316" fillOpacity="0.32" />
              <text x="175" y="95" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
                7 x 7 x 6
              </text>
            </svg>

            <div className="absolute left-0 top-3 text-left" style={{ width: '132px' }}>
              <div style={{ fontSize: '14px', fontWeight: 800, color: '#2DD4BF', lineHeight: 1.2 }}>
                DoD
                <br />
                Zero Trust 2.0
              </div>
              <div style={{ fontSize: '11.5px', color: '#E2E8F0', marginTop: '4px', lineHeight: 1.3 }}>
                Tuân thủ đáp ứng
                <br />7 trụ cột
              </div>
            </div>

            <div className="absolute right-0 top-3 text-right" style={{ width: '126px' }}>
              <div style={{ fontSize: '14px', fontWeight: 800, color: '#2DD4BF', lineHeight: 1.2 }}>
                Defense-
                <br />
                in-Depth
              </div>
              <div style={{ fontSize: '11.5px', color: '#E2E8F0', marginTop: '4px', lineHeight: 1.3 }}>
                Phòng thủ bảo
                <br />
                vệ 7 lớp
              </div>
            </div>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center w-full">
              <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#2DD4BF' }}>
                NIST CSF 2.0
              </div>
              <div style={{ fontSize: '11.5px', color: '#E2E8F0', lineHeight: 1.3 }}>
                6 chức năng
                <br />
                thực hiện trong vòng đời
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 my-2">
            {[
              { label: 'CIS Linux L1', bg: '#F87171' },
              { label: 'ISO 27001', bg: '#FB923C' },
              { label: 'MITRE ATT&CK', bg: '#FB923C' },
            ].map((pill) => (
              <div
                key={pill.label}
                className="rounded-full py-1.5 px-2 text-center"
                style={{
                  backgroundColor: pill.bg,
                  color: '#0F172A',
                  fontSize: '11px',
                  fontWeight: 800,
                }}
              >
                {pill.label}
              </div>
            ))}
          </div>

          <div className="border-t border-sky-400/35 pt-3">
            <div
              className="text-center mb-2.5"
              style={{
                fontSize: '13.5px',
                fontWeight: 800,
                color: '#7DD3FC',
                letterSpacing: '0.01em',
              }}
            >
              ✦ YÊU CẦU CỦA LUẬT PHÁP VIỆT NAM VỀ ATTT
            </div>
            <ul className="space-y-2">
              {laws.map((law, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span
                    className="shrink-0 mt-1.5"
                    style={{
                      width: '5.5px',
                      height: '5.5px',
                      backgroundColor: '#E2E8F0',
                      display: 'inline-block',
                    }}
                  />
                  <span style={{ fontSize: '12px', color: '#E2E8F0', lineHeight: 1.35 }}>
                    {law}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * DOmniGuard Slide 10: Bảo Mật, Cô Lập & Tuân Thủ Vận Hành (9 / 14)
 */
export function DgSlide10SecurityCompliance() {
  const items = [
    {
      title: 'Cô lập khẩn cấp 4 lớp chống tự khóa',
      desc: 'Bắt buộc duyệt (CFG022), kiểm tra kênh cứu hộ, lease 5–240 phút & Dead-man’s Switch tự mở mạng nếu mất Hub >3 phút',
    },
    {
      title: 'Zero Inbound & mTLS nội bộ',
      desc: 'Agent chủ động kết nối ra Hub :9443 bằng chứng chỉ mTLS + join code dgc_..., không mở cổng trên máy đích',
    },
    {
      title: 'Chữ ký Policy Bundle Ed25519',
      desc: 'Mọi rule YAML phân phối từ Hub xuống Agent đều kiểm tra digest sha256 và chữ ký Ed25519 trước khi nạp',
    },
    {
      title: 'Audit Hash Chain v2 bất biến',
      desc: 'Chuỗi băm nối tiếp phủ args_json và result_json; xác minh toàn vẹn nhanh bằng lệnh domniguard audit verify',
    },
    {
      title: 'Bảo vệ Admin IP & Denylist cứng',
      desc: 'IP trong security.admin_ips & never_ban_extra không bao giờ bị ban; chặn AI đọc /etc/shadow, .env, *.pem, *.key',
    },
    {
      title: '4 Transport MCP & Rate Limit',
      desc: 'Streamable HTTP (TLS/mTLS), SSE legacy, Unix socket & stdio; giới hạn 10 rps/IP trả mã 429 RATE_LIMITED',
    },
    {
      title: 'Chống spam & Sanitize báo cáo',
      desc: 'Dedup cửa sổ 60 giây, lọc min_severity; xuất CSV chống formula injection, chỉ gồm 7 cột tổng hợp an toàn',
    },
    {
      title: 'Tự chủ hạ tầng On-Premise',
      desc: 'CSDL SQLite WAL, CA nội bộ, secret quyền 0600 và nhật ký pháp y lưu hoàn toàn trên hạ tầng máy chủ của đơn vị',
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Bảo Mật, Cô Lập & Tuân Thủ Vận Hành"
      subtitle="Thiết kế phòng thủ theo lớp — An toàn tuyệt đối ngay cả khi vận hành tự động với AI Agent"
      footerLeft="Công ty TNHH Công nghệ DSOFT · DOmniGuard · Tài liệu Giải pháp Kỹ thuật"
      footerRight="9 / 14"
    >
      <div className="grid grid-cols-2 gap-x-6 gap-y-5 py-2">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl bg-white px-6 py-4 flex items-stretch gap-4"
            style={{
              border: '1px solid #E2E8F0',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)',
              minHeight: '108px',
            }}
          >
            <div
              className="shrink-0 rounded-full"
              style={{ width: '3.5px', backgroundColor: '#0D9488' }}
            />
            <div className="flex flex-col justify-center">
              <h3
                style={{
                  fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                  fontSize: '18px',
                  fontWeight: 800,
                  color: '#0D9488',
                  lineHeight: 1.25,
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontSize: '14.5px',
                  color: '#1E293B',
                  marginTop: '5px',
                  lineHeight: 1.4,
                }}
              >
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * DOmniGuard Slide 11: Section Divider — THỰC CHIẾN & TRIỂN KHAI
 */
export function DgSlide11PracticeDivider() {
  return (
    <SlideFrameDark brand="dsoft">
      <div className="flex flex-col items-center justify-center text-center px-12 -mt-8">
        <h1
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '60px',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.1em',
            lineHeight: 1.1,
          }}
        >
          THỰC CHIẾN
        </h1>
        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '46px',
            fontWeight: 800,
            letterSpacing: '0.06em',
            lineHeight: 1.2,
            marginTop: '14px',
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 48%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          VẬN HÀNH HỆ THỐNG DOMNIGUARD
        </h2>
        <p
          style={{
            marginTop: '54px',
            fontSize: '19px',
            color: '#CBD5E1',
            letterSpacing: '0.04em',
            fontWeight: 500,
          }}
        >
          Lộ trình 7 ngày làm chủ · Luồng điều tra AI &amp; Phê duyệt · Vị trí trong hệ sinh thái
        </p>
      </div>
    </SlideFrameDark>
  );
}
