import React from 'react';
import { LancsLogo, SlideFrameDark, SlideFrameLight } from './SlidePrimitives';

/**
 * Slide 7: Phân vai Người dùng — RBAC + ABAC (6 / 10)
 */
export function Slide07UserRoles() {
  const topRoles = [
    {
      num: '01',
      name: 'Chủ tọa',
      badge: 'Điều hành phiên họp',
      badgeText: '#1D4ED8',
      ribbonGradient: 'linear-gradient(135deg, #2563EB 0%, #1E3A8A 100%)',
      borderColor: '#3B82F6',
      bottomGradient: 'linear-gradient(90deg, #1D4ED8 0%, #60A5FA 100%)',
      bulletColor: '#3B82F6',
      bullets: [
        'Mở/đóng phiên · điều khiển nghị sự',
        'Gọi & quản lý danh sách phát biểu',
        'Mở biểu quyết & chốt kết luận',
        'Điều khiển máy chiếu · Ký biên bản',
      ],
    },
    {
      num: '02',
      name: 'Thư ký',
      badge: 'Chuẩn bị & lập biên bản',
      badgeText: '#0D9488',
      ribbonGradient: 'linear-gradient(135deg, #0D9488 0%, #22C55E 100%)',
      borderColor: '#4ADE80',
      bottomGradient: 'linear-gradient(90deg, #0D9488 0%, #65D05B 100%)',
      bulletColor: '#22C55E',
      bullets: [
        'Tạo cuộc họp · soạn nghị sự',
        'Đính kèm & phân loại tài liệu (L0–L3)',
        'Xem lại bản bóc băng AI',
        'Biên tập · trình ký biên bản · Giao việc',
      ],
    },
    {
      num: '03',
      name: 'Đại biểu',
      badge: 'Tham dự & biểu quyết',
      badgeText: '#E11D48',
      ribbonGradient: 'linear-gradient(135deg, #F43F5E 0%, #FB923C 100%)',
      borderColor: '#FDBA74',
      bottomGradient: 'linear-gradient(90deg, #F43F5E 0%, #FDBA74 100%)',
      bulletColor: '#F43F5E',
      bullets: [
        'Xem tài liệu theo mức mật được phép',
        'Đăng ký phát biểu (point-of-order)',
        'Bỏ phiếu biểu quyết',
        'Nhận biên bản & việc được giao',
      ],
    },
  ];

  const bottomRoles = [
    {
      num: '04',
      name: 'Khách',
      ribbonGradient: 'linear-gradient(135deg, #60A5FA 0%, #93C5FD 100%)',
      borderColor: '#93C5FD',
      bottomGradient: 'linear-gradient(90deg, #60A5FA 0%, #A5F3FC 100%)',
      bulletColor: '#60A5FA',
      text: 'Xem nội dung được phép · Không biểu quyết · Không chỉnh sửa',
    },
    {
      num: '05',
      name: 'Admin',
      ribbonGradient: 'linear-gradient(135deg, #FDBA74 0%, #FED7AA 100%)',
      borderColor: '#FED7AA',
      bottomGradient: 'linear-gradient(90deg, #FDBA74 0%, #FFEDD5 100%)',
      bulletColor: '#FDBA74',
      text: 'Quản lý tài khoản & quyền · Cấu hình hệ thống · Giám sát audit log · Phân quyền SSO',
    },
  ];

  return (
    <SlideFrameLight
      title="Phân vai Người dùng — RBAC + ABAC"
      subtitle="Quyền theo vai trò kết hợp thuộc tính (phòng ban, mức mật tài liệu L0–L3)"
      footerRight="6 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        {/* Top Row: 3 Cards */}
        <div className="grid grid-cols-3 gap-6">
          {topRoles.map((role) => (
            <div
              key={role.num}
              className="relative rounded-2xl bg-white overflow-hidden flex flex-col justify-between"
              style={{
                border: `1px solid ${role.borderColor}`,
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
              }}
            >
              {/* Diagonal Number Corner Ribbon */}
              <div
                className="absolute top-0 left-0"
                style={{
                  width: '68px',
                  height: '58px',
                  background: role.ribbonGradient,
                  clipPath: 'polygon(0 0, 100% 0, 0 100%)',
                }}
              />
              <span
                className="absolute top-2 left-2.5 tabular-nums text-white"
                style={{ fontSize: '18px', fontWeight: 800, lineHeight: 1 }}
              >
                {role.num}
              </span>

              <div className="px-6 pt-5 pb-6">
                <h3
                  className="pl-10"
                  style={{
                    fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                    fontSize: '23px',
                    fontWeight: 800,
                    color: '#0F172A',
                  }}
                >
                  {role.name}
                </h3>

                {/* Role Subheader Pill */}
                <div
                  className="mt-3 rounded-full py-2 px-4 text-center"
                  style={{
                    backgroundColor: '#E2E8F0',
                    color: role.badgeText,
                    fontSize: '15.5px',
                    fontWeight: 700,
                  }}
                >
                  {role.badge}
                </div>

                {/* Bullets */}
                <ul className="mt-4 space-y-3.5">
                  {role.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        className="shrink-0 mt-1.5"
                        style={{
                          width: '7px',
                          height: '7px',
                          backgroundColor: role.bulletColor,
                          display: 'inline-block',
                        }}
                      />
                      <span style={{ fontSize: '15px', color: '#1E293B', lineHeight: 1.4 }}>
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ height: '7px', background: role.bottomGradient }} />
            </div>
          ))}
        </div>

        {/* Bottom Row: 2 Wide Cards */}
        <div className="grid grid-cols-2 gap-6 mt-5">
          {bottomRoles.map((role) => (
            <div
              key={role.num}
              className="relative rounded-2xl bg-white overflow-hidden flex flex-col justify-between"
              style={{
                border: `1px solid ${role.borderColor}`,
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
              }}
            >
              <div
                className="absolute top-0 left-0"
                style={{
                  width: '66px',
                  height: '56px',
                  background: role.ribbonGradient,
                  clipPath: 'polygon(0 0, 100% 0, 0 100%)',
                }}
              />
              <span
                className="absolute top-2 left-2.5 tabular-nums text-white"
                style={{ fontSize: '18px', fontWeight: 800, lineHeight: 1 }}
              >
                {role.num}
              </span>

              <div className="px-6 pt-4 pb-5">
                <h3
                  className="pl-10"
                  style={{
                    fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                    fontSize: '23px',
                    fontWeight: 800,
                    color: '#0F172A',
                  }}
                >
                  {role.name}
                </h3>
                <div className="mt-4 flex items-start gap-3">
                  <span
                    className="shrink-0 mt-1.5"
                    style={{
                      width: '7px',
                      height: '7px',
                      backgroundColor: role.bulletColor,
                      display: 'inline-block',
                    }}
                  />
                  <span style={{ fontSize: '15px', color: '#1E293B', lineHeight: 1.45 }}>
                    {role.text}
                  </span>
                </div>
              </div>

              <div style={{ height: '7px', background: role.bottomGradient }} />
            </div>
          ))}
        </div>

        {/* Bottom Audit Trail Callout */}
        <div
          className="text-center pt-4"
          style={{
            fontSize: '16px',
            fontWeight: 700,
            color: '#B43B24',
          }}
        >
          Mỗi thao tác nhạy cảm (ký số, đổi phân loại tài liệu, xóa) đều ghi nhật ký kiểm toán kèm
          danh tính &amp; dấu thời gian.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 8: Chi tiết Phân hệ Trọng tâm (8 / 10)
 */
export function Slide08CoreModules() {
  const modules = [
    {
      title: 'Tổng hợp công việc',
      sub: 'Phân hệ mở rộng · /action-items',
      headerGradient: 'linear-gradient(90deg, #5BB7EB 0%, #0D47A1 100%)',
      borderColor: '#3B82F6',
      bulletColor: '#2563EB',
      bullets: [
        'Trích xuất việc cần làm từ biên bản AI',
        'Hiện đang ở cấp tổ chức (org-wide)',
        'Bàn theo từng cuộc họp đang hoàn thiện',
        'Đồng bộ 2 chiều với ERP đơn vị',
      ],
    },
    {
      title: 'Bóc băng AI / STT',
      sub: 'Phân hệ mở rộng · /stt',
      headerGradient: 'linear-gradient(90deg, #0D9488 0%, #6CD158 100%)',
      borderColor: '#4ADE80',
      bulletColor: '#16A34A',
      bullets: [
        'Real-time tiếng Việt · WER ~10-15% · độ trễ 2–4 giây',
        'Nhận diện người nói (diarization) theo DS phát biểu',
        '8–12 luồng đồng thời / 1 GPU 24GB · song ngữ Việt-Anh',
        'GPU xử lý nội bộ — âm thanh không rời hệ thống',
      ],
    },
    {
      title: 'Công việc (Tasks)',
      sub: 'Phân hệ mở rộng · /tasks',
      headerGradient: 'linear-gradient(90deg, #F86D5E 0%, #FDBA74 100%)',
      borderColor: '#FDBA74',
      bulletColor: '#F43F5E',
      bullets: [
        'Tạo việc từ biên bản / nghị quyết tự động',
        'Gán người thực hiện + hạn chót cụ thể',
        'Theo dõi trạng thái: Mới / Đang làm / Xong',
        'Bình luận, cập nhật tiến độ · thông báo người được giao',
      ],
    },
    {
      title: 'Đại biểu (Participants)',
      sub: 'Phân hệ nền tảng · /participants',
      headerGradient: 'linear-gradient(90deg, #6EA0F7 0%, #99EEF5 100%)',
      borderColor: '#7DD3FC',
      bulletColor: '#60A5FA',
      bullets: [
        'Danh sách thành viên + trạng thái hiện diện',
        'Thêm / mời thành viên vào cuộc họp',
        'Cấp cơ cấu tổ chức (structure level)',
        'Quản lý quyền truy cập tài liệu · điểm danh tự động',
      ],
    },
  ];

  return (
    <SlideFrameLight
      title="Chi tiết Phân hệ Trọng tâm"
      subtitle="4 phân hệ chính"
      footerRight="8 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-2 gap-6">
          {modules.map((mod) => (
            <div
              key={mod.title}
              className="rounded-2xl bg-white overflow-hidden flex flex-col"
              style={{
                border: `1px solid ${mod.borderColor}`,
                boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)',
              }}
            >
              <div
                className="px-6 py-4 text-center text-white"
                style={{ background: mod.headerGradient }}
              >
                <h3
                  style={{
                    fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                    fontSize: '21px',
                    fontWeight: 800,
                    lineHeight: 1.2,
                  }}
                >
                  {mod.title}
                </h3>
                <div
                  style={{
                    fontSize: '13.5px',
                    fontStyle: 'italic',
                    opacity: 0.92,
                    marginTop: '3px',
                  }}
                >
                  {mod.sub}
                </div>
              </div>

              <div className="px-7 py-5 bg-white flex-1">
                <ul className="space-y-3">
                  {mod.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        className="shrink-0 mt-1.5"
                        style={{
                          width: '6.5px',
                          height: '6.5px',
                          backgroundColor: mod.bulletColor,
                          display: 'inline-block',
                        }}
                      />
                      <span style={{ fontSize: '15px', color: '#1E293B', lineHeight: 1.38 }}>
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div
          className="text-center pt-3"
          style={{
            fontSize: '16px',
            color: '#B43B24',
          }}
        >
          <span style={{ fontWeight: 800 }}>Tuân thủ: </span>
          <span>
            NĐ 13/2023 (dữ liệu cá nhân) · NĐ 30/2020 (văn bản điện tử · PAdES) · TT 09/2024 (TLS 1.3
            + HSTS)
          </span>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 9: Tích hợp hệ sinh thái bảo mật LINKSAFE - Zero Trust (Dark Architecture Slide)
 */
export function Slide09LinksafeZeroTrust() {
  const pillars = [
    { vi: 'Danh tính', en: '(Identity)', color: '#EA580C', active: false, icon: 'shield' },
    { vi: 'Thiết bị', en: '(Device)', color: '#334155', active: false, icon: 'laptop' },
    { vi: 'Mạng', en: '(Network)', color: '#059669', active: false, icon: 'globe' },
    { vi: 'Dữ liệu', en: '(Data)', color: '#FFFFFF', active: true, icon: 'folder' },
    { vi: 'Ứng dụng', en: '(Application)', color: '#0284C7', active: false, icon: 'app' },
    { vi: 'Giám sát', en: '(Visibility)', color: '#2563EB', active: false, icon: 'chart' },
    { vi: 'Tự động hóa', en: '(Automation)', color: '#D97706', active: false, icon: 'bolt' },
  ];

  const laws = [
    'NĐ 85/2016/NĐ-CP về bảo đảm ATTT theo cấp độ',
    'Luật ANM số 116/2025/QH15',
    'Luật Dữ liệu số 60/2024/QH15',
    'Luật CĐS số 148/2025/QH15',
    'Luật Bảo vệ bí mật nhà nước số 117/2025/QH15',
    'Các quy định văn bản pháp lý khác của tổ chức, đơn vị',
  ];

  return (
    <div
      className="slide-canvas relative flex flex-col justify-between overflow-hidden"
      style={{
        background: 'radial-gradient(circle at 26% 48%, #0E2B5C 0%, #091224 62%, #070E1C 100%)',
        color: '#F8FAFC',
        padding: '26px 40px 22px 40px',
      }}
    >
      {/* Top Header */}
      <div className="shrink-0">
        <div className="flex items-start justify-between">
          <div>
            <h1
              style={{
                fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                fontSize: '32px',
                fontWeight: 800,
                color: '#FFFFFF',
                lineHeight: 1.18,
              }}
            >
              Tích hợp hệ sinh thái bảo mật LINKSAFE - Zero Trust
            </h1>
            <p
              style={{
                fontSize: '15px',
                fontWeight: 600,
                color: '#94A3B8',
                marginTop: '6px',
              }}
            >
              Tích hợp LINKSAFE của Lancs Networks
            </p>
          </div>
          <div className="-mt-2">
            <LancsLogo variant="dark" />
          </div>
        </div>
        <div
          style={{
            height: '1.5px',
            backgroundColor: '#64748B',
            marginTop: '12px',
            opacity: 0.65,
          }}
        />
      </div>

      {/* Main Split Content */}
      <div className="flex-1 min-h-0 grid grid-cols-12 gap-5 pt-3">
        {/* LEFT: LINKSAFE Ecosystem Diagram */}
        <div className="col-span-8 relative flex flex-col justify-between">
          {/* 01 · LINKSAFE Core */}
          <div className="flex flex-col items-center relative z-10">
            <div
              className="rounded-xl px-5 py-2.5 text-center shadow-lg"
              style={{
                background: 'linear-gradient(180deg, #E2F1FD 0%, #C7E0F4 100%)',
                border: '1px solid #93C5FD',
                width: '380px',
              }}
            >
              <div style={{ fontSize: '17px', fontWeight: 800, color: '#0F172A' }}>
                01 · <span style={{ color: '#0284C7', fontStyle: 'italic' }}>LINKSAFE Core.</span>
              </div>
              <div
                className="mt-1.5 rounded-md py-1 px-4 text-white"
                style={{
                  backgroundColor: '#1E2A64',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
              >
                Kernel của hệ thống - Orchestrator Engine
              </div>
            </div>

            {/* Vertical glowing data lines */}
            <div className="flex items-center justify-center gap-7 h-7" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  style={{
                    width: '1.5px',
                    height: '28px',
                    background: 'linear-gradient(180deg, #38BDF8 0%, rgba(56,189,248,0.15) 100%)',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Middle Hub + 4 Callout Cards */}
          <div className="relative flex items-center justify-between gap-3 z-10 -mt-2">
            {/* Soft green/cyan ambient radial glow */}
            <div
              className="absolute inset-x-24 -inset-y-4 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(34, 197, 94, 0.25) 0%, rgba(14, 165, 233, 0.14) 55%, transparent 75%)',
              }}
            />

            {/* Left 2 Cards */}
            <div className="flex flex-col gap-6 w-[182px] relative z-10">
              <div className="rounded-xl bg-white px-3.5 py-3 shadow-md flex items-center justify-between gap-2">
                <div style={{ fontSize: '12px', color: '#1E293B', lineHeight: 1.35 }}>
                  Từ <strong>PHÂN MẢNH</strong>
                  <br />
                  sang <strong>TÍCH HỢP</strong>
                </div>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="shrink-0">
                  <rect x="3" y="4" width="18" height="12" rx="2" stroke="#3B82F6" strokeWidth="1.6" />
                  <path d="M8 20h8M12 16v4" stroke="#3B82F6" strokeWidth="1.6" strokeLinecap="round" />
                  <circle cx="10" cy="10" r="2.2" stroke="#60A5FA" strokeWidth="1.4" />
                  <path d="M14 9h4M14 11.5h3" stroke="#60A5FA" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </div>

              <div className="rounded-xl bg-white px-3.5 py-3 shadow-md flex items-center justify-between gap-2">
                <div style={{ fontSize: '12px', color: '#1E293B', lineHeight: 1.35 }}>
                  Từ <strong>MÙ</strong> sang
                  <br />
                  <strong>THẤY</strong>
                </div>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="shrink-0">
                  <circle cx="11" cy="11" r="6.5" stroke="#22C55E" strokeWidth="1.7" />
                  <path d="m16 16 4.5 4.5" stroke="#22C55E" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M8.5 11c1-1.5 4-1.5 5 0-1 1.5-4 1.5-5 0Z" stroke="#16A34A" strokeWidth="1.3" />
                </svg>
              </div>
            </div>

            {/* Center LINKSAFE Hub + Extracted Real Dashboard */}
            <div className="flex-1 flex flex-col items-center relative z-10">
              <div
                className="w-full max-w-[330px] rounded-xl px-4 pt-2.5 pb-3 text-center shadow-xl"
                style={{
                  background: 'linear-gradient(180deg, #E0F2FE 0%, #BAE6FD 100%)',
                  border: '1px solid #7DD3FC',
                }}
              >
                <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#0F172A' }}>
                  HỆ THỐNG QUẢN LÝ TẬP TRUNG
                </div>
                <div
                  className="flex items-center justify-center gap-1 mt-0.5"
                  style={{
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    fontSize: '26px',
                    fontWeight: 800,
                    color: '#0F172A',
                    letterSpacing: '0.04em',
                    lineHeight: 1.1,
                  }}
                >
                  <span>LINKS</span>
                  <span style={{ color: '#0284C7' }}>A</span>
                  <span>FE</span>
                </div>
                <div style={{ fontSize: '11.5px', fontWeight: 600, color: '#334155', marginBottom: '8px' }}>
                  Hiển thị · Chính sách · Tự động hóa
                </div>
                <div className="rounded-lg overflow-hidden border border-slate-700 bg-slate-950 shadow-lg">
                  <img
                    src="/assets/slides/linksafe_dashboard.png"
                    alt="Giao diện hệ thống quản lý tập trung LINKSAFE"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block"
                    style={{ maxHeight: '104px', objectFit: 'cover' }}
                  />
                </div>
              </div>
              {/* Illuminated oval stage */}
              <div
                style={{
                  width: '360px',
                  height: '18px',
                  borderRadius: '9999px',
                  background: 'linear-gradient(180deg, #E2E8F0 0%, #94A3B8 100%)',
                  marginTop: '-6px',
                  boxShadow: '0 6px 24px rgba(56, 189, 248, 0.45)',
                }}
              />
            </div>

            {/* Right 2 Cards */}
            <div className="flex flex-col gap-6 w-[182px] relative z-10">
              <div className="rounded-xl bg-white px-3.5 py-3 shadow-md flex items-center justify-between gap-2">
                <div style={{ fontSize: '12px', color: '#1E293B', lineHeight: 1.35 }}>
                  Từ <strong>PHẢN ỨNG</strong>
                  <br />
                  sang <strong>CHỦ ĐỘNG</strong>
                </div>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="shrink-0">
                  <path
                    d="M12 4a5 5 0 0 1 3 9v2H9v-2a5 5 0 0 1 3-9Z"
                    stroke="#22C55E"
                    strokeWidth="1.6"
                  />
                  <path d="M9.5 18h5M10.5 20.5h3" stroke="#22C55E" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </div>

              <div className="rounded-xl bg-white px-3.5 py-3 shadow-md flex items-center justify-between gap-2">
                <div style={{ fontSize: '12px', color: '#1E293B', lineHeight: 1.35 }}>
                  Từ <strong>KHAI BÁO</strong> sang
                  <br />
                  <strong>CHỨNG MINH</strong>
                </div>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="shrink-0">
                  <path d="M4 19h16M7 16v-4M11 16V9M15 16v-6M19 16V6" stroke="#3B82F6" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>

          {/* 02 · PLUGIN Integration Orbit Band */}
          <div className="relative z-10 mt-1">
            <div className="flex items-center justify-between px-4 mb-1">
              <span
                style={{
                  fontSize: '17px',
                  fontWeight: 800,
                  color: '#38BDF8',
                  fontStyle: 'italic',
                }}
              >
                02 · PLUGIN
              </span>
              <div className="flex-1 mx-4 flex items-center gap-2">
                <div className="flex-1 border-t border-dashed border-sky-400/50" />
                <span style={{ fontSize: '12px', fontWeight: 700, color: '#E2E8F0' }}>
                  Driver kết nối các công cụ
                </span>
                <div className="flex-1 border-t border-dashed border-sky-400/50" />
              </div>
              <span
                style={{
                  fontSize: '17px',
                  fontWeight: 800,
                  color: '#38BDF8',
                  fontStyle: 'italic',
                }}
              >
                Integration.
              </span>
            </div>

            {/* 7 Zero Trust Pillar Boxes */}
            <div
              className="rounded-2xl p-2 grid grid-cols-7 gap-2"
              style={{
                border: '2px solid rgba(56, 189, 248, 0.55)',
                background: 'rgba(15, 30, 62, 0.65)',
              }}
            >
              {pillars.map((p) => (
                <div
                  key={p.vi}
                  className="rounded-xl px-1.5 py-2.5 flex flex-col items-center justify-center text-center"
                  style={{
                    background: p.active
                      ? 'linear-gradient(180deg, #F59E0B 0%, #EA580C 100%)'
                      : 'linear-gradient(180deg, #F0F9FF 0%, #BAE6FD 100%)',
                    color: p.active ? '#FFFFFF' : '#0F172A',
                    boxShadow: p.active ? '0 4px 16px rgba(249, 115, 22, 0.5)' : 'none',
                  }}
                >
                  <PillarIcon type={p.icon} color={p.color} />
                  <div style={{ fontSize: '11.5px', fontWeight: 800, marginTop: '5px', lineHeight: 1.15 }}>
                    {p.vi}
                  </div>
                  <div
                    style={{
                      fontSize: '10px',
                      fontWeight: 600,
                      opacity: p.active ? 0.95 : 0.78,
                      lineHeight: 1.15,
                    }}
                  >
                    {p.en}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 03 · MODULE nghiệp vụ */}
          <div className="flex flex-col items-center relative z-10 mt-1">
            <div className="w-[75%] h-3 border-x border-b border-dashed border-slate-400/60" />
            <div
              className="rounded-xl px-6 py-2 text-center shadow-lg -mt-1"
              style={{
                backgroundColor: '#F7F5EE',
                border: '1px solid #CBD5E1',
                width: '320px',
              }}
            >
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#0F172A' }}>
                03 · <span style={{ color: '#1E3A8A', fontStyle: 'italic' }}>MODULE</span> nghiệp vụ.
              </div>
              <div
                className="mt-1 rounded-md py-1 px-3 text-white"
                style={{
                  backgroundColor: '#1E2A64',
                  fontSize: '11.5px',
                  fontWeight: 600,
                }}
              >
                20+ module độc lập theo 7 trụ cột Zero Trust
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Standards & Vietnamese Laws Card */}
        <div
          className="col-span-4 rounded-2xl px-5 py-4 flex flex-col justify-between"
          style={{
            background: 'linear-gradient(180deg, rgba(28, 45, 92, 0.85) 0%, rgba(19, 32, 68, 0.92) 100%)',
            border: '1.5px solid #60A5FA',
          }}
        >
          {/* Header */}
          <div className="text-center">
            <h2
              style={{
                fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                fontSize: '18.5px',
                fontWeight: 800,
                color: '#F97316',
                letterSpacing: '0.02em',
              }}
            >
              KHUNG TIÊU CHUẨN ÁP DỤNG
            </h2>
          </div>

          {/* 3-Circle Venn Diagram */}
          <div className="relative flex items-center justify-center my-1" style={{ height: '192px' }}>
            <svg width="350" height="190" viewBox="0 0 350 190" className="overflow-visible">
              {/* Left Circle: DoD Zero Trust 2.0 */}
              <circle cx="140" cy="72" r="56" fill="#0EA5E9" fillOpacity="0.34" />
              {/* Right Circle: Defense-in-Depth */}
              <circle cx="210" cy="72" r="56" fill="#6366F1" fillOpacity="0.34" />
              {/* Bottom Circle: NIST CSF 2.0 */}
              <circle cx="175" cy="126" r="56" fill="#F97316" fillOpacity="0.32" />
              {/* Center Text */}
              <text
                x="175"
                y="95"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="14"
                fontWeight="800"
              >
                7 x 7 x 6
              </text>
            </svg>

            {/* Venn Labels */}
            <div className="absolute left-0 top-3 text-left" style={{ width: '132px' }}>
              <div style={{ fontSize: '14px', fontWeight: 800, color: '#2DD4BF', lineHeight: 1.2 }}>
                DoD
                <br />
                Zero Trust 2.0
              </div>
              <div style={{ fontSize: '11.5px', color: '#E2E8F0', marginTop: '4px', lineHeight: 1.3 }}>
                Tuân thủ đáp ứng
                <br />7 trụ cột
              </div>
            </div>

            <div className="absolute right-0 top-3 text-right" style={{ width: '126px' }}>
              <div style={{ fontSize: '14px', fontWeight: 800, color: '#2DD4BF', lineHeight: 1.2 }}>
                Defense-
                <br />
                in-Depth
              </div>
              <div style={{ fontSize: '11.5px', color: '#E2E8F0', marginTop: '4px', lineHeight: 1.3 }}>
                Phòng thủ bảo
                <br />
                vệ 7 lớp
              </div>
            </div>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center w-full">
              <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#2DD4BF' }}>
                NIST CSF 2.0
              </div>
              <div style={{ fontSize: '11.5px', color: '#E2E8F0', lineHeight: 1.3 }}>
                6 chức năng
                <br />
                thực hiện trong vòng đời
              </div>
            </div>
          </div>

          {/* 3 Standard Pills */}
          <div className="grid grid-cols-3 gap-2 my-2">
            {[
              { label: 'DoD CSRA v5.0', bg: '#F87171' },
              { label: 'ISO 27001', bg: '#FB923C' },
              { label: 'MITRE ATT&CK', bg: '#FB923C' },
            ].map((pill) => (
              <div
                key={pill.label}
                className="rounded-full py-1.5 px-2 text-center"
                style={{
                  backgroundColor: pill.bg,
                  color: '#0F172A',
                  fontSize: '11px',
                  fontWeight: 800,
                }}
              >
                {pill.label}
              </div>
            ))}
          </div>

          {/* Divider + Vietnamese Laws */}
          <div className="border-t border-sky-400/35 pt-3">
            <div
              className="text-center mb-2.5"
              style={{
                fontSize: '13.5px',
                fontWeight: 800,
                color: '#7DD3FC',
                letterSpacing: '0.01em',
              }}
            >
              ✦ YÊU CẦU CỦA LUẬT PHÁP VIỆT NAM VỀ ATTT
            </div>
            <ul className="space-y-2">
              {laws.map((law, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span
                    className="shrink-0 mt-1.5"
                    style={{
                      width: '5.5px',
                      height: '5.5px',
                      backgroundColor: '#E2E8F0',
                      display: 'inline-block',
                    }}
                  />
                  <span style={{ fontSize: '12px', color: '#E2E8F0', lineHeight: 1.35 }}>
                    {law}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function PillarIcon({ type, color }: { type: string; color: string }) {
  switch (type) {
    case 'shield':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 3 5 6v5.5c0 4.6 3 8.5 7 9.5 4-1 7-4.9 7-9.5V6l-7-3Z" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.8" />
        </svg>
      );
    case 'laptop':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="5" width="16" height="11" rx="1.5" stroke={color} strokeWidth="1.8" />
          <path d="M2 19h20" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'globe':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="8.5" stroke={color} strokeWidth="1.7" />
          <ellipse cx="12" cy="12" rx="4" ry="8.5" stroke={color} strokeWidth="1.5" />
          <path d="M4 12h16M5.5 8h13M5.5 16h13" stroke={color} strokeWidth="1.3" />
        </svg>
      );
    case 'folder':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" fill="#FEF3C7" stroke={color} strokeWidth="1.7" />
        </svg>
      );
    case 'app':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke={color} strokeWidth="1.7" />
          <text x="12" y="14.5" textAnchor="middle" fill={color} fontSize="6.5" fontWeight="800">
            APP
          </text>
        </svg>
      );
    case 'chart':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M4 19h16M7 16v-4M12 16V8M17 16v-6" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M13.5 3 6 13.5h5.5L10.5 21 18 10.5h-5.5L13.5 3Z" fill={color} />
        </svg>
      );
  }
}

/**
 * Slide 10: Bảo Mật và Tuân Thủ (8 / 10)
 */
export function Slide10SecurityCompliance() {
  const items = [
    {
      title: 'RBAC + ABAC',
      desc: 'Theo vai trò & thuộc tính (phòng ban, mức mật L0–L3)',
    },
    {
      title: 'Watermark động',
      desc: 'Tên người xem + IP + thời gian, mờ trang tài liệu',
    },
    {
      title: 'Mã hóa dữ liệu cá nhân',
      desc: 'CMND/CCCD mã hóa field-level (Fernet AES-128-CBC + HMAC-SHA256), đáp ứng NĐ 13/2023',
    },
    {
      title: 'Audit log append-only',
      desc: 'Ghi qua DB trigger, không sửa/xóa được, lưu tối thiểu 365 ngày',
    },
    {
      title: 'Báo cáo truy cập tài liệu',
      desc: 'PDF có watermark — biết ai xem/tải, lúc nào',
    },
    {
      title: 'TLS 1.3 + HSTS',
      desc: 'Toàn bộ traffic tải trang, đáp ứng TT 08/2024',
    },
    {
      title: 'IAM - SSO',
      desc: 'Đăng nhập một lần',
    },
    {
      title: '100% On-premise / Air-gapped',
      desc: 'AI, STT, tài liệu, biểu quyết xử lý nội bộ, server AI tách riêng',
    },
  ];

  return (
    <SlideFrameLight
      title="Bảo Mật và Tuân Thủ"
      subtitle="Thiết kế theo lớp, minh bạch về hiện trạng"
      footerRight="8 / 10"
    >
      <div className="grid grid-cols-2 gap-x-6 gap-y-5 py-2">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl bg-white px-6 py-5 flex items-stretch gap-4"
            style={{
              border: '1px solid #E2E8F0',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)',
              minHeight: '108px',
            }}
          >
            <div
              className="shrink-0 rounded-full"
              style={{ width: '3.5px', backgroundColor: '#0D9488' }}
            />
            <div className="flex flex-col justify-center">
              <h3
                style={{
                  fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                  fontSize: '18.5px',
                  fontWeight: 800,
                  color: '#0D9488',
                  lineHeight: 1.25,
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontSize: '15.5px',
                  color: '#1E293B',
                  marginTop: '6px',
                  lineHeight: 1.42,
                }}
              >
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 11: DEMO Divider — HỆ THỐNG LANCS PMS
 */
export function Slide11DemoDivider() {
  return (
    <SlideFrameDark>
      <div className="flex flex-col items-center justify-center text-center px-12 -mt-8">
        <h1
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '64px',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.12em',
            lineHeight: 1.1,
          }}
        >
          DEMO
        </h1>
        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '50px',
            fontWeight: 800,
            letterSpacing: '0.07em',
            lineHeight: 1.2,
            marginTop: '14px',
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 48%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          HỆ THỐNG LANCS PMS
        </h2>
        <p
          style={{
            marginTop: '54px',
            fontSize: '19px',
            color: '#CBD5E1',
            letterSpacing: '0.05em',
            fontWeight: 500,
          }}
        >
          16 màn hình nghiệp vụ · Kết quả đo được · Triển khai thực tế
        </p>
      </div>
    </SlideFrameDark>
  );
}
