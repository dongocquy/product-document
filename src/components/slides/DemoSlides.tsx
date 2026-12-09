import React from 'react';
import { DemoSlideLayout, UseCaseSection } from './SlidePrimitives';

/**
 * Slide 12: Trợ lý AI Tạo Cuộc họp — Dựng cuộc họp bằng hội thoại (10 / 14)
 */
export function Slide12AiAssistant() {
  return (
    <DemoSlideLayout
      id={12}
      title="Trợ lý AI Tạo Cuộc họp — Dựng cuộc họp bằng hội thoại"
      imageSrc="/assets/slides/demo_12.png"
      caption="Trợ lý AI"
      pageLabel="10 / 14"
      useCaseTitle="USE CASE — MÔ TẢ BẰNG LỜI NÓI / VĂN BẢN TỰ NHIÊN → AI TỰ DỰNG:"
      resultText="Kết quả: Người dùng xem trước, chỉnh sửa, xác nhận trước khi tạo thật. Đã được kiểm chứng"
      body={
        <>
          <UseCaseSection title="Trước LANCS PMS" bullets={['Tạo thủ công từng bước']} />
          <UseCaseSection
            title="Sau LANCS PMS — Autopilot"
            bullets={[
              'Tên cuộc họp, đơn vị tổ chức, thời gian',
              'Chương trình nghị sự (agenda) nháp',
              'Danh sách người tham gia đề xuất',
            ]}
          />
        </>
      }
    />
  );
}

/**
 * Slide 13: Trang chủ Cuộc họp — Toàn cảnh trong 1 màn hình (1 / 14)
 */
export function Slide13MeetingHome() {
  return (
    <DemoSlideLayout
      id={13}
      title="Trang chủ Cuộc họp — Toàn cảnh trong 1 màn hình"
      imageSrc="/assets/slides/demo_13.png"
      caption="Trang chủ cuộc họp"
      pageLabel="1 / 14"
      useCaseTitle="USE CASE — THƯ KÝ CHUẨN BỊ PHIÊN HỌP"
      resultText="Kết quả: 45 phút → dưới 5 phút chuẩn bị"
      body={
        <>
          <UseCaseSection
            title="Trước LANCS PMS"
            bullets={[
              'Kiểm tra trạng thái: gọi điện từng người (30 phút)',
              'Xác nhận đại biểu: email qua lại',
              'Phân phối tài liệu: in + phát tay thủ công',
            ]}
          />
          <UseCaseSection
            title="Sau LANCS PMS"
            bullets={[
              'Mở 1 màn hình — thấy ngay toàn bộ trạng thái',
              'Real-time: ✓ xác nhận / chưa vào',
              'Upload 1 lần, phân quyền tự động theo vai trò',
            ]}
          />
        </>
      }
    />
  );
}

/**
 * Slide 14: Chế độ Tự động (Autopilot) — Điều hành theo dòng (10 / 14)
 */
export function Slide14Autopilot() {
  return (
    <DemoSlideLayout
      id={14}
      title="Chế độ Tự động (Autopilot) — Điều hành theo dòng"
      imageSrc="/assets/slides/demo_14.png"
      caption="Tự động điều hành"
      pageLabel="10 / 14"
      useCaseTitle="USE CASE — ĐIỀU HÀNH RẢNH TAY THEO DÒNG PHIÊN HỌP"
      useCaseSubtitle="Màn “theo dòng” — tự cuộn theo tiến trình"
      resultText="Kết quả: phiên chạy mượt, không cần thao tác thủ công"
      body={
        <>
          <UseCaseSection
            title="Trước LANCS PMS"
            bullets={[
              'Thư ký phải tự bấm chuyển từng nội dung',
              'Dễ chiếu nhầm, chậm nhịp phiên họp',
            ]}
          />
          <UseCaseSection
            title="Sau LANCS PMS — Autopilot"
            bullets={[
              'Tự hiển thị: phát biểu hiện tại · biểu quyết đang mở · slide đang chiếu',
              'Quản lý hàng đợi phát biểu, tự sắp xếp thứ tự',
              'Lệnh khẩn cấp: điểm lệnh hỏa tốc, đặt lại hàng đợi',
            ]}
          />
        </>
      }
    />
  );
}

