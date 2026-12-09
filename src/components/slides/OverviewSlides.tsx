import React from 'react';
import { SlideFrameDark, SlideFrameLight } from './SlidePrimitives';

/**
 * Slide 1: Cover — LANCS PMS Giải pháp Hệ thống Phòng họp Không giấy
 */
export function Slide01Cover() {
  return (
    <SlideFrameDark>
      <div className="flex flex-col items-center justify-center text-center px-12 -mt-6">
        {/* Top Kicker */}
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

        {/* Main Title */}
        <h1
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '64px',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.12em',
            lineHeight: 1.08,
          }}
        >
          LANCS PMS
        </h1>

        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '43px',
            fontWeight: 800,
            letterSpacing: '0.04em',
            lineHeight: 1.25,
            marginTop: '10px',
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 48%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          GIẢI PHÁP HỆ THỐNG PHÒNG HỌP KHÔNG GIẤY
        </h2>

        {/* Subtitle */}
        <div
          className="mt-7 space-y-1"
          style={{
            fontSize: '18px',
            color: '#CBD5E1',
            letterSpacing: '0.04em',
            lineHeight: 1.5,
          }}
        >
          <p>Toàn bộ dịch vụ chạy trên hạ tầng nội bộ</p>
          <p>Make in Vietnam</p>
        </div>

        {/* 3 Feature Cards */}
        <div className="mt-11 grid grid-cols-3 gap-12">
          {/* Card 1: On-Premise */}
          <CoverFeatureCard
            label="On-Premise"
            icon={
              <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
                <path
                  d="M17.5 18.5h13a5.5 5.5 0 0 0 .8-10.94A7.5 7.5 0 0 0 16.9 9.5a4.5 4.5 0 0 0 .6 9Z"
                  stroke="#6EE7B7"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M21 15a3.5 3.5 0 0 1 6 0M22.5 17a1.7 1.7 0 0 1 3 0" stroke="#6EE7B7" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M24 19v6M14 25h20M14 25v4M34 25v4" stroke="#6EE7B7" strokeWidth="2" strokeLinecap="round" />
                <rect x="8" y="29" width="13" height="10" rx="1.5" stroke="#6EE7B7" strokeWidth="1.9" />
                <path d="M11 36v-2M14.5 36v-4M18 36v-3M12 41.5h5" stroke="#6EE7B7" strokeWidth="1.8" strokeLinecap="round" />
                <rect x="26.5" y="29" width="13.5" height="5" rx="1.2" stroke="#6EE7B7" strokeWidth="1.9" />
                <rect x="26.5" y="36" width="13.5" height="5" rx="1.2" stroke="#6EE7B7" strokeWidth="1.9" />
                <circle cx="30" cy="31.5" r="1" fill="#6EE7B7" />
                <circle cx="30" cy="38.5" r="1" fill="#6EE7B7" />
                <path d="M33.5 31.5h4M33.5 38.5h4" stroke="#6EE7B7" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            }
          />

          {/* Card 2: Air-Gapped Ready */}
          <CoverFeatureCard
            label="Air-Gapped Ready"
            icon={
              <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
                <path
                  d="M23 9 10 15.5v15L23 37l7-3.5"
                  stroke="#6EE7B7"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M23 9l13 6.5v9M10 15.5 23 22l13-6.5M23 22v15M16.5 12.2l13 6.5"
                  stroke="#6EE7B7"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="34.5" cy="33" r="6.5" fill="#0C1427" stroke="#6EE7B7" strokeWidth="2" />
                <path
                  d="m31.7 33 2 2 3.8-4"
                  stroke="#6EE7B7"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
          />

          {/* Card 3: AI Nội bộ */}
          <CoverFeatureCard
            label="AI Nội bộ"
            icon={
              <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
                <path
                  d="M36 22v10a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4h10"
                  stroke="#6EE7B7"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M17.5 30.5 21.3 19h2.2l3.8 11.5M18.8 27h7.2M30.5 19v11.5"
                  stroke="#6EE7B7"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M35 8.5c.6 3.7 2.3 5.4 6 6-3.7.6-5.4 2.3-6 6-.6-3.7-2.3-5.4-6-6 3.7-.6 5.4-2.3 6-6Z"
                  stroke="#6EE7B7"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
              </svg>
            }
          />
        </div>
      </div>
    </SlideFrameDark>
  );
}

