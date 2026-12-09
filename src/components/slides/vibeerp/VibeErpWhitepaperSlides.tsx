import React from 'react';
import { SlideDefinition } from '../allSlides';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const WP_FOOTER = 'Công ty TNHH Công nghệ DSoft · VibeERP · Sách trắng (Whitepaper v1.0) · Cách tiếp cận Metadata cho doanh nghiệp Việt Nam 2026–2028';

/**
 * Whitepaper Slide 1: Cover
 */
export function VeWp01Cover() {
  return (
    <SlideFrameDark brand="vibeerp">
      <div className="flex flex-col items-center justify-center text-center px-14 -mt-4">
        <div className="mb-6 flex flex-col items-center">
          <span
            style={{
              fontSize: '17px',
              fontWeight: 700,
              color: '#56E0C4',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            Whitepaper · Phiên bản 1.0 · Giai đoạn 2026–2028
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
            fontSize: '46px',
            fontWeight: 800,
            color: '#FFFFFF',
            lineHeight: 1.18,
            maxWidth: '1020px',
          }}
        >
          Phần mềm quản trị nên theo kịp ai: doanh nghiệp hay nhà cung cấp?
        </h1>

        <p
          className="mt-5 max-w-3xl"
          style={{
            fontSize: '18px',
            color: '#34D5EB',
            fontWeight: 600,
            lineHeight: 1.5,
          }}
        >
          Sách trắng về cách tiếp cận metadata trong phần mềm quản trị doanh nghiệp Việt Nam, viết cho giai đoạn 2026–2028.
        </p>

        <div className="mt-10 grid grid-cols-3 gap-6">
          {[
            ['Luận điểm cốt lõi', 'Đặt định nghĩa nghiệp vụ vào dữ liệu cấu hình thay vì mã nguồn'],
            ['Hiện thực VibeERP', '87 đối tượng & 28 báo cáo trên 1 nền metadata · Studio + MCP'],
            ['Trung thực giới hạn', 'Đòi quản trị schema, kỷ luật đặt tên và thiết kế CSDL bài bản'],
          ].map(([title, desc]) => (
            <div
              key={title}
              className="rounded-xl p-5 text-left"
              style={{
                width: '305px',
                background: 'rgba(13, 25, 50, 0.82)',
                border: '1px solid rgba(56, 189, 248, 0.4)',
                borderTop: '5px solid #1AE5BE',
              }}
            >
              <div style={{ fontSize: '15px', fontWeight: 800, color: '#56E0C4' }}>{title}</div>
              <div style={{ fontSize: '13px', color: '#E2E8F0', marginTop: '6px', lineHeight: 1.45 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

/**
 * Whitepaper Slide 2: Tóm tắt điều hành
 */
export function VeWp02ExecutiveSummary() {
  const forces = [
    {
      num: '01',
      title: 'Nghiệp vụ đổi nhanh hơn chu kỳ phát hành',
      desc: 'Các doanh nghiệp SME Việt Nam mở chi nhánh, đổi chính sách giá và thêm chứng từ nhanh hơn nhịp ra bản mới của phần mềm đóng gói.',
      color: '#1D4ED8',
    },
    {
      num: '02',
      title: 'Chính sách kế toán đổi theo thông tư',
      desc: 'Áp lực chuyển đổi đồng thời giữa TT99/2025, TT133/2016, TT88/2021 và đọc dữ liệu lịch sử TT200/2014 từ đầu năm 2026.',
      color: '#0D9488',
    },
    {
      num: '03',
      title: 'Đội ngũ bắt đầu dùng AI Agent hằng ngày',
      desc: 'Các công cụ như Claude Code, Cursor, Antigravity có khả năng gọi hàm, sinh schema và thao tác dữ liệu qua giao thức MCP.',
      color: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Tóm tắt điều hành — Ba chuyển dịch đồng thời 2026–2028"
      subtitle="Đặt định nghĩa nghiệp vụ vào dữ liệu cấu hình để một thay đổi nhỏ không phải chờ một dự án lập trình"
      footerLeft={WP_FOOTER}
      footerRight="2 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-3 gap-6">
          {forces.map((f) => (
            <div
              key={f.num}
              className="rounded-2xl bg-white p-6 flex flex-col justify-between"
              style={{ border: '1px solid #CBD5E1', borderTop: `7px solid ${f.color}`, minHeight: '235px' }}
            >
              <div>
                <span className="font-mono text-sm font-extrabold" style={{ color: f.color }}>
                  XU HƯỚNG {f.num}
                </span>
                <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#0F172A', marginTop: '8px', lineHeight: 1.3 }}>
                  {f.title}
                </h3>
                <p style={{ fontSize: '13.8px', color: '#475569', marginTop: '10px', lineHeight: 1.5 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-5 mt-5">
          <div className="col-span-7 rounded-2xl p-5" style={{ backgroundColor: '#EFF6FF', border: '1px solid #60A5FA' }}>
            <div style={{ fontSize: '14px', fontWeight: 800, color: '#1E3A8A' }}>Hiện thực cụ thể tại VibeERP</div>
            <p style={{ fontSize: '13.5px', color: '#1E293B', marginTop: '5px', lineHeight: 1.48 }}>
              87 đối tượng nghiệp vụ và 28 báo cáo dựng trên cùng một cơ chế metadata, có Studio để người nghiệp vụ tự khai báo và MCP để AI Agent làm hộ.
            </p>
          </div>
          <div className="col-span-5 rounded-2xl p-5" style={{ backgroundColor: '#FFF7ED', border: '1px solid #FDBA74' }}>
            <div style={{ fontSize: '14px', fontWeight: 800, color: '#9A3412' }}>Giới hạn không miễn phí</div>
            <p style={{ fontSize: '13.5px', color: '#7C2D12', marginTop: '5px', lineHeight: 1.48 }}>
              Cách làm metadata đòi hỏi quản trị schema, kỷ luật đặt tên và không thay thế được thiết kế cơ sở dữ liệu cho bài toán hiệu năng.
            </p>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 3: 1. Khoảng cách giữa nhịp nghiệp vụ và nhịp phát hành
 */
export function VeWp03CadenceGap() {
  const traps = [
    {
      num: '01',
      title: 'Làm được, nhưng phải chờ xếp lịch',
      desc: 'Nhà cung cấp gom yêu cầu theo chu kỳ phát hành nhiều tháng; doanh nghiệp phải tạm dừng cải tiến nghiệp vụ để đợi.',
      color: '#1D4ED8',
    },
    {
      num: '02',
      title: 'Không làm được, nên chạy song song Excel',
      desc: 'Đội ngũ tự lập bảng tính ngoài hệ thống; dữ liệu lập tức tách khỏi quy trình gốc và mất kiểm soát phiên bản.',
      color: '#EA580C',
    },
    {
      num: '03',
      title: 'Làm được nhưng tốn một dự án riêng',
      desc: 'Chi phí đặt hàng tùy biến lớn hơn cả giá trị kinh tế của thay đổi nhỏ như thêm trường "mã dự án" hay sửa mẫu in.',
      color: '#DC2626',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="1. Khoảng cách giữa nhịp nghiệp vụ và nhịp phát hành"
      subtitle="Một doanh nghiệp 50 người thường có 3–5 phần mềm (kế toán, bán hàng, nhân sự, kho, Excel) — mọi thay đổi nhỏ rơi vào 3 bẫy"
      footerLeft={WP_FOOTER}
      footerRight="3 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-3 gap-6">
          {traps.map((t) => (
            <div
              key={t.num}
              className="rounded-2xl bg-white p-6 flex flex-col justify-between"
              style={{ border: '1px solid #CBD5E1', borderTop: `7px solid ${t.color}`, minHeight: '220px' }}
            >
              <div>
                <div className="font-mono text-xs font-extrabold" style={{ color: t.color }}>TÌNH HUỐNG {t.num}</div>
                <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#0F172A', marginTop: '8px', lineHeight: 1.3 }}>
                  {t.title}
                </h3>
                <p style={{ fontSize: '13.8px', color: '#475569', marginTop: '10px', lineHeight: 1.5 }}>{t.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl p-6 mt-5" style={{ backgroundColor: '#0F172A', color: '#FFFFFF' }}>
          <div style={{ fontSize: '13px', fontWeight: 800, color: '#56E0C4', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Gốc rễ chi phí thực sự
          </div>
          <p style={{ fontSize: '15px', color: '#E2E8F0', marginTop: '6px', lineHeight: 1.5 }}>
            Phần lớn yêu cầu rất nhỏ về kỹ thuật: thêm một trường <strong>"mã dự án"</strong> vào đơn hàng, đổi cách tính chiết khấu hay thêm mẫu in. Cái tốn kém nằm ở <strong>quy trình phát hành</strong> — vì mọi sửa đổi phải đi qua migration, giao diện, báo cáo, phân quyền và kiểm thử nên bị đối xử như một dự án.
          </p>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 4: 2. Vì sao phần mềm đóng gói chậm ở đúng chỗ này
 */
export function VeWp04WhyPackagedIsSlow() {
  return (
    <SlideFrameLight
      brand="vibeerp"
      title="2. Vì sao phần mềm đóng gói chậm: Bài toán số điểm chạm"
      subtitle="Chi phí thật của một thay đổi nhỏ nằm ở số điểm chạm phải sửa đồng bộ — Metadata đảo ngược hoàn toàn quan hệ này"
      footerLeft={WP_FOOTER}
      footerRight="4 / 10"
    >
      <div className="grid grid-cols-2 gap-7 h-full py-2">
        {/* Traditional */}
        <div className="rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #FCA5A5' }}>
          <div className="px-6 py-4 text-white" style={{ background: 'linear-gradient(90deg, #DC2626 0%, #EA580C 100%)' }}>
            <div style={{ fontSize: '12px', opacity: 0.9, fontWeight: 700 }}>KIẾN TRÚC ĐÓNG GÓI TRUYỀN THỐNG</div>
            <div style={{ fontSize: '19px', fontWeight: 800 }}>Nhiều điểm chạm phải sửa đồng bộ</div>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div className="space-y-3">
              {[
                '1. Bảng và cột trong cơ sở dữ liệu (viết migration)',
                '2. Màn hình form nhập liệu & bảng danh sách',
                '3. Nhánh xử lý logic & quy tắc trong mã nguồn',
                '4. Truy vấn báo cáo & mẫu biểu in',
                '5. Ma trận phân quyền & kiểm thử hồi quy toàn bộ',
              ].map((step) => (
                <div
                  key={step}
                  className="rounded-xl px-4 py-2.5 font-semibold text-[#7F1D1D]"
                  style={{ backgroundColor: '#FEF2F2', border: '1px solid #FECACA', fontSize: '13.5px' }}
                >
                  {step}
                </div>
              ))}
            </div>
            <p className="mt-4 text-[13.2px] text-[#991B1B] font-semibold">
              Càng nhiều điểm chạm → càng nhiều rủi ro lệch đồng bộ → càng buộc phải quản lý như một dự án tốn kém.
            </p>
          </div>
        </div>

        {/* Metadata */}
        <div className="rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #4ADE80' }}>
          <div className="px-6 py-4 text-white" style={{ background: 'linear-gradient(90deg, #0D9488 0%, #0284C7 100%)' }}>
            <div style={{ fontSize: '12px', opacity: 0.9, fontWeight: 700 }}>KIẾN TRÚC METADATA-DRIVEN (VIBEERP)</div>
            <div style={{ fontSize: '19px', fontWeight: 800 }}>Một bản định nghĩa · Một điểm chạm</div>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div className="rounded-xl p-4 text-center" style={{ backgroundColor: '#0F172A', color: '#56E0C4' }}>
              <div className="font-mono text-xs font-bold text-sky-300">NGUỒN SỰ THẬT DUY NHẤT</div>
              <div className="text-base font-extrabold mt-1">JSON Schema (Định nghĩa đối tượng nghiệp vụ)</div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 my-3">
              {[
                'Bảng & cột DDL (PG / SQLite)',
                'Màn hình danh sách & chi tiết',
                'REST API CRUD có whitelist',
                'Quy tắc & công thức expr-lang',
                'Phân quyền theo trường & nút',
                'Tool MCP tự sinh cho AI Agent',
              ].map((gen) => (
                <div
                  key={gen}
                  className="rounded-lg px-3 py-2 font-semibold text-[#065F46]"
                  style={{ backgroundColor: '#ECFDF5', border: '1px solid #A7F3D0', fontSize: '12.6px' }}
                >
                  ✓ {gen}
                </div>
              ))}
            </div>

            <p className="text-[13.2px] text-[#0F766E] font-semibold">
              Thay đổi rẻ đi đến mức có thể dựng nháp cho 3 người dùng thử trong một buổi rồi sửa hoặc bỏ ngay.
            </p>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 5: 3. Metadata trong thực tế vận hành (6 việc + Kế thừa 3 lớp base)
 */
export function VeWp05MetadataInPractice() {
  const actions = [
    ['Tạo bảng và cột', 'Migrator tự sinh DDL, chạy tương thích đồng thời PostgreSQL và SQLite'],
    ['Mở API CRUD', 'Query Builder dựng truy vấn có whitelist bảng/cột; tham số hóa toàn bộ giá trị lọc'],
    ['Dựng màn hình', 'Frontend đọc /api/v1/metadata để render danh sách, chi tiết và subgrid cha-con'],
    ['Chạy quy tắc', 'Rules Evaluator chạy biểu thức trên công thức tính toán và điều kiện hiển thị'],
    ['Ghi kiểm toán', 'Mỗi lần cập nhật tự động ghi chênh lệch trước/sau vào sys_audit_logs'],
    ['Cấp tool cho AI', 'MCP Server tự sinh tool từ schema và kiểm tra quyền chặt theo người dùng'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="3. Metadata trong thực tế vận hành — Không chỉ là khẩu hiệu"
      subtitle="Từ một file JSON Schema duy nhất, VibeERP tự động vận hành đồng bộ 6 cơ chế và giữ nhất quán nhiều kênh dùng"
      footerLeft={WP_FOOTER}
      footerRight="5 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-5 py-2.5 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '13.5px' }}
          >
            <div className="col-span-3">6 việc hệ thống tự làm</div>
            <div className="col-span-9">Cơ chế thực thi từ JSON Schema</div>
          </div>
          <div className="divide-y divide-slate-200">
            {actions.map(([k, v], i) => (
              <div
                key={k}
                className="grid grid-cols-12 px-5 py-2.5 items-center"
                style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
              >
                <div className="col-span-3 font-extrabold text-[#1E3A8A]" style={{ fontSize: '13.2px' }}>{k}</div>
                <div className="col-span-9 text-[#334155]" style={{ fontSize: '13px' }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5 mt-4">
          <div className="rounded-xl p-4" style={{ backgroundColor: '#EFF6FF', border: '1px solid #93C5FD' }}>
            <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#1E3A8A' }}>
              3.1 Kế thừa 3 lớp Base · Không persist trường lớp cha
            </div>
            <p style={{ fontSize: '12.6px', color: '#334155', marginTop: '4px', lineHeight: 1.45 }}>
              Mọi đối tượng kế thừa từ <span className="font-mono font-bold">BaseObject</span>, <span className="font-mono font-bold">AuditedBaseObject</span>, <span className="font-mono font-bold">BaseDocument</span>. Trường lớp cha phân giải lúc chạy để tránh lệch hai nguồn sự thật.
            </p>
          </div>
          <div className="rounded-xl p-4" style={{ backgroundColor: '#F0FDF4', border: '1px solid #86EFAC' }}>
            <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#166534' }}>
              3.2 Một định nghĩa, năm nơi dùng nhất quán
            </div>
            <p style={{ fontSize: '12.6px', color: '#14532D', marginTop: '4px', lineHeight: 1.45 }}>
              Cùng một schema phục vụ giao diện web, API ngoài, báo cáo, phân quyền theo trường và tool AI — giải quyết bài toán nhất quán chứ không chỉ tốc độ.
            </p>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 6: 4. 2026: Áp lực từ chính sách kế toán
 */
export function VeWp06Accounting2026() {
  const regimes = [
    ['TT99/2025', '215 tài khoản', 'B01 · 38 chỉ tiêu', 'Áp dụng cho doanh nghiệp từ đầu năm 2026', '#1D4ED8'],
    ['TT133/2016', '121 tài khoản', 'B01-DNN · 27 chỉ tiêu', 'Áp dụng cho doanh nghiệp nhỏ và vừa (SME)', '#0284C7'],
    ['TT88/2021', 'Sổ S1–S7', 'Không công nợ / VAT khấu trừ', 'Hộ kinh doanh — hóa đơn mua cộng thẳng chi phí', '#0D9488'],
    ['TT200/2014', 'Lưu trữ lịch sử', 'Đọc đối chiếu dữ liệu cũ', 'Giữ nguyên khả năng tra cứu số liệu các năm trước', '#475569'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="4. Năm 2026: Áp lực từ sự thay đổi chính sách kế toán"
      subtitle="Thay vì viết lại mã nguồn khi đổi thông tư, Metadata biến chế độ kế toán thành tham số dữ liệu có ngày hiệu lực"
      footerLeft={WP_FOOTER}
      footerRight="6 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-2 gap-4">
          {regimes.map(([code, acc, b01, desc, color]) => (
            <div
              key={code}
              className="rounded-2xl bg-white p-5 flex flex-col justify-between"
              style={{ border: '1px solid #CBD5E1', borderTop: `6px solid ${color}`, minHeight: '158px' }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-lg font-extrabold" style={{ color }}>{code}</span>
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-slate-100 text-slate-700">{acc}</span>
                </div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A', marginTop: '8px' }}>{b01}</div>
                <p style={{ fontSize: '13px', color: '#475569', marginTop: '4px', lineHeight: 1.42 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="rounded-2xl p-5 mt-4 flex items-start gap-5"
          style={{ backgroundColor: '#EFF6FF', border: '1px solid #60A5FA' }}
        >
          <div className="px-3.5 py-2 rounded-xl bg-[#1E3A8A] text-white text-xs font-extrabold shrink-0">
            QUAN ĐIỂM THỰC TẾ
          </div>
          <p style={{ fontSize: '13.6px', color: '#1E293B', lineHeight: 1.5 }}>
            Đổi chế độ kế toán trở thành <strong>thêm một dòng dữ liệu có ngày hiệu lực</strong> thay vì một dự án chuyển đổi mã nguồn. Dù vậy, chứng từ cũ vẫn cần đối soát, số dư vẫn phải chuyển và người hành nghề kế toán vẫn phải kiểm tra — phần mềm chỉ đảm bảo phần cấu hình không trở thành nút thắt.
          </p>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 7: 5. AI Agent như kênh triển khai thứ hai
 */
export function VeWp07AiAgentChannel() {
  const guardrails = [
    {
      num: '01',
      title: 'Chạy dưới đúng khóa của người gọi',
      desc: 'Nhân viên bán hàng hỏi doanh số chỉ thấy số trong phạm vi quyền của mình, không thấy toàn công ty. Quản trị viên thu hồi khóa là cắt quyền ngay.',
      color: '#1D4ED8',
    },
    {
      num: '02',
      title: 'AI dựng đối tượng, con người chốt nghiệp vụ',
      desc: 'AI có thể tạo schema rất nhanh nhưng không thể tự quyết định thời điểm ghi nhận doanh thu của doanh nghiệp — quyết định đó vẫn thuộc về kế toán trưởng.',
      color: '#0D9488',
    },
    {
      num: '03',
      title: 'Không có đường tắt ngoài API & kiểm toán',
      desc: 'Mọi thay đổi schema dù làm qua AI Agent hay qua Studio web đều đi qua đúng cùng một API và ghi vết đầy đủ vào bảng kiểm toán.',
      color: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="5. AI Agent qua MCP như kênh triển khai thứ hai"
      subtitle="Khác với chatbot chỉ hỏi-đáp, Claude Code / Cursor / Antigravity gọi thẳng tool sinh từ schema để dựng nghiệp vụ"
      footerLeft={WP_FOOTER}
      footerRight="7 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div
          className="rounded-2xl p-5 text-white flex items-center justify-between gap-6"
          style={{ background: 'linear-gradient(90deg, #0F172A 0%, #1E3A8A 100%)' }}
        >
          <div className="flex-1">
            <div className="text-xs font-mono font-bold text-emerald-400 uppercase">Ví dụ thao tác bằng tiếng Việt qua MCP</div>
            <div style={{ fontSize: '15.5px', fontWeight: 700, marginTop: '6px', lineHeight: 1.45 }}>
              &ldquo;Tạo đối tượng Hợp đồng thuê mặt bằng gồm các trường này, liên kết quan hệ với khách hàng và lịch thu tiền định kỳ.&rdquo;
            </div>
          </div>
          <div className="rounded-xl px-4 py-3 text-center shrink-0" style={{ backgroundColor: 'rgba(26, 229, 190, 0.15)', border: '1px solid #1AE5BE' }}>
            <div className="text-xs font-bold text-emerald-300">Giá trị thực</div>
            <div className="text-xs text-slate-200 mt-1 max-w-[230px]">Người nghiệp vụ không cần học cú pháp schema · Kỹ thuật không phải làm phiên dịch</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-5 mt-5 flex-1">
          {guardrails.map((g) => (
            <div
              key={g.num}
              className="rounded-2xl bg-white p-5 flex flex-col justify-between"
              style={{ border: '1px solid #CBD5E1', borderTop: `6px solid ${g.color}` }}
            >
              <div>
                <div className="font-mono text-xs font-extrabold" style={{ color: g.color }}>
                  NGUYÊN TẮC CHỐNG THỔI PHỒNG {g.num}
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0F172A', marginTop: '8px', lineHeight: 1.3 }}>
                  {g.title}
                </h3>
                <p style={{ fontSize: '13.4px', color: '#475569', marginTop: '8px', lineHeight: 1.48 }}>{g.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 8: 6. Đo bằng gì sau 12 tuần
 */
export function VeWp08Metrics12Weeks() {
  const metrics = [
    ['Thời gian từ yêu cầu → màn hình dùng được', 'Ghi ngày phát sinh yêu cầu và ngày người dùng nhập bản ghi đầu tiên', 'Giảm rõ so với cách làm cũ, mức giảm tùy độ phức tạp'],
    ['Số báo cáo còn phải ghép tay Excel', 'Đếm tổng số file báo cáo tổng hợp ở đầu kỳ và cuối kỳ 12 tuần', 'Giảm thực chất, không nhất thiết ép về 0 bằng mọi giá'],
    ['Thời gian khóa sổ tháng', 'Ghi nhận ngày bắt đầu tổng hợp và ngày chính thức chốt sổ tháng', 'Ngắn lại rõ rệt chủ yếu nhờ loại bỏ bước ghép số thủ công'],
    ['Số lần sửa dữ liệu sau khóa sổ', 'Đếm trực tiếp từ bản ghi nhật ký kiểm toán hệ thống', 'Giảm dần nhờ minh bạch hóa ai đã sửa dữ liệu gì'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="6. Đo bằng gì sau 12 tuần chạy thử?"
      subtitle="Không có benchmark chung nào đúng với mọi doanh nghiệp — cách đánh giá trung thực nhất là đo 4 chỉ số trên dữ liệu thật"
      footerLeft={WP_FOOTER}
      footerRight="8 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-5 py-3 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0D9488 100%)', fontSize: '13.8px' }}
          >
            <div className="col-span-4">Chỉ số đo lường</div>
            <div className="col-span-4">Cách đo đơn giản (không cần tool riêng)</div>
            <div className="col-span-4">Kỳ vọng hợp lý</div>
          </div>
          <div className="divide-y divide-slate-200">
            {metrics.map(([kpi, how, exp], i) => (
              <div
                key={kpi}
                className="grid grid-cols-12 px-5 py-4 items-center"
                style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
              >
                <div className="col-span-4 font-extrabold text-[#1E3A8A] pr-3" style={{ fontSize: '13.8px' }}>{kpi}</div>
                <div className="col-span-4 text-[#334155] pr-3" style={{ fontSize: '13.2px', lineHeight: 1.42 }}>{how}</div>
                <div className="col-span-4 font-semibold text-[#0F766E]" style={{ fontSize: '13.2px', lineHeight: 1.42 }}>{exp}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="rounded-xl px-6 py-4 mt-4"
          style={{ backgroundColor: '#FEF2F2', border: '1px solid #FCA5A5' }}
        >
          <span style={{ fontSize: '13.8px', fontWeight: 800, color: '#991B1B' }}>Cảnh báo tránh KPI hình thức: </span>
          <span style={{ fontSize: '13.6px', color: '#7F1D1D' }}>
            Đừng đặt mục tiêu khẩu hiệu kiểu &ldquo;giảm 50% thời gian&rdquo; — mục tiêu đó không thể kiểm chứng khách quan và chỉ tạo áp lực báo cáo sai lệch.
          </span>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 9: 7. Bốn rủi ro của chính cách làm Metadata
 */
export function VeWp09FourRisks() {
  const risks = [
    {
      num: '01',
      title: 'Schema loạn nếu thiếu kỷ luật',
      desc: 'Ai cũng tạo được đối tượng đồng nghĩa ai cũng có thể tạo đối tượng trùng tên, sai kiểu dữ liệu hoặc thiếu quan hệ. Bắt buộc cần quy ước đặt tên, người duyệt schema và rà soát định kỳ — Studio không thay thế quản trị dữ liệu.',
      color: '#DC2626',
    },
    {
      num: '02',
      title: 'Hiệu năng không tự nhiên mà có',
      desc: 'Khai báo bảng dễ dàng vẫn có thể thiếu chỉ mục (index) hoặc quan hệ sai chuẩn. Metadata giúp dựng nhanh nhưng không làm truy vấn tự nhanh; với bảng dữ liệu lớn vẫn cần người am hiểu thiết kế cơ sở dữ liệu.',
      color: '#EA580C',
    },
    {
      num: '03',
      title: 'Rủi ro khóa nhà cung cấp ở lớp quy tắc',
      desc: 'Dù VibeERP lưu schema dạng JSON trong repo và xuất ra file được, nhưng phần biểu thức quy tắc nghiệp vụ và mẫu in kéo thả vẫn gắn liền với cú pháp của nền tảng.',
      color: '#D97706',
    },
    {
      num: '04',
      title: 'Kỳ vọng sai về năng lực tạo quy trình',
      desc: 'Metadata không biến một doanh nghiệp chưa có quy trình thành có quy trình — nó chỉ làm việc hiện thực hóa quy trình rẻ hơn. Đầu vào là quy trình mơ hồ thì đầu ra chỉ là phần mềm mơ hồ nhanh hơn.',
      color: '#7C3AED',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="7. Bốn rủi ro thực tế của cách tiếp cận Metadata"
      subtitle="Một sách trắng chỉ nói ưu điểm là tài liệu bán hàng — bốn rủi ro sau là thật và doanh nghiệp cần chủ động quản trị"
      footerLeft={WP_FOOTER}
      footerRight="9 / 10"
    >
      <div className="grid grid-cols-2 gap-5 h-full py-1">
        {risks.map((r) => (
          <div
            key={r.num}
            className="rounded-2xl bg-white p-6 flex flex-col justify-between"
            style={{ border: '1px solid #CBD5E1', borderLeft: `7px solid ${r.color}` }}
          >
            <div>
              <div className="flex items-center justify-between">
                <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#0F172A' }}>{r.title}</h3>
                <span className="font-mono text-sm font-extrabold" style={{ color: r.color }}>{r.num}</span>
              </div>
              <p style={{ fontSize: '13.8px', color: '#475569', marginTop: '10px', lineHeight: 1.52 }}>{r.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 10: 8. Kết luận & Phụ lục nguồn số liệu
 */
export function VeWp10ConclusionAndSources() {
  const takeaways = [
    'Đặt định nghĩa nghiệp vụ ở nơi người nghiệp vụ sửa được, vì đó chính là nơi thay đổi phát sinh.',
    'Cách làm metadata chỉ đáng tin khi đi kèm quản trị schema, nhật ký kiểm toán và phân quyền chặt.',
    'AI Agent rút ngắn khoảng cách giữa người mô tả và hệ thống — không thay thế người ra quyết định.',
  ];

  const sources = [
    ['87 đối tượng, 28 báo cáo', 'Đếm *.schema.json (trừ 3 base) & *.report.json'],
    ['215 / 121 TK · 38 / 27 chỉ tiêu', 'docs/template-khoi-tao-erp.md'],
    ['3 lớp base & không persist', 'erp/schemas/base/*.schema.json · huong-dan-xay-module.md'],
    ['Migrator, Query, Rules, Audit, MCP', 'erp/backend/internal/{migrator,query,rules,engine,mcp}'],
    ['Bảng gói và giá niêm yết', 'platform/migrations/0003_plans_billing_sepay.sql · 0004'],
  ];

  return (
    <SlideFrameDark brand="vibeerp">
      <div className="px-14 py-4 grid grid-cols-12 gap-8 items-center h-full">
        <div className="col-span-6">
          <span style={{ fontSize: '14.5px', fontWeight: 700, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            8. Kết luận &amp; Khuyến nghị kiểm chứng
          </span>
          <h1 className="mt-2" style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '36px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.2 }}>
            Chạy thử 12 tuần trên một nghiệp vụ hẹp — trung thực hơn mọi bản demo
          </h1>

          <div className="mt-6 space-y-3.5">
            {takeaways.map((t, i) => (
              <div
                key={t}
                className="rounded-xl p-4 flex items-start gap-3.5"
                style={{ backgroundColor: 'rgba(26, 46, 86, 0.84)', borderLeft: '5px solid #1AE5BE' }}
              >
                <span className="font-mono text-sm font-extrabold text-emerald-400">0{i + 1}</span>
                <span style={{ fontSize: '13.8px', color: '#E2E8F0', lineHeight: 1.45 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-6">
          <div
            className="rounded-2xl overflow-hidden"
            style={{ backgroundColor: 'rgba(13, 25, 50, 0.88)', border: '1px solid rgba(56, 189, 248, 0.42)' }}
          >
            <div className="px-5 py-3 font-extrabold text-sm text-sky-300 border-b border-slate-700/80">
              Phụ lục: Nguồn truy xuất số liệu trực tiếp trong mã nguồn
            </div>
            <div className="divide-y divide-slate-800">
              {sources.map(([metric, src]) => (
                <div key={metric} className="px-5 py-3">
                  <div style={{ fontSize: '13.2px', fontWeight: 800, color: '#FFFFFF' }}>{metric}</div>
                  <div className="font-mono text-[11.5px] text-emerald-300 mt-0.5">{src}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideFrameDark>
  );
}

export const VIBEERP_WHITEPAPER_SECTIONS = [
  { id: 'cover', label: 'Mở đầu & Tóm tắt', startSlide: 1 },
  { id: 'problem', label: 'Nhịp đổi & Đóng gói', startSlide: 3 },
  { id: 'metadata', label: 'Metadata & Kế toán 2026', startSlide: 5 },
  { id: 'ai-kpi', label: 'AI MCP & 4 Chỉ số', startSlide: 7 },
  { id: 'risks', label: '4 Rủi ro & Kết luận', startSlide: 9 },
];

export const VIBEERP_WHITEPAPER_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Trang bìa', shortTitle: 'Bìa — Sách trắng VibeERP 2026–2028', theme: 'dark', component: VeWp01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Tóm tắt', shortTitle: 'Tóm tắt điều hành — 3 chuyển dịch', theme: 'light', component: VeWp02ExecutiveSummary },
  { pageNumber: 3, section: 'overview', sectionLabel: 'Vấn đề', shortTitle: '1. Khoảng cách nhịp nghiệp vụ & phát hành', theme: 'light', component: VeWp03CadenceGap },
  { pageNumber: 4, section: 'architecture', sectionLabel: 'Phân tích', shortTitle: '2. Vì sao phần mềm đóng gói chậm', theme: 'light', component: VeWp04WhyPackagedIsSlow },
  { pageNumber: 5, section: 'architecture', sectionLabel: 'Metadata', shortTitle: '3. Metadata vận hành & Kế thừa 3 lớp base', theme: 'light', component: VeWp05MetadataInPractice },
  { pageNumber: 6, section: 'architecture', sectionLabel: 'Kế toán 2026', shortTitle: '4. 2026: Áp lực chính sách kế toán', theme: 'light', component: VeWp06Accounting2026 },
  { pageNumber: 7, section: 'security', sectionLabel: 'AI MCP', shortTitle: '5. AI Agent như kênh triển khai thứ hai', theme: 'light', component: VeWp07AiAgentChannel },
  { pageNumber: 8, section: 'results', sectionLabel: 'Đo lường', shortTitle: '6. Bốn chỉ số đo sau 12 tuần', theme: 'light', component: VeWp08Metrics12Weeks },
  { pageNumber: 9, section: 'results', sectionLabel: 'Rủi ro', shortTitle: '7. Bốn rủi ro thực tế của Metadata', theme: 'light', component: VeWp09FourRisks },
  { pageNumber: 10, section: 'results', sectionLabel: 'Kết luận', shortTitle: '8. Kết luận & Phụ lục nguồn số liệu', theme: 'dark', component: VeWp10ConclusionAndSources },
];
