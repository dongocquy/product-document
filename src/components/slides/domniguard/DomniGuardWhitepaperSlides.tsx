import React from 'react';
import { SlideDefinition } from '../allSlides';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const WP_FOOTER = 'Công ty TNHH Công nghệ DSOFT · DOmniGuard Whitepaper v0.15.1 · Bảo vệ máy chủ Linux trong thời đại AI agent';

/**
 * Whitepaper Slide 1: Cover
 */
export function DgWp01Cover() {
  return (
    <SlideFrameDark brand="dsoft">
      <div className="flex flex-col items-center justify-center text-center px-14 -mt-4">
        <div className="mb-6 flex flex-col items-center">
          <span style={{ fontSize: '17px', fontWeight: 700, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Whitepaper Kỹ thuật · Phiên bản 0.15.1 · Công ty TNHH Công nghệ DSOFT
          </span>
          <div style={{ width: '350px', height: '1px', background: 'linear-gradient(90deg, transparent, #38BDF8, transparent)', marginTop: '10px', opacity: 0.75 }} />
        </div>

        <h1 style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '48px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.16, maxWidth: '980px' }}>
          Bảo vệ máy chủ Linux trong thời đại AI agent
        </h1>

        <p className="mt-5 max-w-3xl" style={{ fontSize: '17.5px', color: '#34D5EB', fontWeight: 600, lineHeight: 1.5 }}>
          Khi cảnh báo nhiều hơn, đội ngũ mỏng hơn và công cụ mới đòi trao quyền quyết định cho mô hình ngôn ngữ — cách DOmniGuard đặt quyết định vào code tất định và giữ con người ở vị trí kiểm soát cuối cùng.
        </p>

        <div className="mt-10 grid grid-cols-3 gap-6">
          {[
            ['Quyết định tất định', 'Nằm trong code kiểm toán được, không giao cho mô hình ngôn ngữ'],
            ['Hành động qua người', 'Guardrail cứng + Policy + HITL + Hoàn tác rõ ràng từng lệnh'],
            ['Kinh tế Context AI', 'Dữ liệu trả về gọn (10 sự kiện ≤ 3.000 byte), không đốt token'],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl p-5 text-left" style={{ width: '305px', background: 'rgba(13,25,50,0.82)', border: '1px solid rgba(56,189,248,0.42)', borderTop: '5px solid #1AE5BE' }}>
              <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#56E0C4' }}>{k}</div>
              <div style={{ fontSize: '13px', color: '#E2E8F0', marginTop: '6px', lineHeight: 1.45 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

/**
 * Whitepaper Slide 2: Tóm tắt & 1. Bốn gốc rễ của bài toán
 */
export function DgWp02FourProblems() {
  const problems = [
    ['1.1 Tín hiệu rải rác 4 tầng', 'Log SSH, log web, tiến trình/tệp OS và bảng socket/DNS nằm ở 4 công cụ, 4 định dạng khác nhau. Người trực mất vài phút ghép bối cảnh cho mỗi cảnh báo — vài trăm cảnh báo mỗi đêm là bất khả thi.', '#1D4ED8'],
    ['1.2 Quyết định không nhất quán', 'Thiếu tiêu chí viết ra thành code khiến hai người trực hoặc cùng một người ở hai ngày khác nhau ra hai kết luận khác nhau. Hệ thống trưởng thành cần "kết luận kèm lý do" thay vì chỉ "cảnh báo".', '#0284C7'],
    ['1.3 AI agent thiếu 4 lớp kiểm soát', 'Lớp phê duyệt bằng tay mỏng là hình thức nếu thiếu 4 thứ: guardrail cứng không tắt được, policy tách khỏi code, hành động hoàn tác được và nhật ký chống sửa.', '#EA580C'],
    ['1.4 Chi phí hạ tầng log quá nặng', 'Nền tảng thu thập log đầy đủ tốn nhiều GB RAM cho bộ tìm kiếm và đĩa phình theo thời gian — khiến nhiều đội vài chục VPS chọn ở lại với công cụ chặn IP theo regex.', '#DC2626'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="1. Bốn gốc rễ của khoảng trống quản trị máy chủ Linux"
      subtitle="Số máy chủ tăng nhanh hơn số người trực, trong khi AI agent bắt đầu được trao quyền đọc và đề xuất hành động"
      footerLeft={WP_FOOTER}
      footerRight="2 / 10"
    >
      <div className="grid grid-cols-2 gap-5 h-full py-2">
        {problems.map(([title, desc, color]) => (
          <div key={title} className="rounded-2xl bg-white p-6 flex flex-col justify-between" style={{ border: '1px solid #CBD5E1', borderLeft: `7px solid ${color}` }}>
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: 800, color }}>{title}</h3>
              <p style={{ fontSize: '13.8px', color: '#334155', marginTop: '10px', lineHeight: 1.52 }}>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 3: 2 & 5.2 So sánh các hướng hiện có & 8 sản phẩm
 */
export function DgWp03Comparison() {
  const rows = [
    ['DOmniGuard 0.15.1', 'tracefs, auditd, FIM, logtail, socket, pkg, DNS', 'Metadata + pause/cắt mạng', 'KEV, OSV, EPSS, vá ảo, 26 CIS', '20 actions, guardrail, HITL, rollback, fleet', '1 binary · 256 MB'],
    ['Fail2Ban', 'Log văn bản', 'Không', 'Không', 'Chặn IP theo regex', 'Rất nhẹ'],
    ['CrowdSec', 'Log + WAF', 'Không', 'Không', 'Bouncer, chia sẻ cộng đồng', 'Nhẹ'],
    ['OSSEC', 'Log, FIM, rootkit', 'Không', 'Policy cơ bản', 'Script phản ứng', 'Trung bình'],
    ['Wazuh', 'Log, FIM, syscollector, auditd', 'Một phần', 'CVE mạnh, SCA đầy đủ', 'Script, SOAR ngoài', 'Nặng'],
    ['Falco', 'eBPF đa syscall', 'Rất sâu', 'Không', 'Chỉ cảnh báo', 'Nhẹ'],
    ['osquery', 'SQL trên OS', 'Một phần', 'Kiểm kê, lỗ hổng', 'Chủ yếu đọc', 'Nhẹ'],
    ['EDR SaaS', 'eBPF / sensor nhân', 'Sâu', 'Nhiều', 'Cô lập, dừng, hoàn tác', 'Cao'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="2 & 5.2 Đối chiếu DOmniGuard với các hướng tiếp cận hiện có"
      subtitle="Khác biệt cốt lõi: kết hợp 4 thứ trong 1 binary — daemon tự chủ, bề mặt MCP AI, guardrail có hoàn tác và fleet zero-inbound"
      footerLeft={WP_FOOTER}
      footerRight="3 / 10"
    >
      <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
        <div className="grid grid-cols-12 px-4 py-2.5 text-white font-bold text-[11.5px]" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}>
          <div className="col-span-2">Sản phẩm</div>
          <div className="col-span-3">Telemetry runtime</div>
          <div className="col-span-2">Container</div>
          <div className="col-span-2">CVE &amp; Tuân thủ</div>
          <div className="col-span-2">Phản ứng</div>
          <div className="col-span-1">Chi phí</div>
        </div>
        <div className="divide-y divide-slate-200">
          {rows.map(([prod, tel, ctr, vuln, resp, cost], i) => (
            <div
              key={prod}
              className="grid grid-cols-12 px-4 py-2.5 items-center text-[11.2px]"
              style={{ backgroundColor: i === 0 ? '#EFF6FF' : i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
            >
              <div className={`col-span-2 font-extrabold pr-1 ${i === 0 ? 'text-[#1D4ED8]' : 'text-[#0F172A]'}`}>{prod}</div>
              <div className="col-span-3 text-[#334155] pr-1">{tel}</div>
              <div className="col-span-2 text-[#334155] pr-1">{ctr}</div>
              <div className="col-span-2 text-[#334155] pr-1">{vuln}</div>
              <div className="col-span-2 text-[#334155] pr-1">{resp}</div>
              <div className="col-span-1 font-bold text-[#0F766E]">{cost}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 4: 3.1–3.3 Ba nguyên tắc thiết kế đầu tiên
 */
export function DgWp04PrinciplesPart1() {
  const principles = [
    {
      num: '3.1',
      title: 'Máy quyết định, mô hình diễn giải',
      desc: 'Khối triage do code sinh ra dưới 1 giây từ dữ kiện đã lưu (CIDR quản trị, threat feed, lịch sử 14 ngày, phơi nhiễm cổng), loại bỏ raw log khỏi đầu vào chống prompt injection. Mô hình được phép bất đồng nhưng bắt buộc ghi cờ verdict_overridden và nêu bằng chứng mới.',
      color: '#1D4ED8',
    },
    {
      num: '3.2',
      title: 'Bằng chứng trước, kết luận sau',
      desc: 'Phân tầng dữ liệu: sự kiện mặc định gọn; chỉ khi đạt mức CRITICAL mới sinh ảnh chụp pháp y (cây tiến trình, FD đang mở, socket, ngữ cảnh tệp, log gần nhất) với giới hạn chặt dưới 200 ms và 64 KB để không làm chậm đường phát hiện.',
      color: '#0D9488',
    },
    {
      num: '3.3',
      title: 'Hành động phải hoàn tác được — hoặc nói rõ là không',
      desc: '4 hành động có đường lùi trực tiếp: chặn IP, cách ly tệp (lưu hash/owner/mtime khôi phục từng byte), khoá tài khoản, giới hạn Nginx. 3 hành động không hoàn tác được (dừng tiến trình, xoá tệp, reboot) luôn nêu rõ giới hạn và nằm ở mức cần người duyệt.',
      color: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="3. Nguyên tắc thiết kế (Phần 1): Tất định, Bằng chứng & Hoàn tác"
      subtitle="Một hệ thống nói rõ giới hạn từng hành động tạo niềm tin thật thay vì hứa hoàn tác mọi thứ rồi thất bại"
      footerLeft={WP_FOOTER}
      footerRight="4 / 10"
    >
      <div className="space-y-4 py-2">
        {principles.map((p) => (
          <div key={p.num} className="rounded-2xl bg-white p-5 flex items-start gap-5" style={{ border: '1px solid #CBD5E1', borderLeft: `7px solid ${p.color}` }}>
            <div className="w-12 h-12 rounded-xl text-white font-mono text-base font-extrabold flex items-center justify-center shrink-0" style={{ backgroundColor: p.color }}>
              {p.num}
            </div>
            <div>
              <h3 style={{ fontSize: '17.5px', fontWeight: 800, color: '#0F172A' }}>{p.title}</h3>
              <p style={{ fontSize: '13.8px', color: '#334155', marginTop: '6px', lineHeight: 1.52 }}>{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 5: 3.4–3.6 Ba nguyên tắc thiết kế tiếp theo (Kinh tế context!)
 */
export function DgWp05PrinciplesPart2() {
  return (
    <SlideFrameLight
      brand="dsoft"
      title="3. Nguyên tắc thiết kế (Phần 2): Đảo chiều, Kinh tế Context & Ranh giới"
      subtitle="Bài học thực tế: một sự kiện 836 byte từng đốt 201.000 token AI — DOmniGuard khóa ngân sách 10 sự kiện ≤ 3.000 byte"
      footerLeft={WP_FOOTER}
      footerRight="5 / 10"
    >
      <div className="grid grid-cols-3 gap-5 h-full py-2">
        <div className="rounded-2xl bg-white p-5 flex flex-col justify-between" style={{ border: '1px solid #93C5FD', borderTop: '7px solid #1D4ED8' }}>
          <div>
            <div className="font-mono text-xs font-extrabold text-[#1D4ED8]">NGUYÊN TẮC 3.4</div>
            <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#0F172A', marginTop: '6px' }}>Kênh ra ngoài, không mở cổng vào</h3>
            <p style={{ fontSize: '13.5px', color: '#334155', marginTop: '8px', lineHeight: 1.5 }}>
              Node sau NAT chủ động gọi ra Hub qua mTLS, không cần VPN hay sửa firewall biên. Đánh đổi có chủ đích: nếu Hub chết, node vẫn phát hiện và chặn cục bộ, chỉ tạm không nhận lệnh từ xa.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 flex flex-col justify-between" style={{ border: '1px solid #FDBA74', borderTop: '7px solid #EA580C' }}>
          <div>
            <div className="font-mono text-xs font-extrabold text-[#EA580C]">NGUYÊN TẮC 3.5 · BÀI HỌC THỰC TẾ</div>
            <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#0F172A', marginTop: '6px' }}>Kinh tế Context cho AI Agent</h3>
            <p style={{ fontSize: '13.5px', color: '#334155', marginTop: '8px', lineHeight: 1.5 }}>
              Bốn quy tắc cho mọi tool đọc: chỉ trả trường đổi quyết định, không lặp nội dung prompt, gộp socket trùng kèm số lượng, ẩn nhiễu loopback nhưng giữ bằng chứng ngoài vào. Có test khóa cứng <strong>10 sự kiện ≤ 3.000 byte</strong>.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 flex flex-col justify-between" style={{ border: '1px solid #6EE7B7', borderTop: '7px solid #0D9488' }}>
          <div>
            <div className="font-mono text-xs font-extrabold text-[#0D9488]">NGUYÊN TẮC 3.6</div>
            <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#0F172A', marginTop: '6px' }}>Ranh giới rõ với SIEM &amp; Panel</h3>
            <p style={{ fontSize: '13.5px', color: '#334155', marginTop: '8px', lineHeight: 1.5 }}>
              Không thay SIEM lưu log dài hạn và không thay control panel quản lý domain/mail/DB. Giữ ranh giới giúp binary nhỏ gọn và làm tốt đúng một lớp việc.
            </p>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 6: 4. Kiến trúc tham chiếu & Luồng 5 bước
 */
export function DgWp06ReferenceArch() {
  const steps = [
    ['01', 'Watcher phát hiện', 'Đọc tín hiệu từ log, FIM, tiến trình, socket, gói cài đặt và DNS.'],
    ['02', 'Rule & Threat Intel làm giàu', 'Khớp 29 rule MITRE, Sigma và 4 threat feed O(1) kèm ngữ cảnh container.'],
    ['03', 'Triage tất định (trước Webhook)', 'Tính sẵn mức độ, lý do và đề xuất trước khi bất kỳ AI agent nào đọc.'],
    ['04', 'Outbox SQLite WAL → Webhook', 'Lưu cục bộ bền vững trước khi đẩy ra Telegram, webhook HMAC hay syslog.'],
    ['05', 'Phê duyệt HITL → Executor', 'Yêu cầu hành động đi qua guardrail, hàng đợi duyệt rồi mới chạm hệ thống.'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="4. Kiến trúc tham chiếu & Luồng xử lý sự kiện 5 bước"
      subtitle="Triage chạy trước webhook để AI agent nhận một sự kiện đã có ý kiến kiểm toán được thay vì đống dữ liệu thô"
      footerLeft={WP_FOOTER}
      footerRight="6 / 10"
    >
      <div className="space-y-3.5 py-2">
        {steps.map(([num, title, desc], i) => (
          <div key={num} className="rounded-xl bg-white px-6 py-4 flex items-center gap-5" style={{ border: '1px solid #CBD5E1', borderLeft: `6px solid ${i === 2 ? '#0D9488' : '#1D4ED8'}` }}>
            <div className="w-10 h-10 rounded-xl text-white font-mono text-sm font-extrabold flex items-center justify-center shrink-0" style={{ backgroundColor: i === 2 ? '#0D9488' : '#1D4ED8' }}>
              {num}
            </div>
            <div className="w-[260px] shrink-0 font-extrabold text-[#0F172A]" style={{ fontSize: '15px' }}>{title}</div>
            <div style={{ fontSize: '13.8px', color: '#334155', lineHeight: 1.42 }}>{desc}</div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 7: 5.1 Số liệu đếm từ mã nguồn & 5.3 Những gì chưa đo
 */
export function DgWp07Verification() {
  const counts = [
    ['Công cụ MCP', '48 (28 đọc · 20 hành động)', 'Đếm lời gọi đăng ký trong internal/tools'],
    ['Rule MITRE', '29 rule · 4 gói YAML', 'Đếm id trong configs/rules/*.yaml'],
    ['Tiêu chí CIS', '26 tiêu chí Level 1', 'Đếm ID trong internal/posture/posture.go'],
    ['Threat feed mặc định', '4 feed O(1)', 'Đọc configs/config.example.yaml'],
    ['Quy mô mã nguồn', '39 packages · ~63.800 dòng Go · 109 tệp test', 'Đếm thư mục internal/, wc -l *.go & *_test.go'],
  ];

  const unmeasured = [
    'Chưa có benchmark tải độc lập (256 MB là trần cấu hình; <1s là mục tiêu thiết kế).',
    'Chưa có đo false positive trên tập dữ liệu công khai (cần đo trực tiếp tại môi trường khách).',
    'Chưa có chứng nhận bảo mật độc lập (báo cáo CIS ghi nhận cấu hình, không thay chứng nhận).',
    'Chưa có case study khách hàng công khai (sẽ bổ sung khi có khách cho phép công bố).',
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="5. Kiểm chứng kỹ thuật: Số liệu đếm từ code & Những gì chưa đo"
      subtitle="Bốn con số đầu là hợp đồng trực tiếp giữa tài liệu và mã nguồn — chỗ chưa có số đo độc lập được ghi rõ"
      footerLeft={WP_FOOTER}
      footerRight="7 / 10"
    >
      <div className="grid grid-cols-12 gap-5 h-full py-1">
        <div className="col-span-7 rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div className="px-5 py-2.5 text-white font-bold text-sm" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}>
            5.1 Số liệu đếm trực tiếp từ mã nguồn v0.15.1
          </div>
          <div className="divide-y divide-slate-200">
            {counts.map(([k, val, how], i) => (
              <div key={k} className="px-5 py-3" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}>
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-[#1E3A8A] text-[13.5px]">{k}</span>
                  <span className="font-mono text-xs font-extrabold text-[#0D9488]">{val}</span>
                </div>
                <div className="font-mono text-[11.2px] text-[#64748B] mt-0.5">{how}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-5 rounded-2xl bg-white p-5 flex flex-col justify-between" style={{ border: '1px solid #FDBA74', borderTop: '6px solid #EA580C' }}>
          <div>
            <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: '#9A3412' }}>5.3 Bốn nội dung chưa có số đo độc lập</h3>
            <div className="mt-3.5 space-y-3">
              {unmeasured.map((u, i) => (
                <div key={u} className="rounded-xl p-3" style={{ backgroundColor: '#FFF7ED', border: '1px solid #FED7AA' }}>
                  <span className="font-mono text-xs font-extrabold text-[#EA580C] mr-2">0{i + 1}</span>
                  <span style={{ fontSize: '12.6px', color: '#7C2D12', lineHeight: 1.42 }}>{u}</span>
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
 * Whitepaper Slide 8: 6. Bốn xu hướng công nghệ & Vị trí của DOmniGuard
 */
export function DgWp08TechTrends() {
  const trends = [
    ['6.1 MCP trở thành giao diện chuẩn cho agent', 'Một bộ 48 công cụ phục vụ đồng thời Claude, Cursor, Vira và agent nội bộ của khách mà không phải viết tích hợp riêng. Dữ liệu máy chủ được gắn nhãn không tin cậy để chống prompt injection.', '#1D4ED8'],
    ['6.2 Tất định quay lại làm trung tâm', 'Sau giai đoạn thử nghiệm LLM vận hành, đội bảo mật nhận ra quyết định phải tái lập và kiểm toán được. Giữ quyết định trong code và AI ở vai trò diễn giải là lợi thế lớn khi làm việc với đội bảo mật.', '#0284C7'],
    ['6.3 Chuỗi cung ứng phần mềm thành điều kiện mua sắm', 'Khách doanh nghiệp đòi hỏi SBOM CycloneDX và chữ ký số cosign keyless trước khi cài phần mềm bảo mật lên máy chủ sản xuất — DOmniGuard phát hành sẵn cho mọi bản.', '#0D9488'],
    ['6.4 Fleet đảo chiều kết nối (Zero-Inbound)', 'Thực tế hạ tầng đặt máy sau NAT và firewall biên chặt khiến mô hình node gọi ra Hub qua mTLS trở thành chuẩn triển khai gọn và thu nhỏ bề mặt tấn công.', '#EA580C'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="6. Bốn xu hướng công nghệ & Định vị của DOmniGuard"
      subtitle="Đi ngược trào lưu 'để AI agent tự lo' bằng kiến trúc tất định + MCP chuẩn hoá + SBOM ký số"
      footerLeft={WP_FOOTER}
      footerRight="8 / 10"
    >
      <div className="grid grid-cols-2 gap-5 h-full py-2">
        {trends.map(([title, desc, color]) => (
          <div key={title} className="rounded-2xl bg-white p-6 flex flex-col justify-between" style={{ border: '1px solid #CBD5E1', borderTop: `7px solid ${color}` }}>
            <div>
              <h3 style={{ fontSize: '16.5px', fontWeight: 800, color }}>{title}</h3>
              <p style={{ fontSize: '13.6px', color: '#334155', marginTop: '10px', lineHeight: 1.5 }}>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 9: 7. Giới hạn & Ba phép đo ưu tiên giai đoạn tới
 */
export function DgWp09RoadmapAndMeasurements() {
  const techGaps = [
    ['Chưa có eBPF CO-RE', 'Khoảng trống lớn nhất so với công cụ quan sát container; hiện dùng tracefs, auditd và dự phòng /proc.'],
    ['Chưa có YARA', 'Quét chữ ký YARA đòi hỏi thư viện C, đi ngược mục tiêu 1 binary Go tĩnh — đánh đổi có chủ đích.'],
    ['Chưa có HA nhiều Hub & Multi-tenant', 'Hiện một Hub phục vụ một fleet; nhiều đơn vị trực thuộc cần mỗi đơn vị một Hub riêng.'],
    ['Giới hạn vận hành đã chọn', 'Không kèm đội trực SOC 24/7 và không tự động nâng cấp/vá gói hệ điều hành thay khách.'],
  ];

  const nextMeasurements = [
    ['01', 'Đo RAM & CPU dưới tải thật', 'Bao gồm kịch bản nhiều sự kiện phát sinh đồng thời trên máy chủ thực tế.'],
    ['02', 'Đo tỷ lệ False Positive theo nhóm khách', 'Đo riêng cho nhóm VPS ứng dụng, cụm container và máy chủ hosting website.'],
    ['03', 'Đo độ trễ sự kiện → kết luận', 'Kiểm thử trong điều kiện mạng chậm và mất kết nối tạm thời tới feed.'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="7. Giới hạn hiện tại & Ba phép đo ưu tiên trước khi mở rộng"
      subtitle="Ba phép đo thực nghiệm quyết định phần lớn giá trị thương mại nên được ưu tiên làm trước khi thêm tính năng mới"
      footerLeft={WP_FOOTER}
      footerRight="9 / 10"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-1">
        <div className="col-span-6 space-y-3">
          <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#9A3412', textTransform: 'uppercase' }}>7.1–7.2 Giới hạn kỹ thuật &amp; vận hành</div>
          {techGaps.map(([k, v]) => (
            <div key={k} className="rounded-xl bg-white p-4" style={{ border: '1px solid #FDBA74', borderLeft: '6px solid #EA580C' }}>
              <div style={{ fontSize: '14px', fontWeight: 800, color: '#9A3412' }}>{k}</div>
              <p style={{ fontSize: '12.6px', color: '#475569', marginTop: '4px', lineHeight: 1.42 }}>{v}</p>
            </div>
          ))}
        </div>

        <div className="col-span-6 space-y-3.5">
          <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#1E3A8A', textTransform: 'uppercase' }}>7.3 Ba phép đo cần thực hiện giai đoạn tới</div>
          {nextMeasurements.map(([num, title, desc]) => (
            <div key={num} className="rounded-2xl bg-white p-5 flex items-start gap-4" style={{ border: '1px solid #93C5FD', borderTop: '5px solid #1D4ED8' }}>
              <span className="font-mono text-lg font-extrabold text-[#1D4ED8]">{num}</span>
              <div>
                <div style={{ fontSize: '15px', fontWeight: 800, color: '#0F172A' }}>{title}</div>
                <p style={{ fontSize: '13px', color: '#334155', marginTop: '5px', lineHeight: 1.45 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Whitepaper Slide 10: 8. Kết luận
 */
export function DgWp10Conclusion() {
  const pillars = [
    ['01', 'Máy quyết định để kiểm toán được', 'Đặt logic triage trong code tất định thay vì phụ thuộc tính ngẫu nhiên của mô hình ngôn ngữ.'],
    ['02', 'Hoàn tác được hoặc nói rõ là không', 'Bảo vệ người vận hành khỏi rủi ro tự khóa hệ thống và minh bạch mọi hành động không thể đảo ngược.'],
    ['03', 'Context là chi phí thật', 'Thiết kế dữ liệu trả về cho AI agent đủ gọn, lọc nhiễu nhưng giữ nguyên bằng chứng cốt lõi.'],
  ];

  return (
    <SlideFrameDark brand="dsoft">
      <div className="px-14 py-6 flex flex-col justify-center h-full">
        <span style={{ fontSize: '15px', fontWeight: 700, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          8. Kết luận · Công ty TNHH Công nghệ DSOFT
        </span>
        <h1 className="mt-2" style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '40px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.18, maxWidth: '960px' }}>
          Giữ binary nhỏ, giữ dữ liệu tại chỗ và giữ con người ở vị trí quyết định cuối cùng
        </h1>
        <p className="mt-4 max-w-4xl" style={{ fontSize: '16px', color: '#CBD5E1', lineHeight: 1.55 }}>
          Bài toán bảo vệ máy chủ Linux đã có đủ công cụ rời rạc; chỗ thiếu là một lớp nối tín hiệu, kết luận nhất quán và kiểm soát hành động của AI. Phần còn thiếu (eBPF CO-RE, HA nhiều Hub, chứng nhận) là việc của các phiên bản tiếp theo — không hứa trước những gì chưa có.
        </p>

        <div className="mt-8 grid grid-cols-3 gap-6">
          {pillars.map(([num, title, desc]) => (
            <div key={num} className="rounded-xl p-5" style={{ backgroundColor: 'rgba(26, 46, 86, 0.85)', borderTop: '5px solid #1AE5BE' }}>
              <div className="font-mono text-sm font-extrabold text-emerald-400">NGUYÊN TẮC {num}</div>
              <div style={{ fontSize: '17px', fontWeight: 800, color: '#FFFFFF', marginTop: '6px' }}>{title}</div>
              <p style={{ fontSize: '13.5px', color: '#CBD5E1', marginTop: '7px', lineHeight: 1.48 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

export const DOMNIGUARD_WHITEPAPER_SECTIONS = [
  { id: 'cover', label: 'Mở đầu & Vấn đề', startSlide: 1 },
  { id: 'compare', label: 'So sánh & Nguyên tắc', startSlide: 3 },
  { id: 'arch', label: 'Kiến trúc & Kiểm chứng', startSlide: 6 },
  { id: 'trends', label: 'Xu hướng & Phép đo', startSlide: 8 },
  { id: 'conclusion', label: 'Kết luận', startSlide: 10 },
];

export const DOMNIGUARD_WHITEPAPER_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Trang bìa', shortTitle: 'Bìa — Whitepaper DOmniGuard v0.15.1', theme: 'dark', component: DgWp01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Vấn đề', shortTitle: '1. Bốn gốc rễ bài toán máy chủ Linux', theme: 'light', component: DgWp02FourProblems },
  { pageNumber: 3, section: 'architecture', sectionLabel: 'So sánh', shortTitle: '2 & 5.2 So sánh 8 giải pháp bảo mật', theme: 'light', component: DgWp03Comparison },
  { pageNumber: 4, section: 'security', sectionLabel: 'Nguyên tắc 1', shortTitle: '3.1–3.3 Tất định, Bằng chứng & Hoàn tác', theme: 'light', component: DgWp04PrinciplesPart1 },
  { pageNumber: 5, section: 'security', sectionLabel: 'Nguyên tắc 2', shortTitle: '3.4–3.6 Đảo chiều, Context AI & Ranh giới', theme: 'light', component: DgWp05PrinciplesPart2 },
  { pageNumber: 6, section: 'architecture', sectionLabel: 'Kiến trúc', shortTitle: '4. Kiến trúc tham chiếu & 5 bước xử lý', theme: 'light', component: DgWp06ReferenceArch },
  { pageNumber: 7, section: 'results', sectionLabel: 'Kiểm chứng', shortTitle: '5.1 Số liệu từ code & 5.3 Chưa đo', theme: 'light', component: DgWp07Verification },
  { pageNumber: 8, section: 'results', sectionLabel: 'Xu hướng', shortTitle: '6. Bốn xu hướng công nghệ 2026', theme: 'light', component: DgWp08TechTrends },
  { pageNumber: 9, section: 'results', sectionLabel: 'Phép đo', shortTitle: '7. Giới hạn & 3 phép đo giai đoạn tới', theme: 'light', component: DgWp09RoadmapAndMeasurements },
  { pageNumber: 10, section: 'results', sectionLabel: 'Kết luận', shortTitle: '8. Kết luận — Ba nguyên tắc cốt lõi', theme: 'dark', component: DgWp10Conclusion },
];
