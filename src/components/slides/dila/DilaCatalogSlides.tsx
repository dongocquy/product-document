import React from 'react';
import { SlideDefinition } from '../allSlides';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const CAT_FOOTER = 'Công ty TNHH Công nghệ DSoft · Dila · Danh mục sản phẩm & module (Product Catalog)';

/**
 * Catalog Slide 1: Cover
 */
export function DilaCat01Cover() {
  return (
    <SlideFrameDark brand="dila">
      <div className="flex flex-col items-center justify-center text-center px-12 -mt-6">
        <div className="mb-7 flex flex-col items-center">
          <span style={{ fontSize: '18px', fontWeight: 600, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Product Catalog · Build 0.0.741 · Công ty TNHH Công nghệ DSoft
          </span>
          <div style={{ width: '340px', height: '1px', background: 'linear-gradient(90deg, transparent, #38BDF8, transparent)', marginTop: '10px', opacity: 0.75 }} />
        </div>

        <h1 style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '60px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.08 }}>
          Danh mục Sản phẩm &amp; Module Dila
        </h1>

        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '28px',
            fontWeight: 800,
            marginTop: '14px',
            maxWidth: '920px',
            lineHeight: 1.3,
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 48%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          3 THÀNH PHẦN ĐỘC LẬP (D1 · D2 · D3) · 15 MODULE CHỨC NĂNG · 20 KÊNH CHAT
        </h2>

        <p className="mt-4" style={{ fontSize: '16.5px', color: '#CBD5E1', maxWidth: '820px', lineHeight: 1.55 }}>
          Các thành phần kết nối qua hợp đồng giao diện rõ ràng — người dùng và tổ chức chọn đúng bề mặt phù hợp với cách làm việc của mình.
        </p>
      </div>
    </SlideFrameDark>
  );
}

/**
 * Catalog Slide 2: 1. Toàn cảnh kiến trúc 3 thành phần (D1, D2, D3)
 */
export function DilaCat02Architecture() {
  const rows = [
    ['D1', 'Lõi Dila (CLI, TUI, API, ACP, gateway)', 'Người kỹ thuật, vận hành', 'Máy cá nhân, VPS', '#1D4ED8'],
    ['D2', 'App desktop Dila', 'Người dùng phổ thông', 'macOS (hiện có), Windows & Linux theo yêu cầu', '#0284C7'],
    ['D3', 'Dila Cloud (đăng nhập, hạn mức, relay model, cập nhật)', 'Mọi người dùng, quản trị', 'Cloudflare (Workers, D1)', '#0D9488'],
    ['—', 'Kênh chat (20 adapter)', 'Nhóm làm việc qua chat', 'Chạy qua lõi D1', '#7C3AED'],
    ['—', 'Ứng dụng Mobile', 'Người dùng di động', 'Dự kiến, chưa phát hành', '#64748B'],
  ] as const;

  return (
    <SlideFrameLight
      brand="dila"
      title="1. Toàn cảnh kiến trúc — Ba thành phần độc lập & bề mặt mở rộng"
      subtitle="Phân tách rõ giữa lõi thực thi cục bộ (D1), giao diện desktop (D2) và hạ tầng quản trị cloud (D3)"
      footerLeft={CAT_FOOTER}
      footerRight="2 / 8"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-6 py-3.5 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '14px' }}
          >
            <div className="col-span-1">Mã</div>
            <div className="col-span-4">Thành phần</div>
            <div className="col-span-3">Dành cho</div>
            <div className="col-span-4">Nơi chạy</div>
          </div>
          <div className="divide-y divide-slate-200">
            {rows.map(([code, comp, audience, where, color], i) => (
              <div
                key={comp}
                className="grid grid-cols-12 px-6 py-4 items-center"
                style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
              >
                <div className="col-span-1 font-mono text-sm font-extrabold" style={{ color }}>
                  {code}
                </div>
                <div className="col-span-4 font-bold text-[#0F172A]" style={{ fontSize: '14.5px' }}>
                  {comp}
                </div>
                <div className="col-span-3 text-[#334155]" style={{ fontSize: '14px' }}>
                  {audience}
                </div>
                <div className="col-span-4 text-[#475569]" style={{ fontSize: '14px' }}>
                  {where}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-4 rounded-xl px-6 py-3.5 text-center"
          style={{ backgroundColor: '#EFF6FF', border: '1px solid #93C5FD', fontSize: '14.5px', fontWeight: 700, color: '#1E3A8A' }}
        >
          Mỗi bề mặt (App desktop, TUI, API, IDE, Gateway) đều chạy chung một lõi D1 và tuân thủ cùng cơ chế kiểm soát an toàn.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 3: 2. Module lõi (Hội thoại, Duyệt & An toàn, Tệp & Lệnh, Điều khiển lượt)
 */
export function DilaCat03CoreModules() {
  const modules = [
    {
      name: 'Hội thoại agent',
      inComp: 'D1, D2',
      desc: 'Vòng lặp hỏi, gọi công cụ và quan sát kết quả; phát câu trả lời theo thời gian thực và tự động nén ngữ cảnh dài.',
      color: '#1D4ED8',
    },
    {
      name: 'Duyệt và an toàn',
      inComp: 'D1, D2',
      desc: '5 chế độ duyệt, 3 tầng phân loại công cụ, danh sách lệnh cấm tuyệt đối và thẻ duyệt tiếng Việt dễ hiểu.',
      color: '#DC2626',
    },
    {
      name: 'Tệp và lệnh',
      inComp: 'D1, D2',
      desc: 'Đọc, ghi, sửa, tìm tệp; chạy lệnh có giới hạn timeout; quản lý tiến trình nền; tạo checkpoint và hoàn tác /rollback.',
      color: '#0D9488',
    },
    {
      name: 'Điều khiển lượt',
      inComp: 'D1, D2',
      desc: 'Bộ lệnh kiểm soát trực tiếp tiến độ chạy của agent: /steer, /queue, /background, /stop, /retry, /undo và /goal.',
      color: '#7C3AED',
    },
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="2. Module chức năng lõi — Vòng lặp Agent, An toàn & Điều khiển lượt"
      subtitle="Nền tảng thực thi cục bộ có mặt trên cả Lõi Dila (D1) và App desktop (D2)"
      footerLeft={CAT_FOOTER}
      footerRight="3 / 8"
    >
      <div className="grid grid-cols-2 gap-6 py-2">
        {modules.map((m) => (
          <div
            key={m.name}
            className="rounded-2xl bg-white p-6 flex flex-col justify-between"
            style={{
              border: '1px solid #CBD5E1',
              borderLeft: `6px solid ${m.color}`,
              boxShadow: '0 6px 18px rgba(15, 23, 42, 0.05)',
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 style={{ fontSize: '19px', fontWeight: 800, color: '#0F172A' }}>{m.name}</h3>
                <span
                  className="px-2.5 py-0.5 rounded font-mono text-xs font-extrabold text-white"
                  style={{ backgroundColor: m.color }}
                >
                  {m.inComp}
                </span>
              </div>
              <p className="mt-3" style={{ fontSize: '14.5px', color: '#475569', lineHeight: 1.55 }}>
                {m.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 4: 2. Module dữ liệu & tích hợp
 */
export function DilaCat04DataAndIntegrations() {
  return (
    <SlideFrameLight
      brand="dila"
      title="2. Module Phiên & Trí nhớ cục bộ và Tích hợp công cụ ngoài"
      subtitle="Lưu trữ SQLite FTS5 ngay trên máy và chỉ bật công cụ tích hợp khi người dùng chủ động kết nối"
      footerLeft={CAT_FOOTER}
      footerRight="4 / 8"
    >
      <div className="grid grid-cols-2 gap-7 py-2 h-full">
        <div className="rounded-2xl bg-white p-6 flex flex-col justify-between" style={{ border: '1px solid #93C5FD', borderTop: '6px solid #1D4ED8' }}>
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-extrabold uppercase text-blue-700">D1 · D2</span>
              <span className="text-xs font-bold text-slate-500">SQLite + FTS5</span>
            </div>
            <h3 className="mt-2" style={{ fontSize: '21px', fontWeight: 800, color: '#0F172A' }}>
              Phiên làm việc &amp; Trí nhớ dài hạn
            </h3>
            <ul className="mt-4 space-y-3" style={{ fontSize: '14.5px', color: '#334155', lineHeight: 1.55 }}>
              <li>• <strong>Lưu từng lượt vào SQLite:</strong> nhúng sẵn trong lõi, không cần cài database ngoài.</li>
              <li>• <strong>Tìm kiếm toàn văn (FTS5):</strong> hỗ trợ tìm kiếm nhanh tiếng Việt có dấu trên lịch sử chat.</li>
              <li>• <strong>Trí nhớ dài hạn &amp; Đa profile:</strong> giữ ngữ cảnh công việc và tách biệt hoàn toàn giữa các profile.</li>
            </ul>
          </div>
          <div className="mt-4 rounded-xl px-4 py-2.5 bg-blue-50 text-blue-900 text-xs font-bold">
            Xoá phiên, xoá trí nhớ theo khoá hoặc xoá cả profile bất cứ lúc nào.
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 flex flex-col justify-between" style={{ border: '1px solid #6EE7B7', borderTop: '6px solid #0D9488' }}>
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-extrabold uppercase text-teal-700">D2 (App Desktop)</span>
              <span className="text-xs font-bold text-slate-500">Qua cổng duyệt</span>
            </div>
            <h3 className="mt-2" style={{ fontSize: '21px', fontWeight: 800, color: '#0F172A' }}>
              Tích hợp Google Drive, Email &amp; MCP
            </h3>
            <ul className="mt-4 space-y-3" style={{ fontSize: '14.5px', color: '#334155', lineHeight: 1.55 }}>
              <li>• <strong>Google Drive:</strong> tải tệp lên, tạo thư mục, liệt kê tệp trong thư mục công việc.</li>
              <li>• <strong>Gmail / SMTP:</strong> gửi báo cáo kèm tệp đính kèm (kiểm tra qua sandbox đường dẫn).</li>
              <li>• <strong>MCP (stdio, HTTP, SSE):</strong> nối công cụ ngoài với tiền tố <code className="font-mono text-xs font-bold">mcp_&lt;server&gt;_&lt;tool&gt;</code> và ngắt mạch khi server lỗi.</li>
            </ul>
          </div>
          <div className="mt-4 rounded-xl px-4 py-2.5 bg-teal-50 text-teal-900 text-xs font-bold">
            Công cụ tích hợp chỉ xuất hiện khi đã kết nối; token lưu cục bộ, không lên cloud.
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 5: 2. Module mở rộng & tự động hoá
 */
export function DilaCat05AutomationAndExtensions() {
  const items = [
    { name: 'Skill', comp: 'D1, D2', desc: 'Đóng gói quy trình riêng của đội nhóm bằng tệp SKILL.md chuẩn hoá, tự động phát hiện khi đặt vào thư mục.', color: '#1D4ED8' },
    { name: 'Cron', comp: 'D1', desc: 'Tạo việc chạy định kỳ theo lịch hẹn và tự động gửi kết quả về kênh chat hoặc nơi nhận đã chọn trước.', color: '#0284C7' },
    { name: 'Kanban', comp: 'D1', desc: 'Bảng quản lý công việc trực quan, cho phép tạo thẻ việc và giao trực tiếp cho agent xử lý.', color: '#0D9488' },
    { name: 'Giọng nói', comp: 'D1, D2', desc: 'Hỗ trợ đọc văn bản thành tiếng giúp theo dõi kết quả thuận tiện hơn khi làm việc.', color: '#7C3AED' },
    { name: 'Plugin (Rhai)', comp: 'D1', desc: 'Viết hook tuỳ biến luồng công việc bằng ngôn ngữ kịch bản Rhai — vẫn bị khoá chặt dưới cổng bảo mật.', color: '#EA580C' },
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="2. Module Mở rộng & Tự động hoá — Skill, Cron, Kanban, Giọng nói & Plugin"
      subtitle="Biến quy trình nội bộ lặp đi lặp lại thành công cụ tái sử dụng có kiểm soát"
      footerLeft={CAT_FOOTER}
      footerRight="5 / 8"
    >
      <div className="grid grid-cols-6 gap-5 py-1">
        {items.map((item, idx) => (
          <div
            key={item.name}
            className={`${idx < 3 ? 'col-span-2' : 'col-span-3'} rounded-2xl bg-white p-5`}
            style={{
              border: '1px solid #CBD5E1',
              borderTop: `5px solid ${item.color}`,
              boxShadow: '0 6px 16px rgba(15, 23, 42, 0.05)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0F172A' }}>{item.name}</h3>
              <span className="px-2 py-0.5 rounded font-mono text-xs font-extrabold text-white" style={{ backgroundColor: item.color }}>
                {item.comp}
              </span>
            </div>
            <p className="mt-2.5" style={{ fontSize: '14px', color: '#475569', lineHeight: 1.5 }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 6: 2. Gateway 20 kênh chat & Nền tảng Cloud (D2/D3)
 */
export function DilaCat06GatewayAndCloud() {
  const channels = [
    'Telegram', 'Discord', 'Slack', 'WhatsApp', 'Signal',
    'Matrix', 'Mattermost', 'Teams', 'iMessage / BlueBubbles', 'LINE',
    'WeChat', 'QQ', 'DingTalk', 'Feishu', 'WeCom',
    'Google Chat', 'SMS', 'Email', 'ntfy', 'Home Assistant',
  ];

  const cloudModules = [
    { name: 'Cập nhật tự động (D2)', desc: 'Kiểm tra bản mới sau 3 giây khi mở và định kỳ mỗi 6 giờ; xác thực chữ ký minisign và cài ở chế độ nền.', color: '#0284C7' },
    { name: 'Tài khoản & Hạn mức (D3)', desc: 'Đăng nhập thiết bị một lần, xem chi tiết hạn mức theo thời gian thực và yêu cầu nâng cấp gói.', color: '#0D9488' },
    { name: 'Quản trị hệ thống (D3)', desc: 'Quản lý danh mục model AI, định tuyến nhà cung cấp upstream, cấu hình gói cước và theo dõi mức sử dụng.', color: '#1D4ED8' },
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="2. Gateway 20 kênh chat (D1) & Nền tảng Cập nhật / Cloud (D2 · D3)"
      subtitle="Danh sách chính xác 20 adapter đã có trong mã nguồn cùng các module quản trị cloud"
      footerLeft={CAT_FOOTER}
      footerRight="6 / 8"
    >
      <div className="grid grid-cols-12 gap-6 py-1 h-full">
        <div className="col-span-7 rounded-2xl bg-white p-5 flex flex-col justify-between" style={{ border: '1px solid #CBD5E1', borderTop: '6px solid #7C3AED' }}>
          <div>
            <div className="flex items-center justify-between">
              <h3 style={{ fontSize: '18.5px', fontWeight: 800, color: '#0F172A' }}>Gateway — 20 Kênh Chat Tích hợp Sẵn</h3>
              <span className="px-2.5 py-0.5 rounded font-mono text-xs font-extrabold bg-purple-700 text-white">D1</span>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2.5">
              {channels.map((ch) => (
                <div
                  key={ch}
                  className="rounded-lg px-2.5 py-2 text-center font-semibold text-xs"
                  style={{ backgroundColor: '#F5F3FF', border: '1px solid #DDD6FE', color: '#4C1D95' }}
                >
                  {ch}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 text-xs font-semibold text-slate-500">
            * Mọi kênh chat chạy qua cùng lõi D1, dùng chung trí nhớ SQLite và ma trận duyệt 5×3.
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between gap-3.5">
          {cloudModules.map((cm) => (
            <div
              key={cm.name}
              className="rounded-2xl bg-white p-4 flex-1 flex flex-col justify-center"
              style={{ border: '1px solid #CBD5E1', borderLeft: `6px solid ${cm.color}` }}
            >
              <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#0F172A' }}>{cm.name}</div>
              <p className="mt-1.5" style={{ fontSize: '13.5px', color: '#475569', lineHeight: 1.48 }}>
                {cm.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 7: 3. Chọn gói theo nhu cầu
 */
export function DilaCat07PlanSelection() {
  const rows = [
    ['Làm quen, việc nhẹ', 'Free', '0đ', '3 request mỗi 5 giờ · 1 tác vụ song song'],
    ['Dùng đều đặn mỗi tuần', 'Starter', '99.000đ/tháng', '500K TQĐ / 5h · 1,5M / tuần · 6M / tháng'],
    ['Dùng hằng ngày', 'Pro', '199.000đ/tháng', '1M TQĐ / 5h · 3,25M / tuần · 13M / tháng'],
    ['Việc nặng, nhiều tác vụ song song', 'Premium', '399.000đ/tháng', '2M TQĐ / 5h · 7M / tuần · 28M / tháng · 4 song song'],
    ['Nhóm cần dùng chung hạn mức', 'Team', '990.000đ/tháng (5 người)', '5M TQĐ / 5h · tối đa 20 người (+199K/người)'],
    ['Tổ chức lớn, hoá đơn VAT, hỗ trợ triển khai', 'Enterprise', 'Theo hợp đồng', 'Hạn mức, giá, hỗ trợ triển khai và hoá đơn VAT riêng'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="3. Ma trận chọn gói theo nhu cầu sử dụng"
      subtitle="Chi tiết đầy đủ giới hạn kỹ thuật từng gói (RPM, cửa sổ ngữ cảnh, quy đổi TQĐ) xem tại Datasheet mục 8"
      footerLeft={CAT_FOOTER}
      footerRight="7 / 8"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div
          className="grid grid-cols-12 px-6 py-3.5 text-white font-bold"
          style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '14px' }}
        >
          <div className="col-span-4">Nhu cầu sử dụng</div>
          <div className="col-span-2">Gói gợi ý</div>
          <div className="col-span-2">Giá niêm yết</div>
          <div className="col-span-4">Tham chiếu nhanh</div>
        </div>
        <div className="divide-y divide-slate-200">
          {rows.map(([need, plan, price, ref], i) => (
            <div
              key={plan}
              className="grid grid-cols-12 px-6 py-3.5 items-center"
              style={{ backgroundColor: i === 0 ? '#F0FDF4' : i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
            >
              <div className="col-span-4 font-semibold text-[#0F172A]" style={{ fontSize: '14px' }}>{need}</div>
              <div className="col-span-2 font-extrabold text-[#1E3A8A]" style={{ fontSize: '14.5px' }}>{plan}</div>
              <div className="col-span-2 font-extrabold text-[#EA580C] tabular-nums" style={{ fontSize: '13.8px' }}>{price}</div>
              <div className="col-span-4 text-[#475569]" style={{ fontSize: '13.5px' }}>{ref}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 8: 4. Liên hệ & Tổng kết
 */
export function DilaCat08Closing() {
  return (
    <SlideFrameDark brand="dila">
      <div className="px-16 py-6 grid grid-cols-12 gap-10 items-center h-full">
        <div className="col-span-7">
          <span style={{ fontSize: '15px', fontWeight: 700, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            4. Liên hệ · Công ty TNHH Công nghệ DSoft
          </span>
          <h1 className="mt-3" style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '46px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.15 }}>
            Chọn đúng bề mặt Dila cho đội ngũ của bạn
          </h1>
          <p className="mt-4" style={{ fontSize: '16px', color: '#CBD5E1', lineHeight: 1.58 }}>
            Từ người dùng phổ thông trên App Desktop (D2) đến kỹ sư trên CLI/TUI/ACP (D1) và quản trị viên nhóm qua Dila Cloud (D3) — toàn bộ vận hành trên cùng chuẩn an toàn.
          </p>
        </div>

        <div className="col-span-5">
          <div
            className="rounded-2xl p-6 space-y-4"
            style={{ backgroundColor: 'rgba(13, 25, 50, 0.88)', border: '1px solid rgba(56, 189, 248, 0.45)', borderTop: '6px solid #1AE5BE' }}
          >
            <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#56E0C4', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Đầu mối Tư vấn Sản phẩm
            </div>
            {[
              ['Đơn vị phát triển', 'Công ty TNHH Công nghệ DSoft'],
              ['Sản phẩm', 'Dila (D1 · D2 · D3)'],
              ['Cổng tải & tài liệu', 'dila.like.ai.vn'],
              ['Email hỗ trợ', 'support@dsoft.ai.vn'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-3 border-b border-slate-700/70 pb-2.5 last:border-none last:pb-0">
                <span style={{ fontSize: '13.5px', fontWeight: 700, color: '#94A3B8' }}>{k}</span>
                <span className="font-mono text-xs font-bold text-sky-200">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameDark>
  );
}

export const DILA_CATALOG_SECTIONS = [
  { id: 'overview', label: 'Toàn cảnh D1-D2-D3', startSlide: 1 },
  { id: 'modules', label: '15 Module chức năng', startSlide: 3 },
  { id: 'gateway', label: '20 Kênh & Cloud', startSlide: 6 },
  { id: 'plans', label: 'Chọn gói & Liên hệ', startSlide: 7 },
];

export const DILA_CATALOG_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Bìa', shortTitle: 'Danh mục sản phẩm & module Dila', theme: 'dark', component: DilaCat01Cover },
  { pageNumber: 2, section: 'architecture', sectionLabel: 'Toàn cảnh', shortTitle: '1. Ba thành phần độc lập (D1, D2, D3)', theme: 'light', component: DilaCat02Architecture },
  { pageNumber: 3, section: 'architecture', sectionLabel: 'Module lõi', shortTitle: '2. Hội thoại, Duyệt an toàn, Tệp & Lượt', theme: 'light', component: DilaCat03CoreModules },
  { pageNumber: 4, section: 'architecture', sectionLabel: 'Dữ liệu', shortTitle: '2. SQLite FTS5 & Drive / Email / MCP', theme: 'light', component: DilaCat04DataAndIntegrations },
  { pageNumber: 5, section: 'architecture', sectionLabel: 'Mở rộng', shortTitle: '2. Skill, Cron, Kanban, Giọng nói & Rhai', theme: 'light', component: DilaCat05AutomationAndExtensions },
  { pageNumber: 6, section: 'architecture', sectionLabel: 'Đa kênh', shortTitle: '2. Gateway 20 kênh chat & Nền tảng Cloud', theme: 'light', component: DilaCat06GatewayAndCloud },
  { pageNumber: 7, section: 'results', sectionLabel: 'Chọn gói', shortTitle: '3. Ma trận chọn gói theo nhu cầu', theme: 'light', component: DilaCat07PlanSelection },
  { pageNumber: 8, section: 'results', sectionLabel: 'Liên hệ', shortTitle: '4. Liên hệ tư vấn — DSoft', theme: 'dark', component: DilaCat08Closing },
];