/**
 * Slide 15: Điều hành Phiên họp — Kiểm soát chính xác từng giây (2 / 14)
 */
export function Slide15SessionControl() {
  const steps = [
    {
      time: '08:00 Mở phiên: nhấn [Bắt đầu họp]',
      action: '→ Hệ thống tự ghi giờ khai mạc, bật STT',
    },
    {
      time: '08:03 Điểm danh: 12/15 đại biểu online tự động',
      action: '→ 3 người vắng được đánh dấu có lý do',
    },
    {
      time: '08:10 Chuyển mục 1: đồng hồ 20 phút',
      action: '→ Đại biểu nhấn [Đăng ký phát biểu]',
    },
    {
      time: '08:28 Mục 1 xong: hệ thống lưu kết quả tự động',
      action: null,
    },
  ];

  return (
    <DemoSlideLayout
      id={15}
      title="Điều hành Phiên họp — Kiểm soát chính xác từng giây"
      imageSrc="/assets/slides/demo_15.png"
      caption="Chương trình nghị sự"
      pageLabel="2 / 14"
      useCaseTitle="USE CASE — CHỦ TỌA ĐIỀU HÀNH HỌP THƯỜNG KỲ"
      useCaseSubtitle="15 đại biểu, 8 mục nghị sự"
      resultText="Kết quả: Chủ tọa tập trung 100% nội dung"
      afterResultBullets={['Không cần nhìn đồng hồ, không cần nhớ hàng chờ']}
      body={
        <div className="space-y-3">
          {steps.map((s, idx) => (
            <div key={idx}>
              <div style={{ fontSize: '14px', fontWeight: 500, color: '#334155', lineHeight: 1.4 }}>
                {s.time}
              </div>
              {s.action && (
                <div
                  style={{
                    fontSize: '14px',
                    fontWeight: 700,
                    fontStyle: 'italic',
                    color: '#15803D',
                    marginTop: '2px',
                    lineHeight: 1.4,
                  }}
                >
                  {s.action}
                </div>
              )}
            </div>
          ))}
        </div>
      }
    />
  );
}

/**
 * Slide 16: Biểu quyết Điện tử — Kết quả tức thì, Kiểm toán đầy đủ (3 / 14)
 */
export function Slide16ElectronicVoting() {
  const rows = [
    { left: 'Thời gian: 3–5 phút', right: '→ < 30 giây' },
    { left: 'Độ chính xác: đếm tay', right: '→ 100% tự động' },
    { left: 'Bầu phiếu kín: không thể', right: '→ ✓ bí mật' },
    { left: 'Lưu hồ sơ: viết tay', right: '→ ✓ tự động' },
    { left: 'Tranh cãi sau họp: thường xuyên', right: '→ ✓ audit trail' },
  ];

  return (
    <DemoSlideLayout
      id={16}
      title="Biểu quyết Điện tử — Kết quả tức thì, Kiểm toán đầy đủ"
      imageSrc="/assets/slides/demo_16.png"
      caption="Công khai / Bí mật / Ẩn danh"
      pageLabel="3 / 14"
      useCaseTitle="SO SÁNH TRỰC TIẾP"
      useCaseSubtitle="Tiêu chí · Giơ tay · LANCS PMS"
      resultText="Kết quả: 3–5 phút → < 30 giây thu kết quả"
      afterResultBullets={['Lịch sử biểu quyết bất biến, không thể sửa']}
      body={
        <div className="space-y-2.5">
          {rows.map((r, i) => (
            <div key={i} className="grid grid-cols-12 gap-2 items-start">
              <div
                className="col-span-7"
                style={{ fontSize: '14px', color: '#334155', lineHeight: 1.38 }}
              >
                {r.left}
              </div>
              <div
                className="col-span-5"
                style={{ fontSize: '14px', fontWeight: 700, color: '#15803D', lineHeight: 1.38 }}
              >
                {r.right}
              </div>
            </div>
          ))}
        </div>
      }
    />
  );
}

