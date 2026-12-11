import React from 'react';
import { SlideDefinition } from '../allSlides';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const DS_FOOTER = 'Công ty TNHH Công nghệ DSoft · Dila Datasheet kỹ thuật v1.0 (Build 0.0.741)';

/**
 * Datasheet Slide 1: Cover
 */
export function DilaDs01Cover() {
  return (
    <SlideFrameDark brand="dila">
      <div className="flex flex-col items-center justify-center text-center px-12 -mt-6">
        <div className="mb-7 flex flex-col items-center">
          <span style={{ fontSize: '18px', fontWeight: 600, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Product Datasheet v1.0 · Build 0.0.741 · Công ty TNHH Công nghệ DSoft
          </span>
          <div style={{ width: '350px', height: '1px', background: 'linear-gradient(90deg, transparent, #38BDF8, transparent)', marginTop: '10px', opacity: 0.75 }} />
        </div>

        <h1 style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '62px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.08 }}>
          Dila — Datasheet Kỹ thuật
        </h1>

        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '26px',
            fontWeight: 800,
            marginTop: '14px',
            maxWidth: '940px',
            lineHeight: 1.32,
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 48%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          LÕI RUST MỘT BINARY · TAURI 2 + REACT 19 · CLOUDFLARE WORKERS &amp; D1 · SQLITE FTS5
        </h2>

        <p className="mt-5" style={{ fontSize: '15.5px', color: '#CBD5E1', maxWidth: '860px', lineHeight: 1.55 }}>
          Quy ước minh bạch: <strong>Thực tế</strong> = hành vi đã có trong mã tại Build 0.0.741 · <strong>Mục tiêu thiết kế</strong> = ngưỡng đặt ra chưa có số đo chính thức · Benchmark chưa đo ghi rõ <strong>[CHƯA ĐO]</strong>.
        </p>
      </div>
    </SlideFrameDark>
  );
}

/**
 * Datasheet Slide 2: 1. Tổng quan & 2. Yêu cầu hệ thống
 */
export function DilaDs02OverviewAndReq() {
  const overview = [
    ['Sản phẩm', 'Dila (Dedicated Intelligent Loyal Assistant)'],
    ['Kiến trúc', 'Lõi Rust một binary + app desktop Tauri 2 + Cloud (Cloudflare Workers, D1)'],
    ['Giao diện', 'App desktop (SPA React 19 nhúng vào lõi), TUI, API OpenAI, ACP cho IDE, 20 kênh chat'],
    ['Lưu trữ cục bộ', 'SQLite nhúng (không cần cài thêm), tìm kiếm toàn văn FTS5 · Giao diện tiếng Việt'],
  ];

  const reqs = [
    ['macOS', '12.0 trở lên (x86_64 & arm64) — Bản phát hành hiện có'],
    ['Windows / Linux', 'Windows 10+ (WebView2 tự tải) / Linux AppImage — Build theo yêu cầu'],
    ['Runtime & Tài nguyên', '0 runtime ngoài (không cần Python/Node) · RAM ≥ 4 GB trống · Đĩa ≥ 300 MB (mục tiêu)'],
    ['Mạng & Cổng cục bộ', 'Cần Internet gọi model (offline vẫn mở app, báo lỗi rõ) · Chỉ bind 127.0.0.1 cổng ngẫu nhiên, không mở ra LAN'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="1. Tổng quan kiến trúc & 2. Yêu cầu hệ thống"
      subtitle="Một binary Rust gọn nhẹ không phụ thuộc Python hay Node — chỉ lắng nghe nội bộ trên 127.0.0.1"
      footerLeft={DS_FOOTER}
      footerRight="2 / 10"
    >
      <div className="space-y-4 py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div className="px-5 py-2.5 text-white font-bold text-xs uppercase" style={{ backgroundColor: '#1E3A8A' }}>
            1. Tổng quan thành phần
          </div>
          <div className="divide-y divide-slate-200">
            {overview.map(([k, v], i) => (
              <div key={k} className="grid grid-cols-12 px-5 py-2.5 items-center" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="col-span-3 font-extrabold text-[#0F172A] text-xs sm:text-sm">{k}</div>
                <div className="col-span-9 text-[#334155] text-xs sm:text-sm">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div className="px-5 py-2.5 text-white font-bold text-xs uppercase" style={{ backgroundColor: '#0D9488' }}>
            2. Yêu cầu nền tảng &amp; Mạng
          </div>
          <div className="divide-y divide-slate-200">
            {reqs.map(([k, v], i) => (
              <div key={k} className="grid grid-cols-12 px-5 py-2.5 items-center" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="col-span-3 font-extrabold text-[#0F172A] text-xs sm:text-sm">{k}</div>
                <div className="col-span-9 text-[#334155] text-xs sm:text-sm">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 3: 3. Hiệu năng & 4. Khả năng chịu tải và giới hạn
 */
export function DilaDs03PerfAndCapacity() {
  const perf = [
    ['Từ bấm icon đến ô chat dùng được', '≤ 5 s (SSD, mạng tốt)'],
    ['Lõi sẵn sàng sau khởi động', '≤ 3 s (shell chờ tối đa 25 s)'],
    ['Token đầu tiên (không tính upstream)', '≤ 1,5 s'],
    ['Tìm kiếm trên 10.000 tin nhắn', '≤ 200 ms'],
    ['RAM khi nghỉ', '≤ 250 MB'],
    ['Dung lượng bộ cài macOS', '≤ 60 MB'],
    ['Dừng lượt đang chạy', '≤ 2 s'],
  ];

  const capacity = [
    ['Tác vụ song song / tài khoản', 'Free 1 · Starter 2 · Pro 3 · Premium 4 · Team 6'],
    ['Cửa sổ ngữ cảnh', 'Free 40.000 token · Các gói trả phí 128.000 token'],
    ['Số lần gọi mỗi phút (RPM)', 'Free 10 · Starter 20 · Pro 30 · Premium 40 · Team 60'],
    ['Phiên chạy song song trong app', 'Có — trạng thái sống được giữ nguyên khi chuyển phiên'],
    ['Nhiều người dùng chung máy', 'Không dùng chung lõi — mỗi người tách biệt một profile'],
    ['Tải đồng thời của Dila Cloud', '[CHƯA ĐO]'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="3. Hiệu năng (Mục tiêu thiết kế [CHƯA ĐO]) & 4. Giới hạn thực tế"
      subtitle="Phân biệt rõ chỉ tiêu hiệu năng thiết kế và thông số giới hạn đã thực thi trong mã nguồn"
      footerLeft={DS_FOOTER}
      footerRight="3 / 10"
    >
      <div className="grid grid-cols-2 gap-6 py-1 h-full">
        <div className="rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #FCD34D' }}>
          <div className="px-5 py-3 text-white font-bold text-xs uppercase" style={{ backgroundColor: '#B45309' }}>
            3. Chỉ tiêu hiệu năng · Mục tiêu thiết kế [CHƯA ĐO]
          </div>
          <div className="divide-y divide-slate-200 flex-1">
            {perf.map(([k, v], i) => (
              <div key={k} className="grid grid-cols-12 px-4 py-2.5 items-center text-xs" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#FFFBEB' }}>
                <div className="col-span-7 font-semibold text-[#0F172A]">{k}</div>
                <div className="col-span-5 text-right font-mono font-bold text-amber-800">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #93C5FD' }}>
          <div className="px-5 py-3 text-white font-bold text-xs uppercase" style={{ backgroundColor: '#1E3A8A' }}>
            4. Khả năng chịu tải &amp; Giới hạn thực tế
          </div>
          <div className="divide-y divide-slate-200 flex-1">
            {capacity.map(([k, v], i) => (
              <div key={k} className="px-4 py-2.5" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="font-extrabold text-[#1E3A8A] text-xs">{k}</div>
                <div className="text-xs text-[#334155] mt-0.5 font-medium">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 4: 5. Bảo mật cốt lõi (Ma trận 5x3 & Cấm tuyệt đối)
 */
export function DilaDs04SecurityCore() {
  const rows = [
    ['Danh sách cấm tuyệt đối', 'rm -rf /, mkfs, dd ghi đĩa, fork bomb — chặn cứng ở mọi chế độ kể cả Toàn quyền (yolo).'],
    ['Phân tầng công cụ', 'Tầng 1 chỉ đọc · Tầng 2 ghi trong workspace · Tầng 3 nguy hiểm. Công cụ chưa nhận diện mặc định Tầng 3.'],
    ['Ma trận chế độ 5×3', '5 chế độ (manual, acceptEdits, auto, plan, yolo) × 3 tầng công cụ áp đồng nhất cho app, TUI, API và gateway.'],
    ['Duyệt thông minh', 'Phân loại lệnh mơ hồ bằng model phụ. Nếu xảy ra lỗi hoặc quá hạn thời gian thì mặc định quay về hỏi người dùng.'],
    ['Không tự đồng ý', 'Khi người dùng không phản hồi thẻ duyệt, hệ thống không bao giờ tự động cho phép thực thi.'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="5. Bảo mật cốt lõi — Cổng thực thi, Ma trận 5×3 & Danh sách cấm"
      subtitle="Hành vi thực tế trong Build 0.0.741 — kiểm soát đồng đều trên mọi bề mặt giao tiếp"
      footerLeft={DS_FOOTER}
      footerRight="4 / 10"
    >
      <div className="space-y-3.5 py-1">
        {rows.map(([k, v], i) => (
          <div
            key={k}
            className="rounded-xl bg-white px-5 py-4 grid grid-cols-12 items-center gap-4"
            style={{
              border: '1px solid #CBD5E1',
              borderLeft: `6px solid ${i === 0 ? '#DC2626' : '#1D4ED8'}`,
            }}
          >
            <div className="col-span-3 font-extrabold text-[#0F172A]" style={{ fontSize: '15px' }}>{k}</div>
            <div className="col-span-9 text-[#334155]" style={{ fontSize: '14px', lineHeight: 1.5 }}>{v}</div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 5: 5. Sandbox, cô lập cục bộ, chữ ký & kiểm định
 */
export function DilaDs05SecurityIsolation() {
  const rows = [
    ['Sandbox đường dẫn', 'Chặn truy cập ~/.ssh, .env, đường dẫn .. và symlink trỏ ra ngoài thư mục cho phép (kể cả khi đính kèm Drive/Email).'],
    ['Chống prompt injection', 'Mọi nội dung đọc từ web, email và tài liệu đều được gắn khung là dữ liệu thuần, không phải chỉ thị thực thi.'],
    ['Điều khiển cục bộ', 'Máy chủ điều khiển của shell sinh token ngẫu nhiên mỗi phiên chạy và so sánh token theo thời gian hằng (constant-time).'],
    ['Quản lý bí mật', 'Token Google Drive và email lưu cục bộ, không ghi ra log và không gửi lên Dila Cloud.'],
    ['Xác thực cập nhật', 'Gói cập nhật ký bằng minisign, kiểm tra chữ ký trước khi cài; manifest sai chữ ký bị từ chối ngay.'],
    ['Chứng nhận & Pentest', 'Chứng nhận ISO 27001 / SOC 2: Chưa có · Kiểm thử xâm nhập độc lập (pentest): [CHƯA CÓ].'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="5. Sandbox đường dẫn, Cô lập cục bộ, Chữ ký minisign & Kiểm định"
      subtitle="Nêu đầy đủ các cơ chế bảo vệ đã triển khai cùng tình trạng chứng nhận bên thứ ba"
      footerLeft={DS_FOOTER}
      footerRight="5 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div className="divide-y divide-slate-200">
          {rows.map(([k, v], i) => (
            <div
              key={k}
              className="grid grid-cols-12 px-6 py-3.5 items-center gap-4"
              style={{ backgroundColor: i === rows.length - 1 ? '#FFFBEB' : i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
            >
              <div className="col-span-3 font-extrabold text-[#0F172A]" style={{ fontSize: '14.5px' }}>{k}</div>
              <div className="col-span-9 text-[#334155]" style={{ fontSize: '14px', lineHeight: 1.48 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 6: 6. Quyền riêng tư và dữ liệu
 */
export function DilaDs06Privacy() {
  const rows = [
    ['Hội thoại, tệp, trí nhớ, cấu hình', 'Máy người dùng (~/.lgm)', '#059669'],
    ['Token Google Drive & email', 'Máy người dùng (không lên cloud, không ghi log)', '#059669'],
    ['Danh tính, gói cước, hạn mức', 'Dila Cloud (Cloudflare D1)', '#1D4ED8'],
    ['Nội dung gửi suy luận tới model', 'Đi qua relay của Dila Cloud tới nhà cung cấp upstream', '#0284C7'],
    ['Telemetry chứa nội dung hội thoại', 'Không gửi khi chưa có sự đồng ý rõ ràng của người dùng', '#0D9488'],
    ['Quyền xoá dữ liệu', 'Xoá từng phiên, xoá trí nhớ theo khoá hoặc xoá toàn bộ profile', '#7C3AED'],
  ] as const;

  return (
    <SlideFrameLight
      brand="dila"
      title="6. Quyền riêng tư & Bản đồ lưu trữ dữ liệu"
      subtitle="Minh bạch từng loại dữ liệu lưu tại máy người dùng (~/.lgm) hay đi qua hạ tầng Dila Cloud"
      footerLeft={DS_FOOTER}
      footerRight="6 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div
          className="grid grid-cols-12 px-6 py-3.5 text-white font-bold"
          style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0D9488 100%)', fontSize: '14px' }}
        >
          <div className="col-span-5">Loại dữ liệu / Cơ chế</div>
          <div className="col-span-7">Nơi lưu trữ &amp; Nguyên tắc xử lý</div>
        </div>
        <div className="divide-y divide-slate-200">
          {rows.map(([type, loc, color], i) => (
            <div key={type} className="grid grid-cols-12 px-6 py-4 items-center" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
              <div className="col-span-5 flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: color }} />
                <span className="font-extrabold text-[#0F172A]" style={{ fontSize: '14.5px' }}>{type}</span>
              </div>
              <div className="col-span-7 text-[#334155] font-medium" style={{ fontSize: '14px' }}>{loc}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 7: 7. Tích hợp hệ thống
 */
export function DilaDs07Integrations() {
  const rows = [
    ['Google Drive', 'Tải lên, tạo thư mục, liệt kê tệp. Công cụ tự động ẩn khi người dùng chưa kết nối.'],
    ['Email', 'Hỗ trợ Gmail hoặc SMTP, cho phép đính kèm tệp cục bộ (bắt buộc qua kiểm tra sandbox).'],
    ['MCP', 'Hỗ trợ stdio, HTTP, SSE; chuẩn tiền tố mcp_<server>_<tool>; giới hạn công cụ cho phép; tự ngắt mạch khi server chết.'],
    ['API & IDE', 'API tương thích OpenAI (lgm serve) bắt buộc xác thực token · Giao thức ACP tích hợp trực tiếp vào IDE.'],
    ['20 Kênh chat', 'Telegram, Discord, Slack, WhatsApp, Signal, Matrix, Mattermost, Teams, BlueBubbles/iMessage, LINE, WeChat, QQ, DingTalk, Feishu, WeCom, Google Chat, SMS, Email, ntfy, Home Assistant.'],
    ['Model & Mở rộng', 'Server chọn model trên app (lõi hỗ trợ OpenAI, Anthropic, Gemini & OpenAI-compatible) · Mở rộng bằng SKILL.md & plugin Rhai.'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="7. Thông số Tích hợp — Drive, Email, MCP, API, ACP & 20 Kênh chat"
      subtitle="Mọi công cụ tích hợp đều đi qua cùng cổng kiểm soát an toàn và sandbox đường dẫn"
      footerLeft={DS_FOOTER}
      footerRight="7 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div className="divide-y divide-slate-200">
          {rows.map(([k, v], i) => (
            <div key={k} className="grid grid-cols-12 px-5 py-3.5 items-center gap-3" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
              <div className="col-span-3 font-extrabold text-[#1E3A8A]" style={{ fontSize: '14px' }}>{k}</div>
              <div className="col-span-9 text-[#334155]" style={{ fontSize: '13.5px', lineHeight: 1.48 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 8: 8. Gói và hạn mức TQĐ chi tiết
 */
export function DilaDs08QuotaTable() {
  const rows = [
    ['Free', '0đ', '3 request', '250.000', '1.000.000', '1', '10'],
    ['Starter', '99.000đ', '500.000', '1.500.000', '6.000.000', '2', '20'],
    ['Pro', '199.000đ', '1.000.000', '3.250.000', '13.000.000', '3', '30'],
    ['Premium', '399.000đ', '2.000.000', '7.000.000', '28.000.000', '4', '40'],
    ['Team (5 người)', '990.000đ', '5.000.000', '18.000.000', '72.000.000', '6', '60'],
    ['Enterprise', 'Hợp đồng', 'Theo hợp đồng', '—', '—', '—', '—'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="8. Bảng Gói & Hạn mức TQĐ (Token Quy Đổi)"
      subtitle="Công thức TQĐ: Input không cache ×1 · Input trúng cache ×0,02 · Output ×4 · Chưa dùng hết không cộng dồn"
      footerLeft={DS_FOOTER}
      footerRight="8 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-5 py-3 text-white font-bold text-xs"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}
          >
            <div className="col-span-2">Gói</div>
            <div className="col-span-2">Giá/tháng</div>
            <div className="col-span-2 text-right">Cửa sổ 5 giờ</div>
            <div className="col-span-2 text-right">Tuần (TQĐ)</div>
            <div className="col-span-2 text-right">Tháng (TQĐ)</div>
            <div className="col-span-1 text-center">Song song</div>
            <div className="col-span-1 text-center">RPM</div>
          </div>
          <div className="divide-y divide-slate-200">
            {rows.map(([pkg, price, w5h, week, month, conc, rpm], i) => (
              <div
                key={pkg}
                className="grid grid-cols-12 px-5 py-3.5 items-center text-xs sm:text-sm tabular-nums"
                style={{ backgroundColor: i === 0 ? '#F0FDF4' : i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
              >
                <div className="col-span-2 font-extrabold text-[#1E3A8A]">{pkg}</div>
                <div className="col-span-2 font-extrabold text-[#EA580C]">{price}</div>
                <div className="col-span-2 text-right font-mono font-bold text-[#0F172A]">{w5h}</div>
                <div className="col-span-2 text-right font-mono text-[#334155]">{week}</div>
                <div className="col-span-2 text-right font-mono text-[#334155]">{month}</div>
                <div className="col-span-1 text-center font-mono font-bold text-blue-800">{conc}</div>
                <div className="col-span-1 text-center font-mono font-bold text-teal-700">{rpm}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-xl px-5 py-3.5" style={{ backgroundColor: '#EFF6FF', border: '1px solid #93C5FD', fontSize: '13.5px', color: '#1E3A8A', fontWeight: 600 }}>
          <strong>Quy tắc gói Team:</strong> Tối đa 20 người, thêm 199.000đ/người/tháng; mỗi ghế thêm cộng đúng hạn mức của một gói Pro; mỗi thành viên dùng tối đa 40% pool tuần (chủ tổ chức có thể điều chỉnh).
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 9: 8. Cơ chế HTTP 429 & Định nghĩa Request
 */
export function DilaDs09QuotaBehavior() {
  const reasons = [
    ['window_5h', 'Chạm trần cửa sổ 5 giờ'],
    ['week', 'Chạm trần hạn mức tuần'],
    ['month', 'Chạm trần hạn mức tháng'],
    ['turn_limit', 'Vượt giới hạn lượt chạy'],
    ['member_limit', 'Thành viên vượt trần pool Team'],
    ['free_fund', 'Chạm quỹ phân bổ gói Free'],
    ['rate', 'Vượt tần suất RPM cho phép'],
    ['concurrency', 'Vượt số tác vụ song song'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="8. Cơ chế xử lý hết hạn mức (HTTP 429) & Định nghĩa Request"
      subtitle="Khi chạm trần, app hiển thị thông điệp tiếng Việt kèm chính xác giờ mở lại và không làm mất kết quả đang dở"
      footerLeft={DS_FOOTER}
      footerRight="9 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-2 gap-5">
          <div className="rounded-2xl bg-white p-5" style={{ border: '1px solid #93C5FD', borderTop: '5px solid #1D4ED8' }}>
            <div className="font-mono text-xs font-extrabold text-blue-700 uppercase">ĐỊNH NGHĨA REQUEST</div>
            <h3 className="mt-1.5" style={{ fontSize: '18px', fontWeight: 800, color: '#0F172A' }}>
              1 Request = 1 Tin nhắn người dùng
            </h3>
            <p className="mt-2" style={{ fontSize: '14px', color: '#475569', lineHeight: 1.5 }}>
              Một tin nhắn của người dùng có thể kích hoạt agent gọi model nhiều bước liên tiếp để đọc tệp, kiểm tra và hoàn thành việc — hệ thống vẫn chỉ tính là <strong>một request duy nhất</strong>.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5" style={{ border: '1px solid #FCA5A5', borderTop: '5px solid #DC2626' }}>
            <div className="font-mono text-xs font-extrabold text-red-700 uppercase">PHẢN HỒI RELAY KHI CHẠM TRẦN</div>
            <h3 className="mt-1.5" style={{ fontSize: '18px', fontWeight: 800, color: '#0F172A' }}>
              HTTP 429 + Retry-After + reason
            </h3>
            <p className="mt-2" style={{ fontSize: '14px', color: '#475569', lineHeight: 1.5 }}>
              Relay trả mã <code className="font-mono font-bold text-red-700">429</code> kèm header <code className="font-mono font-bold">Retry-After</code> và <code className="font-mono font-bold">error.type = &quot;quota_exceeded&quot;</code> cùng 1 trong 8 mã lý do chuẩn hoá bên dưới.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-white p-5" style={{ border: '1px solid #CBD5E1' }}>
          <div className="text-xs font-extrabold uppercase text-slate-600 mb-3">8 mã trường reason trong phản hồi quota_exceeded</div>
          <div className="grid grid-cols-4 gap-3">
            {reasons.map(([code, desc]) => (
              <div key={code} className="rounded-xl p-3" style={{ backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                <div className="font-mono text-xs font-extrabold text-blue-800">{code}</div>
                <div className="text-xs text-slate-600 mt-1">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 10: 9. Cập nhật & 10. Hỗ trợ
 */
export function DilaDs10ReleaseAndSupport() {
  const releaseRows = [
    ['Chu kỳ kiểm tra', 'Tự động kiểm tra sau 3 giây khi mở app, sau đó định kỳ mỗi 6 giờ'],
    ['Chế độ cài đặt', 'Tải và cài đặt ở chế độ nền, hiển thị rõ % tiến trình'],
    ['Xử lý lỗi cập nhật', 'Báo lỗi rõ ràng bằng tiếng Việt, tuyệt đối không làm hỏng bản app đang chạy'],
    ['Kênh phát hành', 'dila.like.ai.vn/api/desktop/update/latest.json (xác thực minisign)'],
  ];

  return (
    <SlideFrameDark brand="dila">
      <div className="px-14 py-6 grid grid-cols-12 gap-9 items-center h-full">
        <div className="col-span-7">
          <span style={{ fontSize: '14.5px', fontWeight: 700, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            9. Cập nhật &amp; Phát hành · Build 0.0.741
          </span>
          <h1 className="mt-2" style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '40px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.15 }}>
            Cập nhật nền an toàn có chữ ký số
          </h1>

          <div className="mt-5 space-y-3">
            {releaseRows.map(([k, v]) => (
              <div key={k} className="rounded-xl px-5 py-3.5" style={{ backgroundColor: 'rgba(26, 46, 86, 0.78)', borderLeft: '5px solid #1AE5BE' }}>
                <div className="font-mono text-xs font-bold text-teal-300 uppercase">{k}</div>
                <div style={{ fontSize: '14px', color: '#E2E8F0', marginTop: '3px', fontWeight: 600 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-5">
          <div className="rounded-2xl p-6 space-y-4" style={{ backgroundColor: 'rgba(13, 25, 50, 0.88)', border: '1px solid rgba(56, 189, 248, 0.45)', borderTop: '6px solid #1AE5BE' }}>
            <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#56E0C4', textTransform: 'uppercase' }}>
              10. Hỗ trợ Kỹ thuật &amp; Doanh nghiệp
            </div>
            {[
              ['Đơn vị phát triển', 'Công ty TNHH Công nghệ DSoft'],
              ['Nguồn đặc tả', 'SRS-dila-ai.md (Build 0.0.741)'],
              ['Email hỗ trợ', 'support@dsoft.ai.vn'],
              ['Gói Enterprise', 'Gửi yêu cầu trực tiếp qua trang Bảng giá tại dila.like.ai.vn'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-3 border-b border-slate-700/70 pb-2.5 last:border-none last:pb-0">
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#94A3B8' }}>{k}</span>
                <span className="font-mono text-xs font-bold text-sky-200 text-right">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameDark>
  );
}

export const DILA_DATASHEET_SECTIONS = [
  { id: 'overview', label: 'Kiến trúc & Hiệu năng', startSlide: 1 },
  { id: 'security', label: 'Bảo mật & Quyền riêng tư', startSlide: 4 },
  { id: 'integrations', label: 'Tích hợp & Hạn mức', startSlide: 7 },
  { id: 'release', label: 'Cập nhật & Hỗ trợ', startSlide: 10 },
];

export const DILA_DATASHEET_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Bìa', shortTitle: 'Dila — Datasheet kỹ thuật v1.0', theme: 'dark', component: DilaDs01Cover },
  { pageNumber: 2, section: 'architecture', sectionLabel: 'Hệ thống', shortTitle: '1. Tổng quan & 2. Yêu cầu hệ thống', theme: 'light', component: DilaDs02OverviewAndReq },
  { pageNumber: 3, section: 'architecture', sectionLabel: 'Hiệu năng', shortTitle: '3. Hiệu năng [CHƯA ĐO] & 4. Giới hạn', theme: 'light', component: DilaDs03PerfAndCapacity },
  { pageNumber: 4, section: 'security', sectionLabel: 'Bảo mật', shortTitle: '5. Bảo mật cốt lõi & Ma trận 5×3', theme: 'light', component: DilaDs04SecurityCore },
  { pageNumber: 5, section: 'security', sectionLabel: 'Cô lập', shortTitle: '5. Sandbox, Minisign & Kiểm định', theme: 'light', component: DilaDs05SecurityIsolation },
  { pageNumber: 6, section: 'security', sectionLabel: 'Dữ liệu', shortTitle: '6. Quyền riêng tư & Lưu trữ (~/.lgm)', theme: 'light', component: DilaDs06Privacy },
  { pageNumber: 7, section: 'architecture', sectionLabel: 'Tích hợp', shortTitle: '7. Drive, Email, MCP, API & 20 Kênh', theme: 'light', component: DilaDs07Integrations },
  { pageNumber: 8, section: 'results', sectionLabel: 'Hạn mức', shortTitle: '8. Bảng gói & Hạn mức TQĐ chi tiết', theme: 'light', component: DilaDs08QuotaTable },
  { pageNumber: 9, section: 'results', sectionLabel: 'HTTP 429', shortTitle: '8. Xử lý hết hạn mức & Định nghĩa Request', theme: 'light', component: DilaDs09QuotaBehavior },
  { pageNumber: 10, section: 'results', sectionLabel: 'Phát hành', shortTitle: '9. Cập nhật minisign & 10. Hỗ trợ DSoft', theme: 'dark', component: DilaDs10ReleaseAndSupport },
];
