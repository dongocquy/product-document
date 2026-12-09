import React from 'react';
import { SlideFrameLight, UseCaseSection } from '../SlidePrimitives';

/**
 * AloGolf Slide 6: Khách quét bag tag ở kiosk, lễ tân không phải nhập tay
 */
export function AgSlide06KioskBagTag() {
  const steps = [
    {
      num: '01',
      title: 'Cấp Bag Tag riêng theo lượt đặt',
      desc: 'Mỗi túi gậy được gắn một mã bag tag duy nhất khớp thẳng với lượt đặt của khách.',
      accent: '#1D4ED8',
    },
    {
      num: '02',
      title: 'Quét tại Kiosk để mở lượt chơi',
      desc: 'Kiosk tự nhận diện đúng khách, xác nhận thông tin và kích hoạt lượt chơi chỉ trong vài giây.',
      accent: '#0284C7',
    },
    {
      num: '03',
      title: 'Ra về quét lại để thanh toán',
      desc: 'Gom toàn bộ chi phí phát sinh trong buổi theo đúng mã bag tag để thanh toán nhanh một lần.',
      accent: '#0D9488',
    },
    {
      num: '04',
      title: 'Lưu vết đầy đủ mọi lần đổi trạng thái',
      desc: 'Ghi nhận thời điểm nhận túi, ra tee, về sân và trả túi — loại bỏ hoàn toàn nhầm túi giữa các khách.',
      accent: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="Khách quét bag tag ở kiosk, lễ tân không phải nhập tay"
      subtitle="Giải tỏa hàng chờ sáng cuối tuần — Quét thẻ, nhận túi gậy, ra tee nhanh gọn và không nhầm khách"
      footerRight="6 / 15"
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        {/* Left: 4 Bag Tag Lifecycle Cards */}
        <div className="col-span-7 space-y-3.5">
          {steps.map((s) => (
            <div
              key={s.num}
              className="rounded-2xl bg-white px-5 py-4 flex items-start gap-4"
              style={{
                border: '1px solid #CBD5E1',
                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)',
              }}
            >
              <div
                className="w-10 h-10 rounded-xl text-white font-mono font-extrabold text-sm flex items-center justify-center shrink-0 mt-0.5"
                style={{ backgroundColor: s.accent }}
              >
                {s.num}
              </div>
              <div className="min-w-0">
                <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0F172A', lineHeight: 1.25 }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: '13.8px', color: '#475569', marginTop: '4px', lineHeight: 1.42 }}>
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Impact Card */}
        <div className="col-span-5 h-full flex items-center">
          <div
            className="relative w-full rounded-2xl overflow-hidden"
            style={{
              backgroundColor: '#F3F6FA',
              border: '1px solid #93C5FD',
              boxShadow: '0 6px 20px rgba(30, 58, 138, 0.06)',
              minHeight: '415px',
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
                  HIỆU QUẢ VẬN HÀNH QUẦY CHECK-IN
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
                  Rõ rệt nhất vào khung giờ cao điểm cuối tuần
                </p>

                <div className="mt-5">
                  <UseCaseSection
                    title="Tối ưu nhân sự lễ tân"
                    bullets={[
                      'Một nhân viên trực kiosk thay thế được hai người nhập sổ tay',
                      'Rút ngắn hàng chờ khi nhiều flight đến cùng lúc sáng thứ bảy',
                    ]}
                  />
                  <UseCaseSection
                    title="Kiểm soát túi gậy chính xác"
                    bullets={[
                      'Khách đến → Quét thẻ → Nhận túi → Ra tee liền mạch',
                      'Không còn tình trạng giao nhầm túi của khách này sang khách khác',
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
                100% lượt check-in &amp; bàn giao túi có dấu vết số
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * AloGolf Slide 7: Bảng nhịp chơi cho biết flight nào chậm ngay lúc nó chậm
 */
export function AgSlide07PaceOfPlay() {
  const flights = [
    { id: 'FL-04', hole: 'Hố 07 · Fairway', pace: 'Đúng nhịp', delta: '-02p', color: '#10B981' },
    { id: 'FL-05', hole: 'Hố 06 · Green', pace: 'Hơi chậm', delta: '+09p', color: '#F59E0B' },
    { id: 'FL-06', hole: 'Hố 05 · Tee', pace: 'Tắc / SOS', delta: '+18p', color: '#EF4444' },
    { id: 'FL-07', hole: 'Hố 04 · Fairway', pace: 'Đúng nhịp', delta: '+00p', color: '#10B981' },
  ];

  const statuses = ['Đang chờ', 'Đúng nhịp', 'Chậm nhẹ', 'Vượt định mức', 'Cảnh báo tắc', 'SOS khẩn cấp'];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="Bảng nhịp chơi cho biết flight nào chậm ngay lúc nó chậm"
      subtitle="GPS xe buggy cập nhật liên tục — Đo đủ 3 mốc Tee · Fairway · Green và 6 trạng thái từ Đang chờ đến SOS"
      footerRight="7 / 15"
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        {/* Left: Live Pace-of-Play Monitor Panel */}
        <div className="col-span-7 flex flex-col gap-3.5">
          <div
            className="rounded-2xl bg-slate-950 text-slate-100 p-5"
            style={{
              border: '1px solid #334155',
              boxShadow: '0 14px 32px -8px rgba(15, 23, 42, 0.22)',
            }}
          >
            <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2.5 mb-3">
              <span className="font-semibold text-white">Bảng điều hành Nhịp chơi (Live GPS)</span>
              <span className="font-mono text-emerald-400">Tee → Fairway → Green</span>
            </div>

            <div className="space-y-2.5">
              {flights.map((f) => (
                <div
                  key={f.id}
                  className="rounded-xl bg-slate-900 border border-slate-800 px-4 py-3 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-sm font-extrabold text-sky-400">{f.id}</span>
                    <span className="text-xs font-medium text-slate-200">{f.hole}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-slate-400 tabular-nums">{f.delta}</span>
                    <span
                      className="text-xs font-bold px-2.5 py-1 rounded-md min-w-[96px] text-center"
                      style={{
                        backgroundColor: `${f.color}24`,
                        color: f.color,
                      }}
                    >
                      {f.pace}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 6 States Strip */}
          <div className="grid grid-cols-6 gap-2">
            {statuses.map((st, idx) => (
              <div
                key={st}
                className="rounded-lg py-2 px-1.5 text-center font-semibold"
                style={{
                  backgroundColor: idx === 5 ? '#FEE2E2' : idx >= 3 ? '#FEF3C7' : '#EFF6FF',
                  border: `1px solid ${idx === 5 ? '#F87171' : idx >= 3 ? '#F59E0B' : '#93C5FD'}`,
                  color: idx === 5 ? '#B91C1C' : idx >= 3 ? '#9A3412' : '#1E3A8A',
                  fontSize: '11.5px',
                }}
              >
                {st}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Marshal Operational Highlights */}
        <div className="col-span-5 h-full flex items-center">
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
                    fontSize: '17.5px',
                    fontWeight: 800,
                    color: '#0284C7',
                    textTransform: 'uppercase',
                  }}
                >
                  ĐIỀU PHỐI MARSHAL CHỦ ĐỘNG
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
                  Biết chính xác cần chạy tới hố nào trước
                </p>

                <div className="mt-5">
                  <UseCaseSection
                    title="Dữ liệu thời gian thực từ xe buggy"
                    bullets={[
                      'GPS trên xe gửi tọa độ liên tục về bản đồ và danh sách điều hành',
                      'Tự động ghi nhận ba mốc trên mỗi hố: tee, fairway, green',
                    ]}
                  />
                  <UseCaseSection
                    title="Cảnh báo trực quan theo định mức"
                    bullets={[
                      'Flight vượt định mức thời gian tự đổi màu cảnh báo trên bảng',
                      'Vượt ngưỡng nặng tự nâng lên trạng thái SOS để marshal xử lý ngay',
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
                Xử lý điểm tắc ngay khi phát sinh · Không chờ khách phàn nàn
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * AloGolf Slide 8: Caddie nhận flight và nhập điểm trên điện thoại
 */
export function AgSlide08CaddieApp() {
  const cards = [
    {
      num: '01',
      title: 'Xem lịch ca, đăng ký ca, nhận phân công',
      sub: 'Chủ động ca làm việc ngoài sân',
      headerGradient: 'linear-gradient(90deg, #5BB7EB 0%, #0D47A1 100%)',
      borderColor: '#3B82F6',
      bulletColor: '#2563EB',
      bullets: [
        'Caddie mở app xem lịch ca và flight được phân công trong ngày',
        'Đăng ký ca trực tiếp trên điện thoại, bỏ bảng giấy dán tường',
      ],
    },
    {
      num: '02',
      title: 'Quét bag tag để nhận túi gậy',
      sub: 'Khớp đúng khách & đúng bộ gậy',
      headerGradient: 'linear-gradient(90deg, #0D9488 0%, #6CD158 100%)',
      borderColor: '#4ADE80',
      bulletColor: '#16A34A',
      bullets: [
        'Dùng camera điện thoại quét mã bag tag khi nhận túi từ khu vực bag drop',
        'Hệ thống xác nhận bàn giao tức thời, lưu đủ lịch sử trách nhiệm',
      ],
    },
    {
      num: '03',
      title: 'Bấm giờ từng mốc cú đánh (tùy chọn)',
      sub: 'Bật/tắt linh hoạt theo chính sách sân',
      headerGradient: 'linear-gradient(90deg, #F86D5E 0%, #FDBA74 100%)',
      borderColor: '#FDBA74',
      bulletColor: '#F43F5E',
      bullets: [
        'Nếu sân muốn đo chi tiết nhịp từng cú đánh, bật thêm các mốc bấm giờ',
        'Bổ sung dữ liệu thực tế hỗ trợ điều phối nhịp chơi chuyên sâu',
      ],
    },
    {
      num: '04',
      title: 'Bảng điểm về hệ thống ngay khi nhập',
      sub: 'Không còn chép tay cuối ngày',
      headerGradient: 'linear-gradient(90deg, #6EA0F7 0%, #99EEF5 100%)',
      borderColor: '#7DD3FC',
      bulletColor: '#60A5FA',
      bullets: [
        'Caddie nhập điểm từng hố ngay trên sân; dữ liệu đồng bộ về trung tâm',
        'Cuối ngày số liệu đã nằm sẵn trong báo cáo và hồ sơ vòng đấu của khách',
      ],
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="Caddie nhận flight và nhập điểm trên điện thoại"
      subtitle="Thiết kế riêng cho nhân sự làm việc ngoài sân — Không ngồi máy tính, không chép lại sổ tay cuối ngày"
      footerRight="8 / 15"
    >
      <div className="grid grid-cols-2 gap-6 py-2">
        {cards.map((c) => (
          <div
            key={c.num}
            className="rounded-2xl bg-white overflow-hidden flex flex-col"
            style={{
              border: `1px solid ${c.borderColor}`,
              boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
            }}
          >
            <div className="px-6 py-4 text-white flex items-center justify-between" style={{ background: c.headerGradient }}>
              <div>
                <h3
                  style={{
                    fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                    fontSize: '18.5px',
                    fontWeight: 800,
                    lineHeight: 1.2,
                  }}
                >
                  {c.title}
                </h3>
                <div style={{ fontSize: '12.5px', fontStyle: 'italic', opacity: 0.92, marginTop: '3px' }}>
                  {c.sub}
                </div>
              </div>
              <span className="font-mono text-xl font-extrabold opacity-85 shrink-0">{c.num}</span>
            </div>

            <div className="px-7 py-5 flex-1">
              <ul className="space-y-3">
                {c.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      className="shrink-0 mt-1.5"
                      style={{
                        width: '6.5px',
                        height: '6.5px',
                        backgroundColor: c.bulletColor,
                        display: 'inline-block',
                      }}
                    />
                    <span style={{ fontSize: '14.5px', color: '#1E293B', lineHeight: 1.42 }}>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * AloGolf Slide 9: Tiền của một lượt chơi gom về một chỗ
 */
export function AgSlide09UnifiedBilling() {
  const feeTypes = [
    { num: '01', name: 'Phí sân (Green Fee)', desc: 'Áp tự động theo khung giờ, ngày và gói hội viên' },
    { num: '02', name: 'Phí xe Buggy', desc: 'Gắn đúng xe và số người chia sẻ trong lượt chơi' },
    { num: '03', name: 'Phí Caddie', desc: 'Tự động khớp theo phân công caddie phục vụ flight' },
    { num: '04', name: 'Nhà hàng POS', desc: 'Đơn gọi món tại nhà hàng hoặc kiosk giữa sân đẩy thẳng về lượt' },
    { num: '05', name: 'Tủ đồ & Dịch vụ thêm', desc: 'Thuê gậy, bóng, locker gom trọn vào cùng một folio' },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="Tiền của một lượt chơi gom về một chỗ"
      subtitle="Gom 5 loại phí vào đúng một lượt chơi — POS nhà hàng, xuất hóa đơn VAT và đối soát tự động từng giao dịch"
      footerRight="9 / 15"
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        {/* Left: 5 Fee Categories */}
        <div className="col-span-7 space-y-2.5">
          {feeTypes.map((f) => (
            <div
              key={f.num}
              className="rounded-xl bg-white px-5 py-3 flex items-center gap-4"
              style={{
                border: '1px solid #CBD5E1',
                boxShadow: '0 4px 10px rgba(15, 23, 42, 0.04)',
              }}
            >
              <div
                className="w-10 h-10 rounded-lg font-mono text-sm font-extrabold text-white flex items-center justify-center shrink-0"
                style={{ background: 'linear-gradient(135deg, #1E3A8A 0%, #0284C7 100%)' }}
              >
                {f.num}
              </div>
              <div className="min-w-0">
                <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#0F172A' }}>{f.name}</div>
                <div style={{ fontSize: '13.2px', color: '#475569', marginTop: '2px' }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: POS, VAT & Payment Gateways */}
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
                  THANH TOÁN &amp; ĐỐI SOÁT TỰ ĐỘNG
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
                  Biết chính xác lãi/doanh thu của từng lượt chơi
                </p>

                <div className="mt-5">
                  <UseCaseSection
                    title="POS Nhà hàng & Hóa đơn VAT"
                    bullets={[
                      'Tích hợp POS nhà hàng ngay trong hệ thống, không cần phần mềm rời',
                      'Hỗ trợ xuất hóa đơn VAT đầy đủ khi khách thanh toán ra về',
                    ]}
                  />
                  <UseCaseSection
                    title="Cổng thanh toán PayOS & SePay"
                    bullets={[
                      'Nhận chuyển khoản QR tự động qua PayOS và SePay',
                      'Đối soát chính xác theo từng giao dịch — không còn dò sao kê thủ công',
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
                1 lượt chơi · 5 đầu phí · Đối soát khớp tự động 100%
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * AloGolf Slide 10: Hội viên và gói chơi nằm cùng chỗ với lịch đặt sân
 */
export function AgSlide10Memberships() {
  const pillars = [
    {
      num: '01',
      title: 'Hồ sơ hội viên, gói, hợp đồng & phí định kỳ',
      badge: 'Quản lý trọn vòng đời hội viên',
      badgeColor: '#1D4ED8',
      ribbon: 'linear-gradient(135deg, #2563EB 0%, #1E3A8A 100%)',
      border: '#3B82F6',
      desc: 'Lưu tập trung hạng thẻ, số buổi còn lại trong gói, hợp đồng dài hạn và lịch nhắc đóng phí định kỳ.',
    },
    {
      num: '02',
      title: 'Khách quen tự hiện ngay khi đặt sân',
      badge: 'Nhận diện tức thì tại quầy',
      badgeColor: '#0D9488',
      ribbon: 'linear-gradient(135deg, #0D9488 0%, #22C55E 100%)',
      border: '#4ADE80',
      desc: 'Ngay khi lễ tân chọn tên hoặc số điện thoại, hệ thống hiện rõ số buổi còn lại và tình trạng đóng phí.',
    },
    {
      num: '03',
      title: 'Lịch sử chơi đầy đủ của từng khách',
      badge: 'Chăm sóc cá nhân hóa',
      badgeColor: '#EA580C',
      ribbon: 'linear-gradient(135deg, #F59E0B 0%, #EA580C 100%)',
      border: '#FB923C',
      desc: 'Tra cứu nhanh khách hay đánh khung giờ nào, lần trước chơi đường hố nào và các sở thích dịch vụ.',
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="Hội viên và gói chơi nằm cùng chỗ với lịch đặt sân"
      subtitle="Sân golf sống bằng khách quay lại — Mọi thông tin hội viên hiển thị ngay tại thời điểm đặt tee time"
      footerRight="10 / 15"
    >
      <div className="flex flex-col justify-between h-full py-2">
        <div className="grid grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div
              key={p.num}
              className="relative rounded-2xl bg-white overflow-hidden flex flex-col justify-between"
              style={{
                border: `1px solid ${p.border}`,
                boxShadow: '0 6px 18px rgba(15, 23, 42, 0.05)',
                minHeight: '320px',
              }}
            >
              <div
                className="absolute top-0 left-0"
                style={{
                  width: '66px',
                  height: '56px',
                  background: p.ribbon,
                  clipPath: 'polygon(0 0, 100% 0, 0 100%)',
                }}
              />
              <span
                className="absolute top-2 left-2.5 tabular-nums text-white"
                style={{ fontSize: '18px', fontWeight: 800, lineHeight: 1 }}
              >
                {p.num}
              </span>

              <div className="px-6 pt-6 pb-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3
                    className="pl-10"
                    style={{
                      fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                      fontSize: '18.5px',
                      fontWeight: 800,
                      color: '#0F172A',
                      lineHeight: 1.3,
                    }}
                  >
                    {p.title}
                  </h3>

                  <div
                    className="mt-4 rounded-lg py-2 px-3 text-center"
                    style={{
                      backgroundColor: '#F1F5F9',
                      color: p.badgeColor,
                      fontSize: '13.5px',
                      fontWeight: 700,
                    }}
                  >
                    {p.badge}
                  </div>

                  <p style={{ fontSize: '14.5px', color: '#334155', marginTop: '16px', lineHeight: 1.5 }}>
                    {p.desc}
                  </p>
                </div>
              </div>

              <div style={{ height: '7px', background: p.ribbon }} />
            </div>
          ))}
        </div>

        <div
          className="rounded-2xl px-8 py-4 flex items-center justify-between gap-4"
          style={{ backgroundColor: '#0F172A', color: '#E2E8F0' }}
        >
          <div style={{ fontSize: '14px' }}>
            <strong className="text-sky-400">Hiển thị ngay khi đặt lịch:</strong> Số buổi còn lại trong
            gói · Tình trạng đóng phí định kỳ · Lần gần nhất chơi đường hố nào
          </div>
          <span className="text-xs font-mono text-emerald-400 shrink-0">Không tra chéo sổ rời</span>
        </div>
      </div>
    </SlideFrameLight>
  );
}
