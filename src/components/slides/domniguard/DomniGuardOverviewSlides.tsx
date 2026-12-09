import React from 'react';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

/**
 * DOmniGuard Slide 1: Cover
 */
export function DgSlide01Cover() {
  return (
    <SlideFrameDark brand="dsoft">
      <div className="flex flex-col items-center justify-center text-center px-12 -mt-6">
        <div className="mb-8 flex flex-col items-center">
          <span
            style={{
              fontSize: '18px',
              fontWeight: 500,
              color: '#56E0C4',
              letterSpacing: '0.08em',
            }}
          >
            Tài liệu Giải pháp Kỹ thuật
          </span>
          <div
            style={{
              width: '260px',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, #38BDF8, transparent)',
              marginTop: '10px',
              opacity: 0.7,
            }}
          />
        </div>

        <h1
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '64px',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.08em',
            lineHeight: 1.08,
          }}
        >
          DOmniGuard
        </h1>

        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '39px',
            fontWeight: 800,
            letterSpacing: '0.03em',
            lineHeight: 1.25,
            marginTop: '10px',
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 48%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          GIẢI PHÁP BẢO VỆ &amp; ĐIỀU HÀNH AN TOÀN MÁY CHỦ LINUX
        </h2>

        <div
          className="mt-7 space-y-1"
          style={{
            fontSize: '18px',
            color: '#CBD5E1',
            letterSpacing: '0.04em',
            lineHeight: 1.5,
          }}
        >
          <p>Một file Go tĩnh · AI Agent qua MCP có kiểm soát · Không mở cổng inbound</p>
          <p>Make in Vietnam</p>
        </div>

        <div className="mt-11 grid grid-cols-3 gap-12">
          <DgCoverFeatureCard
            label="≤ 256 MB RAM"
            icon={
              <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
                <rect x="9" y="12" width="30" height="10" rx="2" stroke="#6EE7B7" strokeWidth="2" />
                <rect x="9" y="26" width="30" height="10" rx="2" stroke="#6EE7B7" strokeWidth="2" />
                <circle cx="15" cy="17" r="1.6" fill="#6EE7B7" />
                <circle cx="15" cy="31" r="1.6" fill="#6EE7B7" />
                <path d="M21 17h12M21 31h12" stroke="#6EE7B7" strokeWidth="2" strokeLinecap="round" />
              </svg>
            }
          />
          <DgCoverFeatureCard
            label="48 MCP Tools"
            icon={
              <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
                <path
                  d="M24 8 11 14v10c0 8.5 5.4 15.2 13 17.5 7.6-2.3 13-9 13-17.5V14L24 8Z"
                  stroke="#6EE7B7"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="m18.5 24.2 3.8 3.8 7.5-8"
                  stroke="#6EE7B7"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
          />
          <DgCoverFeatureCard
            label="Zero Inbound Fleet"
            icon={
              <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="14" r="5" stroke="#6EE7B7" strokeWidth="2" />
                <circle cx="12" cy="34" r="4.5" stroke="#6EE7B7" strokeWidth="2" />
                <circle cx="36" cy="34" r="4.5" stroke="#6EE7B7" strokeWidth="2" />
                <path
                  d="M21 18.2 14.5 29.8M27 18.2 33.5 29.8M16.5 34h15"
                  stroke="#6EE7B7"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            }
          />
        </div>
      </div>
    </SlideFrameDark>
  );
}

function DgCoverFeatureCard({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <div
      className="relative rounded-xl overflow-hidden flex flex-col items-center justify-center"
      style={{
        width: '190px',
        height: '110px',
        background: 'rgba(13, 25, 50, 0.72)',
        border: '1px solid rgba(56, 189, 248, 0.45)',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
      }}
    >
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: '8px',
          background: 'linear-gradient(90deg, #34D399 0%, #38BDF8 50%, #3B82F6 100%)',
        }}
      />
      <div className="mt-2">{icon}</div>
      <span
        style={{
          marginTop: '6px',
          fontSize: '14px',
          fontWeight: 500,
          color: '#E2E8F0',
          letterSpacing: '0.02em',
        }}
      >
        {label}
      </span>
    </div>
  );
}

/**
 * DOmniGuard Slide 2: Bài toán & Bối cảnh (1 / 14)
 */
