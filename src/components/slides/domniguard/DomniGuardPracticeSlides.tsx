import React from 'react';
import { SlideFrameDark, SlideFrameLight, UseCaseSection } from '../SlidePrimitives';

/**
 * Reusable right-hand Use Case panel matching the exact LANCS presentation template.
 */
function PracticeUseCaseCard({
  title,
  subtitle,
  resultText,
  afterResultBullets,
  children,
}: {
  title: string;
  subtitle?: string;
  resultText?: string;
  afterResultBullets?: string[];
  children: React.ReactNode;
}) {
  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden"
      style={{
        backgroundColor: '#F3F6FA',
        border: '1px solid #93C5FD',
        boxShadow: '0 6px 20px rgba(30, 58, 138, 0.06)',
        minHeight: '410px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        className="absolute left-0 top-0 bottom-0"
        style={{
          width: '10px',
          background: 'linear-gradient(180deg, #1E3A8A 0%, #0284C7 55%, #38BDF8 100%)',
        }}
      />
      <div
        className="absolute flex items-center"
        style={{ top: '28px', left: '10px' }}
        aria-hidden="true"
      >
        <div style={{ width: '24px', height: '3px', backgroundColor: '#1E2A78' }} />
        <div
          style={{
            width: '12px',
            height: '12px',
            borderRadius: '9999px',
            backgroundColor: '#1E2A78',
            marginLeft: '-2px',
          }}
        />
      </div>

      <div className="flex-1 flex flex-col justify-between pl-14 pr-6 py-5">
        <div>
          <h2
            style={{
              fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
              fontSize: '17px',
              fontWeight: 800,
              color: '#0284C7',
              lineHeight: 1.3,
              textTransform: 'uppercase',
              letterSpacing: '0.01em',
            }}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              style={{
                marginTop: '6px',
                fontSize: '13.5px',
                fontStyle: 'italic',
                color: '#3B82F6',
                fontWeight: 500,
              }}
            >
              {subtitle}
            </p>
          )}
          <div className="mt-4">{children}</div>
        </div>

        {(resultText || (afterResultBullets && afterResultBullets.length > 0)) && (
          <div className="mt-4">
            {resultText && (
              <div
                className="rounded-xl px-4 py-2.5 text-center"
                style={{
                  background: 'linear-gradient(180deg, #FEF3C7 0%, #FDE68A 48%, #F5B864 100%)',
                  border: '1.5px solid #B45309',
                  color: '#9A3412',
                  fontSize: '14px',
                  fontWeight: 700,
                  lineHeight: 1.35,
                }}
              >
                {resultText}
              </div>
            )}
            {afterResultBullets && afterResultBullets.length > 0 && (
              <ul className="mt-3 space-y-1.5 pl-4">
                {afterResultBullets.map((item, idx) => (
                  <li
                    key={idx}
                    className="list-disc"
                    style={{ fontSize: '13.5px', color: '#475569', lineHeight: 1.4 }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * DOmniGuard Slide 12: Lộ trình 10 Phút Cài đặt & 7 Ngày Chỉnh ngưỡng (10 / 14)
 */
export function DgSlide12SevenDayRollout() {
  const days = [
    { day: 'NGÀY 1', title: 'Cài 1 lệnh & kiểm tra', desc: 'validate-config · doctor · status' },
    { day: 'NGÀY 2', title: 'Bật Telegram & Webhook', desc: 'chat_id · approver · xác minh HMAC' },
    { day: 'NGÀY 3', title: 'Shadow Mode (dry_run)', desc: 'Quan sát [DRY-RUN], chỉnh expected_ports' },
    { day: 'NGÀY 4', title: 'Kết nối AI qua MCP', desc: 'vira connect · thử 5 tool đọc trước' },
    { day: 'NGÀY 5', title: 'Bật hành động kiểm soát', desc: 'Thử Approve/Reject & rollback 1 ban' },
    { day: 'NGÀY 6', title: 'Hardening & Audit', desc: 'Backup SQLite/cert · audit verify' },
    { day: 'NGÀY 7', title: 'Mở rộng Fleet Hub', desc: 'Join code dgc_... · Miễn dịch bầy đàn' },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Triển khai Thực chiến — 10 Phút Cài đặt, 7 Ngày Làm chủ"
      footerLeft="Công ty TNHH Công nghệ DSOFT · DOmniGuard · Tài liệu Giải pháp Kỹ thuật"
      footerRight="10 / 14"
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        {/* Left: Authentic CLI + 7-Day Timeline Panel */}
        <div className="col-span-7 flex flex-col items-center">
          <div
            className="w-full rounded-2xl overflow-hidden bg-slate-950 text-slate-100 p-5 space-y-4"
            style={{
              boxShadow: '0 14px 36px -8px rgba(15, 23, 42, 0.2)',
              border: '1px solid #334155',
            }}
          >
            {/* Terminal Block */}
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 font-mono text-[12px] leading-relaxed">
              <div className="flex items-center justify-between text-slate-400 text-[11px] border-b border-slate-800 pb-1.5 mb-2">
                <span>bash — Cài đặt DOmniGuard (x86_64 / ARM64)</span>
                <span className="text-emerald-400">alias: sudo dog</span>
              </div>
              <div className="text-sky-300">
                $ curl -sSL https://unpkg.com/domniguard-linux-x64/install.sh | sudo bash
              </div>
              <div className="text-slate-400 mt-1">
                Chọn vai trò [1/hub hoặc 2/agent]: <span className="text-emerald-400">1 (Fleet Hub)</span>
              </div>
              <div className="text-emerald-300 mt-1.5">
                $ sudo domniguard validate-config &amp;&amp; sudo domniguard doctor
              </div>
              <div className="text-amber-300">
                $ sudo domniguard report --hours 24 --dry-run
              </div>
            </div>

            {/* 7-Day Roadmap Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {days.map((d) => (
                <div
                  key={d.day}
                  className="rounded-lg bg-slate-900/90 border border-slate-800 px-3 py-2 flex items-start gap-2.5"
                >
                  <span
                    className="font-mono text-[10.5px] font-bold px-1.5 py-0.5 rounded shrink-0 mt-0.5"
                    style={{ backgroundColor: '#0C4A6E', color: '#7DD3FC' }}
                  >
                    {d.day}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[12px] font-bold text-white leading-tight">{d.title}</div>
                    <div className="text-[10.5px] text-slate-400 mt-0.5 leading-snug">{d.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p
            style={{
              marginTop: '14px',
              fontSize: '17px',
              fontWeight: 700,
              fontStyle: 'italic',
              color: '#5B687C',
            }}
          >
            Cài đặt step-by-step &amp; lộ trình 7 ngày tinh chỉnh ngưỡng
          </p>
        </div>

        {/* Right: Use Case Card */}
        <div className="col-span-5 h-full flex items-center">
          <PracticeUseCaseCard
            title="USE CASE — DỰNG VPS LINUX & BẢO MẬT TỪ NGÀY ĐẦU"
            subtitle="Từ máy trắng tới vận hành an toàn có AI hỗ trợ"
            resultText="Kết quả: 10 phút lên hệ thống · 0 false positive gây gián đoạn"
          >
            <UseCaseSection
              title="Trước DOmniGuard"
              bullets={[
                'Tự cài ghép Fail2Ban, auditd, script log, agent nặng RAM',
                'Dễ chặn nhầm IP quản trị ngay khi vừa bật rule tự động',
              ]}
            />
            <UseCaseSection
              title="Sau DOmniGuard"
              bullets={[
                'Wizard tự kiểm tra Vira (Hub) hoặc Enroll mTLS (Agent) mới khởi động',
                'Shadow mode 3–7 ngày để thấy máy ồn ở đâu rồi mới bật chặn',
                'Chạy lại sudo dog setup bất cứ lúc nào, tự backup nếu lỗi',
              ]}
            />
          </PracticeUseCaseCard>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * DOmniGuard Slide 13: Luồng Xử lý Sự cố & Phê duyệt AI qua MCP (11 / 14)
 */
export function DgSlide13IncidentFlow() {
  const pipeline = [
    {
      step: '01',
      title: 'Phát hiện thời gian thực',
      detail: 'ssh_success_after_failures · process_reverse_shell · fim_critical_modified',
      accent: '#DC2626',
    },
    {
      step: '02',
      title: 'AI Agent điều tra (28 Tool Đọc)',
      detail: 'get_incident_timeline · get_process_lineage · inspect_network_connections · check_ioc',
      accent: '#0284C7',
    },
    {
      step: '03',
      title: 'Guardrail #1 · Policy 3 Tầng · Blast Radius',
      detail: 'Bắt buộc reason/ai_analysis · Chặn IP nằm trong security.admin_ips · Kiểm tra hạn mức giờ',
      accent: '#7C3AED',
    },
    {
      step: '04',
      title: 'Thẻ Phê duyệt 1 chạm (Telegram / Hub)',
      detail: 'Tự gộp thẻ PENDING trùng mục tiêu · Người vận hành bấm [Approve] hoặc [Reject]',
      accent: '#D97706',
    },
    {
      step: '05',
      title: 'Guardrail #2 → Thực thi & Ghi Audit Hash v2',
      detail: 'ban_ip_firewall / kill_process / quarantine_file · Sẵn sàng actions rollback <id>',
      accent: '#16A34A',
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Luồng Điều tra AI qua MCP & Phê duyệt Sự cố"
      footerLeft="Công ty TNHH Công nghệ DSOFT · DOmniGuard · Tài liệu Giải pháp Kỹ thuật"
      footerRight="11 / 14"
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        {/* Left: Visual 5-Step Pipeline */}
        <div className="col-span-7 flex flex-col items-center">
          <div
            className="w-full rounded-2xl bg-white p-5 space-y-3"
            style={{
              boxShadow: '0 12px 30px -8px rgba(15, 23, 42, 0.14)',
              border: '1px solid #CBD5E1',
            }}
          >
            {pipeline.map((p, idx) => (
              <div key={p.step} className="relative">
                <div
                  className="rounded-xl px-4 py-3 flex items-center gap-4"
                  style={{
                    backgroundColor: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center font-mono text-sm font-extrabold text-white shrink-0"
                    style={{ backgroundColor: p.accent }}
                  >
                    {p.step}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#0F172A' }}>
                      {p.title}
                    </div>
                    <div
                      className="font-mono truncate"
                      style={{ fontSize: '11.5px', color: '#475569', marginTop: '2px' }}
                    >
                      {p.detail}
                    </div>
                  </div>
                </div>
                {idx < pipeline.length - 1 && (
                  <div className="flex justify-center -my-1">
                    <span className="text-slate-400 text-xs font-bold">↓</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <p
            style={{
              marginTop: '14px',
              fontSize: '17px',
              fontWeight: 700,
              fontStyle: 'italic',
              color: '#5B687C',
            }}
          >
            Chuỗi quyết định 5 lớp từ tín hiệu sự cố đến thực thi &amp; lưu bằng chứng
          </p>
        </div>

        {/* Right: Use Case Card */}
        <div className="col-span-5 h-full flex items-center">
          <PracticeUseCaseCard
            title="USE CASE — ỨNG PHÓ SSH BRUTE FORCE & REVERSE SHELL"
            subtitle="Xử lý sự cố CRITICAL không đánh mất dấu vết RAM"
            resultText="Kết quả: Điều tra tự động trong vài giây · Người giữ quyền chốt cuối"
            afterResultBullets={[
              'Hỗ trợ cô lập mạng khẩn cấp giữ kênh cứu hộ SSH/Hub',
              'Mọi hành động sai có thể hoàn tác bằng 1 lệnh rollback',
            ]}
          >
            <div className="space-y-3">
              <div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#334155' }}>
                  1. Phát hiện ssh_success_after_failures (CRITICAL)
                </div>
                <div style={{ fontSize: '13.5px', fontWeight: 700, fontStyle: 'italic', color: '#15803D' }}>
                  → AI gọi get_incident_timeline &amp; check_ip_reputation
                </div>
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#334155' }}>
                  2. Kiểm tra authorized_keys, tiến trình &amp; outbound
                </div>
                <div style={{ fontSize: '13.5px', fontWeight: 700, fontStyle: 'italic', color: '#15803D' }}>
                  → Đề xuất ban_ip_firewall + lock_system_user kèm reason
                </div>
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#334155' }}>
                  3. Quản trị viên duyệt ngay trên Telegram
                </div>
                <div style={{ fontSize: '13.5px', fontWeight: 700, fontStyle: 'italic', color: '#15803D' }}>
                  → Hub đồng bộ chặn IP trên toàn cụm (Miễn dịch bầy đàn)
                </div>
              </div>
            </div>
          </PracticeUseCaseCard>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * DOmniGuard Slide 14: Vị trí trong Hệ sinh thái & So sánh Công cụ (12 / 14)
 */
export function DgSlide14EcosystemPosition() {
  const tools = [
    {
      name: 'Fail2Ban',
      strength: 'Rất nhẹ, chặn IP theo mẫu log, vài dòng cấu hình là chạy trên máy nhỏ.',
      dogRole: 'Chạy song song',
    },
    {
      name: 'CrowdSec',
      strength: 'Chia sẻ tín hiệu cộng đồng và có bouncer cho web, firewall, CDN.',
      dogRole: 'Chạy song song',
    },
    {
      name: 'Wazuh',
      strength: 'Thu thập log, FIM, phát hiện lỗ hổng và SCA theo CIS ở mức đầy đủ.',
      dogRole: 'Bổ trợ lớp AI',
    },
    {
      name: 'Falco',
      strength: 'Quan sát syscall bằng eBPF, hiểu container và Kubernetes rất sâu.',
      dogRole: 'Chạy song song',
    },
    {
      name: 'Osquery + FleetDM',
      strength: 'Truy vấn hệ điều hành như SQL, inventory và kiểm tra cấu hình tốt.',
      dogRole: 'Chạy song song',
    },
    {
      name: 'DOmniGuard',
      strength:
        'Quyết định ai được làm gì trên máy chủ Linux, trong phạm vi nào (5 lớp guardrail + MCP), và lưu bằng chứng Hash Chain cho mọi quyết định.',
      dogRole: 'Lớp điều hành AI',
      highlight: true,
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Vị trí trong Hệ sinh thái — Chạy song song, Không xung đột"
      footerLeft="Công ty TNHH Công nghệ DSOFT · DOmniGuard · Tài liệu Giải pháp Kỹ thuật"
      footerRight="12 / 14"
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        {/* Left: Comparison Matrix */}
        <div className="col-span-7 flex flex-col items-center">
          <div
            className="w-full rounded-2xl bg-white overflow-hidden"
            style={{
              border: '1px solid #CBD5E1',
              boxShadow: '0 12px 28px -8px rgba(15, 23, 42, 0.12)',
            }}
          >
            <div
              className="grid grid-cols-12 px-5 py-3 text-white font-bold"
              style={{
                background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)',
                fontSize: '13.5px',
              }}
            >
              <div className="col-span-3">Nhóm công cụ</div>
              <div className="col-span-7">Thế mạnh cốt lõi</div>
              <div className="col-span-2 text-right">Kết hợp</div>
            </div>

            <div className="divide-y divide-slate-200">
              {tools.map((t) => (
                <div
                  key={t.name}
                  className="grid grid-cols-12 px-5 py-3 items-center gap-2"
                  style={{
                    backgroundColor: t.highlight ? '#EFF6FF' : '#FFFFFF',
                  }}
                >
                  <div
                    className="col-span-3 font-bold"
                    style={{
                      fontSize: '14px',
                      color: t.highlight ? '#1D4ED8' : '#0F172A',
                    }}
                  >
                    {t.name}
                  </div>
                  <div
                    className="col-span-7"
                    style={{
                      fontSize: '12.8px',
                      color: t.highlight ? '#1E3A8A' : '#334155',
                      fontWeight: t.highlight ? 600 : 400,
                      lineHeight: 1.38,
                    }}
                  >
                    {t.strength}
                  </div>
                  <div
                    className="col-span-2 text-right font-semibold"
                    style={{
                      fontSize: '11.5px',
                      color: t.highlight ? '#0284C7' : '#15803D',
                    }}
                  >
                    {t.dogRole}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p
            style={{
              marginTop: '14px',
              fontSize: '16.5px',
              fontWeight: 700,
              fontStyle: 'italic',
              color: '#5B687C',
            }}
          >
            Không cần gỡ bỏ công cụ sẵn có — DOmniGuard bổ sung lớp kiểm soát hành động AI
          </p>
        </div>

        {/* Right: Use Case Card */}
        <div className="col-span-5 h-full flex items-center">
          <PracticeUseCaseCard
            title="SO SÁNH TRỰC TIẾP TRIỂN KHAI THỰC TẾ"
            subtitle="Tiêu chí · Cách cũ · Với DOmniGuard"
            resultText="Kết quả: Phù hợp từ 1 VPS nhỏ đến cụm hàng trăm node"
            afterResultBullets={[
              'Không phải thay đổi control panel hosting đang chạy',
              'Không phụ thuộc BTF/eBPF để vận hành ổn định',
            ]}
          >
            <div className="space-y-3">
              {[
                { l: 'RAM trên VPS 2 GB', r: '→ ≤ 256 MB (Go tĩnh)' },
                { l: 'Mở cổng trên node đích', r: '→ 0 cổng (outbound mTLS)' },
                { l: 'Trao quyền AI Agent', r: '→ 5 lớp guardrail + duyệt' },
                { l: 'Chặn đồng bộ cả cụm', r: '→ Miễn dịch bầy đàn Hub' },
                { l: 'Hoàn tác khi ban nhầm', r: '→ 1 lệnh actions rollback' },
              ].map((row, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-start">
                  <div className="col-span-6" style={{ fontSize: '13.8px', color: '#334155' }}>
                    {row.l}
                  </div>
                  <div
                    className="col-span-6"
                    style={{ fontSize: '13.8px', fontWeight: 700, color: '#15803D' }}
                  >
                    {row.r}
                  </div>
                </div>
              ))}
            </div>
          </PracticeUseCaseCard>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * DOmniGuard Slide 15: Kết quả Đo được — Sau Triển khai DOmniGuard (13 / 14)
 */
export function DgSlide15MeasuredResults() {
  const metrics = [
    {
      value: '≤ 256 MB',
      title: 'RAM trần Agent',
      sub: '1 file Go tĩnh + SQLite WAL',
      topGradient: 'linear-gradient(90deg, #93C5FD 0%, #60A5FA 100%)',
      textGradient: 'linear-gradient(90deg, #67E8F9 0%, #1E40AF 100%)',
      borderColor: '#93C5FD',
    },
    {
      value: '48 Tools',
      title: 'Hệ sinh thái MCP',
      sub: '28 đọc & triage · 20 hành động',
      topGradient: 'linear-gradient(90deg, #38BDF8 0%, #1D4ED8 100%)',
      textGradient: 'linear-gradient(90deg, #38BDF8 0%, #1E3A8A 100%)',
      borderColor: '#7DD3FC',
    },
    {
      value: '5 Lớp',
      title: 'Kiểm soát AI an toàn',
      sub: 'Guardrail · Policy · Blast Radius · Duyệt',
      topGradient: 'linear-gradient(90deg, #0D9488 0%, #84CC16 100%)',
      textGradient: 'linear-gradient(90deg, #0D9488 0%, #84CC16 100%)',
      borderColor: '#6EE7B7',
    },
    {
      value: '0 Cổng mở',
      title: 'Kết nối Fleet Hub',
      sub: 'Agent gọi ra qua mTLS :9443',
      topGradient: 'linear-gradient(90deg, #93C5FD 0%, #60A5FA 100%)',
      textGradient: 'linear-gradient(90deg, #67E8F9 0%, #1E40AF 100%)',
      borderColor: '#93C5FD',
    },
    {
      value: 'Vài giây',
      title: 'Miễn dịch bầy đàn',
      sub: 'Chặn IP đồng bộ trên toàn cụm',
      topGradient: 'linear-gradient(90deg, #38BDF8 0%, #1D4ED8 100%)',
      textGradient: 'linear-gradient(90deg, #38BDF8 0%, #1E3A8A 100%)',
      borderColor: '#7DD3FC',
    },
    {
      value: '100% Audit',
      title: 'Hash Chain v2 & Rollback',
      sub: 'Ghi vết mọi lệnh · Hoàn tác tức thì',
      topGradient: 'linear-gradient(90deg, #0D9488 0%, #84CC16 100%)',
      textGradient: 'linear-gradient(90deg, #0D9488 0%, #84CC16 100%)',
      borderColor: '#6EE7B7',
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Kết quả & Thông số Vận hành — DOmniGuard"
      footerLeft="Công ty TNHH Công nghệ DSOFT · DOmniGuard · Tài liệu Giải pháp Kỹ thuật"
      footerRight="13 / 14"
    >
      <div className="grid grid-cols-3 gap-7 py-4 px-4">
        {metrics.map((m) => (
          <div
            key={m.title}
            className="rounded-2xl bg-white overflow-hidden flex flex-col items-center justify-center text-center px-6 py-10"
            style={{
              border: `1px solid ${m.borderColor}`,
              boxShadow: '0 6px 18px rgba(15, 23, 42, 0.04)',
              minHeight: '220px',
              position: 'relative',
            }}
          >
            <div
              className="absolute top-0 left-0 right-0"
              style={{ height: '10px', background: m.topGradient }}
            />
            <div
              className="tabular-nums"
              style={{
                fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                fontSize: '36px',
                fontWeight: 800,
                lineHeight: 1.2,
                background: m.textGradient,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: '#1D4ED8',
              }}
            >
              {m.value}
            </div>
            <div
              style={{
                fontSize: '18px',
                fontWeight: 800,
                color: '#1E293B',
                marginTop: '10px',
              }}
            >
              {m.title}
            </div>
            <div style={{ fontSize: '14.5px', color: '#64748B', marginTop: '4px' }}>{m.sub}</div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * DOmniGuard Slide 16: Closing — Summary, Next Steps & Contact (14 / 14)
 */
export function DgSlide16Closing() {
  const highlights = [
    {
      icon: '⚡',
      title: 'Siêu nhẹ ≤ 256 MB RAM',
      desc: '1 file Go tĩnh + SQLite WAL, chạy mượt VPS 1–2 GB',
    },
    {
      icon: '🛡️',
      title: 'AI điều tra có kiểm soát',
      desc: '48 tool MCP qua 5 lớp guardrail & phê duyệt Telegram',
    },
    {
      icon: '🔒',
      title: 'Zero Inbound Fleet mTLS',
      desc: 'Không mở cổng trên máy đích, Policy ký số Ed25519',
    },
    {
      icon: '🧬',
      title: 'Miễn dịch bầy đàn',
      desc: '1 node bị tấn công → chặn IP toàn cụm trong vài giây',
    },
    {
      icon: '🚨',
      title: 'Cô lập 4 lớp an toàn',
      desc: 'Giữ kênh cứu hộ, tự mở theo lease & Dead-man’s Switch',
    },
    {
      icon: '📜',
      title: 'Audit Hash v2 & Rollback',
      desc: 'Bằng chứng pháp y bất biến, hoàn tác 1 lệnh khi cần',
    },
  ];

  const nextSteps = [
    { icon: '⚡', label: 'Cài thử 1 lệnh trong 10 phút' },
    { icon: '👁️', label: 'Chạy Shadow Mode 7 ngày' },
    { icon: '🤖', label: 'Nối Vira AI & Fleet Hub' },
    { icon: '🚀', label: 'Triển khai cụm Production' },
  ];

  const rightPanel = (
    <div
      className="h-full flex flex-col justify-between px-7 py-9 text-white"
      style={{ width: '396px', backgroundColor: '#0A6277' }}
    >
      <div>
        <h2
          className="text-center"
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '24px',
            fontWeight: 800,
            letterSpacing: '0.01em',
          }}
        >
          Bước tiếp theo
        </h2>
        <div
          style={{
            height: '3px',
            backgroundColor: '#FFFFFF',
            marginTop: '16px',
            marginBottom: '22px',
          }}
        />

        <div className="space-y-4">
          {nextSteps.map((step) => (
            <div
              key={step.label}
              className="rounded-sm py-6 px-5 text-center flex items-center justify-center gap-2.5"
              style={{
                backgroundColor: '#127389',
                borderTop: '5px solid #F59E0B',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.14)',
              }}
            >
              <span style={{ fontSize: '18px' }} aria-hidden="true">
                {step.icon}
              </span>
              <span style={{ fontSize: '16.5px', fontWeight: 700, color: '#FFFFFF' }}>
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4">
        <div
          className="text-center mb-4"
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '19px',
            fontWeight: 800,
            letterSpacing: '0.04em',
          }}
        >
          ĐƠN VỊ PHÁT TRIỂN
        </div>
        <div className="space-y-3 pl-4" style={{ fontSize: '14.5px', color: '#E2F1F5' }}>
          <div className="flex items-center gap-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
              <path
                d="M4 20h16M6 20V7l6-3 6 3v13M10 11h4M10 15h4"
                stroke="#E2F1F5"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-semibold">Công ty TNHH Công nghệ DSOFT</span>
          </div>
          <div className="flex items-center gap-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
              <circle cx="12" cy="12" r="9" stroke="#E2F1F5" strokeWidth="1.7" />
              <ellipse cx="12" cy="12" rx="4" ry="9" stroke="#E2F1F5" strokeWidth="1.5" />
              <path d="M3.5 12h17M5.5 8h13M5.5 16h13" stroke="#E2F1F5" strokeWidth="1.4" />
            </svg>
            <span>domniguard-qna.pages.dev</span>
          </div>
          <div className="flex items-center gap-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
              <path
                d="M12 3 5 6.5v5.2c0 4.5 3 8.5 7 9.8 4-1.3 7-5.3 7-9.8V6.5L12 3Z"
                stroke="#E2F1F5"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
            <span>DOmniGuard · Linux Security &amp; MCP</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <SlideFrameDark brand="dsoft" rightPanel={rightPanel}>
      <div className="px-14 pb-8 pt-2">
        <h1
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '56px',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.07em',
            lineHeight: 1.08,
          }}
        >
          DOmniGuard
        </h1>
        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '30px',
            fontWeight: 800,
            letterSpacing: '0.04em',
            marginTop: '10px',
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 50%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          BẢO VỆ &amp; ĐIỀU HÀNH AN TOÀN MÁY CHỦ LINUX
        </h2>

        <div
          style={{
            height: '1px',
            background: 'linear-gradient(90deg, #38BDF8 0%, rgba(56,189,248,0.15) 100%)',
            marginTop: '24px',
            marginBottom: '26px',
            opacity: 0.6,
          }}
        />

        <div className="grid grid-cols-2 gap-5">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-sm px-5 py-4"
              style={{
                backgroundColor: 'rgba(26, 46, 86, 0.78)',
                borderTop: '5px solid #2AA6B9',
                boxShadow: '0 6px 16px rgba(0, 0, 0, 0.2)',
              }}
            >
              <div className="flex items-center gap-2.5">
                <span style={{ fontSize: '18px' }} aria-hidden="true">
                  {item.icon}
                </span>
                <span style={{ fontSize: '16px', fontWeight: 700, color: '#FFFFFF' }}>
                  {item.title}
                </span>
              </div>
              <div style={{ fontSize: '13.5px', color: '#CBD5E1', marginTop: '10px' }}>
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}
