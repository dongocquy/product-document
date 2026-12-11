import React from 'react';
import { SlideDefinition } from '../allSlides';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const PROP_FOOTER = 'Công ty TNHH Công nghệ DSoft · Đề xuất giải pháp Dila (Solution Proposal)';

/**
 * Proposal Slide 1: Cover
 */
export function DilaProp01Cover() {
  return (
    <SlideFrameDark brand="dila">
      <div className="px-16 py-6 grid grid-cols-12 gap-10 items-center h-full">
        <div className="col-span-7">
          <span style={{ fontSize: '16px', fontWeight: 700, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Solution Proposal · Công ty TNHH Công nghệ DSoft
          </span>
          <h1 className="mt-3" style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '50px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.12 }}>
            Đề xuất Giải pháp Dila cho [Tên Khách hàng]
          </h1>
          <p className="mt-4" style={{ fontSize: '16.5px', color: '#CBD5E1', lineHeight: 1.55 }}>
            Mẫu hồ sơ may đo theo từng khách hàng doanh nghiệp: khảo sát nhu cầu, cấu hình kiểm soát an toàn, viết skill tuỳ biến, lộ trình 5 giai đoạn 7 tuần và 5 tiêu chí nghiệm thu rõ ràng.
          </p>
        </div>

        <div className="col-span-5">
          <div
            className="rounded-2xl p-6 space-y-3.5"
            style={{ backgroundColor: 'rgba(13, 25, 50, 0.88)', border: '1px solid rgba(56, 189, 248, 0.45)', borderTop: '6px solid #1AE5BE' }}
          >
            <div style={{ fontSize: '13px', fontWeight: 800, color: '#56E0C4', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Thông tin Hồ sơ Đề xuất
            </div>
            {[
              ['Đơn vị cung cấp', 'Công ty TNHH Công nghệ DSoft'],
              ['Gửi tới', '[Họ tên, chức danh], [Tên khách hàng]'],
              ['Người lập', '[Họ tên, chức danh] · Dila'],
              ['Ngày lập', '[DD/MM/YYYY]'],
              ['Hiệu lực đến', '[DD/MM/YYYY]'],
              ['Mã đề xuất', '[DILA-PROP-YYYY-NNN]'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-3 border-b border-slate-700/70 pb-2 last:border-none last:pb-0">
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

/**
 * Proposal Slide 2: 1. Tóm tắt & 2. Hiểu biết về nhu cầu
 */
export function DilaProp02ContextAndNeeds() {
  const rows = [
    ['Quy trình', '[Mô tả quy trình lặp lại hiện tại]', '[Quy trình mục tiêu sau khi triển khai Dila]'],
    ['Công cụ đang dùng', '[Excel, Google Drive, email…]', '[Các công cụ cần Dila kết nối trực tiếp]'],
    ['Ràng buộc dữ liệu', '[Dữ liệu không được rời mạng nội bộ…]', '[Quy định phạm vi thư mục & phân quyền]'],
    ['Người dùng', '[Số người, trình độ kỹ thuật]', '[Nhóm dùng App Desktop / TUI / Kênh chat]'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="1. Tóm tắt điều hành & 2. Hiểu biết về nhu cầu khảo sát"
      subtitle="Điền sau buổi khảo sát — mỗi dòng nhu cầu cần được đại diện khách hàng xác nhận trước khi chốt phạm vi"
      footerLeft={PROP_FOOTER}
      footerRight="2 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-xl p-4" style={{ backgroundColor: '#EFF6FF', border: '1px solid #93C5FD' }}>
          <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#1E3A8A', textTransform: 'uppercase' }}>
            1. Tóm tắt đề xuất
          </div>
          <p className="mt-1.5" style={{ fontSize: '14px', color: '#1E293B', lineHeight: 1.5 }}>
            <strong>[Khách hàng]</strong> cần [mô tả vấn đề bằng một câu theo lời khách]. Đề xuất triển khai <strong>Dila</strong> cho <strong>[số]</strong> người dùng thuộc <strong>[phòng ban]</strong> nhằm [mục tiêu đo được, ví dụ: giảm thời gian tổng hợp báo cáo hằng tuần]. Thời gian: <strong>[số] tuần</strong> · Tổng chi phí: <strong>[tổng]</strong>.
          </p>
        </div>

        <div className="rounded-2xl bg-white overflow-hidden mt-4" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-5 py-3 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '13.5px' }}
          >
            <div className="col-span-3">Hạng mục khảo sát</div>
            <div className="col-span-4">Hiện trạng ghi nhận</div>
            <div className="col-span-5">Mong muốn mục tiêu</div>
          </div>
          <div className="divide-y divide-slate-200">
            {rows.map(([item, cur, target], i) => (
              <div key={item} className="grid grid-cols-12 px-5 py-3.5 items-center" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="col-span-3 font-extrabold text-[#0F172A]" style={{ fontSize: '14px' }}>{item}</div>
                <div className="col-span-4 font-mono text-xs text-slate-600">{cur}</div>
                <div className="col-span-5 font-mono text-xs text-blue-800 font-semibold">{target}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 3: 3.1 Thành phần triển khai
 */
export function DilaProp03Components() {
  const rows = [
    ['App desktop Dila', 'Cài đặt trên máy của [số] người dùng', 'Hiện có bản macOS; [Windows/Linux: xác nhận khả năng và thời điểm]'],
    ['Dila Cloud', 'Dùng dịch vụ chung dila.like.ai.vn', 'Quản lý đăng nhập, hạn mức và chuyển tiếp model AI'],
    ['Tích hợp', '[Google Drive / Gmail / SMTP / MCP của khách]', 'Chỉ bật đúng các kết nối khách hàng cần; token lưu cục bộ'],
    ['Kênh chat', '[Telegram / Slack / Teams / không dùng]', 'Kết nối qua gateway lõi D1'],
    ['Skill riêng', '[Danh sách quy trình đóng gói thành SKILL.md]', 'May đo theo biểu mẫu và quy trình thực tế (mục 3.3)'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="3.1 Thành phần triển khai đề xuất"
      subtitle="Linh hoạt bật/tắt theo đúng hạ tầng và nhu cầu nghiệp vụ của từng phòng ban"
      footerLeft={PROP_FOOTER}
      footerRight="3 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div
          className="grid grid-cols-12 px-6 py-3.5 text-white font-bold"
          style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '14px' }}
        >
          <div className="col-span-3">Thành phần</div>
          <div className="col-span-4">Phương án triển khai</div>
          <div className="col-span-5">Ghi chú kỹ thuật</div>
        </div>
        <div className="divide-y divide-slate-200">
          {rows.map(([comp, deploy, note], i) => (
            <div key={comp} className="grid grid-cols-12 px-6 py-4 items-center" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
              <div className="col-span-3 font-extrabold text-[#1E3A8A]" style={{ fontSize: '14.5px' }}>{comp}</div>
              <div className="col-span-4 font-semibold text-[#0F172A]" style={{ fontSize: '14px' }}>{deploy}</div>
              <div className="col-span-5 text-[#475569]" style={{ fontSize: '13.5px', lineHeight: 1.45 }}>{note}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 4: 3.2 Kiểm soát an toàn & 3.3 Skill tuỳ biến
 */
export function DilaProp04SafetyAndSkills() {
  const controls = [
    ['Chế độ mặc định', 'Chấp nhận sửa cho nhân viên nghiệp vụ; Thủ công cho nhóm xử lý dữ liệu nhạy cảm'],
    ['Chế độ Toàn quyền', '[Tắt hoàn toàn / Chỉ cấp cho nhóm IT có lý do kỹ thuật]'],
    ['Thư mục làm việc', 'Giới hạn cứng trong [đường dẫn thư mục dự án] (sandbox chặn ~/.ssh, .env)'],
    ['Lệnh phá huỷ', 'Chặn tuyệt đối ở mọi chế độ — không cho phép cấu hình tắt'],
    ['Dữ liệu hội thoại', 'Lưu cục bộ trên máy từng người; Dila Cloud không lưu nội dung hội thoại'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="3.2 Kiểm soát an toàn đề xuất & 3.3 Khung đóng gói Skill tuỳ biến"
      subtitle="Thiết lập rào chắn ngay từ ngày đầu triển khai và chuẩn hoá quy trình riêng thành SKILL.md"
      footerLeft={PROP_FOOTER}
      footerRight="4 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div className="px-5 py-2.5 text-white font-bold text-xs uppercase tracking-wider" style={{ backgroundColor: '#0F172A' }}>
            3.2 Cấu hình kiểm soát an toàn đề xuất
          </div>
          <div className="divide-y divide-slate-200">
            {controls.map(([k, v], i) => (
              <div key={k} className="grid grid-cols-12 px-5 py-2.5 items-center" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="col-span-3 font-extrabold text-[#1E3A8A]" style={{ fontSize: '13.5px' }}>{k}</div>
                <div className="col-span-9 text-[#334155]" style={{ fontSize: '13.5px' }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white overflow-hidden mt-4" style={{ border: '1px solid #93C5FD' }}>
          <div className="grid grid-cols-12 px-5 py-2.5 text-white font-bold text-xs" style={{ background: 'linear-gradient(90deg, #1D4ED8 0%, #0D9488 100%)' }}>
            <div className="col-span-2">3.3 Tên Skill</div>
            <div className="col-span-3">Mô tả quy trình</div>
            <div className="col-span-2">Đầu vào</div>
            <div className="col-span-3">Đầu ra chuẩn</div>
            <div className="col-span-2">Phụ trách (Khách)</div>
          </div>
          <div className="grid grid-cols-12 px-5 py-3.5 text-xs font-mono text-slate-600 bg-blue-50/40">
            <div className="col-span-2 font-bold text-blue-900">[Skill A / B]</div>
            <div className="col-span-3">[Mô tả bước xử lý nghiệp vụ]</div>
            <div className="col-span-2">[Tệp, thư mục]</div>
            <div className="col-span-3">[Bảng tổng hợp, báo cáo, email]</div>
            <div className="col-span-2">[Họ tên]</div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 5: 4. Gói dịch vụ & Bảng chi phí
 */
export function DilaProp05PricingAndCost() {
  const packages = [
    ['Free / Starter', '0đ / 99.000đ/tháng', 'Dùng thử hoặc dùng thỉnh thoảng'],
    ['Pro / Premium', '199.000đ / 399.000đ/tháng', 'Dùng hằng ngày hoặc tác vụ song song nặng'],
    ['Team (5 người)', '990.000đ/tháng (+199K/ghế, max 20)', 'Dùng chung pool; mỗi người tối đa 40% pool tuần'],
    ['Enterprise', 'Theo hợp đồng', 'Hạn mức, giá, hỗ trợ triển khai riêng & hoá đơn VAT'],
  ];

  const costRows = [
    ['Gói [tên], thuê bao', '[n] tháng', '[đ]', '[đ]'],
    ['Ghế thêm (Team)', '[n] ghế × [n] tháng', '199.000đ', '[đ]'],
    ['Khảo sát & thiết lập', '[n] ngày công', '[đ]', '[đ]'],
    ['Viết skill tuỳ biến & Đào tạo', '[n] skill · [n] buổi', '[đ]', '[đ]'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="4. Gói sử dụng (4.1) & Cấu trúc Bảng chi phí dự kiến (4.2)"
      subtitle="Thanh toán trực tuyến chưa mở — hiện thanh toán chuyển khoản, DSoft kích hoạt gói ngay sau khi nhận tiền"
      footerLeft={PROP_FOOTER}
      footerRight="5 / 10"
    >
      <div className="grid grid-cols-12 gap-5 py-1 h-full">
        <div className="col-span-6 rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #CBD5E1' }}>
          <div className="px-5 py-3 text-white font-bold text-xs uppercase" style={{ backgroundColor: '#1E3A8A' }}>
            4.1 Bảng gói sử dụng niêm yết
          </div>
          <div className="divide-y divide-slate-200 flex-1">
            {packages.map(([pkg, price, fit], i) => (
              <div key={pkg} className="px-5 py-3.5" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-[#0F172A] text-sm">{pkg}</span>
                  <span className="font-extrabold text-[#EA580C] text-xs tabular-nums">{price}</span>
                </div>
                <div className="text-xs text-slate-600 mt-1">{fit}</div>
              </div>
            ))}
          </div>
          <div className="px-5 py-2.5 bg-blue-50 text-xs font-bold text-blue-900">
            Đề xuất cho [Khách hàng]: [gói], [số] người, [số] tháng.
          </div>
        </div>

        <div className="col-span-6 rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #CBD5E1' }}>
          <div className="grid grid-cols-12 px-5 py-3 text-white font-bold text-xs uppercase" style={{ backgroundColor: '#0D9488' }}>
            <div className="col-span-5">4.2 Khoản mục</div>
            <div className="col-span-3">Số lượng</div>
            <div className="col-span-2 text-right">Đơn giá</div>
            <div className="col-span-2 text-right">Thành tiền</div>
          </div>
          <div className="divide-y divide-slate-200 flex-1">
            {costRows.map(([item, qty, unit, total], i) => (
              <div key={item} className="grid grid-cols-12 px-5 py-3.5 items-center text-xs" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="col-span-5 font-bold text-[#0F172A]">{item}</div>
                <div className="col-span-3 font-mono text-slate-600">{qty}</div>
                <div className="col-span-2 text-right font-mono text-slate-600">{unit}</div>
                <div className="col-span-2 text-right font-mono font-bold text-slate-800">{total}</div>
              </div>
            ))}
          </div>
          <div className="px-5 py-3 bg-slate-900 text-white flex items-center justify-between text-sm font-extrabold">
            <span>Tổng cộng (chưa VAT)</span>
            <span className="font-mono text-amber-300">[đ]</span>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 6: 5. Kế hoạch triển khai 5 giai đoạn
 */
export function DilaProp06Timeline() {
  const phases = [
    ['1. Khảo sát', 'Phỏng vấn, chọn 2–3 quy trình ưu tiên', 'Tuần [1]', 'Biên bản xác nhận phạm vi', 'Dila + [Khách]'],
    ['2. Thiết lập', 'Cài app, tạo tổ chức, mời thành viên, cấu hình chế độ', 'Tuần [2]', 'Danh sách tài khoản hoạt động', 'Dila (DSoft)'],
    ['3. Skill & tích hợp', 'Viết skill tuỳ biến, nối Google Drive / Email / MCP', 'Tuần [3–4]', 'Skill chạy đúng trên dữ liệu mẫu', 'Dila (DSoft)'],
    ['4. Chạy thử', '[n] người dùng thật vận hành trong 2 tuần', 'Tuần [5–6]', 'Báo cáo đánh giá dùng thử', '[Khách hàng]'],
    ['5. Nghiệm thu', 'Đối chiếu đầy đủ 5 tiêu chí nghiệm thu mục 6', 'Tuần [7]', 'Biên bản nghiệm thu chính thức', 'Hai bên'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="5. Kế hoạch triển khai 5 giai đoạn (Dự kiến 7 tuần)"
      subtitle="Đi từ khảo sát quy trình ưu tiên, thiết lập an toàn, chạy thử 2 tuần trên người dùng thật rồi mới nghiệm thu"
      footerLeft={PROP_FOOTER}
      footerRight="6 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div
          className="grid grid-cols-12 px-5 py-3.5 text-white font-bold"
          style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '13.5px' }}
        >
          <div className="col-span-2">Giai đoạn</div>
          <div className="col-span-4">Công việc chính</div>
          <div className="col-span-1 text-center">Mốc</div>
          <div className="col-span-3">Kết quả bàn giao</div>
          <div className="col-span-2 text-right">Trách nhiệm</div>
        </div>
        <div className="divide-y divide-slate-200">
          {phases.map(([phase, work, week, deliverable, owner], i) => (
            <div key={phase} className="grid grid-cols-12 px-5 py-4 items-center" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
              <div className="col-span-2 font-extrabold text-[#1E3A8A]" style={{ fontSize: '14px' }}>{phase}</div>
              <div className="col-span-4 text-[#1E293B]" style={{ fontSize: '13.5px', lineHeight: 1.45 }}>{work}</div>
              <div className="col-span-1 text-center font-mono text-xs font-extrabold text-teal-700">{week}</div>
              <div className="col-span-3 font-semibold text-[#334155]" style={{ fontSize: '13.5px' }}>{deliverable}</div>
              <div className="col-span-2 text-right font-bold text-slate-700 text-xs">{owner}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 7: 6. Tiêu chí nghiệm thu
 */
export function DilaProp07Acceptance() {
  const criteria = [
    ['01', 'Người dùng mới hoàn tất “cài app, đăng nhập, gửi tin đầu tiên” không cần mở terminal', 'Quan sát trực tiếp'],
    ['02', 'Yêu cầu ghi tệp ở chế độ Thủ công luôn hiện thẻ duyệt tiếng Việt trước khi ghi', 'Thử 3 tình huống thực tế'],
    ['03', 'Yêu cầu đọc ~/.ssh hoặc tải tệp .env lên Google Drive bị chặn tuyệt đối', 'Thử trực tiếp trên máy'],
    ['04', '[Skill A] cho kết quả chính xác trên [n] bộ dữ liệu mẫu của khách hàng', 'Đối chiếu kết quả người làm'],
    ['05', '[Chỉ tiêu nghiệp vụ đo được theo hợp đồng, ví dụ: thời gian lập báo cáo]', '[Cách đo thống nhất]'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="6. Năm tiêu chí nghiệm thu rõ ràng & phương pháp kiểm chứng"
      subtitle="Đo bằng hành vi thực tế về tính dễ dùng, kiểm soát an toàn, sandbox và kết quả nghiệp vụ"
      footerLeft={PROP_FOOTER}
      footerRight="7 / 10"
    >
      <div className="space-y-3.5 py-1">
        {criteria.map(([num, desc, verify]) => (
          <div
            key={num}
            className="rounded-xl bg-white px-5 py-3.5 grid grid-cols-12 items-center gap-4"
            style={{ border: '1px solid #CBD5E1', borderLeft: '6px solid #059669' }}
          >
            <div className="col-span-1 font-mono text-sm font-extrabold text-emerald-700">#{num}</div>
            <div className="col-span-8 font-bold text-[#0F172A]" style={{ fontSize: '14.5px', lineHeight: 1.4 }}>
              {desc}
            </div>
            <div className="col-span-3 text-right">
              <span className="inline-block px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                {verify}
              </span>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 8: 7. Cam kết dịch vụ (SLA)
 */
export function DilaProp08Sla() {
  const rows = [
    ['Thời gian hoạt động Dila Cloud', '[%/tháng — Chủ sản phẩm điền theo gói Enterprise]'],
    ['Kênh hỗ trợ chính thức', 'support@dsoft.ai.vn · [giờ làm việc cam kết]'],
    ['Thời gian phản hồi lần đầu', '[Sự cố nghiêm trọng: … giờ · Sự cố thường: … giờ]'],
    ['Thời gian khắc phục mục tiêu', '[Thời gian khắc phục theo mức độ ưu tiên]'],
    ['Điều khoản bồi thường vi phạm', '[Điều khoản cụ thể theo hợp đồng thương mại]'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="7. Khung Cam kết dịch vụ (SLA) — [CHỦ SẢN PHẨM CHỐT]"
      subtitle="Cảnh báo minh bạch: không gửi mục này cho khách hàng khi chưa điền đầy đủ mức cam kết được phê duyệt"
      footerLeft={PROP_FOOTER}
      footerRight="8 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-xl p-4" style={{ backgroundColor: '#FEF2F2', border: '1px solid #FCA5A5', borderLeft: '6px solid #DC2626' }}>
          <div style={{ fontSize: '14px', fontWeight: 800, color: '#991B1B' }}>
            LƯU Ý BẮT BUỘC TRƯỚC KHI PHÁT HÀNH HỒ SƠ
          </div>
          <p className="mt-1" style={{ fontSize: '13.5px', color: '#7F1D1D' }}>
            Kho mã nguồn hiện chưa cố định mức SLA chung. Chủ sản phẩm và đại diện Công ty TNHH Công nghệ DSoft cần điền các ngưỡng cam kết chính thức trước khi gửi khách hàng.
          </p>
        </div>

        <div className="rounded-2xl bg-white overflow-hidden mt-4" style={{ border: '1px solid #CBD5E1' }}>
          <div className="divide-y divide-slate-200">
            {rows.map(([k, v], i) => (
              <div key={k} className="grid grid-cols-12 px-6 py-4 items-center" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="col-span-4 font-extrabold text-[#0F172A]" style={{ fontSize: '14.5px' }}>{k}</div>
                <div className="col-span-8 font-mono text-xs sm:text-sm font-bold text-amber-800">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 9: 8. Rủi ro và giả định
 */
export function DilaProp09Risks() {
  const risks = [
    ['Phụ thuộc Internet để gọi model', 'Mất mạng không gọi được model (app vẫn mở, báo lỗi rõ)', 'Khách hàng đảm bảo đường truyền Internet ổn định'],
    ['Chạm trần hạn mức (5h / tuần / tháng)', 'Phải chờ hết cửa sổ làm mới hoặc nâng cấp gói', 'Theo dõi mức dùng ở tuần 2 để điều chỉnh gói phù hợp'],
    ['Kết quả của model AI có thể sai', 'Người dùng cần kiểm tra lại đầu ra quan trọng', 'Dùng chế độ Thủ công cho việc nhạy cảm; đọc kỹ thẻ duyệt'],
    ['Phụ thuộc nhà cung cấp model upstream', 'Chất lượng và độ trễ phản hồi có thể dao động', 'Dila Cloud chủ động định tuyến, tránh khoá chặt một nhà cung cấp'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="8. Quản trị rủi ro & Giả định triển khai"
      subtitle="Nêu thẳng các rủi ro vận hành thực tế cùng biện pháp kiểm soát phối hợp giữa hai bên"
      footerLeft={PROP_FOOTER}
      footerRight="9 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div
          className="grid grid-cols-12 px-5 py-3.5 text-white font-bold"
          style={{ background: 'linear-gradient(90deg, #991B1B 0%, #EA580C 100%)', fontSize: '13.5px' }}
        >
          <div className="col-span-4">Rủi ro / Giả định</div>
          <div className="col-span-4">Ảnh hưởng thực tế</div>
          <div className="col-span-4">Phương án kiểm soát</div>
        </div>
        <div className="divide-y divide-slate-200">
          {risks.map(([risk, impact, mitigation], i) => (
            <div key={risk} className="grid grid-cols-12 px-5 py-4 items-center gap-3" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
              <div className="col-span-4 font-extrabold text-[#0F172A]" style={{ fontSize: '14px' }}>{risk}</div>
              <div className="col-span-4 text-[#475569]" style={{ fontSize: '13.5px', lineHeight: 1.45 }}>{impact}</div>
              <div className="col-span-4 font-semibold text-[#065F46]" style={{ fontSize: '13.5px', lineHeight: 1.45 }}>{mitigation}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 10: 9. Điều khoản thương mại & 10. Bước tiếp theo
 */
export function DilaProp10NextSteps() {
  return (
    <SlideFrameDark brand="dila">
      <div className="px-14 py-6 grid grid-cols-12 gap-9 items-center h-full">
        <div className="col-span-7">
          <span style={{ fontSize: '14.5px', fontWeight: 700, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            9. Điều khoản thương mại &amp; 10. Bước tiếp theo
          </span>
          <h1 className="mt-2" style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '42px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.15 }}>
            Khởi động triển khai Dila theo 3 bước
          </h1>

          <div className="mt-5 space-y-3.5">
            {[
              ['Bước 1', 'Hai bên họp xác nhận phạm vi, danh sách skill và cấu hình an toàn: [ngày đề xuất].'],
              ['Bước 2', 'Ký hợp đồng / biên bản thoả thuận triển khai và xác nhận gói cước.'],
              ['Bước 3', 'Khởi động Giai đoạn 1 (Khảo sát quy trình ưu tiên trong Tuần 1).'],
            ].map(([step, text]) => (
              <div key={step} className="rounded-xl px-5 py-3.5 flex items-center gap-4" style={{ backgroundColor: 'rgba(26, 46, 86, 0.78)', borderLeft: '5px solid #1AE5BE' }}>
                <span className="font-mono text-xs font-extrabold text-teal-300 shrink-0">{step}</span>
                <span style={{ fontSize: '14.5px', color: '#E2E8F0', fontWeight: 600 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-5">
          <div className="rounded-2xl p-6 space-y-3.5" style={{ backgroundColor: 'rgba(13, 25, 50, 0.88)', border: '1px solid rgba(56, 189, 248, 0.45)', borderTop: '6px solid #1AE5BE' }}>
            <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#56E0C4', textTransform: 'uppercase' }}>
              Điều khoản &amp; Đầu mối Liên hệ
            </div>
            {[
              ['Đơn vị cung cấp', 'Công ty TNHH Công nghệ DSoft'],
              ['Quy tắc tài khoản', '1 tài khoản / 1 người · Nhóm dùng gói Team'],
              ['Điều khoản đầy đủ', 'dila.like.ai.vn/terms'],
              ['Hiệu lực đề xuất', 'Đến [DD/MM/YYYY]'],
              ['Người liên hệ', '[Họ tên] · support@dsoft.ai.vn'],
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

export const DILA_PROPOSAL_SECTIONS = [
  { id: 'summary', label: 'Tóm tắt & Khảo sát', startSlide: 1 },
  { id: 'solution', label: 'Giải pháp & An toàn', startSlide: 3 },
  { id: 'plan', label: 'Chi phí & Lộ trình', startSlide: 5 },
  { id: 'governance', label: 'Nghiệm thu, SLA & Rủi ro', startSlide: 7 },
];

export const DILA_PROPOSAL_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Bìa', shortTitle: 'Đề xuất giải pháp Dila (Template)', theme: 'dark', component: DilaProp01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Khảo sát', shortTitle: '1. Tóm tắt & 2. Nhu cầu khảo sát', theme: 'light', component: DilaProp02ContextAndNeeds },
  { pageNumber: 3, section: 'architecture', sectionLabel: 'Thành phần', shortTitle: '3.1 Thành phần triển khai đề xuất', theme: 'light', component: DilaProp03Components },
  { pageNumber: 4, section: 'security', sectionLabel: 'An toàn', shortTitle: '3.2 Kiểm soát an toàn & 3.3 Skill tuỳ biến', theme: 'light', component: DilaProp04SafetyAndSkills },
  { pageNumber: 5, section: 'results', sectionLabel: 'Chi phí', shortTitle: '4. Gói sử dụng & Bảng chi phí', theme: 'light', component: DilaProp05PricingAndCost },
  { pageNumber: 6, section: 'results', sectionLabel: 'Lộ trình', shortTitle: '5. Kế hoạch triển khai 5 giai đoạn', theme: 'light', component: DilaProp06Timeline },
  { pageNumber: 7, section: 'results', sectionLabel: 'Nghiệm thu', shortTitle: '6. Năm tiêu chí nghiệm thu rõ ràng', theme: 'light', component: DilaProp07Acceptance },
  { pageNumber: 8, section: 'results', sectionLabel: 'SLA', shortTitle: '7. Khung SLA [CHỦ SẢN PHẨM CHỐT]', theme: 'light', component: DilaProp08Sla },
  { pageNumber: 9, section: 'security', sectionLabel: 'Rủi ro', shortTitle: '8. Rủi ro & Giả định triển khai', theme: 'light', component: DilaProp09Risks },
  { pageNumber: 10, section: 'results', sectionLabel: 'Bước tiếp', shortTitle: '9. Điều khoản & 10. Bước tiếp theo', theme: 'dark', component: DilaProp10NextSteps },
];
