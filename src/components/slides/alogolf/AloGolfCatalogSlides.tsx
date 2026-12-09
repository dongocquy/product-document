import React from 'react';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const CATALOG_FOOTER = 'Công ty TNHH Công nghệ DSoft · AloGolf · Product Catalog · Danh mục 46 phân hệ & 5 bề mặt người dùng';

/**
 * Catalog Slide 1: Cover
 */
export function AgCatalog01Cover() {
  const stats = [
    { num: '5', label: 'Bề mặt người dùng', sub: 'Web · Mobile · Kiosk · In ấn' },
    { num: '46', label: 'Module nghiệp vụ', sub: 'Chia 8 nhóm phân quyền rõ ràng' },
    { num: '6', label: 'Hệ thống tích hợp', sub: 'PayOS · SePay · Zalo · Mapbox · MQTT' },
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
            Product Catalog · Danh mục Phân hệ &amp; Màn hình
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
            fontSize: '62px',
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
            fontSize: '34px',
            fontWeight: 800,
            letterSpacing: '0.02em',
            lineHeight: 1.28,
            marginTop: '12px',
            maxWidth: '940px',
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 48%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          DANH MỤC 46 PHÂN HỆ, 5 BỀ MẶT &amp; TÍCH HỢP VẬN HÀNH SÂN GOLF
        </h2>

        <p className="mt-5 max-w-3xl" style={{ fontSize: '16.5px', color: '#CBD5E1', lineHeight: 1.5 }}>
          Liệt kê đầy đủ toàn bộ module sân nhận được khi triển khai, phân chia theo 8 nhóm quyền
          chuẩn trong hệ thống (<span className="font-mono text-sky-300">business-modules.ts</span>).
        </p>

        <div className="mt-10 grid grid-cols-3 gap-8">
          {stats.map((s) => (
            <div
              key={s.label}
              className="relative rounded-xl overflow-hidden flex flex-col items-center justify-center px-5"
              style={{
                width: '250px',
                height: '112px',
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
              <div className="font-mono tabular-nums" style={{ fontSize: '30px', fontWeight: 800, color: '#56E0C4', lineHeight: 1.1 }}>
                {s.num}
              </div>
              <div style={{ fontSize: '15px', fontWeight: 800, color: '#FFFFFF', marginTop: '4px' }}>
                {s.label}
              </div>
              <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '2px' }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

/**
 * Catalog Slide 2: Năm bề mặt người dùng
 */
export function AgCatalog02FiveSurfaces() {
  const surfaces = [
    {
      name: 'Bảng điều hành',
      users: 'Chủ sân, quản lý, lễ tân, starter, marshal, thu ngân',
      platform: 'Trình duyệt web · Đường dẫn /business',
      color: '#1E3A8A',
    },
    {
      name: 'App caddie',
      users: 'Caddie tác nghiệp ngoài sân',
      platform: 'Điện thoại (Expo / React Native) & bản web /caddy',
      color: '#0D9488',
    },
    {
      name: 'App khách chơi',
      users: 'Golfer xem điểm, đặt sân, bảng tin & bạn chơi',
      platform: 'Điện thoại & bản web /social',
      color: '#0284C7',
    },
    {
      name: 'Kiosk tự phục vụ',
      users: 'Khách tự quét bag tag check-in & check-out tại sân',
      platform: 'Tablet hoặc máy đặt tại quầy · Đường dẫn /kiosk',
      color: '#EA580C',
    },
    {
      name: 'Quản trị hệ thống',
      users: 'Đội ngũ kỹ thuật vận hành nền tảng',
      platform: 'Đường dẫn /system · Tách biệt hoàn toàn khỏi dữ liệu sân',
      color: '#475569',
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="1. Năm bề mặt người dùng tách biệt theo vai trò"
      subtitle="Mỗi nhóm nhân sự và khách chơi sử dụng giao diện tối ưu cho đúng thiết bị tác nghiệp"
      footerLeft={CATALOG_FOOTER}
      footerRight="2 / 8"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div
          className="rounded-2xl bg-white overflow-hidden"
          style={{ border: '1px solid #CBD5E1', boxShadow: '0 8px 22px rgba(15,23,42,0.06)' }}
        >
          <div
            className="grid grid-cols-12 px-6 py-3.5 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '14.5px' }}
          >
            <div className="col-span-3">Bề mặt</div>
            <div className="col-span-4">Đối tượng sử dụng</div>
            <div className="col-span-5">Nền tảng &amp; Đường dẫn</div>
          </div>

          <div className="divide-y divide-slate-200">
            {surfaces.map((s) => (
              <div key={s.name} className="grid grid-cols-12 px-6 py-4 items-center">
                <div className="col-span-3 flex items-center gap-3">
                  <span className="w-2.5 h-7 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                  <span style={{ fontSize: '15.5px', fontWeight: 800, color: '#0F172A' }}>{s.name}</span>
                </div>
                <div className="col-span-4 pr-3" style={{ fontSize: '14px', color: '#334155', lineHeight: 1.4 }}>
                  {s.users}
                </div>
                <div className="col-span-5 font-mono" style={{ fontSize: '13.2px', color: '#1E3A8A', fontWeight: 600 }}>
                  {s.platform}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="rounded-xl px-6 py-3.5 text-center"
          style={{
            backgroundColor: '#EFF6FF',
            border: '1px solid #60A5FA',
            fontSize: '14.5px',
            fontWeight: 700,
            color: '#1E3A8A',
          }}
        >
          Đi kèm thêm màn hình in chuyên biệt cho phiếu đặt sân (Booking Print View).
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 3: Nhóm 2.1 Vận hành sân (11) & Nhóm 2.2 Caddie (5)
 */
export function AgCatalog03OpsAndCaddie() {
  const opsModules = [
    ['Tee time', 'Mở lịch, đặt chỗ, giữ chỗ theo khung giờ'],
    ['Đặt sân', 'Danh sách lượt đặt, xác nhận, huỷ, đổi'],
    ['Check-in', 'Tiếp nhận khách, gán bag tag, mở lượt chơi'],
    ['Quản lý flight', 'Tạo, sửa, ghép flight, đổi caddie hoặc xe giữa chừng'],
    ['Starter tạo flight', 'Màn hình riêng cho starter ở khu vực tee'],
    ['Điều caddie', 'Ghép caddie vào flight theo ca và tay nghề'],
    ['Check-out', 'Chốt lượt chơi, thu tiền còn lại, đóng flight'],
    ['Bảng nhịp chơi', 'Bản đồ và danh sách flight theo thời gian thực'],
    ['Flight đã huỷ', 'Tra cứu lý do và người thực hiện huỷ'],
    ['Biến động flight', 'Lịch sử đổi caddie, đổi xe và lý do'],
    ['Danh sách flight', 'Màn hình tương thích cho app di động & link trực tiếp'],
  ];

  const caddieModules = [
    ['Ca làm việc', 'Định nghĩa ca, đăng ký ca, duyệt ca'],
    ['Lịch caddie', 'Xếp lịch làm việc theo ngày, theo nhóm'],
    ['Hồ sơ caddie', 'Thông tin, tay nghề, đánh giá, đội nhóm'],
    ['Nghiệp vụ caddie', 'Nhận flight, nhận túi, nhập điểm, bấm giờ cú đánh'],
    ['Báo cáo caddie', 'Thống kê số flight, số giờ phục vụ và đánh giá'],
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="2.1 Vận hành sân (11 module) & 2.2 Caddie (5 module)"
      subtitle="16 module trọng tâm quản trị trọn vòng đời từ đặt tee time đến điều phối caddie ngoài sân"
      footerLeft={CATALOG_FOOTER}
      footerRight="3 / 8"
    >
      <div className="grid grid-cols-12 gap-5 h-full py-1">
        {/* Left: 2.1 Vận hành sân (11) */}
        <div
          className="col-span-7 rounded-2xl bg-white overflow-hidden flex flex-col"
          style={{ border: '1px solid #3B82F6' }}
        >
          <div
            className="px-5 py-3 text-white flex items-center justify-between"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}
          >
            <span style={{ fontSize: '15.5px', fontWeight: 800 }}>2.1 Vận hành sân</span>
            <span className="font-mono text-xs font-bold">11 MODULE</span>
          </div>
          <div className="p-3.5 grid grid-cols-1 divide-y divide-slate-100 flex-1">
            {opsModules.map(([name, desc]) => (
              <div key={name} className="py-1.5 flex items-baseline gap-3">
                <span className="w-[155px] shrink-0 font-bold text-[#0F172A]" style={{ fontSize: '13.2px' }}>
                  {name}
                </span>
                <span className="text-[#475569]" style={{ fontSize: '12.8px', lineHeight: 1.3 }}>
                  {desc}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: 2.2 Caddie (5) */}
        <div
          className="col-span-5 rounded-2xl bg-white overflow-hidden flex flex-col"
          style={{ border: '1px solid #14B8A6' }}
        >
          <div
            className="px-5 py-3 text-white flex items-center justify-between"
            style={{ background: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)' }}
          >
            <span style={{ fontSize: '15.5px', fontWeight: 800 }}>2.2 Quản lý Caddie</span>
            <span className="font-mono text-xs font-bold">5 MODULE</span>
          </div>
          <div className="p-4 space-y-3 flex-1 flex flex-col justify-center">
            {caddieModules.map(([name, desc], idx) => (
              <div
                key={name}
                className="rounded-xl px-4 py-3 flex items-start gap-3"
                style={{ backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}
              >
                <span className="font-mono text-xs font-extrabold text-teal-700 mt-0.5">
                  0{idx + 1}
                </span>
                <div>
                  <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#0F172A' }}>{name}</div>
                  <div style={{ fontSize: '13px', color: '#334155', marginTop: '2px', lineHeight: 1.38 }}>
                    {desc}
                  </div>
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
 * Catalog Slide 4: Nhóm 2.3 Khách hàng & Hội viên (5) & Nhóm 2.4 Tài chính (5)
 */
export function AgCatalog04CustomerAndFinance() {
  const customerModules = [
    ['Golfer', 'Hồ sơ người chơi và toàn bộ lịch sử vòng đấu'],
    ['Hội viên', 'Danh sách hội viên và trạng thái hoạt động'],
    ['Gói chơi', 'Quản lý gói theo số buổi hoặc theo kỳ sử dụng'],
    ['Hợp đồng', 'Hợp đồng hội viên, thời hạn hiệu lực và điều khoản'],
    ['Phí định kỳ', 'Theo dõi khoản phí, kỳ thu và công nợ hội viên'],
  ];

  const financeModules = [
    ['POS', 'Bán hàng tại quầy Proshop/dịch vụ, gắn thẳng vào lượt chơi'],
    ['Hóa đơn', 'Danh sách hóa đơn và theo dõi trạng thái phát hành'],
    ['VAT', 'Bảng kê và tổng hợp số liệu thuế GTGT'],
    ['Nhà hàng', 'Order món ăn/đồ uống, gộp thẳng vào hóa đơn lượt chơi'],
    ['Kho', 'Quản lý nhập xuất vật tư và kiểm soát tồn kho'],
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="2.3 Khách hàng & Hội viên (5) · 2.4 Tài chính (5)"
      subtitle="Gắn trực tiếp quyền lợi hội viên, tiêu dùng POS/nhà hàng và chứng từ hóa đơn về đúng lượt chơi"
      footerLeft={CATALOG_FOOTER}
      footerRight="4 / 8"
    >
      <div className="grid grid-cols-2 gap-6 h-full py-2">
        <div
          className="rounded-2xl bg-white overflow-hidden flex flex-col"
          style={{ border: '1px solid #60A5FA' }}
        >
          <div
            className="px-6 py-3.5 text-white flex items-center justify-between"
            style={{ background: 'linear-gradient(90deg, #0284C7 0%, #1E3A8A 100%)' }}
          >
            <span style={{ fontSize: '16.5px', fontWeight: 800 }}>2.3 Khách hàng &amp; Hội viên</span>
            <span className="font-mono text-xs font-bold">5 MODULE</span>
          </div>
          <div className="p-5 space-y-3 flex-1 flex flex-col justify-center">
            {customerModules.map(([name, desc], i) => (
              <div key={name} className="rounded-xl px-4 py-3 flex items-start gap-3.5" style={{ backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                <span className="w-7 h-7 rounded-lg bg-[#1E3A8A] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                  0{i + 1}
                </span>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 800, color: '#0F172A' }}>{name}</div>
                  <div style={{ fontSize: '13.2px', color: '#475569', marginTop: '2px' }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="rounded-2xl bg-white overflow-hidden flex flex-col"
          style={{ border: '1px solid #FB923C' }}
        >
          <div
            className="px-6 py-3.5 text-white flex items-center justify-between"
            style={{ background: 'linear-gradient(90deg, #F59E0B 0%, #EA580C 100%)' }}
          >
            <span style={{ fontSize: '16.5px', fontWeight: 800 }}>2.4 Tài chính · POS · Kho</span>
            <span className="font-mono text-xs font-bold">5 MODULE</span>
          </div>
          <div className="p-5 space-y-3 flex-1 flex flex-col justify-center">
            {financeModules.map(([name, desc], i) => (
              <div key={name} className="rounded-xl px-4 py-3 flex items-start gap-3.5" style={{ backgroundColor: '#FFF7ED', border: '1px solid #FED7AA' }}>
                <span className="w-7 h-7 rounded-lg bg-[#EA580C] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                  0{i + 1}
                </span>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 800, color: '#0F172A' }}>{name}</div>
                  <div style={{ fontSize: '13.2px', color: '#475569', marginTop: '2px' }}>{desc}</div>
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
 * Catalog Slide 5: Nhóm 2.5 Tài sản (6) & Nhóm 2.6 Báo cáo (2)
 */
export function AgCatalog05AssetsAndReports() {
  const assetModules = [
    ['Xe buggy', 'Danh sách xe, trạng thái sẵn sàng và lịch sử sử dụng'],
    ['Thiết bị GPS', 'Quản lý thiết bị GPS, gán vào xe và theo dõi tín hiệu'],
    ['Kiosk', 'Thiết bị kiosk tại quầy, mã ghép nối và trạng thái'],
    ['Tủ đồ (Locker)', 'Quản lý khu tủ, từng tủ, lịch sử gán và trả'],
    ['Bag tag', 'Cấp thẻ, in thẻ, thu hồi và lưu lịch sử trạng thái'],
    ['Bảo trì', 'Lập và theo dõi lịch bảo trì xe buggy cùng thiết bị'],
  ];

  const reportModules = [
    {
      name: 'Báo cáo Analytics (5 nhóm)',
      desc: 'Sự kiện chuyển hố · Phân tích thời gian · Thời gian round theo flight · Flight theo đường · Tốc độ chơi. Xuất CSV và Excel.',
    },
    {
      name: 'Báo cáo Caddie',
      desc: 'Thống kê hiệu suất phục vụ, số lượt dẫn flight, số giờ công và điểm đánh giá chất lượng caddie.',
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="2.5 Quản lý Tài sản (6) & 2.6 Báo cáo (2)"
      subtitle="Kiểm soát tập trung xe buggy, GPS, kiosk, tủ đồ, bag tag và khai thác báo cáo phân tích vận hành"
      footerLeft={CATALOG_FOOTER}
      footerRight="5 / 8"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-2">
        <div
          className="col-span-7 rounded-2xl bg-white overflow-hidden flex flex-col"
          style={{ border: '1px solid #0D9488' }}
        >
          <div
            className="px-6 py-3.5 text-white flex items-center justify-between"
            style={{ background: 'linear-gradient(90deg, #0D9488 0%, #0284C7 100%)' }}
          >
            <span style={{ fontSize: '16px', fontWeight: 800 }}>2.5 Quản lý Tài sản sân</span>
            <span className="font-mono text-xs font-bold">6 MODULE</span>
          </div>
          <div className="p-4 grid grid-cols-2 gap-3.5 flex-1 content-center">
            {assetModules.map(([name, desc]) => (
              <div
                key={name}
                className="rounded-xl p-4"
                style={{ backgroundColor: '#F8FAFC', border: '1px solid #CBD5E1' }}
              >
                <div style={{ fontSize: '15px', fontWeight: 800, color: '#0F766E' }}>{name}</div>
                <p style={{ fontSize: '13px', color: '#475569', marginTop: '5px', lineHeight: 1.4 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="col-span-5 rounded-2xl bg-white overflow-hidden flex flex-col"
          style={{ border: '1px solid #3B82F6' }}
        >
          <div
            className="px-6 py-3.5 text-white flex items-center justify-between"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #2563EB 100%)' }}
          >
            <span style={{ fontSize: '16px', fontWeight: 800 }}>2.6 Báo cáo điều hành</span>
            <span className="font-mono text-xs font-bold">2 MODULE</span>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-center gap-5">
            {reportModules.map((r, i) => (
              <div
                key={r.name}
                className="rounded-xl p-5"
                style={{
                  backgroundColor: i === 0 ? '#EFF6FF' : '#F8FAFC',
                  border: i === 0 ? '1.5px solid #60A5FA' : '1px solid #CBD5E1',
                }}
              >
                <div style={{ fontSize: '16.5px', fontWeight: 800, color: '#1E3A8A' }}>{r.name}</div>
                <p style={{ fontSize: '14px', color: '#334155', marginTop: '8px', lineHeight: 1.5 }}>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 6: Nhóm 2.7 Cấu hình (11) & Nhóm 2.8 Nhân sự (1)
 */
export function AgCatalog06ConfigAndHr() {
  const configs = [
    'Cấu hình sân & đường chơi',
    'Cấu hình lịch Tee time',
    'Cấu hình ca làm việc caddie',
    'Cấu hình cổng thanh toán',
    'Ngưỡng cảnh báo nhịp chơi',
    'Kết nối Zalo OA của sân',
    'Phân quyền (8 nhóm / 46 module)',
    'Nhật ký kiểm toán (Audit Log)',
    'Bộ lý do huỷ flight',
    'Bộ lý do đổi caddie hoặc xe',
    'Bộ lý do bỏ hố / kết thúc sớm',
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="2.7 Cấu hình hệ thống (11) & 2.8 Nhân sự (1)"
      subtitle="Toàn bộ tham số vận hành, quy tắc lý do và tài khoản nhân viên đều cấu hình trực tiếp không cần sửa mã"
      footerLeft={CATALOG_FOOTER}
      footerRight="6 / 8"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-2">
        <div
          className="col-span-8 rounded-2xl bg-white overflow-hidden flex flex-col"
          style={{ border: '1px solid #3B82F6' }}
        >
          <div
            className="px-6 py-3.5 text-white flex items-center justify-between"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}
          >
            <span style={{ fontSize: '16px', fontWeight: 800 }}>2.7 Cấu hình vận hành &amp; Quản trị</span>
            <span className="font-mono text-xs font-bold">11 MODULE</span>
          </div>
          <div className="p-5 grid grid-cols-2 gap-3 flex-1 content-center">
            {configs.map((cfg, idx) => (
              <div
                key={cfg}
                className="rounded-xl px-4 py-3 flex items-center gap-3"
                style={{ backgroundColor: '#F8FAFC', border: '1px solid #CBD5E1' }}
              >
                <span className="font-mono text-xs font-extrabold text-sky-700 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span style={{ fontSize: '13.8px', fontWeight: 700, color: '#0F172A' }}>{cfg}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="col-span-4 rounded-2xl bg-white overflow-hidden flex flex-col"
          style={{ border: '1px solid #0D9488' }}
        >
          <div
            className="px-6 py-3.5 text-white flex items-center justify-between"
            style={{ background: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)' }}
          >
            <span style={{ fontSize: '16px', fontWeight: 800 }}>2.8 Nhân sự</span>
            <span className="font-mono text-xs font-bold">1 MODULE</span>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="rounded-xl p-4" style={{ backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#0F766E' }}>
                  Quản lý tài khoản nhân viên
                </div>
                <p style={{ fontSize: '13.5px', color: '#334155', marginTop: '6px', lineHeight: 1.48 }}>
                  Tạo mới tài khoản, gán vào đúng nhóm quyền theo vai trò công việc tại sân.
                </p>
              </div>
              <div className="rounded-xl p-4" style={{ backgroundColor: '#F8FAFC', border: '1px solid #CBD5E1' }}>
                <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#0F172A' }}>
                  Khoá / Mở tức thời
                </div>
                <p style={{ fontSize: '13.5px', color: '#334155', marginTop: '6px', lineHeight: 1.48 }}>
                  Chủ động khoá hoặc mở lại quyền truy cập khi nhân sự chuyển ca hoặc nghỉ việc.
                </p>
              </div>
            </div>

            <div
              className="rounded-xl px-4 py-3 text-center font-mono"
              style={{ backgroundColor: '#1E3A8A', color: '#FFFFFF', fontSize: '14px', fontWeight: 800 }}
            >
              Tổng cộng: 46 Module / 8 Nhóm
            </div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 7: 3. Vận hành trong sân (Nhịp chơi & Bấm giờ cú đánh)
 */
export function AgCatalog07InCoursePace() {
  const states = [
    { name: 'Đang chuẩn bị', desc: 'Xe đang di chuyển ra tee hoặc giữa các hố', bg: '#E2E8F0', color: '#334155' },
    { name: 'Chờ phát bóng', desc: 'Đã tới tee, đang chờ vào fairway', bg: '#DBEAFE', color: '#1E40AF' },
    { name: 'Đang chơi', desc: 'Trong fairway hoặc green, đúng định mức', bg: '#DCFCE7', color: '#166534' },
    { name: 'Hơi chậm', desc: 'Vượt định mức hố từ 1 đến 3 phút (+60s)', bg: '#FEF9C3', color: '#854D0E' },
    { name: 'Chậm', desc: 'Vượt định mức nhiều hơn (+180s)', bg: '#FFEDD5', color: '#9A3412' },
    { name: 'SOS', desc: 'Vượt ngưỡng nghiêm trọng (+300s), cần can thiệp', bg: '#FEE2E2', color: '#991B1B' },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="3. Vận hành trong sân: Nhịp chơi GPS & Bấm giờ cú đánh"
      subtitle="3 mốc (tee · fairway · green), 6 trạng thái duy nhất mỗi thời điểm và hệ mốc bấm giờ cho caddie"
      footerLeft={CATALOG_FOOTER}
      footerRight="7 / 8"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1">
        {/* Left: 3.1 Nhịp chơi */}
        <div className="col-span-7 flex flex-col justify-between gap-3">
          <div className="rounded-2xl bg-white p-5 flex-1 flex flex-col justify-between" style={{ border: '1px solid #CBD5E1' }}>
            <div>
              <div style={{ fontSize: '16.5px', fontWeight: 800, color: '#1E3A8A' }}>
                3.1 Nhịp chơi — 6 trạng thái theo thời gian thực
              </div>
              <p style={{ fontSize: '13.2px', color: '#475569', marginTop: '4px' }}>
                GPS xe buggy gửi vị trí qua MQTT → xác định hố &amp; chặng (tee, fairway, green).
              </p>
            </div>
            <div className="space-y-2 mt-3">
              {states.map((st) => (
                <div
                  key={st.name}
                  className="rounded-xl px-4 py-2.5 flex items-center justify-between gap-3"
                  style={{ backgroundColor: st.bg }}
                >
                  <span style={{ fontSize: '14px', fontWeight: 800, color: st.color, minWidth: '135px' }}>
                    {st.name}
                  </span>
                  <span style={{ fontSize: '13px', color: '#1E293B', flex: 1 }}>{st.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="rounded-xl px-5 py-3 text-center font-semibold"
            style={{ backgroundColor: '#EFF6FF', border: '1px solid #60A5FA', fontSize: '13.5px', color: '#1E3A8A' }}
          >
            Ngưỡng mặc định: +60s · +180s · +300s so với định mức hố (sân chỉnh được trong cấu hình cảnh báo)
          </div>
        </div>

        {/* Right: 3.2 Bấm giờ cú đánh */}
        <div className="col-span-5 flex flex-col justify-center">
          <div
            className="relative rounded-2xl overflow-hidden p-6 h-full flex flex-col justify-between"
            style={{ backgroundColor: '#F3F6FA', border: '1px solid #93C5FD' }}
          >
            <div
              className="absolute left-0 top-0 bottom-0"
              style={{ width: '10px', background: 'linear-gradient(180deg, #1E3A8A 0%, #0EA5E9 100%)' }}
            />
            <div className="pl-5 space-y-4">
              <div style={{ fontSize: '18px', fontWeight: 800, color: '#0284C7', textTransform: 'uppercase' }}>
                3.2 Bấm giờ cú đánh (Shot Timer)
              </div>
              <p style={{ fontSize: '14.5px', color: '#334155', lineHeight: 1.55 }}>
                Sân có thể bật linh hoạt các mốc bấm giờ riêng cho caddie ngay trên ứng dụng di động:
              </p>
              <div className="space-y-3">
                {[
                  'Định nghĩa tên mốc, thứ tự thực hiện và quy định bắt buộc hay tùy chọn.',
                  'Caddie bấm bắt đầu và kết thúc trực tiếp trên App Caddie ngoài sân.',
                  'Toàn bộ thời gian thực tế đồng bộ tự động vào báo cáo và file Excel xuất ra.',
                ].map((line, i) => (
                  <div key={i} className="rounded-xl bg-white p-3.5 flex items-start gap-3" style={{ border: '1px solid #CBD5E1' }}>
                    <span className="font-mono text-xs font-extrabold text-sky-700 mt-0.5">0{i + 1}</span>
                    <span style={{ fontSize: '13.5px', color: '#1E293B', lineHeight: 1.42 }}>{line}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="ml-5 rounded-xl px-4 py-3 text-center"
              style={{
                background: 'linear-gradient(180deg, #FEF3C7 0%, #FDE68A 48%, #F5B864 100%)',
                border: '1.5px solid #B45309',
                color: '#9A3412',
                fontSize: '13.5px',
                fontWeight: 700,
              }}
            >
              Bổ sung dữ liệu tay tin cậy cùng với hệ thống GPS xe buggy
            </div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 8: 4. Tích hợp & 5. Ngoài phạm vi hiện tại
 */
export function AgCatalog08IntegrationsAndLimits() {
  const integrations = [
    ['PayOS, SePay', 'Nhận thanh toán online và webhook xác nhận tự động'],
    ['Zalo OA & ZNS', 'Gửi tin xác nhận đặt sân kèm QR và nhắc giờ check-in'],
    ['Mapbox', 'Hiển thị bản đồ sân và bản đồ nhịp chơi thời gian thực'],
    ['MQTT', 'Nhận dữ liệu vị trí telemetry từ thiết bị GPS trên xe buggy'],
    ['Cloudflare R2', 'Lưu trữ ảnh và tệp đính kèm với URL có chữ ký'],
    ['SigNoz', 'Thu thập log, metric, trace phục vụ giám sát kỹ thuật'],
  ];

  const outOfScope = [
    'Chưa tích hợp cổng thanh toán ngoài PayOS và SePay.',
    'Chưa có chức năng chấm công vân tay.',
    'Chưa kết nối phát hành hóa đơn điện tử.',
    'Bảng giá không công bố cố định trong repo — báo giá theo quy mô sân.',
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="4. Hệ thống tích hợp & 5. Ngoài phạm vi hiện tại"
      subtitle="Rõ ràng các kết nối đã sẵn sàng cùng những hạng mục nằm ngoài phạm vi bản giao tiêu chuẩn"
      footerLeft={CATALOG_FOOTER}
      footerRight="8 / 8"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-2">
        <div
          className="col-span-7 rounded-2xl bg-white overflow-hidden flex flex-col"
          style={{ border: '1px solid #3B82F6' }}
        >
          <div
            className="px-6 py-3.5 text-white flex items-center justify-between"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}
          >
            <span style={{ fontSize: '16px', fontWeight: 800 }}>4. Sáu hệ thống đã tích hợp</span>
            <span className="font-mono text-xs font-bold">READY</span>
          </div>
          <div className="divide-y divide-slate-200 flex-1 flex flex-col justify-center px-5">
            {integrations.map(([sys, role]) => (
              <div key={sys} className="py-3 flex items-baseline gap-4">
                <span className="w-[150px] shrink-0 font-mono font-extrabold text-[#1E3A8A]" style={{ fontSize: '14px' }}>
                  {sys}
                </span>
                <span style={{ fontSize: '14px', color: '#334155', lineHeight: 1.4 }}>{role}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="col-span-5 rounded-2xl bg-white overflow-hidden flex flex-col"
          style={{ border: '1px solid #FB923C' }}
        >
          <div
            className="px-6 py-3.5 text-white flex items-center justify-between"
            style={{ background: 'linear-gradient(90deg, #EA580C 0%, #F59E0B 100%)' }}
          >
            <span style={{ fontSize: '16px', fontWeight: 800 }}>5. Ngoài phạm vi hiện tại</span>
            <span className="font-mono text-xs font-bold">MINH BẠCH</span>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-center space-y-3.5">
            {outOfScope.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl p-4 flex items-start gap-3"
                style={{ backgroundColor: '#FFF7ED', border: '1px solid #FED7AA' }}
              >
                <span className="font-mono text-xs font-extrabold text-orange-700 mt-0.5">
                  0{idx + 1}
                </span>
                <span style={{ fontSize: '14px', color: '#1E293B', lineHeight: 1.45 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}