/**
 * Slide 17: Quản lý Đại biểu — Danh bạ, Phân quyền & Điểm danh (9 / 14)
 */
export function Slide17Participants() {
  return (
    <DemoSlideLayout
      id={17}
      title="Quản lý Đại biểu — Danh bạ, Phân quyền & Điểm danh"
      imageSrc="/assets/slides/demo_17.png"
      caption="Lịch sử (Audit)"
      pageLabel="9 / 14"
      useCaseTitle="USE CASE — QUẢN LÝ ĐẠI BIỂU & PHÂN QUYỀN BIỂU QUYẾT"
      useCaseSubtitle="8 thành viên · Chủ tọa / Đại biểu / Quan sát viên"
      resultText="Kết quả: điểm danh tự động, nắm quyền biểu quyết tức thì"
      body={
        <>
          <UseCaseSection
            title="Trước LANCS PMS"
            bullets={[
              'Danh sách giấy, điểm danh thủ công đầu giờ',
              'Phân quyền tài liệu khó kiểm soát',
              'Không rõ ai có mặt / ủy quyền',
            ]}
          />
          <UseCaseSection
            title="Sau LANCS PMS"
            bullets={[
              'Danh bạ tập trung theo cấp cơ cấu tổ chức',
              'Hiện diện real-time: có mặt / vắng / ủy quyền',
              'Phân quyền theo vai trò + xác minh danh tính',
            ]}
          />
        </>
      }
    />
  );
}

/**
 * Slide 18: AI Bóc băng & Sinh Biên bản — Từ 4 giờ xuống 15 phút (5 / 14)
 */
export function Slide18AiTranscription() {
  return (
    <DemoSlideLayout
      id={18}
      title="AI Bóc băng & Sinh Biên bản — Từ 4 giờ xuống 15 phút"
      imageSrc="/assets/slides/demo_18.png"
      caption="Speech-to-text — AI nội bộ"
      pageLabel="5 / 14"
      useCaseTitle="QUY TRÌNH BIÊN BẢN — TRƯỚC VS SAU"
      resultText="Kết quả: tiết kiệm ~3,75 giờ / cuộc họp"
      afterResultBullets={[
        '200 cuộc họp/năm = 750 giờ thư ký tiết kiệm',
        'Âm thanh xử lý 100% nội bộ, không gửi cloud',
      ]}
      body={
        <>
          <UseCaseSection
            title="Trước (4 giờ thủ công)"
            bullets={[
              'Ghi âm → Nghe lại → Gõ tay → Định dạng',
              '→ Email duyệt → In → Ký → Lưu hồ sơ',
            ]}
          />
          <UseCaseSection
            title="Sau LANCS PMS (15 phút)"
            bullets={[
              '[Trong lúc họp] STT real-time + diarization',
              '[Sau họp 5 phút] AI sinh biên bản',
              '[10 phút] Người xác nhận nội dung biên bản + đóng watermark',
            ]}
          />
        </>
      }
    />
  );
}

/**
 * Slide 19: Ghi âm phòng họp vật lý đa micro (5 / 14)
 */
