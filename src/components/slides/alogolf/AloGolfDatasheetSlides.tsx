import React from 'react';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const DATASHEET_FOOTER = 'Công ty TNHH Công nghệ DSoft · AloGolf · Bảng thông số kỹ thuật (Product Datasheet v1.0) · IT, Bảo mật & Vận hành';

/**
 * Datasheet Slide 1: Cover
 */
export function AgDatasheet01Cover() {
  const specs = [
    { val: '81 / 444', label: 'Controllers / Routes', sub: 'REST/JSON · Zod · 153 trang web' },
    { val: '98 / 71', label: 'Prisma Models / Enums', sub: 'PostgreSQL · Redis · MongoDB' },
    { val: '615 + 59', label: 'Bộ kiểm thử tự động', sub: '615 Jest specs · 59 Go tests' },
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
            Product Datasheet · Phiên bản 1.0 · Đối tượng: IT, Bảo mật, Vận hành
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
            fontSize: '60px',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.06em',
            lineHeight: 1.08,
          }}
        >
          AloGolf · Bảng thông số kỹ thuật
        </h1>

        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '29px',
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
          THÀNH PHẦN DỊCH VỤ · CỔNG MẠNG · MÔ HÌNH DỮ LIỆU · BẢO MẬT &amp; GIỚI HẠN ĐÃ BIẾT
        </h2>

        <p className="mt-5 max-w-3xl" style={{ fontSize: '16px', color: '#CBD5E1', lineHeight: 1.5 }}>
          Thông số trích trực tiếp từ mã nguồn và tài liệu vận hành hiện hành: Monorepo Nx, NestJS
          11, Next.js 16, Expo 57 / React Native 0.86 và ba service Go chuyên biệt.
        </p>

        <div className="mt-10 grid grid-cols-3 gap-8">
          {specs.map((s) => (
            <div
              key={s.label}
              className="relative rounded-xl overflow-hidden flex flex-col items-center justify-center px-5"
              style={{
                width: '260px',
                height: '112px',
                background: 'rgba(13, 25, 50, 0.78)',
                border: '1px solid rgba(56, 189, 248, 0.45)',
              }}
            >
              <div
                className="absolute top-0 left-0 right-0"
                style={{ height: '7px', background: 'linear-gradient(90deg, #34D399 0%, #38BDF8 50%, #3B82F6 100%)' }}
              />
              <div className="font-mono tabular-nums" style={{ fontSize: '28px', fontWeight: 800, color: '#56E0C4', lineHeight: 1.1 }}>
                {s.val}
              </div>
              <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#FFFFFF', marginTop: '4px' }}>{s.label}</div>
              <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '2px' }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

/**
 * Datasheet Slide 2: 1. Tổng quan công nghệ
 */
export function AgDatasheet02Overview() {
  const rows = [
    ['Loại ứng dụng', 'Nền tảng điều hành sân golf nhiều tổ chức (multi-tenant theo Organization)'],
    ['Kiến trúc', 'Monorepo Nx, backend NestJS, ba service Go, một notification service, một scheduler'],
    ['Backend', 'NestJS 11, Node.js 22'],
    ['Webapp', 'Next.js 16 App Router, React, TypeScript, Tailwind, Radix UI'],
    ['Mobile', 'Expo 57 / React Native 0.86, Expo Router; bundle vn.dsoft.alogolf, phiên bản 1.0.1'],
    ['CSDL chính', 'PostgreSQL, Prisma ORM: 98 model, 71 enum'],
    ['Cache & Hàng đợi', 'Redis (cache, phiên, stream, read model nhịp chơi)'],
    ['Chuỗi thời gian', 'MongoDB cho checkpoint và thời gian từng hố'],
    ['Thiết bị & Tệp & Bản đồ', 'MQTT (Mosquitto) · Cloudflare R2 (URL ký số) · Mapbox GL · Tiếng Việt/Anh'],
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="1. Tổng quan ngăn xếp công nghệ (Tech Stack)"
      subtitle="Kiến trúc đa tổ chức (multi-tenant) tách rõ dịch vụ nghiệp vụ, xử lý GPS Go và giao diện web/mobile"
      footerLeft={DATASHEET_FOOTER}
      footerRight="2 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div
          className="grid grid-cols-12 px-6 py-3 text-white font-bold"
          style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '14px' }}
        >
          <div className="col-span-3">Hạng mục</div>
          <div className="col-span-9">Thông số kỹ thuật</div>
        </div>
        <div className="divide-y divide-slate-200">
          {rows.map(([k, v], i) => (
            <div
              key={k}
              className="grid grid-cols-12 px-6 py-3 items-center"
              style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
            >
              <div className="col-span-3 font-extrabold text-[#1E3A8A]" style={{ fontSize: '13.8px' }}>
                {k}
              </div>
              <div className="col-span-9 font-medium text-[#0F172A]" style={{ fontSize: '13.8px', lineHeight: 1.38 }}>
                {v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 3: 2. Thành phần và cổng dịch vụ (12 components)
 */
export function AgDatasheet03ComponentsAndPorts() {
  const left = [
    ['Backend API', '3000 (3005)', 'Xác thực, nghiệp vụ, đặt sân, check-in, caddie, thanh toán'],
    ['Webapp', '3002', 'Giao diện quản trị, app khách chơi, kiosk, màn hình in'],
    ['Notifications', '3006', 'Thông báo trong app và đẩy sang kênh ngoài'],
    ['Realtime (Go)', '8081', 'WebSocket /ws, phát sự kiện flight và nhịp chơi'],
    ['Analytics (Go)', '8082', 'Nhận sự kiện và metric, lưu MongoDB'],
    ['Pace (Go)', '8080', 'Nhận GPS qua MQTT, tính vị trí và nhịp chơi'],
  ];

  const right = [
    ['Scheduler', 'Không mở cổng', 'Chạy job định kỳ gọi lại backend'],
    ['Mobile Metro', '8083', 'Máy chủ phát triển app Expo'],
    ['PostgreSQL', '5432', 'Cơ sở dữ liệu nghiệp vụ chính'],
    ['Redis', '6379', 'Cache, phiên, stream, read model nhịp chơi'],
    ['MongoDB', '27017', 'Checkpoint và lịch sử vị trí theo hố'],
    ['Mosquitto MQTT', '1883', 'Nhận telemetry từ thiết bị GPS trên xe buggy'],
  ];

  const renderGroup = (title: string, items: string[][], headerBg: string) => (
    <div className="rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #CBD5E1' }}>
      <div className="px-5 py-3 text-white font-extrabold" style={{ background: headerBg, fontSize: '15px' }}>
        {title}
      </div>
      <div className="divide-y divide-slate-200 px-4 flex-1 flex flex-col justify-center">
        {items.map(([comp, port, desc]) => (
          <div key={comp} className="py-2.5 flex items-baseline gap-3">
            <span className="w-[122px] shrink-0 font-extrabold text-[#0F172A]" style={{ fontSize: '13.2px' }}>
              {comp}
            </span>
            <span className="w-[96px] shrink-0 font-mono text-xs font-extrabold text-sky-700">
              {port}
            </span>
            <span style={{ fontSize: '12.6px', color: '#475569', lineHeight: 1.35 }}>{desc}</span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <SlideFrameLight
      brand="alogolf"
      title="2. Mười hai thành phần dịch vụ & Quy hoạch cổng mạng"
      subtitle="Phân tách rõ tầng ứng dụng, 3 service Go hiệu năng cao và 4 hạ tầng lưu trữ/truyền tin"
      footerLeft={DATASHEET_FOOTER}
      footerRight="3 / 10"
    >
      <div className="grid grid-cols-2 gap-6 h-full py-1">
        {renderGroup('Dịch vụ Ứng dụng & Thời gian thực (6)', left, 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)')}
        {renderGroup('Job nền & Hạ tầng Dữ liệu / MQTT (6)', right, 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)')}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 4: 3. Giao diện lập trình (API & WebSocket)
 */
export function AgDatasheet04ApiSpecs() {
  const kpis = [
    { val: '81', label: 'Controllers' },
    { val: '444', label: 'Route handlers' },
    { val: '153', label: 'Trang web Next.js' },
    { val: '3', label: 'Sự kiện WebSocket' },
  ];

  const specs = [
    ['Kiểu API', 'REST/JSON, hợp đồng Zod dùng chung qua @alogolf/api-interfaces'],
    ['Tài liệu & Mã lỗi', 'Swagger/OpenAPI sinh tự động từ decorator · Bộ ERROR_CODES & AppException dùng chung'],
    ['Xác thực liên service', 'Header khóa nội bộ INTERNAL_API_KEY, không mở endpoint nội bộ ra Internet'],
    ['WebSocket Realtime', 'Ba loại sự kiện chính: FLIGHT_INDEX, PACE_RESULT, FLIGHT_PACE_STATUS'],
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="3. Giao diện lập trình (API) & Kênh WebSocket Realtime"
      subtitle="Hợp đồng dữ liệu Zod dùng chung xuyên suốt backend–frontend, khử trùng lặp sự kiện theo eventId"
      footerLeft={DATASHEET_FOOTER}
      footerRight="4 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1 gap-4">
        <div className="grid grid-cols-4 gap-5">
          {kpis.map((k) => (
            <div
              key={k.label}
              className="rounded-2xl bg-white py-5 px-4 text-center"
              style={{ border: '1px solid #93C5FD', borderTop: '7px solid #1E3A8A' }}
            >
              <div className="font-mono tabular-nums" style={{ fontSize: '40px', fontWeight: 800, color: '#1E3A8A', lineHeight: 1.05 }}>
                {k.val}
              </div>
              <div style={{ fontSize: '14.5px', fontWeight: 700, color: '#334155', marginTop: '6px' }}>
                {k.label}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div className="divide-y divide-slate-200 px-6">
            {specs.map(([k, v]) => (
              <div key={k} className="py-3.5 flex items-baseline gap-5">
                <span className="w-[195px] shrink-0 font-extrabold text-[#0F172A]" style={{ fontSize: '14.2px' }}>
                  {k}
                </span>
                <span className="font-mono text-[13.2px] text-[#334155] leading-relaxed">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="rounded-xl px-6 py-3.5 text-center"
          style={{ backgroundColor: '#EFF6FF', border: '1px solid #60A5FA', fontSize: '14px', fontWeight: 700, color: '#1E3A8A' }}
        >
          Mỗi sự kiện realtime kèm eventId để client khử trùng lặp; khi mất kết nối, giao diện hiển thị snapshot kèm mốc thời gian, không giả vờ là dữ liệu trực tiếp.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 5: 4. Mô hình dữ liệu (98 models / 71 enums)
 */
export function AgDatasheet05DataModel() {
  const domains = [
    ['Tổ chức & Phân quyền', 'Organization, OrganizationMember, OrganizationPermissionGroup, OrganizationStaffInvite'],
    ['Sân & Đường chơi', 'Hole, Segment, GolfPath, OrganizationHoleCountOption'],
    ['Tài sản', 'GolfCart, GpsDevice, Kiosk, Locker, BagTag, BagTagHistory'],
    ['Đặt sân', 'TeeTime, Booking, BookingPlayer, BookingWaitlistEntry, PricingScheduleVersion, PricingTimeSlot'],
    ['Flight & Vòng chơi', 'FlightSession, FlightGuest, FlightCart, FlightHoleItinerary, FlightHoleProgress, FlightScore'],
    ['Caddie', 'CaddieProfile, CaddieShiftDefinition, CaddieShiftAssignment, CaddieWorkState, CaddieShotMarker'],
    ['Tài chính', 'PaymentTransaction, PaymentWebhookDelivery, VisitCheckIn, VisitCharge'],
    ['Xã hội (Social)', 'Post, PostComment, FriendRequest, Follow, Story, SocialReactionDefinition'],
    ['Hệ thống', 'AuditLog, ScheduledJob, AccountNotificationPreference, Integration'],
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="4. Mô hình dữ liệu: 98 Prisma Model & 71 Enum theo 9 Domain"
      subtitle="Quy ước chuẩn hóa toàn hệ thống: Khóa chính UUID v7 · Timestamptz(6) · Cách ly tenant theo organizationId"
      footerLeft={DATASHEET_FOOTER}
      footerRight="5 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1 gap-3">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-5 py-2.5 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0D9488 100%)', fontSize: '13.5px' }}
          >
            <div className="col-span-3">Nhóm Domain</div>
            <div className="col-span-9">Model tiêu biểu (PostgreSQL / Prisma ORM)</div>
          </div>
          <div className="divide-y divide-slate-200">
            {domains.map(([group, models], i) => (
              <div
                key={group}
                className="grid grid-cols-12 px-5 py-2.5 items-center"
                style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
              >
                <div className="col-span-3 font-extrabold text-[#1E3A8A]" style={{ fontSize: '13px' }}>
                  {group}
                </div>
                <div className="col-span-9 font-mono text-[12px] text-[#334155] leading-snug">
                  {models}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            'Khóa chính: UUID v7 (sắp xếp theo thời gian)',
            'Thời gian: Timestamptz(6) có múi giờ',
            'Cách ly: Mọi bảng nghiệp vụ có organizationId',
          ].map((rule) => (
            <div
              key={rule}
              className="rounded-xl px-4 py-2.5 text-center font-mono text-xs font-bold"
              style={{ backgroundColor: '#EFF6FF', border: '1px solid #60A5FA', color: '#1E3A8A' }}
            >
              {rule}
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 6: 5. Luồng xử lý nhịp chơi (Pace Pipeline)
 */
export function AgDatasheet06PacePipeline() {
  const stages = [
    ['01 · Nhận dữ liệu', 'Subscribe topic MQTT theo từng tổ chức, ghép serial thiết bị với xe và sân'],
    ['02 · Xác định vị trí', 'Dùng polygon vùng tee, fairway, green; chặn nhảy hố ngoài lộ trình flight'],
    ['03 · Chốt checkpoint', 'Tee khi thấy lần đầu; fairway & green khi đủ xe hoặc hết thời gian chờ'],
    ['04 · Tính trạng thái', 'So thời gian chơi với định mức hố cộng ngưỡng mặc định 60, 180, 300 giây'],
    ['05 · Phát sự kiện', 'Ghi Redis Stream, đẩy qua WebSocket hub, khử trùng lặp theo eventId & lưu MongoDB'],
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="5. Luồng xử lý dữ liệu nhịp chơi (Pace Pipeline)"
      subtitle="Phân tách trách nhiệm tuyệt đối: Chỉ Pace service được ghi checkpoint · Realtime hub chỉ vận chuyển"
      footerLeft={DATASHEET_FOOTER}
      footerRight="6 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1 gap-4">
        {/* Pipeline Ribbon */}
        <div className="rounded-2xl bg-slate-950 text-white px-6 py-4 font-mono text-xs" style={{ border: '1px solid #334155' }}>
          <div className="text-emerald-400 font-bold">
            MQTT (GPS fix) → ingest → locate (hố + chặng) → state.Store → checkpoint (tee / fairway / green)
          </div>
          <div className="text-sky-300 mt-1.5 pl-6">
            → pacestatus → Redis Stream → Realtime WebSocket Hub → Trình duyệt &nbsp;|&nbsp; MongoDB: pace_checkpoint, pace_zone_timing
          </div>
        </div>

        <div className="space-y-2.5 flex-1 flex flex-col justify-center">
          {stages.map(([stage, desc]) => (
            <div
              key={stage}
              className="rounded-xl bg-white px-5 py-3.5 flex items-center gap-5"
              style={{ border: '1px solid #CBD5E1', borderLeft: '6px solid #0D9488' }}
            >
              <span className="w-[180px] shrink-0 font-mono text-xs font-extrabold text-[#0F766E]">
                {stage}
              </span>
              <span style={{ fontSize: '14px', color: '#0F172A', lineHeight: 1.4 }}>{desc}</span>
            </div>
          ))}
        </div>

        <div
          className="rounded-xl px-5 py-3 text-center"
          style={{ backgroundColor: '#FEF3C7', border: '1px solid #F59E0B', fontSize: '13.5px', fontWeight: 700, color: '#9A3412' }}
        >
          Chỉ service Pace được ghi checkpoint; Realtime chỉ vận chuyển, không tính lại trạng thái — giữ dữ liệu hai bên không bao giờ lệch khi có sự cố.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 7: 6. Bảo mật và phân quyền
 */
export function AgDatasheet07Security() {
  const controls = [
    ['Xác thực', 'JWT access & refresh, khóa ký lưu an toàn trong Docker Swarm secret'],
    ['Mã hóa khóa', 'JWK encryption key tách riêng cho từng môi trường triển khai'],
    ['Phân quyền CASL', 'Kiểm soát theo subject & action; 46 module quyền chia tám nhóm'],
    ['Cách ly dữ liệu', 'Kiểm tra organizationId ở tầng guard và trực tiếp trong truy vấn'],
    ['Liên service', 'Khóa nội bộ INTERNAL_API_KEY, không mở endpoint nội bộ ra Internet'],
    ['Quản lý bí mật', 'Docker Swarm secret, không lưu dưới dạng biến môi trường văn bản'],
    ['Kiểm toán & Tệp', 'Audit log cho thao tác quan trọng (có màn hình tra cứu) · R2 private ký URL có thời hạn'],
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="6. Kiểm soát Bảo mật, Phân quyền CASL & Quản lý Bí mật"
      subtitle="Thiết kế bảo vệ nhiều lớp ở tầng xác thực, truy vấn multi-tenant và quản trị bí mật Swarm"
      footerLeft={DATASHEET_FOOTER}
      footerRight="7 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1 gap-3.5">
        <div className="grid grid-cols-2 gap-4">
          {controls.map(([k, v], i) => (
            <div
              key={k}
              className={`rounded-xl bg-white px-5 py-3.5 flex items-start gap-3.5 ${i === controls.length - 1 ? 'col-span-2' : ''}`}
              style={{ border: '1px solid #CBD5E1', borderLeft: '5px solid #1E3A8A' }}
            >
              <div>
                <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#1E3A8A' }}>{k}</div>
                <div style={{ fontSize: '13.4px', color: '#334155', marginTop: '3px', lineHeight: 1.4 }}>{v}</div>
              </div>
            </div>
          ))}
        </div>

        <div
          className="rounded-xl px-5 py-3.5"
          style={{ backgroundColor: '#FFF7ED', border: '1px solid #FB923C', fontSize: '13.2px', color: '#9A3412', lineHeight: 1.45 }}
        >
          <strong>Minh bạch đánh giá bảo mật:</strong> Chưa có chứng nhận bảo mật độc lập. Báo cáo
          đánh giá OWASP (<span className="font-mono">2026-08-24-security-audit-owasp.md</span>) là
          bản nội bộ tháng 8/2026; một số mục đã sửa sau đó nhưng chưa có báo cáo đóng lại — không
          dùng như giấy chứng nhận độc lập.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 8: 7. Vận hành, CI/CD & Kiểm thử
 */
export function AgDatasheet08OperationsCi() {
  const ops = [
    ['Đóng gói', 'Docker image riêng cho backend, notifications, webapp, ba service Go, scheduler'],
    ['Điều phối Production', 'Docker Swarm, một node manager'],
    ['Cập nhật an toàn', 'start-first, tự rollback khi healthcheck thất bại, monitor 120 giây'],
    ['Migration & Môi trường', 'Chạy một lần trong CI trước khi deploy stack · Staging và production tách biệt cùng pipeline'],
    ['Quan sát (Observability)', 'OpenTelemetry cho sáu service, Prometheus metrics, SigNoz (log, trace, host)'],
    ['Kiểm tra sống', '/healthz ở backend và các service Go · /ready ở service Pace'],
    ['Lịch sử phát hành', '13 tag từ v1.0.2 đến v1.2.3 · Hơn 6.000 commit từ 3/2026'],
    ['Bộ kiểm thử', '615 file spec Jest và 59 file test Go'],
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="7. Vận hành, Triển khai CI/CD & Kiểm thử tự động"
      subtitle="Quy trình phát hành lặp lại bằng Docker Swarm, giám sát tập trung SigNoz và bộ kiểm thử 674 tệp"
      footerLeft={DATASHEET_FOOTER}
      footerRight="8 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div
          className="grid grid-cols-12 px-6 py-3 text-white font-bold"
          style={{ background: 'linear-gradient(90deg, #0D9488 0%, #1E3A8A 100%)', fontSize: '14px' }}
        >
          <div className="col-span-3">Hạng mục vận hành</div>
          <div className="col-span-9">Thông số triển khai thực tế</div>
        </div>
        <div className="divide-y divide-slate-200">
          {ops.map(([k, v], i) => (
            <div
              key={k}
              className="grid grid-cols-12 px-6 py-3.5 items-center"
              style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
            >
              <div className="col-span-3 font-extrabold text-[#0F766E]" style={{ fontSize: '13.8px' }}>
                {k}
              </div>
              <div className="col-span-9 font-medium text-[#0F172A]" style={{ fontSize: '13.8px', lineHeight: 1.4 }}>
                {v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 9: 8. Tích hợp & 9. Tám giới hạn đã biết
 */
export function AgDatasheet09IntegrationsAndLimits() {
  const integrations = [
    ['PayOS', 'Merchant, kênh theo tổ chức, webhook công khai'],
    ['SePay', 'Tài khoản, webhook, đối chiếu mã đơn'],
    ['Zalo OA', 'OA của sân, app ID & secret, mẫu tin đã duyệt'],
    ['Mapbox', 'Token công khai, giới hạn theo tên miền'],
    ['MQTT', 'Broker nội bộ/cloud, GPS đúng topic & serial'],
    ['R2', 'Bucket private, access key và secret'],
  ];

  const limits = [
    'Production đang chạy 1 replica mỗi service trên 1 node manager — chưa có bằng chứng chịu tải nhiều node.',
    'Chưa có benchmark tải công bố; số route và số model không phải chỉ số hiệu năng.',
    'App khách & caddie dùng Expo/RN; phần quản trị chạy trên trình duyệt, chưa có app quản lý riêng.',
    'Thanh toán chỉ hỗ trợ PayOS và SePay; chưa nối hóa đơn điện tử.',
    'Bảng nhịp chơi cần GPS thật (thiếu thì caddie bấm tay); thiếu Mapbox token mất bản đồ.',
    'Chưa có SLA bằng văn bản trong repo; mức nêu trong proposal là mức đề xuất.',
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="8. Yêu cầu tích hợp & 9. Giới hạn kỹ thuật đã biết"
      subtitle="Nêu thẳng các điều kiện tích hợp và 8 giới hạn hiện hành để đội IT sân đánh giá chính xác"
      footerLeft={DATASHEET_FOOTER}
      footerRight="9 / 10"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1">
        <div className="col-span-5 rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #3B82F6' }}>
          <div className="px-5 py-3 text-white font-extrabold" style={{ backgroundColor: '#1E3A8A', fontSize: '15px' }}>
            8. Điều kiện 6 tích hợp ngoài
          </div>
          <div className="divide-y divide-slate-200 px-4 flex-1 flex flex-col justify-center">
            {integrations.map(([sys, req]) => (
              <div key={sys} className="py-3 flex items-baseline gap-3">
                <span className="w-[82px] shrink-0 font-mono text-xs font-extrabold text-sky-700">{sys}</span>
                <span style={{ fontSize: '13px', color: '#334155', lineHeight: 1.38 }}>{req}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-7 rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #FB923C' }}>
          <div className="px-5 py-3 text-white font-extrabold" style={{ backgroundColor: '#EA580C', fontSize: '15px' }}>
            9. Giới hạn đã biết (Minh bạch trước triển khai)
          </div>
          <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-center">
            {limits.map((lim, i) => (
              <div
                key={i}
                className="rounded-xl px-4 py-2.5 flex items-start gap-3"
                style={{ backgroundColor: '#FFF7ED', border: '1px solid #FED7AA' }}
              >
                <span className="font-mono text-xs font-extrabold text-orange-700 mt-0.5">0{i + 1}</span>
                <span style={{ fontSize: '13.2px', color: '#1E293B', lineHeight: 1.4 }}>{lim}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 10: 10. Tuân thủ và dữ liệu cá nhân
 */
export function AgDatasheet10Privacy() {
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
          10. Tuân thủ &amp; Bảo vệ Dữ liệu Cá nhân
        </span>
        <h1
          className="mt-2"
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '42px',
            fontWeight: 800,
            color: '#FFFFFF',
            lineHeight: 1.18,
          }}
        >
          Quản trị dữ liệu khách chơi minh bạch &amp; có trách nhiệm
        </h1>

        <div className="mt-8 grid grid-cols-3 gap-6">
          {[
            {
              title: 'Dữ liệu hệ thống lưu trữ',
              body: 'Lưu tên, số điện thoại, lịch sử vòng chơi và ảnh của khách chơi golf gắn với từng tổ chức sân.',
            },
            {
              title: 'Cơ chế sẵn có trong phần mềm',
              body: 'Hệ thống đã tích hợp sẵn màn hình delete-account và chính sách quyền riêng tư cho người dùng.',
            },
            {
              title: 'Thống nhất quy trình với sân',
              body: 'Hai bên cần thống nhất thời hạn lưu trữ, phạm vi sử dụng và quy trình xóa khi khách yêu cầu cùng tư vấn pháp lý của sân.',
            },
          ].map((card, i) => (
            <div
              key={card.title}
              className="rounded-2xl p-6"
              style={{
                backgroundColor: 'rgba(26, 46, 86, 0.82)',
                borderTop: '5px solid #38BDF8',
              }}
            >
              <div className="font-mono text-xs font-extrabold text-emerald-400">MỤC 0{i + 1}</div>
              <div style={{ fontSize: '18px', fontWeight: 800, color: '#FFFFFF', marginTop: '8px' }}>
                {card.title}
              </div>
              <p style={{ fontSize: '14.2px', color: '#CBD5E1', marginTop: '10px', lineHeight: 1.55 }}>
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}
