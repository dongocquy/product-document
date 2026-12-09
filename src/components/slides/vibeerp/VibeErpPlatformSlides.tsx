import React from 'react';
import { SlideFrameDark, SlideFrameLight, UseCaseSection } from '../SlidePrimitives';

/**
 * VibeERP Slide 10: Trợ lý AI hỏi số liệu và nhập liệu trong đúng quyền người dùng
 */
export function VeSlide10DailyAiAssistant() {
  const capabilities = [
    {
      num: '01',
      title: 'Hỏi bằng tiếng Việt, nhận bảng & biểu đồ',
      desc: 'Đặt câu hỏi nghiệp vụ tự nhiên bằng tiếng Việt, hệ thống tổng hợp và trả về bảng số liệu cùng biểu đồ trực quan.',
      accent: '#1D4ED8',
    },
    {
      num: '02',
      title: 'Tổng hợp theo nhóm, theo tháng, có lũy kế',
      desc: 'Phân tích nhanh doanh thu, chi phí, công nợ theo nhóm đối tượng, từng tháng và theo dõi lũy kế tức thời.',
      accent: '#0284C7',
    },
    {
      num: '03',
      title: 'Tạo và sửa bản ghi theo quyền từng người',
      desc: 'Hỗ trợ nhập liệu, tạo phiếu và chỉnh sửa chứng từ hằng ngày nằm gọn trong phạm vi quyền được cấp.',
      accent: '#0D9488',
    },
    {
      num: '04',
      title: 'Mỗi khóa gắn một người, thu hồi cắt quyền ngay',
      desc: 'AI dùng khóa cá nhân gắn với tài khoản từng nhân sự — không thấy dữ liệu ngoài phạm vi, quản trị thu hồi khóa là ngắt tức thì.',
      accent: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Trợ lý AI hỏi số liệu và nhập liệu trong đúng quyền người dùng"
      subtitle="Trợ lý làm việc hằng ngày — Khóa cá nhân gắn đúng phạm vi dữ liệu của từng nhân sự"
      footerRight="10 / 14"
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        {/* Left: 4 Daily AI Capabilities */}
        <div className="col-span-7 space-y-3.5">
          {capabilities.map((c) => (
            <div
              key={c.num}
              className="rounded-2xl bg-white px-5 py-4 flex items-start gap-4"
              style={{
                border: '1px solid #CBD5E1',
                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)',
              }}
            >
              <div
                className="w-10 h-10 rounded-xl text-white font-mono font-extrabold text-sm flex items-center justify-center shrink-0 mt-0.5"
                style={{ backgroundColor: c.accent }}
              >
                {c.num}
              </div>
              <div className="min-w-0">
                <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0F172A', lineHeight: 1.25 }}>
                  {c.title}
                </h3>
                <p style={{ fontSize: '13.8px', color: '#475569', marginTop: '4px', lineHeight: 1.42 }}>
                  {c.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Scoped Personal Key & Live Query Illustration */}
        <div className="col-span-5 h-full flex items-center">
          <div
            className="relative w-full rounded-2xl overflow-hidden"
            style={{
              backgroundColor: '#F3F6FA',
              border: '1px solid #93C5FD',
              boxShadow: '0 6px 20px rgba(30, 58, 138, 0.06)',
              minHeight: '420px',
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
            <div className="flex-1 flex flex-col justify-between pl-10 pr-6 py-6">
              <div>
                <h2
                  style={{
                    fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                    fontSize: '17.5px',
                    fontWeight: 800,
                    color: '#0284C7',
                    textTransform: 'uppercase',
                  }}
                >
                  TRỢ LÝ VẬN HÀNH HẰNG NGÀY
                </h2>
                <p
                  style={{
                    marginTop: '6px',
                    fontSize: '13.5px',
                    fontStyle: 'italic',
                    color: '#3B82F6',
                    fontWeight: 500,
                  }}
                >
                  Độc lập với phần dựng đối tượng trong Studio
                </p>

                <div className="mt-5 rounded-xl bg-slate-950 text-slate-100 p-4 font-mono text-[11.8px] space-y-2">
                  <div className="text-sky-400 font-bold">Key: nv_kinhdoanh_04 (Scoped)</div>
                  <div className="text-slate-200">
                    Hỏi: &ldquo;Tổng hợp doanh số theo tháng và lũy kế quý này?&rdquo;
                  </div>
                  <div className="text-emerald-400">
                    → Trả bảng &amp; biểu đồ riêng của nv_kinhdoanh_04
                  </div>
                  <div className="text-amber-300">
                    → Chặn truy cập số liệu toàn công ty
                  </div>
                </div>

                <div className="mt-5">
                  <UseCaseSection
                    title="Kiểm soát tập trung theo khóa cá nhân"
                    bullets={[
                      'Mỗi nhân sự dùng khóa riêng gắn đúng quyền tài khoản',
                      'Quản trị viên bấm thu hồi khóa là cắt quyền truy cập AI ngay lập tức',
                    ]}
                  />
                </div>
              </div>

              <div
                className="rounded-xl px-4 py-2.5 text-center"
                style={{
                  background: 'linear-gradient(180deg, #FEF3C7 0%, #FDE68A 48%, #F5B864 100%)',
                  border: '1.5px solid #B45309',
                  color: '#9A3412',
                  fontSize: '14px',
                  fontWeight: 700,
                }}
              >
                An toàn dữ liệu · Đúng người, đúng số liệu, đúng quyền
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * VibeERP Slide 11: Triển khai trên cloud của VibeERP hoặc trên server của anh chị, cùng một bản
 */
export function VeSlide11Deployment() {
  const models = [
    {
      title: 'TRIỂN KHAI CLOUD VIBEERP',
      sub: 'Khởi chạy nhanh · Không tốn nhân sự vận hành hạ tầng',
      headerGradient: 'linear-gradient(90deg, #0284C7 0%, #1E3A8A 100%)',
      borderColor: '#3B82F6',
      dotColor: '#2563EB',
      bullets: [
        'Cấp VPS tách biệt riêng cho từng doanh nghiệp',
        'Tên miền riêng theo thương hiệu khách hàng',
        'Cấu hình và gia hạn chứng chỉ SSL tự động',
        'Dùng thử 3 tháng miễn phí trước khi nâng cấp hạ tầng',
      ],
    },
    {
      title: 'TRIỂN KHAI ON-PREMISE NỘI BỘ',
      sub: 'Dữ liệu nằm trọn trên máy chủ của doanh nghiệp',
      headerGradient: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)',
      borderColor: '#4ADE80',
      dotColor: '#16A34A',
      bullets: [
        'Đóng gói chuẩn Docker Compose, cài đặt gọn trên server nội bộ',
        'Xác thực license lúc khởi động bằng kết nối ra ngoài',
        'Không cần mở cổng inbound từ Internet vào mạng công ty',
        'Cùng một bản phần mềm, đầy đủ tính năng và cách dựng đối tượng như Cloud',
      ],
    },
  ];

  const sharedControls = [
    {
      title: 'Sao lưu & Kiểm tra toàn vẹn',
      desc: 'Tự động sao lưu lên kho lưu trữ và kiểm tra toàn vẹn dữ liệu khi phục hồi.',
    },
    {
      title: 'Cổng quản trị bảo mật 2 lớp (2FA)',
      desc: 'Bảo vệ tài khoản quản trị hệ thống bằng xác thực hai yếu tố.',
    },
    {
      title: 'Gắn chặt License theo thiết bị',
      desc: 'Mỗi license gắn định danh một thiết bị, đảm bảo bản quyền rõ ràng.',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Triển khai trên cloud của VibeERP hoặc trên server của anh chị, cùng một bản"
      subtitle="Khác biệt duy nhất là ai giữ máy chủ — Toàn bộ tính năng và khả năng tùy biến giống hệt nhau"
      footerRight="11 / 14"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-2 gap-7">
          {models.map((m) => (
            <div
              key={m.title}
              className="rounded-2xl bg-white overflow-hidden flex flex-col"
              style={{
                border: `1px solid ${m.borderColor}`,
                boxShadow: '0 6px 18px rgba(15, 23, 42, 0.05)',
              }}
            >
              <div className="px-6 py-4 text-white" style={{ background: m.headerGradient }}>
                <h3
                  style={{
                    fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                    fontSize: '19px',
                    fontWeight: 800,
                  }}
                >
                  {m.title}
                </h3>
                <div style={{ fontSize: '13.5px', opacity: 0.92, marginTop: '3px', fontStyle: 'italic' }}>
                  {m.sub}
                </div>
              </div>
              <div className="px-7 py-5 flex-1">
                <ul className="space-y-3.5">
                  {m.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        className="shrink-0 mt-1.5"
                        style={{
                          width: '7px',
                          height: '7px',
                          backgroundColor: m.dotColor,
                          display: 'inline-block',
                        }}
                      />
                      <span style={{ fontSize: '15px', color: '#1E293B', lineHeight: 1.42 }}>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Shared Security & Operations Layer */}
        <div className="grid grid-cols-3 gap-5 mt-5">
          {sharedControls.map((c) => (
            <div
              key={c.title}
              className="rounded-xl bg-white px-5 py-4 flex items-stretch gap-3.5"
              style={{ border: '1px solid #CBD5E1' }}
            >
              <div className="shrink-0 rounded-full" style={{ width: '4px', backgroundColor: '#1E3A8A' }} />
              <div>
                <div style={{ fontSize: '15px', fontWeight: 800, color: '#1E3A8A' }}>{c.title}</div>
                <div style={{ fontSize: '13px', color: '#475569', marginTop: '4px', lineHeight: 1.38 }}>
                  {c.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * VibeERP Slide 12: Gói nhỏ nhất 490 nghìn một tháng, ba tháng đầu dùng miễn phí
 */
export function VeSlide12Pricing() {
  const rows = [
    {
      plan: 'Cloud Free',
      price: '0đ trong 3 tháng',
      users: '5',
      infra: 'Dùng chung · Không cần thẻ',
      type: 'cloud',
      highlight: true,
    },
    {
      plan: 'Cloud Starter',
      price: '490.000đ/tháng',
      users: '15',
      infra: '1 vCPU · 2 GB · 40 GB',
      type: 'cloud',
    },
    {
      plan: 'Cloud Business',
      price: '1.290.000đ/tháng',
      users: '50',
      infra: '2 vCPU · 4 GB · 80 GB',
      type: 'cloud',
    },
    {
      plan: 'Cloud Enterprise',
      price: '2.990.000đ/tháng',
      users: '500',
      infra: '4 vCPU · 8 GB · 160 GB · SLA & Sao lưu ngày',
      type: 'cloud',
    },
    {
      plan: 'On-Premise Standard',
      price: '9.900.000đ trả một lần',
      users: '100',
      infra: '1 server nội bộ · License vĩnh viễn',
      type: 'onprem',
    },
    {
      plan: 'On-Premise Multi-Node',
      price: '19.900.000đ trả một lần',
      users: '1.000',
      infra: 'Tối đa 5 server nội bộ · License vĩnh viễn',
      type: 'onprem',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Gói nhỏ nhất 490 nghìn một tháng, ba tháng đầu dùng miễn phí"
      subtitle="Linh hoạt giữa thuê bao Cloud hàng tháng hoặc mua đứt license On-Premise trả một lần"
      footerRight="12 / 14"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div
          className="rounded-2xl bg-white overflow-hidden"
          style={{
            border: '1px solid #CBD5E1',
            boxShadow: '0 10px 28px -8px rgba(15, 23, 42, 0.12)',
          }}
        >
          {/* Table Header */}
          <div
            className="grid grid-cols-12 px-6 py-4 text-white font-bold"
            style={{
              background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)',
              fontSize: '15px',
            }}
          >
            <div className="col-span-3">Gói</div>
            <div className="col-span-3">Giá</div>
            <div className="col-span-2 text-center">Người dùng</div>
            <div className="col-span-4">Hạ tầng</div>
          </div>

          <div className="divide-y divide-slate-200">
            {rows.map((r) => (
              <div
                key={r.plan}
                className="grid grid-cols-12 px-6 py-3.5 items-center"
                style={{
                  backgroundColor: r.highlight
                    ? '#F0FDF4'
                    : r.type === 'onprem'
                      ? '#F8FAFC'
                      : '#FFFFFF',
                }}
              >
                <div
                  className="col-span-3 font-bold"
                  style={{
                    fontSize: '15.5px',
                    color: r.highlight ? '#15803D' : r.type === 'onprem' ? '#1E3A8A' : '#0F172A',
                  }}
                >
                  {r.plan}
                </div>
                <div
                  className="col-span-3 font-extrabold tabular-nums"
                  style={{
                    fontSize: '15.5px',
                    color: r.highlight ? '#16A34A' : '#EA580C',
                  }}
                >
                  {r.price}
                </div>
                <div
                  className="col-span-2 text-center font-mono font-bold tabular-nums"
                  style={{ fontSize: '15px', color: '#0F172A' }}
                >
                  {r.users}
                </div>
                <div className="col-span-4" style={{ fontSize: '14px', color: '#334155' }}>
                  {r.infra}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom 3 Pricing Highlights */}
        <div className="grid grid-cols-3 gap-5 pt-4">
          <div
            className="rounded-xl px-5 py-3 text-center"
            style={{ backgroundColor: '#DCFCE7', border: '1px solid #4ADE80', color: '#166534', fontSize: '13.8px', fontWeight: 700 }}
          >
            Cloud Free: Đủ dựng thử 3 tháng trên dữ liệu thật, không cần thẻ
          </div>
          <div
            className="rounded-xl px-5 py-3 text-center"
            style={{ backgroundColor: '#DBEAFE', border: '1px solid #60A5FA', color: '#1E40AF', fontSize: '13.8px', fontWeight: 700 }}
          >
            Cloud Enterprise: Cam kết dịch vụ (SLA) &amp; sao lưu hằng ngày
          </div>
          <div
            className="rounded-xl px-5 py-3 text-center"
            style={{ backgroundColor: '#FEF3C7', border: '1px solid #F59E0B', color: '#9A3412', fontSize: '13.8px', fontWeight: 700 }}
          >
            On-Premise: Trả một lần, license vĩnh viễn cho mạng nội bộ
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * VibeERP Slide 13: Vài thứ chưa có, nói trước để anh chị tính đường
 */
export function VeSlide13HonestGaps() {
  const gaps = [
    {
      num: '01',
      title: 'Chưa tự động đánh giá lại chênh lệch tỷ giá cuối kỳ',
      status: 'Chưa tự động',
      detail:
        'Đã có bảng tỷ giá và trường nguyên tệ trên bút toán, nhưng bước tự động đánh giá lại cuối kỳ chưa hoàn thiện.',
    },
    {
      num: '02',
      title: 'Chưa nối hóa đơn điện tử, HTKK và chữ ký số',
      status: 'Cần viết kết nối',
      detail:
        'Cần viết thêm kết nối theo đúng nhà cung cấp hóa đơn điện tử và chữ ký số mà doanh nghiệp đang sử dụng.',
    },
    {
      num: '03',
      title: 'Năm tài chính lệch tháng Một chưa hỗ trợ khi nhóm theo kỳ',
      status: 'Đang mở rộng',
      detail:
        'Trường hợp năm tài chính không bắt đầu từ tháng 01 hiện chưa hỗ trợ đầy đủ ở phép nhóm báo cáo theo kỳ.',
    },
    {
      num: '04',
      title: 'Quyền vượt khóa sổ đang chờ chốt chính sách',
      status: 'Chờ chốt chính sách',
      detail:
        'Cơ chế cấp quyền đặc biệt vượt khóa sổ cho trường hợp ngoại lệ đang chờ thống nhất quy chuẩn kiểm toán.',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Vài thứ chưa có, nói trước để anh chị tính đường"
      subtitle="Minh bạch danh sách nợ kỹ thuật hiện tại của sản phẩm để chủ động lập kế hoạch triển khai"
      footerRight="13 / 14"
    >
      <div className="flex flex-col justify-between h-full py-2">
        <div className="grid grid-cols-2 gap-6">
          {gaps.map((g) => (
            <div
              key={g.num}
              className="rounded-2xl bg-white px-6 py-5 flex flex-col justify-between"
              style={{
                border: '1px solid #FDBA74',
                borderTop: '7px solid #EA580C',
                boxShadow: '0 6px 16px rgba(15, 23, 42, 0.05)',
                minHeight: '195px',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-sm font-extrabold" style={{ color: '#EA580C' }}>
                    HẠNG MỤC {g.num}
                  </span>
                  <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#9A3412' }}>
                    {g.status}
                  </span>
                </div>
                <h3
                  className="mt-2.5"
                  style={{
                    fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                    fontSize: '18px',
                    fontWeight: 800,
                    color: '#0F172A',
                    lineHeight: 1.3,
                  }}
                >
                  {g.title}
                </h3>
                <p style={{ fontSize: '14.2px', color: '#475569', marginTop: '10px', lineHeight: 1.48 }}>
                  {g.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="rounded-xl px-6 py-3.5 text-center"
          style={{
            backgroundColor: '#EFF6FF',
            border: '1px solid #60A5FA',
            fontSize: '15px',
            fontWeight: 700,
            color: '#1E3A8A',
          }}
        >
          Mục nào doanh nghiệp cần trong ba tháng tới có thể đưa thẳng vào phạm vi đợt chạy thử.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * VibeERP Slide 14: Đề xuất chạy thử ba tháng trên dữ liệu thật rồi mới quyết (Closing)
 */
export function VeSlide14PilotProposal() {
  const phases = [
    {
      week: 'Tuần 1 – 2',
      title: 'Cài đặt & Nhập số dư đầu kỳ',
      desc: 'Cài đặt hệ thống, nhập bộ danh mục và số dư đầu kỳ.',
    },
    {
      week: 'Tuần 3 – 6',
      title: 'Dựng đối tượng riêng trên Studio',
      desc: 'Tự dựng hoặc dùng AI qua MCP tạo đúng nghiệp vụ đặc thù của doanh nghiệp.',
    },
    {
      week: 'Tuần 7 – 10',
      title: 'Chạy song song thực tế',
      desc: 'Vận hành VibeERP song song với cách làm hiện tại trên dữ liệu thật.',
    },
    {
      week: 'Tuần 11 – 12',
      title: 'So khớp số liệu & Chốt dùng chính thức',
      desc: 'So khớp sổ sách, đánh giá kết quả và quyết định chuyển đổi chính thức.',
    },
  ];

  const decisions = [
    '1. Chọn chế độ kế toán (TT99 / TT133 / TT88)',
    '2. Chọn triển khai Cloud hay On-Premise',
    '3. Cử một người phụ trách phía doanh nghiệp',
    '4. Chuẩn bị 1 bộ dữ liệu thật đã che tên',
  ];

  const rightPanel = (
    <div
      className="h-full flex flex-col justify-between px-7 py-9 text-white"
      style={{ width: '404px', backgroundColor: '#0A6277' }}
    >
      <div>
        <h2
          className="text-center"
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '23px',
            fontWeight: 800,
            letterSpacing: '0.01em',
          }}
        >
          4 Điểm chốt để bắt đầu
        </h2>
        <div
          style={{
            height: '3px',
            backgroundColor: '#FFFFFF',
            marginTop: '14px',
            marginBottom: '20px',
          }}
        />

        <div className="space-y-4">
          {decisions.map((item) => (
            <div
              key={item}
              className="rounded-sm py-5 px-5 text-left"
              style={{
                backgroundColor: '#127389',
                borderTop: '5px solid #F59E0B',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.14)',
                fontSize: '15.5px',
                fontWeight: 700,
                lineHeight: 1.35,
                color: '#FFFFFF',
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-white/25 text-center space-y-1.5">
        <div
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '18px',
            fontWeight: 800,
            letterSpacing: '0.05em',
          }}
        >
          VibeERP
        </div>
        <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#FFFFFF' }}>
          Công ty TNHH Công nghệ DSoft
        </div>
        <div style={{ fontSize: '13px', color: '#E2F1F5' }}>
          Đủ 4 đầu mục — Tuần sau bắt đầu triển khai ngay
        </div>
      </div>
    </div>
  );

  return (
    <SlideFrameDark brand="vibeerp" rightPanel={rightPanel}>
      <div className="px-14 pb-8 pt-2">
        <h1
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '52px',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.05em',
            lineHeight: 1.08,
          }}
        >
          VibeERP
        </h1>
        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '28px',
            fontWeight: 800,
            letterSpacing: '0.02em',
            marginTop: '10px',
            lineHeight: 1.25,
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 50%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          ĐỀ XUẤT CHẠY THỬ 3 THÁNG TRÊN DỮ LIỆU THẬT RỒI MỚI QUYẾT
        </h2>

        <div
          style={{
            height: '1px',
            background: 'linear-gradient(90deg, #38BDF8 0%, rgba(56,189,248,0.15) 100%)',
            marginTop: '22px',
            marginBottom: '26px',
            opacity: 0.6,
          }}
        />

        <div className="grid grid-cols-2 gap-5">
          {phases.map((p) => (
            <div
              key={p.week}
              className="rounded-sm px-5 py-5"
              style={{
                backgroundColor: 'rgba(26, 46, 86, 0.78)',
                borderTop: '5px solid #2AA6B9',
                boxShadow: '0 6px 16px rgba(0, 0, 0, 0.2)',
              }}
            >
              <div
                className="font-mono"
                style={{ fontSize: '12.5px', fontWeight: 700, color: '#56E0C4', letterSpacing: '0.04em' }}
              >
                {p.week}
              </div>
              <div style={{ fontSize: '17px', fontWeight: 800, color: '#FFFFFF', marginTop: '6px' }}>
                {p.title}
              </div>
              <div style={{ fontSize: '13.5px', color: '#CBD5E1', marginTop: '8px', lineHeight: 1.42 }}>
                {p.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}
