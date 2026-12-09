import React from 'react';
import { SlideDefinition } from '../allSlides';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const PROP_FOOTER = 'Công ty TNHH Công nghệ DSoft · VibeERP · Đề xuất giải pháp triển khai (Solution Proposal) · Hiệu lực báo giá 30 ngày';

/**
 * Proposal Slide 1: Cover
 */
export function VeProp01Cover() {
  return (
    <SlideFrameDark brand="vibeerp">
      <div className="px-16 py-6 grid grid-cols-12 gap-10 items-center h-full">
        <div className="col-span-7">
          <span
            style={{
              fontSize: '16px',
              fontWeight: 700,
              color: '#56E0C4',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            Solution Proposal · Đề xuất giải pháp triển khai
          </span>
          <h1
            className="mt-3"
            style={{
              fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
              fontSize: '54px',
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.12,
            }}
          >
            Đề xuất Giải pháp VibeERP
          </h1>
          <p className="mt-4" style={{ fontSize: '17px', color: '#CBD5E1', lineHeight: 1.55 }}>
            Phạm vi triển khai 3 gói linh hoạt (Kế toán · Kế toán + Bán hàng · Toàn bộ), kiến trúc Cloud / On-Premise, lộ trình 12 tuần có chạy song song, chi phí minh bạch và 5 tiêu chí nghiệm thu rõ ràng.
          </p>
        </div>

        <div className="col-span-5">
          <div
            className="rounded-2xl p-6 space-y-4"
            style={{
              backgroundColor: 'rgba(13, 25, 50, 0.86)',
              border: '1px solid rgba(56, 189, 248, 0.45)',
              borderTop: '6px solid #1AE5BE',
            }}
          >
            <div style={{ fontSize: '13px', fontWeight: 800, color: '#56E0C4', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Thông tin Hồ sơ Đề xuất
            </div>
            {[
              ['Đơn vị cung cấp', 'Công ty TNHH Công nghệ DSoft'],
              ['Khách hàng', '..............................................'],
              ['Người nhận', '..............................................'],
              ['Ngày lập', '..............................................'],
              ['Hiệu lực báo giá', '30 ngày kể từ ngày lập'],
              ['Người lập', '..............................................'],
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

/**
 * Proposal Slide 2: 1. Bối cảnh tiếp nhận từ buổi khảo sát
 */
export function VeProp02SurveyContext() {
  const fields = [
    {
      num: '01',
      title: 'Phần mềm hiện hữu & điểm đứt dữ liệu',
      desc: 'Liệt kê số phần mềm đang vận hành song song và chính xác các vị trí dữ liệu bị ngắt quãng giữa các phòng ban.',
      color: '#1D4ED8',
    },
    {
      num: '02',
      title: 'Quy mô người dùng theo từng nhóm nghiệp vụ',
      desc: 'Số lượng tài khoản kế toán, bán hàng, kho, nhân sự, dự án và quản lý để chọn gói license & phân quyền chuẩn xác.',
      color: '#0284C7',
    },
    {
      num: '03',
      title: 'Báo cáo Excel đang ghép tay mỗi kỳ',
      desc: 'Xác định báo cáo nào đang lấy từ Excel, ai là người trực tiếp ghép số và tốn bao nhiêu thời gian vào mỗi cuối tháng.',
      color: '#0D9488',
    },
    {
      num: '04',
      title: 'Chế độ kế toán áp dụng & năm bắt đầu',
      desc: 'Chốt chế độ TT99/2025, TT133/2016 hay TT88/2021 cùng thời điểm khởi tạo số dư đầu kỳ và năm tài chính.',
      color: '#EA580C',
    },
    {
      num: '05',
      title: 'Ràng buộc hạ tầng & lưu trữ nội bộ',
      desc: 'Xác định yêu cầu bảo mật: dữ liệu có bắt buộc đặt trong mạng nội bộ (On-Premise) hay dùng Cloud VPS riêng.',
      color: '#7C3AED',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="1. Bối cảnh tiếp nhận từ buổi khảo sát đầu tiên"
      subtitle="Điền ngắn gọn sau buổi làm việc đầu tiên — mỗi dòng là một điểm nghẽn tốn thời gian hoặc con số đang phải ghép tay"
      footerLeft={PROP_FOOTER}
      footerRight="2 / 10"
    >
      <div className="space-y-3.5 py-1">
        {fields.map((f) => (
          <div
            key={f.num}
            className="rounded-xl bg-white px-6 py-4 flex items-center gap-5"
            style={{ border: '1px solid #CBD5E1', borderLeft: `6px solid ${f.color}` }}
          >
            <div
              className="w-10 h-10 rounded-xl text-white font-mono text-sm font-extrabold flex items-center justify-center shrink-0"
              style={{ backgroundColor: f.color }}
            >
              {f.num}
            </div>
            <div className="min-w-0">
              <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#0F172A' }}>{f.title}</div>
              <p style={{ fontSize: '13.5px', color: '#475569', marginTop: '3px', lineHeight: 1.42 }}>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 3: 2. Phạm vi đề xuất (3 gói A / B / C + Ngoài phạm vi)
 */
export function VeProp03ScopePackages() {
  const rows = [
    ['Template Kế toán Việt Nam', 'Có', 'Có', 'Có'],
    ['Template Bán hàng & Kho', 'Không', 'Có', 'Có'],
    ['Template CRM', 'Không', 'Không', 'Có'],
    ['Template Nhân sự & Tiền lương', 'Không', 'Không', 'Có'],
    ['Template Quản lý dự án', 'Không', 'Không', 'Tùy chọn'],
    ['Dựng đối tượng riêng trên Studio', '3 đối tượng', '6 đối tượng', '10 đối tượng'],
    ['Báo cáo thiết kế riêng', '2 báo cáo', '4 báo cáo', '6 báo cáo'],
    ['Nhập số dư đầu kỳ', 'Có', 'Có', 'Có'],
    ['Đào tạo trực tiếp', '1 buổi', '2 buổi', '3 buổi'],
    ['Thời gian chạy song song', '4 tuần', '6 tuần', '8 tuần'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="2. Phạm vi đề xuất theo 3 gói đầu tư (Gói B phổ biến nhất)"
      subtitle="Gói B thường được lựa chọn khi khối kế toán và bán hàng — kho cùng tham gia triển khai đồng bộ"
      footerLeft={PROP_FOOTER}
      footerRight="3 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-5 py-2.5 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '13.2px' }}
          >
            <div className="col-span-5">Hạng mục bàn giao</div>
            <div className="col-span-2 text-center">Gói A: Kế toán</div>
            <div className="col-span-3 text-center">Gói B: Kế toán + Bán hàng</div>
            <div className="col-span-2 text-center">Gói C: Toàn bộ</div>
          </div>
          <div className="divide-y divide-slate-200">
            {rows.map(([item, a, b, c], i) => (
              <div
                key={item}
                className="grid grid-cols-12 px-5 py-2 items-center"
                style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC', fontSize: '12.8px' }}
              >
                <div className="col-span-5 font-bold text-[#0F172A]">{item}</div>
                <div className="col-span-2 text-center text-[#475569] font-semibold">{a}</div>
                <div className="col-span-3 text-center font-extrabold text-[#1D4ED8] bg-sky-50/70 py-0.5 rounded">{b}</div>
                <div className="col-span-2 text-center font-bold text-[#0D9488]">{c}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="rounded-xl px-5 py-3 mt-3"
          style={{ backgroundColor: '#FFF7ED', border: '1px solid #FDBA74' }}
        >
          <span style={{ fontSize: '12.8px', fontWeight: 800, color: '#9A3412' }}>Ngoài phạm vi đề xuất này (lập phụ lục riêng nếu cần): </span>
          <span style={{ fontSize: '12.6px', color: '#7C2D12' }}>
            Nối hóa đơn điện tử &amp; HTKK · Chữ ký số · Đánh giá lại chênh lệch tỷ giá cuối kỳ · Tích hợp máy chấm công · Đồng bộ phần mềm bán hàng đang chạy.
          </span>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 4: 3. Kiến trúc đề xuất
 */
export function VeProp04Architecture() {
  return (
    <SlideFrameLight
      brand="vibeerp"
      title="3. Kiến trúc triển khai đề xuất (Một tenant · Một PostgreSQL)"
      subtitle="Toàn bộ đối tượng khai báo bằng metadata — không cần dựng thêm microservice rời rạc cho từng phân hệ nghiệp vụ"
      footerLeft={PROP_FOOTER}
      footerRight="4 / 10"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1 items-stretch">
        {/* Left: Architecture diagram */}
        <div
          className="col-span-7 rounded-2xl bg-slate-950 p-5 text-white flex flex-col justify-between"
          style={{ border: '1px solid #334155' }}
        >
          <div className="text-center">
            <div className="inline-block rounded-lg px-5 py-2 font-bold text-sm" style={{ backgroundColor: '#1E3A8A', border: '1px solid #38BDF8' }}>
              Người dùng (Trình duyệt web) · HTTPS
            </div>
          </div>

          <div className="text-center text-sky-400 font-mono text-xs my-1">▼ HTTPS / TLS</div>

          <div className="rounded-xl p-4" style={{ backgroundColor: '#0F172A', border: '1px solid #0EA5E9' }}>
            <div className="text-center font-extrabold text-sky-300 text-sm mb-3">
              ERP Runtime (Go + React)
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                'Schema Studio (Web)',
                'API /api/v1 (CRUD · Báo cáo · Quy tắc)',
                'MCP Endpoint cho AI Agent',
                'Nhật ký Kiểm toán (Audit Log)',
              ].map((box) => (
                <div
                  key={box}
                  className="rounded-lg px-3 py-2 text-center text-xs font-semibold text-slate-100"
                  style={{ backgroundColor: 'rgba(30, 58, 138, 0.55)', border: '1px solid rgba(56, 189, 248, 0.35)' }}
                >
                  {box}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center text-emerald-400 font-mono text-xs my-1">▼ Kết nối dữ liệu &amp; kiểm soát</div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl p-3 text-center" style={{ backgroundColor: '#064E3B', border: '1px solid #34D399' }}>
              <div className="font-extrabold text-emerald-300 text-sm">PostgreSQL 16</div>
              <div className="text-[11.5px] text-emerald-100 mt-0.5">Toàn bộ dữ liệu nghiệp vụ</div>
            </div>
            <div className="rounded-xl p-3 text-center" style={{ backgroundColor: '#1E293B', border: '1px solid #94A3B8' }}>
              <div className="font-extrabold text-sky-300 text-sm">Platform VibeERP</div>
              <div className="text-[11.5px] text-slate-300 mt-0.5">License · Phiên bản · Sao lưu R2</div>
            </div>
          </div>
        </div>

        {/* Right: Cloud vs On-Prem */}
        <div className="col-span-5 flex flex-col justify-between gap-4">
          <div
            className="rounded-2xl bg-white p-5 flex-1"
            style={{ border: '1px solid #93C5FD', borderTop: '6px solid #1D4ED8' }}
          >
            <div style={{ fontSize: '16px', fontWeight: 800, color: '#1E3A8A' }}>Phương án A · Cloud (VPS riêng)</div>
            <p style={{ fontSize: '13.5px', color: '#334155', marginTop: '8px', lineHeight: 1.5 }}>
              Platform tự tạo VPS riêng, Cloudflare Tunnel, cấp SSL tự động và subdomain <span className="font-mono font-bold text-[#0284C7]">{'{slug}.vibeerp.com'}</span>. Doanh nghiệp không cần đội quản trị máy chủ.
            </p>
          </div>

          <div
            className="rounded-2xl bg-white p-5 flex-1"
            style={{ border: '1px solid #6EE7B7', borderTop: '6px solid #0D9488' }}
          >
            <div style={{ fontSize: '16px', fontWeight: 800, color: '#0F766E' }}>Phương án B · On-Premise</div>
            <p style={{ fontSize: '13.5px', color: '#334155', marginTop: '8px', lineHeight: 1.5 }}>
              Chạy bằng <span className="font-mono font-bold">docker compose</span> ngay trên server nội bộ của khách. License key gắn thiết bị, chỉ mở kết nối outbound HTTPS để xác thực license — dữ liệu không rời khỏi mạng nội bộ.
            </p>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 5: 4. Kế hoạch triển khai 12 tuần
 */
export function VeProp05Timeline() {
  const milestones = [
    ['Tuần 1', 'Cài đặt, cấu hình tổ chức, chọn chế độ kế toán', 'Tenant chạy được, bàn giao tài khoản admin'],
    ['Tuần 1', 'Chốt danh mục cần nhập, phân công người phụ trách hai bên', 'Biên bản phạm vi triển khai'],
    ['Tuần 2–3', 'Nhập danh mục, số dư đầu kỳ, bảng giá, khách hàng, hàng hóa', 'Dữ liệu nền đủ để phát sinh chứng từ'],
    ['Tuần 3–5', 'Dựng đối tượng và báo cáo riêng trên Studio', 'Đối tượng & báo cáo theo phạm vi gói'],
    ['Tuần 5–6', 'Cấu hình phân quyền, khóa sổ, quy trình duyệt', 'Ma trận quyền được khách ký xác nhận'],
    ['Tuần 6–7', 'Đào tạo theo từng nhóm nghiệp vụ', 'Biên bản đào tạo'],
    ['Tuần 7–10', 'Chạy song song với cách làm hiện tại', 'Sổ sách và báo cáo hai bên khớp nhau'],
    ['Tuần 11–12', 'Đối soát, xử lý chênh lệch, chốt dùng chính thức', 'Biên bản nghiệm thu dự án'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="4. Kế hoạch triển khai 12 tuần & Mốc bàn giao"
      subtitle="Mốc then chốt tại tuần 10: nếu số liệu chạy song song chưa khớp, lùi ngày go-live thay vì cắt bước đối soát"
      footerLeft={PROP_FOOTER}
      footerRight="5 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div
          className="grid grid-cols-12 px-5 py-2.5 text-white font-bold"
          style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '13.5px' }}
        >
          <div className="col-span-2">Thời gian</div>
          <div className="col-span-6">Hạng mục công việc chính</div>
          <div className="col-span-4">Kết quả bàn giao</div>
        </div>
        <div className="divide-y divide-slate-200">
          {milestones.map(([wk, task, output], i) => (
            <div
              key={`${wk}-${i}`}
              className="grid grid-cols-12 px-5 py-2.5 items-center"
              style={{ backgroundColor: i === 6 ? '#EFF6FF' : i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
            >
              <div className="col-span-2 font-mono text-xs font-extrabold text-[#1D4ED8]">{wk}</div>
              <div className="col-span-6 text-[#0F172A] font-medium pr-3" style={{ fontSize: '13px' }}>{task}</div>
              <div className="col-span-4 text-[#0F766E] font-bold" style={{ fontSize: '12.6px' }}>{output}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 6: 5. Chi phí (License & Dịch vụ triển khai)
 */
export function VeProp06Pricing() {
  const licenses = [
    ['Cloud Starter', '490.000 × 12 tháng', '5.880.000 đ'],
    ['Cloud Business', '1.290.000 × 12 tháng', '15.480.000 đ'],
    ['Cloud Enterprise', '2.990.000 × 12 tháng', '35.880.000 đ'],
    ['On-Premise Standard', 'Trả một lần (vĩnh viễn)', '9.900.000 đ'],
    ['On-Premise Multi-Node', 'Trả một lần (vĩnh viễn)', '19.900.000 đ'],
  ];

  const services = [
    'Khảo sát và lập phạm vi',
    'Cài đặt, cấu hình, nhập danh mục',
    'Dựng đối tượng và báo cáo riêng',
    'Đào tạo và chạy song song',
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="5. Cấu trúc Chi phí License & Dịch vụ triển khai"
      subtitle="Giá license lấy trực tiếp từ bảng license_plans của Platform (VND) · Cloud Free miễn phí 90 ngày nâng cấp giữ nguyên dữ liệu"
      footerLeft={PROP_FOOTER}
      footerRight="6 / 10"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1">
        {/* 5.1 License */}
        <div className="col-span-6 flex flex-col justify-between gap-3">
          <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
            <div
              className="px-5 py-3 text-white font-bold"
              style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '13.8px' }}
            >
              5.1 Chi phí License năm đầu (VND)
            </div>
            <div className="divide-y divide-slate-200">
              {licenses.map(([pkg, calc, total], i) => (
                <div
                  key={pkg}
                  className="grid grid-cols-12 px-4 py-3 items-center"
                  style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC', fontSize: '13px' }}
                >
                  <div className="col-span-5 font-extrabold text-[#1E3A8A]">{pkg}</div>
                  <div className="col-span-4 text-[#475569] text-xs">{calc}</div>
                  <div className="col-span-3 text-right font-mono font-extrabold text-[#EA580C] tabular-nums">{total}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl p-4" style={{ backgroundColor: '#F0FDF4', border: '1px solid #86EFAC' }}>
            <div style={{ fontSize: '13px', fontWeight: 800, color: '#166534' }}>Bắt đầu từ Cloud Free (90 ngày · 5 người):</div>
            <p style={{ fontSize: '12.6px', color: '#15803D', marginTop: '3px', lineHeight: 1.4 }}>
              Dùng miễn phí 90 ngày trên hạ tầng dùng chung, sau đó nâng cấp trực tiếp lên gói trả phí mà giữ nguyên toàn bộ dữ liệu.
            </p>
          </div>
        </div>

        {/* 5.2 Services */}
        <div className="col-span-6 flex flex-col justify-between gap-3">
          <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
            <div
              className="px-5 py-3 text-white font-bold"
              style={{ background: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)', fontSize: '13.8px' }}
            >
              5.2 Dịch vụ triển khai (Báo giá theo gói chọn)
            </div>
            <div className="divide-y divide-slate-200">
              <div className="grid grid-cols-12 px-4 py-2 bg-slate-50 text-[11.5px] font-bold text-slate-600">
                <div className="col-span-6">Hạng mục</div>
                <div className="col-span-2 text-center">Người-ngày</div>
                <div className="col-span-2 text-center">Đơn giá</div>
                <div className="col-span-2 text-right">Thành tiền</div>
              </div>
              {services.map((srv) => (
                <div key={srv} className="grid grid-cols-12 px-4 py-3 text-[12.8px] items-center">
                  <div className="col-span-6 font-semibold text-[#0F172A]">{srv}</div>
                  <div className="col-span-2 text-center font-mono text-slate-400">[ ]</div>
                  <div className="col-span-2 text-center font-mono text-slate-400">[ ]</div>
                  <div className="col-span-2 text-right font-mono text-slate-400">[ ]</div>
                </div>
              ))}
              <div className="grid grid-cols-12 px-4 py-3 bg-slate-100 font-extrabold text-[#0F172A] text-[13px]">
                <div className="col-span-10">Tổng dịch vụ triển khai</div>
                <div className="col-span-2 text-right font-mono text-[#EA580C]">[ ]</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl p-4" style={{ backgroundColor: '#EFF6FF', border: '1px solid #93C5FD' }}>
            <div style={{ fontSize: '13px', fontWeight: 800, color: '#1E3A8A' }}>Lưu ý chi phí hạ tầng:</div>
            <p style={{ fontSize: '12.6px', color: '#334155', marginTop: '3px', lineHeight: 1.4 }}>
              Chi phí hạ tầng Cloud đã bao gồm trọn gói trong license. Với On-Premise, khách hàng chi trả trực tiếp hạ tầng server với nhà cung cấp riêng.
            </p>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 7: 6. Cam kết dịch vụ (SLA)
 */
export function VeProp07Sla() {
  const rows = [
    ['Cam kết uptime', 'Không cam kết bằng văn bản', '99,9% (bằng văn bản)', 'Theo hạ tầng của khách'],
    ['Sao lưu dữ liệu', 'Theo chính sách của Platform', 'Hằng ngày tự động', 'Khách tự cấu hình (có script mẫu)'],
    ['Kênh hỗ trợ', 'Email và Zalo giờ hành chính', 'Email, Zalo và điện thoại', 'Email và Zalo'],
    ['Phản hồi khi dừng HT', 'Trong 8 giờ làm việc', 'Trong 4 giờ', 'Trong 8 giờ làm việc'],
    ['Nâng cấp phiên bản', 'Tự động theo bản phát hành', 'Theo lịch khách duyệt', 'Khách chủ động thực hiện'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="6. Cam kết dịch vụ (SLA) theo phương án triển khai"
      subtitle="Mức cam kết 99,9% áp dụng riêng cho Cloud Enterprise theo features_json công bố trên Platform"
      footerLeft={PROP_FOOTER}
      footerRight="7 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-5 py-3 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '13.5px' }}
          >
            <div className="col-span-3">Hạng mục SLA</div>
            <div className="col-span-3">Cloud Starter / Business</div>
            <div className="col-span-3">Cloud Enterprise</div>
            <div className="col-span-3">On-Premise</div>
          </div>
          <div className="divide-y divide-slate-200">
            {rows.map(([k, std, ent, onp], i) => (
              <div
                key={k}
                className="grid grid-cols-12 px-5 py-3.5 items-center"
                style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC', fontSize: '13.2px' }}
              >
                <div className="col-span-3 font-extrabold text-[#0F172A]">{k}</div>
                <div className="col-span-3 text-[#475569] pr-2">{std}</div>
                <div className="col-span-3 font-extrabold text-[#0D9488] pr-2">{ent}</div>
                <div className="col-span-3 text-[#334155]">{onp}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="rounded-xl px-5 py-3.5 mt-4"
          style={{ backgroundColor: '#FFF7ED', border: '1px solid #FDBA74' }}
        >
          <span style={{ fontSize: '13px', fontWeight: 800, color: '#9A3412' }}>Minh bạch hợp đồng: </span>
          <span style={{ fontSize: '13px', color: '#7C2D12' }}>
            Thời gian phản hồi trong bảng là mức đề xuất chuẩn để hai bên thống nhất khi ký hợp đồng triển khai, không phải mức mặc định đang niêm yết cho gói tự phục vụ.
          </span>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 8: 7. Trách nhiệm hai bên
 */
export function VeProp08Responsibilities() {
  const vendor = [
    'Cài đặt hệ thống, thiết lập tổ chức và cấu hình chế độ kế toán',
    'Dựng đầy đủ đối tượng nghiệp vụ và báo cáo riêng theo phạm vi gói',
    'Tổ chức đào tạo trực tiếp theo từng nhóm người dùng nghiệp vụ',
    'Hỗ trợ sát sao trong toàn bộ giai đoạn chạy song song & đối soát',
    'Bàn giao đầy đủ tài liệu vận hành, phân quyền và quản trị hệ thống',
  ];

  const client = [
    'Cử một đầu mối phụ trách có thẩm quyền quyết định nghiệp vụ',
    'Cung cấp dữ liệu danh mục chuẩn và số dư đầu kỳ đúng tiến độ',
    'Bố trí nhân sự các phòng ban tham gia đầy đủ các buổi đào tạo',
    'Rà soát và ký xác nhận ma trận phân quyền trước khi vận hành thật',
    'Thực hiện thanh toán đúng tiến độ các mốc đã thỏa thuận',
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="7. Phân định trách nhiệm hai bên trong quá trình triển khai"
      subtitle="Phối hợp chặt chẽ giữa đội kỹ thuật VibeERP và đầu mối nghiệp vụ doanh nghiệp để đảm bảo đúng mốc 12 tuần"
      footerLeft={PROP_FOOTER}
      footerRight="8 / 10"
    >
      <div className="grid grid-cols-2 gap-7 h-full py-2">
        <div className="rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #60A5FA' }}>
          <div className="px-6 py-4 text-white" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}>
            <div style={{ fontSize: '12px', opacity: 0.9, fontWeight: 700 }}>BÊN TRIỂN KHAI</div>
            <div style={{ fontSize: '20px', fontWeight: 800 }}>Trách nhiệm của VibeERP</div>
          </div>
          <div className="p-6 space-y-3.5 flex-1">
            {vendor.map((v, i) => (
              <div key={v} className="flex items-start gap-3">
                <span className="font-mono text-xs font-extrabold text-[#1D4ED8] mt-1">0{i + 1}</span>
                <span style={{ fontSize: '14.5px', color: '#1E293B', lineHeight: 1.45 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #4ADE80' }}>
          <div className="px-6 py-4 text-white" style={{ background: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)' }}>
            <div style={{ fontSize: '12px', opacity: 0.9, fontWeight: 700 }}>BÊN SỬ DỤNG</div>
            <div style={{ fontSize: '20px', fontWeight: 800 }}>Trách nhiệm của Khách hàng</div>
          </div>
          <div className="p-6 space-y-3.5 flex-1">
            {client.map((c, i) => (
              <div key={c} className="flex items-start gap-3">
                <span className="font-mono text-xs font-extrabold text-[#0D9488] mt-1">0{i + 1}</span>
                <span style={{ fontSize: '14.5px', color: '#1E293B', lineHeight: 1.45 }}>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 9: 8. Tiêu chí nghiệm thu & 9. Rủi ro và cách xử lý
 */
export function VeProp09AcceptanceAndRisks() {
  const criteria = [
    'Đăng nhập đúng tài khoản từng nhóm, thấy đúng menu và đúng trường theo ma trận quyền đã ký.',
    'Phát sinh được chứng từ mẫu cho từng loại trong phạm vi và ghi sổ thành công.',
    'Báo cáo trong phạm vi khớp số với bản chạy song song (sai lệch = 0 hoặc giải thích rõ từng dòng).',
    'Bảng cân đối kế toán B01 cân bằng, dòng kiểm tra Tổng tài sản − Tổng nguồn vốn = 0.',
    'Đối tượng và báo cáo riêng dựng trên Studio hoạt động ổn định sau khi khởi động lại hệ thống.',
  ];

  const risks = [
    ['Dữ liệu danh mục về muộn', 'Tuần 3 chưa nhập xong', 'Lùi mốc chạy song song, không cắt bước đối soát'],
    ['Người dùng quen cách cũ', 'Tuần 7 vẫn làm Excel song song', 'Chọn một nhóm làm trước, lấy kết quả thuyết phục'],
    ['Chế độ kế toán chọn sai', 'B01 ra chỉ tiêu không dùng', 'Đổi chế độ trên đơn vị kế toán trước khi phát sinh chứng từ'],
    ['Phạm vi phình ra', 'Yêu cầu thêm ngoài biên bản', 'Lập phụ lục phạm vi và báo giá bổ sung riêng'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="8. Năm tiêu chí nghiệm thu & 9. Quản trị rủi ro triển khai"
      subtitle="Nghiệm thu dựa trên số liệu thực tế khớp tuyệt đối và quy trình xử lý rủi ro rõ ràng ngay từ đầu"
      footerLeft={PROP_FOOTER}
      footerRight="9 / 10"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1">
        <div className="col-span-6 rounded-2xl bg-white p-5 flex flex-col justify-between" style={{ border: '1px solid #93C5FD', borderTop: '6px solid #1D4ED8' }}>
          <div>
            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#1E3A8A' }}>8. Năm tiêu chí nghiệm thu dự án</h3>
            <div className="mt-3.5 space-y-2.5">
              {criteria.map((c, i) => (
                <div key={c} className="flex items-start gap-3 rounded-lg p-2.5" style={{ backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                  <span className="font-mono text-xs font-extrabold text-[#1D4ED8] mt-0.5">0{i + 1}</span>
                  <span style={{ fontSize: '12.8px', color: '#0F172A', lineHeight: 1.4 }}>{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-6 rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #FDBA74' }}>
          <div className="px-5 py-3 text-white font-bold" style={{ background: 'linear-gradient(90deg, #F59E0B 0%, #EA580C 100%)', fontSize: '14px' }}>
            9. Bốn rủi ro phổ biến &amp; Cách xử lý
          </div>
          <div className="divide-y divide-slate-200 flex-1 flex flex-col justify-between">
            {risks.map(([r, sign, fix], i) => (
              <div key={r} className="px-5 py-3.5" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#FFFBF5' }}>
                <div className="flex items-center justify-between gap-2">
                  <span style={{ fontSize: '13.5px', fontWeight: 800, color: '#9A3412' }}>{r}</span>
                  <span className="text-[11.5px] font-semibold px-2 py-0.5 rounded bg-orange-100 text-orange-800">{sign}</span>
                </div>
                <div style={{ fontSize: '12.6px', color: '#334155', marginTop: '4px', lineHeight: 1.4 }}>
                  <strong className="text-[#0F172A]">Xử lý:</strong> {fix}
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
 * Proposal Slide 10: 10. Bước tiếp theo
 */
export function VeProp10NextSteps() {
  const steps = [
    ['01', 'Xác nhận gói phạm vi', 'Khách hàng lựa chọn Gói A (Kế toán), Gói B (Kế toán + Bán hàng) hay Gói C (Toàn bộ).'],
    ['02', 'Chọn phương án hạ tầng', 'Thống nhất triển khai trên Cloud VPS riêng của VibeERP hay On-Premise nội bộ.'],
    ['03', 'Cử người phụ trách hai bên', 'Chỉ định đầu mối quyết định nghiệp vụ phía khách hàng và trưởng dự án VibeERP.'],
    ['04', 'Ký phụ lục & lịch thanh toán', 'Chốt biên bản phạm vi, bảng giá dịch vụ triển khai và các mốc thanh toán.'],
    ['05', 'Khởi động tuần 1', 'Bắt đầu cài đặt, chọn chế độ kế toán và nhận danh mục trong vòng 10 ngày làm việc sau khi ký.'],
  ];

  return (
    <SlideFrameDark brand="vibeerp">
      <div className="px-14 py-4 flex flex-col justify-center h-full">
        <span style={{ fontSize: '15px', fontWeight: 700, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          10. Bước tiếp theo để khởi động dự án
        </span>
        <h1 className="mt-2" style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '42px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.15 }}>
          Khởi động tuần 1 trong vòng 10 ngày làm việc sau khi ký
        </h1>

        <div className="mt-8 grid grid-cols-5 gap-4">
          {steps.map(([num, title, desc]) => (
            <div
              key={num}
              className="rounded-xl p-5 flex flex-col justify-between"
              style={{
                backgroundColor: 'rgba(26, 46, 86, 0.84)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                borderTop: '5px solid #1AE5BE',
                minHeight: '220px',
              }}
            >
              <div>
                <div className="font-mono text-lg font-extrabold text-emerald-400">{num}</div>
                <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#FFFFFF', marginTop: '8px', lineHeight: 1.3 }}>
                  {title}
                </div>
                <p style={{ fontSize: '12.8px', color: '#CBD5E1', marginTop: '8px', lineHeight: 1.45 }}>
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

export const VIBEERP_PROPOSAL_SECTIONS = [
  { id: 'cover', label: 'Hồ sơ & Khảo sát', startSlide: 1 },
  { id: 'scope', label: 'Phạm vi & Kiến trúc', startSlide: 3 },
  { id: 'plan', label: 'Kế hoạch & Chi phí', startSlide: 5 },
  { id: 'sla', label: 'SLA & Trách nhiệm', startSlide: 7 },
  { id: 'closing', label: 'Nghiệm thu & Khởi động', startSlide: 9 },
];

export const VIBEERP_PROPOSAL_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Trang bìa', shortTitle: 'Bìa — Đề xuất Giải pháp VibeERP', theme: 'dark', component: VeProp01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Khảo sát', shortTitle: '1. Bối cảnh tiếp nhận từ buổi khảo sát', theme: 'light', component: VeProp02SurveyContext },
  { pageNumber: 3, section: 'architecture', sectionLabel: 'Phạm vi', shortTitle: '2. Phạm vi 3 gói A / B / C & Ngoài phạm vi', theme: 'light', component: VeProp03ScopePackages },
  { pageNumber: 4, section: 'architecture', sectionLabel: 'Kiến trúc', shortTitle: '3. Kiến trúc đề xuất Cloud & On-Premise', theme: 'light', component: VeProp04Architecture },
  { pageNumber: 5, section: 'demo', sectionLabel: 'Tiến độ', shortTitle: '4. Kế hoạch triển khai 12 tuần', theme: 'light', component: VeProp05Timeline },
  { pageNumber: 6, section: 'results', sectionLabel: 'Chi phí', shortTitle: '5. Chi phí License & Dịch vụ triển khai', theme: 'light', component: VeProp06Pricing },
  { pageNumber: 7, section: 'security', sectionLabel: 'SLA', shortTitle: '6. Cam kết dịch vụ (SLA)', theme: 'light', component: VeProp07Sla },
  { pageNumber: 8, section: 'security', sectionLabel: 'Trách nhiệm', shortTitle: '7. Trách nhiệm hai bên', theme: 'light', component: VeProp08Responsibilities },
  { pageNumber: 9, section: 'results', sectionLabel: 'Nghiệm thu', shortTitle: '8. Tiêu chí nghiệm thu & 9. Quản trị rủi ro', theme: 'light', component: VeProp09AcceptanceAndRisks },
  { pageNumber: 10, section: 'results', sectionLabel: 'Khởi động', shortTitle: '10. Năm bước tiếp theo để khởi động', theme: 'dark', component: VeProp10NextSteps },
];
