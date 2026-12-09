import React from 'react';
import { SlideFrameDark, SlideFrameLight } from './SlidePrimitives';

/**
 * Slide 28: Kết quả Đo được — Sau Triển khai LANCS PMS (14 / 14)
 */
export function Slide28MeasuredResults() {
  const metrics = [
    {
      value: "45 phút → 5'",
      title: 'Chuẩn bị trước họp',
      sub: 'AI + hệ thống tự động hóa',
      topGradient: 'linear-gradient(90deg, #93C5FD 0%, #60A5FA 100%)',
      textGradient: 'linear-gradient(90deg, #67E8F9 0%, #1E40AF 100%)',
      borderColor: '#93C5FD',
    },
    {
      value: "4 giờ → 15'",
      title: 'Thời gian biên bản',
      sub: 'STT + AI sinh biên bản',
      topGradient: 'linear-gradient(90deg, #38BDF8 0%, #1D4ED8 100%)',
      textGradient: 'linear-gradient(90deg, #38BDF8 0%, #1E3A8A 100%)',
      borderColor: '#7DD3FC',
    },
    {
      value: '~60% → >85%',
      title: 'Hoàn thành đúng hạn',
      sub: 'Theo dõi công việc tự động',
      topGradient: 'linear-gradient(90deg, #0D9488 0%, #84CC16 100%)',
      textGradient: 'linear-gradient(90deg, #0D9488 0%, #84CC16 100%)',
      borderColor: '#6EE7B7',
    },
    {
      value: "3–5' → <30s",
      title: 'Kết quả biểu quyết',
      sub: 'Thu kết quả tức thì',
      topGradient: 'linear-gradient(90deg, #93C5FD 0%, #60A5FA 100%)',
      textGradient: 'linear-gradient(90deg, #67E8F9 0%, #1E40AF 100%)',
      borderColor: '#93C5FD',
    },
    {
      value: '4 app → 1 URL',
      title: 'Họp hybrid',
      sub: 'Không cần Zoom / Teams',
      topGradient: 'linear-gradient(90deg, #38BDF8 0%, #1D4ED8 100%)',
      textGradient: 'linear-gradient(90deg, #38BDF8 0%, #1E3A8A 100%)',
      borderColor: '#7DD3FC',
    },
    {
      value: '100% On-premise',
      title: 'Dữ liệu nội bộ',
      sub: 'Air-gapped sẵn sàng',
      topGradient: 'linear-gradient(90deg, #0D9488 0%, #84CC16 100%)',
      textGradient: 'linear-gradient(90deg, #0D9488 0%, #84CC16 100%)',
      borderColor: '#6EE7B7',
    },
  ];

  return (
    <SlideFrameLight
      title="Kết quả Đo được — Sau Triển khai LANCS PMS"
      footerLeft="LANCS PMS · Tài liệu Giải pháp Kỹ thuật · Demo - Giao diện thực tế & Usecase nghiệp vụ"
      footerRight="14 / 14"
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
            {/* Top Gradient Accent Bar */}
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
            <div
              style={{
                fontSize: '14.5px',
                color: '#64748B',
                marginTop: '4px',
              }}
            >
              {m.sub}
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 29: Closing — Summary, Next Steps & Contact Information
 */
export function Slide29Closing() {
  const highlights = [
    {
      icon: '⏱',
      title: 'Tiết kiệm 70% /cuộc họp',
      desc: 'AI tự động hóa biên bản',
    },
    {
      icon: '🔒',
      title: 'Bảo mật chủ quyền dữ liệu',
      desc: '100% on-premise · air-gapped',
    },
    {
      icon: '⚖️',
      title: 'Giá trị pháp lý đầy đủ',
      desc: 'Ký số PAdES + audit bất biến',
    },
    {
      icon: '🤖',
      title: 'AI nội bộ',
      desc: 'STT + LLM trên GPU nội bộ',
    },
    {
      icon: '📡',
      title: 'Vận hành không cần Internet',
      desc: 'Air-gapped sẵn sàng',
    },
    {
      icon: '🏗️',
      title: 'Hạ tầng linh hoạt',
      desc: 'Docker Compose → Kubernetes',
    },
  ];

  const nextSteps = [
    { icon: '📋', label: 'Khảo sát hạ tầng' },
    { icon: '🖥️', label: 'Demo hệ thống thực tế' },
    { icon: '📄', label: 'Đề xuất triển khai' },
    { icon: '🤝', label: 'Ký HĐ & Go-live' },
  ];

  const rightPanel = (
    <div
      className="h-full flex flex-col justify-between px-7 py-9 text-white"
      style={{
        width: '396px',
        backgroundColor: '#0A6277',
      }}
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
              <span style={{ fontSize: '17px', fontWeight: 700, color: '#FFFFFF' }}>
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Block */}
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
          LIÊN HỆ CHÚNG TÔI
        </div>
        <div className="space-y-3 pl-8" style={{ fontSize: '15.5px', color: '#E2F1F5' }}>
          <div className="flex items-center gap-3.5">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="5" width="18" height="14" rx="2" stroke="#E2F1F5" strokeWidth="1.7" />
              <path d="m4 7 8 6 8-6" stroke="#E2F1F5" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            <span>info@lancsnet.com</span>
          </div>
          <div className="flex items-center gap-3.5">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="#E2F1F5" strokeWidth="1.7" />
              <ellipse cx="12" cy="12" rx="4" ry="9" stroke="#E2F1F5" strokeWidth="1.5" />
              <path d="M3.5 12h17M5.5 8h13M5.5 16h13" stroke="#E2F1F5" strokeWidth="1.4" />
            </svg>
            <span>www.lancsnet.com</span>
          </div>
          <div className="flex items-center gap-3.5">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M6.6 4.5h3l1.3 3.7-1.9 1.6a13 13 0 0 0 5.2 5.2l1.6-1.9 3.7 1.3v3a1.8 1.8 0 0 1-1.8 1.8C10.2 19.2 4.8 13.8 4.8 6.3a1.8 1.8 0 0 1 1.8-1.8Z"
                stroke="#E2F1F5"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
            <span className="tabular-nums">+84 868 275 959</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <SlideFrameDark rightPanel={rightPanel}>
      <div className="px-14 pb-8 pt-2">
        <h1
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '58px',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.1em',
            lineHeight: 1.08,
          }}
        >
          LANCS PMS
        </h1>
        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '33px',
            fontWeight: 800,
            letterSpacing: '0.05em',
            marginTop: '10px',
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 50%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          HỆ THỐNG PHÒNG HỌP KHÔNG GIẤY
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

        {/* 2x3 Highlights Grid */}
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
                <span style={{ fontSize: '16.5px', fontWeight: 700, color: '#FFFFFF' }}>
                  {item.title}
                </span>
              </div>
              <div
                style={{
                  fontSize: '14px',
                  color: '#CBD5E1',
                  marginTop: '10px',
                }}
              >
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}
