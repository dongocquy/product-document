import React from 'react';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

/**
 * AloGolf Slide 11: Báo cáo lấy từ dữ liệu GPS, không phải từ trí nhớ
 */
export function AgSlide11GpsReports() {
  const reportGroups = [
    {
      num: '01',
      title: 'Chờ tee & Thời gian chơi từng hố',
      desc: 'Chỉ rõ hố nào hay phát sinh tắc nghẽn và thời gian chờ trung bình trước khi phát bóng.',
      topGradient: 'linear-gradient(90deg, #93C5FD 0%, #3B82F6 100%)',
      borderColor: '#93C5FD',
    },
    {
      num: '02',
      title: 'Thời gian một round theo flight',
      desc: 'Đo chính xác tổng thời gian hoàn thành 9 hoặc 18 hố của từng nhóm dựa trên lộ trình xe buggy.',
      topGradient: 'linear-gradient(90deg, #38BDF8 0%, #1D4ED8 100%)',
      borderColor: '#7DD3FC',
    },
    {
      num: '03',
      title: 'Hiệu suất từng đường chơi & khung giờ',
      desc: 'So sánh tốc độ vận hành và mức độ khai thác giữa các đường sân (A/B/C) và từng khung giờ trong tuần.',
      topGradient: 'linear-gradient(90deg, #0D9488 0%, #22C55E 100%)',
      borderColor: '#6EE7B7',
    },
    {
      num: '04',
      title: 'Xuất CSV và Excel để họp giao ban',
      desc: 'Trích xuất số liệu thô và báo cáo tổng hợp chỉ với 1 bấm để phục vụ họp điều hành tuần/tháng.',
      topGradient: 'linear-gradient(90deg, #F59E0B 0%, #EA580C 100%)',
      borderColor: '#FDBA74',
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="Báo cáo lấy từ dữ liệu GPS, không phải từ trí nhớ"
      subtitle="Trả lời trực tiếp bằng số liệu xe chạy trên sân: Hố nào hay tắc, khung giờ nào chậm, đường nào kéo dài"
      footerRight="11 / 15"
    >
      <div className="flex flex-col justify-between h-full py-2">
        <div className="grid grid-cols-2 gap-6">
          {reportGroups.map((r) => (
            <div
              key={r.num}
              className="rounded-2xl bg-white overflow-hidden px-6 py-6 flex flex-col justify-between relative"
              style={{
                border: `1px solid ${r.borderColor}`,
                boxShadow: '0 6px 18px rgba(15, 23, 42, 0.05)',
                minHeight: '190px',
              }}
            >
              <div className="absolute top-0 left-0 right-0" style={{ height: '9px', background: r.topGradient }} />
              <div className="pt-2">
                <span className="font-mono text-xs font-extrabold text-sky-700">BÁO CÁO {r.num}</span>
                <h3
                  className="mt-2"
                  style={{
                    fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                    fontSize: '19px',
                    fontWeight: 800,
                    color: '#0F172A',
                    lineHeight: 1.28,
                  }}
                >
                  {r.title}
                </h3>
                <p style={{ fontSize: '14.5px', color: '#475569', marginTop: '10px', lineHeight: 1.48 }}>
                  {r.desc}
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
          Dữ liệu đo trực tiếp từ GPS xe buggy trên sân — Làm cơ sở điều chỉnh giãn cách tee time chính xác.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * AloGolf Slide 12: Nhân viên mới chỉ thấy phần việc của mình
 */
export function AgSlide12Permissions() {
  const roles = [
    {
      num: '01',
      name: 'Lễ tân',
      scope: 'Đặt lịch tee time, nhận diện hội viên, check-in bag tag và điều phối khách đến.',
      color: '#1D4ED8',
    },
    {
      num: '02',
      name: 'Starter',
      scope: 'Quản lý thứ tự xuất phát tại tee, kiểm tra đủ nhóm khách và caddie trước giờ phát bóng.',
      color: '#0284C7',
    },
    {
      num: '03',
      name: 'Marshal',
      scope: 'Theo dõi bảng nhịp chơi GPS, tiếp nhận cảnh báo chậm / SOS và điều phối trên sân.',
      color: '#0D9488',
    },
    {
      num: '04',
      name: 'Thu ngân',
      scope: 'Chỉ thấy phần thu tiền, hóa đơn VAT, POS và đối soát giao dịch PayOS / SePay.',
      color: '#EA580C',
    },
  ];

  const governance = [
    {
      title: '8 Nhóm quyền chia theo đúng phần việc',
      desc: 'Bật tắt linh hoạt từng module cho từng vai trò — không cấp quyền tràn lan theo chức danh chung chung.',
    },
    {
      title: 'Nhật ký kiểm toán mọi thay đổi quan trọng',
      desc: 'Mọi chỉnh sửa giá, hủy lượt hay điều chỉnh thanh toán đều lưu dấu vết để cuối tháng đối chiếu rõ ràng.',
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="Nhân viên mới chỉ thấy phần việc của mình"
      subtitle="Tám nhóm quyền bật tắt theo từng module — Phân phạm vi rõ ràng kèm nhật ký kiểm toán mọi thay đổi"
      footerRight="12 / 15"
    >
      <div className="flex flex-col justify-between h-full py-2">
        <div className="grid grid-cols-4 gap-5">
          {roles.map((r) => (
            <div
              key={r.num}
              className="rounded-2xl bg-white overflow-hidden flex flex-col"
              style={{
                border: '1px solid #CBD5E1',
                boxShadow: '0 6px 16px rgba(15, 23, 42, 0.04)',
                minHeight: '255px',
              }}
            >
              <div
                className="px-5 py-3.5 text-white flex items-center justify-between"
                style={{ backgroundColor: r.color }}
              >
                <span style={{ fontSize: '17px', fontWeight: 800 }}>{r.name}</span>
                <span className="font-mono text-sm font-extrabold opacity-85">{r.num}</span>
              </div>
              <div className="p-5 flex-1 flex items-center">
                <p style={{ fontSize: '14.2px', color: '#334155', lineHeight: 1.5 }}>{r.scope}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6 mt-5">
          {governance.map((g) => (
            <div
              key={g.title}
              className="rounded-2xl bg-white px-6 py-4 flex items-stretch gap-4"
              style={{ border: '1px solid #CBD5E1' }}
            >
              <div className="shrink-0 rounded-full" style={{ width: '4px', backgroundColor: '#0D9488' }} />
              <div>
                <h3 style={{ fontSize: '16.5px', fontWeight: 800, color: '#0D9488' }}>{g.title}</h3>
                <p style={{ fontSize: '14px', color: '#334155', marginTop: '5px', lineHeight: 1.42 }}>
                  {g.desc}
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
 * AloGolf Slide 13: Khách chơi xem lại vòng đấu và kết bạn trong app
 */
export function AgSlide13GolferApp() {
  const pillars = [
    {
      stage: 'LỊCH SỬ & ĐIỂM SỐ',
      pillGradient: 'linear-gradient(90deg, #38BDF8 0%, #1D4ED8 100%)',
      checkColor: '#2563EB',
      items: [
        { title: 'Xem lại lịch sử vòng đấu', desc: 'Lưu trọn kết quả từng round và bảng điểm caddie đã nhập trên sân' },
        { title: 'Theo dõi phong độ cá nhân', desc: 'So sánh điểm số theo từng sân và từng đường chơi qua thời gian' },
      ],
    },
    {
      stage: 'ĐẶT SÂN LẠI NHANH',
      pillGradient: 'linear-gradient(90deg, #0D9488 0%, #6AD05A 100%)',
      checkColor: '#16A34A',
      items: [
        { title: 'Đặt sân lại ngay trong app', desc: 'Chọn khung giờ quen thuộc và hoàn tất lượt đặt chỉ với vài chạm' },
        { title: 'Dùng chung 1 tài khoản duy nhất', desc: 'Đồng bộ xuyên suốt từ đặt sân, gói hội viên đến điểm số vòng đấu' },
      ],
    },
    {
      stage: 'CỘNG ĐỒNG BẠN CHƠI',
      pillGradient: 'linear-gradient(90deg, #FCD34D 0%, #F97316 100%)',
      checkColor: '#EA580C',
      items: [
        { title: 'Bảng tin & chia sẻ vòng đấu', desc: 'Khách chơi khoe thành tích, ảnh đẹp và cảm xúc sau mỗi buổi lên sân' },
        { title: 'Kết bạn & rủ nhóm đặt cùng', desc: 'Giữ chân nhóm khách cố định quay lại tự nhiên hơn chạy khuyến mãi' },
      ],
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="Khách chơi xem lại vòng đấu và kết bạn trong app"
      subtitle="Giữ chân nhóm khách chơi cố định quay lại tự nhiên — Chạy trên cùng tài khoản với lúc đặt sân"
      footerRight="13 / 15"
    >
      <div className="grid grid-cols-3 gap-8 items-stretch h-full pt-8 pb-4">
        {pillars.map((col) => (
          <div
            key={col.stage}
            className="relative rounded-2xl px-6 pt-12 pb-6 flex flex-col"
            style={{
              border: '1.5px solid #94A3B8',
              backgroundColor: '#F8FAFC',
            }}
          >
            <div
              className="absolute left-1/2 -translate-x-1/2 -top-6 rounded-full px-6 py-3 text-white text-center shadow-lg whitespace-nowrap"
              style={{
                background: col.pillGradient,
                fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                fontSize: '16px',
                fontWeight: 800,
                letterSpacing: '0.02em',
                minWidth: '250px',
              }}
            >
              {col.stage}
            </div>

            <div className="space-y-6 my-auto">
              {col.items.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  <div
                    className="shrink-0 mt-0.5 rounded-full flex items-center justify-center"
                    style={{
                      width: '28px',
                      height: '28px',
                      border: `1.5px solid ${col.checkColor}`,
                      padding: '2px',
                    }}
                  >
                    <div
                      className="w-full h-full rounded-full flex items-center justify-center"
                      style={{ backgroundColor: col.checkColor }}
                    >
                      <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M3 7.2L5.8 10L11 4.2"
                          stroke="#FFFFFF"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div style={{ fontSize: '16px', fontWeight: 800, color: '#0F172A', lineHeight: 1.25 }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: '13.8px', color: '#475569', marginTop: '4px', lineHeight: 1.45 }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * AloGolf Slide 14: Điều kiện để chạy và những phần chưa có
 */
export function AgSlide14Prerequisites() {
  const items = [
    {
      num: '01',
      title: 'Cần thiết bị GPS gắn trên xe buggy',
      status: 'Phụ thuộc phần cứng',
      detail:
        'Bảng nhịp chơi phụ thuộc thiết bị GPS trên xe. Nếu sân chưa lắp, có thể triển khai trước phần đặt sân, check-in và thu tiền rồi bổ sung GPS sau.',
    },
    {
      num: '02',
      title: 'Bản đồ cần tài khoản Mapbox',
      status: 'Cấu hình bản đồ',
      detail:
        'Hiển thị bản đồ sân golf thời gian thực theo từng đường hố và vị trí xe buggy yêu cầu sân chuẩn bị một tài khoản Mapbox.',
    },
    {
      num: '03',
      title: 'Thanh toán hiện có PayOS và SePay',
      status: 'Mở rộng theo yêu cầu',
      detail:
        'Hệ thống đã tích hợp sẵn đối soát tự động qua PayOS và SePay; nếu sân muốn nối thêm cổng thanh toán khác sẽ cần viết bổ sung.',
    },
    {
      num: '04',
      title: 'Zalo cần OA và mẫu tin được duyệt',
      status: 'Đồng hành đăng ký',
      detail:
        'Mỗi sân cần tài khoản Zalo OA riêng và đăng ký duyệt mẫu tin ZNS trước với Zalo — đội ngũ AloGolf sẽ thực hiện cùng sân.',
    },
  ];

  return (
    <SlideFrameLight
      brand="alogolf"
      title="Điều kiện để chạy và những phần chưa có"
      subtitle="Nói trước bốn điều kiện hạ tầng và tích hợp để ban điều hành chủ động phương án triển khai"
      footerRight="14 / 15"
    >
      <div className="flex flex-col justify-between h-full py-2">
        <div className="grid grid-cols-2 gap-6">
          {items.map((item) => (
            <div
              key={item.num}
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
                    ĐIỀU KIỆN {item.num}
                  </span>
                  <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#9A3412' }}>
                    {item.status}
                  </span>
                </div>
                <h3
                  className="mt-2.5"
                  style={{
                    fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                    fontSize: '18.5px',
                    fontWeight: 800,
                    color: '#0F172A',
                    lineHeight: 1.3,
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: '14px', color: '#475569', marginTop: '10px', lineHeight: 1.48 }}>
                  {item.detail}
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
          Có thể triển khai cuốn chiếu: Chạy ngay đặt sân, check-in và thu tiền trước — gắn GPS xe buggy bổ sung sau.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * AloGolf Slide 15: Đề xuất chạy thử một sân trong một tháng (Closing)
 */
export function AgSlide15PilotProposal() {
  const weeks = [
    {
      week: 'Tuần 1',
      title: 'Cài đặt, nhập sân & bảng giá',
      desc: 'Thiết lập đường chơi 9/18 hố, khung giờ tee time và bảng giá theo ngày.',
    },
    {
      week: 'Tuần 2',
      title: 'Cấu hình quyền, ca caddie & thiết bị',
      desc: 'Chia 8 nhóm quyền nhân sự, lịch ca caddie, kiosk bag tag và GPS (nếu có).',
    },
    {
      week: 'Tuần 3',
      title: 'Chạy song song ở quầy lễ tân',
      desc: 'Vận hành thực tế cùng quy trình hiện tại trong cả ngày thường lẫn cuối tuần.',
    },
    {
      week: 'Tuần 4',
      title: 'Đối soát doanh thu rồi chốt',
      desc: 'Kiểm khớp doanh thu sân, nhà hàng, caddie và đánh giá hiệu quả trước khi quyết định.',
    },
  ];

  const decisions = [
    '1. Chọn một sân để triển khai chạy thử',
    '2. Cử một người phụ trách phối hợp phía sân',
    '3. Xác nhận tình trạng thiết bị GPS trên xe buggy',
    '4. Mở một tài khoản Zalo OA riêng của sân',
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
          AloGolf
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
    <SlideFrameDark brand="alogolf" rightPanel={rightPanel}>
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
          AloGolf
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
          ĐỀ XUẤT CHẠY THỬ MỘT SÂN TRONG MỘT THÁNG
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
          {weeks.map((w) => (
            <div
              key={w.week}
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
                {w.week}
              </div>
              <div style={{ fontSize: '17px', fontWeight: 800, color: '#FFFFFF', marginTop: '6px' }}>
                {w.title}
              </div>
              <div style={{ fontSize: '13.5px', color: '#CBD5E1', marginTop: '8px', lineHeight: 1.42 }}>
                {w.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}
