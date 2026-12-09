import React from 'react';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const WP_FOOTER = 'Công ty TNHH Công nghệ DSoft · AloGolf · Sách trắng (Whitepaper v1.0) · Quản trị nhịp chơi tại sân golf Việt Nam';

/**
 * Whitepaper Slide 1: Cover & Tóm tắt điều hành
 */
export function AgWp01Cover() {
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
            Whitepaper v1.0 · Sách trắng quản trị nhịp chơi sân golf Việt Nam
          </span>
          <div
            style={{
              width: '340px',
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
            fontSize: '50px',
            fontWeight: 800,
            color: '#FFFFFF',
            lineHeight: 1.14,
            maxWidth: '980px',
          }}
        >
          Nhịp chơi không phải cảm giác: đo bằng gì và trả giá ra sao
        </h1>

        <p
          className="mt-6 max-w-4xl"
          style={{ fontSize: '17px', color: '#CBD5E1', lineHeight: 1.55 }}
        >
          Phần lớn sân golf Việt Nam quản nhịp chơi bằng bộ đàm và kinh nghiệm của marshal. AloGolf
          đo nhịp chơi bằng vị trí xe buggy qua ba mốc tee, fairway, green — biến cảm giác thành dữ
          liệu trả lời chính xác: hố nào tắc, khung giờ nào chậm, flight nào cần can thiệp ngay.
        </p>

        <div className="mt-9 grid grid-cols-3 gap-7">
          {[
            ['3 Mốc mỗi hố', 'Tách rõ Thời gian chờ Tee & Thời gian chơi trong hố'],
            ['6 Trạng thái', 'Ngưỡng mặc định +60s · +180s · +300s tính từ checkpoint'],
            ['12 Tuần đo chuẩn', '4 KPI kiểm chứng thực địa trước khi đặt mục tiêu giảm giờ'],
          ].map(([title, sub]) => (
            <div
              key={title}
              className="rounded-xl p-5 text-left"
              style={{
                width: '280px',
                background: 'rgba(13, 25, 50, 0.78)',
                border: '1px solid rgba(56, 189, 248, 0.42)',
                borderTop: '5px solid #38BDF8',
              }}
            >
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#56E0C4' }}>{title}</div>
              <div style={{ fontSize: '13px', color: '#E2E8F0', marginTop: '6px', lineHeight: 1.45 }}>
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
 * Whitepaper Slide 2: §1 Vì sao nhịp chơi là bài toán tiền & §2 Vì sao ghi chép tay thất bại
 */
export function AgWp02MoneyAndManualFlaws() {
  const flaws = [
    {
      title: 'Mẫu quá thưa',
      desc: 'Chỉ có giờ vào tee và giờ kết thúc thì không biết chậm ở hố nào: 30 phút chậm có thể do 1 hố tắc 25 phút hoặc cả vòng chậm đều.',
    },
    {
      title: 'Người ghi bận đúng lúc cần nhất',
      desc: 'Vào giờ cao điểm, người ghi sổ chính là người đang phải chạy đi xử lý sự cố — dữ liệu bị khuyết đúng khung giờ nóng.',
    },
    {
      title: 'Không đối chiếu được dữ liệu',
      desc: 'Sổ giấy không nối với lượt đặt, caddie hay hóa đơn; muốn so khung 7–9h sáng với 12–14h phải ngồi đếm thủ công.',
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="1. Nhịp chơi là bài toán tiền · 2. Vì sao ghi chép tay thất bại"
      subtitle="Một flight chậm 20 phút kéo dây chuyền chờ tee, dồn nhà hàng và trễ lượt cuối ngày"
      footerLeft={WP_FOOTER}
      footerRight="2 / 10"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1">
        <div
          className="col-span-6 rounded-2xl bg-white p-6 flex flex-col justify-between"
          style={{ border: '1px solid #3B82F6', borderTop: '7px solid #1E3A8A' }}
        >
          <div className="space-y-4">
            <h2 style={{ fontSize: '19px', fontWeight: 800, color: '#1E3A8A' }}>
              1. Không chỉ trải nghiệm — là công suất bán tee time
            </h2>
            <p style={{ fontSize: '14.5px', color: '#334155', lineHeight: 1.52 }}>
              Mỗi khung giờ chỉ có số chỗ cố định. Sân thường đối phó bằng ba cách: giãn tee time,
              tăng giá giờ cao điểm, hoặc thêm marshal — cả ba đều là cách chấp nhận vấn đề thay vì
              nhìn thấy nguyên nhân gốc.
            </p>
            <div className="rounded-xl p-4" style={{ backgroundColor: '#EFF6FF', border: '1px solid #93C5FD' }}>
              <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#1E40AF' }}>
                Điểm mù 15–20 phút giữa hai vòng tuần tra
              </div>
              <p style={{ fontSize: '13.5px', color: '#334155', marginTop: '5px', lineHeight: 1.45 }}>
                Marshal đi một vòng sân mất 15–20 phút. Giữa hai lần đi không ai biết flight nào
                đang tắc — khi phát hiện thì đã quá muộn để điều chỉnh trong ngày.
              </p>
            </div>
          </div>
          <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#B43B24' }}>
            Sân không thiếu nỗ lực — sân thiếu dữ liệu thời gian thực theo từng hố.
          </div>
        </div>

        <div
          className="col-span-6 rounded-2xl bg-white p-6 flex flex-col justify-between"
          style={{ border: '1px solid #FB923C', borderTop: '7px solid #EA580C' }}
        >
          <h2 style={{ fontSize: '19px', fontWeight: 800, color: '#9A3412' }}>
            2. Ba chỗ hỏng của việc ghi giờ thủ công
          </h2>
          <div className="space-y-3.5 my-auto">
            {flaws.map((f, i) => (
              <div
                key={f.title}
                className="rounded-xl p-4 flex items-start gap-3.5"
                style={{ backgroundColor: '#FFF7ED', border: '1px solid #FED7AA' }}
              >
                <span className="font-mono text-sm font-extrabold text-orange-700 mt-0.5">0{i + 1}</span>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 800, color: '#0F172A' }}>{f.title}</div>
                  <p style={{ fontSize: '13.4px', color: '#475569', marginTop: '3px', lineHeight: 1.42 }}>
                    {f.desc}
                  </p>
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
 * Whitepaper Slide 3: §3 Cách đo bằng vị trí xe buggy (4 bước)
 */
export function AgWp03FourStepMeasurement() {
  const steps = [
    ['01 · Nhận', 'Đọc tọa độ, tốc độ, thời điểm qua MQTT; ghép serial thiết bị với xe và sân', 'Biết xe nào đang ở đâu'],
    ['02 · Định vị', 'So tọa độ với polygon vùng tee, fairway, green của từng hố', 'Biết hố hiện tại và chặng hiện tại'],
    ['03 · Chốt mốc', 'Ghi checkpoint khi xe vào vùng, khi đủ xe, hoặc khi hết thời gian chờ', 'Có mốc thời gian chuẩn cho từng hố'],
    ['04 · Tính trạng thái', 'So thời gian chơi với định mức hố cộng ngưỡng cảnh báo', 'Một trạng thái duy nhất cho mỗi flight'],
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="3. Cách đo nhịp chơi bằng GPS xe buggy theo 4 bước"
      subtitle="Ba mốc trên mỗi hố tách bạch hai bài toán quản trị hoàn toàn khác nhau: Chờ ở Tee vs Chơi trong Hố"
      footerLeft={WP_FOOTER}
      footerRight="3 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1 gap-4">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-6 py-3 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '14px' }}
          >
            <div className="col-span-2">Bước</div>
            <div className="col-span-6">Việc hệ thống xử lý</div>
            <div className="col-span-4">Kết quả đầu ra</div>
          </div>
          <div className="divide-y divide-slate-200">
            {steps.map(([s, task, res], i) => (
              <div
                key={s}
                className="grid grid-cols-12 px-6 py-3.5 items-center"
                style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
              >
                <div className="col-span-2 font-mono text-xs font-extrabold text-[#1E3A8A]">{s}</div>
                <div className="col-span-6 pr-3" style={{ fontSize: '13.8px', color: '#0F172A' }}>{task}</div>
                <div className="col-span-4 font-bold text-[#0F766E]" style={{ fontSize: '13.6px' }}>{res}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <div className="rounded-xl p-4" style={{ backgroundColor: '#EFF6FF', border: '1px solid #60A5FA' }}>
            <div style={{ fontSize: '15px', fontWeight: 800, color: '#1E3A8A' }}>Thời gian chờ ở Tee cao</div>
            <p style={{ fontSize: '13.4px', color: '#334155', marginTop: '4px', lineHeight: 1.42 }}>
              Nguyên nhân đến từ lịch phát bóng quá dày — cần điều chỉnh khoảng cách tee time theo khung giờ.
            </p>
          </div>
          <div className="rounded-xl p-4" style={{ backgroundColor: '#F0FDF4', border: '1px solid #4ADE80' }}>
            <div style={{ fontSize: '15px', fontWeight: 800, color: '#166534' }}>Thời gian chơi trong Hố lâu</div>
            <p style={{ fontSize: '13.4px', color: '#334155', marginTop: '4px', lineHeight: 1.42 }}>
              Nguyên nhân do hố khó, caddie chậm hoặc nhóm khách chơi chậm — nếu chỉ đo tổng thời gian vòng hai nguyên nhân này sẽ trộn lẫn.
            </p>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 4: §4 Sáu trạng thái và ngưỡng 60/180/300 giây
 */
export function AgWp04StatesAndThresholds() {
  const states = [
    { name: 'Đang chuẩn bị', cond: 'Xe di chuyển ra tee hoặc giữa các hố', bg: '#E2E8F0', fg: '#334155' },
    { name: 'Chờ phát bóng', cond: 'Đã tới tee, chưa vào fairway', bg: '#DBEAFE', fg: '#1E40AF' },
    { name: 'Đang chơi', cond: 'Trong fairway hoặc green, trong định mức', bg: '#DCFCE7', fg: '#166534' },
    { name: 'Hơi chậm', cond: 'Vượt định mức hố từ 60 giây', bg: '#FEF9C3', fg: '#854D0E' },
    { name: 'Chậm', cond: 'Vượt định mức từ 180 giây', bg: '#FFEDD5', fg: '#9A3412' },
    { name: 'SOS', cond: 'Vượt định mức từ 300 giây', bg: '#FEE2E2', fg: '#991B1B' },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="4. Sáu trạng thái duy nhất & Ngưỡng mặc định 60 / 180 / 300 giây"
      subtitle="Tính từ checkpoint đã chốt thay vì tọa độ tức thời để loại bỏ hiện tượng nhấp nháy màu do nhiễu GPS"
      footerLeft={WP_FOOTER}
      footerRight="4 / 10"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1">
        <div className="col-span-7 space-y-2.5 flex flex-col justify-center">
          {states.map((s) => (
            <div
              key={s.name}
              className="rounded-xl px-5 py-3.5 flex items-center justify-between gap-4"
              style={{ backgroundColor: s.bg }}
            >
              <span style={{ fontSize: '15px', fontWeight: 800, color: s.fg, minWidth: '145px' }}>{s.name}</span>
              <span style={{ fontSize: '14px', color: '#0F172A', flex: 1, fontWeight: 500 }}>{s.cond}</span>
            </div>
          ))}
        </div>

        <div className="col-span-5 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white p-5" style={{ border: '1px solid #60A5FA', borderTop: '6px solid #1E3A8A' }}>
            <div style={{ fontSize: '16px', fontWeight: 800, color: '#1E3A8A' }}>
              Chốt ngưỡng cùng Marshal trước khi bật
            </div>
            <p style={{ fontSize: '13.8px', color: '#334155', marginTop: '8px', lineHeight: 1.5 }}>
              Sân đồi núi có thể cần ngưỡng rộng hơn sân đồng bằng. Sân chỉnh được tự do — điều quan
              trọng là thống nhất trước với đội marshal, không bật rồi mới giải thích.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5" style={{ border: '1px solid #14B8A6', borderTop: '6px solid #0D9488' }}>
            <div style={{ fontSize: '16px', fontWeight: 800, color: '#0F766E' }}>
              Chống nhảy màu từ nhiễu GPS tức thời
            </div>
            <p style={{ fontSize: '13.8px', color: '#334155', marginTop: '8px', lineHeight: 1.5 }}>
              Trạng thái chỉ tính dựa trên các checkpoint đã chốt, không nhảy liên tục khi một gói
              tín hiệu GPS bị dao động đột ngột.
            </p>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 5: §5 Dữ liệu mở ra 5 câu hỏi mới & 5 nhóm báo cáo
 */
export function AgWp05AnalyticsQuestions() {
  const questions = [
    'Hố nào có thời gian chơi trung bình cao nhất, và cao vào khung giờ nào?',
    'Tỷ lệ flight bỏ qua fairway ở hố nào — dấu hiệu hố quá dài hoặc thiết kế chặng chưa hợp lý?',
    'Thời gian chuyển giữa hai hố nào dài bất thường — dấu hiệu thiếu đường hoặc tắc cục bộ?',
    'Khung giờ nào có tỷ lệ chậm cao nhất để điều chỉnh khoảng cách tee time?',
    'Flight nào chậm thường xuyên để làm việc mang tính hỗ trợ với caddie hoặc khách?',
  ];

  const reportGroups = [
    '1. Sự kiện chuyển hố',
    '2. Phân tích thời gian',
    '3. Thời gian round theo flight',
    '4. Flight theo đường chơi',
    '5. Tốc độ chơi (Pace)',
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="5. Năm câu hỏi quản trị & Năm nhóm báo cáo vận hành"
      subtitle="Khi đã có checkpoint từng hố, những câu trước đây phải họp đoán nay có ngay bảng số liệu"
      footerLeft={WP_FOOTER}
      footerRight="5 / 10"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1">
        <div className="col-span-8 space-y-3 flex flex-col justify-center">
          {questions.map((q, i) => (
            <div
              key={i}
              className="rounded-xl bg-white px-5 py-3.5 flex items-start gap-4"
              style={{ border: '1px solid #CBD5E1', borderLeft: '6px solid #1E3A8A' }}
            >
              <span className="font-mono text-sm font-extrabold text-sky-700 mt-0.5">Q{i + 1}</span>
              <span style={{ fontSize: '14.5px', color: '#0F172A', lineHeight: 1.42, fontWeight: 600 }}>{q}</span>
            </div>
          ))}
        </div>

        <div className="col-span-4 rounded-2xl bg-slate-950 text-white p-6 flex flex-col justify-between" style={{ border: '1px solid #334155' }}>
          <div>
            <div className="font-mono text-xs font-extrabold text-emerald-400">ANALYTICS REPORTS</div>
            <h3 className="mt-1.5" style={{ fontSize: '18px', fontWeight: 800 }}>
              Năm nhóm báo cáo sẵn có
            </h3>
            <div className="mt-4 space-y-2.5">
              {reportGroups.map((g) => (
                <div key={g} className="rounded-lg bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm font-semibold text-sky-200">
                  {g}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 rounded-lg bg-sky-600/20 border border-sky-500/40 px-4 py-2.5 text-center text-xs font-bold text-sky-300">
            Xuất trực tiếp CSV &amp; Excel cho cuộc họp vận hành
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 6: §6 Phần khó nhất không phải phần mềm
 */
export function AgWp06HardestParts() {
  const factors = [
    {
      num: '01',
      title: 'Đủ thiết bị GPS trên xe',
      desc: 'Sân 20 xe mà chỉ gắn 10 xe thì 10 flight còn lại mù hoàn toàn. Nên gắn phủ theo nhóm xe chạy giờ cao điểm trước hoặc gắn đủ toàn bộ rồi mới bật.',
      accent: '#1D4ED8',
    },
    {
      num: '02',
      title: 'Hiệu chỉnh vùng thực địa',
      desc: 'Polygon tee, fairway, green phải vẽ khớp địa hình thật. Vẽ sai khiến xe ở green bị tính là fairway — bắt buộc có người ra sân đo, không làm từ văn phòng.',
      accent: '#0D9488',
    },
    {
      num: '03',
      title: 'Niềm tin của đội Marshal',
      desc: 'Nếu bảng báo chậm sai một flight đang chơi bình thường, marshal sẽ bỏ qua bảng. Phải ngồi cùng marshal đối chiếu vài ngày và chỉnh ngưỡng trước khi vận hành chính thức.',
      accent: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="6. Phần khó nhất của bài toán nhịp chơi không phải phần mềm"
      subtitle="Ba yếu tố thực địa quyết định hệ thống có được sử dụng thật hay trở thành màn hình trang trí"
      footerLeft={WP_FOOTER}
      footerRight="6 / 10"
    >
      <div className="flex flex-col justify-between h-full py-2 gap-5">
        <div className="grid grid-cols-3 gap-6 flex-1">
          {factors.map((f) => (
            <div
              key={f.num}
              className="rounded-2xl bg-white p-6 flex flex-col justify-between"
              style={{ border: '1px solid #CBD5E1', borderTop: `8px solid ${f.accent}` }}
            >
              <div>
                <span className="font-mono text-sm font-extrabold" style={{ color: f.accent }}>
                  YẾU TỐ {f.num}
                </span>
                <h3 className="mt-2" style={{ fontSize: '18.5px', fontWeight: 800, color: '#0F172A' }}>
                  {f.title}
                </h3>
                <p style={{ fontSize: '14.2px', color: '#475569', marginTop: '10px', lineHeight: 1.52 }}>
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="rounded-xl px-6 py-4 flex items-center justify-between gap-6"
          style={{ backgroundColor: '#EFF6FF', border: '1px solid #60A5FA' }}
        >
          <span style={{ fontSize: '14.5px', fontWeight: 800, color: '#1E3A8A', flexShrink: 0 }}>
            Cơ chế dự phòng khi GPS mất tín hiệu:
          </span>
          <span style={{ fontSize: '14px', color: '#334155', lineHeight: 1.4 }}>
            Caddie bấm tay mốc cú đánh hoặc mốc hố trên App Caddie để dữ liệu vẫn vào hệ thống, giúp sân không bị mù hoàn toàn khi thiết bị gặp sự cố.
          </span>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 7: §7 Nối nhịp chơi với Lượt đặt, Caddie và Thanh toán
 */
export function AgWp07ConnectingOperations() {
  const links = [
    {
      title: 'Nối với Lượt đặt (Booking)',
      desc: 'Biết ngay flight chậm thuộc khung giờ nào, khách đặt qua kênh nào và có phải nhóm khách quen hay hội viên hay không.',
      color: '#1E3A8A',
    },
    {
      title: 'Nối với Đội ngũ Caddie',
      desc: 'Phát hiện flight chậm có đi kèm caddie mới hay caddie đang quá tải ca — dùng dữ liệu để đào tạo và điều phối công bằng, không dùng để phạt.',
      color: '#0D9488',
    },
    {
      title: 'Nối với Thanh toán & Doanh thu',
      desc: 'Biết chính xác một ngày thu bao nhiêu trên bao nhiêu tee time đã bán để đo chỉ số cốt lõi: Doanh thu trên mỗi giờ sân (quan trọng hơn tổng doanh thu).',
      color: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="7. Giá trị thật khi nối Nhịp chơi với Đặt sân, Caddie & Thanh toán"
      subtitle="AloGolf đặt cả bốn mảng trên một hệ thống duy nhất nên dữ liệu tự liên thông mà không cần dự án tích hợp"
      footerLeft={WP_FOOTER}
      footerRight="7 / 10"
    >
      <div className="flex flex-col justify-between h-full py-2 gap-5">
        <div className="grid grid-cols-3 gap-6 flex-1">
          {links.map((l, i) => (
            <div
              key={l.title}
              className="rounded-2xl bg-white p-6 flex flex-col justify-between"
              style={{ border: '1px solid #CBD5E1', borderTop: `8px solid ${l.color}` }}
            >
              <div>
                <div className="font-mono text-xs font-extrabold" style={{ color: l.color }}>
                  LIÊN KẾT 0{i + 1}
                </div>
                <h3 className="mt-2" style={{ fontSize: '18px', fontWeight: 800, color: '#0F172A' }}>
                  {l.title}
                </h3>
                <p style={{ fontSize: '14.5px', color: '#334155', marginTop: '10px', lineHeight: 1.55 }}>
                  {l.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="rounded-2xl px-7 py-4 text-center text-white"
          style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0D9488 100%)', fontSize: '15.5px', fontWeight: 700 }}
        >
          Chỉ số quản trị cốt lõi: Doanh thu trên mỗi giờ sân = Tổng nguồn thu hợp nhất ÷ Tổng giờ sân phục vụ
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 8: §8 Bốn giới hạn cần nói trước
 */
export function AgWp08KnownLimits() {
  const limits = [
    {
      num: '01',
      title: 'Độ chính xác GPS dân dụng',
      desc: 'Sai số vài mét đến vài chục mét; vùng tee & green nhỏ có thể làm chậm thời điểm chốt mốc. Hệ thống bù bằng thời gian chờ và quy tắc chốt nhưng không xóa hoàn toàn sai số vật lý.',
    },
    {
      num: '02',
      title: 'Thiết bị hỏng, pin yếu & mất sóng',
      desc: 'Xe hỏng, cạn pin hoặc khuất sóng đều làm khuyết telemetry — cần quy trình kiểm tra thiết bị đầu ngày và ghi nhận xe mất tín hiệu.',
    },
    {
      num: '03',
      title: 'Hạ tầng Production một node',
      desc: 'Phiên bản hiện tại chạy một replica mỗi service trên một node manager, chưa có bằng chứng chịu tải nhiều node; sân quy mô rất lớn cần khảo sát riêng.',
    },
    {
      num: '04',
      title: 'Không thay quyết định con người',
      desc: 'Hệ thống chỉ báo chính xác flight chậm; quyết định kéo flight, đổi caddie hay chấp nhận chậm vì thời tiết vẫn thuộc quyền người trực sân.',
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="8. Bốn giới hạn vật lý & vận hành cần nói thẳng từ đầu"
      subtitle="Hiểu đúng ranh giới của công nghệ GPS để thiết kế quy trình phối hợp bền vững tại sân"
      footerLeft={WP_FOOTER}
      footerRight="8 / 10"
    >
      <div className="grid grid-cols-2 gap-6 py-2">
        {limits.map((l) => (
          <div
            key={l.num}
            className="rounded-2xl bg-white p-6 flex flex-col justify-between"
            style={{
              border: '1px solid #FDBA74',
              borderTop: '7px solid #EA580C',
              minHeight: '205px',
            }}
          >
            <div>
              <span className="font-mono text-xs font-extrabold text-orange-700">GIỚI HẠN {l.num}</span>
              <h3 className="mt-1.5" style={{ fontSize: '18px', fontWeight: 800, color: '#0F172A' }}>
                {l.title}
              </h3>
              <p style={{ fontSize: '14px', color: '#475569', marginTop: '8px', lineHeight: 1.5 }}>
                {l.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 9: §9 Cách đánh giá sau 12 tuần (4 KPI)
 */
export function AgWp09TwelveWeekEval() {
  const kpis = [
    ['Tỷ lệ flight có đủ dữ liệu GPS', 'Số flight có checkpoint chia tổng flight', 'Biết thiết bị và vùng polygon đã đủ chuẩn chưa'],
    ['Thời gian chờ tee TB theo khung giờ', 'Tính từ checkpoint tee của từng flight', 'Quyết định giãn hay dồn khoảng cách tee time'],
    ['Số cảnh báo chậm mỗi ngày', 'Đếm trực tiếp trên bảng điều hành', 'Đánh giá ngưỡng 60/180/300s có hợp lý không'],
    ['Tỷ lệ cảnh báo marshal xác nhận đúng', 'Ghi nhận đối chiếu trong hai tuần đầu', 'Đo độ tin cậy thực tế của bảng nhịp chơi'],
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="9. Cách đánh giá sau 12 tuần đầu: Đo 4 chỉ số trước khi tối ưu"
      subtitle='Đừng đặt mục tiêu "giảm 20% thời gian vòng" ngay từ đầu — Hãy chuẩn hóa độ tin cậy dữ liệu trước'
      footerLeft={WP_FOOTER}
      footerRight="9 / 10"
    >
      <div className="flex flex-col justify-between h-full py-2 gap-4">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-6 py-3.5 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0D9488 100%)', fontSize: '14.5px' }}
          >
            <div className="col-span-4">Chỉ số (KPI 12 tuần đầu)</div>
            <div className="col-span-4">Cách đo</div>
            <div className="col-span-4">Dùng để quyết định gì</div>
          </div>
          <div className="divide-y divide-slate-200">
            {kpis.map(([name, how, purpose], i) => (
              <div
                key={name}
                className="grid grid-cols-12 px-6 py-4 items-center"
                style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
              >
                <div className="col-span-4 pr-3 font-extrabold text-[#1E3A8A]" style={{ fontSize: '14.2px' }}>
                  {name}
                </div>
                <div className="col-span-4 pr-3" style={{ fontSize: '13.8px', color: '#334155' }}>
                  {how}
                </div>
                <div className="col-span-4 font-bold text-[#0F766E]" style={{ fontSize: '13.8px' }}>
                  {purpose}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="rounded-xl px-6 py-3.5 text-center"
          style={{ backgroundColor: '#EFF6FF', border: '1px solid #60A5FA', fontSize: '14.5px', fontWeight: 700, color: '#1E3A8A' }}
        >
          Khi bốn chỉ số này ổn định, mới bàn chuyện rút ngắn thời gian vòng — giảm trước khi đo chuẩn không phân biệt được cải tiến hay may mắn.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 10: §10 Kết luận & Phụ lục nguồn số liệu
 */
export function AgWp10ConclusionAndSources() {
  const sources = [
    ['Kiến trúc nhịp chơi, 3 mốc, 6 trạng thái', 'docs/pace-of-play.md'],
    ['Ngưỡng mặc định 60 / 180 / 300 giây', 'docs/pace-of-play.md · apps/pace/internal/course/loader.go'],
    ['Quy tắc chốt checkpoint & sự kiện realtime', 'docs/pace-of-play.md (mục 2.4 & mục 3)'],
    ['Năm nhóm báo cáo & trạng thái tiếng Việt', 'analytics-reports/page.tsx · pace-dashboard.json'],
    ['Triển khai một node, start-first', 'docker-stack.prod.yml'],
  ];

  return (
    <SlideFrameDark brand="alogolf">
      <div className="px-14 py-6 flex flex-col justify-between h-full">
        <div>
          <span style={{ fontSize: '14px', fontWeight: 700, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            10. Kết luận &amp; Phụ lục nguồn dữ liệu
          </span>
          <h1
            className="mt-2"
            style={{
              fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
              fontSize: '38px',
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.2,
            }}
          >
            Cảm nhận biết hôm nay chậm — Chỉ số mới biết chậm ở đâu và sửa cái gì
          </h1>
          <p className="mt-3 max-w-4xl" style={{ fontSize: '15.5px', color: '#CBD5E1', lineHeight: 1.5 }}>
            Ba điều kiện để đo được: <strong>thiết bị đủ, vùng đúng, người trực tin bảng</strong>.
            AloGolf làm phần đo và phần nối dữ liệu; phần còn lại là kỷ luật vận hành của sân.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden mt-5" style={{ backgroundColor: 'rgba(15, 29, 58, 0.85)', border: '1px solid rgba(56,189,248,0.35)' }}>
          <div className="px-5 py-2.5 text-xs font-mono font-bold text-sky-300 border-b border-slate-700/80">
            PHỤ LỤC: NGUỒN SỐ LIỆU TRONG MÃ NGUỒN ALOGOLF
          </div>
          <div className="divide-y divide-slate-800 px-5">
            {sources.map(([k, v]) => (
              <div key={k} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                <span className="text-slate-200 font-semibold">{k}</span>
                <span className="font-mono text-emerald-300">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameDark>
  );
}
