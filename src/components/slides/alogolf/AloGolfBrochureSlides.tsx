import React from 'react';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const BROCHURE_FOOTER = 'Công ty TNHH Công nghệ DSoft · AloGolf · Product Brochure · Tài liệu giới thiệu tóm tắt';

/**
 * Brochure Slide 1: Cover
 */
export function AgBrochure01Cover() {
  const highlights = [
    { label: 'Đặt sân & Trả trước', sub: 'Tee time · 9/18 hố · Waitlist' },
    { label: 'Kiosk & Zalo OA', sub: 'Quét Bag Tag · QR tự động' },
    { label: 'GPS Nhịp chơi Live', sub: '3 mốc · 6 trạng thái · 46 module' },
  ];

  return (
    <SlideFrameDark brand="alogolf">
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
            Product Brochure · Tài liệu giới thiệu sản phẩm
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
            lineHeight: 1.08,
          }}
        >
          AloGolf
        </h1>

        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '33px',
            fontWeight: 800,
            letterSpacing: '0.02em',
            lineHeight: 1.3,
            marginTop: '12px',
            maxWidth: '980px',
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 48%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          PHẦN MỀM ĐIỀU HÀNH SÂN GOLF: TỪ LÚC KHÁCH ĐẶT TEE TIME ĐẾN LÚC THANH TOÁN RA VỀ
        </h2>

        <p
          className="mt-6 max-w-4xl"
          style={{
            fontSize: '17px',
            color: '#CBD5E1',
            lineHeight: 1.55,
          }}
        >
          Sân golf thường chạy bằng năm công cụ rời: sổ tee time, bảng xếp ca caddie, bộ đàm, phần
          mềm bán hàng và Excel. AloGolf gộp lại thành một luồng, để con số cuối ngày tự khớp và
          người trực sân nhìn được toàn cảnh.
        </p>

        <div className="mt-10 grid grid-cols-3 gap-8">
          {highlights.map((h) => (
            <div
              key={h.label}
              className="relative rounded-xl overflow-hidden flex flex-col items-center justify-center px-5"
              style={{
                width: '255px',
                height: '102px',
                background: 'rgba(13, 25, 50, 0.76)',
                border: '1px solid rgba(56, 189, 248, 0.45)',
              }}
            >
              <div
                className="absolute top-0 left-0 right-0"
                style={{
                  height: '7px',
                  background: 'linear-gradient(90deg, #34D399 0%, #38BDF8 50%, #3B82F6 100%)',
                }}
              />
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#FFFFFF', marginTop: '6px' }}>
                {h.label}
              </div>
              <div style={{ fontSize: '12.5px', color: '#94A3B8', marginTop: '4px' }}>{h.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

/**
 * Brochure Slide 2: Bốn việc giảm tải rõ nhất
 */
export function AgBrochure02FourWins() {
  const wins = [
    {
      num: '01',
      title: 'Khách tự đặt và trả tiền trước',
      body: 'Lịch tee time theo từng đường chơi, chọn 9 hoặc 18 hố, giá khác nhau theo khung giờ và ngày. Khách trả đủ, đặt cọc hoặc trả khi ra về. Hết chỗ thì vào danh sách chờ.',
      headerGradient: 'linear-gradient(90deg, #0284C7 0%, #091D4A 100%)',
      borderColor: '#3B82F6',
    },
    {
      num: '02',
      title: 'Zalo xác nhận và nhắc giờ',
      body: 'Tin xác nhận kèm mã QR của lượt đặt, nhắc trước giờ check-in theo số phút sân cấu hình. Mỗi sân dùng Zalo OA riêng, không lẫn thương hiệu.',
      headerGradient: 'linear-gradient(90deg, #0D9488 0%, #22C55E 100%)',
      borderColor: '#4ADE80',
    },
    {
      num: '03',
      title: 'Kiosk quét bag tag thay vì nhập sổ',
      body: 'Khách đến quét thẻ để mở lượt chơi, ra về quét lại để thanh toán. Mọi lần đổi trạng thái đều lưu vết đầy đủ theo lịch sử thẻ.',
      headerGradient: 'linear-gradient(90deg, #F59E0B 0%, #EA580C 100%)',
      borderColor: '#FB923C',
    },
    {
      num: '04',
      title: 'Bảng nhịp chơi biết flight nào chậm ngay lúc chậm',
      body: 'GPS trên xe buggy gửi vị trí qua MQTT; hệ thống nhận ba mốc tee, fairway, green cho từng hố và hiện sáu trạng thái từ đang chờ đến SOS.',
      headerGradient: 'linear-gradient(90deg, #1E3A8A 0%, #0EA5E9 100%)',
      borderColor: '#60A5FA',
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="Bốn việc giảm tải rõ nhất cho đội vận hành sân"
      subtitle="Xử lý trực tiếp các điểm tốn nhân lực nhất từ khâu đặt giờ đến điều phối trong sân"
      footerLeft={BROCHURE_FOOTER}
      footerRight="2 / 5"
    >
      <div className="grid grid-cols-2 gap-6 py-2">
        {wins.map((w) => (
          <div
            key={w.num}
            className="rounded-2xl bg-white overflow-hidden flex flex-col"
            style={{
              border: `1px solid ${w.borderColor}`,
              boxShadow: '0 6px 18px rgba(15, 23, 42, 0.05)',
              minHeight: '220px',
            }}
          >
            <div
              className="px-6 py-3.5 text-white flex items-center justify-between"
              style={{ background: w.headerGradient }}
            >
              <span style={{ fontSize: '17px', fontWeight: 800 }}>{w.title}</span>
              <span className="font-mono text-lg font-extrabold opacity-90">{w.num}</span>
            </div>
            <div className="px-6 py-6 flex-1 flex items-center">
              <p style={{ fontSize: '15.2px', color: '#334155', lineHeight: 1.55 }}>{w.body}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Brochure Slide 3: Đã có trong bản giao
 */
export function AgBrochure03DeliveredScope() {
  const items = [
    'Đặt sân và tee time theo giá khung giờ, theo ngày, theo đường chơi; cọc hoặc trả sau.',
    'Check-in và check-out ở quầy lễ tân hoặc kiosk; bag tag cấp theo lượt đặt.',
    'Caddie có lịch ca, đăng ký ca, phân công, nhận túi gậy, nhập điểm và bấm giờ cú đánh.',
    'Nhịp chơi hiện bản đồ và danh sách flight theo thời gian thực, cảnh báo chậm theo định mức từng hố.',
    'Tài chính gồm phí sân, xe, caddie, nhà hàng, tủ đồ; POS, hóa đơn VAT và kho.',
    'Hội viên có gói, hợp đồng, phí định kỳ và lịch sử chơi của từng khách.',
    'Báo cáo gồm chờ tee và thời gian chơi từng hố, thời gian round theo flight, hiệu suất đường chơi, khung giờ; xuất CSV và Excel.',
    'Phân quyền 46 module, tám nhóm quyền, nhật ký kiểm toán.',
    'App khách chơi để xem điểm, đặt lại, xem bảng tin và bạn chơi.',
    'App caddie để xem lịch làm việc, flight hôm nay và bảng điểm.',
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="Đã có đầy đủ trong bản giao AloGolf"
      subtitle="10 nhóm năng lực hoàn chỉnh — Phủ trọn vận hành quầy, sân, caddie, tài chính và trải nghiệm golfer"
      footerLeft={BROCHURE_FOOTER}
      footerRight="3 / 5"
    >
      <div className="grid grid-cols-2 gap-x-6 gap-y-3.5 py-1">
        {items.map((text, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-white px-5 py-3.5 flex items-start gap-3.5"
            style={{
              border: '1px solid #CBD5E1',
              boxShadow: '0 3px 10px rgba(15, 23, 42, 0.04)',
            }}
          >
            <span
              className="w-7 h-7 rounded-lg font-mono text-xs font-extrabold text-white flex items-center justify-center shrink-0 mt-0.5"
              style={{ backgroundColor: idx < 5 ? '#1E3A8A' : '#0D9488' }}
            >
              {String(idx + 1).padStart(2, '0')}
            </span>
            <p style={{ fontSize: '14px', color: '#1E293B', lineHeight: 1.42 }}>{text}</p>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Brochure Slide 4: Điều kiện để chạy
 */
export function AgBrochure04Prerequisites() {
  const rows = [
    {
      item: 'GPS trên xe',
      req: 'Thiết bị gắn xe buggy gửi vị trí qua MQTT. Chưa có thì bắt đầu từ đặt sân, check-in và thu tiền.',
      accent: '#1D4ED8',
    },
    {
      item: 'Bản đồ',
      req: 'Tài khoản Mapbox. Thiếu token thì bảng nhịp chơi không hiện bản đồ.',
      accent: '#0284C7',
    },
    {
      item: 'Thanh toán',
      req: 'PayOS hoặc SePay. Muốn cổng khác phải viết thêm.',
      accent: '#0D9488',
    },
    {
      item: 'Zalo',
      req: 'Zalo OA của sân và mẫu tin đã được Zalo duyệt.',
      accent: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="Điều kiện hạ tầng & tích hợp để vận hành"
      subtitle="Nêu rõ 4 điều kiện đầu vào để sân chuẩn bị trước — Có thể triển khai theo lộ trình từng phần"
      footerLeft={BROCHURE_FOOTER}
      footerRight="4 / 5"
    >
      <div className="flex flex-col justify-between h-full py-2">
        <div
          className="rounded-2xl bg-white overflow-hidden"
          style={{
            border: '1px solid #CBD5E1',
            boxShadow: '0 10px 26px -8px rgba(15, 23, 42, 0.1)',
          }}
        >
          <div
            className="grid grid-cols-12 px-7 py-4 text-white font-bold"
            style={{
              background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)',
              fontSize: '15.5px',
            }}
          >
            <div className="col-span-3">Hạng mục</div>
            <div className="col-span-9">Yêu cầu triển khai</div>
          </div>

          <div className="divide-y divide-slate-200">
            {rows.map((r) => (
              <div key={r.item} className="grid grid-cols-12 px-7 py-5 items-center bg-white">
                <div className="col-span-3 flex items-center gap-3">
                  <span
                    className="w-2.5 h-8 rounded-full shrink-0"
                    style={{ backgroundColor: r.accent }}
                  />
                  <span style={{ fontSize: '16.5px', fontWeight: 800, color: '#0F172A' }}>
                    {r.item}
                  </span>
                </div>
                <div className="col-span-9" style={{ fontSize: '15px', color: '#334155', lineHeight: 1.48 }}>
                  {r.req}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="rounded-xl px-6 py-4 text-center"
          style={{
            backgroundColor: '#EFF6FF',
            border: '1px solid #60A5FA',
            fontSize: '15px',
            fontWeight: 700,
            color: '#1E3A8A',
          }}
        >
          Chưa gắn thiết bị GPS ngay vẫn có thể vận hành toàn bộ đặt sân, Zalo OA, Kiosk Check-in và Tài chính POS trước.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Brochure Slide 5: Liên hệ & Chuẩn bị khảo sát
 */
export function AgBrochure05Contact() {
  const prepItems = [
    { num: '01', label: 'Số hố của sân', desc: 'Ví dụ: 9, 18, 27 hoặc 36 hố và cách chia đường chơi.' },
    { num: '02', label: 'Số tee time mỗi ngày', desc: 'Lượng lượt phát bóng ngày thường và giờ cao điểm cuối tuần.' },
    { num: '03', label: 'Hiện trạng thiết bị GPS', desc: 'Sân đã gắn thiết bị GPS trên xe buggy hay dự kiến bổ sung sau.' },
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
            fontSize: '22px',
            fontWeight: 800,
          }}
        >
          3 Thông tin cần chuẩn bị
        </h2>
        <div style={{ height: '3px', backgroundColor: '#FFFFFF', marginTop: '14px', marginBottom: '20px' }} />

        <div className="space-y-4">
          {prepItems.map((item) => (
            <div
              key={item.num}
              className="rounded-sm p-4"
              style={{
                backgroundColor: '#127389',
                borderTop: '5px solid #F59E0B',
              }}
            >
              <div className="font-mono text-xs font-bold text-amber-300">THÔNG TIN {item.num}</div>
              <div style={{ fontSize: '16px', fontWeight: 800, marginTop: '4px' }}>{item.label}</div>
              <div style={{ fontSize: '13px', color: '#E2F1F5', marginTop: '4px', lineHeight: 1.4 }}>
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-white/25 text-center space-y-1">
        <div style={{ fontSize: '17px', fontWeight: 800, letterSpacing: '0.06em' }}>AloGolf</div>
        <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#FFFFFF' }}>
          Công ty TNHH Công nghệ DSoft
        </div>
        <div style={{ fontSize: '12.5px', color: '#E2F1F5' }}>
          Báo giá theo quy mô sân và số xe gắn thiết bị
        </div>
      </div>
    </div>
  );

  return (
    <SlideFrameDark brand="alogolf" rightPanel={rightPanel}>
      <div className="px-14 pb-8 pt-2">
        <span
          style={{
            fontSize: '14px',
            fontWeight: 700,
            color: '#56E0C4',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          Liên hệ tư vấn &amp; báo giá
        </span>
        <h1
          className="mt-2"
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '52px',
            fontWeight: 800,
            color: '#FFFFFF',
            lineHeight: 1.1,
          }}
        >
          AloGolf
        </h1>
        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '26px',
            fontWeight: 800,
            marginTop: '10px',
            lineHeight: 1.3,
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 50%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          BÁO GIÁ THEO QUY MÔ SÂN &amp; SỐ XE GẮN THIẾT BỊ
        </h2>

        <div
          style={{
            height: '1px',
            background: 'linear-gradient(90deg, #38BDF8 0%, rgba(56,189,248,0.15) 100%)',
            marginTop: '22px',
            marginBottom: '26px',
            opacity: 0.65,
          }}
        />

        <div className="space-y-3">
          {[
            { label: 'Đơn vị phát triển', value: 'Công ty TNHH Công nghệ DSoft' },
            { label: 'Người liên hệ', value: 'Đại diện kinh doanh & triển khai AloGolf' },
            { label: 'Điện thoại / Zalo', value: 'Cung cấp theo đầu mối phụ trách khu vực' },
            { label: 'Email tiếp nhận', value: 'Nhận khảo sát sơ bộ & lịch demo trực tiếp tại sân' },
          ].map((c) => (
            <div
              key={c.label}
              className="rounded-xl px-6 py-4 flex items-center justify-between gap-4"
              style={{
                backgroundColor: 'rgba(26, 46, 86, 0.78)',
                borderLeft: '5px solid #2AA6B9',
              }}
            >
              <span style={{ fontSize: '15px', fontWeight: 700, color: '#56E0C4' }}>{c.label}</span>
              <span style={{ fontSize: '15px', color: '#E2E8F0', fontWeight: 600 }}>{c.value}</span>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}
