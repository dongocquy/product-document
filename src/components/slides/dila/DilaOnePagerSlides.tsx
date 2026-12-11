import React from 'react';
import { SlideDefinition } from '../allSlides';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const ONEPAGER_FOOTER = 'Công ty TNHH Công nghệ DSoft · Dila · Giới thiệu tóm tắt (One-Pager / Brochure)';

/**
 * One-Pager Slide 1: Cover
 */
export function DilaOnePager01Cover() {
  return (
    <SlideFrameDark brand="dila">
      <div className="flex flex-col items-center justify-center text-center px-12 -mt-6">
        <div className="mb-7 flex flex-col items-center">
          <span style={{ fontSize: '18px', fontWeight: 600, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            One-Pager · Giới thiệu Tóm tắt · Công ty TNHH Công nghệ DSoft
          </span>
          <div style={{ width: '340px', height: '1px', background: 'linear-gradient(90deg, transparent, #38BDF8, transparent)', marginTop: '10px', opacity: 0.75 }} />
        </div>

        <h1 style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '74px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.06em', lineHeight: 1.05 }}>
          Dila
        </h1>

        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '30px',
            fontWeight: 800,
            marginTop: '14px',
            maxWidth: '900px',
            lineHeight: 1.32,
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 48%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          TRỢ LÝ AI CHẠY TRÊN MÁY BẠN · LÀM VIỆC THẬT · BẠN GIỮ QUYỀN QUYẾT ĐỊNH
        </h2>

        <p className="mt-5" style={{ fontSize: '17px', color: '#CBD5E1', maxWidth: '840px', lineHeight: 1.55 }}>
          Giao việc bằng tiếng Việt. Dila đọc tệp, sửa tệp, chạy lệnh, tìm web, tải lên Google Drive, gửi email — và hỏi bạn trước mỗi việc có rủi ro.
        </p>
      </div>
    </SlideFrameDark>
  );
}

/**
 * One-Pager Slide 2: Vì sao chọn Dila (5 lý do)
 */
