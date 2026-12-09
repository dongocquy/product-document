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
            Bộ slide giới thiệu sản phẩm
          </span>
          <div
            style={{
              width: '280px',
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
          <p>Studio &amp; AI Agent qua MCP · 5 Mẫu sẵn dùng sau 5 phút · Kế toán chuẩn Việt Nam · Cloud &amp; On-Premise</p>
        </div>

        <div className="mt-11 grid grid-cols-3 gap-12">
          <VeCoverFeatureCard
            label="Studio & AI qua MCP"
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
            label="5 Mẫu Nghiệp Vụ Sẵn"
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
            label="AI Đúng Quyền Dữ Liệu"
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
      footerRight="2 / 14"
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
                <p
                  style={{
                    fontSize: '14px',
                    color: '#475569',
                    marginTop: '10px',
                    lineHeight: 1.48,
                    paddingLeft: '20px',
                  }}
                >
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
 * VibeERP Slide 3: Anh chị tự dựng đối tượng nghiệp vụ, bằng Studio hoặc bằng AI Agent đang dùng
 */
export function VeSlide03StudioAndMcp() {
  const highlights = [
    {
      num: '01',
      title: 'Studio trực quan trên web',
      desc: 'Người phụ trách mở Studio trên trình duyệt để tự tạo đối tượng, thêm trường, quan hệ và quy tắc nghiệp vụ.',
      color: '#1D4ED8',
    },
    {
      num: '02',
      title: 'Giao cho AI Agent dựng hộ qua MCP',
      desc: 'Kết nối một lần qua giao thức MCP rồi mô tả yêu cầu bằng tiếng Việt để AI Agent tự dựng đối tượng.',
      color: '#0D9488',
    },
    {
      num: '03',
      title: 'Tương thích Claude Code, Cursor, Antigravity',
      desc: 'Dùng ngay chính công cụ AI lập trình và làm việc quen thuộc mà đội ngũ doanh nghiệp đang sử dụng.',
      color: '#0284C7',
    },
    {
      num: '04',
      title: 'Có sẵn mẫu cấu hình để dán trực tiếp',
      desc: 'Sẵn đoạn cấu hình MCP cùng câu lệnh mẫu để dán vào công cụ — không phải đọc tài liệu kỹ thuật phức tạp.',
      color: '#EA580C',
    },
  ];

  const agents = [
    { name: 'Claude Code', role: 'CLI & Agent' },
    { name: 'Cursor', role: 'AI Editor' },
    { name: 'Antigravity', role: 'AI Workspace' },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Anh chị tự dựng đối tượng nghiệp vụ, bằng Studio hoặc bằng AI Agent đang dùng"
      subtitle="Hai cách dựng nghiệp vụ song song — Chủ động chỉnh trên Studio web hoặc nói tiếng Việt qua MCP"
      footerRight="3 / 14"
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        {/* Left: MCP Quick-Paste Config + Supported Agents */}
        <div className="col-span-6 flex flex-col gap-3.5">
          <div
            className="rounded-2xl bg-slate-950 text-slate-100 p-5 font-mono text-[12px] leading-relaxed"
            style={{
              border: '1px solid #334155',
              boxShadow: '0 14px 32px -8px rgba(15, 23, 42, 0.22)',
            }}
          >
            <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2 mb-3">
              <span>mcp-config.json · Dán trực tiếp 1 lần</span>
              <span className="text-emerald-400">MCP Protocol</span>
            </div>
            <pre className="text-sky-200 whitespace-pre-wrap">{`{
  "mcpServers": {
    "vibeerp": {
      "url": "https://erp.congty.vn/mcp",
      "headers": {
        "Authorization": "Bearer <khoa-ca-nhan>"
      }
    }
  }
}`}</pre>
            <div className="mt-3 pt-2.5 border-t border-slate-800 text-[11.5px] text-emerald-300">
              Prompt mẫu: &ldquo;Tạo đối tượng Phiếu bảo hành có khách hàng, seri máy và bảng linh kiện con&rdquo;
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {agents.map((a) => (
              <div
                key={a.name}
                className="rounded-xl bg-white px-3.5 py-3 text-center"
                style={{ border: '1px solid #93C5FD' }}
              >
                <div style={{ fontSize: '14px', fontWeight: 800, color: '#1E3A8A' }}>{a.name}</div>
                <div style={{ fontSize: '11.5px', color: '#64748B', marginTop: '2px' }}>{a.role}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: 4 Structured Capabilities */}
        <div className="col-span-6 space-y-3.5">
          {highlights.map((item) => (
            <div
              key={item.num}
              className="rounded-2xl bg-white px-5 py-4 flex items-start gap-4"
              style={{
                border: '1px solid #CBD5E1',
                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)',
              }}
            >
              <div
                className="w-10 h-10 rounded-xl text-white font-mono font-extrabold text-sm flex items-center justify-center shrink-0 mt-0.5"
                style={{ backgroundColor: item.color }}
              >
                {item.num}
              </div>
              <div className="min-w-0">
                <h3 style={{ fontSize: '16.5px', fontWeight: 800, color: '#0F172A', lineHeight: 1.25 }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '13.8px', color: '#475569', marginTop: '4px', lineHeight: 1.42 }}>
                  {item.desc}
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
 * VibeERP Slide 4: Dựng xong là có màn hình dùng được ngay
 */
export function VeSlide04InstantScreens() {
  const layers = [
    {
      num: '01',
      title: 'DANH SÁCH, CHI TIẾT & BẢNG CON CHA — CON',
      desc: 'Tự động sinh trọn bộ màn hình quản lý danh sách, biểu mẫu nhập liệu chi tiết và bảng con (subgrid) nhiều dòng ngay sau khi lưu cấu hình.',
      sleeveBg: '#12265E',
      titleColor: '#12265E',
      tagBg: '#12265E',
      tags: ['Danh sách · Chi tiết', 'Bảng con cha - con'],
    },
    {
      num: '02',
      title: 'TÌM KIẾM, LỌC NHIỀU ĐIỀU KIỆN & CHỌN CỘT HIỂN THỊ',
      desc: 'Người dùng tự lọc dữ liệu theo nhiều tiêu chí kết hợp và bật tắt các cột cần quan sát theo đúng thói quen làm việc.',
      sleeveBg: '#3D64A3',
      titleColor: '#1E3A8A',
      tagBg: '#3D64A3',
      tags: ['Bộ lọc đa điều kiện', 'Tùy biến cột hiển thị'],
    },
    {
      num: '03',
      title: 'XUẤT EXCEL, CSV, JSON KHI CẦN ĐỐI CHIẾU',
      desc: 'Trích xuất nhanh danh sách và số liệu ra nhiều định dạng chuẩn để đối soát nội bộ, gửi đối tác hoặc tích hợp hệ thống khác.',
      sleeveBg: '#0EA5E9',
      titleColor: '#0284C7',
      tagBg: '#0EA5E9',
      tags: ['Xuất Excel & CSV', 'Xuất JSON chuẩn hóa'],
    },
    {
      num: '04',
      title: 'MỌI LẦN LƯU ĐỀU GHI NHẬT KÝ THAY ĐỔI',
      desc: 'Lưu vết đầy đủ lịch sử chỉnh sửa theo người dùng và thời điểm — dựng buổi sáng, buổi chiều đã có màn hình nhập thử và sửa ngay trong buổi.',
      sleeveBg: '#0D9488',
      titleColor: '#0F766E',
      tagBg: '#0D9488',
      tags: ['Nhật ký thay đổi tự động', 'Sửa ngay không chờ dự án'],
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Dựng xong là có màn hình dùng được ngay"
      subtitle="Không phải chờ một dự án phát triển — Đối tượng dựng buổi sáng, buổi chiều đã nhập thử và đối chiếu"
      footerRight="4 / 14"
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
                      fontSize: '17px',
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

                <div className="shrink-0 flex flex-col gap-2" style={{ width: '245px' }}>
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
 * VibeERP Slide 5: Chọn một mẫu có sẵn, năm phút sau đã có sản phẩm để xem
 */
export function VeSlide05ReadyTemplates() {
  const templates = [
    {
      num: '01',
      name: 'Kế toán Việt Nam',
      desc: 'Hệ thống tài khoản, phiếu thu/chi, hóa đơn, sổ cái và BCTC chuẩn thông tư.',
      accent: '#1D4ED8',
    },
    {
      num: '02',
      name: 'Bán hàng & Kho',
      desc: 'Đơn đặt hàng, xuất nhập tồn, kiểm kê, công nợ và theo dõi doanh thu.',
      accent: '#0284C7',
    },
    {
      num: '03',
      name: 'CRM Khách hàng',
      desc: 'Quản lý khách hàng tiềm năng, cơ hội, báo giá và lịch sử chăm sóc.',
      accent: '#0D9488',
    },
    {
      num: '04',
      name: 'Nhân sự — Tiền lương',
      desc: 'Hồ sơ nhân sự, chấm công, bảng lương và phân quyền cột lương bảo mật.',
      accent: '#EA580C',
    },
    {
      num: '05',
      name: 'Quản lý Dự án',
      desc: 'Theo dõi hạng mục, tiến độ, phân bổ nguồn lực và chi phí từng dự án.',
      accent: '#7C3AED',
    },
    {
      num: '06',
      name: 'Bắt đầu từ Trang trống',
      desc: 'Tự dựng toàn bộ từ đầu đúng 100% quy trình đặc thù nếu muốn cấu trúc riêng.',
      accent: '#334155',
    },
  ];

  const included = [
    'Menu & dữ liệu mẫu sẵn sàng demo',
    'Bộ danh mục chuẩn hóa theo ngành',
    'Chứng từ & quy trình nghiệp vụ sẵn',
    'Hệ thống báo cáo tổng hợp đi kèm',
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Chọn một mẫu có sẵn, năm phút sau đã có sản phẩm để xem"
      subtitle="Có ngay hệ thống chạy thực tế kèm menu, dữ liệu mẫu và báo cáo để trình Ban giám đốc thay vì giải thích bằng slide"
      footerRight="5 / 14"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-3 gap-5">
          {templates.map((t) => (
            <div
              key={t.num}
              className="rounded-2xl bg-white overflow-hidden px-5 py-5 flex flex-col justify-between"
              style={{
                border: '1px solid #CBD5E1',
                borderTop: `7px solid ${t.accent}`,
                boxShadow: '0 6px 16px rgba(15, 23, 42, 0.05)',
                minHeight: '165px',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3
                    style={{
                      fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                      fontSize: '18px',
                      fontWeight: 800,
                      color: '#0F172A',
                    }}
                  >
                    {t.name}
                  </h3>
                  <span className="font-mono text-xs font-extrabold" style={{ color: t.accent }}>
                    {t.num}
                  </span>
                </div>
                <p style={{ fontSize: '13.8px', color: '#475569', marginTop: '8px', lineHeight: 1.45 }}>
                  {t.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom 4 Included Assets */}
        <div className="grid grid-cols-4 gap-3.5 pt-3">
          {included.map((item) => (
            <div
              key={item}
              className="rounded-xl px-4 py-3 text-center flex items-center justify-center"
              style={{
                backgroundColor: '#EFF6FF',
                border: '1px solid #60A5FA',
                color: '#1E40AF',
                fontSize: '13.5px',
                fontWeight: 700,
                lineHeight: 1.3,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}
