import React from 'react';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const PROPOSAL_FOOTER = 'Công ty TNHH Công nghệ DSoft · AloGolf · Đề xuất Giải pháp (Solution Proposal) · Hiệu lực báo giá: 30 ngày';

/**
 * Proposal Slide 1: Cover
 */
export function AgProposal01Cover() {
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
            Solution Proposal · Đề xuất Giải pháp Triển khai
          </span>
          <div
            style={{
              width: '320px',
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
            fontSize: '60px',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.06em',
            lineHeight: 1.08,
          }}
        >
          Đề xuất giải pháp AloGolf
        </h1>

        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '30px',
            fontWeight: 800,
            letterSpacing: '0.02em',
            lineHeight: 1.3,
            marginTop: '14px',
            maxWidth: '940px',
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 48%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          LỘ TRÌNH 4 GIAI ĐOẠN · KẾ HOẠCH 10 TUẦN · TIÊU CHÍ NGHIỆM THU RÕ RÀNG
        </h2>

        <div className="mt-10 grid grid-cols-4 gap-5 w-full max-w-4xl">
          {[
            ['Đơn vị cung cấp', 'Công ty TNHH Công nghệ DSoft'],
            ['Khách hàng', 'Điền sau khảo sát sân'],
            ['Lộ trình chuẩn', '4 giai đoạn · 10 tuần'],
            ['Hiệu lực báo giá', '30 ngày kể từ ngày lập'],
          ].map(([k, v]) => (
            <div
              key={k}
              className="rounded-xl p-4 text-left"
              style={{
                background: 'rgba(13, 25, 50, 0.78)',
                border: '1px solid rgba(56, 189, 248, 0.4)',
                borderTop: '4px solid #38BDF8',
              }}
            >
              <div style={{ fontSize: '12px', color: '#94A3B8', fontWeight: 600 }}>{k}</div>
              <div style={{ fontSize: '14.5px', color: '#FFFFFF', fontWeight: 800, marginTop: '5px' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

/**
 * Proposal Slide 2: Hiện trạng ghi nhận & Phạm vi 4 giai đoạn
 */
export function AgProposal02DiscoveryAndPhases() {
  const discovery = [
    'Số hố, số đường chơi, số tee time mỗi ngày, công suất cao điểm',
    'Cách đặt sân hiện tại: điện thoại, Zalo, hay phần mềm',
    'Số caddie, cách xếp ca và phân công',
    'Số xe buggy, đã gắn thiết bị GPS hay chưa',
    'Các nguồn thu: phí sân, xe, caddie, nhà hàng, tủ đồ, hội viên',
    'Cách đối soát doanh thu cuối ngày và cuối tháng',
  ];

  const phases = [
    {
      num: 'GĐ 1',
      name: 'Nền tảng đặt sân',
      time: '2–3 tuần',
      desc: 'Tee time, giá theo khung giờ, đặt online, cọc hoặc trả sau, danh sách chờ, Zalo xác nhận.',
      color: '#1D4ED8',
    },
    {
      num: 'GĐ 2',
      name: 'Đón khách',
      time: '2 tuần',
      desc: 'Check-in, bag tag, kiosk tự phục vụ, check-out, thu tiền còn lại.',
      color: '#0284C7',
    },
    {
      num: 'GĐ 3',
      name: 'Trong sân',
      time: '3–4 tuần',
      desc: 'Caddie, ca làm việc, nhận flight, bảng điểm, nhịp chơi nếu xe đã gắn GPS.',
      color: '#0D9488',
    },
    {
      num: 'GĐ 4',
      name: 'Tài chính & Hội viên',
      time: '2–3 tuần',
      desc: 'POS, nhà hàng, VAT, kho, tủ đồ, hội viên và hệ thống báo cáo.',
      color: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="1. Hiện trạng khảo sát & 2. Phạm vi đề xuất 4 giai đoạn"
      subtitle="Chia 4 giai đoạn độc lập để sân thấy tiến độ rõ ràng và chủ động dừng ở mức phù hợp"
      footerLeft={PROPOSAL_FOOTER}
      footerRight="2 / 10"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1">
        <div
          className="col-span-5 rounded-2xl bg-white overflow-hidden flex flex-col"
          style={{ border: '1px solid #CBD5E1' }}
        >
          <div className="px-5 py-3.5 text-white font-extrabold" style={{ backgroundColor: '#1E3A8A', fontSize: '15.5px' }}>
            1. Checklist khảo sát hiện trạng tại sân
          </div>
          <div className="p-5 space-y-3 flex-1 flex flex-col justify-center">
            {discovery.map((line, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="font-mono text-xs font-extrabold text-sky-700 mt-1">0{i + 1}</span>
                <span style={{ fontSize: '13.8px', color: '#1E293B', lineHeight: 1.42 }}>{line}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-7 flex flex-col justify-between gap-3">
          {phases.map((p) => (
            <div
              key={p.num}
              className="rounded-xl bg-white px-5 py-3.5 flex items-center gap-4"
              style={{ border: '1px solid #CBD5E1', borderLeft: `7px solid ${p.color}` }}
            >
              <div className="w-[82px] shrink-0">
                <div className="font-mono text-xs font-extrabold" style={{ color: p.color }}>
                  {p.num}
                </div>
                <div className="font-mono text-sm font-extrabold text-[#0F172A] mt-0.5">{p.time}</div>
              </div>
              <div className="min-w-0 flex-1">
                <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#0F172A' }}>{p.name}</div>
                <div style={{ fontSize: '13.2px', color: '#475569', marginTop: '2px', lineHeight: 1.4 }}>{p.desc}</div>
              </div>
            </div>
          ))}
          <div
            className="rounded-xl px-4 py-2.5 text-center"
            style={{ backgroundColor: '#FEF3C7', border: '1px solid #F59E0B', fontSize: '13px', fontWeight: 700, color: '#9A3412' }}
          >
            Lưu ý: Phần nhịp chơi ở Giai đoạn 3 chỉ chạy khi xe đã gắn thiết bị GPS và đã khai báo vào hệ thống.
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 3: Trong phạm vi vs Ngoài phạm vi
 */
export function AgProposal03InAndOutScope() {
  const inScope = [
    'Cấu hình sân, đường chơi, hố, tee time và bảng giá khung giờ',
    'Kết nối Zalo OA, mẫu tin xác nhận và nhắc giờ check-in',
    'Kết nối một cổng thanh toán: PayOS hoặc SePay',
    'Cấu hình phân quyền 46 module theo từng nhóm nhân viên',
    'Đào tạo theo vai: lễ tân, starter, caddie, thu ngân, quản lý',
    'Chạy song song ở quầy trong hai tuần cuối để đối soát',
  ];

  const outScope = [
    'Cổng thanh toán khác ngoài PayOS và SePay',
    'Hệ thống chấm công vân tay',
    'Phát hành hóa đơn điện tử',
    'Kết nối phần mềm kế toán bên ngoài',
    'Ứng dụng native riêng biệt cho khách chơi',
    'Chi phí mua thiết bị GPS và công lắp đặt trên xe',
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="Phân định rõ Trong phạm vi & Ngoài phạm vi bàn giao"
      subtitle="Chốt ranh giới ngay từ đề xuất để tránh phát sinh bất ngờ trong quá trình triển khai"
      footerLeft={PROPOSAL_FOOTER}
      footerRight="3 / 10"
    >
      <div className="grid grid-cols-2 gap-7 h-full py-2">
        <div className="rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #4ADE80' }}>
          <div
            className="px-6 py-4 text-white font-extrabold"
            style={{ background: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)', fontSize: '18px' }}
          >
            TRONG PHẠM VI BÀN GIAO
          </div>
          <div className="p-6 space-y-3.5 flex-1 flex flex-col justify-center">
            {inScope.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  ✓
                </span>
                <span style={{ fontSize: '15px', color: '#0F172A', lineHeight: 1.45 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #FCA5A5' }}>
          <div
            className="px-6 py-4 text-white font-extrabold"
            style={{ background: 'linear-gradient(90deg, #DC2626 0%, #EA580C 100%)', fontSize: '18px' }}
          >
            NGOÀI PHẠM VI ĐỀ XUẤT NÀY
          </div>
          <div className="p-6 space-y-3.5 flex-1 flex flex-col justify-center">
            {outScope.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-orange-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  —
                </span>
                <span style={{ fontSize: '15px', color: '#334155', lineHeight: 1.45 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 4: 3. Kiến trúc đề xuất
 */
export function AgProposal04Architecture() {
  return (
    <SlideFrameLight
      brand="alogolf"
      title="3. Kiến trúc hệ thống đề xuất"
      subtitle="Container hóa Docker Swarm trên VPS — Cập nhật start-first cùng healthcheck để không cắt phiên đang dùng"
      footerLeft={PROPOSAL_FOOTER}
      footerRight="4 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1 gap-4">
        {/* Layer 1: Clients */}
        <div className="grid grid-cols-3 gap-5">
          {[
            ['Khách chơi (Web / App)', 'Đặt tee time · Thanh toán · Điểm & Bạn chơi'],
            ['Caddie (Mobile App)', 'Lịch ca · Nhận flight · Nhập điểm · Shot Timer'],
            ['Quản lý & Quầy (Web / Kiosk)', '/business · /kiosk · Màn hình in phiếu'],
          ].map(([title, sub]) => (
            <div
              key={title}
              className="rounded-xl px-5 py-3.5 text-center text-white"
              style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}
            >
              <div style={{ fontSize: '15.5px', fontWeight: 800 }}>{title}</div>
              <div style={{ fontSize: '12.5px', opacity: 0.9, marginTop: '3px' }}>{sub}</div>
            </div>
          ))}
        </div>

        {/* Layer 2: Backend API + Core Stores */}
        <div className="rounded-2xl bg-slate-950 text-white p-5 space-y-4" style={{ border: '1px solid #334155' }}>
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <span className="font-mono text-sm font-extrabold text-sky-400">
              HTTPS → Backend API (NestJS 11 / Node.js 22)
            </span>
            <span className="font-mono text-xs text-emerald-400">Docker Swarm · start-first · Healthcheck</span>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-3.5">
              <div className="font-mono text-sm font-extrabold text-sky-300">PostgreSQL</div>
              <div className="text-xs text-slate-300 mt-1">Dữ liệu nghiệp vụ chính (Prisma ORM)</div>
            </div>
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-3.5">
              <div className="font-mono text-sm font-extrabold text-amber-300">Redis</div>
              <div className="text-xs text-slate-300 mt-1">Cache, phiên đăng nhập, Stream &amp; read model</div>
            </div>
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-3.5">
              <div className="font-mono text-sm font-extrabold text-emerald-300">Cloudflare R2</div>
              <div className="text-xs text-slate-300 mt-1">Lưu trữ ảnh, tệp đính kèm (URL ký số)</div>
            </div>
          </div>

          {/* Layer 3: Realtime + Pace + MQTT + MongoDB */}
          <div className="grid grid-cols-3 gap-4 pt-1">
            <div className="rounded-xl bg-sky-950/60 border border-sky-700/60 p-3.5">
              <div className="font-mono text-sm font-extrabold text-sky-300">Realtime WebSocket</div>
              <div className="text-xs text-slate-200 mt-1">Bảng nhịp chơi live &amp; thông báo trong app</div>
            </div>
            <div className="rounded-xl bg-teal-950/60 border border-teal-700/60 p-3.5">
              <div className="font-mono text-sm font-extrabold text-emerald-300">Pace Service (Go) ← MQTT</div>
              <div className="text-xs text-slate-200 mt-1">Nhận vị trí trực tiếp từ thiết bị GPS xe buggy</div>
            </div>
            <div className="rounded-xl bg-indigo-950/60 border border-indigo-700/60 p-3.5">
              <div className="font-mono text-sm font-extrabold text-indigo-300">MongoDB</div>
              <div className="text-xs text-slate-200 mt-1">Lưu checkpoint &amp; thời gian chi tiết từng hố</div>
            </div>
          </div>
        </div>

        <div
          className="rounded-xl px-5 py-3 text-center"
          style={{ backgroundColor: '#EFF6FF', border: '1px solid #60A5FA', fontSize: '14px', fontWeight: 700, color: '#1E3A8A' }}
        >
          Mọi service chạy trong Docker, cập nhật theo cơ chế start-first có healthcheck đảm bảo vận hành liên tục.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 5: 4. Kế hoạch triển khai 10 tuần
 */
export function AgProposal05TenWeekPlan() {
  const weeks = [
    ['Tuần 1', 'Khảo sát sân, chốt phạm vi, thu thập bảng giá & danh mục', 'Biên bản khảo sát'],
    ['Tuần 1', 'Dựng môi trường, cấu hình tổ chức và sân', 'Tài khoản quản lý chạy được'],
    ['Tuần 2–3', 'Cấu hình tee time, giá khung giờ; nối Zalo & thanh toán', 'Một lượt đặt thật chạy hết luồng'],
    ['Tuần 4–5', 'Triển khai Check-in, bag tag, kiosk, check-out', 'Lễ tân và kiosk dùng được'],
    ['Tuần 5–6', 'Ca caddie, phân công, app caddie, bảng điểm', 'Một flight chạy hết 9 hố'],
    ['Tuần 6–7', 'Khai báo thiết bị GPS, hiệu chỉnh vùng tee/fairway/green', 'Bảng nhịp chơi hiện đúng'],
    ['Tuần 7–8', 'POS, nhà hàng, tủ đồ, hội viên', 'Doanh thu một ngày khớp'],
    ['Tuần 9', 'Đào tạo theo vai trò và cấu hình ma trận quyền', 'Biên bản đào tạo'],
    ['Tuần 10', 'Chạy song song, đối soát và chốt dùng chính thức', 'Biên bản nghiệm thu'],
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="4. Kế hoạch triển khai chi tiết trong 10 tuần"
      subtitle="Mỗi mốc đều gắn với một kết quả bàn giao kiểm chứng được thực tế tại sân"
      footerLeft={PROPOSAL_FOOTER}
      footerRight="5 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1 gap-3">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-5 py-2.5 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '13.5px' }}
          >
            <div className="col-span-2">Tuần</div>
            <div className="col-span-6">Công việc chính</div>
            <div className="col-span-4">Kết quả bàn giao</div>
          </div>
          <div className="divide-y divide-slate-200">
            {weeks.map(([wk, task, output], i) => (
              <div
                key={`${wk}-${i}`}
                className="grid grid-cols-12 px-5 py-2.5 items-center"
                style={{ backgroundColor: wk === 'Tuần 6–7' ? '#FFF7ED' : i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
              >
                <div className="col-span-2 font-mono text-xs font-extrabold text-[#1E3A8A]">{wk}</div>
                <div className="col-span-6 pr-3" style={{ fontSize: '13.2px', color: '#0F172A' }}>{task}</div>
                <div className="col-span-4" style={{ fontSize: '13px', fontWeight: 700, color: '#0F766E' }}>{output}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="rounded-xl px-5 py-2.5 text-center"
          style={{ backgroundColor: '#FEF2F2', border: '1px solid #FCA5A5', fontSize: '13.5px', fontWeight: 700, color: '#991B1B' }}
        >
          Mốc không được lùi: Hiệu chỉnh vùng GPS phải hoàn tất trước khi bật cảnh báo nhịp chơi để tránh sai trạng thái làm marshal mất niềm tin.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 6: 5. Cấu trúc chi phí 3 khoản
 */
export function AgProposal06CostStructure() {
  const parts = [
    {
      name: '1. License phần mềm',
      desc: 'Quyền dùng phần mềm tính theo số hố và số người dùng.',
      calc: 'Theo báo giá của bộ phận kinh doanh',
      color: '#1E3A8A',
    },
    {
      name: '2. Chi phí triển khai',
      desc: 'Cấu hình, kết nối, hiệu chỉnh vùng GPS, đào tạo theo vai.',
      calc: 'Tính theo số người-ngày thực tế',
      color: '#0D9488',
    },
    {
      name: '3. Hạ tầng vận hành',
      desc: 'VPS, lưu trữ R2, token Mapbox, tên miền hệ thống.',
      calc: 'Sân trả trực tiếp hoặc gộp vào license',
      color: '#EA580C',
    },
  ];

  const manDays = [
    'Khảo sát và cấu hình ban đầu',
    'Kết nối Zalo OA và cổng thanh toán',
    'Hiệu chỉnh vùng GPS tee / fairway / green',
    'Đào tạo theo vai và chạy song song',
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="5. Cấu trúc chi phí tách bạch 3 khoản"
      subtitle="AloGolf không áp bảng giá cố định công khai — Đề xuất tách rõ 3 khoản để hai bên thống nhất minh bạch"
      footerLeft={PROPOSAL_FOOTER}
      footerRight="6 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1 gap-4">
        <div className="grid grid-cols-3 gap-5">
          {parts.map((p) => (
            <div
              key={p.name}
              className="rounded-2xl bg-white p-5 flex flex-col justify-between"
              style={{ border: '1px solid #CBD5E1', borderTop: `7px solid ${p.color}` }}
            >
              <div>
                <div style={{ fontSize: '16.5px', fontWeight: 800, color: '#0F172A' }}>{p.name}</div>
                <p style={{ fontSize: '13.5px', color: '#475569', marginTop: '8px', lineHeight: 1.45 }}>{p.desc}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200" style={{ fontSize: '13px', fontWeight: 700, color: p.color }}>
                {p.calc}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-6 py-3 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '13.5px' }}
          >
            <div className="col-span-6">Hạng mục triển khai (Người-ngày)</div>
            <div className="col-span-2 text-center">Số người-ngày</div>
            <div className="col-span-2 text-center">Đơn giá</div>
            <div className="col-span-2 text-center">Thành tiền</div>
          </div>
          <div className="divide-y divide-slate-200">
            {manDays.map((item) => (
              <div key={item} className="grid grid-cols-12 px-6 py-2.5 text-sm items-center">
                <div className="col-span-6 font-medium text-[#0F172A]">{item}</div>
                <div className="col-span-2 text-center font-mono text-slate-400">[ Theo khảo sát ]</div>
                <div className="col-span-2 text-center font-mono text-slate-400">[ Báo giá ]</div>
                <div className="col-span-2 text-center font-mono text-slate-500 font-bold">[ ... ]</div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center" style={{ fontSize: '13.5px', color: '#9A3412', fontWeight: 700 }}>
          Lưu ý: Chi phí mua thiết bị GPS trên xe buggy và công lắp đặt không nằm trong báo giá phần mềm này.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 7: 6. Cam kết dịch vụ đề xuất & 7. Trách nhiệm hai bên
 */
export function AgProposal07SlaAndResponsibilities() {
  const slaRows = [
    ['Thời gian hoạt động', '99,5% theo tháng, trừ cửa sổ bảo trì đã báo trước 48 giờ'],
    ['Phản hồi sự cố chặn vận hành', '30 phút trong giờ hoạt động của sân'],
    ['Kênh hỗ trợ', 'Điện thoại, Zalo, email'],
    ['Sao lưu cơ sở dữ liệu', 'Hằng ngày, giữ 14 ngày'],
    ['Nâng cấp', 'Theo lịch, có bản staging chạy trước'],
    ['Khôi phục sau sự cố', 'Mục tiêu 4 giờ làm việc với bản sao lưu gần nhất'],
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="6. Mức SLA đề xuất & 7. Trách nhiệm phối hợp hai bên"
      subtitle="Mức SLA là khung đề xuất để hai bên đưa vào hợp đồng (chưa có văn bản SLA ràng buộc sẵn trong repo)"
      footerLeft={PROPOSAL_FOOTER}
      footerRight="7 / 10"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1">
        <div className="col-span-7 rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #3B82F6' }}>
          <div className="px-5 py-3.5 text-white font-extrabold" style={{ backgroundColor: '#1E3A8A', fontSize: '15.5px' }}>
            6. Khung Cam kết Dịch vụ (Đề xuất đàm phán hợp đồng)
          </div>
          <div className="divide-y divide-slate-200 px-5 flex-1 flex flex-col justify-center">
            {slaRows.map(([k, v]) => (
              <div key={k} className="py-3 flex items-baseline gap-4">
                <span className="w-[210px] shrink-0 font-bold text-[#0F172A]" style={{ fontSize: '13.5px' }}>
                  {k}
                </span>
                <span style={{ fontSize: '13.5px', color: '#334155', lineHeight: 1.4 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-5 flex flex-col gap-4">
          <div className="rounded-2xl bg-white p-5 flex-1" style={{ border: '1px solid #14B8A6', borderTop: '6px solid #0D9488' }}>
            <div style={{ fontSize: '16px', fontWeight: 800, color: '#0F766E' }}>Trách nhiệm AloGolf</div>
            <p style={{ fontSize: '13.8px', color: '#334155', marginTop: '8px', lineHeight: 1.5 }}>
              Cấu hình hệ thống, kết nối tích hợp, hiệu chỉnh vùng GPS, đào tạo theo vai trò, hỗ trợ
              trực tiếp trong thời gian chạy song song và bàn giao tài liệu vận hành.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 flex-1" style={{ border: '1px solid #FB923C', borderTop: '6px solid #EA580C' }}>
            <div style={{ fontSize: '16px', fontWeight: 800, color: '#9A3412' }}>Trách nhiệm Sân Golf</div>
            <p style={{ fontSize: '13.8px', color: '#334155', marginTop: '8px', lineHeight: 1.5 }}>
              Cử một người phụ trách có quyền quyết định, cung cấp bảng giá &amp; danh mục, bố trí
              nhân viên tham gia đào tạo, gắn thiết bị GPS và cấp điện, mở Zalo OA và duyệt mẫu tin,
              xác nhận ma trận quyền trước ngày vận hành chính thức.
            </p>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 8: 8. Sáu tiêu chí nghiệm thu
 */
export function AgProposal08AcceptanceCriteria() {
  const criteria = [
    'Một lượt đặt từ web đi hết luồng: chọn tee time, trả tiền, nhận tin Zalo, hiện trong danh sách của lễ tân.',
    'Khách quét bag tag ở kiosk mở đúng lượt chơi; quét lại khi ra về ra đúng số tiền còn lại.',
    'Caddie nhận flight trên app, nhập điểm đủ 9 hố, bảng điểm hiện trong hồ sơ khách.',
    'Bảng nhịp chơi hiện đúng flight đang ở hố nào với xe đã gắn thiết bị; sai số vùng nằm trong mức hai bên chấp nhận bằng văn bản.',
    'Doanh thu một ngày đối soát khớp giữa POS, hóa đơn và danh sách lượt chơi.',
    'Tài khoản thu ngân không có quyền sửa cấu hình giá; tài khoản marshal chỉ thấy bảng nhịp chơi.',
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="8. Sáu tiêu chí nghiệm thu kiểm chứng thực tế"
      subtitle="Nghiệm thu dựa trên kịch bản vận hành đầu-cuối tại sân, không đánh giá cảm tính"
      footerLeft={PROPOSAL_FOOTER}
      footerRight="8 / 10"
    >
      <div className="grid grid-cols-2 gap-5 py-2">
        {criteria.map((c, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-white p-5 flex items-start gap-4"
            style={{
              border: '1px solid #93C5FD',
              borderLeft: '6px solid #1E3A8A',
              boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
              minHeight: '132px',
            }}
          >
            <div className="w-10 h-10 rounded-xl bg-[#1E3A8A] text-white font-mono text-sm font-extrabold flex items-center justify-center shrink-0">
              0{idx + 1}
            </div>
            <p style={{ fontSize: '14.5px', color: '#0F172A', lineHeight: 1.48, fontWeight: 500 }}>
              {c}
            </p>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 9: 9. Rủi ro và cách xử lý
 */
export function AgProposal09Risks() {
  const risks = [
    ['GPS không ổn định', 'Xe mất tín hiệu, trạng thái nhảy hố', 'Kiểm tra điện & sóng trước, hiệu chỉnh vùng, chấp nhận chạy chế độ caddie bấm tay'],
    ['Mẫu Zalo chưa duyệt', 'Sát ngày chạy vẫn chưa có mã mẫu', 'Nộp sớm từ tuần 1, tạm dùng thông báo trong app'],
    ['Nhân viên quen sổ giấy', 'Tuần 8 vẫn ghi sổ song song', 'Chọn một ca làm mẫu, dùng kết quả ca đó để thuyết phục'],
    ['Bảng giá thay đổi giữa chừng', 'Giá trên hệ thống khác bảng giá quầy', 'Chốt bảng giá theo khung giờ trước tuần 3'],
    ['Thiết bị gắn sai xe', 'Bảng nhịp chơi gán nhầm flight', 'Đối chiếu serial thiết bị với số xe, ghi biên bản bàn giao'],
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="9. Năm rủi ro triển khai thường gặp & Phương án xử lý"
      subtitle="Nhận diện sớm dấu hiệu cảnh báo và chuẩn bị sẵn kịch bản giảm thiểu ngay từ đầu dự án"
      footerLeft={PROPOSAL_FOOTER}
      footerRight="9 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div
          className="grid grid-cols-12 px-6 py-3.5 text-white font-bold"
          style={{ background: 'linear-gradient(90deg, #9A3412 0%, #EA580C 100%)', fontSize: '14.5px' }}
        >
          <div className="col-span-3">Rủi ro</div>
          <div className="col-span-4">Dấu hiệu nhận biết</div>
          <div className="col-span-5">Cách xử lý chủ động</div>
        </div>

        <div className="divide-y divide-slate-200">
          {risks.map(([r, sign, fix], i) => (
            <div
              key={r}
              className="grid grid-cols-12 px-6 py-4 items-center"
              style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#FFFBEB' }}
            >
              <div className="col-span-3 pr-3 font-extrabold text-[#9A3412]" style={{ fontSize: '14.5px' }}>
                {r}
              </div>
              <div className="col-span-4 pr-3" style={{ fontSize: '13.8px', color: '#475569' }}>
                {sign}
              </div>
              <div className="col-span-5" style={{ fontSize: '13.8px', color: '#0F172A', fontWeight: 600, lineHeight: 1.42 }}>
                {fix}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 10: 10. Bước tiếp theo
 */
export function AgProposal10NextSteps() {
  const steps = [
    'Sân xác nhận chạy đủ bốn giai đoạn hay dừng ở giai đoạn 2.',
    'Chốt có dùng nhịp chơi GPS ngay hay bổ sung ở bước sau.',
    'Cử người phụ trách có thẩm quyền quyết định của hai bên.',
    'Ký phụ lục phạm vi, lịch thanh toán và mức SLA đã thống nhất.',
    'Khảo sát thực địa tại sân trong vòng 10 ngày làm việc sau khi ký.',
  ];

  return (
    <SlideFrameDark brand="alogolf">
      <div className="px-16 py-6 flex flex-col justify-center h-full">
        <span
          style={{
            fontSize: '15px',
            fontWeight: 700,
            color: '#56E0C4',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          10. Bước tiếp theo để khởi động dự án
        </span>
        <h1
          className="mt-2"
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '44px',
            fontWeight: 800,
            color: '#FFFFFF',
            lineHeight: 1.15,
          }}
        >
          Năm quyết định để bắt đầu khảo sát trong 10 ngày
        </h1>

        <div className="mt-8 space-y-3.5">
          {steps.map((s, idx) => (
            <div
              key={idx}
              className="rounded-xl px-6 py-4 flex items-center gap-5"
              style={{
                backgroundColor: 'rgba(26, 46, 86, 0.82)',
                borderLeft: '6px solid #38BDF8',
              }}
            >
              <span className="font-mono text-lg font-extrabold text-amber-300 shrink-0">
                0{idx + 1}
              </span>
              <span style={{ fontSize: '16.5px', color: '#F1F5F9', fontWeight: 600 }}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}
