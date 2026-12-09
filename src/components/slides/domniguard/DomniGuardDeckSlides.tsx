import React from 'react';
import { SlideDefinition } from '../allSlides';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const DECK_FOOTER = 'Công ty TNHH Công nghệ DSoft · DOmniGuard v0.15.1 · Bộ slide giới thiệu sản phẩm';

/**
 * Slide 1: Cover
 */
export function DgDeck01Cover() {
  return (
    <SlideFrameDark brand="dsoft">
      <div className="flex flex-col items-center justify-center text-center px-12 -mt-6">
        <div className="mb-7 flex flex-col items-center">
          <span style={{ fontSize: '18px', fontWeight: 600, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Bộ slide giới thiệu sản phẩm · Phiên bản 0.15.1 · DSoft
          </span>
          <div style={{ width: '340px', height: '1px', background: 'linear-gradient(90deg, transparent, #38BDF8, transparent)', marginTop: '10px', opacity: 0.75 }} />
        </div>

        <h1 style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '64px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.07em', lineHeight: 1.06 }}>
          DOmniGuard
        </h1>

        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '33px',
            fontWeight: 800,
            letterSpacing: '0.015em',
            lineHeight: 1.28,
            marginTop: '14px',
            maxWidth: '980px',
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 48%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          CANH MÁY CHỦ LINUX BẰNG MỘT BINARY THAY VÌ MỘT CHỒNG SẢN PHẨM
        </h2>

        <p className="mt-5 max-w-3xl" style={{ fontSize: '17px', color: '#CBD5E1', lineHeight: 1.55 }}>
          Phát hiện từ dữ liệu thật trên máy chủ · Kết luận bằng luật tất định · Trao 48 công cụ MCP cho AI điều tra dưới 3 tầng kiểm soát · Hoàn tác được &amp; Fleet Hub mTLS không mở cổng vào.
        </p>

        <div className="mt-10 grid grid-cols-3 gap-8">
          {[
            ['17 MB · 256 MB RAM', '1 binary Go tĩnh + SQLite WAL'],
            ['48 Công cụ MCP', '28 đọc/triage · 20 hành động có duyệt'],
            ['0 Cổng mở Inbound', 'Fleet Hub mTLS · Chữ ký Ed25519'],
          ].map(([val, sub]) => (
            <div
              key={val}
              className="rounded-xl px-5 py-4 text-left"
              style={{
                width: '275px',
                background: 'rgba(13, 25, 50, 0.8)',
                border: '1px solid rgba(56, 189, 248, 0.45)',
                borderTop: '6px solid #38BDF8',
              }}
            >
              <div className="font-mono" style={{ fontSize: '20px', fontWeight: 800, color: '#56E0C4' }}>{val}</div>
              <div style={{ fontSize: '13.2px', color: '#E2E8F0', marginTop: '6px', lineHeight: 1.4 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

/**
 * Slide 2: Sự cố bắt đầu từ một dòng log, nhưng người trực không trả lời được ba câu hỏi
 */
export function DgDeck02ThreeQuestions() {
  const qs = [
    {
      num: '01',
      q: 'Cảnh báo này có thật không?',
      desc: 'Một đợt dò mật khẩu SSH lúc 2 giờ sáng sinh ra vài nghìn dòng log rời rạc. Người trực không rõ địa chỉ nào là quét tự động, địa chỉ nào đã đăng nhập thành công hay tiến trình cha nằm ở đâu.',
      grad: 'linear-gradient(90deg, #0284C7 0%, #1E3A8A 100%)',
      border: '#3B82F6',
    },
    {
      num: '02',
      q: 'Ai được phép xử lý?',
      desc: 'Khi đưa AI hoặc tự động hoá vào ứng cứu, rủi ro lớn nhất là chặn nhầm IP quản trị hoặc dừng nhầm dịch vụ sản xuất mà không có ranh giới quyền hạn rõ ràng.',
      grad: 'linear-gradient(90deg, #F59E0B 0%, #EA580C 100%)',
      border: '#FB923C',
    },
    {
      num: '03',
      q: 'Xử lý xong lấy gì chứng minh?',
      desc: 'Sau sự cố, đội bảo mật và kiểm toán cần bằng chứng nguyên gốc, lý do ra quyết định và lịch sử hành động không thể sửa lén — chỗ hầu hết công cụ chặn IP cơ bản đều bỏ trống.',
      grad: 'linear-gradient(90deg, #DC2626 0%, #E11D48 100%)',
      border: '#FCA5A5',
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Sự cố bắt đầu từ một dòng log, nhưng người trực thiếu 3 câu trả lời"
      subtitle="Ba khoảng trống mà công cụ chặn IP theo regex lẫn hệ thống cảnh báo rời rạc đều bỏ ngỏ lúc 2 giờ sáng"
      footerLeft={DECK_FOOTER}
      footerRight="2 / 14"
    >
      <div className="grid grid-cols-3 gap-6 h-full py-2">
        {qs.map((item) => (
          <div key={item.num} className="rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: `1px solid ${item.border}` }}>
            <div className="px-6 py-4 text-white flex items-center justify-between" style={{ background: item.grad }}>
              <span style={{ fontSize: '17px', fontWeight: 800, lineHeight: 1.3 }}>{item.q}</span>
              <span className="font-mono text-xl font-extrabold opacity-90 shrink-0 ml-2">{item.num}</span>
            </div>
            <div className="p-6 flex-1 flex items-center">
              <p style={{ fontSize: '14.6px', color: '#334155', lineHeight: 1.56 }}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 3: DOG đọc những gì đang thật sự xảy ra trên máy
 */
export function DgDeck03Telemetry() {
  const sources = [
    {
      num: '01',
      title: 'Log SSH, Nginx & Syslog',
      desc: 'Bắt dò mật khẩu, quét tên người dùng, đăng nhập thành công sau nhiều lần sai, root login ngoài danh sách quản trị, bão request web và đột biến toàn cục.',
      color: '#1D4ED8',
    },
    {
      num: '02',
      title: 'Toàn vẹn tệp (FIM) & Thư mục Upload',
      desc: 'Theo dõi thay đổi hệ thống tệp và quét lại định kỳ — phát hiện ngay tệp thực thi hoặc PHP lạ vừa rơi vào thư mục upload kèm 10 dòng truy cập web gần nhất.',
      color: '#0284C7',
    },
    {
      num: '03',
      title: 'Tiến trình qua tracefs, auditd & /proc',
      desc: 'Ghi nhận tiến trình thực thi và xây chuỗi phả hệ (process lineage) ngay tại máy chủ, tự động lùi về /proc và auditd khi kernel hoặc quyền giới hạn.',
      color: '#0D9488',
    },
    {
      num: '04',
      title: 'Bảng Socket, Gói cài đặt & Truy vấn DNS',
      desc: 'Phân loại cổng mở theo mức phơi nhiễm, kiểm kê gói hệ điều hành đối chiếu CVE (OSV, KEV, EPSS) và đọc log resolver phát hiện tên miền xấu hoặc DGA.',
      color: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="DOG đọc những gì đang thật sự xảy ra ngay trên máy chủ"
      subtitle="Chạy trực tiếp tại chỗ — không có dữ liệu tự khai, không agent phụ và không dịch vụ đám mây chen giữa"
      footerLeft={DECK_FOOTER}
      footerRight="3 / 14"
    >
      <div className="grid grid-cols-2 gap-5 h-full py-2">
        {sources.map((s) => (
          <div
            key={s.num}
            className="rounded-2xl bg-white p-6 flex flex-col justify-between"
            style={{ border: '1px solid #CBD5E1', borderLeft: `7px solid ${s.color}` }}
          >
            <div>
              <div className="flex items-center justify-between">
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0F172A' }}>{s.title}</h3>
                <span className="font-mono text-base font-extrabold" style={{ color: s.color }}>{s.num}</span>
              </div>
              <p style={{ fontSize: '14.2px', color: '#475569', marginTop: '10px', lineHeight: 1.52 }}>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 4: Máy quyết định trước, mô hình ngôn ngữ diễn giải sau
 */
export function DgDeck04DeterministicTriage() {
  return (
    <SlideFrameLight
      brand="dsoft"
      title="Máy quyết định trước, mô hình ngôn ngữ diễn giải sau"
      subtitle="Quyết định không phụ thuộc mạng hay nhà cung cấp AI — cùng một sự kiện luôn cho cùng một kết luận kiểm toán được"
      footerLeft={DECK_FOOTER}
      footerRight="4 / 14"
    >
      <div className="grid grid-cols-12 gap-7 h-full py-2 items-stretch">
        <div className="col-span-6 rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #3B82F6' }}>
          <div className="px-6 py-4 text-white" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)' }}>
            <div className="text-xs font-mono font-bold opacity-90">BƯỚC 1 · CODE TẤT ĐỊNH (DƯỚI 1 GIÂY)</div>
            <div style={{ fontSize: '19px', fontWeight: 800, marginTop: '2px' }}>Khối Triage sinh sẵn trong sự kiện</div>
          </div>
          <div className="p-6 space-y-3.5 flex-1">
            {[
              'Mức độ nghiêm trọng, lý do cụ thể và hành động đề xuất do code sinh ra.',
              'Dựa hoàn toàn vào dữ kiện đã lưu: CIDR quản trị, threat feed, lịch sử 14 ngày và mức phơi nhiễm cổng.',
              'Loại raw log khỏi đầu vào quyết định để chống prompt injection từ kẻ tấn công.',
              'Hôm nay và tháng sau cho cùng một kết luận — kiểm toán và tái lập được 100%.',
            ].map((pt, i) => (
              <div key={pt} className="flex items-start gap-3">
                <span className="font-mono text-xs font-extrabold text-[#1D4ED8] mt-1">0{i + 1}</span>
                <span style={{ fontSize: '14.2px', color: '#1E293B', lineHeight: 1.48 }}>{pt}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-6 rounded-2xl bg-white overflow-hidden flex flex-col" style={{ border: '1px solid #4ADE80' }}>
          <div className="px-6 py-4 text-white" style={{ background: 'linear-gradient(90deg, #0D9488 0%, #16A34A 100%)' }}>
            <div className="text-xs font-mono font-bold opacity-90">BƯỚC 2 · AI AGENT (DIỄN GIẢI &amp; ĐIỀU TRA)</div>
            <div style={{ fontSize: '19px', fontWeight: 800, marginTop: '2px' }}>Bổ sung bằng chứng &amp; giải thích cho người trực</div>
          </div>
          <div className="p-6 space-y-3.5 flex-1">
            {[
              'Đọc sự kiện đã có kết luận sẵn thay vì đốt ngân sách token trên đống log thô.',
              'Truy vấn bổ sung cây tiến trình, socket, ảnh chụp pháp y và nguồn threat intel.',
              'Diễn giải bối cảnh bằng ngôn ngữ tự nhiên rõ ràng cho người trực và quản lý.',
              'Được phép bất đồng với policy, nhưng bắt buộc ghi cờ verdict_overridden và nêu bằng chứng mới.',
            ].map((pt, i) => (
              <div key={pt} className="flex items-start gap-3">
                <span className="font-mono text-xs font-extrabold text-[#0D9488] mt-1">0{i + 1}</span>
                <span style={{ fontSize: '14.2px', color: '#1E293B', lineHeight: 1.48 }}>{pt}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 5: Mọi hành động đi qua ba tầng trước khi chạm vào hệ thống
 */
export function DgDeck05ThreeLayers() {
  const layers = [
    {
      num: '01',
      title: 'GUARDRAIL CỨNG — KHÔNG TẮT ĐƯỢC BẰNG CẤU HÌNH',
      desc: 'Từ chối tuyệt đối chặn IP nội bộ, IP quản trị, loopback và IP đang giữ phiên SSH; bảo vệ PID hệ thống, PID của DOG và danh sách tệp nhạy cảm.',
      sleeve: '#1E3A8A',
      tag: 'Chạy trước & chạy lại lúc thi hành',
    },
    {
      num: '02',
      title: 'POLICY BA MỨC — PHÂN RẠCH QUYỀN TỰ ĐỘNG',
      desc: 'Ba trạng thái rõ ràng: tự chạy (auto_execute), cần duyệt (require_approval) và từ chối (deny). Hỗ trợ chế độ dry_run xem trước không chạm hệ thống.',
      sleeve: '#0284C7',
      tag: 'Tool chưa khai báo mặc định cần duyệt',
    },
    {
      num: '03',
      title: 'NGƯỜI DUYỆT QUA TELEGRAM HOẶC DÒNG LỆNH (HITL)',
      desc: 'Yêu cầu chờ duyệt có thời hạn 15 phút, gộp trùng thẻ duyệt cho cùng mục tiêu. Ngay khi người trực bấm duyệt, Guardrail chạy lại lần nữa phòng trạng thái đã đổi.',
      sleeve: '#0D9488',
      tag: 'Chống TOCTOU / PID tái sử dụng',
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Mọi hành động đi qua ba tầng trước khi chạm vào hệ thống"
      subtitle="Ba lớp bảo vệ được chạy lại lần nữa ngay trước thời điểm thi hành phòng trường hợp trạng thái máy đã đổi"
      footerLeft={DECK_FOOTER}
      footerRight="5 / 14"
    >
      <div className="space-y-5 py-2 px-4">
        {layers.map((l) => (
          <div
            key={l.num}
            className="rounded-2xl overflow-hidden flex items-stretch"
            style={{ backgroundColor: l.sleeve, padding: '8px 0 0 12px', boxShadow: '0 6px 18px rgba(15,23,42,0.08)' }}
          >
            <div className="w-16 shrink-0 flex items-center justify-center pr-2">
              <span className="font-mono text-2xl font-extrabold text-white">{l.num}</span>
            </div>
            <div className="flex-1 bg-white rounded-tl-xl rounded-br-2xl px-6 py-4 flex items-center justify-between gap-6">
              <div className="min-w-0">
                <h3 style={{ fontSize: '16.5px', fontWeight: 800, color: l.sleeve }}>{l.title}</h3>
                <p style={{ fontSize: '14px', color: '#334155', marginTop: '5px', lineHeight: 1.45 }}>{l.desc}</p>
              </div>
              <div
                className="shrink-0 rounded-xl px-4 py-2.5 text-center text-white font-bold"
                style={{ width: '240px', backgroundColor: l.sleeve, fontSize: '12.8px' }}
              >
                {l.tag}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 6: AI agent điều tra qua 48 công cụ, nhưng không tự thi hành
 */
export function DgDeck06McpTools() {
  return (
    <SlideFrameLight
      brand="dsoft"
      title="AI agent điều tra qua 48 công cụ MCP, nhưng không tự thi hành"
      subtitle="Cùng một giao thức MCP chuẩn cho Claude, Cursor và agent nội bộ — tuyệt đối không có đường tắt bỏ qua duyệt"
      footerLeft={DECK_FOOTER}
      footerRight="6 / 14"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-2">
        <div className="col-span-6 rounded-2xl bg-white p-6 flex flex-col justify-between" style={{ border: '1px solid #93C5FD', borderTop: '7px solid #1D4ED8' }}>
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-extrabold text-[#1D4ED8]">NHÓM ĐIỀU TRA</span>
              <span className="font-mono text-3xl font-extrabold text-[#1D4ED8]">28</span>
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0F172A', marginTop: '4px' }}>Công cụ Đọc &amp; Thu thập Bằng chứng</h3>
            <ul className="mt-4 space-y-2.5" style={{ fontSize: '13.8px', color: '#334155', lineHeight: 1.45 }}>
              <li>• Xem tiến trình, cây phả hệ (process lineage), socket &amp; cổng lắng nghe</li>
              <li>• Đọc log theo tên khai báo, đọc tệp trong sandbox &amp; so mã băm baseline</li>
              <li>• Tra threat feed, lỗ hổng CVE, plugin WordPress, website &amp; container</li>
              <li>• Lấy ảnh chụp pháp y (&lt;200 ms, ≤64 KB) và ghi kết luận triage</li>
            </ul>
          </div>
          <div className="mt-4 rounded-xl px-4 py-2.5 text-xs font-bold text-[#1E3A8A]" style={{ backgroundColor: '#EFF6FF' }}>
            Token chỉ đọc tách riêng — gọi công cụ hành động bị từ chối POLICY_DENIED.
          </div>
        </div>

        <div className="col-span-6 rounded-2xl bg-white p-6 flex flex-col justify-between" style={{ border: '1px solid #FDBA74', borderTop: '7px solid #EA580C' }}>
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-extrabold text-[#EA580C]">NHÓM ỨNG CỨU</span>
              <span className="font-mono text-3xl font-extrabold text-[#EA580C]">20</span>
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0F172A', marginTop: '4px' }}>Công cụ Hành động có Kiểm soát</h3>
            <ul className="mt-4 space-y-2.5" style={{ fontSize: '13.8px', color: '#334155', lineHeight: 1.45 }}>
              <li>• Chặn IP đơn / chặn lô (1–100 IP), giới hạn tần suất Nginx, Cloudflare UAM</li>
              <li>• Cách ly tệp, khôi phục tệp, dừng tiến trình, khoá tài khoản, khởi động dịch vụ</li>
              <li>• Cô lập mạng máy chủ, tạm dừng hoặc cắt mạng container</li>
              <li>• Mọi công cụ không khai báo trong policy mặc định rơi vào mức cần người duyệt</li>
            </ul>
          </div>
          <div className="mt-4 rounded-xl px-4 py-2.5 text-xs font-bold text-[#9A3412]" style={{ backgroundColor: '#FFF7ED' }}>
            Hỗ trợ Streamable HTTP/TLS, SSE, proxy theo node, Unix socket và cầu stdio.
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 7: Hành động có hậu quả đều hoàn tác được và để lại dấu vết
 */
export function DgDeck07RollbackAudit() {
  const reversible = [
    ['Chặn IP firewall', 'ban_ip_firewall / ban_ips_batch', 'Lệnh gỡ unban_ip hoặc rollback_action'],
    ['Cách ly tệp nghi vấn', 'quarantine_file (lưu hash, owner, mtime)', 'restore_quarantined_file chuẩn từng byte'],
    ['Khoá tài khoản', 'lock_system_user', 'unlock_system_user mở lại tức thì'],
    ['Giới hạn Nginx / Cô lập', 'rate_limit_ip_nginx · isolate_host_network', 'Xoá rule reload · release_host_isolation'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Hành động có hậu quả đều hoàn tác được và để lại dấu vết bất biến"
      subtitle="Bốn nhóm hành động có đường lùi trực tiếp đi kèm nhật ký kiểm toán nối chuỗi băm — sửa một dòng là lộ ngay"
      footerLeft={DECK_FOOTER}
      footerRight="7 / 14"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div className="grid grid-cols-12 px-5 py-3 text-white font-bold" style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0D9488 100%)', fontSize: '13.8px' }}>
            <div className="col-span-3">Hành động</div>
            <div className="col-span-5">Cơ chế thực thi</div>
            <div className="col-span-4">Đường lùi (Hoàn tác)</div>
          </div>
          <div className="divide-y divide-slate-200">
            {reversible.map(([act, mech, undo], i) => (
              <div key={act} className="grid grid-cols-12 px-5 py-3.5 items-center" style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC', fontSize: '13.4px' }}>
                <div className="col-span-3 font-extrabold text-[#1E3A8A]">{act}</div>
                <div className="col-span-5 font-mono text-xs text-[#334155]">{mech}</div>
                <div className="col-span-4 font-bold text-[#0D9488]">{undo}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5 mt-4">
          <div className="rounded-xl p-4" style={{ backgroundColor: '#0F172A', color: '#FFFFFF' }}>
            <div className="font-mono text-xs font-extrabold text-emerald-400">AUDIT CHUỖI BĂM (HASH CHAIN)</div>
            <p className="mt-1.5 text-[13.2px] text-slate-200 leading-relaxed">
              Mỗi bản ghi kiểm toán khoá bản ghi trước bằng hàm băm. Chạy <span className="font-mono text-sky-300">dog audit verify</span> phát hiện chính xác dòng nào bị chỉnh sửa.
            </p>
          </div>
          <div className="rounded-xl p-4" style={{ backgroundColor: '#FFF7ED', border: '1px solid #FDBA74' }}>
            <div className="text-xs font-extrabold text-[#9A3412] uppercase">Minh bạch hành động không hoàn tác được</div>
            <p className="mt-1.5 text-[13.2px] text-[#7C2D12] leading-relaxed">
              Dừng tiến trình, xoá tệp và khởi động lại máy không thể lùi — hệ thống ghi rõ giới hạn này và luôn yêu cầu người duyệt.
            </p>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 8: Một Hub quản nhiều máy chủ, chỉ mở kết nối ra ngoài
 */
export function DgDeck08FleetHub() {
  const features = [
    {
      num: '01',
      title: 'Node không mở cổng vào, không cần VPN',
      desc: 'Máy chủ nằm sau NAT vẫn tham gia được fleet vì agent chủ động gọi ra Hub. Không phải xin mở firewall biên hay dựng đường hầm phức tạp.',
      color: '#1D4ED8',
    },
    {
      num: '02',
      title: 'Kênh mã hoá hai chiều bằng mTLS',
      desc: 'Node đăng ký bằng mã tham gia dùng một lần có hạn dùng (dgc_...), sau đó duy trì kênh TLS 1.2+ xác thực chứng chỉ hai chiều về Hub (:9443).',
      color: '#0D9488',
    },
    {
      num: '03',
      title: 'Rule & Danh sách chặn ký chữ ký Ed25519',
      desc: 'Mọi policy bundle phát từ Hub đều mang chữ ký Ed25519; node xác minh chữ ký trước khi áp dụng. Hỗ trợ miễn dịch bầy đàn lan truyền lệnh chặn toàn cụm.',
      color: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Một Fleet Hub quản nhiều máy chủ, chỉ mở kết nối ra ngoài"
      subtitle="Đảo chiều kết nối giúp triển khai nhanh trên hạ tầng sau NAT và thu nhỏ tối đa bề mặt tấn công"
      footerLeft={DECK_FOOTER}
      footerRight="8 / 14"
    >
      <div className="grid grid-cols-3 gap-6 h-full py-2">
        {features.map((f) => (
          <div key={f.num} className="rounded-2xl bg-white p-6 flex flex-col justify-between" style={{ border: '1px solid #CBD5E1', borderTop: `7px solid ${f.color}` }}>
            <div>
              <span className="font-mono text-sm font-extrabold" style={{ color: f.color }}>TRỤ CỘT {f.num}</span>
              <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0F172A', marginTop: '8px', lineHeight: 1.3 }}>{f.title}</h3>
              <p style={{ fontSize: '14.2px', color: '#475569', marginTop: '10px', lineHeight: 1.52 }}>{f.desc}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200 font-mono text-xs text-slate-500">
              Telegram Hub: /fleet · /node · /vuln · /herd · /isolation
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 9: Nội dung website cũng được canh, không chỉ hệ điều hành
 */
export function DgDeck09HostingGuard() {
  const pillars = [
    {
      title: 'Kiểm kê Website chỉ đọc',
      desc: 'Tự nhận diện domain, docroot, ứng dụng, phiên bản PHP, chứng chỉ TLS và chủ sở hữu trên Nginx, Apache, OpenLiteSpeed. Không sửa và không reload web server.',
      color: '#1D4ED8',
    },
    {
      title: 'WAF ModSecurity theo từng Domain',
      desc: 'Dùng OWASP Core Rule Set, render rule vào thư mục riêng /etc/domniguard/waf/<domain>.conf để control panel thêm đúng một dòng include. Mặc định chạy chế độ phát hiện (detect) trước.',
      color: '#0D9488',
    },
    {
      title: 'Quét Webshell, WordPress & Hoàn tác',
      desc: 'Hơn 20 chữ ký PHP cộng heuristic cho upload/tmp/cache và đối chiếu advisory plugin WordPress. Cách ly webshell lưu đầy đủ metadata để khôi phục đúng từng byte.',
      color: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Nội dung website cũng được canh, không chỉ tầng hệ điều hành"
      subtitle="Phát hiện file PHP lạ trong thư mục upload sớm nhất mà không bao giờ ghi đè cấu hình của control panel"
      footerLeft={DECK_FOOTER}
      footerRight="9 / 14"
    >
      <div className="grid grid-cols-3 gap-6 h-full py-2">
        {pillars.map((p, i) => (
          <div key={p.title} className="rounded-2xl bg-white p-6 flex flex-col justify-between" style={{ border: '1px solid #CBD5E1', borderTop: `7px solid ${p.color}` }}>
            <div>
              <span className="font-mono text-xs font-extrabold" style={{ color: p.color }}>HOSTING GUARD 0{i + 1}</span>
              <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0F172A', marginTop: '8px' }}>{p.title}</h3>
              <p style={{ fontSize: '14.2px', color: '#475569', marginTop: '10px', lineHeight: 1.54 }}>{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 10: Máy chủ chạy container vẫn nhìn thấy bên trong
 */
export function DgDeck10ContainerGuard() {
  return (
    <SlideFrameLight
      brand="dsoft"
      title="Máy chủ chạy container vẫn nhìn thấy rõ bên trong"
      subtitle="DOG chạy trên host và đọc metadata qua Docker / Podman socket — không cần sửa workload hay cài agent vào container"
      footerLeft={DECK_FOOTER}
      footerRight="10 / 14"
    >
      <div className="grid grid-cols-12 gap-6 h-full py-2">
        <div className="col-span-7 space-y-4">
          {[
            ['Sự kiện mang đầy đủ ngữ cảnh container', 'Tự động gắn mã container, tên, image, compose project và trạng thái vào sự kiện tiến trình phát sinh bên trong.', '#1D4ED8'],
            ['Đọc metadata qua Docker / Podman socket', 'Mặc định đọc /var/run/docker.sock ngay từ host, không mount socket vào container ứng dụng. Nếu thiếu socket, các cảm biến còn lại vẫn chạy bình thường.', '#0284C7'],
            ['Hành động phản ứng luôn cần người duyệt', 'Hai công cụ pause_container và disconnect_container_network luôn ở mức require_approval. Container của chính DOG và container mang nhãn bảo vệ bị từ chối thao tác.', '#EA580C'],
          ].map(([title, desc, color], i) => (
            <div key={title} className="rounded-2xl bg-white p-5 flex items-start gap-4" style={{ border: '1px solid #CBD5E1', borderLeft: `6px solid ${color}` }}>
              <span className="font-mono text-sm font-extrabold mt-0.5" style={{ color }}>0{i + 1}</span>
              <div>
                <div style={{ fontSize: '16px', fontWeight: 800, color: '#0F172A' }}>{title}</div>
                <p style={{ fontSize: '13.8px', color: '#475569', marginTop: '5px', lineHeight: 1.48 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="col-span-5 rounded-2xl bg-slate-950 p-6 text-white flex flex-col justify-between" style={{ border: '1px solid #334155' }}>
          <div>
            <div className="font-mono text-xs font-bold text-emerald-400">VÍ DỤ NGỮ CẢNH SỰ KIỆN CONTAINER</div>
            <pre className="mt-4 font-mono text-xs text-sky-200 leading-relaxed whitespace-pre-wrap">{`{
  "event": "process_exec_suspicious",
  "lineage": "curl ← sh ← php-fpm",
  "container": {
    "name": "shop-web-1",
    "image": "php:8.2-fpm",
    "compose_project": "shop-prod",
    "status": "running"
  },
  "suggested_action": "pause_container",
  "approval": "required"
}`}</pre>
          </div>
          <div className="text-xs text-slate-400 border-t border-slate-800 pt-3">
            Không thay đổi Dockerfile · Không ảnh hưởng ứng dụng đang chạy
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 11: Báo cáo CIS Level 1 đưa được cho khách và kiểm toán
 */
export function DgDeck11CisPosture() {
  const highlights = [
    ['26 Tiêu chí CIS Level 1', 'Kiểm tra cấu hình bảo mật chuẩn Linux ở chế độ chỉ đọc — không chạy lệnh can thiệp hệ thống và không ghi đè tệp.', '#1D4ED8'],
    ['Chấm điểm có trọng số · Xếp hạng A → E', 'Tổng hợp điểm theo mức nghiêm trọng giúp ban quản lý nắm nhanh tình trạng từng máy chủ và so sánh giữa các kỳ kiểm tra.', '#0D9488'],
    ['Kèm mã CIS & Hướng dẫn khắc phục', 'Mỗi tiêu chí chưa đạt đi kèm chính xác mã CIS tương ứng và bước khắc phục cụ thể cho quản trị viên.', '#EA580C'],
    ['Xuất HTML tự chứa hoạt động offline', 'Không phụ thuộc CDN hay mạng ngoài, escape mọi đầu vào — gửi thẳng cho khách hàng hoặc đính kèm hồ sơ kiểm toán.', '#7C3AED'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Báo cáo CIS Level 1 gửi thẳng cho khách hàng và kiểm toán"
      subtitle="Không cần cài thêm scanner bên ngoài — chạy một lệnh duy nhất là có ngay báo cáo HTML tự chứa"
      footerLeft={DECK_FOOTER}
      footerRight="11 / 14"
    >
      <div className="grid grid-cols-2 gap-5 h-full py-2">
        {highlights.map(([title, desc, color], i) => (
          <div key={title} className="rounded-2xl bg-white p-6 flex flex-col justify-between" style={{ border: '1px solid #CBD5E1', borderTop: `7px solid ${color}` }}>
            <div>
              <div className="font-mono text-xs font-extrabold" style={{ color }}>POSTURE 0{i + 1}</div>
              <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0F172A', marginTop: '6px' }}>{title}</h3>
              <p style={{ fontSize: '14.2px', color: '#475569', marginTop: '8px', lineHeight: 1.5 }}>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 12: Cài một lệnh, chạy trong 256 MB, không cần cloud
 */
export function DgDeck12Lightweight() {
  const specs = [
    ['~17 MB', 'Binary Go tĩnh (CGO_ENABLED=0), không cần Java hay Node.js trên máy chủ'],
    ['256 MB RAM', 'Trần bộ nhớ agent theo unit dịch vụ — VPS 1 GB RAM vẫn chạy mượt'],
    ['SQLite WAL', 'Lưu trữ một file trên đĩa, giữ mặc định 90 ngày / trần 512 MB, không cần Elasticsearch'],
    ['amd64 & arm64', 'Hỗ trợ từ Debian, Ubuntu, RHEL, Rocky, Alma đến Alpine, SLES và Arch'],
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Cài một lệnh, chạy trong 256 MB RAM, không cần hạ tầng cloud"
      subtitle="Phân phối qua kho APT (.deb), RPM (.rpm) ký GPG, npm và mirror HTTPS — kèm SBOM CycloneDX và chữ ký cosign"
      footerLeft={DECK_FOOTER}
      footerRight="12 / 14"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-4 gap-4">
          {specs.map(([val, desc]) => (
            <div key={val} className="rounded-2xl bg-white p-5 flex flex-col justify-between" style={{ border: '1px solid #93C5FD', borderTop: '6px solid #1E3A8A', minHeight: '175px' }}>
              <div className="font-mono text-2xl font-extrabold text-[#1D4ED8]">{val}</div>
              <p style={{ fontSize: '13.5px', color: '#334155', marginTop: '10px', lineHeight: 1.48 }}>{desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-slate-950 p-6 text-white mt-5" style={{ border: '1px solid #334155' }}>
          <div className="font-mono text-xs font-bold text-emerald-400">CÀI ĐẶT NHANH · KHÔNG GHI ĐÈ /etc/domniguard KHI NÂNG CẤP</div>
          <pre className="mt-3 font-mono text-sm text-sky-200">{`curl -sSL https://domniguard-qna.pages.dev/apt/install.sh | sudo bash
sudo domniguard setup`}</pre>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 13: DOG không làm những việc sau
 */
export function DgDeck13NonGoals() {
  const nonGoals = [
    {
      num: '01',
      title: 'Không phải SIEM, không lưu log tập trung dài hạn',
      desc: 'DOmniGuard tạo ra sự kiện đã kết luận kèm bằng chứng rồi đẩy sang SIEM của khách qua webhook, syslog RFC 5424 hoặc Prometheus. Lưu trữ dài hạn và tương quan đa nguồn thuộc SIEM.',
    },
    {
      num: '02',
      title: 'Không phải XDR dạng SaaS, không có đội trực 24/7',
      desc: 'Sản phẩm chạy tự chủ trên hạ tầng khách hàng để đội ngũ nội bộ hoặc đối tác tự vận hành — không đi kèm trung tâm SOC trực 24/7 từ nhà cung cấp.',
    },
    {
      num: '03',
      title: 'Không thay control panel (domain, mail, database)',
      desc: 'DOmniGuard chỉ đọc cấu hình web server và xuất rule WAF vào thư mục riêng — việc cấp phát hosting, quản lý domain, email hay cơ sở dữ liệu vẫn hoàn toàn thuộc control panel.',
    },
  ];

  return (
    <SlideFrameLight
      brand="dsoft"
      title="Ranh giới minh bạch: DOG không làm những việc sau"
      subtitle="Giữ sản phẩm gọn nhẹ và sắc bén ở đúng vai trò bảo vệ máy chủ Linux — tránh kỳ vọng sai ngay từ đầu"
      footerLeft={DECK_FOOTER}
      footerRight="13 / 14"
    >
      <div className="space-y-5 py-2">
        {nonGoals.map((item) => (
          <div key={item.num} className="rounded-2xl bg-white p-6 flex items-start gap-5" style={{ border: '1px solid #FDBA74', borderLeft: '7px solid #EA580C' }}>
            <span className="font-mono text-xl font-extrabold text-[#EA580C]">{item.num}</span>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#9A3412' }}>{item.title}</h3>
              <p style={{ fontSize: '14.2px', color: '#475569', marginTop: '6px', lineHeight: 1.5 }}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Slide 14: Đề xuất chạy thử một fleet nhỏ trong hai tuần
 */
export function DgDeck14Pilot() {
  const weeks = [
    ['Tuần 1', 'Cài đặt & Chế độ phát hiện', 'Cài Fleet Hub và 3–5 node đại diện, bật chế độ chạy thử (dry_run / detect) và kết nối kênh cảnh báo.'],
    ['Tuần 2', 'Đo False Positive & Thi hành', 'Đo tỷ lệ cảnh báo giả trên dữ liệu thật, tinh chỉnh ngưỡng rồi bật chế độ thi hành có người duyệt.'],
    ['Cuối tuần 2', 'Đối chiếu CIS & Audit', 'Chạy báo cáo CIS Level 1, kiểm tra audit chuỗi băm (dog audit verify) và chốt phương án mở rộng.'],
  ];

  const decisions = [
    'Chọn nhóm 3–5 máy chủ Linux để chạy thử',
    'Cử một đầu mối kỹ thuật phụ trách phía đơn vị',
    'Chốt kênh cảnh báo (Telegram bot hoặc webhook/syslog)',
    'Xác nhận máy chủ có kết nối outbound HTTPS tới Hub',
  ];

  return (
    <SlideFrameDark brand="dsoft">
      <div className="px-14 py-4 flex flex-col justify-center h-full">
        <span style={{ fontSize: '15px', fontWeight: 700, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Đề xuất chạy thử 2 tuần · Công ty TNHH Công nghệ DSoft
        </span>
        <h1 className="mt-2" style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '42px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.15 }}>
          Chạy thử một fleet nhỏ trong hai tuần trước khi mở rộng
        </h1>

        <div className="mt-7 grid grid-cols-3 gap-5">
          {weeks.map(([wk, title, desc]) => (
            <div key={wk} className="rounded-xl p-5" style={{ backgroundColor: 'rgba(26, 46, 86, 0.84)', borderTop: '5px solid #1AE5BE' }}>
              <div className="font-mono text-xs font-extrabold text-emerald-400">{wk}</div>
              <div style={{ fontSize: '17px', fontWeight: 800, color: '#FFFFFF', marginTop: '6px' }}>{title}</div>
              <p style={{ fontSize: '13.5px', color: '#CBD5E1', marginTop: '6px', lineHeight: 1.48 }}>{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl p-5" style={{ backgroundColor: 'rgba(13, 25, 50, 0.86)', border: '1px solid rgba(56, 189, 248, 0.4)' }}>
          <div style={{ fontSize: '13px', fontWeight: 800, color: '#38BDF8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Bốn việc cần chốt ngay hôm nay để tuần sau bắt đầu:
          </div>
          <div className="grid grid-cols-2 gap-3 mt-3">
            {decisions.map((d, i) => (
              <div key={d} className="flex items-center gap-2.5 text-sm text-slate-100 font-semibold">
                <span className="font-mono text-xs font-extrabold text-emerald-400">0{i + 1}</span>
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameDark>
  );
}

export const DOMNIGUARD_DECK_SECTIONS = [
  { id: 'overview', label: 'Tổng quan', startSlide: 1 },
  { id: 'control', label: 'Triage & MCP AI', startSlide: 4 },
  { id: 'fleet', label: 'Fleet & Hosting', startSlide: 8 },
  { id: 'cis', label: 'CIS & Triển khai', startSlide: 11 },
  { id: 'pilot', label: 'Chạy thử 2 tuần', startSlide: 13 },
];

export const DOMNIGUARD_DECK_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Trang bìa', shortTitle: 'Bìa — DOmniGuard v0.15.1', theme: 'dark', component: DgDeck01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Bài toán', shortTitle: '3 câu hỏi người trực không trả lời được', theme: 'light', component: DgDeck02ThreeQuestions },
  { pageNumber: 3, section: 'overview', sectionLabel: 'Thu thập', shortTitle: 'DOG đọc dữ liệu thật trên máy chủ', theme: 'light', component: DgDeck03Telemetry },
  { pageNumber: 4, section: 'architecture', sectionLabel: 'Triage', shortTitle: 'Máy quyết định trước, AI diễn giải sau', theme: 'light', component: DgDeck04DeterministicTriage },
  { pageNumber: 5, section: 'security', sectionLabel: 'Kiểm soát', shortTitle: '3 tầng kiểm soát mọi hành động', theme: 'light', component: DgDeck05ThreeLayers },
  { pageNumber: 6, section: 'security', sectionLabel: 'MCP AI', shortTitle: '48 công cụ MCP (28 đọc · 20 hành động)', theme: 'light', component: DgDeck06McpTools },
  { pageNumber: 7, section: 'security', sectionLabel: 'Hoàn tác', shortTitle: 'Hoàn tác được & Audit chuỗi băm', theme: 'light', component: DgDeck07RollbackAudit },
  { pageNumber: 8, section: 'architecture', sectionLabel: 'Fleet Hub', shortTitle: 'Fleet Hub mTLS không mở cổng vào', theme: 'light', component: DgDeck08FleetHub },
  { pageNumber: 9, section: 'demo', sectionLabel: 'Hosting Guard', shortTitle: 'Canh website, WAF & Webshell', theme: 'light', component: DgDeck09HostingGuard },
  { pageNumber: 10, section: 'demo', sectionLabel: 'Container', shortTitle: 'Giám sát bên trong container', theme: 'light', component: DgDeck10ContainerGuard },
  { pageNumber: 11, section: 'results', sectionLabel: 'CIS L1', shortTitle: 'Báo cáo 26 tiêu chí CIS Level 1', theme: 'light', component: DgDeck11CisPosture },
  { pageNumber: 12, section: 'results', sectionLabel: 'Gọn nhẹ', shortTitle: 'Cài 1 lệnh · 256 MB RAM · Không cloud', theme: 'light', component: DgDeck12Lightweight },
  { pageNumber: 13, section: 'results', sectionLabel: 'Ranh giới', shortTitle: '3 việc DOmniGuard không làm', theme: 'light', component: DgDeck13NonGoals },
  { pageNumber: 14, section: 'results', sectionLabel: 'Pilot 2 tuần', shortTitle: 'Đề xuất chạy thử fleet nhỏ 2 tuần', theme: 'dark', component: DgDeck14Pilot },
];
