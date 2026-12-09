import React from 'react';
import { SlideFrameDark, SlideFrameLight, UseCaseSection } from '../SlidePrimitives';

/**
 * AloGolf Slide 1: Cover
 */
export function AgSlide01Cover() {
  return (
    <SlideFrameDark brand="alogolf">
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
            Bộ slide giới thiệu sản phẩm
          </span>
          <div
            style={{
              width: '280px',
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
          AloGolf
        </h1>

        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '36px',
            fontWeight: 800,
            letterSpacing: '0.02em',
            lineHeight: 1.28,
            marginTop: '12px',
            maxWidth: '960px',
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 48%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          ĐIỀU HÀNH SÂN GOLF TRÊN MỘT HỆ THỐNG THAY VÌ NĂM CUỐN SỔ
        </h2>

        <div
          className="mt-7 space-y-1"
          style={{
            fontSize: '18px',
            color: '#CBD5E1',
            letterSpacing: '0.03em',
            lineHeight: 1.5,
          }}
        >
          <p>Đặt sân · Zalo OA · Kiosk Bag Tag · Nhịp chơi GPS · App Caddie · POS &amp; Hội viên</p>
        </div>

        <div className="mt-11 grid grid-cols-3 gap-12">
          <AgCoverFeatureCard
            label="Đặt sân & Zalo OA"
            icon={
              <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
                <rect x="9" y="11" width="30" height="27" rx="3" stroke="#6EE7B7" strokeWidth="2" />
                <path
                  d="M9 19h30M17 8v6M31 8v6M16 26h6M26 26h6M16 32h10"
                  stroke="#6EE7B7"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            }
          />
          <AgCoverFeatureCard
            label="Kiosk Bag Tag & GPS"
            icon={
              <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="22" r="10" stroke="#6EE7B7" strokeWidth="2" />
                <circle cx="24" cy="22" r="3.5" fill="#6EE7B7" />
                <path d="M24 32v9M16 41h16" stroke="#6EE7B7" strokeWidth="2" strokeLinecap="round" />
              </svg>
            }
          />
          <AgCoverFeatureCard
            label="POS · Hội viên · App"
            icon={
              <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
                <rect x="10" y="12" width="28" height="24" rx="3" stroke="#6EE7B7" strokeWidth="2" />
                <path
                  d="M10 20h28M16 28h8M29 28h3"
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

function AgCoverFeatureCard({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <div
      className="relative rounded-xl overflow-hidden flex flex-col items-center justify-center px-3"
      style={{
        width: '215px',
        height: '112px',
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
          fontSize: '13.5px',
          fontWeight: 600,
          color: '#E2E8F0',
          letterSpacing: '0.01em',
        }}
      >
        {label}
      </span>
    </div>
  );
}

/**
 * AloGolf Slide 2: Giờ cao điểm, không ai biết flight nào đang tắc
 */
export function AgSlide02Problem() {
  const problems = [
    {
      num: '01',
      title: 'Đặt sân thủ công',
      headline: 'Tee time ghi sổ giấy, khách gọi điện đặt',
      desc: 'Quầy lễ tân quá tải điện thoại giờ cao điểm, dễ chồng giờ hoặc sai thông tin nhóm khách.',
      headerGradient: 'linear-gradient(90deg, #0284C7 0%, #091D4A 100%)',
      borderColor: '#3B82F6',
      dotColor: '#2563EB',
    },
    {
      num: '02',
      title: 'Điều phối mù trên sân',
      headline: 'Bốn flight cùng lúc, chỉ biết qua bộ đàm',
      desc: 'Không nhìn thấy toàn cảnh vị trí từng nhóm; flight bị tắc ở hố nào chỉ phát hiện khi khách đã phản ánh.',
      headerGradient: 'linear-gradient(90deg, #0D9488 0%, #22C55E 100%)',
      borderColor: '#4ADE80',
      dotColor: '#16A34A',
    },
    {
      num: '03',
      title: 'Xếp ca rời rạc',
      headline: 'Caddie xếp ca bằng bảng dán tường',
      desc: 'Khó cập nhật đột xuất khi khách đổi giờ hoặc hủy lượt; ghi điểm và theo dõi lượt chơi trên sổ tay.',
      headerGradient: 'linear-gradient(90deg, #F59E0B 0%, #EA580C 100%)',
      borderColor: '#FB923C',
      dotColor: '#EA580C',
    },
    {
      num: '04',
      title: 'Chốt doanh thu phân mảnh',
      headline: 'Cuối tháng ghép doanh thu sân, nhà hàng, tủ đồ bằng tay',
      desc: 'Mỗi bộ phận giữ một sổ riêng khiến kế toán phải đối soát thủ công từng lượt trả tiền và công nợ.',
      headerGradient: 'linear-gradient(90deg, #E11D48 0%, #F97316 100%)',
      borderColor: '#FCA5A5',
      dotColor: '#DC2626',
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="Giờ cao điểm, không ai biết flight nào đang tắc"
      subtitle="Không sân nào thiếu việc — Chỉ thiếu một nơi nhìn được toàn cảnh cùng lúc từ lễ tân ra đến từng hố"
      footerRight="2 / 15"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-2 gap-6">
          {problems.map((p) => (
            <div
              key={p.num}
              className="rounded-2xl bg-white overflow-hidden flex flex-col"
              style={{
                border: `1px solid ${p.borderColor}`,
                boxShadow: '0 6px 18px rgba(15, 23, 42, 0.05)',
              }}
            >
              <div
                className="px-6 py-3.5 text-white flex items-center justify-between"
                style={{ background: p.headerGradient }}
              >
                <span style={{ fontSize: '16px', fontWeight: 800, letterSpacing: '0.02em' }}>
                  {p.title}
                </span>
                <span className="font-mono tabular-nums" style={{ fontSize: '18px', fontWeight: 800, opacity: 0.9 }}>
                  {p.num}
                </span>
              </div>
              <div className="px-6 py-5 flex-1 flex flex-col justify-between">
                <div className="flex items-start gap-3">
                  <span
                    className="shrink-0 mt-2"
                    style={{
                      width: '8px',
                      height: '8px',
                      backgroundColor: p.dotColor,
                      display: 'inline-block',
                    }}
                  />
                  <h3 style={{ fontSize: '17.5px', fontWeight: 800, color: '#0F172A', lineHeight: 1.35 }}>
                    {p.headline}
                  </h3>
                </div>
                <p
                  style={{
                    fontSize: '14px',
                    color: '#475569',
                    marginTop: '10px',
                    lineHeight: 1.48,
                    paddingLeft: '20px',
                  }}
                >
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-3" style={{ fontSize: '15.5px', color: '#B43B24', fontWeight: 600 }}>
          Thay vì năm cuốn sổ tách rời, ban điều hành cần một bức tranh xuyên suốt theo thời gian thực.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * AloGolf Slide 3: Từ lúc khách đặt sân đến lúc ra về nằm trong một hệ thống
 */
export function AgSlide03UnifiedJourney() {
  const stages = [
    {
      num: '01',
      title: 'CHẶNG 1 · ĐẶT SÂN & TRẢ TIỀN TRƯỚC',
      desc: 'Khách chủ động chọn khung giờ tee time trống, đường chơi 9 hay 18 hố và thanh toán hoặc đặt cọc trước khi ra sân.',
      sleeveBg: '#12265E',
      titleColor: '#12265E',
      tagBg: '#12265E',
      tags: ['Tự đặt 24/7', 'Xác nhận Zalo OA'],
    },
    {
      num: '02',
      title: 'CHẶNG 2 · CHECK-IN LỄ TÂN HOẶC KIOSK BẰNG BAG TAG',
      desc: 'Quét mã bag tag riêng theo từng túi gậy để nhận đúng khách, giảm hàng chờ sáng cuối tuần và giao túi chuẩn xác cho caddie.',
      sleeveBg: '#3D64A3',
      titleColor: '#1E3A8A',
      tagBg: '#3D64A3',
      tags: ['Quét thẻ nhanh', 'Không nhầm túi gậy'],
    },
    {
      num: '03',
      title: 'CHẶNG 3 · BẢNG NHỊP CHƠI CẬP NHẬT LIÊN TỤC TRONG SÂN',
      desc: 'GPS gắn trên xe buggy báo vị trí từng flight theo thời gian thực; cảnh báo ngay khi vượt định mức hoặc có SOS.',
      sleeveBg: '#0EA5E9',
      titleColor: '#0284C7',
      tagBg: '#0EA5E9',
      tags: ['Bản đồ GPS live', 'Caddie nhập điểm App'],
    },
    {
      num: '04',
      title: 'CHẶNG 4 · RA VỀ THANH TOÁN MỘT LẦN, ĐỦ CHỨNG TỪ',
      desc: 'Gom phí sân, xe, caddie, nhà hàng và tủ đồ về đúng lượt chơi — số cuối ngày tự khớp, xuất VAT và đối soát từng giao dịch.',
      sleeveBg: '#0D9488',
      titleColor: '#0F766E',
      tagBg: '#0D9488',
      tags: ['1 hóa đơn trọn lượt', 'Số cuối ngày tự khớp'],
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="Từ lúc khách đặt sân đến lúc ra về nằm trong một hệ thống"
      subtitle="Gộp bốn chặng đang rời rạc thành một dòng dữ liệu liền mạch — Không phải dò lại lượt trả hay còn nợ"
      footerRight="3 / 15"
    >
      <div className="flex flex-col justify-between h-full py-1 px-6">
        <div className="space-y-4">
          {stages.map((st) => (
            <div
              key={st.num}
              className="relative rounded-2xl overflow-hidden flex items-stretch"
              style={{
                backgroundColor: st.sleeveBg,
                padding: '9px 0 0 14px',
                boxShadow: '0 6px 18px rgba(15, 23, 42, 0.08)',
              }}
            >
              <div
                className="shrink-0 flex flex-col items-center justify-center py-2 pr-3"
                style={{ width: '64px' }}
              >
                <span
                  className="tabular-nums"
                  style={{
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    fontSize: '26px',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    lineHeight: 1,
                  }}
                >
                  {st.num}
                </span>
              </div>

              <div className="flex-1 bg-white rounded-tl-xl rounded-br-2xl px-6 py-3.5 flex items-center justify-between gap-6">
                <div className="min-w-0 flex-1">
                  <h3
                    style={{
                      fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                      fontSize: '17px',
                      fontWeight: 800,
                      color: st.titleColor,
                      lineHeight: 1.25,
                    }}
                  >
                    {st.title}
                  </h3>
                  <p className="mt-1.5" style={{ fontSize: '14px', color: '#334155', lineHeight: 1.42 }}>
                    {st.desc}
                  </p>
                </div>

                <div className="shrink-0 flex flex-col gap-2" style={{ width: '225px' }}>
                  {st.tags.map((tag) => (
                    <div
                      key={tag}
                      className="rounded-lg px-3.5 py-2 text-center text-white"
                      style={{
                        backgroundColor: st.tagBg,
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
      </div>
    </SlideFrameLight>
  );
}

/**
 * AloGolf Slide 4: Khách tự chọn giờ đánh và trả tiền trước khi ra sân
 */
export function AgSlide04BookingPayment() {
  const slots = [
    { time: '06:30', course: 'Đường A → B · 18 hố', price: '2.450.000đ', status: 'Còn 2 chỗ', open: true },
    { time: '06:40', course: 'Đường A → B · 18 hố', price: '2.450.000đ', status: 'Hết chỗ · Chờ', open: false },
    { time: '07:10', course: 'Đường C · 9 hố', price: '1.350.000đ', status: 'Còn 4 chỗ', open: true },
    { time: '13:20', course: 'Đường B → C · 18 hố', price: '1.950.000đ', status: 'Giá chiều', open: true },
  ];

  const capabilities = [
    {
      num: '01',
      title: 'Lịch tee time theo đường chơi, 9 hay 18 hố',
      desc: 'Hiển thị giờ trống chính xác theo từng đường sân (A, B, C) và gói số hố khách chọn.',
      color: '#1D4ED8',
    },
    {
      num: '02',
      title: 'Bảng giá linh hoạt theo khung giờ & ngày',
      desc: 'Tự áp dụng giá ngày thường, cuối tuần, giờ sáng sớm hay khung twilight buổi chiều.',
      color: '#0284C7',
    },
    {
      num: '03',
      title: 'Giữ đủ 3 cách thu tiền quen dùng',
      desc: 'Cho phép sân cấu hình trả đủ trước, đặt cọc giữ chỗ, hoặc thanh toán khi ra về.',
      color: '#0D9488',
    },
    {
      num: '04',
      title: 'Hết chỗ tự động vào danh sách chờ',
      desc: 'Không bỏ lỡ khách giờ đẹp — có slot hủy là hệ thống hỗ trợ xếp khách từ waitlist ngay.',
      color: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="Khách tự chọn giờ đánh và trả tiền trước khi ra sân"
      subtitle="Giải phóng điện thoại cho quầy lễ tân — Vẫn giữ trọn 3 hình thức thu tiền quen thuộc của sân"
      footerRight="4 / 15"
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        {/* Left: Tee Time Booking Preview Card */}
        <div className="col-span-6 flex flex-col gap-3.5">
          <div
            className="rounded-2xl bg-slate-950 text-slate-100 p-5"
            style={{
              border: '1px solid #334155',
              boxShadow: '0 14px 32px -8px rgba(15, 23, 42, 0.22)',
            }}
          >
            <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2.5 mb-3">
              <span className="font-semibold text-white">Lịch Tee Time · Thứ Bảy</span>
              <span className="text-emerald-400 font-mono">9 / 18 Hố · Waitlist</span>
            </div>

            <div className="space-y-2.5">
              {slots.map((s) => (
                <div
                  key={s.time}
                  className="rounded-xl bg-slate-900 border border-slate-800 px-4 py-2.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-extrabold text-sky-400 tabular-nums">
                      {s.time}
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-white">{s.course}</div>
                      <div className="text-[11px] font-mono text-amber-300 tabular-nums mt-0.5">
                        {s.price}
                      </div>
                    </div>
                  </div>
                  <span
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-md shrink-0"
                    style={{
                      backgroundColor: s.open ? 'rgba(16, 185, 129, 0.16)' : 'rgba(245, 158, 11, 0.16)',
                      color: s.open ? '#6EE7B7' : '#FCD34D',
                    }}
                  >
                    {s.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {['Trả đủ trước', 'Đặt cọc giữ giờ', 'Trả khi ra về'].map((mode) => (
              <div
                key={mode}
                className="rounded-xl bg-white px-3 py-3 text-center"
                style={{ border: '1px solid #93C5FD', fontSize: '13.5px', fontWeight: 800, color: '#1E3A8A' }}
              >
                {mode}
              </div>
            ))}
          </div>
        </div>

        {/* Right: 4 Key Points */}
        <div className="col-span-6 space-y-3.5">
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
                style={{ backgroundColor: c.color }}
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
      </div>
    </SlideFrameLight>
  );
}

/**
 * AloGolf Slide 5: Xác nhận và nhắc giờ ra sân qua Zalo, khách không phải gọi lại
 */
export function AgSlide05ZaloOa() {
  return (
    <SlideFrameLight
      brand="alogolf"
      title="Xác nhận và nhắc giờ ra sân qua Zalo, khách không phải gọi lại"
      subtitle="Gửi trực tiếp qua Zalo OA riêng của từng sân — Kèm mã QR, giờ tee, số hố và lịch nhắc check-in tự động"
      footerRight="5 / 15"
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        {/* Left: Authentic Zalo OA Message Mockup */}
        <div className="col-span-6 flex justify-center">
          <div
            className="w-full max-w-[490px] rounded-2xl overflow-hidden bg-white"
            style={{
              border: '1px solid #CBD5E1',
              boxShadow: '0 16px 36px -8px rgba(15, 23, 42, 0.16)',
            }}
          >
            <div
              className="px-5 py-3.5 text-white flex items-center justify-between"
              style={{ background: 'linear-gradient(90deg, #0068FF 0%, #0284C7 100%)' }}
            >
              <div>
                <div style={{ fontSize: '15px', fontWeight: 800 }}>Zalo OA · Sân Golf [Tên Sân Riêng]</div>
                <div style={{ fontSize: '11.5px', opacity: 0.9 }}>Tin nhắn xác nhận &amp; nhắc giờ tự động</div>
              </div>
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-white/20">OA</span>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div style={{ fontSize: '16px', fontWeight: 800, color: '#0F172A' }}>
                    Xác nhận lượt đặt sân thành công
                  </div>
                  <div style={{ fontSize: '13.5px', color: '#334155' }}>
                    Giờ tee: <strong className="font-mono text-blue-700">06:30 · Thứ Bảy</strong>
                  </div>
                  <div style={{ fontSize: '13.5px', color: '#334155' }}>
                    Đường chơi: <strong>Đường A → B (18 hố)</strong>
                  </div>
                  <div style={{ fontSize: '13.5px', color: '#334155' }}>
                    Mã đặt chỗ: <strong className="font-mono">AG-2409-081</strong>
                  </div>
                </div>

                {/* Stylized Vector QR Badge */}
                <div
                  className="w-24 h-24 rounded-xl bg-slate-950 p-2.5 flex items-center justify-center shrink-0"
                  aria-label="Mã QR lượt đặt"
                >
                  <svg width="72" height="72" viewBox="0 0 36 36" fill="none">
                    <rect x="2" y="2" width="10" height="10" stroke="#FFFFFF" strokeWidth="2.2" />
                    <rect x="5" y="5" width="4" height="4" fill="#38BDF8" />
                    <rect x="24" y="2" width="10" height="10" stroke="#FFFFFF" strokeWidth="2.2" />
                    <rect x="27" y="5" width="4" height="4" fill="#38BDF8" />
                    <rect x="2" y="24" width="10" height="10" stroke="#FFFFFF" strokeWidth="2.2" />
                    <rect x="5" y="27" width="4" height="4" fill="#38BDF8" />
                    <rect x="16" y="4" width="4" height="4" fill="#FFFFFF" />
                    <rect x="16" y="12" width="4" height="8" fill="#6EE7B7" />
                    <rect x="24" y="16" width="4" height="4" fill="#FFFFFF" />
                    <rect x="30" y="16" width="4" height="10" fill="#FFFFFF" />
                    <rect x="16" y="26" width="8" height="4" fill="#FFFFFF" />
                    <rect x="26" y="28" width="8" height="6" fill="#6EE7B7" />
                  </svg>
                </div>
              </div>

              <div
                className="rounded-xl px-4 py-3 flex items-center justify-between"
                style={{ backgroundColor: '#EFF6FF', border: '1px solid #93C5FD' }}
              >
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#1E3A8A' }}>
                  Nhắc check-in tự động trước giờ tee
                </span>
                <span className="font-mono text-xs font-extrabold text-sky-700">
                  Số phút do sân cấu hình
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Structured Value Card */}
        <div className="col-span-6 h-full flex items-center">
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
            <div className="flex-1 flex flex-col justify-between pl-10 pr-6 py-6">
              <div>
                <h2
                  style={{
                    fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                    fontSize: '18px',
                    fontWeight: 800,
                    color: '#0284C7',
                    textTransform: 'uppercase',
                  }}
                >
                  TRẢI NGHIỆM ZALO RIÊNG CHO TỪNG SÂN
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
                  Đúng kênh khách Việt mở mỗi ngày
                </p>

                <div className="mt-5">
                  <UseCaseSection
                    title="Tự động hóa nhắc giờ & xác nhận"
                    bullets={[
                      'Tin xác nhận gửi kèm mã QR của lượt đặt ngay sau khi chốt giờ',
                      'Nhắc trước giờ check-in theo đúng số phút sân chủ động thiết lập',
                      'Khách mở Zalo là thấy ngay giờ tee và số hố, không cần gọi lại lễ tân',
                    ]}
                  />
                  <UseCaseSection
                    title="Giữ trọn thương hiệu của sân"
                    bullets={[
                      'Mỗi sân sử dụng Zalo OA riêng, tuyệt đối không lẫn thương hiệu',
                      'Đội ngũ AloGolf hỗ trợ đăng ký mẫu tin ZNS với Zalo cùng sân',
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
                Giảm mạnh cuộc gọi xác nhận · Khách đến đúng giờ tee
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}
