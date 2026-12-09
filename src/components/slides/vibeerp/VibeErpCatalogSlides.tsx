import React from 'react';
import { SlideDefinition } from '../allSlides';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const CAT_FOOTER = 'Công ty TNHH Công nghệ DSoft · VibeERP · Danh mục sản phẩm và module (Product Catalog) · 87 đối tượng & 28 báo cáo';

/**
 * Catalog Slide 1: Cover
 */
export function VeCat01Cover() {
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
            Product Catalog · Danh mục sản phẩm và module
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
          VibeERP · Danh mục Module
        </h1>

        <p className="mt-5 max-w-4xl" style={{ fontSize: '17px', color: '#CBD5E1', lineHeight: 1.55 }}>
          Liệt kê rõ những thành phần thương mại hóa, danh mục có sẵn ngay khi tạo tài khoản và những gì doanh nghiệp tự dựng thêm — đối chiếu trực tiếp từ <span className="font-mono text-sky-300">erp/modules/*</span> và <span className="font-mono text-sky-300">erp/schemas/*</span>.
        </p>

        <div className="mt-10 grid grid-cols-4 gap-5">
          {[
            ['2 Thành phần', 'Platform & ERP Runtime'],
            ['5 Template + Trống', 'Khởi tạo sẵn danh mục & báo cáo'],
            ['87 Đối tượng', '75 template + 8 lõi + 4 sổ cái'],
            ['28 Báo cáo', 'KT · CRM · BK · HR · PM'],
          ].map(([val, sub]) => (
            <div
              key={val}
              className="rounded-xl px-4 py-4 text-left"
              style={{
                width: '235px',
                background: 'rgba(13, 25, 50, 0.8)',
                border: '1px solid rgba(56, 189, 248, 0.42)',
                borderTop: '5px solid #38BDF8',
              }}
            >
              <div style={{ fontSize: '18px', fontWeight: 800, color: '#56E0C4' }}>{val}</div>
              <div style={{ fontSize: '13px', color: '#E2E8F0', marginTop: '5px', lineHeight: 1.38 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

/**
 * Catalog Slide 2: 1. Sản phẩm gồm hai phần (Platform vs ERP Runtime)
 */
export function VeCat02TwoParts() {
  const parts = [
    {
      num: '01',
      name: 'Platform (Control Plane)',
      users: 'Người mua · Người quản trị hợp đồng',
      grad: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)',
      border: '#3B82F6',
      points: [
        'Đăng ký tài khoản, mua gói và phát hành license sử dụng',
        'Provision tự động hạ tầng Cloud (VPS riêng, Tunnel, SSL)',
        'Xác thực license on-premise theo thiết bị khi khởi động',
        'Quản lý phiên bản phát hành ERP (SemVer) và chính sách sao lưu',
      ],
    },
    {
      num: '02',
      name: 'ERP Runtime (Metadata Application)',
      users: 'Nhân viên nghiệp vụ · Quản trị viên ERP',
      grad: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)',
      border: '#4ADE80',
      points: [
        'Schema Studio: tự dựng đối tượng nghiệp vụ, trường, quan hệ',
        'Màn hình CRUD tự sinh, quy tắc tính toán và luồng chứng từ',
        '28 báo cáo dựng sẵn, mẫu in kéo thả và xuất dữ liệu đa định dạng',
        'Phân quyền 4 lớp, nhật ký kiểm toán và endpoint MCP cho AI Agent',
      ],
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="1. Cấu trúc sản phẩm gồm hai phần độc lập"
      subtitle="Khác biệt giữa Cloud và On-Premise chỉ nằm ở ai giữ server và cách thanh toán — tính năng ERP giống nhau 100%"
      footerLeft={CAT_FOOTER}
      footerRight="2 / 8"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-2 gap-7">
          {parts.map((p) => (
            <div
              key={p.num}
              className="rounded-2xl bg-white overflow-hidden flex flex-col"
              style={{ border: `1px solid ${p.border}`, boxShadow: '0 6px 18px rgba(15, 23, 42, 0.05)' }}
            >
              <div className="px-6 py-4 text-white flex items-center justify-between" style={{ background: p.grad }}>
                <div>
                  <div style={{ fontSize: '12px', opacity: 0.9, fontWeight: 700 }}>{p.users}</div>
                  <div style={{ fontSize: '19px', fontWeight: 800, marginTop: '2px' }}>{p.name}</div>
                </div>
                <span className="font-mono text-2xl font-extrabold opacity-90">{p.num}</span>
              </div>
              <div className="p-6 space-y-3.5 flex-1">
                {p.points.map((pt) => (
                  <div key={pt} className="flex items-start gap-3">
                    <span
                      className="shrink-0 mt-1.5"
                      style={{ width: '8px', height: '8px', backgroundColor: p.border, display: 'inline-block' }}
                    />
                    <span style={{ fontSize: '14.5px', color: '#1E293B', fontWeight: 500, lineHeight: 1.45 }}>
                      {pt}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          className="rounded-xl px-6 py-4 mt-4 flex items-center justify-between"
          style={{ backgroundColor: '#EFF6FF', border: '1px solid #60A5FA' }}
        >
          <span style={{ fontSize: '14.5px', fontWeight: 800, color: '#1E3A8A' }}>
            Đồng nhất trải nghiệm Cloud &amp; On-Premise:
          </span>
          <span style={{ fontSize: '14px', color: '#1E293B' }}>
            Sau khi cài đặt xong, cả hai phương án vận hành chung một bộ mã nguồn, cùng Studio, báo cáo và MCP AI.
          </span>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 3: 2. Năm template khởi tạo + Trống
 */
export function VeCat03TemplatesOverview() {
  const rows = [
    ['Kế toán Việt Nam', '33', '9 (KT-001…009)', 'Hệ thống tài khoản theo chế độ, 12 kỳ, chứng từ, sổ cái, thuế GTGT, B01, B02'],
    ['CRM - Khách hàng', '8', '3 (CRM-001…003)', 'Khách tiềm năng, khách hàng, liên hệ, cơ hội, phễu 6 giai đoạn, lịch chăm sóc'],
    ['Bán hàng & Kho', '15', '3 (BK-001…003)', 'Hàng hóa, đơn bán, đơn mua, phiếu nhập xuất, thẻ kho, tồn kho'],
    ['Nhân sự & Tiền lương', '12', '3 (HR-001…003)', 'Hồ sơ, phòng ban, hợp đồng, chấm công, bảng lương, BHXH và thuế TNCN'],
    ['Quản lý dự án', '7', '3 (PM-001…003)', 'Dự án, mốc, công việc, timesheet, rủi ro, vấn đề'],
    ['Trống (Blank)', '0', '0', 'Không cài sẵn đối tượng, tự dựng từ đầu bằng Studio hoặc AI Agent'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="2. Năm template khởi tạo & Tùy chọn bắt đầu từ trang trống"
      subtitle="Tổng 75 đối tượng trong template + 8 mẫu bán hàng lõi + 4 minh họa sổ cái = 87 đối tượng nghiệp vụ & 28 báo cáo"
      footerLeft={CAT_FOOTER}
      footerRight="3 / 8"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-5 py-3 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '13.8px' }}
          >
            <div className="col-span-3">Template</div>
            <div className="col-span-1 text-center">Đối tượng</div>
            <div className="col-span-2 text-center">Báo cáo</div>
            <div className="col-span-6">Nội dung khởi tạo chính</div>
          </div>
          <div className="divide-y divide-slate-200">
            {rows.map(([tpl, obj, rep, desc], i) => (
              <div
                key={tpl}
                className="grid grid-cols-12 px-5 py-3 items-center"
                style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
              >
                <div className="col-span-3 font-extrabold text-[#1E3A8A]" style={{ fontSize: '13.8px' }}>{tpl}</div>
                <div className="col-span-1 text-center font-mono text-sm font-extrabold text-[#EA580C] tabular-nums">{obj}</div>
                <div className="col-span-2 text-center font-mono text-xs font-bold text-[#0D9488]">{rep}</div>
                <div className="col-span-6 text-[#334155]" style={{ fontSize: '13.2px', lineHeight: 1.4 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="rounded-xl px-5 py-3.5 mt-4"
          style={{ backgroundColor: '#FFF7ED', border: '1px solid #FDBA74' }}
        >
          <span style={{ fontSize: '13.5px', fontWeight: 800, color: '#9A3412' }}>Nguyên tắc sạch số liệu: </span>
          <span style={{ fontSize: '13.4px', color: '#7C2D12' }}>
            Mỗi template chỉ seed sẵn danh mục, chứng từ và báo cáo — tuyệt đối không seed số liệu nghiệp vụ giả (đơn hàng, số dư). Số dư đầu kỳ do kế toán tự lập phiếu rồi ghi sổ.
          </span>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 4: 2.1 Kế toán Việt Nam (33 đối tượng · 9 báo cáo)
 */
export function VeCat04AccountingModule() {
  const regimes = [
    ['TT99/2025', 'Doanh nghiệp từ đầu năm 2026', '215 tài khoản · B01 gồm 38 chỉ tiêu · Báo cáo B02'],
    ['TT133/2016', 'Doanh nghiệp nhỏ và vừa (SME)', '121 tài khoản · B01-DNN gồm 27 chỉ tiêu'],
    ['TT88/2021', 'Hộ kinh doanh', 'Bộ sổ S1–S7 · Hóa đơn hạch toán trực tiếp như tiền mặt'],
    ['TT200/2014', 'Giữ để đọc dữ liệu lịch sử', 'Không khuyến nghị tạo cho năm tài chính mới từ 2026'],
  ];

  const entities = [
    'Hệ thống tài khoản',
    'Đơn vị kế toán',
    'Kỳ kế toán (12 kỳ)',
    'Phiếu thu & Phiếu chi',
    'Phiếu kế toán tổng hợp',
    'Hóa đơn bán hàng',
    'Hóa đơn mua hàng',
    'Sổ cái (General Ledger)',
    'Số dư đầu kỳ',
    'Chỉ tiêu BCTC (B01, B02)',
    'Biểu thuế TNCN',
    'Tỷ lệ đóng bảo hiểm',
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="2.1 Module Kế toán Việt Nam (33 đối tượng · 9 báo cáo KT-001…009)"
      subtitle="Chọn một chế độ kế toán lúc khởi tạo — hệ thống tài khoản, chỉ tiêu báo cáo và bút toán tự đi theo chế độ đó"
      footerLeft={CAT_FOOTER}
      footerRight="4 / 8"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-5 py-3 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '13.8px' }}
          >
            <div className="col-span-2">Chế độ</div>
            <div className="col-span-4">Đối tượng áp dụng</div>
            <div className="col-span-6">Cấu hình tài khoản &amp; mẫu biểu</div>
          </div>
          <div className="divide-y divide-slate-200">
            {regimes.map(([code, target, note], i) => (
              <div
                key={code}
                className="grid grid-cols-12 px-5 py-3 items-center"
                style={{ backgroundColor: i === 0 ? '#EFF6FF' : i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
              >
                <div className="col-span-2 font-mono font-extrabold text-[#1D4ED8]" style={{ fontSize: '14px' }}>{code}</div>
                <div className="col-span-4 font-bold text-[#0F172A]" style={{ fontSize: '13.5px' }}>{target}</div>
                <div className="col-span-6 text-[#334155]" style={{ fontSize: '13.4px' }}>{note}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#0F172A', marginBottom: '10px' }}>
            Đối tượng nghiệp vụ tiêu biểu trong Template Kế toán Việt Nam:
          </div>
          <div className="grid grid-cols-4 gap-2.5">
            {entities.map((e) => (
              <div
                key={e}
                className="rounded-lg bg-white px-3.5 py-2.5 text-center font-semibold text-[#1E3A8A]"
                style={{ border: '1px solid #93C5FD', fontSize: '12.8px' }}
              >
                {e}
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 5: 2.2 CRM & 2.3 Bán hàng & Kho
 */
export function VeCat05CrmAndSales() {
  return (
    <SlideFrameLight
      brand="vibeerp"
      title="2.2 CRM Khách hàng & 2.3 Bán hàng — Kho"
      subtitle="Quản trị trọn vòng đời từ khách tiềm năng tới đơn hàng, xuất nhập tồn kho an toàn tuyệt đối"
      footerLeft={CAT_FOOTER}
      footerRight="5 / 8"
    >
      <div className="grid grid-cols-2 gap-6 h-full py-1">
        {/* CRM */}
        <div
          className="rounded-2xl bg-white overflow-hidden flex flex-col"
          style={{ border: '1px solid #4ADE80' }}
        >
          <div
            className="px-6 py-4 text-white flex items-center justify-between"
            style={{ background: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)' }}
          >
            <div>
              <div style={{ fontSize: '12px', opacity: 0.9, fontWeight: 700 }}>8 đối tượng · 3 báo cáo (CRM-001…003)</div>
              <div style={{ fontSize: '19px', fontWeight: 800 }}>2.2 CRM — Khách hàng</div>
            </div>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#0F766E' }}>Đối tượng tiêu biểu:</div>
              <div className="grid grid-cols-2 gap-2.5 mt-3">
                {[
                  'Khách tiềm năng (Lead)',
                  'Khách hàng',
                  'Người liên hệ',
                  'Cơ hội bán hàng',
                  'Hoạt động chăm sóc',
                  'Nguồn khách hàng',
                  'Ngành nghề',
                  'Giai đoạn phễu',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-lg px-3 py-2 text-[13px] font-semibold text-[#0F172A]"
                    style={{ backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-xl p-4" style={{ backgroundColor: '#ECFDF5', border: '1px solid #6EE7B7' }}>
              <div style={{ fontSize: '13px', fontWeight: 800, color: '#065F46' }}>Dữ liệu danh mục seed sẵn:</div>
              <div style={{ fontSize: '13px', color: '#047857', marginTop: '3px' }}>
                6 giai đoạn phễu bán hàng · 6 nguồn khách hàng · 9 nhóm ngành nghề chuẩn hóa.
              </div>
            </div>
          </div>
        </div>

        {/* Bán hàng & Kho */}
        <div
          className="rounded-2xl bg-white overflow-hidden flex flex-col"
          style={{ border: '1px solid #60A5FA' }}
        >
          <div
            className="px-6 py-4 text-white flex items-center justify-between"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}
          >
            <div>
              <div style={{ fontSize: '12px', opacity: 0.9, fontWeight: 700 }}>15 đối tượng · 3 báo cáo (BK-001…003)</div>
              <div style={{ fontSize: '19px', fontWeight: 800 }}>2.3 Bán hàng &amp; Kho</div>
            </div>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#1E3A8A' }}>Đối tượng tiêu biểu:</div>
              <div className="grid grid-cols-2 gap-2.5 mt-3">
                {[
                  'Hàng hóa & Nhóm hàng',
                  'Đơn vị tính & Kho',
                  'Đơn bán hàng',
                  'Đơn mua hàng',
                  'Phiếu nhập kho',
                  'Phiếu xuất kho',
                  'Thẻ kho & Tồn kho',
                  'Khách hàng · NCC · Bảng giá',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-lg px-3 py-2 text-[13px] font-semibold text-[#0F172A]"
                    style={{ backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE' }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-xl p-4" style={{ backgroundColor: '#FFF7ED', border: '1px solid #FDBA74' }}>
              <div style={{ fontSize: '13px', fontWeight: 800, color: '#9A3412' }}>Ràng buộc toàn vẹn tồn kho:</div>
              <div style={{ fontSize: '13px', color: '#7C2D12', marginTop: '3px' }}>
                Tự động chặn ghi kho nếu làm phát sinh tồn âm; chặn bỏ ghi kho phiếu nhập nếu lô hàng đã được xuất.
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 6: 2.4 Nhân sự & Tiền lương + 2.5 Quản lý dự án
 */
export function VeCat06HrAndProjects() {
  return (
    <SlideFrameLight
      brand="vibeerp"
      title="2.4 Nhân sự — Tiền lương & 2.5 Quản lý Dự án"
      subtitle="Tham số bảo hiểm & thuế TNCN lưu theo ngày hiệu lực; quản trị dự án, mốc công việc và rủi ro trên cùng dữ liệu"
      footerLeft={CAT_FOOTER}
      footerRight="6 / 8"
    >
      <div className="grid grid-cols-2 gap-6 h-full py-1">
        {/* HR */}
        <div className="rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #FB923C' }}>
          <div
            className="px-6 py-4 text-white"
            style={{ background: 'linear-gradient(90deg, #F59E0B 0%, #EA580C 100%)' }}
          >
            <div style={{ fontSize: '12px', opacity: 0.92, fontWeight: 700 }}>12 đối tượng · 3 báo cáo (HR-001…003)</div>
            <div style={{ fontSize: '19px', fontWeight: 800 }}>2.4 Nhân sự &amp; Tiền lương</div>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#C2410C' }}>Đối tượng tiêu biểu:</div>
              <div className="grid grid-cols-2 gap-2.5 mt-3">
                {[
                  'Hồ sơ nhân viên',
                  'Phòng ban',
                  'Chức danh',
                  'Hợp đồng lao động',
                  'Chấm công tháng',
                  'Bảng lương',
                  'Phụ cấp nhân sự',
                  'Danh mục ngày lễ',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-lg px-3 py-2 text-[13px] font-semibold text-[#0F172A]"
                    style={{ backgroundColor: '#FFF7ED', border: '1px solid #FED7AA' }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-xl p-4" style={{ backgroundColor: '#FEF3C7', border: '1px solid #FCD34D' }}>
              <div style={{ fontSize: '13px', fontWeight: 800, color: '#92400E' }}>Cấu hình chính sách linh hoạt:</div>
              <div style={{ fontSize: '13px', color: '#78350F', marginTop: '3px' }}>
                Tham số tỷ lệ BHXH và biểu thuế TNCN 2026 lưu dưới dạng dữ liệu có ngày hiệu lực, không viết cứng trong mã nguồn.
              </div>
            </div>
          </div>
        </div>

        {/* Project Management */}
        <div className="rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #A78BFA' }}>
          <div
            className="px-6 py-4 text-white"
            style={{ background: 'linear-gradient(90deg, #6D28D9 0%, #4F46E5 100%)' }}
          >
            <div style={{ fontSize: '12px', opacity: 0.92, fontWeight: 700 }}>7 đối tượng · 3 báo cáo (PM-001…003)</div>
            <div style={{ fontSize: '19px', fontWeight: 800 }}>2.5 Quản lý Dự án</div>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#5B21B6' }}>Đối tượng tiêu biểu:</div>
              <div className="grid grid-cols-2 gap-2.5 mt-3">
                {[
                  'Hồ sơ dự án',
                  'Thành viên dự án',
                  'Mốc tiến độ (Milestone)',
                  'Công việc (Task)',
                  'Ghi nhận giờ (Timesheet)',
                  'Rủi ro dự án',
                  'Vấn đề phát sinh (Issue)',
                  'Phân loại dự án',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-lg px-3 py-2 text-[13px] font-semibold text-[#0F172A]"
                    style={{ backgroundColor: '#F5F3FF', border: '1px solid #DDD6FE' }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-xl p-4" style={{ backgroundColor: '#EDE9FE', border: '1px solid #C4B5FD' }}>
              <div style={{ fontSize: '13px', fontWeight: 800, color: '#4C1D95' }}>Mở rộng gắn với Kế toán &amp; CRM:</div>
              <div style={{ fontSize: '13px', color: '#5B21B6', marginTop: '3px' }}>
                Liên kết trực tiếp trường mã dự án sang hợp đồng, đơn hàng và phiếu kế toán trên Studio mà không cần tích hợp rời.
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 7: 3. Chín năng lực lõi dùng chung cho mọi module
 */
export function VeCat07CoreCapabilities() {
  const caps = [
    ['Thiết kế đối tượng', 'Studio trên web: trường, kiểu dữ liệu, quan hệ, công thức, quy tắc và bố cục màn hình.', '#1D4ED8'],
    ['Kế thừa schema', 'BaseObject, AuditedBaseObject, BaseDocument; trường kế thừa không ghi lặp lại vào file con.', '#0284C7'],
    ['Màn hình tự sinh', 'Danh sách, chi tiết, subgrid cha-con, bộ lọc nhiều điều kiện và chọn cột hiển thị.', '#0D9488'],
    ['Báo cáo & Mẫu in', '28 báo cáo dựng sẵn; trình thiết kế mẫu in kéo thả; xuất PDF, Excel, CSV và JSON.', '#16A34A'],
    ['Quy tắc nghiệp vụ', 'Biểu thức expr-lang cùng helper SUM, COUNT, LEN, AVG chạy đồng nhất cả backend & frontend.', '#EA580C'],
    ['Phân quyền sâu', 'Theo menu, chứng từ, trường, nút bấm; lọc phạm vi công ty hoặc chi nhánh ngay trong truy vấn.', '#DC2626'],
    ['Nhật ký kiểm toán', 'Ghi chênh lệch từng lần sửa, hỗ trợ khóa sổ theo kỳ và chặn ghi chứng từ lùi ngày.', '#7C3AED'],
    ['MCP cho AI Agent', 'Tự sinh tool từ schema; AI đọc, tạo, sửa và chạy báo cáo trong đúng quyền người gọi.', '#0F172A'],
    ['Đa ngôn ngữ', 'Hỗ trợ chuyển đổi trọn vẹn giao diện tiếng Việt và tiếng Anh cho doanh nghiệp có chuyên gia nước ngoài.', '#0369A1'],
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="3. Chín năng lực lõi dùng chung cho mọi module"
      subtitle="Mọi đối tượng dựng mới trên Studio tự động thừa hưởng toàn bộ nền tảng quy tắc, báo cáo, phân quyền và MCP"
      footerLeft={CAT_FOOTER}
      footerRight="7 / 8"
    >
      <div className="grid grid-cols-3 gap-4 py-1">
        {caps.map(([title, desc, color]) => (
          <div
            key={title}
            className="rounded-2xl bg-white p-4 flex flex-col justify-between"
            style={{ border: '1px solid #CBD5E1', borderTop: `5px solid ${color}`, minHeight: '146px' }}
          >
            <div>
              <div style={{ fontSize: '15px', fontWeight: 800, color }}>{title}</div>
              <p style={{ fontSize: '13px', color: '#334155', marginTop: '7px', lineHeight: 1.45 }}>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Catalog Slide 8: 4. Nền tảng Platform & License + 5. Chưa nằm trong phạm vi
 */
export function VeCat08PlatformAndOutOfScope() {
  const platformItems = [
    ['Đăng ký & Đăng nhập', 'Tài khoản Platform xác thực qua AWS Cognito hoặc tài khoản nội bộ.'],
    ['Provision Cloud', 'Tạo VPS riêng trên Vultr, Cloudflare Tunnel, SSL tự động, subdomain {slug}.vibeerp.com.'],
    ['License On-Premise', 'Key gắn thiết bị, xác thực outbound HTTPS khi khởi động, fail-closed nếu bật kiểm tra.'],
    ['Sao lưu Cloudflare R2', 'Chính sách sao lưu tự động lên Cloudflare R2 có bảng theo dõi từng bản.'],
    ['Bảo vệ quản trị', 'Đăng nhập hai lớp (2FA) cho tài khoản admin, khóa đăng nhập tenant sau nhiều lần sai.'],
    ['Quản lý phiên bản', 'Bảng erp_releases quản lý theo SemVer, tenant cloud pin phiên bản ổn định.'],
  ];

  const outOfScope = [
    'Kết nối hóa đơn điện tử, HTKK và chữ ký số',
    'Đánh giá lại chênh lệch tỷ giá cuối kỳ tự động',
    'Năm tài chính lệch tháng Một khi nhóm báo cáo theo kỳ',
    'Quyền vượt khóa sổ (đang chờ chốt chính sách kiểm toán)',
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="4. Nền tảng Platform — License & 5. Hạng mục ngoài phạm vi"
      subtitle="Quản trị hạ tầng tập trung qua Platform và minh bạch 4 mục chưa nằm trong phạm vi sản phẩm chuẩn"
      footerLeft={CAT_FOOTER}
      footerRight="8 / 8"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1">
        <div className="col-span-7">
          <div className="rounded-2xl bg-white overflow-hidden h-full" style={{ border: '1px solid #CBD5E1' }}>
            <div
              className="px-5 py-3 text-white font-bold"
              style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '14px' }}
            >
              4. Nền tảng quản trị Platform &amp; License
            </div>
            <div className="divide-y divide-slate-200">
              {platformItems.map(([k, v], i) => (
                <div
                  key={k}
                  className="grid grid-cols-12 px-5 py-3.5 items-center"
                  style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
                >
                  <div className="col-span-4 font-extrabold text-[#1E3A8A]" style={{ fontSize: '13.2px' }}>{k}</div>
                  <div className="col-span-8 text-[#334155]" style={{ fontSize: '13px', lineHeight: 1.4 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between gap-4">
          <div
            className="rounded-2xl bg-white p-6 flex-1 flex flex-col justify-between"
            style={{ border: '1px solid #FDBA74', borderTop: '7px solid #EA580C' }}
          >
            <div>
              <div style={{ fontSize: '16.5px', fontWeight: 800, color: '#9A3412' }}>
                5. Chưa nằm trong phạm vi chuẩn
              </div>
              <p style={{ fontSize: '12.8px', color: '#7C2D12', marginTop: '4px' }}>
                Ghi nhận công khai theo <span className="font-mono font-semibold">no-ky-thuat-core-framework.md</span> và nêu rõ trong Proposal:
              </p>
              <div className="mt-4 space-y-3">
                {outOfScope.map((item, idx) => (
                  <div
                    key={item}
                    className="rounded-xl px-4 py-3 flex items-start gap-3"
                    style={{ backgroundColor: '#FFF7ED', border: '1px solid #FED7AA' }}
                  >
                    <span className="font-mono text-xs font-extrabold text-[#EA580C] mt-0.5">0{idx + 1}</span>
                    <span style={{ fontSize: '13.2px', fontWeight: 600, color: '#7C2D12', lineHeight: 1.4 }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

export const VIBEERP_CATALOG_SECTIONS = [
  { id: 'cover', label: 'Tổng quan', startSlide: 1 },
  { id: 'templates', label: '5 Template', startSlide: 3 },
  { id: 'modules', label: 'Chi tiết Module', startSlide: 4 },
  { id: 'core', label: 'Năng lực lõi', startSlide: 7 },
  { id: 'platform', label: 'Platform & Phạm vi', startSlide: 8 },
];

export const VIBEERP_CATALOG_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Bìa — VibeERP Product Catalog', theme: 'dark', component: VeCat01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Cấu trúc', shortTitle: '1. Platform & ERP Runtime', theme: 'light', component: VeCat02TwoParts },
  { pageNumber: 3, section: 'overview', sectionLabel: 'Template', shortTitle: '2. Năm template & 87 đối tượng', theme: 'light', component: VeCat03TemplatesOverview },
  { pageNumber: 4, section: 'architecture', sectionLabel: 'Kế toán VN', shortTitle: '2.1 Kế toán Việt Nam (33 đối tượng)', theme: 'light', component: VeCat04AccountingModule },
  { pageNumber: 5, section: 'architecture', sectionLabel: 'CRM & Kho', shortTitle: '2.2 CRM & 2.3 Bán hàng — Kho', theme: 'light', component: VeCat05CrmAndSales },
  { pageNumber: 6, section: 'architecture', sectionLabel: 'HR & Dự án', shortTitle: '2.4 Nhân sự & 2.5 Quản lý Dự án', theme: 'light', component: VeCat06HrAndProjects },
  { pageNumber: 7, section: 'security', sectionLabel: 'Năng lực lõi', shortTitle: '3. Chín năng lực lõi dùng chung', theme: 'light', component: VeCat07CoreCapabilities },
  { pageNumber: 8, section: 'results', sectionLabel: 'Platform', shortTitle: '4. Platform/License & 5. Ngoài phạm vi', theme: 'light', component: VeCat08PlatformAndOutOfScope },
];
