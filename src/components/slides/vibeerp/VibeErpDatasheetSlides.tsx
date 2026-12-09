import React from 'react';
import { SlideDefinition } from '../allSlides';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const DS_FOOTER = 'Công ty TNHH Công nghệ DSoft · VibeERP · Bảng thông số kỹ thuật (Product Datasheet v1.0) · IT, Bảo mật & Vận hành';

/**
 * Datasheet Slide 1: Cover
 */
export function VeDs01Cover() {
  return (
    <SlideFrameDark brand="vibeerp">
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
            Product Datasheet · Phiên bản 1.0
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
            fontSize: '58px',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.06em',
          }}
        >
          VibeERP · Bảng Thông số Kỹ thuật
        </h1>

        <p className="mt-5 max-w-4xl" style={{ fontSize: '17px', color: '#CBD5E1', lineHeight: 1.55 }}>
          Mô tả chi tiết thành phần hệ thống, yêu cầu hạ tầng Cloud / On-Premise, giao diện lập trình REST &amp; MCP, mô hình dữ liệu metadata, bảo mật, sao lưu và các giới hạn đã biết.
        </p>

        <div className="mt-10 grid grid-cols-4 gap-5">
          {[
            ['Đối tượng đọc', 'IT · Bảo mật · Vận hành'],
            ['Backend & DB', 'Go 1.26.4 · PostgreSQL 16'],
            ['Frontend', 'React 18 · Vite · TypeScript'],
            ['Kiểm tra phiên bản', 'GET /api/v1/health'],
          ].map(([k, v]) => (
            <div
              key={k}
              className="rounded-xl px-4 py-4 text-left"
              style={{
                width: '235px',
                background: 'rgba(13, 25, 50, 0.8)',
                border: '1px solid rgba(56, 189, 248, 0.4)',
                borderTop: '5px solid #38BDF8',
              }}
            >
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase' }}>{k}</div>
              <div className="font-mono mt-1.5" style={{ fontSize: '14px', fontWeight: 800, color: '#56E0C4' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

/**
 * Datasheet Slide 2: 1. Tổng quan công nghệ
 */
export function VeDs02Overview() {
  const rows = [
    ['Loại ứng dụng', 'Nền tảng quản trị doanh nghiệp điều khiển bằng metadata (Metadata-driven ERP)'],
    ['Mô hình triển khai', 'Cloud một tenant một VPS riêng, hoặc on-premise trên một server nội bộ (Multi-Node tới 5 server)'],
    ['Ngôn ngữ backend', 'Go 1.26.4'],
    ['Thư viện chính', 'Gin 1.12.0 · GORM 1.31.2 · expr-lang 1.18.1'],
    ['Frontend', 'React 18 · Vite · TypeScript · Ant Design'],
    ['Cơ sở dữ liệu', 'PostgreSQL 16 (production) · SQLite cho môi trường phát triển hoặc chạy thử'],
    ['Giao thức', 'REST/JSON trên HTTPS · MCP over HTTP cho AI Agent'],
    ['Xác thực', 'JWT HS256 · tài khoản nội bộ hoặc AWS Cognito'],
    ['Ngôn ngữ giao diện', 'Tiếng Việt và tiếng Anh'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="1. Tổng quan công nghệ & kiến trúc phần mềm"
      subtitle="Thông số trích xuất trực tiếp từ mã nguồn — phiên bản đang chạy công bố tại endpoint /api/v1/health"
      footerLeft={DS_FOOTER}
      footerRight="2 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div
          className="grid grid-cols-12 px-6 py-3 text-white font-bold"
          style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '14px' }}
        >
          <div className="col-span-3">Hạng mục</div>
          <div className="col-span-9">Thông số kỹ thuật</div>
        </div>
        <div className="divide-y divide-slate-200">
          {rows.map(([k, v], i) => (
            <div
              key={k}
              className="grid grid-cols-12 px-6 py-2.5 items-center"
              style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
            >
              <div className="col-span-3 font-extrabold text-[#1E3A8A]" style={{ fontSize: '13.8px' }}>
                {k}
              </div>
              <div className="col-span-9 font-medium text-[#0F172A]" style={{ fontSize: '13.6px' }}>
                {v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 3: 2. Thành phần hệ thống (9 thành phần)
 */
export function VeDs03Components() {
  const components = [
    ['ERP Runtime', 'Máy chủ Go phục vụ REST API, bản build frontend, chạy migration và seed dữ liệu khởi tạo.', '#1D4ED8'],
    ['Schema Registry', 'Nạp file schema JSON, phân giải kế thừa lớp base và cung cấp metadata cho API & giao diện.', '#0284C7'],
    ['Migrator', 'Tự sinh câu lệnh DDL theo schema, tương thích đồng thời cả PostgreSQL và SQLite.', '#0D9488'],
    ['Query Builder', 'Dựng truy vấn có whitelist bảng/cột và tham số hóa toàn bộ giá trị lọc chống SQL injection.', '#16A34A'],
    ['Rules Evaluator', 'Chạy biểu thức expr-lang cho công thức tính toán, điều kiện hiển thị và điều kiện bật nút.', '#EA580C'],
    ['Reporting', 'Chạy 28 báo cáo dựng sẵn, dựng mẫu in kéo thả, xuất định dạng Excel, PDF, CSV và JSON.', '#DC2626'],
    ['MCP Server', 'Sinh tool trực tiếp từ schema cho AI Agent và kiểm tra quyền truy cập theo từng người dùng.', '#7C3AED'],
    ['Platform', 'Control plane chạy trên Cloudflare Workers: quản lý license, provision VPS, phiên bản và sao lưu.', '#0F172A'],
    ['Object Storage', 'Cloudflare R2 lưu trữ an toàn các bản sao lưu cơ sở dữ liệu và tệp đính kèm chứng từ.', '#0369A1'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="2. Chín thành phần cốt lõi của hệ thống"
      subtitle="Tách bạch giữa ERP Runtime (xử lý nghiệp vụ theo metadata) và Platform Control Plane (hạ tầng & license)"
      footerLeft={DS_FOOTER}
      footerRight="3 / 10"
    >
      <div className="grid grid-cols-3 gap-4 py-1">
        {components.map(([name, desc, color]) => (
          <div
            key={name}
            className="rounded-2xl bg-white p-4 flex flex-col justify-between"
            style={{
              border: '1px solid #CBD5E1',
              borderTop: `6px solid ${color}`,
              minHeight: '148px',
            }}
          >
            <div>
              <div className="font-mono text-sm font-extrabold" style={{ color }}>
                {name}
              </div>
              <p style={{ fontSize: '13.2px', color: '#334155', marginTop: '7px', lineHeight: 1.45 }}>
                {desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 4: 3. Yêu cầu hạ tầng (Cloud & On-Premise)
 */
export function VeDs04Infrastructure() {
  const cloudTiers = [
    ['Cloud Starter', '1 vCPU', '2 GB', '40 GB NVMe', '15'],
    ['Cloud Business', '2 vCPU', '4 GB', '80 GB NVMe', '50'],
    ['Cloud Enterprise', '4 vCPU', '8 GB', '160 GB NVMe', '500'],
  ];

  const onPremReqs = [
    ['Hệ điều hành', 'Linux x86_64 cài sẵn Docker và Docker Compose v2'],
    ['CPU / RAM', 'Tối thiểu 2 vCPU / 4 GB RAM cho dưới 50 người dùng'],
    ['Ổ cứng', '40 GB, tách riêng volume lưu dữ liệu PostgreSQL'],
    ['Cơ sở dữ liệu', 'PostgreSQL 16 chạy cùng compose hoặc dùng server sẵn có'],
    ['Kết nối ra ngoài', 'Outbound HTTPS tới Platform để xác thực license lúc khởi động'],
    ['Cổng vào', 'Chỉ cần cổng 80/443 nếu đặt sau reverse proxy nội bộ'],
    ['Xuất PDF', 'Cài Chrome/Chromium trên máy chủ hoặc trỏ GOTENBERG_URL sang Gotenberg'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="3. Yêu cầu hạ tầng Cloud & On-Premise"
      subtitle="Mỗi tenant Cloud có VPS riêng và Cloudflare Tunnel; On-Premise áp dụng cơ chế xác thực license fail-closed"
      footerLeft={DS_FOOTER}
      footerRight="4 / 10"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1">
        <div className="col-span-5 flex flex-col justify-between gap-4">
          <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
            <div
              className="px-5 py-3 text-white font-bold"
              style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '14px' }}
            >
              3.1 Hạ tầng Cloud (VPS riêng từng tenant)
            </div>
            <div className="divide-y divide-slate-200">
              <div className="grid grid-cols-12 px-4 py-2 bg-slate-50 text-[11.5px] font-bold text-slate-600">
                <div className="col-span-4">Gói</div>
                <div className="col-span-2">CPU</div>
                <div className="col-span-2">RAM</div>
                <div className="col-span-2">Ổ cứng</div>
                <div className="col-span-2 text-right">User</div>
              </div>
              {cloudTiers.map(([pkg, cpu, ram, disk, u]) => (
                <div key={pkg} className="grid grid-cols-12 px-4 py-3 text-[12.8px] items-center">
                  <div className="col-span-4 font-extrabold text-[#1E3A8A]">{pkg}</div>
                  <div className="col-span-2 font-mono">{cpu}</div>
                  <div className="col-span-2 font-mono">{ram}</div>
                  <div className="col-span-2 font-mono text-[11.5px]">{disk}</div>
                  <div className="col-span-2 text-right font-mono font-bold text-[#EA580C]">{u}</div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="rounded-xl p-4"
            style={{ backgroundColor: '#EFF6FF', border: '1px solid #93C5FD' }}
          >
            <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#1E3A8A' }}>
              Subdomain &amp; SSL tự động qua Cloudflare Tunnel
            </div>
            <p style={{ fontSize: '12.8px', color: '#334155', marginTop: '4px', lineHeight: 1.45 }}>
              Mỗi tenant cloud có subdomain <span className="font-mono font-bold">{'{slug}.vibeerp.com'}</span>, chứng chỉ SSL cấp tự động, không cần mở cổng vào trực tiếp từ Internet.
            </p>
          </div>

          <div
            className="rounded-xl p-4"
            style={{ backgroundColor: '#FFF7ED', border: '1px solid #FDBA74' }}
          >
            <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#9A3412' }}>
              Lưu ý Fail-Closed (license/checker.go)
            </div>
            <p style={{ fontSize: '12.8px', color: '#7C2D12', marginTop: '4px', lineHeight: 1.45 }}>
              Nếu bật kiểm tra license trên On-Premise mà không kết nối được Platform, ERP sẽ chủ động dừng khởi động.
            </p>
          </div>
        </div>

        <div className="col-span-7">
          <div className="rounded-2xl bg-white overflow-hidden h-full" style={{ border: '1px solid #CBD5E1' }}>
            <div
              className="px-5 py-3 text-white font-bold"
              style={{ background: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)', fontSize: '14px' }}
            >
              3.2 Yêu cầu tối thiểu triển khai On-Premise
            </div>
            <div className="divide-y divide-slate-200">
              {onPremReqs.map(([k, v], i) => (
                <div
                  key={k}
                  className="grid grid-cols-12 px-5 py-3 items-center"
                  style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
                >
                  <div className="col-span-4 font-extrabold text-[#0F766E]" style={{ fontSize: '13.2px' }}>
                    {k}
                  </div>
                  <div className="col-span-8 text-[#0F172A]" style={{ fontSize: '13px', lineHeight: 1.4 }}>
                    {v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 5: 4. Giao diện lập trình (/api/v1 & MCP)
 */
export function VeDs05Api() {
  const endpoints = [
    ['Sức khỏe', 'GET /health', 'Trả trạng thái dịch vụ và phiên bản đang chạy'],
    ['Xác thực', 'POST /auth/login, /register, /verify, /forgot-password', 'Đăng nhập, đăng ký, xác thực và đặt lại mật khẩu'],
    ['Metadata', 'GET /metadata · PUT /metadata/:entity · POST /metadata/reload', 'Đọc, cập nhật schema và nạp lại không cần restart'],
    ['Dữ liệu', 'POST /entities/:entity/query, /aggregate, /import', 'Truy vấn đa điều kiện, tổng hợp nhóm và nhập dữ liệu'],
    ['Bản ghi', 'GET/POST/PUT/DELETE /entities/:entity[/:id]', 'Thao tác CRUD tự động theo định nghĩa metadata'],
    ['Hành động', 'POST /entities/:entity/:id/actions/:actionId', 'Thực thi nghiệp vụ như ghi sổ, bỏ ghi sổ, duyệt'],
    ['Kiểm toán', 'GET /entities/:entity/:id/audit · GET /audit', 'Tra cứu lịch sử thay đổi và chênh lệch trước/sau'],
    ['Báo cáo', 'POST /reports/:id/data · /reports/preview-pdf', 'Lấy dữ liệu báo cáo, xem trước và xuất file PDF'],
    ['Phân quyền', 'GET/POST /security/roles · /security/users', 'Quản lý vai trò, quyền theo trường/nút và người dùng'],
    ['Thông báo', 'GET /notifications/inapp · /notifications/rules', 'Thông báo trong ứng dụng và quy tắc gửi sự kiện'],
    ['MCP AI', 'Nhóm endpoint riêng + middleware xác thực riêng', 'Cấp tool sinh từ schema cho AI Agent theo đúng quyền'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="4. Giao diện lập trình REST /api/v1 & MCP Endpoint"
      subtitle="Mọi endpoint trừ nhóm xác thực đều yêu cầu JWT — mã lỗi trả về theo cấu trúc thống nhất, không lộ stacktrace"
      footerLeft={DS_FOOTER}
      footerRight="5 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div
          className="grid grid-cols-12 px-5 py-2.5 text-white font-bold"
          style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '13.2px' }}
        >
          <div className="col-span-2">Nhóm</div>
          <div className="col-span-5">Endpoint tiêu biểu (tiền tố /api/v1)</div>
          <div className="col-span-5">Chức năng xử lý</div>
        </div>
        <div className="divide-y divide-slate-200">
          {endpoints.map(([grp, ep, desc], i) => (
            <div
              key={grp}
              className="grid grid-cols-12 px-5 py-2 items-center"
              style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
            >
              <div className="col-span-2 font-extrabold text-[#1E3A8A]" style={{ fontSize: '12.6px' }}>
                {grp}
              </div>
              <div className="col-span-5 font-mono text-[11.5px] font-semibold text-[#0369A1] pr-2">
                {ep}
              </div>
              <div className="col-span-5 text-[#334155]" style={{ fontSize: '12.5px' }}>
                {desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 6: 5. Mô hình dữ liệu Metadata
 */
export function VeDs06DataModel() {
  const rules = [
    {
      num: '01',
      title: 'Khai báo đối tượng bằng JSON Schema',
      desc: 'Định nghĩa lưu trong erp/schemas và erp/modules/<module>/schemas gồm tên, trường, kiểu dữ liệu, quan hệ, công thức và quy tắc.',
      color: '#1D4ED8',
    },
    {
      num: '02',
      title: 'Kế thừa 3 tầng · Không persist trường lớp cha',
      desc: 'Kế thừa từ BaseObject → AuditedBaseObject → BaseDocument. Trường kế thừa được phân giải lúc chạy và không ghi lặp lại vào file con.',
      color: '#0284C7',
    },
    {
      num: '03',
      title: 'Ánh xạ tự động camelCase ↔ snake_case',
      desc: 'Tên trường trong JSON API sử dụng camelCase, cột cơ sở dữ liệu dùng snake_case — hệ thống chuyển đổi tự động và nhất quán.',
      color: '#0D9488',
    },
    {
      num: '04',
      title: 'Quan hệ nhiều-một tự bổ sung {field}_display',
      desc: 'Khi truy vấn bản ghi có khóa ngoại, API tự trả kèm trường {field}_display để giao diện hiển thị tên trực quan thay vì ID thô.',
      color: '#EA580C',
    },
    {
      num: '05',
      title: 'Khóa lạc quan chống ghi đè đồng thời',
      desc: 'Trường optimistic_lock_field tự tăng sau mỗi lần cập nhật, phát hiện và chặn ghi đè khi hai người cùng sửa một bản ghi.',
      color: '#7C3AED',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="5. Mô hình dữ liệu Metadata & Quy ước kế thừa"
      subtitle="Một nguồn sự thật duy nhất (JSON Schema) phục vụ đồng thời migrator, API, giao diện, báo cáo và AI Agent"
      footerLeft={DS_FOOTER}
      footerRight="6 / 10"
    >
      <div className="space-y-3.5 py-1">
        {rules.map((r) => (
          <div
            key={r.num}
            className="rounded-xl bg-white px-6 py-4 flex items-center gap-5"
            style={{
              border: '1px solid #CBD5E1',
              borderLeft: `6px solid ${r.color}`,
            }}
          >
            <div
              className="w-10 h-10 rounded-xl text-white font-mono text-sm font-extrabold flex items-center justify-center shrink-0"
              style={{ backgroundColor: r.color }}
            >
              {r.num}
            </div>
            <div className="min-w-0">
              <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0F172A' }}>{r.title}</h3>
              <p style={{ fontSize: '13.5px', color: '#475569', marginTop: '3px', lineHeight: 1.42 }}>
                {r.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 7: 6. Bảo mật & Kiểm soát truy cập
 */
export function VeDs07Security() {
  const controls = [
    ['Chống SQL injection', 'Whitelist bảng & cột qua Schema Registry; toàn bộ giá trị lọc truyền bằng tham số hóa.'],
    ['Xác thực người dùng', 'JWT HS256 kiểm tra chặt thuật toán trong header; mật khẩu người dùng băm một chiều.'],
    ['Bảo vệ quản trị', 'Đăng nhập hai lớp (2FA) cho tài khoản admin trên Platform; khóa tài khoản sau nhiều lần sai.'],
    ['License on-premise', 'Key gắn chặt device_id, xác thực outbound HTTPS, từ chối khởi động khi thiết bị không khớp.'],
    ['Phân quyền sâu', 'Theo vai trò, trường dữ liệu, nút bấm; lọc phạm vi công ty/chi nhánh ngay trong câu truy vấn.'],
    ['Kiểm toán & khóa sổ', 'Ghi chênh lệch từng lần sửa vào sys_audit_logs; khóa sổ kế toán theo kỳ chặn ghi lùi ngày.'],
    ['Bí mật cấu hình', 'Đọc hoàn toàn từ biến môi trường, tuyệt đối không nhúng cứng thông tin nhạy cảm trong mã nguồn.'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="6. Bảo mật hệ thống & Kiểm soát truy cập"
      subtitle="Phòng vệ nhiều lớp từ truy vấn SQL, xác thực JWT, phân quyền tầng dữ liệu đến kiểm toán bất biến"
      footerLeft={DS_FOOTER}
      footerRight="7 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-5 py-2.5 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0D9488 100%)', fontSize: '13.5px' }}
          >
            <div className="col-span-3">Lớp kiểm soát</div>
            <div className="col-span-9">Cơ chế thực thi trong VibeERP</div>
          </div>
          <div className="divide-y divide-slate-200">
            {controls.map(([k, v], i) => (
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

        <div
          className="rounded-xl px-5 py-3.5 mt-3 flex items-center justify-between gap-6"
          style={{ backgroundColor: '#FFF7ED', border: '1px solid #FDBA74' }}
        >
          <div>
            <span style={{ fontSize: '13.2px', fontWeight: 800, color: '#9A3412' }}>Chưa có sẵn trong bản tiêu chuẩn: </span>
            <span style={{ fontSize: '13px', color: '#7C2D12' }}>
              Chứng nhận ISO 27001 hoặc SOC 2 · Mã hóa cơ sở dữ liệu ở tầng ứng dụng · Xoay khóa tự động theo lịch (nếu khách hàng cần sẽ lập hạng mục riêng trong Proposal).
            </span>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 8: 7. Sao lưu - Phục hồi & 8. Tích hợp
 */
export function VeDs08BackupAndIntegrations() {
  const integrations = [
    ['AWS Cognito', 'ERP → Cognito', 'Tùy chọn xác thực; có thể tắt bằng COGNITO_ENABLED=false'],
    ['Cloudflare R2', 'ERP → R2', 'Lưu trữ bản sao lưu cơ sở dữ liệu và tệp đính kèm'],
    ['Platform VibeERP', 'ERP → Platform', 'Xác thực license, lấy profile provision và kiểm tra phiên bản'],
    ['MCP Client', 'Client → ERP', 'Claude Code, Cursor, Antigravity hoặc client MCP chuẩn bất kỳ'],
    ['Gotenberg', 'ERP → Gotenberg', 'Xuất báo cáo PDF khi máy chủ không cài Chrome/Chromium'],
    ['Email / SMS / Webhook', 'ERP → Dịch vụ ngoài', 'Cấu hình linh hoạt trong phân hệ quy tắc thông báo'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="7. Sao lưu, Phục hồi & 8. Khả năng Tích hợp"
      subtitle="Theo dõi sao lưu trên Cloudflare R2 và kết nối mở tới hệ sinh thái AI Agent, lưu trữ & thông báo"
      footerLeft={DS_FOOTER}
      footerRight="8 / 10"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1">
        <div className="col-span-5 flex flex-col gap-3.5">
          <div className="rounded-2xl bg-white p-5 flex-1" style={{ border: '1px solid #93C5FD', borderTop: '6px solid #1D4ED8' }}>
            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#1E3A8A' }}>7. Sao lưu &amp; Phục hồi</h3>
            <ul className="mt-3.5 space-y-2.5" style={{ fontSize: '13.2px', color: '#334155', lineHeight: 1.45 }}>
              <li>
                <strong className="text-[#0F172A]">Cloudflare R2:</strong> Lưu bản sao lưu kèm bảng <span className="font-mono text-xs">backups</span> và <span className="font-mono text-xs">backup_policies</span> ghi rõ phạm vi và thời điểm.
              </li>
              <li>
                <strong className="text-[#0F172A]">Cloud Enterprise:</strong> Sao lưu tự động hằng ngày theo cấu hình của Platform.
              </li>
              <li>
                <strong className="text-[#0F172A]">On-Premise:</strong> Khách cấu hình lịch <span className="font-mono text-xs">pg_dump</span> đẩy lên R2 hoặc kho lưu trữ nội bộ.
              </li>
              <li>
                <strong className="text-[#0F172A]">Phục hồi nhanh:</strong> Dựng lại PostgreSQL từ file dump rồi khởi động ERP; migration tự đồng bộ nếu phiên bản schema thay đổi.
              </li>
            </ul>
          </div>

          <div className="rounded-xl p-4" style={{ backgroundColor: '#FEF2F2', border: '1px solid #FCA5A5' }}>
            <div style={{ fontSize: '12.8px', fontWeight: 800, color: '#991B1B' }}>Chưa đóng gói sẵn kết nối:</div>
            <div style={{ fontSize: '12.5px', color: '#7F1D1D', marginTop: '3px', lineHeight: 1.4 }}>
              Hóa đơn điện tử, HTKK, chữ ký số, ngân hàng hoặc máy chấm công (triển khai bổ sung theo nhà cung cấp thực tế).
            </div>
          </div>
        </div>

        <div className="col-span-7">
          <div className="rounded-2xl bg-white overflow-hidden h-full" style={{ border: '1px solid #CBD5E1' }}>
            <div
              className="px-5 py-3 text-white font-bold"
              style={{ background: 'linear-gradient(90deg, #0D9488 0%, #0284C7 100%)', fontSize: '14px' }}
            >
              8. Sáu hệ thống tích hợp đã sẵn sàng
            </div>
            <div className="divide-y divide-slate-200">
              {integrations.map(([sys, dir, note], i) => (
                <div
                  key={sys}
                  className="grid grid-cols-12 px-5 py-3.5 items-center"
                  style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
                >
                  <div className="col-span-3 font-extrabold text-[#0F172A]" style={{ fontSize: '13px' }}>{sys}</div>
                  <div className="col-span-3 font-mono text-[11.5px] font-bold text-[#0D9488]">{dir}</div>
                  <div className="col-span-6 text-[#334155]" style={{ fontSize: '12.6px', lineHeight: 1.38 }}>{note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 9: 9. Vận hành & 11. Tuân thủ
 */
export function VeDs09OpsAndCompliance() {
  const ops = [
    ['Kiểm tra sống (Health)', 'GET /api/v1/health trả về trạng thái hoạt động và phiên bản đang chạy.'],
    ['Thu gom log', 'Ghi log chuẩn ra stdout để Docker hoặc hệ thống log tập trung của khách thu gom.'],
    ['Nâng cấp phiên bản', 'Cloud tự động theo bản phát hành SemVer; on-premise cập nhật Docker image và khởi động lại.'],
    ['Nạp lại schema zero-downtime', 'Gọi POST /api/v1/metadata/reload để cập nhật định nghĩa nghiệp vụ không cần dừng hệ thống.'],
    ['Khóa sổ kế toán', 'Cấu hình trạng thái kỳ kế toán để chặn tuyệt đối thao tác ghi chứng từ lùi ngày.'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="9. Vận hành hệ thống & 11. Phạm vi Tuân thủ kế toán"
      subtitle="Vận hành tinh gọn chuẩn container, hỗ trợ nạp lại schema nóng và tuân thủ bốn thông tư kế toán Việt Nam"
      footerLeft={DS_FOOTER}
      footerRight="9 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-5 py-3 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '13.8px' }}
          >
            <div className="col-span-3">Tác vụ vận hành</div>
            <div className="col-span-9">Cách thực hiện</div>
          </div>
          <div className="divide-y divide-slate-200">
            {ops.map(([k, v], i) => (
              <div
                key={k}
                className="grid grid-cols-12 px-5 py-3 items-center"
                style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
              >
                <div className="col-span-3 font-extrabold text-[#1E3A8A]" style={{ fontSize: '13.5px' }}>{k}</div>
                <div className="col-span-9 text-[#334155]" style={{ fontSize: '13.4px' }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="rounded-2xl p-5 mt-4 flex items-start gap-5"
          style={{ backgroundColor: '#F0FDF4', border: '1px solid #86EFAC' }}
        >
          <div
            className="px-3.5 py-2 rounded-xl font-extrabold text-white shrink-0"
            style={{ backgroundColor: '#0D9488', fontSize: '13px' }}
          >
            11. Tuân thủ
          </div>
          <p style={{ fontSize: '13.8px', color: '#14532D', lineHeight: 1.5 }}>
            Phần mềm hỗ trợ nghiệp vụ kế toán theo <strong>TT99/2025</strong>, <strong>TT133/2016</strong>, <strong>TT88/2021</strong> và giữ <strong>TT200/2014</strong> để đọc dữ liệu cũ. Mức độ tuân thủ của một đơn vị cụ thể còn phụ thuộc chứng từ gốc, quy trình nội bộ và người hành nghề kế toán — VibeERP không cung cấp dịch vụ kiểm toán hay tư vấn thuế.
          </p>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Datasheet Slide 10: 10. Bảy giới hạn đã biết
 */
export function VeDs10KnownLimits() {
  const limits = [
    ['01', 'Chưa có benchmark tải công bố', 'Các con số người dùng trong bảng gói là giới hạn license; chưa có báo cáo đo kiểm chịu tải chính thức.'],
    ['02', 'SQLite chỉ dùng cho dev / thử', 'Môi trường vận hành chính thức (production) khuyến nghị bắt buộc sử dụng PostgreSQL 16.'],
    ['03', 'Xuất PDF cần Chrome hoặc Gotenberg', 'Máy chủ triển khai cần cài sẵn Chrome/Chromium hoặc cấu hình GOTENBERG_URL sang dịch vụ Gotenberg.'],
    ['04', 'Chưa nối HĐĐT, HTKK & Chữ ký số', 'Cần xây dựng tích hợp riêng theo đúng nhà cung cấp hóa đơn điện tử và chữ ký số của khách hàng.'],
    ['05', 'Chưa tự đánh giá lại tỷ giá cuối kỳ', 'Hệ thống có bảng tỷ giá và nguyên tệ trên bút toán nhưng chưa có tác vụ tự động đánh giá lại cuối kỳ.'],
    ['06', 'Năm tài chính lệch tháng Một', 'Chưa hỗ trợ đầy đủ phép nhóm báo cáo theo kỳ cho doanh nghiệp có năm tài chính không bắt đầu từ tháng 01.'],
    ['07', 'Chưa có ứng dụng di động native', 'Người dùng trên điện thoại truy cập trực tiếp qua giao diện web đáp ứng trên trình duyệt di động.'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="10. Bảy giới hạn kỹ thuật đã biết"
      subtitle="Công bố minh bạch cho đội ngũ IT, bảo mật và vận hành trước khi đánh giá và ký kết triển khai"
      footerLeft={DS_FOOTER}
      footerRight="10 / 10"
    >
      <div className="grid grid-cols-2 gap-3.5 py-1">
        {limits.map(([num, title, desc], idx) => (
          <div
            key={num}
            className={`rounded-xl bg-white px-5 py-3.5 flex items-start gap-3.5 ${idx === 6 ? 'col-span-2' : ''}`}
            style={{
              border: '1px solid #FDBA74',
              borderLeft: '6px solid #EA580C',
            }}
          >
            <span className="font-mono text-sm font-extrabold text-[#EA580C] mt-0.5 shrink-0">{num}</span>
            <div>
              <div style={{ fontSize: '14.2px', fontWeight: 800, color: '#9A3412' }}>{title}</div>
              <p style={{ fontSize: '12.8px', color: '#475569', marginTop: '3px', lineHeight: 1.4 }}>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

export const VIBEERP_DATASHEET_SECTIONS = [
  { id: 'cover', label: 'Tổng quan', startSlide: 1 },
  { id: 'arch', label: 'Thành phần & Hạ tầng', startSlide: 3 },
  { id: 'api-data', label: 'API & Dữ liệu', startSlide: 5 },
  { id: 'security', label: 'Bảo mật & Tích hợp', startSlide: 7 },
  { id: 'ops-limits', label: 'Vận hành & Giới hạn', startSlide: 9 },
];

export const VIBEERP_DATASHEET_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Bìa — VibeERP Datasheet v1.0', theme: 'dark', component: VeDs01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: '1. Tổng quan công nghệ (Go / React / PG16)', theme: 'light', component: VeDs02Overview },
  { pageNumber: 3, section: 'architecture', sectionLabel: 'Thành phần', shortTitle: '2. Chín thành phần cốt lõi', theme: 'light', component: VeDs03Components },
  { pageNumber: 4, section: 'architecture', sectionLabel: 'Hạ tầng', shortTitle: '3. Yêu cầu hạ tầng Cloud & On-Premise', theme: 'light', component: VeDs04Infrastructure },
  { pageNumber: 5, section: 'architecture', sectionLabel: 'API', shortTitle: '4. Giao diện lập trình /api/v1 & MCP', theme: 'light', component: VeDs05Api },
  { pageNumber: 6, section: 'architecture', sectionLabel: 'Dữ liệu', shortTitle: '5. Mô hình dữ liệu Metadata & Kế thừa', theme: 'light', component: VeDs06DataModel },
  { pageNumber: 7, section: 'security', sectionLabel: 'Bảo mật', shortTitle: '6. Bảo mật & Kiểm soát truy cập', theme: 'light', component: VeDs07Security },
  { pageNumber: 8, section: 'security', sectionLabel: 'Tích hợp', shortTitle: '7. Sao lưu R2 & 8. Sáu tích hợp', theme: 'light', component: VeDs08BackupAndIntegrations },
  { pageNumber: 9, section: 'demo', sectionLabel: 'Vận hành', shortTitle: '9. Vận hành & 11. Tuân thủ kế toán', theme: 'light', component: VeDs09OpsAndCompliance },
  { pageNumber: 10, section: 'results', sectionLabel: 'Giới hạn', shortTitle: '10. Bảy giới hạn kỹ thuật đã biết', theme: 'light', component: VeDs10KnownLimits },
];