export function Slide19MultiMicRecording() {
  return (
    <DemoSlideLayout
      id={19}
      title="Ghi âm phòng họp vật lý đa micro"
      imageSrc="/assets/slides/demo_19.png"
      caption="Ghi âm"
      pageLabel="5 / 14"
      useCaseTitle="QUY TRÌNH GHI ÂM — TRƯỚC VS SAU"
      body={
        <>
          <UseCaseSection
            title="Trước (4 giờ thủ công)"
            bullets={[
              'Ghi âm chung 1 file cho cả phòng → không tách được ai nói gì, khó tra soát, biên bản làm thủ công nghe lại cả buổi',
            ]}
          />
          <div className="mt-5">
            <UseCaseSection
              title="Sau LANCS PMS (15 phút)"
              bullets={[
                'Thu riêng từng ghế/mic, đồng bộ với sơ đồ chỗ ngồi → biết chính xác ai phát biểu, đổ thẳng vào pipeline STT ra transcript theo từng người tự động.',
              ]}
            />
          </div>
        </>
      }
    />
  );
}

/**
 * Slide 20: AI tự học cải thiện độ chính xác bóc băng (5 / 14)
 */
export function Slide20SelfLearningAi() {
  return (
    <DemoSlideLayout
      id={20}
      title="AI tự học cải thiện độ chính xác bóc băng"
      imageSrc="/assets/slides/demo_20.png"
      caption="AI tự học"
      pageLabel="5 / 14"
      useCaseTitle="QUY TRÌNH TỰ CẢI THIỆN — TRƯỚC VS SAU"
      body={
        <>
          <UseCaseSection
            title="Trước LANCS PMS"
            bullets={[
              'STT dùng model gốc, sai chính tả/thuật ngữ chuyên ngành lặp lại mãi, người dùng phải sửa tay từng lần như nhau',
            ]}
          />
          <div className="mt-5">
            <UseCaseSection
              title="Sau LANCS PMS"
              bullets={[
                'Người dùng sửa transcript 1 lần → hệ thống học dần, độ chính xác tăng theo thời gian sử dụng, không lệ thuộc mãi vào model gốc của bên thứ 3',
              ]}
            />
          </div>
        </>
      }
    />
  );
}

/**
 * Slide 21: Báo cáo truy cập tài liệu (watermark) (5 / 14)
 */
export function Slide21WatermarkReport() {
  return (
    <DemoSlideLayout
      id={21}
      title="Báo cáo truy cập tài liệu (watermark)"
      imageSrc="/assets/slides/demo_21.png"
      caption="Watermark tài liệu"
      pageLabel="5 / 14"
      useCaseTitle="QUY TRÌNH TỰ CẢI THIỆN — TRƯỚC VS SAU"
      body={
        <>
          <UseCaseSection
            title="Trước LANCS PMS"
            bullets={[
              'Không kiểm soát được tài liệu mật đã phát cho ai xem/tải/in — rủi ro rò rỉ, không có bằng chứng truy vết khi có sự cố',
            ]}
          />
          <div className="mt-5">
            <UseCaseSection
              title="Sau LANCS PMS"
              bullets={[
                'Mỗi bản tài liệu có watermark định danh người xem, hệ thống ghi log ai xem/tải/chiếu lúc nào → truy vết trách nhiệm, phục vụ điều tra khi rò rỉ',
              ]}
            />
          </div>
        </>
      }
    />
  );
}

/**
 * Slide 22: Công việc từ Biên bản — Giao ngay, Theo dõi được (6 / 14)
 */
export function Slide22TasksFromMinutes() {
  const rows = [
    { left: 'Ghi lại việc', right: '→ AI trích xuất tự động' },
    { left: 'Giao việc', right: '→ Gán người + deadline' },
    { left: 'Theo dõi', right: '→ Dashboard real-time' },
    { left: 'Báo cáo', right: '→ Xem online bất kỳ lúc nào' },
  ];

  return (
    <DemoSlideLayout
      id={22}
      title="Công việc từ Biên bản — Giao ngay, Theo dõi được"
      imageSrc="/assets/slides/demo_22.png"
      caption="Giao diện “Công việc”"
      pageLabel="6 / 14"
      useCaseTitle="USE CASE — HỌP GIAO BAN TUẦN"
      useCaseSubtitle="20 người, 6 việc mới phát sinh"
      resultText="Kết quả: hoàn thành đúng hạn ~60% → >85%"
      afterResultBullets={[
        'Nhờ có hạn chót và thông báo tự động',
        'Không để việc bị mất',
      ]}
      body={
        <div className="space-y-3.5">
          {rows.map((r, i) => (
            <div key={i} className="grid grid-cols-12 gap-2 items-start">
              <div
                className="col-span-5"
                style={{ fontSize: '14.5px', color: '#334155', lineHeight: 1.4 }}
              >
                {r.left}
              </div>
              <div
                className="col-span-7"
                style={{ fontSize: '14.5px', fontWeight: 700, color: '#15803D', lineHeight: 1.4 }}
              >
                {r.right}
              </div>
            </div>
          ))}
        </div>
      }
    />
  );
}

