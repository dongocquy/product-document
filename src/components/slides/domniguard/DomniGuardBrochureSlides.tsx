import React from 'react';
import { SlideDefinition } from '../allSlides';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const BROCHURE_FOOTER = 'Công ty TNHH Công nghệ DSOFT · DOmniGuard v0.15.1 · Product Brochure';

/**
 * Brochure Slide 1: Cover
 */
export function DgBrochure01Cover() {
  return (
    <SlideFrameDark brand="dsoft">
      <div className="flex flex-col items-center justify-center text-center px-12 -mt-6">
        <div className="mb-7 flex flex-col items-center">
          <span style={{ fontSize: '18px', fontWeight: 600, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Product Brochure · Phiên bản 0.15.1 · Công ty TNHH Công nghệ DSOFT
          </span>
          <div style={{ width: '340px', height: '1px', background: 'linear-gradient(90deg, transparent, #38BDF8, transparent)', marginTop: '10px', opacity: 0.75 }} />
        </div>

        <h1 style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '64px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.08em' }}>
          DOmniGuard
        </h1>

        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '32px',
            fontWeight: 800,
            marginTop: '12px',
            lineHeight: 1.28,
            maxWidth: '960px',
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 48%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          DAEMON BẢO MẬT CHO MÁY CHỦ LINUX · MỘT BINARY, MỘT FILE CẤU HÌNH, KHÔNG HẠ TẦNG PHỤ
        </h2>

        <p className="mt-5 max-w-4xl" style={{ fontSize: '16.5px', color: '#CBD5E1', lineHeight: 1.55 }}>
          Chạy trực tiếp trên từng máy chủ Linux, đọc dữ liệu thật tại chỗ, kết luận bằng luật tất định rồi mở dữ liệu cho AI agent điều tra — mọi hành động thay đổi hệ thống vẫn phải qua người duyệt.
        </p>

        <div className="mt-9 grid grid-cols-3 gap-7">
          {[
            ['~17 MB · 256 MB RAM', 'Binary tĩnh Go, SQLite WAL tại chỗ'],
            ['48 MCP · 29 MITRE · 26 CIS', 'Kết luận tất định & kiểm soát 3 tầng'],
            ['github.com/dongocquy/DOmniGuard', 'Gói .deb / .rpm ký GPG, SBOM & cosign'],
          ].map(([val, sub]) => (
            <div
              key={val}
              className="rounded-xl px-5 py-4 text-left"
              style={{
                width: '290px',
                background: 'rgba(13, 25, 50, 0.8)',
                border: '1px solid rgba(56, 189, 248, 0.45)',
                borderTop: '6px solid #38BDF8',
              }}
            >
              <div className="font-mono" style={{ fontSize: '15.5px', fontWeight: 800, color: '#56E0C4' }}>{val}</div>
              <div style={{ fontSize: '13px', color: '#E2E8F0', marginTop: '6px', lineHeight: 1.4 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

/**
 * Brochure Slide 2: Sáu nhóm năng lực chính
 */
export function DgBrochure02SixCapabilities() {
  const caps = [
    ['01', 'Phát hiện trên máy chủ', 'Theo dõi FIM, log SSH & web, tiến trình qua tracefs/auditd, socket, gói cài đặt và DNS. 29 rule YAML MITRE ATT&CK (4 gói) + engine Sigma.', '#1D4ED8'],
    ['02', 'Kết luận tất định', 'Mỗi sự kiện mang sẵn mức độ, lý do, việc cần làm và câu hỏi cho người trực do code sinh ra — không chờ AI, luôn nhất quán.', '#0284C7'],
    ['03', 'Phản ứng có kiểm soát', '20 công cụ hành động: chặn IP/lô, cách ly tệp, dừng tiến trình, khoá user, cô lập mạng, tạm dừng container. Guardrail cứng chạy trước và chạy lại.', '#0D9488'],
    ['04', 'Hoàn tác và kiểm toán', 'Chặn IP, cách ly tệp, khoá tài khoản, giới hạn Nginx đều có đường lùi. Nhật ký kiểm toán nối chuỗi băm — sửa 1 dòng là phát hiện được.', '#16A34A'],
    ['05', 'Fleet không mở cổng vào', 'Node chỉ gọi ra Hub qua mTLS; rule và danh sách chặn phát đi mang chữ ký Ed25519. Không cần VPN, không mở cổng inbound.', '#EA580C'],
    ['06', 'Hosting Guard', 'Kiểm kê website chỉ đọc, WAF ModSecurity theo từng domain, quét webshell có cách ly và hoàn tác. Không ghi đè control panel.', '#7C3AED'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Sáu nhóm năng lực cốt lõi của DOmniGuard"
      subtitle="Điểm cân bằng giữa công cụ chặn IP quá mỏng và nền tảng SIEM / EDR đòi hỏi hàng GB RAM cùng đội SOC"
      footerLeft={BROCHURE_FOOTER}
      footerRight="2 / 5"
    >
      <div className="grid grid-cols-3 gap-5 h-full py-1">
        {caps.map(([num, title, desc, color]) => (
          <div key={num} className="rounded-2xl bg-white p-5 flex flex-col justify-between" style={{ border: '1px solid #CBD5E1', borderTop: `6px solid ${color}` }}>
            <div>
              <div className="flex items-center justify-between">
                <h3 style={{ fontSize: '16.5px', fontWeight: 800, color: '#0F172A' }}>{title}</h3>
                <span className="font-mono text-sm font-extrabold" style={{ color }}>{num}</span>
              </div>
              <p style={{ fontSize: '13.5px', color: '#475569', marginTop: '9px', lineHeight: 1.48 }}>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Brochure Slide 3: Những con số kiểm chứng được
 */
export function DgBrochure03Numbers() {
  const rows = [
    ['Kích thước binary', 'Khoảng 17 MB, biên dịch tĩnh, không phụ thuộc runtime'],
    ['Bộ nhớ agent', 'Trần 256 MB theo unit dịch vụ (Hub trần 512 MB)'],
    ['Công cụ MCP', '48 công cụ — gồm 28 công cụ đọc và 20 công cụ hành động'],
    ['Rule MITRE', '29 rule chia bốn gói YAML, bổ sung engine Sigma'],
    ['Tiêu chí CIS', '26 tiêu chí Level 1, chấm điểm có trọng số xếp hạng A đến E'],
    ['Lưu trữ tại chỗ', 'SQLite WAL, lưu mặc định 90 ngày, trần dung lượng 512 MB'],
    ['Nền tảng hỗ trợ', 'Linux amd64 và arm64, từ Debian, Ubuntu, RHEL đến Alpine'],
    ['Phân phối & Chuỗi cung ứng', '.deb, .rpm ký GPG, npm, mirror HTTPS, SBOM CycloneDX và chữ ký cosign'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Những con số kiểm chứng trực tiếp từ mã nguồn (v0.15.1)"
      subtitle="Mọi thông số công bố đều có thể đối chiếu bằng lệnh kiểm tra trên hệ thống thật"
      footerLeft={BROCHURE_FOOTER}
      footerRight="3 / 5"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div className="grid grid-cols-12 px-6 py-3 text-white font-bold" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '14px' }}>
          <div className="col-span-4">Hạng mục</div>
          <div className="col-span-8">Giá trị kiểm chứng</div>
        </div>
        <div className="divide-y divide-slate-200">
          {rows.map(([k, v], i) => (
            <div key={k} className="grid grid-cols-12 px-6 py-3 items-center" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
              <div className="col-span-4 font-extrabold text-[#1E3A8A]" style={{ fontSize: '14px' }}>{k}</div>
              <div className="col-span-8 font-medium text-[#0F172A]" style={{ fontSize: '13.8px' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Brochure Slide 4: Ai dùng phù hợp & Ai không nên dùng
 */
export function DgBrochure04FitCheck() {
  const fit = [
    'Đội vận hành từ vài chục đến vài trăm máy chủ Linux, nhân sự mỏng nhưng số máy tăng nhanh.',
    'Nhà cung cấp hosting cần canh website khách hàng, WAF theo domain và quét webshell mà không thay control panel.',
    'Doanh nghiệp muốn đưa AI Agent vào quy trình ứng cứu sự cố nhưng cần cơ chế kiểm soát quyền chặt chẽ, có người duyệt và hoàn tác.',
  ];

  const notFit = [
    'Đơn vị cần một nền tảng SIEM lưu log tập trung dài hạn thay thế Splunk hoặc Elastic.',
    'Đơn vị cần đội ngũ SOC trực 24/7 và cam kết xử lý sự cố thay mặt từ nhà cung cấp.',
    'Đơn vị tìm giải pháp EDR cho máy trạm Windows, macOS hoặc thiết bị đầu cuối người dùng.',
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Ai dùng phù hợp & Ai không nên dùng DOmniGuard"
      subtitle="Nói rõ phạm vi sản phẩm ngay từ trang giới thiệu để đội kỹ thuật đánh giá đúng bài toán"
      footerLeft={BROCHURE_FOOTER}
      footerRight="4 / 5"
    >
      <div className="grid grid-cols-2 gap-7 h-full py-2">
        <div className="rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #4ADE80' }}>
          <div className="px-6 py-4 text-white" style={{ background: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)' }}>
            <div className="text-xs font-bold opacity-90 uppercase">PHÙ HỢP TRIỂN KHAI</div>
            <div style={{ fontSize: '20px', fontWeight: 800 }}>Ba nhóm tổ chức hưởng lợi cao nhất</div>
          </div>
          <div className="p-6 space-y-4 flex-1">
            {fit.map((f, i) => (
              <div key={f} className="flex items-start gap-3.5 rounded-xl p-4" style={{ backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                <span className="font-mono text-sm font-extrabold text-[#15803D]">0{i + 1}</span>
                <span style={{ fontSize: '14.2px', color: '#14532D', lineHeight: 1.48 }}>{f}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #FCA5A5' }}>
          <div className="px-6 py-4 text-white" style={{ background: 'linear-gradient(90deg, #DC2626 0%, #EA580C 100%)' }}>
            <div className="text-xs font-bold opacity-90 uppercase">NGOÀI PHẠM VI SẢN PHẨM</div>
            <div style={{ fontSize: '20px', fontWeight: 800 }}>Ba nhu cầu không nên chọn DOmniGuard</div>
          </div>
          <div className="p-6 space-y-4 flex-1">
            {notFit.map((nf, i) => (
              <div key={nf} className="flex items-start gap-3.5 rounded-xl p-4" style={{ backgroundColor: '#FEF2F2', border: '1px solid #FECACA' }}>
                <span className="font-mono text-sm font-extrabold text-[#B91C1C]">0{i + 1}</span>
                <span style={{ fontSize: '14.2px', color: '#7F1D1D', lineHeight: 1.48 }}>{nf}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Brochure Slide 5: Triển khai & Liên hệ DSOFT
 */
export function DgBrochure05DeployAndContact() {
  return (
    <SlideFrameDark brand="dsoft">
      <div className="px-14 py-4 grid grid-cols-12 gap-9 items-center h-full">
        <div className="col-span-7">
          <span style={{ fontSize: '14.5px', fontWeight: 700, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Triển khai tức thì · Công ty TNHH Công nghệ DSOFT
          </span>
          <h1 className="mt-2" style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '40px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.16 }}>
            Cài đặt bằng 2 dòng lệnh — Nâng cấp không mất cấu hình
          </h1>

          <div className="mt-5 rounded-2xl bg-slate-950 p-5 font-mono text-sm text-sky-200" style={{ border: '1px solid rgba(56, 189, 248, 0.45)' }}>
            <div className="text-xs text-emerald-400 mb-2"># Cài đặt từ kho ký GPG hoặc gói .deb / .rpm / npm (Node.js 18+)</div>
            <div>curl -sSL https://domniguard-qna.pages.dev/apt/install.sh | sudo bash</div>
            <div className="mt-1.5 text-emerald-300">sudo domniguard setup</div>
          </div>

          <p className="mt-4" style={{ fontSize: '14.5px', color: '#CBD5E1', lineHeight: 1.52 }}>
            Bản nâng cấp qua <span className="font-mono text-sky-300">apt upgrade</span> hoặc <span className="font-mono text-sky-300">dnf</span> không bao giờ ghi đè thư mục <span className="font-mono text-emerald-300">/etc/domniguard</span>, giữ nguyên toàn bộ cấu hình và bí mật của đơn vị.
          </p>
        </div>

        <div className="col-span-5">
          <div className="rounded-2xl p-6 space-y-3.5" style={{ backgroundColor: 'rgba(13, 25, 50, 0.86)', border: '1px solid rgba(56, 189, 248, 0.45)', borderTop: '6px solid #1AE5BE' }}>
            <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#56E0C4', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Thông tin liên hệ · DSOFT
            </div>
            {[
              ['Đơn vị phát triển', 'Công ty TNHH Công nghệ DSOFT'],
              ['Sản phẩm', 'DOmniGuard (v0.15.1)'],
              ['Người liên hệ', '............................................'],
              ['Điện thoại', '............................................'],
              ['Email', '............................................'],
              ['Website', 'domniguard-qna.pages.dev'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-3 border-b border-slate-700/70 pb-2 last:border-none last:pb-0">
                <span style={{ fontSize: '12.8px', fontWeight: 700, color: '#94A3B8' }}>{k}</span>
                <span className="font-mono text-xs font-bold text-sky-200 text-right">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameDark>
  );
}

export const DOMNIGUARD_BROCHURE_SECTIONS = [
  { id: 'cover', label: 'Tổng quan', startSlide: 1 },
  { id: 'caps', label: '6 Năng lực', startSlide: 2 },
  { id: 'numbers', label: 'Con số thực', startSlide: 3 },
  { id: 'fit', label: 'Phạm vi phù hợp', startSlide: 4 },
  { id: 'deploy', label: 'Cài đặt & Liên hệ', startSlide: 5 },
];

export const DOMNIGUARD_BROCHURE_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Trang bìa', shortTitle: 'Bìa — DOmniGuard Brochure v0.15.1', theme: 'dark', component: DgBrochure01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Năng lực', shortTitle: '6 nhóm năng lực cốt lõi', theme: 'light', component: DgBrochure02SixCapabilities },
  { pageNumber: 3, section: 'architecture', sectionLabel: 'Số liệu', shortTitle: '8 con số kiểm chứng từ mã nguồn', theme: 'light', component: DgBrochure03Numbers },
  { pageNumber: 4, section: 'security', sectionLabel: 'Đánh giá', shortTitle: 'Ai dùng phù hợp & Ngoài phạm vi', theme: 'light', component: DgBrochure04FitCheck },
  { pageNumber: 5, section: 'results', sectionLabel: 'Triển khai', shortTitle: 'Cài đặt 2 lệnh & Liên hệ DSOFT', theme: 'dark', component: DgBrochure05DeployAndContact },
];
