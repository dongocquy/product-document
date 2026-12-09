import React from 'react';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

/**
 * VibeERP Slide 1: Cover
 */
export function VeSlide01Cover() {
  return (
    <SlideFrameDark brand="vibeerp">
      <div className="flex flex-col items-center justify-center text-center px-12 -mt-6">
        <div className="mb-8 flex flex-col items-center">
          <span
            style={{
              fontSize: '18px',
              fontWeight: 500,
              color: '#56E0C4',
              letterSpacing: '0.08em',
            }}
          >
            Bộ slide giới thiệu sản phẩm · Dựng từ mã nguồn v1.0.8
          </span>
          <div
            style={{
              width: '320px',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, #38BDF8, transparent)',
              marginTop: '10px',
              opacity: 0.7,
            }}
          />
        </div>

        <h1
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '64px',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.08em',
            lineHeight: 1.08,
          }}
        >
          VibeERP
        </h1>

        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '36px',
            fontWeight: 800,
            letterSpacing: '0.02em',
            lineHeight: 1.28,
            marginTop: '12px',
            maxWidth: '980px',
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 48%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          PHẦN MỀM QUẢN TRỊ DỰNG THEO QUY TRÌNH RIÊNG CỦA TỪNG DOANH NGHIỆP
        </h2>

        <div
          className="mt-7 space-y-1"
          style={{
            fontSize: '18px',
            color: '#CBD5E1',
            letterSpacing: '0.03em',
            lineHeight: 1.5,
          }}
        >
          <p>Khai báo JSON · Kế toán chuẩn Việt Nam · Trợ lý AI phân quyền · Cloud &amp; On-Premise</p>
        </div>

        <div className="mt-11 grid grid-cols-3 gap-12">
          <VeCoverFeatureCard
            label="5 Phân hệ · 87 Đối tượng"
            icon={
              <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
                <rect x="8" y="10" width="13" height="12" rx="2.5" stroke="#6EE7B7" strokeWidth="2" />
                <rect x="27" y="10" width="13" height="12" rx="2.5" stroke="#6EE7B7" strokeWidth="2" />
                <rect x="8" y="27" width="13" height="12" rx="2.5" stroke="#6EE7B7" strokeWidth="2" />
                <rect x="27" y="27" width="13" height="12" rx="2.5" stroke="#6EE7B7" strokeWidth="2" />
              </svg>
            }
          />
          <VeCoverFeatureCard
            label="TT99 · TT133 · TT88"
            icon={
              <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
                <rect x="11" y="8" width="26" height="32" rx="3" stroke="#6EE7B7" strokeWidth="2" />
                <path
                  d="M17 17h14M17 24h14M17 31h9"
                  stroke="#6EE7B7"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            }
          />
          <VeCoverFeatureCard
            label="AI Đúng Quyền"
            icon={
              <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
                <path
                  d="M24 8 11 14v10c0 8.5 5.4 15.2 13 17.5 7.6-2.3 13-9 13-17.5V14L24 8Z"
                  stroke="#6EE7B7"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="m18.5 24.2 3.8 3.8 7.5-8"
                  stroke="#6EE7B7"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
          />
        </div>
      </div>
    </SlideFrameDark>
  );
}

function VeCoverFeatureCard({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <div
      className="relative rounded-xl overflow-hidden flex flex-col items-center justify-center px-3"
      style={{
        width: '215px',
        height: '112px',
        background: 'rgba(13, 25, 50, 0.72)',
        border: '1px solid rgba(56, 189, 248, 0.45)',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
      }}
    >
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: '8px',
          background: 'linear-gradient(90deg, #34D399 0%, #38BDF8 50%, #3B82F6 100%)',
        }}
      />
      <div className="mt-2">{icon}</div>
      <span
        style={{
          marginTop: '6px',
          fontSize: '13.5px',
          fontWeight: 600,
          color: '#E2E8F0',
          letterSpacing: '0.01em',
        }}
      >
        {label}
      </span>
    </div>
  );
}

/**
 * VibeERP Slide 2: Phần mềm đóng gói không hỏng, chỉ luôn chậm hơn nghiệp vụ
 */
