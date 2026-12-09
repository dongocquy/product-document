import React from 'react';
import { SlideFrameLight, UseCaseSection } from '../SlidePrimitives';

/**
 * VibeERP Slide 6: Ghi sổ nằm trong cùng giao dịch, lệch một đồng là không lưu được
 */
export function VeSlide06AtomicLedger() {
  const checks = [
    {
      step: '01',
      title: 'Kiểm tra cân đối Nợ — Có nghiêm ngặt',
      detail: 'Phiếu kế toán kiểm tổng Nợ bằng tổng Có trước khi ghi; lệch 1 đồng hệ thống từ chối lưu.',
      accent: '#1D4ED8',
    },
    {
      step: '02',
      title: 'Tài khoản hạch toán & Kỳ đang mở',
      detail: 'Chỉ chấp nhận tài khoản hạch toán chi tiết; ngày chứng từ phải nằm trong kỳ kế toán đang mở.',
      accent: '#0284C7',
    },
    {
      step: '03',
      title: 'Ghi sổ & Bỏ ghi sổ đồng bộ tuyệt đối',
      detail: 'Ghi sổ sinh dòng sổ cái trong cùng DB transaction; lỗi giữa chừng rollback toàn bộ. Bỏ ghi sổ xóa đúng các dòng đó.',
      accent: '#0D9488',
    },
    {
      step: '04',
      title: 'Hóa đơn mua bán hạch toán tự động',
      detail: 'Hóa đơn mua/bán tự sinh bút toán vào thẳng công nợ, doanh thu hoặc chi phí và thuế GTGT.',
      accent: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Ghi sổ nằm trong cùng giao dịch, lệch một đồng là không lưu được"
      subtitle="Đảm bảo toàn vẹn sổ cái tuyệt đối — Không thể lưu chứng từ thiếu dòng hoặc xóa tay dòng sổ cái"
      footerRight="6 / 15"
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        {/* Left: Atomic Transaction Flow */}
        <div className="col-span-7 space-y-3.5">
          {checks.map((c) => (
            <div
              key={c.step}
              className="rounded-2xl bg-white px-5 py-4 flex items-start gap-4"
              style={{
                border: '1px solid #CBD5E1',
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
              }}
            >
              <div
                className="w-10 h-10 rounded-xl text-white font-mono font-extrabold text-sm flex items-center justify-center shrink-0 mt-0.5"
                style={{ backgroundColor: c.accent }}
              >
                {c.step}
              </div>
              <div className="min-w-0">
                <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#0F172A', lineHeight: 1.25 }}>
                  {c.title}
                </h3>
                <p style={{ fontSize: '13.8px', color: '#475569', marginTop: '4px', lineHeight: 1.42 }}>
                  {c.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Ledger Guarantee Panel */}
        <div className="col-span-5 h-full flex items-center">
          <div
            className="relative w-full rounded-2xl overflow-hidden"
            style={{
              backgroundColor: '#F3F6FA',
              border: '1px solid #93C5FD',
              boxShadow: '0 6px 20px rgba(30, 58, 138, 0.06)',
              minHeight: '420px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              className="absolute left-0 top-0 bottom-0"
              style={{
                width: '10px',
                background: 'linear-gradient(180deg, #1E3A8A 0%, #0284C7 55%, #38BDF8 100%)',
              }}
            />
            <div className="flex-1 flex flex-col justify-between pl-10 pr-6 py-6">
              <div>
                <h2
                  style={{
                    fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                    fontSize: '17.5px',
                    fontWeight: 800,
                    color: '#0284C7',
                    textTransform: 'uppercase',
                  }}
                >
                  Cơ chế Giao dịch Nguyên tử (ACID)
                </h2>
                <p
                  style={{
                    marginTop: '6px',
                    fontSize: '13.5px',
                    fontStyle: 'italic',
                    color: '#3B82F6',
                    fontWeight: 500,
                  }}
                >
                  Bảo vệ dữ liệu cho Kế toán trưởng
                </p>

                <div className="mt-5 rounded-xl bg-slate-950 text-slate-100 p-4 font-mono text-[12px] space-y-2">
                  <div className="text-sky-400 font-bold">BEGIN TRANSACTION</div>
                  <div className="text-slate-300">1. Assert(SUM(Nợ) == SUM(Có))</div>
                  <div className="text-slate-300">2. Assert(Kỳ kế toán == ĐANG MỞ)</div>
                  <div className="text-slate-300">3. Lưu Chứng từ + Sinh Sổ cái</div>
                  <div className="text-emerald-400 font-bold">COMMIT · Hoặc ROLLBACK toàn bộ</div>
                </div>

                <div className="mt-5">
                  <UseCaseSection
                    title="Nguyên tắc bảo vệ sổ cái"
                    bullets={[
                      'Không xóa được dòng sổ cái trực tiếp qua màn hình',
                      'Muốn sửa chứng từ đã ghi sổ, bắt buộc thực hiện thao tác Bỏ ghi sổ',
                    ]}
                  />
                </div>
              </div>

              <div
                className="rounded-xl px-4 py-2.5 text-center"
                style={{
                  background: 'linear-gradient(180deg, #FEF3C7 0%, #FDE68A 48%, #F5B864 100%)',
                  border: '1.5px solid #B45309',
                  color: '#9A3412',
                  fontSize: '14px',
                  fontWeight: 700,
                }}
              >
                0 sai lệch giữa chứng từ gốc và sổ cái
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * VibeERP Slide 7: Chọn chế độ kế toán một lần, tài khoản và bút toán đi theo chế độ đó
 */
export function VeSlide07AccountingRegimes() {
  const regimes = [
    {
      code: 'TT99/2025',
      scope: 'Chế độ kế toán Doanh nghiệp mới',
      headerGradient: 'linear-gradient(90deg, #5BB7EB 0%, #0D47A1 100%)',
      borderColor: '#3B82F6',
      bulletColor: '#2563EB',
      bullets: [
        'Chuẩn bị sẵn sàng cho doanh nghiệp áp dụng từ đầu năm 2026',
        'Hệ thống tài khoản & bút toán ngầm định bám sát thông tư mới',
        'Tự động ánh xạ công nợ, doanh thu, chi phí và thuế GTGT',
      ],
    },
    {
      code: 'TT133/2016',
      scope: 'Doanh nghiệp nhỏ và vừa (SME)',
      headerGradient: 'linear-gradient(90deg, #0D9488 0%, #6CD158 100%)',
      borderColor: '#4ADE80',
      bulletColor: '#16A34A',
      bullets: [
        'Hệ thống tài khoản rút gọn phù hợp doanh nghiệp SME Việt Nam',
        'Cùng bộ chứng từ chuẩn, tự động định khoản theo hệ TK TT133',
        'Giảm sai sót định khoản thủ công khi hạch toán hằng ngày',
      ],
    },
    {
      code: 'TT88/2021',
      scope: 'Chế độ kế toán Hộ kinh doanh',
      headerGradient: 'linear-gradient(90deg, #F86D5E 0%, #FDBA74 100%)',
      borderColor: '#FDBA74',
      bulletColor: '#F43F5E',
      bullets: [
        'Hóa đơn được hạch toán trực tiếp theo dòng tiền như tiền mặt',
        'Không phát sinh công nợ và thuế GTGT được khấu trừ',
        'Hóa đơn mua vào tự động cộng thẳng vào chi phí hợp lệ',
      ],
    },
    {
      code: 'TT200/2014',
      scope: 'Dữ liệu lịch sử & Chuyển tiếp',
      headerGradient: 'linear-gradient(90deg, #6EA0F7 0%, #99EEF5 100%)',
      borderColor: '#7DD3FC',
      bulletColor: '#60A5FA',
      bullets: [
        'Giữ đầy đủ hệ tài khoản TT200/2014 để đọc và đối chiếu dữ liệu cũ',
        'Hỗ trợ chuyển đổi kỳ kế toán mượt mà mà không mất lịch sử',
        'Thống nhất tra cứu trên cùng một giao diện quản trị',
      ],
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Chọn chế độ kế toán một lần, tài khoản và bút toán đi theo chế độ đó"
      subtitle="Cùng một hệ thống và bộ chứng từ — Tự động điều chỉnh tài khoản ngầm định theo thông tư đã chọn"
      footerRight="7 / 15"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-2 gap-6">
          {regimes.map((r) => (
            <div
              key={r.code}
              className="rounded-2xl bg-white overflow-hidden flex flex-col"
              style={{
                border: `1px solid ${r.borderColor}`,
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
              }}
            >
              <div
                className="px-6 py-4 text-center text-white"
                style={{ background: r.headerGradient }}
              >
                <h3
                  style={{
                    fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                    fontSize: '22px',
                    fontWeight: 800,
                    lineHeight: 1.2,
                  }}
                >
                  {r.code}
                </h3>
                <div style={{ fontSize: '13.5px', fontStyle: 'italic', opacity: 0.94, marginTop: '3px' }}>
                  {r.scope}
                </div>
              </div>

              <div className="px-7 py-5 bg-white flex-1">
                <ul className="space-y-3">
                  {r.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        className="shrink-0 mt-1.5"
                        style={{
                          width: '6.5px',
                          height: '6.5px',
                          backgroundColor: r.bulletColor,
                          display: 'inline-block',
                        }}
                      />
                      <span style={{ fontSize: '14.8px', color: '#1E293B', lineHeight: 1.4 }}>
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-3" style={{ fontSize: '15px', color: '#B43B24', fontWeight: 700 }}>
          Thiết lập đúng chế độ ngay từ đầu — Loại bỏ việc phải chỉnh tay từng bút toán về sau.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * VibeERP Slide 8: B01 và B02 tính thẳng từ sổ cái, không qua bảng tính trung gian
 */
export function VeSlide08FinancialReports() {
  const reports = [
    { code: 'NKC', name: 'Nhật ký chung', desc: 'Liệt kê toàn bộ bút toán phát sinh theo trình tự thời gian' },
    { code: 'SCT', name: 'Sổ chi tiết tài khoản', desc: 'Theo dõi phát sinh Nợ/Có và số dư lũy kế từng tài khoản' },
    { code: 'CĐSPS', name: 'Bảng cân đối số phát sinh', desc: 'Tổng hợp số dư đầu kỳ, phát sinh trong kỳ và dư cuối kỳ' },
    { code: 'B01', name: 'Bảng cân đối kế toán', desc: 'Đọc trực tiếp số dư sổ cái · Kèm dòng kiểm tra Tổng Tài sản − Tổng Nguồn vốn = 0' },
    { code: 'B02', name: 'Báo cáo kết quả kinh doanh', desc: 'Tổng hợp trực tiếp doanh thu, chi phí và lợi nhuận từ sổ cái' },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="B01 và B02 tính thẳng từ sổ cái, không qua bảng tính trung gian"
      subtitle="Đọc trực tiếp số dư & phát sinh trên sổ cái — Xuất PDF/Excel chuẩn mẫu, in mã vạch và QR"
      footerRight="8 / 15"
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        {/* Left: Direct Ledger Reports Stack */}
        <div className="col-span-7 space-y-3">
          {reports.map((rep) => (
            <div
              key={rep.code}
              className="rounded-xl bg-white px-5 py-3.5 flex items-center gap-4"
              style={{
                border: rep.code === 'B01' || rep.code === 'B02' ? '1.5px solid #3B82F6' : '1px solid #CBD5E1',
                backgroundColor: rep.code === 'B01' ? '#EFF6FF' : '#FFFFFF',
                boxShadow: '0 4px 10px rgba(15, 23, 42, 0.04)',
              }}
            >
              <div
                className="w-16 py-2 rounded-lg text-center font-mono text-sm font-extrabold text-white shrink-0"
                style={{
                  background:
                    rep.code === 'B01' || rep.code === 'B02'
                      ? 'linear-gradient(135deg, #1D4ED8 0%, #0284C7 100%)'
                      : '#334155',
                }}
              >
                {rep.code}
              </div>
              <div className="min-w-0">
                <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#0F172A' }}>{rep.name}</div>
                <div style={{ fontSize: '13.2px', color: '#475569', marginTop: '2px', lineHeight: 1.38 }}>
                  {rep.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Report Designer & Printing Capabilities */}
        <div className="col-span-5 h-full flex items-center">
          <div
            className="relative w-full rounded-2xl overflow-hidden"
            style={{
              backgroundColor: '#F3F6FA',
              border: '1px solid #93C5FD',
              boxShadow: '0 6px 20px rgba(30, 58, 138, 0.06)',
              minHeight: '420px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              className="absolute left-0 top-0 bottom-0"
              style={{
                width: '10px',
                background: 'linear-gradient(180deg, #1E3A8A 0%, #0284C7 55%, #38BDF8 100%)',
              }}
            />
            <div className="flex-1 flex flex-col justify-between pl-10 pr-6 py-6">
              <div>
                <h2
                  style={{
                    fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                    fontSize: '17.5px',
                    fontWeight: 800,
                    color: '#0284C7',
                    textTransform: 'uppercase',
                  }}
                >
                  THIẾT KẾ &amp; IN ẤN BÁO CÁO CHUẨN MẪU
                </h2>
                <p
                  style={{
                    marginTop: '6px',
                    fontSize: '13.5px',
                    fontStyle: 'italic',
                    color: '#3B82F6',
                    fontWeight: 500,
                  }}
                >
                  Không còn cảnh xuất Excel rồi căn chỉnh lại tay
                </p>

                <div className="mt-5">
                  <UseCaseSection
                    title="Kiểm soát số liệu tự động"
                    bullets={[
                      'Dòng kiểm tra B01: Tổng Tài sản − Tổng Nguồn vốn = 0 xác nhận hai bên khớp hoàn toàn',
                      'Số liệu phản ánh tức thời ngay khi chứng từ được ghi sổ',
                    ]}
                  />
                  <UseCaseSection
                    title="Động cơ báo cáo dạng Band"
                    bullets={[
                      'Thiết kế báo cáo và mẫu in chứng từ dạng band trực quan',
                      'Xuất trực tiếp PDF và Excel giữ nguyên định dạng',
                      'Font tiếng Việt nhúng sẵn, hỗ trợ in mã vạch và mã QR',
                    ]}
                  />
                </div>
              </div>

              <div
                className="rounded-xl px-4 py-2.5 text-center"
                style={{
                  background: 'linear-gradient(180deg, #FEF3C7 0%, #FDE68A 48%, #F5B864 100%)',
                  border: '1.5px solid #B45309',
                  color: '#9A3412',
                  fontSize: '14px',
                  fontWeight: 700,
                }}
              >
                In thẳng chứng từ &amp; BCTC chuẩn mẫu từ dữ liệu sổ cái
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * VibeERP Slide 9: Phân quyền xuống tới từng trường, từng nút bấm và từng dòng dữ liệu
 */
export function VeSlide09RbacAudit() {
  const permissionLayers = [
    { num: '01', name: 'Loại đối tượng', desc: 'Ai được phép truy cập phân hệ và loại dữ liệu nào' },
    { num: '02', name: 'Chứng từ (Dòng)', desc: 'Lọc theo công ty / chi nhánh ngay trong câu truy vấn SQL' },
    { num: '03', name: 'Từng trường (Field)', desc: 'Cho phép xem hoặc chặn sửa riêng từng cột nhạy cảm (vd: lương)' },
    { num: '04', name: 'Hành động (Button)', desc: 'Phân quyền chi tiết từng nút bấm: tạo, sửa, ghi sổ, duyệt, in' },
    { num: '05', name: 'Menu điều hướng', desc: 'Chỉ hiển thị đúng khu vực làm việc theo vai trò người dùng' },
  ];

  const safeguards = [
    {
      title: 'Nhật ký kiểm toán lưu chênh lệch (Diff Audit)',
      desc: 'Mỗi lần chỉnh sửa lưu rõ giá trị trước — sau, người sửa và thời điểm thực hiện.',
    },
    {
      title: 'Khóa sổ theo kỳ, chặn ghi lùi ngày',
      desc: 'Bảo vệ số liệu các kỳ đã chốt, ngăn thay đổi hoặc hạch toán lùi ngày trái phép.',
    },
    {
      title: 'Áp dụng đồng nhất trên UI, API và Trợ lý AI',
      desc: 'Không chỉ ẩn trên màn hình — mọi giới hạn được cưỡng chế tại tầng truy vấn dữ liệu.',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Phân quyền xuống tới từng trường, từng nút bấm và từng dòng dữ liệu"
      subtitle="Năm lớp phân quyền sâu kết hợp lọc dữ liệu tại tầng truy vấn, nhật ký kiểm toán và khóa sổ theo kỳ"
      footerRight="9 / 15"
    >
      <div className="flex flex-col justify-between h-full py-1">
        {/* Top: 5 Permission Layers */}
        <div className="grid grid-cols-5 gap-3.5">
          {permissionLayers.map((layer) => (
            <div
              key={layer.num}
              className="rounded-2xl bg-white overflow-hidden flex flex-col"
              style={{
                border: '1px solid #93C5FD',
                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)',
              }}
            >
              <div
                className="px-4 py-3 text-white flex items-center justify-between"
                style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}
              >
                <span className="font-mono text-sm font-extrabold">{layer.num}</span>
                <span className="text-xs font-bold opacity-90">Lớp quyền</span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#0F172A', lineHeight: 1.25 }}>
                  {layer.name}
                </div>
                <p style={{ fontSize: '13px', color: '#475569', marginTop: '8px', lineHeight: 1.4 }}>
                  {layer.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Middle: 3 Enforcement Pillars */}
        <div className="grid grid-cols-3 gap-5 mt-4">
          {safeguards.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl bg-white px-5 py-4 flex items-stretch gap-3.5"
              style={{
                border: '1px solid #E2E8F0',
                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)',
              }}
            >
              <div className="shrink-0 rounded-full" style={{ width: '4px', backgroundColor: '#0D9488' }} />
              <div>
                <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#0D9488', lineHeight: 1.25 }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: '13.5px', color: '#334155', marginTop: '5px', lineHeight: 1.4 }}>
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom: Role Examples */}
        <div
          className="rounded-xl px-6 py-3 mt-3 flex items-center justify-between gap-6"
          style={{ backgroundColor: '#EFF6FF', border: '1px solid #93C5FD', fontSize: '13.8px', color: '#1E3A8A' }}
        >
          <span>
            <strong>Kế toán viên:</strong> xem cột lương nhưng không sửa
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong>Thủ quỹ:</strong> chỉ thấy phiếu thu chi chi nhánh mình
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong>Kiểm toán viên:</strong> toàn quyền chỉ đọc
          </span>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * VibeERP Slide 10: Module kế toán Việt Nam dựng bằng khai báo, không sửa lõi
 */
export function VeSlide10ModularVnAccounting() {
  const pillars = [
    {
      num: '01',
      title: 'Đóng gói trọn bộ trong 1 thư mục module',
      badge: '33 Đối tượng · 9 Báo cáo',
      badgeColor: '#1D4ED8',
      ribbon: 'linear-gradient(135deg, #2563EB 0%, #1E3A8A 100%)',
      border: '#3B82F6',
      desc: 'Toàn bộ nghiệp vụ Kế toán Việt Nam phức tạp nhất được khai báo độc lập mà không can thiệp mã nguồn lõi.',
    },
    {
      num: '02',
      title: 'Kết nối lõi qua 3 điểm nối chuẩn hóa',
      badge: 'Manifest · Hook · Report Provider',
      badgeColor: '#0D9488',
      ribbon: 'linear-gradient(135deg, #0D9488 0%, #22C55E 100%)',
      border: '#4ADE80',
      desc: 'Giao tiếp với nền tảng qua tệp manifest khai báo, các điểm hook sự kiện nghiệp vụ và provider cung cấp báo cáo.',
    },
    {
      num: '03',
      title: 'Đã kiểm chứng trên 2 module độc lập',
      badge: 'Bật / Tắt theo từng khách hàng',
      badgeColor: '#EA580C',
      ribbon: 'linear-gradient(135deg, #F59E0B 0%, #EA580C 100%)',
      border: '#FB923C',
      desc: 'Module sổ cái mẫu thứ hai xây dựng bằng đúng cơ chế tương tự; doanh nghiệp chỉ bật đúng các phân hệ cần dùng.',
    },
  ];

  return (
    <SlideFrameLight
      brand="vibeerp"
      title="Module kế toán Việt Nam dựng bằng khai báo, không sửa lõi"
      subtitle="Kiểm chứng kiến trúc mở rộng: Phân hệ nặng nhất dựng được bằng khai báo thì nghiệp vụ riêng sẽ nhẹ hơn nhiều"
      footerRight="10 / 15"
    >
      <div className="flex flex-col justify-between h-full py-2">
        <div className="grid grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div
              key={p.num}
              className="relative rounded-2xl bg-white overflow-hidden flex flex-col justify-between"
              style={{
                border: `1px solid ${p.border}`,
                boxShadow: '0 6px 18px rgba(15, 23, 42, 0.05)',
                minHeight: '320px',
              }}
            >
              <div
                className="absolute top-0 left-0"
                style={{
                  width: '66px',
                  height: '56px',
                  background: p.ribbon,
                  clipPath: 'polygon(0 0, 100% 0, 0 100%)',
                }}
              />
              <span
                className="absolute top-2 left-2.5 tabular-nums text-white"
                style={{ fontSize: '18px', fontWeight: 800, lineHeight: 1 }}
              >
                {p.num}
              </span>

              <div className="px-6 pt-6 pb-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3
                    className="pl-10"
                    style={{
                      fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                      fontSize: '18.5px',
                      fontWeight: 800,
                      color: '#0F172A',
                      lineHeight: 1.3,
                    }}
                  >
                    {p.title}
                  </h3>

                  <div
                    className="mt-4 rounded-lg py-2 px-3 text-center"
                    style={{
                      backgroundColor: '#F1F5F9',
                      color: p.badgeColor,
                      fontSize: '13.5px',
                      fontWeight: 700,
                    }}
                  >
                    {p.badge}
                  </div>

                  <p style={{ fontSize: '14.5px', color: '#334155', marginTop: '16px', lineHeight: 1.5 }}>
                    {p.desc}
                  </p>
                </div>
              </div>

              <div style={{ height: '7px', background: p.ribbon }} />
            </div>
          ))}
        </div>

        {/* Architecture Flow Footer */}
        <div
          className="rounded-2xl px-8 py-4 flex items-center justify-between gap-4"
          style={{ backgroundColor: '#0F172A', color: '#E2E8F0' }}
        >
          <div className="font-mono text-sm">
            <span className="text-sky-400 font-bold">VibeERP Core</span>
            <span className="mx-3 text-slate-500">←→</span>
            <span className="text-emerald-400">manifest + hook + report provider</span>
            <span className="mx-3 text-slate-500">←→</span>
            <span className="text-amber-300 font-bold">modules/vn-accounting (33 ĐT · 9 BC)</span>
          </div>
          <span className="text-xs text-slate-400 shrink-0">
            Kiểm chứng nội bộ · Không sửa mã nguồn lõi
          </span>
        </div>
      </div>
    </SlideFrameLight>
  );
}