/**
 * Slide 23: Kho Tài liệu Nội bộ — Phân cấp Mật, Truy vết được (4 / 14)
 */
export function Slide23DocumentVault() {
  return (
    <DemoSlideLayout
      id={23}
      title="Kho Tài liệu Nội bộ — Phân cấp Mật, Truy vết được"
      imageSrc="/assets/slides/demo_23.png"
      caption="Tài liệu"
      pageLabel="4 / 14"
      useCaseTitle="KỊCH BẢN: TÀI LIỆU BỊ CHỤP MÀN HÌNH RÒ RỈ"
      resultText="Kết quả: truy vết rò rỉ tài liệu trong < 1 phút"
      body={
        <>
          <UseCaseSection
            title="Hệ thống cũ"
            bullets={[
              'Không biết ai đã xem tài liệu',
              'Không biết phiên bản nào bị rò rỉ',
              'Không truy vết được nguồn',
              'Tài liệu phát tán sau khi in',
            ]}
          />
          <UseCaseSection
            title="LANCS PMS"
            bullets={[
              'Audit log: ai xem lúc mấy giờ, từ IP nào',
              'Version control rõ ràng',
              'Watermark in tên + IP + thời gian mỗi trang',
              'Không có file vật lý — chỉ xem qua hệ thống',
              'Tích hợp LINKSAFE DLP để mã hoá',
            ]}
          />
        </>
      }
    />
  );
}

/**
 * Slide 24: Audit Trail Bất biến — Giá trị Pháp lý Đầy đủ (8 / 14)
 */
export function Slide24AuditTrail() {
  const regulations = [
    'NĐ 30/2020 — Biên bản điện tử giá trị pháp lý',
    'NĐ 13/2023 — Bảo vệ dữ liệu cá nhân',
    'TT 09/2024 — TLS 1.3 + HSTS',
  ];

  return (
    <DemoSlideLayout
      id={24}
      title="Audit Trail Bất biến — Giá trị Pháp lý Đầy đủ"
      imageSrc="/assets/slides/demo_24.png"
      caption="Lịch sử (Audit)"
      pageLabel="8 / 14"
      useCaseTitle="TUÂN THỦ PHÁP LÝ VIỆT NAM"
      resultText="Biên bản ký số tương đương văn bản giấy ký tay (NĐ 30/2020)"
      body={
        <>
          <div className="space-y-4 mb-5">
            {regulations.map((reg, i) => (
              <div
                key={i}
                style={{ fontSize: '14.5px', color: '#334155', fontWeight: 500, lineHeight: 1.4 }}
              >
                {reg}
              </div>
            ))}
          </div>
          <UseCaseSection
            title="Tính năng Audit"
            bullets={[
              'Hash chain móc nối — append-only',
              'WORM tùy chọn — không thể giả mạo',
              'Mọi thao tác: danh tính + dấu thời gian',
            ]}
          />
        </>
      }
    />
  );
}

/**
 * Slide 25: Trình chiếu & Máy chiếu — Điều khiển tập trung (11 / 14)
 */