export function VeSlide02Problem() {
  const problems = [
    {
      num: '01',
      title: 'Nhịp đổi bị lệch pha',
      headline: 'Quy trình đổi trước, phần mềm đổi sau vài tháng',
      desc: 'Doanh nghiệp vận hành thay đổi liên tục theo thị trường, nhưng phải chờ chu kỳ phát hành phiên bản mới của nhà cung cấp.',
      headerGradient: 'linear-gradient(90deg, #0284C7 0%, #091D4A 100%)',
      borderColor: '#3B82F6',
      dotColor: '#2563EB',
    },
    {
      num: '02',
      title: 'Chi phí tùy biến nặng nề',
      headline: 'Thêm một trường hay một báo cáo cũng thành dự án riêng',
      desc: 'Yêu cầu chỉnh sửa nhỏ cũng cần đặt hàng lập trình, kiểm thử và triển khai riêng gây tốn thời gian lẫn ngân sách.',
      headerGradient: 'linear-gradient(90deg, #0D9488 0%, #22C55E 100%)',
      borderColor: '#4ADE80',
      dotColor: '#16A34A',
    },
    {
      num: '03',
      title: 'Dữ liệu phân mảnh',
      headline: 'Mỗi phân hệ một phần mềm, số liệu phải ghép tay bằng Excel',
      desc: 'Bán hàng, kho, nhân sự và kế toán tách rời khiến đội ngũ phải xuất nhiều bảng tính rồi tổng hợp thủ công mỗi kỳ.',
      headerGradient: 'linear-gradient(90deg, #F59E0B 0%, #EA580C 100%)',
      borderColor: '#FB923C',
      dotColor: '#EA580C',
    },
    {
      num: '04',
      title: 'Độ trễ ra quyết định',
      headline: 'Báo cáo tháng lên muộn, quyết định dựa trên số cũ',
      desc: 'Chờ đối chiếu thủ công làm chậm tiến độ chốt số cuối tháng; ban lãnh đạo khó nắm tức thời bức tranh vận hành.',
      headerGradient: 'linear-gradient(90deg, #E11D48 0%, #F97316 100%)',
      borderColor: '#FCA5A5',
      dotColor: '#DC2626',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Phần mềm đóng gói không hỏng, chỉ luôn chậm hơn nghiệp vụ"
      subtitle="Bốn điểm nghẽn phổ biến khi tốc độ thay đổi của doanh nghiệp nhanh hơn phần mềm đang dùng"
      footerRight="2 / 15"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-2 gap-6">
          {problems.map((p) => (
            <div
              key={p.num}
              className="rounded-2xl bg-white overflow-hidden flex flex-col"
              style={{
                border: `1px solid ${p.borderColor}`,
                boxShadow: '0 6px 18px rgba(15, 23, 42, 0.05)',
              }}
            >
              <div
                className="px-6 py-3.5 text-white flex items-center justify-between"
                style={{ background: p.headerGradient }}
              >
                <span style={{ fontSize: '16px', fontWeight: 800, letterSpacing: '0.02em' }}>
                  {p.title}
                </span>
                <span
                  className="font-mono tabular-nums"
                  style={{ fontSize: '18px', fontWeight: 800, opacity: 0.9 }}
                >
                  {p.num}
                </span>
              </div>
              <div className="px-6 py-5 flex-1 flex flex-col justify-between">
                <div className="flex items-start gap-3">
                  <span
                    className="shrink-0 mt-2"
                    style={{
                      width: '8px',
                      height: '8px',
                      backgroundColor: p.dotColor,
                      display: 'inline-block',
                    }}
                  />
                  <h3 style={{ fontSize: '17.5px', fontWeight: 800, color: '#0F172A', lineHeight: 1.35 }}>
                    {p.headline}
                  </h3>
                </div>
                <p style={{ fontSize: '14px', color: '#475569', marginTop: '10px', lineHeight: 1.48, paddingLeft: '20px' }}>
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="text-center pt-3"
          style={{ fontSize: '15.5px', color: '#B43B24', fontWeight: 600 }}
        >
          Vấn đề không nằm ở phần mềm cũ kém — mà ở khoảng cách giữa nhịp đổi nghiệp vụ và chu kỳ phát hành.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * VibeERP Slide 3: Đối tượng nghiệp vụ khai báo bằng JSON, hệ thống tự dựng bảng và màn hình
 */
export function VeSlide03JsonMetadata() {
  const bullets = [
    {
      num: '01',
      title: 'Khai báo một lần duy nhất',
      desc: 'Một file JSON mô tả đầy đủ trường dữ liệu, quan hệ liên kết, quy tắc nghiệp vụ và hành động.',
      color: '#1D4ED8',
    },
    {
      num: '02',
      title: 'Database tự động cập nhật',
      desc: 'Hệ thống tự tạo bảng và bổ sung cột mới trong cơ sở dữ liệu ngay lúc khởi động.',
      color: '#0D9488',
    },
    {
      num: '03',
      title: 'Tự sinh toàn bộ giao diện',
      desc: 'Màn hình danh sách, biểu mẫu chi tiết và bảng con (subgrid) được sinh tự động từ metadata.',
      color: '#0284C7',
    },
    {
      num: '04',
      title: 'Sửa trực tiếp trên web, nạp lại ngay',
      desc: 'Quản trị viên chỉnh khai báo trên trình duyệt, bấm lưu là hệ thống nạp lại cấu hình mà không chờ bản phát hành.',
      color: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Đối tượng nghiệp vụ khai báo bằng JSON, hệ thống tự dựng bảng và màn hình"
      subtitle="Kiến trúc Metadata-Driven — Thêm trường, đổi quy trình ngay trong vài phút thay vì chờ dự án mới"
      footerRight="3 / 15"
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        {/* Left: Authentic JSON Schema → Auto UI/DB Visual */}
        <div className="col-span-6 flex flex-col gap-3.5">
          <div
            className="rounded-2xl bg-slate-950 text-slate-100 p-5 font-mono text-[12.5px] leading-relaxed"
            style={{
              border: '1px solid #334155',
              boxShadow: '0 14px 32px -8px rgba(15, 23, 42, 0.22)',
            }}
          >
            <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2 mb-3">
              <span>schemas/phieu_chi.json</span>
              <span className="text-emerald-400">Hot Reload · Metadata</span>
            </div>
            <pre className="text-sky-200 whitespace-pre-wrap">{`{
  "name": "phieu_chi",
  "extends": "BaseVoucher",
  "fields": [
    { "name": "doi_tuong_id", "type": "ref", "target": "doi_tuong" },
    { "name": "so_tien", "type": "decimal", "required": true },
    { "name": "ly_do_chi", "type": "text" }
  ],
  "subgrids": ["phieu_chi_chi_tiet"],
  "rules": ["tong_no == tong_co"],
  "actions": ["ghi_so", "bo_ghi_so", "in_phieu"]
}`}</pre>
          </div>

          {/* 3 Auto-Generated Outputs */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Bảng & Cột DB', sub: 'Tự đồng bộ khi chạy' },
              { label: 'Danh sách · Chi tiết', sub: 'Kèm subgrid & nút bấm' },
              { label: 'API & AI Tools', sub: 'Sẵn sàng ngay sau lưu' },
            ].map((o) => (
              <div
                key={o.label}
                className="rounded-xl bg-white px-3.5 py-3 text-center"
                style={{ border: '1px solid #93C5FD' }}
              >
                <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#1E3A8A' }}>{o.label}</div>
                <div style={{ fontSize: '11.5px', color: '#64748B', marginTop: '3px' }}>{o.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: 4 Structured Takeaways */}
        <div className="col-span-6 space-y-3.5">
          {bullets.map((b) => (
            <div
              key={b.num}
              className="rounded-2xl bg-white px-5 py-4 flex items-start gap-4"
              style={{
                border: '1px solid #CBD5E1',
                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)',
              }}
            >
              <div
                className="w-10 h-10 rounded-xl text-white font-mono font-extrabold text-sm flex items-center justify-center shrink-0 mt-0.5"
                style={{ backgroundColor: b.color }}
              >
                {b.num}
              </div>
              <div className="min-w-0">
                <h3 style={{ fontSize: '16.5px', fontWeight: 800, color: '#0F172A', lineHeight: 1.25 }}>
                  {b.title}
                </h3>
                <p style={{ fontSize: '14px', color: '#475569', marginTop: '4px', lineHeight: 1.42 }}>
                  {b.desc}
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
 * VibeERP Slide 4: Kế thừa schema giống lập trình hướng đối tượng, sửa một chỗ áp cho mọi chứng từ
 */
export function VeSlide04SchemaInheritance() {
  const layers = [
    {
      num: '01',
      title: 'LỚP GỐC (BASE ENTITY)',
      desc: 'Giữ khóa chính (ID) và trường chống ghi đè phiên bản (optimistic concurrency) dùng chung toàn hệ thống.',
      sleeveBg: '#12265E',
      titleColor: '#12265E',
      tagBg: '#12265E',
      tags: ['Khóa chính chuẩn hóa', 'Chống ghi đè phiên bản'],
    },
    {
      num: '02',
      title: 'LỚP KIỂM TOÁN (AUDITABLE)',
      desc: 'Tự động bổ sung người tạo, thời điểm tạo/sửa và nhật ký thay đổi chi tiết cho mọi đối tượng kế thừa.',
      sleeveBg: '#3D64A3',
      titleColor: '#1E3A8A',
      tagBg: '#3D64A3',
      tags: ['Người tạo · Thời điểm', 'Nhật ký thay đổi tự động'],
    },
    {
      num: '03',
      title: 'LỚP CHỨNG TỪ (VOUCHER BASE)',
      desc: 'Làm gốc cho phiếu thu, phiếu chi, hóa đơn mua bán và mọi chứng từ kế toán: số chứng từ, ngày, trạng thái ghi sổ.',
      sleeveBg: '#0EA5E9',
      titleColor: '#0284C7',
      tagBg: '#0EA5E9',
      tags: ['Phiếu thu · Phiếu chi', 'Hóa đơn · Chứng từ chung'],
    },
    {
      num: '04',
      title: 'ĐỐI TƯỢNG CON (CLEAN CHILD JSON)',
      desc: 'Trường kế thừa không ghi lặp lại vào file con — sửa một chỗ ở lớp gốc, hàng trăm đối tượng con nhận theo đồng nhất.',
      sleeveBg: '#0D9488',
      titleColor: '#0F766E',
      tagBg: '#0D9488',
      tags: ['File khai báo gọn sạch', 'Không lệch chuẩn dữ liệu'],
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Kế thừa schema giống lập trình hướng đối tượng, sửa một chỗ áp cho mọi chứng từ"
      subtitle="Giữ hàng trăm đối tượng nghiệp vụ luôn đồng nhất mà file khai báo con vẫn tối giản"
      footerRight="4 / 15"
    >
      <div className="flex flex-col justify-between h-full py-1 px-6">
        <div className="space-y-4">
          {layers.map((layer) => (
            <div
              key={layer.num}
              className="relative rounded-2xl overflow-hidden flex items-stretch"
              style={{
                backgroundColor: layer.sleeveBg,
                padding: '9px 0 0 14px',
                boxShadow: '0 6px 18px rgba(15, 23, 42, 0.08)',
              }}
            >
              <div
                className="shrink-0 flex flex-col items-center justify-center py-2 pr-3"
                style={{ width: '64px' }}
              >
                <span
                  className="tabular-nums"
                  style={{
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    fontSize: '26px',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    lineHeight: 1,
                  }}
                >
                  {layer.num}
                </span>
              </div>

              <div className="flex-1 bg-white rounded-tl-xl rounded-br-2xl px-6 py-3.5 flex items-center justify-between gap-6">
                <div className="min-w-0 flex-1">
                  <h3
                    style={{
                      fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                      fontSize: '17.5px',
                      fontWeight: 800,
                      color: layer.titleColor,
                      lineHeight: 1.25,
                    }}
                  >
                    {layer.title}
                  </h3>
                  <p className="mt-1.5" style={{ fontSize: '14px', color: '#334155', lineHeight: 1.42 }}>
                    {layer.desc}
                  </p>
                </div>

                <div className="shrink-0 flex flex-col gap-2" style={{ width: '250px' }}>
                  {layer.tags.map((tag) => (
                    <div
                      key={tag}
                      className="rounded-lg px-3.5 py-2 text-center text-white"
                      style={{
                        backgroundColor: layer.tagBg,
                        fontSize: '13px',
                        fontWeight: 600,
                        lineHeight: 1.2,
                      }}
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * VibeERP Slide 5: Hệ thống đang chạy năm phân hệ nghiệp vụ, 87 đối tượng và 28 báo cáo
 */
export function VeSlide05SystemScale() {
  const kpis = [
    { num: '5', lines: ['Phân hệ nghiệp vụ', 'Đang vận hành hoàn chỉnh'] },
    { num: '87', lines: ['Đối tượng nghiệp vụ', '33 đối tượng Kế toán VN'] },
    { num: '28', lines: ['Báo cáo hệ thống', '9 báo cáo sổ sách kế toán'] },
    { num: '88', lines: ['API Endpoints', '84 đối tượng mở sẵn cho AI'] },
  ];

  const modules = [
    'Bán hàng & Kho',
    'CRM Quản lý khách hàng',
    'Nhân sự — Tiền lương',
    'Quản lý dự án',
    'Kế toán Việt Nam (33 ĐT · 9 BC)',
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Hệ thống đang chạy năm phân hệ nghiệp vụ, 87 đối tượng và 28 báo cáo"
      subtitle="Số liệu thực tế đếm trực tiếp từ mã nguồn qua tám bản phát hành v1.0.0 đến v1.0.8"
      footerRight="5 / 15"
    >
      <div className="flex flex-col justify-between h-full py-2">
        <div className="grid grid-cols-4 gap-5">
          {kpis.map((k) => (
            <div
              key={k.num}
              className="rounded-xl bg-white overflow-hidden flex flex-col items-center justify-center text-center px-4 py-8"
              style={{
                border: '1px solid #FDBA74',
                borderTop: '9px solid #F97316',
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
                minHeight: '198px',
              }}
            >
              <div
                className="tabular-nums"
                style={{
                  fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                  fontSize: '58px',
                  fontWeight: 800,
                  color: '#EA7A1C',
                  lineHeight: 1.05,
                }}
              >
                {k.num}
              </div>
              <div
                className="mt-4"
                style={{ fontSize: '16.5px', fontWeight: 600, color: '#0F172A', lineHeight: 1.4 }}
              >
                {k.lines.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          className="relative rounded-2xl overflow-hidden px-10 py-6"
          style={{
            backgroundColor: '#F3F6FA',
            border: '1px solid #60A5FA',
          }}
        >
          <div
            className="absolute left-0 top-0 bottom-0"
            style={{
              width: '10px',
              background: 'linear-gradient(180deg, #1E40AF 0%, #0EA5E9 60%, #67E8F9 100%)',
            }}
          />
          <h3 style={{ fontSize: '18.5px', fontWeight: 800, color: '#0284C7', marginBottom: '10px' }}>
            Phạm vi sẵn sàng sử dụng ngay (v1.0.0 → v1.0.8)
          </h3>
          <ul className="space-y-2.5 pl-5">
            <li className="list-disc" style={{ fontSize: '15.5px', color: '#0F172A' }}>
              Đầy đủ 5 phân hệ lõi: Bán hàng và kho, CRM, nhân sự - tiền lương, quản lý dự án và Kế
              toán Việt Nam (33 đối tượng, 9 báo cáo sổ sách).
            </li>
            <li className="list-disc" style={{ fontSize: '15.5px', color: '#0F172A' }}>
              88 endpoint API và 84 đối tượng đã mở sẵn bộ công cụ cho trợ lý AI truy vấn theo phân
              quyền; kèm thêm module sổ cái mẫu minh họa mở rộng.
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-5 gap-3 pb-1">
          {modules.map((label) => (
            <div
              key={label}
              className="rounded-lg px-3 py-3 text-center flex items-center justify-center"
              style={{
                backgroundColor: '#BCE0FD',
                border: '1px solid #3B82F6',
                color: '#1D4ED8',
                fontSize: '13.5px',
                fontWeight: 700,
                lineHeight: 1.25,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}
