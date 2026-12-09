import React from 'react';
import { SlideDefinition } from '../allSlides';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const PROP_FOOTER = 'Công ty TNHH Công nghệ DSoft · Đề xuất triển khai DOmniGuard (Solution Proposal)';

/**
 * Proposal Slide 1: Cover
 */
export function DgProp01Cover() {
  return (
    <SlideFrameDark brand="dsoft">
      <div className="px-16 py-6 grid grid-cols-12 gap-10 items-center h-full">
        <div className="col-span-7">
          <span style={{ fontSize: '16px', fontWeight: 700, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Solution Proposal · Công ty TNHH Công nghệ DSoft
          </span>
          <h1 className="mt-3" style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '52px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.12 }}>
            Đề xuất Triển khai DOmniGuard
          </h1>
          <p className="mt-4" style={{ fontSize: '16.5px', color: '#CBD5E1', lineHeight: 1.55 }}>
            Tài liệu chào thầu và thống nhất phạm vi cho tổ chức vận hành cụm máy chủ Linux chưa có SOC riêng — bắt đầu bằng giai đoạn chạy thử đo false positive trước khi mở rộng và bật chế độ thi hành.
          </p>
        </div>

        <div className="col-span-5">
          <div className="rounded-2xl p-6 space-y-3.5" style={{ backgroundColor: 'rgba(13,25,50,0.86)', border: '1px solid rgba(56,189,248,0.45)', borderTop: '6px solid #1AE5BE' }}>
            <div style={{ fontSize: '13px', fontWeight: 800, color: '#56E0C4', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Các mục [cần điền] thống nhất trước khi ký
            </div>
            {[
              ['Đơn vị cung cấp', 'Công ty TNHH Công nghệ DSoft'],
              ['Phiên bản sản phẩm', 'DOmniGuard v0.15.1'],
              ['Quy mô máy chủ', '[cần điền] prod · [cần điền] staging'],
              ['Thời lượng triển khai', '4 giai đoạn trong [cần điền] tuần'],
              ['Điểm dừng kiểm soát', 'Bắt buộc đo false positive sau GĐ 1'],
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

/**
 * Proposal Slide 2: 1 & 2. Bối cảnh, Mục tiêu & 4 Thước đo thành công
 */
export function DgProp02ContextAndKpis() {
  const kpis = [
    ['Thời gian có kết luận', 'Từ lúc sự kiện được ghi đến lúc có khối triage', 'Dưới 1 giây (theo đặc tả)'],
    ['Tỷ lệ false positive', 'Số sự kiện benign / tổng sự kiện HIGH trở lên', '[cần điền] — đo thật trong tuần thử'],
    ['Tỷ lệ hành động hoàn tác', 'Số hành động có đường lùi / tổng hành động đã chạy', 'Ghi nhận đầy đủ, không đặt ngưỡng'],
    ['Tỷ lệ máy chủ đã cài', 'Số node online / tổng số máy chủ trong phạm vi', '100% trước khi nghiệm thu bàn giao'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="1 & 2. Bối cảnh, Mục tiêu & Bốn thước đo thành công"
      subtitle="Sau giai đoạn 1, khách hàng có số liệu thật từ môi trường của mình để quyết định mở rộng thay vì ký trọn gói ngay"
      footerLeft={PROP_FOOTER}
      footerRight="2 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-2 gap-5">
          <div className="rounded-2xl bg-white p-5" style={{ border: '1px solid #93C5FD', borderTop: '6px solid #1D4ED8' }}>
            <div style={{ fontSize: '15px', fontWeight: 800, color: '#1E3A8A' }}>2.1 Hiện trạng giả định</div>
            <p style={{ fontSize: '13.2px', color: '#334155', marginTop: '6px', lineHeight: 1.48 }}>
              Khách vận hành <strong>[cần điền]</strong> máy chủ Linux (Debian/Ubuntu, RHEL/Rocky/Alma), một số chạy Docker/Podman và hosting website. Cảnh báo rời rạc, người trực thiếu nơi trả lời: có thật không, ai xử lý, lấy gì chứng minh.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5" style={{ border: '1px solid #6EE7B7', borderTop: '6px solid #0D9488' }}>
            <div style={{ fontSize: '15px', fontWeight: 800, color: '#0F766E' }}>2.2 Bốn mục tiêu triển khai</div>
            <p style={{ fontSize: '13.2px', color: '#334155', marginTop: '6px', lineHeight: 1.48 }}>
              Giảm thời gian từ dấu hiệu → kết luận; chuẩn hoá quyền xử lý có bằng chứng; xuất báo cáo CIS định kỳ; đưa AI agent hỗ trợ điều tra mà không trao quyền tự quyết.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white overflow-hidden mt-4" style={{ border: '1px solid #CBD5E1' }}>
          <div className="grid grid-cols-12 px-5 py-2.5 text-white font-bold text-xs" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}>
            <div className="col-span-3">2.3 Chỉ số thành công</div>
            <div className="col-span-5">Cách đo trong giai đoạn chạy thử</div>
            <div className="col-span-4">Ngưỡng đề xuất</div>
          </div>
          <div className="divide-y divide-slate-200">
            {kpis.map(([k, how, thr], i) => (
              <div key={k} className="grid grid-cols-12 px-5 py-2.5 items-center text-[12.6px]" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="col-span-3 font-extrabold text-[#1E3A8A]">{k}</div>
                <div className="col-span-5 text-[#334155] pr-2">{how}</div>
                <div className="col-span-4 font-bold text-[#0F766E]">{thr}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 3: 3. Phạm vi Trong & Ngoài đề xuất
 */
export function DgProp03Scope() {
  const inScope = [
    'Cài đặt agent DOmniGuard trên toàn bộ máy chủ Linux trong danh sách thống nhất.',
    'Cài đặt Fleet Hub mTLS nếu đơn vị có từ hai máy chủ trở lên.',
    'Cấu hình policy phê duyệt, danh sách IP quản trị, dịch vụ được phép & tiến trình bảo vệ.',
    'Kết nối kênh cảnh báo (Telegram, webhook HMAC hoặc syslog).',
    'Chạy chế độ phát hiện trong giai đoạn đo lường; chuyển sang thi hành sau khi hai bên xác nhận.',
    'Đào tạo người trực vận hành và bàn giao đầy đủ tài liệu.',
  ];

  const outScope = [
    'Thiết kế lại hạ tầng mạng, tường lửa biên hoặc VPN của khách hàng.',
    'Vá lỗ hổng hệ điều hành hoặc trực tiếp nâng cấp các gói phần mềm.',
    'Vận hành trung tâm điều hành an ninh (SOC) trực 24/7.',
    'Xử lý sự cố trên các máy chủ hoặc thiết bị không cài agent.',
    'Cấu hình và vận hành nền tảng AI bên thứ ba ở lớp phía trên.',
    'Tích hợp SIEM chuyên sâu ngoài cấu hình webhook hoặc syslog RFC 5424.',
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="3. Phạm vi thực hiện — Trong phạm vi & Ngoài phạm vi"
      subtitle="Phân định rõ ranh giới ngay từ đề xuất để tránh phát sinh hiểu nhầm trong quá trình triển khai"
      footerLeft={PROP_FOOTER}
      footerRight="3 / 10"
    >
      <div className="grid grid-cols-2 gap-7 h-full py-2">
        <div className="rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #4ADE80' }}>
          <div className="px-6 py-4 text-white" style={{ background: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)' }}>
            <div style={{ fontSize: '18px', fontWeight: 800 }}>3.1 Trong phạm vi triển khai</div>
          </div>
          <div className="p-6 space-y-3 flex-1">
            {inScope.map((item, i) => (
              <div key={item} className="flex items-start gap-3">
                <span className="font-mono text-xs font-extrabold text-[#0D9488] mt-1">0{i + 1}</span>
                <span style={{ fontSize: '13.8px', color: '#0F172A', lineHeight: 1.45 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #FDBA74' }}>
          <div className="px-6 py-4 text-white" style={{ background: 'linear-gradient(90deg, #EA580C 0%, #DC2626 100%)' }}>
            <div style={{ fontSize: '18px', fontWeight: 800 }}>3.2 Ngoài phạm vi đề xuất</div>
          </div>
          <div className="p-6 space-y-3 flex-1">
            {outScope.map((item, i) => (
              <div key={item} className="flex items-start gap-3">
                <span className="font-mono text-xs font-extrabold text-[#DC2626] mt-1">0{i + 1}</span>
                <span style={{ fontSize: '13.8px', color: '#475569', lineHeight: 1.45 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 4: 4. Kiến trúc triển khai & Yêu cầu hạ tầng
 */
export function DgProp04Architecture() {
  return (
    <SlideFrameLight
      brand="dsoft"
      title="4. Kiến trúc triển khai (Một máy & Fleet Hub) và Yêu cầu hạ tầng"
      subtitle="Node chủ động gọi ra Hub qua mTLS (:9443) — không mở cổng vào và phù hợp máy chủ đặt sau NAT"
      footerLeft={PROP_FOOTER}
      footerRight="4 / 10"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1">
        <div className="col-span-7 rounded-2xl bg-slate-950 p-5 text-white flex flex-col justify-between" style={{ border: '1px solid #334155' }}>
          <div className="grid grid-cols-3 gap-2.5 text-center text-xs font-bold">
            <div className="rounded-lg py-2 px-2 bg-[#1E3A8A] border border-sky-400/60">AI Agent (MCP)</div>
            <div className="rounded-lg py-2 px-2 bg-[#0F766E] border border-emerald-400/60">Telegram HITL</div>
            <div className="rounded-lg py-2 px-2 bg-[#334155] border border-slate-400/60">Prometheus / SIEM</div>
          </div>
          <div className="text-center text-sky-400 font-mono text-xs my-1">▼ Tích hợp cảnh báo, điều tra &amp; phê duyệt</div>
          <div className="rounded-xl p-4" style={{ backgroundColor: '#0F172A', border: '1px solid #0EA5E9' }}>
            <div className="text-center font-extrabold text-sky-300 text-sm mb-2.5">DOmniGuard trên từng máy chủ Linux</div>
            <div className="space-y-2 text-xs">
              <div className="rounded-lg px-3 py-2 text-center font-semibold bg-blue-950/70 border border-sky-500/40">
                MCP Server → Guardrail cứng → Policy 3 mức → Phê duyệt HITL
              </div>
              <div className="rounded-lg px-3 py-2 text-center font-semibold bg-teal-950/70 border border-emerald-500/40">
                Watcher · Monitor · Rule MITRE/Sigma · Threat Intel → Triage tất định
              </div>
              <div className="rounded-lg px-3 py-2 text-center font-mono text-[11px] bg-slate-900 border border-slate-700 text-emerald-300">
                SQLite WAL: sự kiện · outbox · audit chuỗi băm · phê duyệt
              </div>
            </div>
          </div>
          <div className="text-center text-emerald-400 font-mono text-xs my-1">▼ mTLS (Node chủ động gọi ra ngoài)</div>
          <div className="rounded-xl p-3.5 text-center" style={{ backgroundColor: '#064E3B', border: '1px solid #34D399' }}>
            <div className="font-extrabold text-emerald-300 text-sm">Fleet Hub (mặc định :9443)</div>
            <div className="text-[11.5px] text-emerald-100 mt-0.5">Đăng ký node · Sự kiện · Lệnh · Policy bundle Ed25519 · Web UI · Prometheus</div>
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between gap-3.5">
          <div className="rounded-2xl bg-white p-4" style={{ border: '1px solid #93C5FD', borderTop: '5px solid #1D4ED8' }}>
            <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#1E3A8A' }}>4.1 Mô hình Một máy</div>
            <p style={{ fontSize: '12.8px', color: '#334155', marginTop: '4px', lineHeight: 1.45 }}>
              Chỉ chạy daemon trên VPS đơn lẻ hoặc môi trường thử nghiệm, cảnh báo đi thẳng qua Telegram hoặc webhook.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-4" style={{ border: '1px solid #6EE7B7', borderTop: '5px solid #0D9488' }}>
            <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#0F766E' }}>4.2 Mô hình Fleet Hub</div>
            <p style={{ fontSize: '12.8px', color: '#334155', marginTop: '4px', lineHeight: 1.45 }}>
              Một Hub đặt tại <strong>[cần điền]</strong>, nhiều node gọi ra qua mTLS — không mở cổng inbound, không cần VPN.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-4" style={{ border: '1px solid #FDBA74', borderTop: '5px solid #EA580C' }}>
            <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#9A3412' }}>4.3 Yêu cầu hạ tầng</div>
            <p style={{ fontSize: '12.8px', color: '#334155', marginTop: '4px', lineHeight: 1.45 }}>
              Node Linux quyền root, kết nối outbound tới Hub/webhook. Hub cần <strong>[cần điền]</strong> vCPU / RAM / đĩa, IP hoặc tên miền cố định, cổng mặc định <span className="font-mono font-bold">:9443</span>.
            </p>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 5: 5. Lộ trình 5 giai đoạn (0 → 4)
 */
export function DgProp05Roadmap() {
  const stages = [
    ['0. Khảo sát', 'Đếm máy, xác định OS, firewall, dịch vụ trọng yếu, kênh cảnh báo, danh sách IP quản trị', '[cần điền] ngày', 'Biên bản khảo sát & danh sách máy'],
    ['1. Cài đặt & chạy thử', 'Cài Hub và tối đa [cần điền] node, cấu hình policy, chạy chế độ phát hiện', '[cần điền] tuần', 'Node online, báo cáo false positive tuần đầu'],
    ['2. Đo lường & tinh chỉnh', 'Đo false positive, chỉnh ngưỡng, thêm ngoại lệ có kiểm soát, huấn luyện người trực', '[cần điền] tuần', 'Bảng ngưỡng đã chốt & nghiệm thu GĐ 1'],
    ['3. Mở rộng', 'Cài toàn bộ fleet còn lại, bật Hosting Guard (nếu có), chuyển sang chế độ thi hành', '[cần điền] tuần', 'Toàn bộ node online ở chế độ thi hành'],
    ['4. Bàn giao', 'Chạy báo cáo CIS Level 1, kiểm tra audit chuỗi băm, đào tạo và bàn giao tài liệu', '[cần điền] ngày', 'Hồ sơ nghiệm thu & tài liệu vận hành'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="5. Lộ trình triển khai 5 giai đoạn có điểm dừng kiểm soát"
      subtitle="Điểm dừng giữa giai đoạn 1 và 2 là bắt buộc: nếu false positive vượt ngưỡng, dừng lại tinh chỉnh trước khi mở rộng"
      footerLeft={PROP_FOOTER}
      footerRight="5 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div className="grid grid-cols-12 px-5 py-3 text-white font-bold text-[13px]" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}>
          <div className="col-span-2">Giai đoạn</div>
          <div className="col-span-5">Nội dung triển khai</div>
          <div className="col-span-2 text-center">Thời lượng</div>
          <div className="col-span-3">Kết quả bàn giao</div>
        </div>
        <div className="divide-y divide-slate-200">
          {stages.map(([st, desc, dur, out], i) => (
            <div key={st} className="grid grid-cols-12 px-5 py-3.5 items-center text-[12.8px]" style={{ backgroundColor: i === 2 ? '#FFF7ED' : i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
              <div className="col-span-2 font-extrabold text-[#1E3A8A]">{st}</div>
              <div className="col-span-5 text-[#0F172A] pr-3 leading-snug">{desc}</div>
              <div className="col-span-2 text-center font-mono text-xs font-bold text-[#EA580C]">{dur}</div>
              <div className="col-span-3 font-bold text-[#0F766E] leading-snug">{out}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 6: 6. Sản phẩm bàn giao & 7. Mô hình chi phí
 */
export function DgProp06DeliverablesAndCost() {
  const deliverables = [
    'Danh sách máy chủ trong phạm vi kèm OS, phiên bản và trạng thái cài đặt.',
    'Bộ cấu hình đã chốt: policy, IP quản trị, dịch vụ, tiến trình bảo vệ và ngưỡng cảnh báo.',
    'Báo cáo CIS Level 1 cho từng máy ở định dạng HTML tự chứa.',
    'Báo cáo false positive giai đoạn chạy thử kèm danh sách ngoại lệ & lý do.',
    'Hướng dẫn vận hành: đọc cảnh báo, duyệt hành động, hoàn tác và kiểm tra audit.',
    'Biên bản đào tạo và biên bản nghiệm thu đầy đủ theo tiêu chí mục 9.',
  ];

  const costRows = [
    ['Giấy phép agent', 'Theo số máy chủ hoặc theo fleet'],
    ['Giấy phép Hub', 'Theo số Hub hoặc theo fleet'],
    ['Cài đặt và cấu hình', 'Theo giai đoạn 0 đến 2'],
    ['Mở rộng và bàn giao', 'Theo giai đoạn 3 và 4'],
    ['Hỗ trợ định kỳ', 'Theo tháng hoặc theo năm'],
    ['Đào tạo thêm', 'Theo buổi đào tạo'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="6. Sáu sản phẩm bàn giao & 7. Cấu trúc mô hình chi phí"
      subtitle="Giấy phép hiện tại của DOmniGuard là độc quyền (DSoft); đơn giá [cần điền] thống nhất theo quy mô thực tế"
      footerLeft={PROP_FOOTER}
      footerRight="6 / 10"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1">
        <div className="col-span-6 rounded-2xl bg-white p-5 flex flex-col justify-between" style={{ border: '1px solid #93C5FD', borderTop: '6px solid #1D4ED8' }}>
          <div>
            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#1E3A8A' }}>6. Sáu hạng mục bàn giao chính thức</h3>
            <div className="mt-3.5 space-y-2.5">
              {deliverables.map((d, i) => (
                <div key={d} className="flex items-start gap-3">
                  <span className="font-mono text-xs font-extrabold text-[#1D4ED8] mt-0.5">0{i + 1}</span>
                  <span style={{ fontSize: '13px', color: '#0F172A', lineHeight: 1.42 }}>{d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-6 rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #CBD5E1' }}>
          <div className="px-5 py-3 text-white font-bold text-sm" style={{ background: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)' }}>
            7. Khung hạng mục báo giá thương mại
          </div>
          <div className="divide-y divide-slate-200 flex-1">
            {costRows.map(([item, calc], i) => (
              <div key={item} className="grid grid-cols-12 px-4 py-3 items-center text-[12.8px]" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="col-span-5 font-extrabold text-[#0F172A]">{item}</div>
                <div className="col-span-5 text-[#475569]">{calc}</div>
                <div className="col-span-2 text-right font-mono text-xs font-bold text-[#EA580C]">[cần điền]</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 7: 8. Cam kết dịch vụ SLA & 13. Bảo mật — Tuân thủ
 */
export function DgProp07SlaAndCompliance() {
  const sla = [
    ['Phản hồi sự cố P1', '[cần điền] giờ', 'Mất dữ liệu hoặc máy chủ bị chiếm quyền'],
    ['Phản hồi sự cố P2', '[cần điền] giờ', 'Cảnh báo HIGH chưa xác định nguyên nhân'],
    ['Kênh tiếp nhận', 'Telegram, email, điện thoại', 'Thống nhất cụ thể trong biên bản'],
    ['Thời gian khắc phục', 'Không cam kết cố định', 'Phụ thuộc bản chất thực tế của sự cố'],
    ['Cập nhật bản vá & bảo trì', 'Qua apt/dnf · báo trước [cần điền] ngày', 'DOmniGuard không kèm đội trực SOC 24/7'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="8. Cam kết dịch vụ đề xuất (SLA) & 13. Bảo mật — Tuân thủ"
      subtitle="Cam kết chỉ có hiệu lực sau khi hai bên thương lượng và ký kết; dữ liệu lưu hoàn toàn trên máy khách hàng"
      footerLeft={PROP_FOOTER}
      footerRight="7 / 10"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div className="grid grid-cols-12 px-5 py-2.5 text-white font-bold text-[13px]" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}>
            <div className="col-span-3">Hạng mục SLA</div>
            <div className="col-span-4">Mức đề xuất thương lượng</div>
            <div className="col-span-5">Ghi chú</div>
          </div>
          <div className="divide-y divide-slate-200">
            {sla.map(([k, v, n], i) => (
              <div key={k} className="grid grid-cols-12 px-5 py-3 items-center text-[12.8px]" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="col-span-3 font-extrabold text-[#1E3A8A]">{k}</div>
                <div className="col-span-4 font-bold text-[#0F766E]">{v}</div>
                <div className="col-span-5 text-[#475569]">{n}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="rounded-xl p-4" style={{ backgroundColor: '#EFF6FF', border: '1px solid #93C5FD' }}>
            <div style={{ fontSize: '13.2px', fontWeight: 800, color: '#1E3A8A' }}>13. Bảo mật tại chỗ (On-Host)</div>
            <p style={{ fontSize: '12.5px', color: '#334155', marginTop: '4px', lineHeight: 1.45 }}>
              Dữ liệu nằm trên máy khách. Tệp bí mật bắt buộc quyền <span className="font-mono font-bold">0600</span>; so sánh token/chữ ký hằng thời gian; kênh fleet dùng TLS 1.2+ và mTLS.
            </p>
          </div>
          <div className="rounded-xl p-4" style={{ backgroundColor: '#FFF7ED', border: '1px solid #FDBA74' }}>
            <div style={{ fontSize: '13.2px', fontWeight: 800, color: '#9A3412' }}>Minh bạch chứng nhận tuân thủ</div>
            <p style={{ fontSize: '12.5px', color: '#7C2D12', marginTop: '4px', lineHeight: 1.45 }}>
              Chưa có chứng nhận SOC 2, ISO 27001 hay PCI DSS. Báo cáo CIS Level 1 ghi nhận cấu hình, không thay thế chứng nhận độc lập.
            </p>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 8: 9. Bộ tiêu chí nghiệm thu 4 giai đoạn
 */
export function DgProp08Acceptance() {
  const stages = [
    {
      st: '9.1 Giai đoạn 1',
      color: '#1D4ED8',
      desc: 'Cấu hình sai bị từ chối kèm mã lỗi; tệp bí mật 0644 bị chặn; reload nóng <2s; brute-force SSH & cổng lạ sinh đúng sự kiện; MCP không token trả 401; token chỉ đọc gọi action trả POLICY_DENIED.',
    },
    {
      st: '9.2 Giai đoạn 2',
      color: '#0284C7',
      desc: 'Yêu cầu cần duyệt trả pending_approval, duyệt/từ chối/quá hạn hoạt động đúng trên Telegram; dry_run không chạm máy; chặn IP quản trị/nội bộ trả GUARDRAIL_VIOLATION; hoàn tác IP/tệp/user thành công.',
    },
    {
      st: '9.3 Giai đoạn 3',
      color: '#0D9488',
      desc: 'Đăng ký node bằng join code thành công, mã hết hạn/dùng lại bị từ chối; thiếu cert mTLS trả 403; rule bundle sai chữ ký Ed25519 bị từ chối; cô lập mạng giữ SSH & Hub, hết lease tự mở.',
    },
    {
      st: '9.4 Giai đoạn 4',
      color: '#EA580C',
      desc: 'Sửa 1 dòng audit thì domniguard audit verify phát hiện đúng bản ghi; nâng cấp giữ nguyên cấu hình & bí mật; gỡ cài đặt báo rời fleet sạch; báo cáo CIS mở offline đầy đủ.',
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="9. Tiêu chí nghiệm thu bắt buộc theo 4 giai đoạn"
      subtitle="Chọn lọc từ 32 tiêu chí nghiệm thu trong đặc tả — kiểm chứng trực tiếp trên máy khách mà không cần đọc mã nguồn"
      footerLeft={PROP_FOOTER}
      footerRight="8 / 10"
    >
      <div className="grid grid-cols-2 gap-5 h-full py-2">
        {stages.map((s) => (
          <div key={s.st} className="rounded-2xl bg-white p-6 flex flex-col justify-between" style={{ border: '1px solid #CBD5E1', borderTop: `7px solid ${s.color}` }}>
            <div>
              <div className="font-mono text-sm font-extrabold" style={{ color: s.color }}>{s.st}</div>
              <p style={{ fontSize: '13.8px', color: '#334155', marginTop: '10px', lineHeight: 1.54 }}>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 9: 10. Ma trận phân công trách nhiệm RACI
 */
export function DgProp09Raci() {
  const rows = [
    ['Cấp quyền root và tài khoản truy cập', 'A, R', 'C'],
    ['Mở kết nối ra ngoài (outbound) tới Hub', 'A, R', 'C'],
    ['Cài đặt Fleet Hub và agent trên máy chủ', 'C', 'A, R'],
    ['Chốt danh sách IP quản trị & dịch vụ trọng yếu', 'A, R', 'C'],
    ['Cấu hình policy, ngưỡng và ngoại lệ', 'C', 'A, R'],
    ['Kết nối Telegram hoặc kênh cảnh báo', 'A, R', 'C'],
    ['Chạy chế độ phát hiện và đo false positive', 'A', 'R'],
    ['Quyết định chuyển sang chế độ thi hành', 'A', 'C'],
    ['Đào tạo đội ngũ người trực vận hành', 'C', 'A, R'],
    ['Vận hành hằng ngày sau bàn giao', 'A, R', 'C'],
    ['Vá lỗ hổng & nâng cấp gói hệ điều hành', 'A, R', 'I'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="10. Ma trận phân công trách nhiệm (RACI)"
      subtitle="R: Người thực hiện · A: Người chịu trách nhiệm cuối · C: Người được hỏi ý · I: Người được thông báo"
      footerLeft={PROP_FOOTER}
      footerRight="9 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div className="grid grid-cols-12 px-5 py-2.5 text-white font-bold text-[13px]" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0D9488 100%)' }}>
          <div className="col-span-8">Hạng mục công việc</div>
          <div className="col-span-2 text-center">Khách hàng</div>
          <div className="col-span-2 text-center">DSoft</div>
        </div>
        <div className="divide-y divide-slate-200">
          {rows.map(([task, c, v], i) => (
            <div key={task} className="grid grid-cols-12 px-5 py-2 items-center text-[12.5px]" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
              <div className="col-span-8 font-semibold text-[#0F172A]">{task}</div>
              <div className="col-span-2 text-center font-mono font-extrabold text-[#1D4ED8]">{c}</div>
              <div className="col-span-2 text-center font-mono font-extrabold text-[#0D9488]">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Proposal Slide 10: 11. Rủi ro & 12. Giả định — Trách nhiệm hợp đồng
 */
export function DgProp10RisksAndAssumptions() {
  const risks = [
    ['False positive cao tuần đầu', 'Trung bình', 'Đo trước khi bật thi hành, thêm ngoại lệ có ghi vết'],
    ['Không mở được outbound tới Hub', 'Thấp', 'Kiểm tra ở giai đoạn khảo sát, dùng mô hình 1 máy nếu cần'],
    ['Firewall / dịch vụ ngoài hỗ trợ', 'Thấp', 'Ghi nhận ở khảo sát, dùng webhook hoặc syslog thay thế'],
    ['Mất kết nối Fleet Hub', 'Thấp', 'Agent vẫn phát hiện & chặn cục bộ theo thiết kế'],
    ['Người trực duyệt nhầm hành động', 'Trung bình', 'Đào tạo, dùng hoàn tác và truy vết bằng audit chuỗi băm'],
    ['Chưa có chứng nhận bảo mật', 'Cao', 'Nêu rõ ngay từ đầu, bổ sung hồ sơ kỹ thuật & SBOM thay thế'],
  ];

  return (
    <SlideFrameDark brand="dsoft">
      <div className="px-14 py-4 flex flex-col justify-center h-full">
        <span style={{ fontSize: '14.5px', fontWeight: 700, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          11. Quản trị rủi ro &amp; 12. Nguyên tắc hợp đồng · DSoft
        </span>
        <h1 className="mt-1.5" style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '36px', fontWeight: 800, color: '#FFFFFF' }}>
          Sáu rủi ro thực tế và phương án kiểm soát
        </h1>

        <div className="mt-5 grid grid-cols-2 gap-3.5">
          {risks.map(([r, prob, fix]) => (
            <div key={r} className="rounded-xl p-4" style={{ backgroundColor: 'rgba(26, 46, 86, 0.84)', borderLeft: '5px solid #F59E0B' }}>
              <div className="flex items-center justify-between gap-2">
                <span style={{ fontSize: '14px', fontWeight: 800, color: '#FFFFFF' }}>{r}</span>
                <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">{prob}</span>
              </div>
              <p style={{ fontSize: '12.5px', color: '#CBD5E1', marginTop: '5px', lineHeight: 1.4 }}>{fix}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-xl p-4" style={{ backgroundColor: 'rgba(13, 25, 50, 0.88)', border: '1px solid rgba(56, 189, 248, 0.4)' }}>
          <span className="text-xs font-extrabold text-emerald-400 uppercase">12. Giả định &amp; Phụ lục phạm vi: </span>
          <span className="text-xs text-slate-200 leading-relaxed">
            Khách cấp quyền truy cập, mở đường mạng và cử người phối hợp đúng mốc. Đơn vị cung cấp (DSoft) triển khai đúng phạm vi và đào tạo đủ để tự vận hành. Mọi phát sinh đều lập phụ lục riêng.
          </span>
        </div>
      </div>
    </SlideFrameDark>
  );
}

export const DOMNIGUARD_PROPOSAL_SECTIONS = [
  { id: 'cover', label: 'Hồ sơ & Mục tiêu', startSlide: 1 },
  { id: 'scope', label: 'Phạm vi & Kiến trúc', startSlide: 3 },
  { id: 'roadmap', label: 'Lộ trình & Chi phí', startSlide: 5 },
  { id: 'sla', label: 'SLA & Nghiệm thu', startSlide: 7 },
  { id: 'raci', label: 'RACI & Rủi ro', startSlide: 9 },
];

export const DOMNIGUARD_PROPOSAL_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Trang bìa', shortTitle: 'Bìa — Đề xuất Triển khai DOmniGuard', theme: 'dark', component: DgProp01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Mục tiêu', shortTitle: '1 & 2. Bối cảnh & 4 Thước đo thành công', theme: 'light', component: DgProp02ContextAndKpis },
  { pageNumber: 3, section: 'architecture', sectionLabel: 'Phạm vi', shortTitle: '3. Trong phạm vi & Ngoài phạm vi', theme: 'light', component: DgProp03Scope },
  { pageNumber: 4, section: 'architecture', sectionLabel: 'Kiến trúc', shortTitle: '4. Kiến trúc Một máy / Fleet Hub & Hạ tầng', theme: 'light', component: DgProp04Architecture },
  { pageNumber: 5, section: 'demo', sectionLabel: 'Lộ trình', shortTitle: '5. Lộ trình 5 giai đoạn có điểm dừng', theme: 'light', component: DgProp05Roadmap },
  { pageNumber: 6, section: 'results', sectionLabel: 'Bàn giao', shortTitle: '6. Sáu bàn giao & 7. Mô hình chi phí', theme: 'light', component: DgProp06DeliverablesAndCost },
  { pageNumber: 7, section: 'security', sectionLabel: 'SLA', shortTitle: '8. SLA đề xuất & 13. Bảo mật — Tuân thủ', theme: 'light', component: DgProp07SlaAndCompliance },
  { pageNumber: 8, section: 'security', sectionLabel: 'Nghiệm thu', shortTitle: '9. Tiêu chí nghiệm thu 4 giai đoạn', theme: 'light', component: DgProp08Acceptance },
  { pageNumber: 9, section: 'results', sectionLabel: 'RACI', shortTitle: '10. Ma trận phân công trách nhiệm RACI', theme: 'light', component: DgProp09Raci },
  { pageNumber: 10, section: 'results', sectionLabel: 'Rủi ro', shortTitle: '11. Sáu rủi ro & 12. Nguyên tắc hợp đồng', theme: 'dark', component: DgProp10RisksAndAssumptions },
];
