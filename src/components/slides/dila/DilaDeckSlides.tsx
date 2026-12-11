import React from 'react';
import { SlideDefinition } from '../allSlides';
import { SlideFrameDark, SlideFrameLight } from '../SlidePrimitives';

const DECK_FOOTER = 'Công ty TNHH Công nghệ DSoft · Dila (Build 0.0.741) · Bộ slide giới thiệu sản phẩm (Product Deck)';

/**
 * Deck Slide 1: Cover
 */
export function DilaDeck01Cover() {
  return (
    <SlideFrameDark brand="dila">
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
            Product Deck · Build 0.0.741 · Công ty TNHH Công nghệ DSoft
          </span>
          <div
            style={{
              width: '340px',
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
            fontSize: '76px',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.06em',
            lineHeight: 1.04,
          }}
        >
          Dila
        </h1>

        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '30px',
            fontWeight: 800,
            letterSpacing: '0.02em',
            lineHeight: 1.32,
            marginTop: '14px',
            maxWidth: '940px',
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 48%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          TRỢ LÝ AI CHẠY TRÊN MÁY BẠN · LÀM VIỆC THẬT · BẠN GIỮ QUYỀN QUYẾT ĐỊNH
        </h2>

        <p className="mt-4" style={{ fontSize: '17px', color: '#CBD5E1', maxWidth: '820px', lineHeight: 1.55 }}>
          Đọc tệp · Sửa tệp · Chạy lệnh · Tìm web · Tải lên Google Drive · Gửi email
        </p>

        <div className="mt-8 flex items-center gap-4">
          {['dila.like.ai.vn', '5 Chế độ duyệt', 'Dữ liệu ở lại máy', '20 Kênh chat'].map((tag) => (
            <div
              key={tag}
              className="rounded-lg px-4 py-2 font-mono text-xs font-bold"
              style={{
                backgroundColor: 'rgba(13, 25, 50, 0.85)',
                border: '1px solid rgba(56, 189, 248, 0.45)',
                color: '#E0F2FE',
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

/**
 * Deck Slide 2: 1. Vấn đề
 */
export function DilaDeck02Problem() {
  const pains = [
    {
      num: '01',
      title: 'Chatbot chỉ trả lời, không làm',
      desc: 'Bạn vẫn phải tự chép, tự dán, tự mở từng tệp và tự chạy lại mọi thao tác thủ công.',
      color: '#DC2626',
    },
    {
      num: '02',
      title: 'Agent làm được việc lại quá khó dùng',
      desc: 'Đòi hỏi terminal, tệp YAML và tự quản lý API key — người không chuyên không thể dùng nổi.',
      color: '#EA580C',
    },
    {
      num: '03',
      title: 'Sợ rủi ro khi giao quyền cho AI',
      desc: 'Lo ngại agent xoá nhầm dữ liệu, đọc lộ khoá bí mật hoặc tự ý gửi nhầm email ra ngoài.',
      color: '#D97706',
    },
    {
      num: '04',
      title: 'Mất kiểm soát dữ liệu công việc',
      desc: 'Tệp và lịch sử công việc phải đẩy lên dịch vụ cloud bên ngoài mà bạn không tự chủ được.',
      color: '#7C3AED',
    },
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="1. Vấn đề — Khoảng cách giữa “AI trả lời” và “AI làm việc thật”"
      subtitle="Anh/chị đã bao giờ phải copy kết quả từ chatbot AI sang tệp thật trên máy tính chưa?"
      footerLeft={DECK_FOOTER}
      footerRight="2 / 13"
    >
      <div className="grid grid-cols-2 gap-6 py-2">
        {pains.map((p) => (
          <div
            key={p.num}
            className="rounded-2xl bg-white p-6 flex items-start gap-5"
            style={{
              border: '1px solid #CBD5E1',
              borderTop: `6px solid ${p.color}`,
              boxShadow: '0 8px 20px rgba(15, 23, 42, 0.05)',
            }}
          >
            <div
              className="w-11 h-11 rounded-xl text-white font-mono text-base font-extrabold flex items-center justify-center shrink-0"
              style={{ backgroundColor: p.color }}
            >
              {p.num}
            </div>
            <div>
              <h3 style={{ fontSize: '18.5px', fontWeight: 800, color: '#0F172A', lineHeight: 1.3 }}>
                {p.title}
              </h3>
              <p style={{ fontSize: '14.5px', color: '#475569', marginTop: '8px', lineHeight: 1.55 }}>
                {p.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Deck Slide 3: 2. Giải pháp: Dila
 */
export function DilaDeck03Solution() {
  const pillars = [
    {
      num: '01',
      title: 'Làm việc thật trên tệp của bạn',
      desc: 'Thao tác trực tiếp trên thư mục làm việc được giao: đọc, sửa, tổng hợp tệp, chạy lệnh và nối các công cụ quen thuộc.',
      accent: '#1D4ED8',
      bg: '#EFF6FF',
    },
    {
      num: '02',
      title: 'Hỏi trước khi làm việc có rủi ro',
      desc: 'Hiển thị thẻ duyệt bằng lời tiếng Việt dễ hiểu, nói rõ đúng lệnh, đúng đường dẫn, đúng nội dung — không đổ JSON thô.',
      accent: '#0D9488',
      bg: '#F0FDFA',
    },
    {
      num: '03',
      title: 'Dữ liệu ở lại trên máy bạn',
      desc: 'Hội thoại, tệp, trí nhớ và token tích hợp lưu cục bộ trên máy. Cloud chỉ giữ danh tính tài khoản, hạn mức và đường chuyển tiếp model.',
      accent: '#4F46E5',
      bg: '#EEF2FF',
    },
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="2. Giải pháp: Dila — Cài trên máy, đăng nhập một lần, giao việc tiếng Việt"
      subtitle="Dedicated Intelligent Loyal Assistant — Một ứng dụng desktop đơn giản không cần terminal hay cấu hình kỹ thuật"
      footerLeft={DECK_FOOTER}
      footerRight="3 / 13"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-3 gap-6">
          {pillars.map((item) => (
            <div
              key={item.num}
              className="rounded-2xl bg-white p-6 flex flex-col justify-between"
              style={{
                border: '1px solid #CBD5E1',
                borderTop: `6px solid ${item.accent}`,
                boxShadow: '0 8px 22px rgba(15, 23, 42, 0.06)',
              }}
            >
              <div>
                <div
                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl font-mono text-sm font-extrabold text-white"
                  style={{ backgroundColor: item.accent }}
                >
                  {item.num}
                </div>
                <h3 className="mt-4" style={{ fontSize: '19px', fontWeight: 800, color: '#0F172A', lineHeight: 1.3 }}>
                  {item.title}
                </h3>
                <p className="mt-3" style={{ fontSize: '14.5px', color: '#475569', lineHeight: 1.55 }}>
                  {item.desc}
                </p>
              </div>
              <div
                className="mt-5 rounded-xl px-4 py-2.5 text-xs font-bold"
                style={{ backgroundColor: item.bg, color: item.accent }}
              >
                Thiết kế cho người không chuyên lẫn kỹ thuật
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-5 rounded-xl px-6 py-3.5 text-center"
          style={{
            backgroundColor: '#0F172A',
            color: '#F8FAFC',
            fontSize: '15px',
            fontWeight: 700,
          }}
        >
          Mở app → Chọn thư mục làm việc → Giao việc bằng tiếng Việt → Duyệt hành động quan trọng → Nhận kết quả thật.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Deck Slide 4: 3. Dila làm được gì
 */
export function DilaDeck04Capabilities() {
  const tasks = [
    {
      group: 'Tệp và thư mục',
      example: '“Gom 40 hoá đơn PDF trong thư mục này, lập bảng tổng hợp”',
      color: '#1D4ED8',
    },
    {
      group: 'Chạy lệnh',
      example: '“Chạy test và sửa chỗ lỗi”',
      color: '#0284C7',
    },
    {
      group: 'Tìm kiếm web',
      example: '“So sánh 3 phương án này, kèm nguồn”',
      color: '#0D9488',
    },
    {
      group: 'Google Drive',
      example: '“Tải báo cáo lên thư mục Khách hàng/Quý 4”',
      color: '#059669',
    },
    {
      group: 'Email',
      example: '“Gửi bản tóm tắt kèm tệp cho nhóm”',
      color: '#EA580C',
    },
    {
      group: 'Việc định kỳ',
      example: '“Mỗi sáng 8 giờ, gửi tóm tắt qua Telegram”',
      color: '#7C3AED',
    },
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="3. Dila làm được gì trong công việc hằng ngày?"
      subtitle="Sáu nhóm tác vụ thực tế chạy trực tiếp từ yêu cầu tiếng Việt tự nhiên"
      footerLeft={DECK_FOOTER}
      footerRight="4 / 13"
    >
      <div className="grid grid-cols-2 gap-5 py-1">
        {tasks.map((t, idx) => (
          <div
            key={t.group}
            className="rounded-2xl bg-white px-6 py-4 flex items-start gap-4"
            style={{
              border: '1px solid #CBD5E1',
              borderLeft: `6px solid ${t.color}`,
              boxShadow: '0 6px 16px rgba(15, 23, 42, 0.05)',
            }}
          >
            <div
              className="w-9 h-9 rounded-lg text-white font-mono text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5"
              style={{ backgroundColor: t.color }}
            >
              0{idx + 1}
            </div>
            <div className="min-w-0">
              <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#0F172A' }}>{t.group}</div>
              <p className="mt-1.5 italic" style={{ fontSize: '14.5px', color: '#334155', lineHeight: 1.45 }}>
                {t.example}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Deck Slide 5: 4. Bạn luôn biết Dila sắp làm gì (5 chế độ)
 */
export function DilaDeck05FiveModes() {
  const modes = [
    ['Thủ công', 'manual', 'Hỏi trước mọi việc ghi tệp hay chạy lệnh', '#1D4ED8'],
    ['Chấp nhận sửa', 'acceptEdits', 'Tự sửa tệp trong workspace, hỏi khi chạy code, xoá, dùng mạng', '#0284C7'],
    ['Tự động', 'auto', 'Tự chạy build/test, chỉ hỏi việc nguy hiểm', '#0D9488'],
    ['Lập kế hoạch', 'plan', 'Chỉ đọc, trả về kế hoạch để bạn duyệt trước', '#7C3AED'],
    ['Toàn quyền', 'yolo', 'Không hỏi. Lệnh phá huỷ tuyệt đối vẫn bị chặn', '#DC2626'],
  ] as const;

  return (
    <SlideFrameLight
      brand="dila"
      title="4. Bạn luôn biết Dila sắp làm gì — 5 chế độ đổi ngay giữa phiên"
      subtitle="Chế độ hiện tại luôn hiển thị cạnh ô chat — chuyển linh hoạt theo độ nhạy cảm của từng việc"
      footerLeft={DECK_FOOTER}
      footerRight="5 / 13"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-6 py-3.5 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '14.5px' }}
          >
            <div className="col-span-3">Chế độ</div>
            <div className="col-span-2">Mã cấu hình</div>
            <div className="col-span-7">Ý nghĩa kiểm soát</div>
          </div>
          <div className="divide-y divide-slate-200">
            {modes.map(([name, code, meaning, color], i) => (
              <div
                key={name}
                className="grid grid-cols-12 px-6 py-3.5 items-center"
                style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
              >
                <div className="col-span-3 flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: color }} />
                  <span style={{ fontSize: '15px', fontWeight: 800, color: '#0F172A' }}>{name}</span>
                </div>
                <div className="col-span-2 font-mono text-xs font-bold" style={{ color }}>
                  {code}
                </div>
                <div className="col-span-7" style={{ fontSize: '14.5px', color: '#334155' }}>
                  {meaning}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-4 rounded-xl px-6 py-4 flex items-center justify-between gap-4"
          style={{ backgroundColor: '#EFF6FF', border: '1px solid #93C5FD' }}
        >
          <span style={{ fontSize: '15px', fontWeight: 800, color: '#1E3A8A' }}>
            Thẻ duyệt tiếng Việt trực quan:
          </span>
          <span style={{ fontSize: '14.5px', color: '#1E293B', fontWeight: 600 }}>
            Hiện đúng lệnh, đúng đường dẫn, đúng nội dung — tuyệt đối không đổ JSON thô cho người dùng.
          </span>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Deck Slide 6: 5. An toàn nhiều lớp
 */
export function DilaDeck06LayeredSafety() {
  const layers = [
    {
      num: 'Lớp 1',
      title: 'Danh sách cấm tuyệt đối',
      desc: 'rm -rf /, mkfs, dd ghi đĩa, fork bomb bị chặn cứng ở mọi chế độ, kể cả Toàn quyền — không ai tắt được.',
      color: '#DC2626',
    },
    {
      num: 'Lớp 2',
      title: 'Phân tầng công cụ (3 tầng)',
      desc: 'Tách rõ Chỉ đọc (Tầng 1), Ghi trong workspace (Tầng 2) và Nguy hiểm (Tầng 3). Công cụ lạ mặc định Tầng 3.',
      color: '#EA580C',
    },
    {
      num: 'Lớp 3',
      title: 'Duyệt thông minh',
      desc: 'Lệnh mơ hồ được phân loại thêm bằng model phụ; nếu lỗi kiểm tra hoặc quá hạn thì mặc định quay về hỏi bạn.',
      color: '#0284C7',
    },
    {
      num: 'Lớp 4',
      title: 'Bạn quyết định cuối cùng',
      desc: 'Thẻ duyệt rõ ràng bằng tiếng Việt; không phản hồi thì không bao giờ tự đồng ý.',
      color: '#059669',
    },
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="5. An toàn nhiều lớp — Kiểm soát ngay tại tầng thực thi"
      subtitle="Mọi công cụ tích hợp và MCP đều đi qua cùng một cổng duyệt — không có đường vòng"
      footerLeft={DECK_FOOTER}
      footerRight="6 / 13"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-2 gap-5">
          {layers.map((l) => (
            <div
              key={l.num}
              className="rounded-2xl bg-white p-5"
              style={{
                border: '1px solid #CBD5E1',
                borderLeft: `6px solid ${l.color}`,
                boxShadow: '0 6px 16px rgba(15, 23, 42, 0.05)',
              }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="px-2.5 py-0.5 rounded font-mono text-xs font-extrabold text-white"
                  style={{ backgroundColor: l.color }}
                >
                  {l.num}
                </span>
                <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#0F172A' }}>{l.title}</h3>
              </div>
              <p className="mt-2.5" style={{ fontSize: '14px', color: '#475569', lineHeight: 1.5 }}>
                {l.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-5 mt-4">
          <div className="rounded-xl px-5 py-3.5" style={{ backgroundColor: '#FEF2F2', border: '1px solid #FCA5A5' }}>
            <div style={{ fontSize: '14px', fontWeight: 800, color: '#991B1B' }}>Sandbox đường dẫn nghiêm ngặt</div>
            <div style={{ fontSize: '13.5px', color: '#7F1D1D', marginTop: '3px' }}>
              Chặn truy cập <code className="font-mono font-bold">~/.ssh</code>, <code className="font-mono font-bold">.env</code>, <code className="font-mono font-bold">..</code> và symlink ra ngoài thư mục cho phép.
            </div>
          </div>
          <div className="rounded-xl px-5 py-3.5" style={{ backgroundColor: '#ECFDF5', border: '1px solid #6EE7B7' }}>
            <div style={{ fontSize: '14px', fontWeight: 800, color: '#065F46' }}>Checkpoint &amp; Hoàn tác tức thì</div>
            <div style={{ fontSize: '13.5px', color: '#064E3B', marginTop: '3px' }}>
              Lưu điểm khôi phục trước khi sửa tệp — dùng <code className="font-mono font-bold">/rollback</code> để đưa tệp về trạng thái cũ.
            </div>
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Deck Slide 7: 6. Dữ liệu của bạn ở đâu
 */
export function DilaDeck07DataBoundary() {
  const localItems = [
    'Toàn bộ hội thoại, tệp làm việc và trí nhớ dài hạn (~/.lgm)',
    'Token kết nối Google Drive và tài khoản email (Gmail / SMTP)',
    'Cấu hình cá nhân, bộ skill nội bộ và plugin mở rộng',
  ];
  const cloudItems = [
    'Danh tính đăng nhập thiết bị và gói cước tài khoản',
    'Theo dõi hạn mức sử dụng (cửa sổ 5 giờ, tuần, tháng)',
    'Đường chuyển tiếp (relay) duy nhất tới model AI upstream',
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="6. Dữ liệu của bạn ở đâu? — Phân tách rõ ràng giữa Máy bạn và Cloud"
      subtitle="Dila không nhúng khoá API của nhà cung cấp model trong app; mọi yêu cầu đi qua một cổng duy nhất có đo hạn mức"
      footerLeft={DECK_FOOTER}
      footerRight="7 / 13"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-2 gap-7">
          <div
            className="rounded-2xl bg-white p-6"
            style={{ border: '1px solid #86EFAC', borderTop: '6px solid #059669' }}
          >
            <div className="font-mono text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              LƯU CỤC BỘ · BẠN TOÀN QUYỀN KIỂM SOÁT
            </div>
            <h3 className="mt-1.5" style={{ fontSize: '21px', fontWeight: 800, color: '#0F172A' }}>
              Ở lại trên máy của bạn
            </h3>
            <ul className="mt-4 space-y-3.5">
              {localItems.map((item) => (
                <li key={item} className="flex items-start gap-3" style={{ fontSize: '14.5px', color: '#1E293B', lineHeight: 1.5 }}>
                  <span className="w-2 h-2 rounded-full bg-emerald-600 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-2xl bg-white p-6"
            style={{ border: '1px solid #93C5FD', borderTop: '6px solid #1D4ED8' }}
          >
            <div className="font-mono text-xs font-extrabold uppercase tracking-wider text-blue-700">
              DILA CLOUD · TỐI THIỂU &amp; MINH BẠCH
            </div>
            <h3 className="mt-1.5" style={{ fontSize: '21px', fontWeight: 800, color: '#0F172A' }}>
              Ở trên Dila Cloud
            </h3>
            <ul className="mt-4 space-y-3.5">
              {cloudItems.map((item) => (
                <li key={item} className="flex items-start gap-3" style={{ fontSize: '14.5px', color: '#1E293B', lineHeight: 1.5 }}>
                  <span className="w-2 h-2 rounded-full bg-blue-600 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="mt-5 rounded-xl px-6 py-4 text-center"
          style={{ backgroundColor: '#F8FAFC', border: '1px solid #CBD5E1', fontSize: '14.5px', color: '#334155', fontWeight: 600 }}
        >
          Không có telemetry chứa nội dung hội thoại khi chưa có sự đồng ý rõ ràng. Người dùng có thể xoá phiên, xoá trí nhớ hoặc xoá cả profile bất cứ lúc nào.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Deck Slide 8: 7. Dùng ở đâu cũng được
 */
export function DilaDeck08Everywhere() {
  const surfaces = [
    {
      title: 'App Desktop',
      tag: 'Người dùng phổ thông',
      desc: 'Mở app là chat và giao việc ngay, giao diện tiếng Việt trực quan, không cần biết terminal hay dòng lệnh.',
      color: '#1D4ED8',
    },
    {
      title: 'Terminal (TUI) & IDE (ACP)',
      tag: 'Người kỹ thuật',
      desc: 'Làm việc ngay trong terminal hoặc tích hợp IDE qua giao thức ACP và API tương thích OpenAI.',
      color: '#0D9488',
    },
    {
      title: '20 Kênh chat qua Gateway',
      tag: 'Nhóm làm việc di động',
      desc: 'Telegram, Slack, Discord, WhatsApp, Teams, LINE, WeChat, Email, Google Chat, Matrix, Mattermost, Signal, iMessage…',
      color: '#7C3AED',
    },
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="7. Dùng ở đâu cũng được — Một trí nhớ, một lịch sử, nhiều bề mặt"
      subtitle="Toàn bộ 20 adapter kênh chat đã có sẵn trong mã nguồn lõi (không hứa kênh chưa tích hợp)"
      footerLeft={DECK_FOOTER}
      footerRight="8 / 13"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-3 gap-6">
          {surfaces.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl bg-white p-6 flex flex-col justify-between"
              style={{
                border: '1px solid #CBD5E1',
                borderTop: `6px solid ${s.color}`,
                boxShadow: '0 8px 20px rgba(15, 23, 42, 0.05)',
              }}
            >
              <div>
                <div className="font-mono text-xs font-bold uppercase" style={{ color: s.color }}>
                  {s.tag}
                </div>
                <h3 className="mt-2" style={{ fontSize: '20px', fontWeight: 800, color: '#0F172A' }}>
                  {s.title}
                </h3>
                <p className="mt-3" style={{ fontSize: '14.5px', color: '#475569', lineHeight: 1.55 }}>
                  {s.desc}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 text-xs font-bold text-slate-600">
                Áp dụng chung ma trận an toàn 5×3
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-5 rounded-xl px-6 py-3.5 text-center"
          style={{ backgroundColor: '#EEF2FF', border: '1px solid #A5B4FC', fontSize: '15px', fontWeight: 700, color: '#3730A3' }}
        >
          Cùng một bộ nhớ SQLite cục bộ (hỗ trợ tìm kiếm toàn văn tiếng Việt có dấu) xuyên suốt mọi nơi truy cập.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Deck Slide 9: 8. Mở rộng được
 */
export function DilaDeck09Extensible() {
  const extensions = [
    {
      name: 'Skill (SKILL.md)',
      desc: 'Đóng gói quy trình chuẩn của công ty thành một thư mục SKILL.md dễ chia sẻ và tự động phát hiện.',
      color: '#1D4ED8',
    },
    {
      name: 'MCP (Model Context Protocol)',
      desc: 'Kết nối công cụ và hệ thống bên ngoài (stdio, HTTP, SSE) nhưng mọi lời gọi vẫn đi qua cổng duyệt bảo mật.',
      color: '#0284C7',
    },
    {
      name: 'Plugin (Rhai)',
      desc: 'Viết hook tuỳ biến hành vi quy trình theo nhu cầu doanh nghiệp — không bao giờ vượt được cổng bảo mật.',
      color: '#0D9488',
    },
    {
      name: 'Kanban & Cron',
      desc: 'Giao thẻ công việc trực tiếp cho agent trên bảng Kanban và hẹn lịch chạy tự động định kỳ theo giờ.',
      color: '#EA580C',
    },
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="8. Mở rộng linh hoạt theo quy trình riêng của doanh nghiệp"
      subtitle="Bốn cơ chế mở rộng sạch — mọi công cụ bên ngoài đều chịu chung cổng kiểm soát an toàn"
      footerLeft={DECK_FOOTER}
      footerRight="9 / 13"
    >
      <div className="grid grid-cols-2 gap-6 py-2">
        {extensions.map((ext, i) => (
          <div
            key={ext.name}
            className="rounded-2xl bg-white p-6 flex items-start gap-4"
            style={{
              border: '1px solid #CBD5E1',
              borderLeft: `6px solid ${ext.color}`,
              boxShadow: '0 6px 18px rgba(15, 23, 42, 0.05)',
            }}
          >
            <div
              className="w-10 h-10 rounded-xl text-white font-mono text-sm font-extrabold flex items-center justify-center shrink-0"
              style={{ backgroundColor: ext.color }}
            >
              0{i + 1}
            </div>
            <div>
              <h3 style={{ fontSize: '18.5px', fontWeight: 800, color: '#0F172A' }}>{ext.name}</h3>
              <p className="mt-2" style={{ fontSize: '14.5px', color: '#475569', lineHeight: 1.55 }}>
                {ext.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SlideFrameLight>
  );
}

/**
 * Deck Slide 10: 9. Case study (Minh bạch [CẦN BỔ SUNG])
 */
export function DilaDeck10CaseStudy() {
  const fields = [
    ['Tổ chức triển khai', '[CẦN BỔ SUNG] Tên tổ chức hoặc mô tả ẩn danh được khách hàng cho phép'],
    ['Bối cảnh vận hành', '[CẦN BỔ SUNG] Bài toán xử lý tệp, báo cáo hoặc tác vụ lặp lại trước khi dùng Dila'],
    ['Công việc giao cho Dila', '[CẦN BỔ SUNG] Quy trình cụ thể, chế độ duyệt và bộ skill đã áp dụng'],
    ['Kết quả đo đạc thực tế', '[CẦN BỔ SUNG] Số giờ tiết kiệm, số lượng tệp xử lý và mức độ hài lòng'],
  ];

  return (
    <SlideFrameLight
      brand="dila"
      title="9. Case study — Khung ghi nhận kết quả triển khai thực tế"
      subtitle="Nguyên tắc minh bạch: không sử dụng số liệu giả định trên tài liệu trình bày khách hàng"
      footerLeft={DECK_FOOTER}
      footerRight="10 / 13"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div
          className="rounded-2xl p-5"
          style={{ backgroundColor: '#FFFBEB', border: '1px solid #FCD34D', borderLeft: '6px solid #D97706' }}
        >
          <div style={{ fontSize: '15px', fontWeight: 800, color: '#92400E' }}>
            [CẦN BỔ SUNG TRƯỚC KHI TRÌNH BÀY]
          </div>
          <p className="mt-1.5" style={{ fontSize: '14px', color: '#78350F', lineHeight: 1.5 }}>
            Kho mã nguồn hiện chưa ghi nhận số liệu khách hàng công khai để trích dẫn. Đội ngũ kinh doanh điền trực tiếp số liệu đã được khách hàng xác nhận theo 4 hạng mục chuẩn bên dưới.
          </p>
        </div>

        <div className="rounded-2xl bg-white overflow-hidden mt-4" style={{ border: '1px solid #CBD5E1' }}>
          <div className="divide-y divide-slate-200">
            {fields.map(([label, desc], i) => (
              <div
                key={label}
                className="grid grid-cols-12 px-6 py-4 items-center"
                style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
              >
                <div className="col-span-4 font-extrabold text-[#1E3A8A]" style={{ fontSize: '15px' }}>
                  {label}
                </div>
                <div className="col-span-8 font-mono text-xs sm:text-sm text-amber-800 font-semibold">
                  {desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Deck Slide 11: 10. Bảng giá
 */
export function DilaDeck11Pricing() {
  const plans = [
    ['Free', '0đ', '3 request mỗi 5 giờ', true],
    ['Starter', '99.000đ/tháng', 'Hạn mức nền tảng (500K TQĐ / 5 giờ)', false],
    ['Pro', '199.000đ/tháng', 'Gấp 2 Starter ở mức 5 giờ (1M TQĐ / 5 giờ)', false],
    ['Premium', '399.000đ/tháng', 'Gấp 4 Starter (2M TQĐ / 5 giờ)', false],
    ['Team', '990.000đ/tháng (5 người)', 'Dùng chung pool hạn mức · thêm 199.000đ/người', false],
    ['Enterprise', 'Liên hệ', 'Theo hợp đồng riêng · hoá đơn VAT · hỗ trợ triển khai', false],
  ] as const;

  return (
    <SlideFrameLight
      brand="dila"
      title="10. Bảng giá minh bạch — Không phí ẩn, không tự gia hạn"
      subtitle="Hạn mức tự động làm mới theo 3 cửa sổ: mỗi 5 giờ, mỗi tuần và mỗi tháng"
      footerLeft={DECK_FOOTER}
      footerRight="11 / 13"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="rounded-2xl bg-white overflow-hidden" style={{ border: '1px solid #CBD5E1' }}>
          <div
            className="grid grid-cols-12 px-6 py-3.5 text-white font-bold"
            style={{ background: 'linear-gradient(90deg, #1E3A8A 0%, #0284C7 100%)', fontSize: '14.5px' }}
          >
            <div className="col-span-3">Gói dịch vụ</div>
            <div className="col-span-4">Giá niêm yết</div>
            <div className="col-span-5">Hạn mức &amp; Quyền lợi</div>
          </div>
          <div className="divide-y divide-slate-200">
            {plans.map(([name, price, quota, highlight], i) => (
              <div
                key={name}
                className="grid grid-cols-12 px-6 py-3.5 items-center"
                style={{ backgroundColor: highlight ? '#F0FDF4' : i % 2 === 0 ? '#FFFFFF' : '#F8FAFC' }}
              >
                <div className="col-span-3 font-extrabold text-[#1E3A8A]" style={{ fontSize: '15px' }}>
                  {name}
                </div>
                <div className="col-span-4 font-extrabold text-[#EA580C] tabular-nums" style={{ fontSize: '15px' }}>
                  {price}
                </div>
                <div className="col-span-5 text-[#334155]" style={{ fontSize: '14px' }}>
                  {quota}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-4">
          {[
            ['Làm mới đều đặn', 'Hạn mức tự hồi theo chu kỳ 5 giờ, tuần và tháng — chặn vòng lặp lỗi.'],
            ['Tính theo Request', 'Một tin nhắn của người dùng tính 1 request dù agent gọi model nhiều bước.'],
            ['Không tự gia hạn', 'Minh bạch hoàn toàn, không giữ thẻ và không phát sinh phí ngoài dự kiến.'],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-xl px-4 py-3" style={{ backgroundColor: '#EFF6FF', border: '1px solid #93C5FD' }}>
              <div style={{ fontSize: '13.8px', fontWeight: 800, color: '#1E3A8A' }}>{title}</div>
              <div style={{ fontSize: '12.5px', color: '#334155', marginTop: '3px', lineHeight: 1.4 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Deck Slide 12: 11. Lộ trình
 */
export function DilaDeck12Roadmap() {
  return (
    <SlideFrameLight
      brand="dila"
      title="11. Lộ trình phát triển sản phẩm (Build 0.0.741 & Kế tiếp)"
      subtitle="Phân tách rõ các tính năng đã chạy thực tế trong bản phát hành hiện tại và hạng mục tiếp theo"
      footerLeft={DECK_FOOTER}
      footerRight="12 / 13"
    >
      <div className="flex flex-col justify-between h-full py-1">
        <div className="grid grid-cols-2 gap-7">
          <div className="rounded-2xl bg-white p-6" style={{ border: '1px solid #86EFAC', borderTop: '6px solid #059669' }}>
            <div className="font-mono text-xs font-extrabold uppercase text-emerald-700">ĐÃ CÓ · BUILD 0.0.741</div>
            <h3 className="mt-1.5" style={{ fontSize: '21px', fontWeight: 800, color: '#0F172A' }}>
              Sẵn sàng vận hành ngay hôm nay
            </h3>
            <ul className="mt-4 space-y-2.5" style={{ fontSize: '14.5px', color: '#1E293B', lineHeight: 1.5 }}>
              <li>• App desktop (macOS 12+ x86_64 &amp; arm64), giao diện tiếng Việt</li>
              <li>• 5 chế độ duyệt, 3 tầng công cụ &amp; danh sách cấm tuyệt đối</li>
              <li>• Tích hợp Google Drive, Email (Gmail/SMTP), MCP, Skill &amp; Cron</li>
              <li>• Gateway 20 kênh chat + Kanban + Plugin Rhai</li>
              <li>• Cập nhật tự động chạy nền có xác thực chữ ký minisign</li>
            </ul>
          </div>

          <div className="rounded-2xl bg-white p-6" style={{ border: '1px solid #93C5FD', borderTop: '6px solid #1D4ED8' }}>
            <div className="font-mono text-xs font-extrabold uppercase text-blue-700">KẾ TIẾP · ĐANG HOÀN THIỆN</div>
            <h3 className="mt-1.5" style={{ fontSize: '21px', fontWeight: 800, color: '#0F172A' }}>
              Mở rộng thanh toán &amp; đa nền tảng
            </h3>
            <ul className="mt-4 space-y-3" style={{ fontSize: '14.5px', color: '#1E293B', lineHeight: 1.5 }}>
              <li>• <strong>Thanh toán trực tuyến:</strong> tự động hóa (hiện thanh toán chuyển khoản và kích hoạt thủ công)</li>
              <li>• <strong>Windows &amp; Linux:</strong> hiện build theo yêu cầu, hướng tới phát hành định kỳ</li>
              <li>• <strong>Ứng dụng Mobile:</strong> dự kiến phát triển trong giai đoạn kế tiếp</li>
            </ul>
          </div>
        </div>

        <div
          className="mt-5 rounded-xl px-6 py-3.5 text-center"
          style={{ backgroundColor: '#FFFBEB', border: '1px solid #FCD34D', fontSize: '14px', fontWeight: 700, color: '#92400E' }}
        >
          [CẦN BỔ SUNG] Các mốc ngày phát hành cụ thể cho từng hạng mục kế tiếp do chủ sản phẩm chốt trước buổi trình bày.
        </div>
      </div>
    </SlideFrameLight>
  );
}

/**
 * Deck Slide 13: 12. Bắt đầu & Liên hệ
 */
export function DilaDeck13StartAndContact() {
  const steps = [
    { num: '01', title: 'Tải app tại dila.like.ai.vn', desc: 'Cài đặt trực tiếp trên máy tính macOS (hoặc liên hệ build Windows/Linux theo yêu cầu).' },
    { num: '02', title: 'Đăng nhập một lần bằng email', desc: 'Không cần API key hay cấu hình kỹ thuật. Gói Free có quà dùng thử những ngày đầu.' },
    { num: '03', title: 'Chọn thư mục & giao việc đầu tiên', desc: 'Chọn chế độ duyệt phù hợp và gõ yêu cầu tiếng Việt ngay trên dữ liệu của bạn.' },
  ];

  const rightPanel = (
    <div
      className="h-full flex flex-col justify-between px-7 py-9 text-white"
      style={{ width: '404px', backgroundColor: '#0A6277' }}
    >
      <div>
        <h2
          className="text-center"
          style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '23px', fontWeight: 800 }}
        >
          Thông tin Liên hệ
        </h2>
        <div style={{ height: '3px', backgroundColor: '#FFFFFF', marginTop: '14px', marginBottom: '22px' }} />

        <div className="space-y-4">
          {[
            ['Đơn vị phát triển', 'Công ty TNHH Công nghệ DSoft'],
            ['Website tải app', 'dila.like.ai.vn'],
            ['Email hỗ trợ', 'support@dsoft.ai.vn'],
            ['Gói Enterprise', 'Gửi yêu cầu tại trang Bảng giá — phản hồi qua email hoặc điện thoại'],
          ].map(([k, v]) => (
            <div
              key={k}
              className="rounded-sm p-4"
              style={{ backgroundColor: '#127389', borderTop: '5px solid #F59E0B' }}
            >
              <div className="font-mono text-xs font-bold text-amber-300 uppercase">{k}</div>
              <div style={{ fontSize: '15px', fontWeight: 800, marginTop: '5px', lineHeight: 1.4 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-white/25 text-center space-y-1">
        <div style={{ fontSize: '18px', fontWeight: 800, letterSpacing: '0.06em' }}>Dila</div>
        <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#FFFFFF' }}>
          Công ty TNHH Công nghệ DSoft
        </div>
      </div>
    </div>
  );

  return (
    <SlideFrameDark brand="dila" rightPanel={rightPanel}>
      <div className="px-14 pb-8 pt-2">
        <span style={{ fontSize: '14.5px', fontWeight: 700, color: '#56E0C4', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          12. Bắt đầu sử dụng ngay
        </span>
        <h1
          className="mt-2"
          style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif', fontSize: '50px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.1 }}
        >
          Ba bước để Dila làm việc cùng bạn
        </h1>
        <h2
          style={{
            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
            fontSize: '24px',
            fontWeight: 800,
            marginTop: '10px',
            background: 'linear-gradient(90deg, #1AE5BE 0%, #34D5EB 50%, #63B3F9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: '#34D5EB',
          }}
        >
          GÓI FREE CÓ QUÀ DÙNG THỬ NHỮNG NGÀY ĐẦU
        </h2>

        <div
          style={{
            height: '1px',
            background: 'linear-gradient(90deg, #38BDF8 0%, rgba(56,189,248,0.15) 100%)',
            marginTop: '20px',
            marginBottom: '24px',
            opacity: 0.65,
          }}
        />

        <div className="space-y-4">
          {steps.map((s) => (
            <div
              key={s.num}
              className="rounded-xl px-5 py-4 flex items-start gap-4"
              style={{ backgroundColor: 'rgba(26, 46, 86, 0.78)', borderLeft: '6px solid #1AE5BE' }}
            >
              <div
                className="w-10 h-10 rounded-lg font-mono text-sm font-extrabold flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'rgba(26, 229, 190, 0.16)', color: '#56E0C4' }}
              >
                {s.num}
              </div>
              <div>
                <div style={{ fontSize: '17px', fontWeight: 800, color: '#FFFFFF' }}>{s.title}</div>
                <div style={{ fontSize: '13.8px', color: '#CBD5E1', marginTop: '4px', lineHeight: 1.45 }}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrameDark>
  );
}

export const DILA_DECK_SECTIONS = [
  { id: 'overview', label: 'Vấn đề & Giải pháp', startSlide: 1 },
  { id: 'safety', label: 'An toàn & Dữ liệu', startSlide: 5 },
  { id: 'platform', label: 'Đa kênh & Mở rộng', startSlide: 8 },
  { id: 'pricing', label: 'Bảng giá & Bắt đầu', startSlide: 11 },
];

export const DILA_DECK_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Bìa', shortTitle: 'Dila — Trợ lý AI chạy trên máy bạn', theme: 'dark', component: DilaDeck01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Vấn đề', shortTitle: '1. Vấn đề — Chatbot chỉ trả lời, không làm', theme: 'light', component: DilaDeck02Problem },
  { pageNumber: 3, section: 'overview', sectionLabel: 'Giải pháp', shortTitle: '2. Giải pháp: Dila', theme: 'light', component: DilaDeck03Solution },
  { pageNumber: 4, section: 'overview', sectionLabel: 'Năng lực', shortTitle: '3. Dila làm được gì (6 nhóm việc)', theme: 'light', component: DilaDeck04Capabilities },
  { pageNumber: 5, section: 'security', sectionLabel: 'Kiểm soát', shortTitle: '4. Năm chế độ duyệt đổi ngay giữa phiên', theme: 'light', component: DilaDeck05FiveModes },
  { pageNumber: 6, section: 'security', sectionLabel: 'An toàn', shortTitle: '5. An toàn nhiều lớp & /rollback', theme: 'light', component: DilaDeck06LayeredSafety },
  { pageNumber: 7, section: 'security', sectionLabel: 'Dữ liệu', shortTitle: '6. Dữ liệu ở máy bạn vs Cloud', theme: 'light', component: DilaDeck07DataBoundary },
  { pageNumber: 8, section: 'architecture', sectionLabel: 'Đa bề mặt', shortTitle: '7. Dùng ở đâu cũng được (20 kênh chat)', theme: 'light', component: DilaDeck08Everywhere },
  { pageNumber: 9, section: 'architecture', sectionLabel: 'Mở rộng', shortTitle: '8. Skill, MCP, Plugin, Kanban & Cron', theme: 'light', component: DilaDeck09Extensible },
  { pageNumber: 10, section: 'results', sectionLabel: 'Case study', shortTitle: '9. Case study [CẦN BỔ SUNG]', theme: 'light', component: DilaDeck10CaseStudy },
  { pageNumber: 11, section: 'results', sectionLabel: 'Bảng giá', shortTitle: '10. Bảng giá 6 gói minh bạch', theme: 'light', component: DilaDeck11Pricing },
  { pageNumber: 12, section: 'results', sectionLabel: 'Lộ trình', shortTitle: '11. Lộ trình Build 0.0.741 & Kế tiếp', theme: 'light', component: DilaDeck12Roadmap },
  { pageNumber: 13, section: 'results', sectionLabel: 'Bắt đầu', shortTitle: '12. Bắt đầu & Liên hệ DSoft', theme: 'dark', component: DilaDeck13StartAndContact },
];
