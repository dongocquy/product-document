import React from 'react';
import { SlideDefinition } from '../allSlides';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const BROCHURE_FOOTER = 'Công ty TNHH Công nghệ DSoft · VibeERP · Product Brochure · Phần mềm quản trị doanh nghiệp dựng theo quy trình riêng';

/**
 * Brochure Slide 1: Cover
 */
export function VeBrochure01Cover() {
  return (
    <SlideFrameDark brand="vibeerp">
      <div className="flex flex-col items-center justify-center text-center px-12 -mt-6">
        <div className="mb-7 flex flex-col items-center">
          <span
            style={{
              fontSize: '18px',
              fontWeight: 600,
              color: '#56E0C4',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            Product Brochure · Tài liệu giới thiệu tóm tắt
          </span>
          <div
            style={{
              width: '300px',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, #38BDF8, transparent)',
              marginTop: '10px',
              opacity: 0.75,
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
            lineHeight: 1.06,
          }}
        >
          VibeERP
        </h1>

        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '33px',
            fontWeight: 800,
            letterSpacing: '0.015em',
            lineHeight: 1.28,
            marginTop: '14px',
            maxWidth: '980px',
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 48%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          PHẦN MỀM QUẢN TRỊ DOANH NGHIỆP DỰNG THEO QUY TRÌNH RIÊNG, KHÔNG THEO QUY TRÌNH ĐÓNG GÓI SẴN
        </h2>

        <p
          className="mt-5 max-w-4xl"
          style={{
            fontSize: '16.5px',
            color: '#CBD5E1',
            lineHeight: 1.55,
          }}
        >
          Quy trình của doanh nghiệp đổi trước khi nhà cung cấp phần mềm kịp ra bản mới. Người phụ trách tự khai báo đối tượng nghiệp vụ, trường dữ liệu, quan hệ và quy tắc; VibeERP tự dựng bảng cơ sở dữ liệu, màn hình danh sách, chi tiết, biểu mẫu in và API tương ứng.
        </p>

        <div className="mt-10 grid grid-cols-3 gap-8">
          {[
            ['87 Đối tượng · 28 Báo cáo', 'Dựng sẵn trên nền metadata, mở rộng không qua lập trình'],
            ['4 Chế độ Kế toán VN', 'TT99/2025 · TT133/2016 · TT88/2021 · giữ TT200/2014'],
            ['0đ trong 3 Tháng đầu', 'Cloud Free 5 user trên dữ liệu thật · Cloud & On-Premise'],
          ].map(([val, sub]) => (
            <div
              key={val}
              className="rounded-xl px-5 py-4 text-left"
              style={{
                width: '285px',
                background: 'rgba(13, 25, 50, 0.78)',
                border: '1px solid rgba(56, 189, 248, 0.45)',
                borderTop: '6px solid #38BDF8',
              }}
            >
              <div style={{ fontSize: '18px', fontWeight: 800, color: '#56E0C4' }}>{val}</div>
              <div style={{ fontSize: '13.2px', color: '#E2E8F0', marginTop: '6px', lineHeight: 1.4 }}>
                {sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

/**
 * Brochure Slide 2: Ba việc làm được ngay trong tuần đầu
 */
export function VeBrochure02FirstWeek() {
  const paths = [
    {
      num: '01',
      title: 'Dựng đối tượng bằng Studio',
      tag: 'Không qua lập trình',
      desc: 'Mở trình thiết kế trên web, thêm trường dữ liệu, đặt quan hệ cha con và viết công thức tính. Lưu xong là có ngay màn hình danh sách, màn hình chi tiết, biểu mẫu in và API để nhập liệu.',
      bullets: [
        'Khai báo trực quan ngay trên trình duyệt',
        'Tự động sinh bảng DB, màn hình & API',
        'Thử nghiệm và chỉnh sửa ngay trong buổi',
      ],
      grad: 'linear-gradient(90deg, #0284C7 0%, #1E3A8A 100%)',
      border: '#3B82F6',
      dot: '#1D4ED8',
    },
    {
      num: '02',
      title: 'Hoặc để AI Agent dựng hộ',
      tag: 'Giao thức MCP tích hợp sẵn',
      desc: 'Hệ thống có sẵn giao thức MCP kèm đoạn cấu hình mẫu để dán trực tiếp vào Claude Code, Cursor hay Antigravity. Người phụ trách mô tả bằng tiếng Việt, công cụ gọi đúng thao tác tạo đối tượng.',
      bullets: [
        'Tương thích Claude Code, Cursor, Antigravity',
        'Mô tả yêu cầu nghiệp vụ bằng tiếng Việt',
        'Đi qua đúng API & nhật ký kiểm toán',
      ],
      grad: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)',
      border: '#4ADE80',
      dot: '#0D9488',
    },
    {
      num: '03',
      title: 'Hoặc bắt đầu từ 5 Template',
      tag: 'Xem hệ thống trong vài phút',
      desc: 'Năm bộ khởi tạo sẵn: Kế toán Việt Nam, CRM, Bán hàng & Kho, Nhân sự & Tiền lương, Quản lý dự án. Chọn xong là có menu, danh mục, chứng từ và báo cáo để xem trong vài phút.',
      bullets: [
        'Kế toán VN · CRM · Bán hàng & Kho',
        'Nhân sự & Tiền lương · Quản lý Dự án',
        'Hoặc bắt đầu từ trang trống tự dựng từ đầu',
      ],
      grad: 'linear-gradient(90deg, #F59E0B 0%, #EA580C 100%)',
      border: '#FB923C',
      dot: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Ba việc làm được ngay trong tuần đầu"
      subtitle="Chủ động dựng phần mềm theo nhịp vận hành doanh nghiệp bằng Studio web, AI Agent hoặc template khởi tạo"
      footerLeft={BROCHURE_FOOTER}
      footerRight="2 / 5"
    >
      <div className="grid grid-cols-3 gap-6 h-full py-2">
        {paths.map((p) => (
          <div
            key={p.num}
            className="rounded-2xl bg-white overflow-hidden flex flex-col"
            style={{
              border: `1px solid ${p.border}`,
              boxShadow: '0 6px 18px rgba(15, 23, 42, 0.05)',
            }}
          >
            <div className="px-6 py-4 text-white flex items-center justify-between" style={{ background: p.grad }}>
              <div>
                <div style={{ fontSize: '11.5px', fontWeight: 700, opacity: 0.9, letterSpacing: '0.04em' }}>
                  {p.tag}
                </div>
                <div style={{ fontSize: '17px', fontWeight: 800, marginTop: '2px' }}>{p.title}</div>
              </div>
              <span className="font-mono text-lg font-extrabold opacity-90 shrink-0 ml-2">{p.num}</span>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <p style={{ fontSize: '14.2px', color: '#334155', lineHeight: 1.52 }}>{p.desc}</p>
              <div className="mt-5 pt-4 border-t border-slate-200 space-y-2.5">
                {p.bullets.map((b) => (
                  <div key={b} className="flex items-start gap-2.5">
                    <span
                      className="shrink-0 mt-1.5"
                      style={{
                        width: '7px',
                        height: '7px',
                        backgroundColor: p.dot,
                        display: 'inline-block',
                      }}
                    />
                    <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#0F172A', lineHeight: 1.35 }}>
                      {b}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Brochure Slide 3: Đã có trong bản giao (8 hạng mục)
 */
export function VeBrochure03Delivered() {
  const items = [
    {
      num: '01',
      title: '87 đối tượng & 28 báo cáo sẵn',
      desc: 'Dựng sẵn trên nền metadata đồng nhất — mở rộng trường, quan hệ và biểu mẫu mà không phá vỡ cấu trúc lõi.',
      color: '#1D4ED8',
    },
    {
      num: '02',
      title: 'Bốn chế độ kế toán Việt Nam',
      desc: 'TT99/2025 cho doanh nghiệp, TT133/2016 cho SME, TT88/2021 cho hộ kinh doanh, giữ TT200/2014 để đọc dữ liệu cũ.',
      color: '#0284C7',
    },
    {
      num: '03',
      title: 'Ghi sổ trong cùng giao dịch chứng từ',
      desc: 'Chứng từ và sổ cái ghi nguyên tử; tổng Nợ khác tổng Có thì hệ thống chặn không cho ghi sổ.',
      color: '#0D9488',
    },
    {
      num: '04',
      title: 'B01 & B02 đọc thẳng từ sổ cái',
      desc: 'Không qua bảng tính trung gian; Bảng cân đối kế toán B01 có sẵn dòng kiểm tra Tổng tài sản trừ Tổng nguồn vốn.',
      color: '#16A34A',
    },
    {
      num: '05',
      title: 'Phân quyền tới từng trường & nút bấm',
      desc: 'Kiểm soát chi tiết theo vai trò, trường dữ liệu và thao tác — cưỡng chế đồng nhất cả khi gọi API và khi AI truy vấn.',
      color: '#EA580C',
    },
    {
      num: '06',
      title: 'Nhật ký kiểm toán & khóa sổ theo kỳ',
      desc: 'Ghi chênh lệch trước/sau từng lần chỉnh sửa vào nhật ký kiểm toán, đi kèm cơ chế khóa sổ chặn ghi lùi ngày.',
      color: '#DC2626',
    },
    {
      num: '07',
      title: 'Trợ lý AI tiếng Việt đúng quyền',
      desc: 'Hỏi số liệu, tổng hợp và nhập liệu bằng tiếng Việt, chạy trong đúng phạm vi quyền dữ liệu của người hỏi.',
      color: '#7C3AED',
    },
    {
      num: '08',
      title: 'Cloud VPS riêng hoặc On-Premise',
      desc: 'Triển khai trên cloud có VPS riêng, tên miền riêng và SSL tự động, hoặc cài đặt on-premise bằng docker compose.',
      color: '#0F172A',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Tám năng lực đã có sẵn trong bản bàn giao"
      subtitle="Đầy đủ nền tảng nghiệp vụ, kế toán chuẩn thông tư, kiểm soát bảo mật và AI trong một phiên bản thống nhất"
      footerLeft={BROCHURE_FOOTER}
      footerRight="3 / 5"
    >
      <div className="grid grid-cols-2 gap-4 py-1">
        {items.map((item) => (
          <div
            key={item.num}
            className="rounded-xl bg-white px-5 py-3.5 flex items-start gap-4"
            style={{
              border: '1px solid #CBD5E1',
              borderLeft: `6px solid ${item.color}`,
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)',
            }}
          >
            <div
              className="w-8 h-8 rounded-lg text-white font-mono text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5"
              style={{ backgroundColor: item.color }}
            >
              {item.num}
            </div>
            <div className="min-w-0">
              <h3 style={{ fontSize: '15.2px', fontWeight: 800, color: '#0F172A', lineHeight: 1.25 }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '13.2px', color: '#475569', marginTop: '4px', lineHeight: 1.42 }}>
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
 * Brochure Slide 4: Bảng giá 6 gói Cloud & On-Premise
 */
export function VeBrochure04Pricing() {
  const plans = [
    ['Cloud Free', '0đ trong 3 tháng', '5', 'Dùng chung · Không cần thẻ, chạy dữ liệu thật', true],
    ['Cloud Starter', '490.000đ/tháng', '15', '1 vCPU · 2 GB RAM · 40 GB NVMe (VPS riêng)', false],
    ['Cloud Business', '1.290.000đ/tháng', '50', '2 vCPU · 4 GB RAM · 80 GB NVMe (VPS riêng)', false],
    ['Cloud Enterprise', '2.990.000đ/tháng', '500', '4 vCPU · 8 GB · 160 GB · Sao lưu hằng ngày & SLA 99,9%', false],
    ['On-Premise Standard', '9.900.000đ trả một lần', '100', '1 server nội bộ · License vĩnh viễn', false],
    ['On-Premise Multi-Node', '19.900.000đ trả một lần', '1.000', 'Tối đa 5 server nội bộ · License vĩnh viễn', false],
  ] as const;

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Bảng giá minh bạch — Cloud & On-Premise"
      subtitle="Bắt đầu miễn phí 3 tháng trên dữ liệu thật rồi nâng cấp thuê bao cloud hoặc mua đứt license nội bộ"
      footerLeft={BROCHURE_FOOTER}
      footerRight="4 / 5"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-6 py-3.5 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '14.2px' }}
          >
            <div className="col-span-3">Gói dịch vụ</div>
            <div className="col-span-3">Giá niêm yết</div>
            <div className="col-span-2 text-center">Người dùng</div>
            <div className="col-span-4">Hạ tầng &amp; Quyền lợi</div>
          </div>
          <div className="divide-y divide-slate-200">
            {plans.map(([pkg, price, users, infra, highlight], i) => (
              <div
                key={pkg}
                className="grid grid-cols-12 px-6 py-3.5 items-center"
                style={{
                  backgroundColor: highlight ? '#F0FDF4' : i % 2 === 0 ? '#FFFFFF' : '#F8FAFC',
                }}
              >
                <div className="col-span-3 font-extrabold text-[#1E3A8A]" style={{ fontSize: '14.5px' }}>
                  {pkg}
                </div>
                <div className="col-span-3 font-extrabold text-[#EA580C] tabular-nums" style={{ fontSize: '14.5px' }}>
                  {price}
                </div>
                <div className="col-span-2 text-center font-mono text-sm font-extrabold text-[#0F172A] tabular-nums">
                  {users}
                </div>
                <div className="col-span-4 text-[#334155]" style={{ fontSize: '13.5px' }}>
                  {infra}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-4">
          {[
            ['Cloud Free 90 ngày', 'Không cần thẻ thanh toán, đủ chạy thử nghiệm thật rồi nâng cấp giữ nguyên dữ liệu.'],
            ['Enterprise SLA 99,9%', 'Đi kèm sao lưu hằng ngày lên kho lưu trữ và cam kết thời gian hoạt động bằng văn bản.'],
            ['On-Premise vĩnh viễn', 'Trả một lần duy nhất, dữ liệu nằm hoàn toàn trong mạng nội bộ doanh nghiệp.'],
          ].map(([title, desc]) => (
            <div
              key={title}
              className="rounded-xl px-4 py-3"
              style={{ backgroundColor: '#EFF6FF', border: '1px solid #93C5FD' }}
            >
              <div style={{ fontSize: '13.8px', fontWeight: 800, color: '#1E3A8A' }}>{title}</div>
              <div style={{ fontSize: '12.6px', color: '#334155', marginTop: '3px', lineHeight: 1.4 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Brochure Slide 5: Liên hệ & 3 thông tin chuẩn bị cho buổi đầu
 */
export function VeBrochure05Contact() {
  const prepItems = [
    {
      num: '01',
      title: 'Ngành nghề hoạt động',
      desc: 'Thương mại, dịch vụ, sản xuất, dự án hay hộ kinh doanh để chọn đúng template khởi tạo và chế độ kế toán.',
    },
    {
      num: '02',
      title: 'Số người dùng dự kiến',
      desc: 'Ước lượng theo từng nhóm nghiệp vụ (kế toán, bán hàng, kho, nhân sự, quản lý) để chọn gói hạ tầng phù hợp.',
    },
    {
      num: '03',
      title: 'Việc đang phải làm bằng Excel',
      desc: 'Những báo cáo đang ghép tay hoặc bảng theo dõi rời rạc — chính là chỗ dựng thử ngay trong tuần đầu.',
    },
  ];

  return (
    <SlideFrameDark brand="vibeerp">
      <div className="px-14 py-4 grid grid-cols-12 gap-10 items-center h-full">
        <div className="col-span-6">
          <span
            style={{
              fontSize: '14.5px',
              fontWeight: 700,
              color: '#56E0C4',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            Liên hệ &amp; Đăng ký dùng thử
          </span>
          <h1
            className="mt-2"
            style={{
              fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
              fontSize: '40px',
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.18,
            }}
          >
            Đăng ký dùng thử ngay tại platform.vibeerp.com
          </h1>
          <p className="mt-4" style={{ fontSize: '15.5px', color: '#CBD5E1', lineHeight: 1.55 }}>
            Bắt đầu miễn phí 3 tháng với Cloud Free trên dữ liệu thật — không cần thẻ thanh toán.
          </p>

          <div
            className="mt-6 rounded-2xl p-6 space-y-3.5"
            style={{
              backgroundColor: 'rgba(15, 29, 58, 0.85)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
            }}
          >
            {[
              ['Đơn vị phát triển', 'Công ty TNHH Công nghệ DSoft'],
              ['Cổng dùng thử', 'platform.vibeerp.com'],
              ['Người liên hệ', '............................................................'],
              ['Điện thoại', '............................................................'],
              ['Email', '............................................................'],
            ].map(([label, val]) => (
              <div key={label} className="flex items-center justify-between gap-4 border-b border-slate-700/70 pb-2.5 last:border-none last:pb-0">
                <span style={{ fontSize: '13.5px', fontWeight: 700, color: '#94A3B8' }}>{label}</span>
                <span className="font-mono text-sm font-bold text-sky-300">{val}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-6 space-y-4">
          <div style={{ fontSize: '14px', fontWeight: 700, color: '#38BDF8', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Chuẩn bị sẵn 3 thông tin để buổi đầu chạy được việc
          </div>
          {prepItems.map((item) => (
            <div
              key={item.num}
              className="rounded-2xl p-5 flex items-start gap-4"
              style={{
                backgroundColor: 'rgba(26, 46, 86, 0.82)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                borderLeft: '6px solid #1AE5BE',
              }}
            >
              <div
                className="w-10 h-10 rounded-xl font-mono text-sm font-extrabold flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'rgba(26, 229, 190, 0.16)', color: '#56E0C4' }}
              >
                {item.num}
              </div>
              <div>
                <div style={{ fontSize: '16.5px', fontWeight: 800, color: '#FFFFFF' }}>{item.title}</div>
                <p style={{ fontSize: '13.5px', color: '#CBD5E1', marginTop: '5px', lineHeight: 1.45 }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

export const VIBEERP_BROCHURE_SECTIONS = [
  { id: 'cover', label: 'Tổng quan', startSlide: 1 },
  { id: 'first-week', label: 'Tuần đầu tiên', startSlide: 2 },
  { id: 'delivered', label: 'Bản bàn giao', startSlide: 3 },
  { id: 'pricing', label: 'Bảng giá', startSlide: 4 },
  { id: 'contact', label: 'Liên hệ', startSlide: 5 },
];

export const VIBEERP_BROCHURE_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Bìa — VibeERP Brochure', theme: 'dark', component: VeBrochure01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Tuần đầu', shortTitle: '3 việc làm được ngay trong tuần đầu', theme: 'light', component: VeBrochure02FirstWeek },
  { pageNumber: 3, section: 'architecture', sectionLabel: 'Bản giao', shortTitle: '8 năng lực đã có trong bản giao', theme: 'light', component: VeBrochure03Delivered },
  { pageNumber: 4, section: 'results', sectionLabel: 'Bảng giá', shortTitle: 'Bảng giá 6 gói Cloud & On-Premise', theme: 'light', component: VeBrochure04Pricing },
  { pageNumber: 5, section: 'results', sectionLabel: 'Liên hệ', shortTitle: 'Đăng ký dùng thử & 3 thông tin chuẩn bị', theme: 'dark', component: VeBrochure05Contact },
];