function CoverFeatureCard({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <div
      className="relative rounded-xl overflow-hidden flex flex-col items-center justify-center"
      style={{
        width: '180px',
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
 * Slide 2: Bài toán & Bối cảnh (1 / 10)
 */
export function Slide02ProblemContext() {
  const columns = [
    {
      stage: 'TRƯỚC HỌP',
      stageColor: '#2563EB',
      headerGradient: 'linear-gradient(90deg, #0284C7 0%, #091D4A 100%)',
      borderColor: '#3B82F6',
      bulletColor: '#2563EB',
      metric: '30 – 60 phút',
      metricSub: 'chuẩn bị mỗi cuộc họp',
      bullets: [
        'Email mời + in tài liệu thủ công',
        'Không kiểm soát phiên bản tài liệu',
        'Tài liệu mật phát bản giấy - không truy vết',
      ],
    },
    {
      stage: 'TRONG HỌP',
      stageColor: '#16A34A',
      headerGradient: 'linear-gradient(90deg, #0D9488 0%, #6AD05A 100%)',
      borderColor: '#4ADE80',
      bulletColor: '#16A34A',
      metric: 'Thư ký bị',
      metricSub: '"khóa" vào ghi chép',
      bullets: [
        'Ghi chép tay + ghi âm điện thoại cá nhân',
        'Ghi âm phân tán, không chuẩn lưu trữ',
        'Nguy cơ rò rỉ thông tin phiên họp',
      ],
    },
    {
      stage: 'SAU HỌP',
      stageColor: '#EA580C',
      headerGradient: 'linear-gradient(90deg, #FBBF24 0%, #F97316 100%)',
      borderColor: '#FB923C',
      bulletColor: '#EA580C',
      metric: '2 – 4 giờ',
      metricSub: 'soạn biên bản/cuộc họp',
      bullets: [
        'Soạn từ ghi chép → email duyệt → in ký',
        'Việc giao qua miệng, không theo dõi được',
        'Biên bản phân tán, không audit trail',
      ],
    },
  ];

  return (
    <SlideFrameLight
      title="Bài toán & Bối cảnh"
      subtitle="Quy trình họp truyền thống: Tốn kém · Kém an toàn · Không kiểm soát được"
      footerRight="1 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-3 gap-7 items-stretch">
          {columns.map((col) => (
            <div key={col.stage} className="flex flex-col">
              <div
                className="text-center mb-3"
                style={{
                  fontSize: '20px',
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
                {/* Colored Gradient Header */}
                <div
                  className="px-6 py-9 text-center text-white"
                  style={{ background: col.headerGradient }}
                >
                  <div
                    style={{
                      fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                      fontSize: '42px',
                      fontWeight: 800,
                      lineHeight: 1.15,
                    }}
                  >
                    {col.metric}
                  </div>
                  <div
                    style={{
                      fontSize: '18.5px',
                      fontWeight: 700,
                      marginTop: '10px',
                      opacity: 0.96,
                    }}
                  >
                    {col.metricSub}
                  </div>
                </div>

                {/* White Lower Card */}
                <div
                  className="flex-1 px-7 py-7 bg-white -mt-3 rounded-t-2xl"
                  style={{ borderTop: `1px solid ${col.borderColor}40` }}
                >
                  <ul className="space-y-6">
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
                        <span style={{ fontSize: '16.5px', color: '#1E293B', lineHeight: 1.45 }}>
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

        {/* Bottom Warning Line */}
        <div
          className="text-center pt-4"
          style={{
            fontSize: '16px',
            color: '#B43B24',
            lineHeight: 1.4,
          }}
        >
          <span style={{ fontWeight: 800 }}>⚠ Yêu cầu đặc thù: </span>
          <span style={{ fontWeight: 500 }}>
            Bảo mật chủ quyền dữ liệu · Giá trị pháp lý biên bản · Vận hành kể cả khi mất Internet
            (air-gapped)
          </span>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 3: Kết quả kỳ vọng sau khi áp dụng LANCS PMS (2 / 10)
 */
export function Slide03ExpectedOutcomes() {
  const beforeRows = [
    {
      title: 'Biên bản: 2–4 giờ',
      desc: 'Soạn thủ công, phụ thuộc nhiều vào người ghi chép',
    },
    {
      title: 'Tài liệu mật: Khó truy vết',
      desc: 'Không xác định được ai đã xem, tải hoặc chia sẻ',
    },
    {
      title: 'Giao việc: Rời rạc, khó kiểm soát',
      desc: 'Trao đổi qua miệng hoặc email, thiếu đầu mối theo dõi',
    },
    {
      title: 'Dữ liệu: Phụ thuộc cloud nước ngoài',
      desc: 'Khó kiểm soát vị trí lưu trữ và mức độ tách biệt',
    },
  ];

  const afterRows = [
    {
      label: 'Biên bản:',
      value: '~15 phút',
      desc: 'AI hỗ trợ tổng hợp · Người phụ trách rà soát, xác nhận',
    },
    {
      label: 'Truy vết tài liệu:',
      value: 'Đầy đủ, tức thời',
      desc: 'Watermark động và audit log cho từng lượt xem, tải',
    },
    {
      label: 'Giao việc:',
      value: 'Rõ người, rõ việc',
      desc: 'Gắn người phụ trách cụ thể, theo dõi tiến độ và trạng thái xử lý',
    },
    {
      label: 'Dữ liệu:',
      value: '100% nội bộ',
      desc: 'Triển khai trên hạ tầng on-premise, hỗ trợ mô hình air-gapped',
    },
  ];

  return (
    <SlideFrameLight
      title="Kết quả kỳ vọng sau khi áp dụng LANCS PMS"
      subtitle="Chuyển đổi từ quy trình thủ công sang nền tảng số hóa hoàn toàn"
      footerRight="2 / 10"
    >
      <div className="grid grid-cols-12 gap-4 items-center px-6">
        {/* Left: BEFORE */}
        <div className="col-span-5">
          <h2
            className="text-center mb-5"
            style={{
              fontSize: '21px',
              fontWeight: 800,
              color: '#9A3412',
            }}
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
                {/* Red Clock Outline Icon */}
                <div className="shrink-0">
                  <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="21" stroke="#DC2626" strokeWidth="1.8" />
                    <circle cx="24" cy="24" r="17" stroke="#DC2626" strokeWidth="1.2" />
                    <path
                      d="M24 12v12l7.5 6.5"
                      stroke="#DC2626"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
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

        {/* Center: Double Chevron Arrow */}
        <div className="col-span-2 flex items-center justify-center pt-10">
          <svg width="78" height="72" viewBox="0 0 80 72" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="arrow-grad" x1="0" y1="0" x2="80" y2="72" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1D4ED8" />
                <stop offset="100%" stopColor="#0891B2" />
              </linearGradient>
            </defs>
            <path d="M12 10L38 36L12 62H27L53 36L27 10H12Z" fill="url(#arrow-grad)" />
            <path d="M36 10L62 36L36 62H51L77 36L51 10H36Z" fill="url(#arrow-grad)" />
          </svg>
        </div>

        {/* Right: AFTER */}
        <div className="col-span-5">
          <h2
            className="text-center mb-5"
            style={{
              fontSize: '21px',
              fontWeight: 800,
              color: '#1E3A8A',
            }}
          >
            SAU — Với LANCS PMS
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
                {/* Glowing Blue Lightning Square */}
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

                <div className="w-[155px] shrink-0">
                  <div style={{ fontSize: '13.5px', color: '#DBEAFE', fontWeight: 500 }}>
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: '19px',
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
 * Slide 4: Tóm tắt Giải pháp (3 / 10)
 */
export function Slide04SolutionSummary() {
  const kpis = [
    {
      num: '12',
      lines: ['Phân hệ nền tảng', 'lõi hội nghị'],
    },
    {
      num: '4',
      lines: ['Phân hệ mở rộng', 'Họp video · AI · Công việc'],
    },
    {
      num: '7',
      lines: ['Tuân thủ 7 trụ cột khung', 'kiến trúc Zero Trust'],
    },
    {
      num: '100%',
      lines: ['Dữ liệu & xử lý', 'nội bộ / Air-gapped'],
    },
  ];

  const chips = [
    'Cuộc họp nội bộ',
    'AI bóc băng tiếng Việt',
    'Kho tài liệu + Watermark',
    'SSO (OIDC/Keycloak)',
  ];

  return (
    <SlideFrameLight
      title="Tóm tắt Giải pháp"
      subtitle="Số hóa toàn bộ vòng đời cuộc họp — 100% nội bộ, không phụ thuộc cloud ngoài"
      footerRight="3 / 10"
    >
      <div className="flex flex-col justify-between h-full py-2">
        {/* 4 KPI Cards */}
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
                  fontSize: '60px',
                  fontWeight: 800,
                  color: '#EA7A1C',
                  lineHeight: 1.05,
                }}
              >
                {k.num}
              </div>
              <div
                className="mt-4"
                style={{
                  fontSize: '18px',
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

        {/* Core Differentiator Box */}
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
            <li className="list-disc" style={{ fontSize: '16.5px', color: '#0F172A' }}>
              Mọi dịch vụ - kể cả AI (bóc băng, tóm tắt biên bản) - đều chạy trên hạ tầng nội bộ của
              đơn vị.
            </li>
            <li className="list-disc" style={{ fontSize: '16.5px', color: '#0F172A' }}>
              Âm thanh cuộc họp, tài liệu mật, dữ liệu biểu quyết luôn đảm bảo liên tục trên hệ
              thống, không phụ thuộc Internet.
            </li>
          </ul>
        </div>

        {/* Bottom 4 Feature Blocks */}
        <div className="flex items-center justify-center gap-4 pb-2">
          {chips.map((label) => (
            <div
              key={label}
              className="rounded-lg px-5 py-3 text-center"
              style={{
                backgroundColor: '#BCE0FD',
                border: '1px solid #3B82F6',
                color: '#1D4ED8',
                fontSize: '15.5px',
                fontWeight: 600,
                minWidth: '190px',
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
 * Slide 5: Kiến trúc Giải pháp Phân lớp (4 / 10)
 */
export function Slide05LayeredArchitecture() {
  const layers = [
    {
      num: '01',
      title: 'LỚP 1 · GIAO DIỆN',
      desc: 'Ứng dụng web cuộc họp · Real-time PWA · Một giao diện duy nhất cho Chủ tọa, Thư ký, Đại biểu · Không tải lại trang',
      sleeveBg: '#12265E',
      titleColor: '#12265E',
      tagBg: '#12265E',
      tagText: '#FFFFFF',
      tags: ['Responsive / đa thiết bị', 'Cập nhật thời gian thực (streaming bền)'],
    },
    {
      num: '02',
      title: 'LỚP 2 · NGHIỆP VỤ',
      desc: 'Dịch vụ nghị trường · Dịch vụ điều hành cuộc họp + Cổng tích hợp nội bộ (Meeting Gateway) · CSDL ACID · Hàng đợi & cache in-memory',
      sleeveBg: '#3D64A3',
      titleColor: '#1E3A8A',
      tagBg: '#3D64A3',
      tagText: '#FFFFFF',
      tags: ['Retry / circuit-breaker', 'Nhật ký kiểm toán tập trung'],
    },
    {
      num: '03',
      title: 'LỚP 3 · AI & TÍCH HỢP',
      desc: 'Bóc băng AI (STT + diarization) · Tóm tắt biên bản LLM · LANCS Drive',
      sleeveBg: '#46A5DE',
      titleColor: '#0284C7',
      tagBg: '#46A5DE',
      tagText: '#FFFFFF',
      tags: ['GPU nội bộ — air-gapped', 'OIDC/IAM'],
    },
    {
      num: '04',
      title: 'NỀN TẢNG · BẢO MẬT theo kiến trúc Zero Trust',
      desc: 'SSO định danh tập trung · TLS 1.3 / mTLS giữa dịch vụ · VLAN phân vùng mạng · MFA · Air-gapped - Mã hoá bảo mật',
      sleeveBg: '#BCC5D8',
      titleColor: '#1E293B',
      tagBg: '#BCC5D8',
      tagText: '#FFFFFF',
      tags: ['Docker Compose (đa host)', 'Container hóa toàn bộ · Stateless services'],
    },
  ];

  return (
    <SlideFrameLight
      title="Kiến trúc Giải pháp Phân lớp"
      subtitle="Toàn bộ dịch vụ trong mạng nội bộ — Meeting Gateway điều phối & audit tập trung"
      footerRight="4 / 10"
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
              {/* Left Number Block */}
              <div
                className="shrink-0 flex flex-col items-center justify-between py-2 pr-3"
                style={{ width: '66px' }}
              >
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 10V6a1 1 0 0 1 1-1h4a2 2 0 1 1 4 0h4a1 1 0 0 1 1 1v4a2 2 0 1 1 0 4v4a1 1 0 0 1-1 1h-4a2 2 0 1 1-4 0H5a1 1 0 0 1-1-1v-4a2 2 0 1 1 0-4Z"
                      stroke="#334155"
                      strokeWidth="1.5"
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

              {/* Inner White Card */}
              <div className="flex-1 bg-white rounded-tl-xl rounded-br-2xl px-6 py-3.5 flex items-center justify-between gap-6">
                <div className="min-w-0 flex-1">
                  <h3
                    style={{
                      fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                      fontSize: '18px',
                      fontWeight: 800,
                      color: layer.titleColor,
                      lineHeight: 1.25,
                    }}
                  >
                    {layer.title}
                  </h3>
                  <p
                    className="mt-1.5 flex items-start gap-2"
                    style={{ fontSize: '14.5px', color: '#334155', lineHeight: 1.45 }}
                  >
                    <span className="font-bold">•</span>
                    <span>{layer.desc}</span>
                  </p>
                </div>

                {/* Right 2 Stacked Badges */}
                <div className="shrink-0 flex flex-col gap-2" style={{ width: '275px' }}>
                  {layer.tags.map((tag, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg px-4 py-2 text-center"
                      style={{
                        backgroundColor: layer.tagBg,
                        color: layer.tagText,
                        fontSize: '13.5px',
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

        {/* Bottom Highlight Note */}
        <div
          className="text-center pt-2"
          style={{
            fontSize: '16px',
            fontWeight: 600,
            color: '#B43B24',
          }}
        >
          💡 Container hóa toàn bộ · Stateless services · Scale ngang · Sticky-session cho real-time
          streaming
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 6: Bản đồ Chức năng theo Vòng đời Cuộc họp (5 / 10)
 */
export function Slide06FeatureMap() {
  const columns = [
    {
      stage: 'TRƯỚC HỌP',
      pillGradient: 'linear-gradient(90deg, #38BDF8 0%, #1D4ED8 100%)',
      checkColor: '#2563EB',
      items: [
        { title: 'Tạo & quản lý cuộc họp', desc: 'Tên, thời gian, đại biểu, nhóm quyền' },
        { title: 'Soạn chương trình nghị sự', desc: 'Agenda phân cấp, thời lượng, chủ đề' },
        { title: 'Đính kèm tài liệu', desc: 'Kho tài liệu nội bộ, mã hoá dữ liệu' },
        { title: 'Phân quyền theo vai trò', desc: 'Chủ tọa · Thư ký · Đại biểu · Khách' },
        { title: 'Thông báo mời & lịch họp', desc: 'Mời qua hệ thống + thông báo in-app' },
      ],
    },
    {
      stage: 'TRONG HỌP',
      pillGradient: 'linear-gradient(90deg, #0D9488 0%, #6AD05A 100%)',
      checkColor: '#16A34A',
      items: [
        { title: 'Danh sách phát biểu', desc: 'Hàng chờ, đồng hồ, pro/con, point-of-order' },
        { title: 'Biểu quyết điện tử', desc: 'Công khai / bí mật / giả danh + lịch sử' },
        { title: 'Trình chiếu & máy chiếu', desc: 'Chiếu nghị sự, tài liệu, kết quả' },
        { title: 'Họp trực tuyến (video nhúng)', desc: 'Video + nghị sự + điểm danh + biểu quyết' },
        { title: 'Chat phòng họp · Điểm danh', desc: 'Theo nhóm, thời gian thực' },
        { title: 'Bóc băng AI thời gian thực', desc: 'STT + diarization, xử lý nội bộ' },
      ],
    },
    {
      stage: 'SAU HỌP',
      pillGradient: 'linear-gradient(90deg, #FCD34D 0%, #F97316 100%)',
      checkColor: '#EA580C',
      items: [
        { title: 'AI sinh biên bản tự động', desc: 'Tóm tắt + trích xuất việc (người xác nhận)' },
        { title: 'Watermark tài liệu', desc: 'Tên người xem + IP + thời gian, mỗi trang' },
        { title: 'Quản lý công việc', desc: 'Giao việc từ nghị quyết, theo dõi tiến độ' },
        { title: 'Xuất PDF · Audit trail', desc: 'Template cấu hình được · Log bất biến' },
      ],
    },
  ];

  return (
    <SlideFrameLight
      title="Bản đồ Chức năng theo Vòng đời Cuộc họp"
      subtitle="100% chức năng đã triển khai · Vận hành thực tế"
      footerRight="5 / 10"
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
            {/* Overlapping Top Pill Banner */}
            <div
              className="absolute left-1/2 -translate-x-1/2 -top-6 rounded-full px-10 py-3 text-white text-center shadow-lg whitespace-nowrap"
              style={{
                background: col.pillGradient,
                fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                fontSize: '19px',
                fontWeight: 800,
                letterSpacing: '0.03em',
                minWidth: '250px',
              }}
            >
              {col.stage}
            </div>

            {/* Feature List */}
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
                        fontSize: '15.5px',
                        fontWeight: 700,
                        color: '#0F172A',
                        lineHeight: 1.25,
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontSize: '13.5px',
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