export function DilaOnePager02WhyDila() {
  const reasons = [
    { num: '01', title: 'Làm, không chỉ nói', desc: 'Thao tác trực tiếp trên thư mục của bạn, không cần copy qua lại giữa trình duyệt và máy tính.', color: '#1D4ED8' },
    { num: '02', title: 'Bạn kiểm soát', desc: '5 chế độ từ “hỏi trước mọi việc” đến “toàn quyền”. Lệnh phá huỷ như rm -rf / bị chặn ở mọi chế độ.', color: '#DC2626' },
    { num: '03', title: 'Dữ liệu ở lại máy', desc: 'Hội thoại và tệp lưu cục bộ trên máy cá nhân. Cloud chỉ giữ tài khoản và hạn mức sử dụng.', color: '#059669' },
    { num: '04', title: 'Dễ dùng tức thì', desc: 'Cài app, đăng nhập một lần, gõ yêu cầu bằng tiếng Việt. Không terminal, không cấu hình phức tạp.', color: '#0284C7' },
    { num: '05', title: 'Dùng mọi nơi', desc: 'App desktop, terminal, IDE và 20 kênh chat quen thuộc (Telegram, Slack, Discord, Teams…).', color: '#7C3AED' },
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="Vì sao chọn Dila cho công việc hằng ngày?"
      subtitle="Năm giá trị cốt lõi gói gọn trong một ứng dụng desktop nhẹ nhàng, an toàn"
      footerLeft={ONEPAGER_FOOTER}
      footerRight="2 / 5"
    >
      <div className="grid grid-cols-6 gap-5 py-1">
        {reasons.map((r, idx) => (
          <div
            key={r.num}
            className={`${idx < 3 ? 'col-span-2' : 'col-span-3'} rounded-2xl bg-white p-5 flex items-start gap-4`}
            style={{
              border: '1px solid #CBD5E1',
              borderTop: `5px solid ${r.color}`,
              boxShadow: '0 6px 16px rgba(15, 23, 42, 0.05)',
            }}
          >
            <div
              className="w-9 h-9 rounded-lg text-white font-mono text-xs font-extrabold flex items-center justify-center shrink-0"
              style={{ backgroundColor: r.color }}
            >
              {r.num}
            </div>
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#0F172A' }}>{r.title}</h3>
              <p className="mt-2" style={{ fontSize: '14px', color: '#475569', lineHeight: 1.5 }}>
                {r.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * One-Pager Slide 3: Ví dụ việc giao cho Dila
 */
export function DilaOnePager03Examples() {
  const examples = [
    {
      badge: 'TỆP & BÁO CÁO',
      prompt: '“Gom các hoá đơn PDF trong thư mục này thành một bảng tổng hợp.”',
      outcome: 'Dila đọc trực tiếp các tệp PDF trong workspace cục bộ, trích xuất thông tin và tạo bảng tổng hợp ngay trên máy.',
      color: '#1D4ED8',
    },
    {
      badge: 'GOOGLE DRIVE & EMAIL',
      prompt: '“Tải báo cáo lên Drive, thư mục Khách hàng/Quý 4, rồi gửi link cho cả nhóm.”',
      outcome: 'Tải lên đúng thư mục Google Drive đã kết nối và mở thẻ duyệt nội dung email trước khi gửi đi.',
      color: '#0D9488',
    },
    {
      badge: 'TỰ ĐỘNG ĐỊNH KỲ (CRON)',
      prompt: '“Mỗi sáng 8 giờ, tóm tắt tin ngành gửi qua Telegram.”',
      outcome: 'Đặt lịch chạy định kỳ bằng Cron và đẩy bản tóm tắt ngắn gọn thẳng về nhóm Telegram đã cấu hình.',
      color: '#7C3AED',
    },
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="Ví dụ thực tế — Giao việc bằng tiếng Việt tự nhiên"
      subtitle="Từ tổng hợp chứng từ cục bộ, phối hợp Drive/Email đến tự động hoá báo cáo định kỳ"
      footerLeft={ONEPAGER_FOOTER}
      footerRight="3 / 5"
    >
      <div className="space-y-5 py-1">
        {examples.map((ex) => (
          <div
            key={ex.badge}
            className="rounded-2xl bg-white p-6 flex items-center justify-between gap-6"
            style={{
              border: '1px solid #CBD5E1',
              borderLeft: `7px solid ${ex.color}`,
              boxShadow: '0 6px 18px rgba(15, 23, 42, 0.05)',
            }}
          >
            <div className="flex-1">
              <span
                className="inline-block px-2.5 py-0.5 rounded font-mono text-xs font-extrabold text-white"
                style={{ backgroundColor: ex.color }}
              >
                {ex.badge}
              </span>
              <h3 className="mt-2.5 italic" style={{ fontSize: '20px', fontWeight: 800, color: '#0F172A', lineHeight: 1.35 }}>
                {ex.prompt}
              </h3>
              <p className="mt-2" style={{ fontSize: '14.5px', color: '#475569', lineHeight: 1.5 }}>
                {ex.outcome}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * One-Pager Slide 4: Bảng giá nhanh 6 gói
 */
export function DilaOnePager04Pricing() {
  const tiers = [
    { name: 'Free', price: '0đ', note: 'Dùng thử & làm quen', highlight: true },
    { name: 'Starter', price: '99.000đ', note: 'Mỗi tháng · Dùng đều đặn', highlight: false },
    { name: 'Pro', price: '199.000đ', note: 'Mỗi tháng · Dùng hằng ngày', highlight: false },
    { name: 'Premium', price: '399.000đ', note: 'Mỗi tháng · Tác vụ nặng', highlight: false },
    { name: 'Team', price: '990.000đ', note: '5 người · Dùng chung pool', highlight: false },
    { name: 'Enterprise', price: 'Liên hệ', note: 'Hoá đơn VAT · Hỗ trợ riêng', highlight: false },
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="Bảng giá 6 gói — Đơn giản, minh bạch, không tự gia hạn"
      subtitle="Hạn mức tự động làm mới mỗi 5 giờ, tuần và tháng · Không phát sinh phí ẩn"
      footerLeft={ONEPAGER_FOOTER}
      footerRight="4 / 5"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-3 gap-5">
          {tiers.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl p-6 text-center flex flex-col justify-center"
              style={{
                backgroundColor: t.highlight ? '#F0FDF4' : '#FFFFFF',
                border: t.highlight ? '2px solid #22C55E' : '1px solid #CBD5E1',
                boxShadow: '0 6px 16px rgba(15, 23, 42, 0.05)',
              }}
            >
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#1E3A8A' }}>{t.name}</div>
              <div className="mt-2 tabular-nums" style={{ fontSize: '28px', fontWeight: 800, color: t.highlight ? '#16A34A' : '#EA580C' }}>
                {t.price}
              </div>
              <div className="mt-2" style={{ fontSize: '13.5px', color: '#475569', fontWeight: 600 }}>
                {t.note}
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-5 rounded-xl px-6 py-4 text-center"
          style={{ backgroundColor: '#EFF6FF', border: '1px solid #93C5FD', fontSize: '14.5px', fontWeight: 700, color: '#1E3A8A' }}
        >
          Bản phát hành hiện có: macOS 12+ · Windows và Linux build theo yêu cầu · Cần kết nối Internet để gọi model AI.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * One-Pager Slide 5: Bắt đầu & Liên hệ
 */
export function DilaOnePager05Contact() {
  return (
    <SlideFrameDark brand="dila">
      <div className="px-14 py-4 grid grid-cols-12 gap-10 items-center h-full">
        <div className="col-span-7">
          <span style={{ fontSize: '14.5px', fontWeight: 700, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Bắt đầu ngay · Công ty TNHH Công nghệ DSoft
          </span>
          <h1 className="mt-2" style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '46px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.14 }}>
            Tải Dila tại dila.like.ai.vn
          </h1>
          <p className="mt-4" style={{ fontSize: '16.5px', color: '#CBD5E1', lineHeight: 1.58 }}>
            Cài đặt trên máy trong vài phút, đăng nhập một lần bằng email và trải nghiệm trợ lý AI làm việc thật trên thư mục của riêng bạn.
          </p>

          <div className="mt-6 rounded-xl p-5" style={{ backgroundColor: 'rgba(13, 25, 50, 0.85)', border: '1px solid rgba(56, 189, 248, 0.35)' }}>
            <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#56E0C4', textTransform: 'uppercase' }}>
              Điều kiện vận hành
            </div>
            <p className="mt-1.5" style={{ fontSize: '14px', color: '#E2E8F0', lineHeight: 1.5 }}>
              Hỗ trợ sẵn macOS 12+ (x86_64 &amp; arm64). Bản Windows và Linux cung cấp theo yêu cầu doanh nghiệp. Cần kết nối Internet khi gọi model.
            </p>
          </div>
        </div>

        <div className="col-span-5">
          <div
            className="rounded-2xl p-6 space-y-4"
            style={{
              backgroundColor: 'rgba(13, 25, 50, 0.88)',
              border: '1px solid rgba(56, 189, 248, 0.45)',
              borderTop: '6px solid #1AE5BE',
            }}
          >
            <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#56E0C4', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Liên hệ &amp; Báo giá Enterprise
            </div>
            {[
              ['Đơn vị phát triển', 'Công ty TNHH Công nghệ DSoft'],
              ['Sản phẩm', 'Dila (Build 0.0.741)'],
              ['Tải ứng dụng', 'dila.like.ai.vn'],
              ['Hỗ trợ & Enterprise', 'support@dsoft.ai.vn'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-3 border-b border-slate-700/70 pb-2.5 last:border-none last:pb-0">
                <span style={{ fontSize: '13.5px', fontWeight: 700, color: '#94A3B8' }}>{k}</span>
                <span className="font-mono text-xs font-bold text-sky-200 text-right">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameDark>
  );
}

export const DILA_ONEPAGER_SECTIONS = [
  { id: 'cover', label: 'Tổng quan', startSlide: 1 },
  { id: 'why', label: 'Vì sao chọn Dila', startSlide: 2 },
  { id: 'examples', label: 'Ví dụ thực tế', startSlide: 3 },
  { id: 'pricing', label: 'Bảng giá & Liên hệ', startSlide: 4 },
];

export const DILA_ONEPAGER_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Bìa', shortTitle: 'Dila — Giới thiệu một trang', theme: 'dark', component: DilaOnePager01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Giá trị', shortTitle: '5 lý do chọn Dila', theme: 'light', component: DilaOnePager02WhyDila },
  { pageNumber: 3, section: 'overview', sectionLabel: 'Ví dụ', shortTitle: 'Ví dụ thực tế giao việc cho Dila', theme: 'light', component: DilaOnePager03Examples },
  { pageNumber: 4, section: 'results', sectionLabel: 'Bảng giá', shortTitle: 'Bảng giá 6 gói minh bạch', theme: 'light', component: DilaOnePager04Pricing },
  { pageNumber: 5, section: 'results', sectionLabel: 'Liên hệ', shortTitle: 'Tải app & Liên hệ DSoft', theme: 'dark', component: DilaOnePager05Contact },
];