export function Slide25ProjectorControl() {
  return (
    <DemoSlideLayout
      id={25}
      title="Trình chiếu & Máy chiếu — Điều khiển tập trung"
      imageSrc="/assets/slides/demo_25.png"
      caption="Máy chiếu"
      pageLabel="11 / 14"
      useCaseTitle="USE CASE — ĐIỀU KHIỂN NỘI DUNG TRÌNH CHIẾU"
      useCaseSubtitle="Nhiều máy chiếu · điều khiển tập trung từ 1 màn"
      resultText="Kết quả: kiểm soát màn chiếu chỉ bằng vài cú bấm"
      body={
        <>
          <UseCaseSection
            title="Trước LANCS PMS"
            bullets={[
              'Cắm dây, mở file thủ công cho từng màn',
              'Khó kiểm soát nội dung MẬT hiển thị',
            ]}
          />
          <UseCaseSection
            title="Sau LANCS PMS"
            bullets={[
              'Master-detail: chọn máy chiếu → điều khiển + preview',
              'Tự động theo nghị sự · chiếu nghị sự / tài liệu / kết quả',
              'Hiển thị mờ tài liệu MẬT · logo đơn vị · màn trắng',
              'Nâng cao một-chạm: Queue · Timer · Messages',
              'Hiển thị mờ tài liệu MẬT · logo đơn vị · màn trắng — đang hoàn thiện lưu cấu hình',
            ]}
          />
        </>
      }
    />
  );
}

/**
 * Slide 26: Chat Phòng họp — Trao đổi nội bộ, Mã hóa đầu cuối (12 / 14)
 */
export function Slide26MeetingChat() {
  return (
    <DemoSlideLayout
      id={26}
      title="Chat Phòng họp — Trao đổi nội bộ, Mã hóa đầu cuối"
      imageSrc="/assets/slides/demo_26.png"
      caption="Theo nhóm · Mã hóa đầu cuối"
      pageLabel="12 / 14"
      useCaseTitle="USE CASE — TRAO ĐỔI NỘI BỘ NGAY TRONG PHIÊN HỌP"
      useCaseSubtitle="Kênh theo nhóm · mã hóa đầu cuối"
      resultText="Kết quả: trao đổi nhanh mà vẫn trong hạ tầng nội bộ"
      body={
        <>
          <UseCaseSection
            title="Trước LANCS PMS"
            bullets={[
              'Dùng Zalo / nhóm ngoài — rò rỉ, khó kiểm soát',
              'Không lưu vết, không phân loại bảo mật',
            ]}
          />
          <UseCaseSection
            title="Sau LANCS PMS"
            bullets={[
              'Kênh chat theo nhóm, real-time, có huy hiệu thông báo',
              'Mã hóa AES-256-GCM · phân loại nội bộ · lưu trữ 90 ngày',
              'Xác thực 2 lớp · nhật ký bật',
            ]}
          />
        </>
      }
    />
  );
}

/**
 * Slide 27: Thiết lập Cuộc họp — Cấu hình trước phiên (13 / 14)
 */
export function Slide27MeetingSetup() {
  return (
    <DemoSlideLayout
      id={27}
      title="Thiết lập Cuộc họp — Cấu hình trước phiên"
      imageSrc="/assets/slides/demo_27.png"
      caption="Thiết lập cuộc họp"
      pageLabel="13 / 14"
      useCaseTitle="USE CASE — CẤU HÌNH CUỘC HỌP TRƯỚC PHIÊN"
      useCaseSubtitle="Thư ký / Admin thiết lập một lần"
      resultText="Kết quả: chuẩn hóa cấu hình, sẵn sàng trước khi khai mạc"
      body={
        <UseCaseSection
          title="Cấu hình được"
          bullets={[
            'Thông tin cuộc họp · địa điểm · thời gian · Wifi',
            'Họp kín / cho phép truy cập công khai',
            'Tùy chọn nghị sự · biểu quyết · bầu cử',
            'Nhóm quyền · phát trực tiếp · xuất dữ liệu · bản dịch',
          ]}
        />
      }
    />
  );
}