export function DgSlide02ProblemContext() {
  const columns = [
    {
      stage: 'GIÁM SÁT NẶNG NỀ',
      stageColor: '#2563EB',
      headerGradient: 'linear-gradient(90deg, #0284C7 0%, #091D4A 100%)',
      borderColor: '#3B82F6',
      bulletColor: '#2563EB',
      metric: '2 – 4 GB RAM',
      metricSub: 'cho SIEM / Agent truyền thống',
      bullets: [
        'Cài Wazuh/OpenSearch lên VPS 2 GB dễ cạn RAM trước khi phát hiện',
        'Fail2Ban chỉ chặn SSH theo log, bỏ lọt sửa file & tiến trình lạ',
        'Tín hiệu rời rạc, thiếu ngữ cảnh tiến trình, container & mạng',
      ],
    },
    {
      stage: 'AI THIẾU KIỂM SOÁT',
      stageColor: '#16A34A',
      headerGradient: 'linear-gradient(90deg, #0D9488 0%, #6AD05A 100%)',
      borderColor: '#4ADE80',
      bulletColor: '#16A34A',
      metric: 'Rủi ro cao',
      metricSub: 'khi trao quyền ghi trực tiếp',
      bullets: [
        'AI dễ ban nhầm IP quản trị, VPN hoặc kill nhầm tiến trình lõi',
        'Không có shadow dry-run và giới hạn blast radius theo giờ',
        'Thiếu bước con người phê duyệt & hoàn tác khi phản ứng sai',
      ],
    },
    {
      stage: 'QUẢN TRỊ ĐA MÁY',
      stageColor: '#EA580C',
      headerGradient: 'linear-gradient(90deg, #FBBF24 0%, #F97316 100%)',
      borderColor: '#FB923C',
      bulletColor: '#EA580C',
      metric: 'Phản ứng chậm',
      metricSub: 'mở cổng & thiếu liên kết cụm',
      bullets: [
        'Quản nhiều VPS thường phải mở cổng inbound hoặc dựng VPN riêng',
        'Một máy bị dò/tấn công, các node khác chưa tự chặn theo',
        'Khó cô lập máy nghi nhiễm mà không tự khóa quyền SSH quản trị',
      ],
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Bài toán & Bối cảnh Bảo vệ Máy chủ Linux"
      subtitle="Vận hành bảo mật máy chủ truyền thống: Quá nặng · Rời rạc · AI khó kiểm soát an toàn"
      footerLeft="Công ty TNHH Công nghệ DSOFT · DOmniGuard · Tài liệu Giải pháp Kỹ thuật"
      footerRight="1 / 14"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-3 gap-7 items-stretch">
          {columns.map((col) => (
            <div key={col.stage} className="flex flex-col">
              <div
                className="text-center mb-3"
                style={{
                  fontSize: '19px',
                  fontWeight: 800,
                  color: col.stageColor,
                  letterSpacing: '0.02em',
                }}
              >
                {col.stage}
              </div>

              <div
                className="flex-1 flex flex-col rounded-2xl overflow-hidden bg-white"
                style={{
                  border: `1px solid ${col.borderColor}`,
                  boxShadow: '0 6px 18px rgba(15, 23, 42, 0.05)',
                }}
              >
                <div
                  className="px-6 py-8 text-center text-white"
                  style={{ background: col.headerGradient }}
                >
                  <div
                    style={{
                      fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                      fontSize: '38px',
                      fontWeight: 800,
                      lineHeight: 1.15,
                    }}
                  >
                    {col.metric}
                  </div>
                  <div
                    style={{
                      fontSize: '17.5px',
                      fontWeight: 700,
                      marginTop: '10px',
                      opacity: 0.96,
                    }}
                  >
                    {col.metricSub}
                  </div>
                </div>

                <div
                  className="flex-1 px-7 py-6 bg-white -mt-3 rounded-t-2xl"
                  style={{ borderTop: `1px solid ${col.borderColor}40` }}
                >
                  <ul className="space-y-5">
                    {col.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-3.5">
                        <span
                          className="shrink-0 mt-2"
                          style={{
                            width: '7px',
                            height: '7px',
                            backgroundColor: col.bulletColor,
                            display: 'inline-block',
                          }}
                        />
                        <span style={{ fontSize: '15.5px', color: '#1E293B', lineHeight: 1.45 }}>
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className="text-center pt-4"
          style={{
            fontSize: '15.5px',
            color: '#B43B24',
            lineHeight: 1.4,
          }}
        >
          <span style={{ fontWeight: 800 }}>⚠ Yêu cầu cốt lõi: </span>
          <span style={{ fontWeight: 500 }}>
            Gộp phát hiện, điều tra AI qua MCP và hành động có kiểm soát vào 1 file Go tĩnh — máy
            nhỏ 1–2 GB RAM vẫn chạy mượt
          </span>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * DOmniGuard Slide 3: Kết quả kỳ vọng (2 / 14)
 */
export function DgSlide03ExpectedOutcomes() {
  const beforeRows = [
    {
      title: 'Hạ tầng giám sát: Cồng kềnh',
      desc: 'Cần Docker, OpenSearch/Elasticsearch và hàng GB RAM trên mỗi cụm',
    },
    {
      title: 'Điều tra sự cố: Chậm & thủ công',
      desc: 'SSH vào từng máy đọc log auth, kiểm tra ps, netstat và hash tệp',
    },
    {
      title: 'Phản ứng đa máy: Cô lập từng node',
      desc: 'Phải mở cổng inbound hoặc VPN; một máy bị đánh các máy khác chưa biết',
    },
    {
      title: 'Hành động tự động: Dễ quá tay',
      desc: 'Không có dry-run, thiếu phê duyệt và khó hoàn tác khi ban nhầm',
    },
  ];

  const afterRows = [
    {
      label: 'Tài nguyên:',
      value: '≤ 256 MB RAM',
      desc: '1 file Go tĩnh + SQLite WAL, cài bằng 1 lệnh trên mọi distro Linux',
    },
    {
      label: 'AI điều tra:',
      value: '48 MCP Tools',
      desc: '28 tool đọc/triage & 20 tool hành động qua 5 lớp kiểm soát chặt chẽ',
    },
    {
      label: 'Bảo vệ cụm:',
      value: 'Miễn dịch bầy đàn',
      desc: 'Agent gọi ra Hub qua mTLS (0 cổng mở), đồng bộ chặn IP trong vài giây',
    },
    {
      label: 'Kiểm soát:',
      value: 'Duyệt & Rollback',
      desc: 'Phê duyệt 1 chạm Telegram/CLI, audit Hash Chain v2 và hoàn tác tức thì',
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Kết quả kỳ vọng sau khi áp dụng DOmniGuard"
      subtitle="Từ giám sát nặng nề, rời rạc sang bảo vệ máy chủ siêu nhẹ và điều hành AI có kiểm soát"
      footerLeft="Công ty TNHH Công nghệ DSOFT · DOmniGuard · Tài liệu Giải pháp Kỹ thuật"
      footerRight="2 / 14"
    >
      <div className="grid grid-cols-12 gap-4 items-center px-6">
        <div className="col-span-5">
          <h2
            className="text-center mb-5"
            style={{ fontSize: '21px', fontWeight: 800, color: '#9A3412' }}
          >
            TRƯỚC — Thực trạng hiện nay
          </h2>
          <div className="space-y-4">
            {beforeRows.map((item, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl bg-white px-5 py-4 flex items-center gap-4 overflow-hidden"
                style={{
                  border: '1px solid #FECACA',
                  borderBottom: '6px solid #F06262',
                  boxShadow: '0 4px 12px rgba(239, 68, 68, 0.06)',
                }}
              >
                <div className="shrink-0">
                  <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="21" stroke="#DC2626" strokeWidth="1.8" />
                    <circle cx="24" cy="24" r="17" stroke="#DC2626" strokeWidth="1.2" />
                    <path
                      d="M24 14v11M24 31v1.5"
                      stroke="#DC2626"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div style={{ fontSize: '16.5px', fontWeight: 800, color: '#0F172A' }}>
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: '13.5px',
                      fontStyle: 'italic',
                      color: '#475569',
                      marginTop: '3px',
                      lineHeight: 1.35,
                    }}
                  >
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-2 flex items-center justify-center pt-10">
          <svg width="78" height="72" viewBox="0 0 80 72" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="dg-arrow-grad" x1="0" y1="0" x2="80" y2="72" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1D4ED8" />
                <stop offset="100%" stopColor="#0891B2" />
              </linearGradient>
            </defs>
            <path d="M12 10L38 36L12 62H27L53 36L27 10H12Z" fill="url(#dg-arrow-grad)" />
            <path d="M36 10L62 36L36 62H51L77 36L51 10H36Z" fill="url(#dg-arrow-grad)" />
          </svg>
        </div>

        <div className="col-span-5">
          <h2
            className="text-center mb-5"
            style={{ fontSize: '21px', fontWeight: 800, color: '#1E3A8A' }}
          >
            SAU — Với DOmniGuard
          </h2>
          <div className="space-y-4">
            {afterRows.map((item, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl px-4 py-3.5 flex items-center gap-4 text-white"
                style={{
                  background: 'linear-gradient(90deg, #1E40AF 0%, #2563EB 58%, #3B82F6 100%)',
                  boxShadow: '0 8px 18px -4px rgba(37, 99, 235, 0.38)',
                  borderBottom: '5px solid #93C5FD',
                }}
              >
                <div
                  className="shrink-0 flex items-center justify-center rounded-xl"
                  style={{
                    width: '54px',
                    height: '54px',
                    background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
                    boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.35), 0 4px 10px rgba(15,23,42,0.2)',
                  }}
                >
                  <svg width="26" height="32" viewBox="0 0 24 30" fill="none">
                    <path d="M14.5 1L3 16.5h8.2L9.5 29 21 13.5h-8.2L14.5 1Z" fill="#FFFFFF" />
                  </svg>
                </div>

                <div className="w-[162px] shrink-0">
                  <div style={{ fontSize: '13.5px', color: '#DBEAFE', fontWeight: 500 }}>
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: '18.5px',
                      fontWeight: 800,
                      color: '#FFFFFF',
                      lineHeight: 1.2,
                      marginTop: '2px',
                    }}
                  >
                    {item.value}
                  </div>
                </div>

                <div
                  className="flex-1 min-w-0"
                  style={{
                    fontSize: '13px',
                    fontStyle: 'italic',
                    color: '#EFF6FF',
                    lineHeight: 1.38,
                  }}
                >
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * DOmniGuard Slide 4: Tóm tắt Giải pháp (3 / 14)
 */
export function DgSlide04SolutionSummary() {
  const kpis = [
    {
      num: '1',
      lines: ['File chạy Go tĩnh', 'SQLite WAL, không phụ thuộc'],
    },
    {
      num: '48',
      lines: ['Công cụ AI qua MCP', '28 đọc & triage · 20 hành động'],
    },
    {
      num: '5',
      lines: ['Lớp kiểm soát hành động', '& 5 backend Firewall Linux'],
    },
    {
      num: '256 MB',
      lines: ['RAM trần cho Agent', 'Fleet Hub 512 MB (systemd)'],
    },
  ];

  const chips = [
    'Cài đặt 1 lệnh duy nhất',
    'AI Agent qua MCP / Vira',
    'Fleet Hub mTLS · 0 cổng mở',
    'Audit Hash v2 + Rollback',
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Tóm tắt Giải pháp DOmniGuard"
      subtitle="Phát hiện bất thường · Cấp ngữ cảnh cho AI · Thực thi có kiểm soát — gói gọn trong một binary"
      footerLeft="Công ty TNHH Công nghệ DSOFT · DOmniGuard · Tài liệu Giải pháp Kỹ thuật"
      footerRight="3 / 14"
    >
      <div className="flex flex-col justify-between h-full py-2">
        <div className="grid grid-cols-4 gap-4">
          {kpis.map((k) => (
            <div
              key={k.num}
              className="rounded-xl bg-white overflow-hidden flex flex-col items-center justify-center text-center px-4 py-8"
              style={{
                border: '1px solid #FDBA74',
                borderTop: '9px solid #F97316',
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
                minHeight: '198px',
              }}
            >
              <div
                className="tabular-nums"
                style={{
                  fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                  fontSize: k.num.length > 3 ? '46px' : '60px',
                  fontWeight: 800,
                  color: '#EA7A1C',
                  lineHeight: 1.08,
                }}
              >
                {k.num}
              </div>
              <div
                className="mt-4"
                style={{
                  fontSize: '17px',
                  fontWeight: 600,
                  color: '#0F172A',
                  lineHeight: 1.4,
                }}
              >
                {k.lines.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          className="relative rounded-2xl overflow-hidden px-12 py-7"
          style={{
            backgroundColor: '#F3F6FA',
            border: '1px solid #60A5FA',
          }}
        >
          <div
            className="absolute left-0 top-0 bottom-0"
            style={{
              width: '10px',
              background: 'linear-gradient(180deg, #1E40AF 0%, #0EA5E9 60%, #67E8F9 100%)',
            }}
          />
          <h3
            style={{
              fontSize: '19px',
              fontWeight: 800,
              color: '#0284C7',
              marginBottom: '12px',
            }}
          >
            Khác biệt cốt lõi
          </h3>
          <ul className="space-y-3 pl-5">
            <li className="list-disc" style={{ fontSize: '16px', color: '#0F172A' }}>
              DOmniGuard không thay thế SIEM hay tường lửa mà đảm nhiệm lớp quyết định ở giữa: phát
              hiện bất thường, đưa đủ ngữ cảnh cho AI, và chỉ cho hành động sau 5 lớp kiểm soát
              (guardrail cứng, policy, dry-run, blast radius, người duyệt).
            </li>
            <li className="list-disc" style={{ fontSize: '16px', color: '#0F172A' }}>
              Chạy song song mượt mà với Fail2Ban, CrowdSec, Wazuh, Falco hay Osquery mà không xung
              đột; hỗ trợ linux-x64 &amp; linux-arm64.
            </li>
          </ul>
        </div>

        <div className="flex items-center justify-center gap-4 pb-2">
          {chips.map((label) => (
            <div
              key={label}
              className="rounded-lg px-5 py-3 text-center"
              style={{
                backgroundColor: '#BCE0FD',
                border: '1px solid #3B82F6',
                color: '#1D4ED8',
                fontSize: '15px',
                fontWeight: 600,
                minWidth: '215px',
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * DOmniGuard Slide 5: Kiến trúc Giải pháp Phân lớp (4 / 14)
 */
export function DgSlide05LayeredArchitecture() {
  const layers = [
    {
      num: '01',
      title: 'LỚP 1 · CẢM BIẾN & PHÁT HIỆN THỜI GIAN THỰC (AGENT)',
      desc: 'Theo dõi SSH, Web flood/scan, FIM tệp hệ thống, Process/Lineage 15 phút, Reverse Shell, DNS/DGA, Persistence, Container & 26 tiêu chí CIS Level 1',
      sleeveBg: '#12265E',
      titleColor: '#12265E',
      tagBg: '#12265E',
      tagText: '#FFFFFF',
      tags: ['1 binary Go tĩnh · ≤ 256 MB RAM', 'SQLite WAL & Dedup 60s cục bộ'],
    },
    {
      num: '02',
      title: 'LỚP 2 · MÁY CHỦ MCP & 5 LỚP KIỂM SOÁT HÀNH ĐỘNG',
      desc: '48 tool MCP (28 đọc & triage, 20 hành động) · Policy 3 tầng (allow / auto / approval) · Guardrail 2 lớp · Shadow dry-run · Blast radius · Rollback tức thì',
      sleeveBg: '#3D64A3',
      titleColor: '#1E3A8A',
      tagBg: '#3D64A3',
      tagText: '#FFFFFF',
      tags: ['4 transport: HTTP, SSE, Socket, stdio', 'Fail-closed · Audit Hash Chain v2'],
    },
    {
      num: '03',
      title: 'LỚP 3 · ĐIỀU PHỐI ĐA MÁY (FLEET HUB :9443)',
      desc: 'Quản trị tập trung nhiều Agent qua mTLS (không mở cổng inbound) · Miễn dịch bầy đàn · Phân phối Policy Bundle ký Ed25519 · CVE Intelligence & Vá ảo',
      sleeveBg: '#46A5DE',
      titleColor: '#0284C7',
      tagBg: '#46A5DE',
      tagText: '#FFFFFF',
      tags: ['Proxy MCP xuyên Fleet (host_id)', 'Web UI /ui · Prometheus · Grafana'],
    },
    {
      num: '04',
      title: 'LỚP 4 · KẾT NỐI AI AGENT, CẢNH BÁO & PHÊ DUYỆT',
      desc: 'Tích hợp Vira AI Agent (OAuth device flow) · Bot Telegram duyệt/từ chối/cô lập mạng · Webhook ký HMAC · Báo cáo 24h & xuất CSV/JSON an toàn',
      sleeveBg: '#BCC5D8',
      titleColor: '#1E293B',
      tagBg: '#BCC5D8',
      tagText: '#FFFFFF',
      tags: ['5 Firewall: ufw, firewalld, nftables...', 'Hỗ trợ x86_64 & ARM64'],
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Kiến trúc Giải pháp Phân lớp DOmniGuard"
      subtitle="Thiết kế 4 lớp siêu nhẹ — Từ cảm biến máy chủ đến điều phối Fleet Hub & AI Agent có kiểm soát"
      footerLeft="Công ty TNHH Công nghệ DSOFT · DOmniGuard · Tài liệu Giải pháp Kỹ thuật"
      footerRight="4 / 14"
    >
      <div className="flex flex-col justify-between h-full py-1 px-8">
        <div className="space-y-4">
          {layers.map((layer) => (
            <div
              key={layer.num}
              className="relative rounded-2xl overflow-hidden flex items-stretch"
              style={{
                backgroundColor: layer.sleeveBg,
                padding: '10px 0 0 14px',
                boxShadow: '0 6px 18px rgba(15, 23, 42, 0.08)',
              }}
            >
              <div
                className="shrink-0 flex flex-col items-center justify-between py-2 pr-3"
                style={{ width: '66px' }}
              >
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 3 4 7v5c0 4.7 3.2 8.7 8 9.8 4.8-1.1 8-5.1 8-9.8V7l-8-4Z"
                      stroke="#334155"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span
                  className="tabular-nums"
                  style={{
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    fontSize: '26px',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    lineHeight: 1,
                    marginBottom: '4px',
                  }}
                >
                  {layer.num}
                </span>
              </div>

              <div className="flex-1 bg-white rounded-tl-xl rounded-br-2xl px-6 py-3.5 flex items-center justify-between gap-6">
                <div className="min-w-0 flex-1">
                  <h3
                    style={{
                      fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                      fontSize: '17.5px',
                      fontWeight: 800,
                      color: layer.titleColor,
                      lineHeight: 1.25,
                    }}
                  >
                    {layer.title}
                  </h3>
                  <p
                    className="mt-1.5 flex items-start gap-2"
                    style={{ fontSize: '14px', color: '#334155', lineHeight: 1.45 }}
                  >
                    <span className="font-bold">•</span>
                    <span>{layer.desc}</span>
                  </p>
                </div>

                <div className="shrink-0 flex flex-col gap-2" style={{ width: '280px' }}>
                  {layer.tags.map((tag, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg px-3.5 py-2 text-center"
                      style={{
                        backgroundColor: layer.tagBg,
                        color: layer.tagText,
                        fontSize: '13px',
                        fontWeight: 600,
                        lineHeight: 1.2,
                      }}
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className="text-center pt-2"
          style={{ fontSize: '15.5px', fontWeight: 600, color: '#B43B24' }}
        >
          💡 Tự nhận diện 5 backend tường lửa (ufw, firewalld, nftables, ipset, iptables) · Fallback
          an toàn không phụ thuộc kernel eBPF
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * DOmniGuard Slide 6: Bản đồ Chức năng theo Vòng đời Bảo vệ (5 / 14)
 */
export function DgSlide06FeatureMap() {
  const columns = [
    {
      stage: 'PHÁT HIỆN & GIÁM SÁT',
      pillGradient: 'linear-gradient(90deg, #38BDF8 0%, #1D4ED8 100%)',
      checkColor: '#2563EB',
      items: [
        { title: 'SSH & Web Attack', desc: 'Brute force, user spray, root login, web flood & scan' },
        { title: 'FIM Toàn vẹn tệp tin', desc: '/etc/passwd, shadow, sudoers, webshell & binary' },
        { title: 'Tiến trình & Reverse Shell', desc: 'Phát hiện miner, reverse shell, Process Lineage 15p' },
        { title: 'Mạng & DNS / DGA C2', desc: 'Outbound xấu, feed threat-intel & tên miền DGA' },
        { title: 'Persistence & 26 CIS L1', desc: 'Cron, SSH keys, systemd, SUID & điểm bảo mật' },
      ],
    },
    {
      stage: 'ĐIỀU TRA & KIỂM SOÁT AI',
      pillGradient: 'linear-gradient(90deg, #0D9488 0%, #6AD05A 100%)',
      checkColor: '#16A34A',
      items: [
        { title: '28 MCP Tool đọc & triage', desc: 'Metrics, tiến trình, log, hash, Hosting & Container' },
        { title: 'Policy 3 tầng Fail-Closed', desc: 'always_allow · auto_execute · require_approval' },
        { title: 'Guardrail cứng 2 lớp', desc: 'Bảo vệ admin_ips, denylist .env/.key, chặn quá tay' },
        { title: 'Shadow Mode (dry_run)', desc: 'Chạy thử 3–7 ngày, tinh chỉnh ngưỡng trước khi chặn' },
        { title: 'Phê duyệt Telegram / CLI', desc: 'Gộp thẻ trùng tự động, duyệt 1 chạm kèm ngữ cảnh AI' },
        { title: 'Kết nối Vira AI Agent', desc: 'OAuth device flow, tự cấp webhook & nhắc khi mất kết nối' },
      ],
    },
    {
      stage: 'ỨNG PHÓ & HẬU KIỂM',
      pillGradient: 'linear-gradient(90deg, #FCD34D 0%, #F97316 100%)',
      checkColor: '#EA580C',
      items: [
        { title: '20 Tool hành động & Rollback', desc: 'Ban IP, quarantine, khóa user, pause container, hoàn tác' },
        { title: 'Cô lập mạng 4 lớp an toàn', desc: 'Giữ kênh cứu hộ, lease tự mở & Dead-man’s Switch' },
        { title: 'Miễn dịch bầy đàn Fleet', desc: '1 node bị đánh → Hub chặn IP toàn cụm trong vài giây' },
        { title: 'CVE Intel & Vá ảo Ed25519', desc: 'CISA KEV + OSV + EPSS, đẩy rule ký số xuống từng node' },
        { title: 'Audit Hash v2 & Báo cáo', desc: 'Chuỗi băm bất biến, xuất báo cáo 24h CSV/JSON' },
      ],
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Bản đồ Chức năng theo Vòng đời Bảo vệ Máy chủ"
      subtitle="Phủ trọn chuỗi Phát hiện → AI Điều tra có kiểm soát → Ứng phó & Pháp y"
      footerLeft="Công ty TNHH Công nghệ DSOFT · DOmniGuard · Tài liệu Giải pháp Kỹ thuật"
      footerRight="5 / 14"
    >
      <div className="grid grid-cols-3 gap-8 items-stretch h-full pt-6 pb-2">
        {columns.map((col) => (
          <div
            key={col.stage}
            className="relative rounded-2xl px-6 pt-12 pb-6 flex flex-col"
            style={{
              border: '1.5px solid #94A3B8',
              backgroundColor: '#F8FAFC',
            }}
          >
            <div
              className="absolute left-1/2 -translate-x-1/2 -top-6 rounded-full px-7 py-3 text-white text-center shadow-lg whitespace-nowrap"
              style={{
                background: col.pillGradient,
                fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                fontSize: '17px',
                fontWeight: 800,
                letterSpacing: '0.02em',
                minWidth: '270px',
              }}
            >
              {col.stage}
            </div>

            <div className="space-y-4 my-auto">
              {col.items.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  <div
                    className="shrink-0 mt-0.5 rounded-full flex items-center justify-center"
                    style={{
                      width: '28px',
                      height: '28px',
                      border: `1.5px solid ${col.checkColor}`,
                      padding: '2px',
                    }}
                  >
                    <div
                      className="w-full h-full rounded-full flex items-center justify-center"
                      style={{ backgroundColor: col.checkColor }}
                    >
                      <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M3 7.2L5.8 10L11 4.2"
                          stroke="#FFFFFF"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div
                      style={{
                        fontSize: '15px',
                        fontWeight: 700,
                        color: '#0F172A',
                        lineHeight: 1.25,
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontSize: '13px',
                        color: '#64748B',
                        marginTop: '2px',
                        lineHeight: 1.35,
                      }}
                    >
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}
