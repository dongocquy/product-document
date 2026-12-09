import { SlideDefinition } from '../allSlides';
import {
  AgSlide01Cover,
  AgSlide02Problem,
  AgSlide03UnifiedJourney,
  AgSlide04BookingPayment,
  AgSlide05ZaloOa,
} from './AloGolfOverviewSlides';
import {
  AgSlide06KioskBagTag,
  AgSlide07PaceOfPlay,
  AgSlide08CaddieApp,
  AgSlide09UnifiedBilling,
  AgSlide10Memberships,
} from './AloGolfOperationsSlides';
import {
  AgSlide11GpsReports,
  AgSlide12Permissions,
  AgSlide13GolferApp,
  AgSlide14Prerequisites,
  AgSlide15PilotProposal,
} from './AloGolfGrowthSlides';
import {
  AgBrochure01Cover,
  AgBrochure02FourWins,
  AgBrochure03DeliveredScope,
  AgBrochure04Prerequisites,
  AgBrochure05Contact,
} from './AloGolfBrochureSlides';
import {
  AgCatalog01Cover,
  AgCatalog02FiveSurfaces,
  AgCatalog03OpsAndCaddie,
  AgCatalog04CustomerAndFinance,
  AgCatalog05AssetsAndReports,
  AgCatalog06ConfigAndHr,
  AgCatalog07InCoursePace,
  AgCatalog08IntegrationsAndLimits,
} from './AloGolfCatalogSlides';
import {
  AgProposal01Cover,
  AgProposal02DiscoveryAndPhases,
  AgProposal03InAndOutScope,
  AgProposal04Architecture,
  AgProposal05TenWeekPlan,
  AgProposal06CostStructure,
  AgProposal07SlaAndResponsibilities,
  AgProposal08AcceptanceCriteria,
  AgProposal09Risks,
  AgProposal10NextSteps,
} from './AloGolfProposalSlides';
import {
  AgDatasheet01Cover,
  AgDatasheet02Overview,
  AgDatasheet03ComponentsAndPorts,
  AgDatasheet04ApiSpecs,
  AgDatasheet05DataModel,
  AgDatasheet06PacePipeline,
  AgDatasheet07Security,
  AgDatasheet08OperationsCi,
  AgDatasheet09IntegrationsAndLimits,
  AgDatasheet10Privacy,
} from './AloGolfDatasheetSlides';
import {
  AgWp01Cover,
  AgWp02MoneyAndManualFlaws,
  AgWp03FourStepMeasurement,
  AgWp04StatesAndThresholds,
  AgWp05AnalyticsQuestions,
  AgWp06HardestParts,
  AgWp07ConnectingOperations,
  AgWp08KnownLimits,
  AgWp09TwelveWeekEval,
  AgWp10ConclusionAndSources,
} from './AloGolfWhitepaperSlides';

/* 1. PRODUCT DECK (15 slides) */
export const ALOGOLF_SECTIONS: { id: string; label: string; startSlide: number }[] = [
  { id: 'overview', label: 'Tổng quan', startSlide: 1 },
  { id: 'operations', label: 'Vận hành sân', startSlide: 6 },
  { id: 'billing', label: 'Doanh thu & Hội viên', startSlide: 9 },
  { id: 'pilot', label: 'Báo cáo & Pilot', startSlide: 11 },
];

export const ALL_ALOGOLF_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Trang bìa — AloGolf', theme: 'dark', component: AgSlide01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Giờ cao điểm & 4 điểm nghẽn', theme: 'light', component: AgSlide02Problem },
  { pageNumber: 3, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: '4 chặng trên một hệ thống', theme: 'light', component: AgSlide03UnifiedJourney },
  { pageNumber: 4, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Đặt tee time & trả tiền trước', theme: 'light', component: AgSlide04BookingPayment },
  { pageNumber: 5, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Xác nhận & nhắc giờ qua Zalo OA', theme: 'light', component: AgSlide05ZaloOa },
  { pageNumber: 6, section: 'architecture', sectionLabel: 'Vận hành sân', shortTitle: 'Quét Bag Tag tại Kiosk', theme: 'light', component: AgSlide06KioskBagTag },
  { pageNumber: 7, section: 'architecture', sectionLabel: 'Vận hành sân', shortTitle: 'Bảng nhịp chơi GPS thời gian thực', theme: 'light', component: AgSlide07PaceOfPlay },
  { pageNumber: 8, section: 'architecture', sectionLabel: 'Vận hành sân', shortTitle: 'App Caddie nhận flight & nhập điểm', theme: 'light', component: AgSlide08CaddieApp },
  { pageNumber: 9, section: 'architecture', sectionLabel: 'Doanh thu & Hội viên', shortTitle: 'Gom 5 loại phí · POS · VAT · PayOS', theme: 'light', component: AgSlide09UnifiedBilling },
  { pageNumber: 10, section: 'architecture', sectionLabel: 'Doanh thu & Hội viên', shortTitle: 'Hội viên & gói chơi gắn lịch đặt', theme: 'light', component: AgSlide10Memberships },
  { pageNumber: 11, section: 'results', sectionLabel: 'Báo cáo & Pilot', shortTitle: 'Báo cáo vận hành từ dữ liệu GPS', theme: 'light', component: AgSlide11GpsReports },
  { pageNumber: 12, section: 'security', sectionLabel: 'Báo cáo & Pilot', shortTitle: '8 nhóm quyền & nhật ký kiểm toán', theme: 'light', component: AgSlide12Permissions },
  { pageNumber: 13, section: 'demo', sectionLabel: 'Báo cáo & Pilot', shortTitle: 'App khách chơi · Vòng đấu & bạn chơi', theme: 'light', component: AgSlide13GolferApp },
  { pageNumber: 14, section: 'results', sectionLabel: 'Báo cáo & Pilot', shortTitle: '4 điều kiện chạy & phần chưa có', theme: 'light', component: AgSlide14Prerequisites },
  { pageNumber: 15, section: 'results', sectionLabel: 'Báo cáo & Pilot', shortTitle: 'Đề xuất chạy thử 1 sân trong 1 tháng', theme: 'dark', component: AgSlide15PilotProposal },
];

/* 2. PRODUCT BROCHURE (5 slides) */
export const ALOGOLF_BROCHURE_SECTIONS = [
  { id: 'cover', label: 'Tổng quan', startSlide: 1 },
  { id: 'wins', label: '4 việc giảm tải', startSlide: 2 },
  { id: 'scope', label: 'Bản giao & Điều kiện', startSlide: 3 },
  { id: 'contact', label: 'Liên hệ', startSlide: 5 },
];

export const ALOGOLF_BROCHURE_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Bìa — AloGolf Brochure', theme: 'dark', component: AgBrochure01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Giá trị chính', shortTitle: 'Bốn việc giảm tải rõ nhất', theme: 'light', component: AgBrochure02FourWins },
  { pageNumber: 3, section: 'architecture', sectionLabel: 'Bản giao', shortTitle: '10 năng lực đã có trong bản giao', theme: 'light', component: AgBrochure03DeliveredScope },
  { pageNumber: 4, section: 'security', sectionLabel: 'Điều kiện', shortTitle: '4 điều kiện hạ tầng để vận hành', theme: 'light', component: AgBrochure04Prerequisites },
  { pageNumber: 5, section: 'results', sectionLabel: 'Liên hệ', shortTitle: 'Liên hệ & 3 thông tin chuẩn bị', theme: 'dark', component: AgBrochure05Contact },
];

/* 3. PRODUCT CATALOG (8 slides) */
export const ALOGOLF_CATALOG_SECTIONS = [
  { id: 'surfaces', label: '5 bề mặt', startSlide: 2 },
  { id: 'modules', label: '46 module', startSlide: 3 },
  { id: 'pace', label: 'Nhịp chơi', startSlide: 7 },
  { id: 'integrations', label: 'Tích hợp', startSlide: 8 },
];

export const ALOGOLF_CATALOG_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Bìa — Danh mục 46 Phân hệ', theme: 'dark', component: AgCatalog01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: '5 bề mặt', shortTitle: 'Năm bề mặt người dùng', theme: 'light', component: AgCatalog02FiveSurfaces },
  { pageNumber: 3, section: 'architecture', sectionLabel: '46 module', shortTitle: 'Vận hành sân (11) & Caddie (5)', theme: 'light', component: AgCatalog03OpsAndCaddie },
  { pageNumber: 4, section: 'architecture', sectionLabel: '46 module', shortTitle: 'Khách hàng (5) & Tài chính (5)', theme: 'light', component: AgCatalog04CustomerAndFinance },
  { pageNumber: 5, section: 'architecture', sectionLabel: '46 module', shortTitle: 'Tài sản (6) & Báo cáo (2)', theme: 'light', component: AgCatalog05AssetsAndReports },
  { pageNumber: 6, section: 'security', sectionLabel: '46 module', shortTitle: 'Cấu hình (11) & Nhân sự (1)', theme: 'light', component: AgCatalog06ConfigAndHr },
  { pageNumber: 7, section: 'demo', sectionLabel: 'Trong sân', shortTitle: 'Nhịp chơi GPS & Bấm giờ cú đánh', theme: 'light', component: AgCatalog07InCoursePace },
  { pageNumber: 8, section: 'results', sectionLabel: 'Tích hợp', shortTitle: '6 tích hợp & Ngoài phạm vi', theme: 'light', component: AgCatalog08IntegrationsAndLimits },
];

/* 4. SOLUTION PROPOSAL (10 slides) */
export const ALOGOLF_PROPOSAL_SECTIONS = [
  { id: 'scope', label: 'Phạm vi 4 GĐ', startSlide: 2 },
  { id: 'plan', label: 'Kiến trúc & 10 tuần', startSlide: 4 },
  { id: 'cost', label: 'Chi phí & SLA', startSlide: 6 },
  { id: 'accept', label: 'Nghiệm thu & Rủi ro', startSlide: 8 },
];

export const ALOGOLF_PROPOSAL_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Bìa — Đề xuất giải pháp AloGolf', theme: 'dark', component: AgProposal01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Phạm vi', shortTitle: 'Khảo sát hiện trạng & 4 giai đoạn', theme: 'light', component: AgProposal02DiscoveryAndPhases },
  { pageNumber: 3, section: 'overview', sectionLabel: 'Phạm vi', shortTitle: 'Trong phạm vi & Ngoài phạm vi', theme: 'light', component: AgProposal03InAndOutScope },
  { pageNumber: 4, section: 'architecture', sectionLabel: 'Kiến trúc', shortTitle: 'Kiến trúc Docker Swarm đề xuất', theme: 'light', component: AgProposal04Architecture },
  { pageNumber: 5, section: 'architecture', sectionLabel: 'Kế hoạch', shortTitle: 'Kế hoạch triển khai 10 tuần', theme: 'light', component: AgProposal05TenWeekPlan },
  { pageNumber: 6, section: 'results', sectionLabel: 'Chi phí', shortTitle: 'Cấu trúc chi phí 3 khoản', theme: 'light', component: AgProposal06CostStructure },
  { pageNumber: 7, section: 'security', sectionLabel: 'SLA', shortTitle: 'Mức SLA đề xuất & Trách nhiệm', theme: 'light', component: AgProposal07SlaAndResponsibilities },
  { pageNumber: 8, section: 'results', sectionLabel: 'Nghiệm thu', shortTitle: '6 tiêu chí nghiệm thu thực tế', theme: 'light', component: AgProposal08AcceptanceCriteria },
  { pageNumber: 9, section: 'security', sectionLabel: 'Rủi ro', shortTitle: '5 rủi ro & phương án xử lý', theme: 'light', component: AgProposal09Risks },
  { pageNumber: 10, section: 'results', sectionLabel: 'Khởi động', shortTitle: '5 bước tiếp theo khởi động dự án', theme: 'dark', component: AgProposal10NextSteps },
];

/* 5. PRODUCT DATASHEET (10 slides) */
export const ALOGOLF_DATASHEET_SECTIONS = [
  { id: 'stack', label: 'Công nghệ & Cổng', startSlide: 2 },
  { id: 'data', label: 'API & Data Model', startSlide: 4 },
  { id: 'security', label: 'Pace & Bảo mật', startSlide: 6 },
  { id: 'ops', label: 'Vận hành & Giới hạn', startSlide: 8 },
];

export const ALOGOLF_DATASHEET_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Bìa — Bảng thông số kỹ thuật', theme: 'dark', component: AgDatasheet01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Công nghệ', shortTitle: 'Tổng quan Tech Stack', theme: 'light', component: AgDatasheet02Overview },
  { pageNumber: 3, section: 'architecture', sectionLabel: 'Hạ tầng', shortTitle: '12 thành phần & cổng dịch vụ', theme: 'light', component: AgDatasheet03ComponentsAndPorts },
  { pageNumber: 4, section: 'architecture', sectionLabel: 'API', shortTitle: '81 Controllers · 444 Routes · WS', theme: 'light', component: AgDatasheet04ApiSpecs },
  { pageNumber: 5, section: 'architecture', sectionLabel: 'Dữ liệu', shortTitle: '98 Model · 71 Enum theo 9 domain', theme: 'light', component: AgDatasheet05DataModel },
  { pageNumber: 6, section: 'architecture', sectionLabel: 'Nhịp chơi', shortTitle: 'Luồng xử lý Pace Pipeline', theme: 'light', component: AgDatasheet06PacePipeline },
  { pageNumber: 7, section: 'security', sectionLabel: 'Bảo mật', shortTitle: 'JWT · CASL · Swarm Secrets', theme: 'light', component: AgDatasheet07Security },
  { pageNumber: 8, section: 'results', sectionLabel: 'Vận hành', shortTitle: 'Docker Swarm · CI/CD · 674 Tests', theme: 'light', component: AgDatasheet08OperationsCi },
  { pageNumber: 9, section: 'security', sectionLabel: 'Giới hạn', shortTitle: '6 tích hợp & 8 giới hạn đã biết', theme: 'light', component: AgDatasheet09IntegrationsAndLimits },
  { pageNumber: 10, section: 'security', sectionLabel: 'Tuân thủ', shortTitle: 'Tuân thủ & Dữ liệu cá nhân', theme: 'dark', component: AgDatasheet10Privacy },
];

/* 6. WHITEPAPER (10 slides) */
export const ALOGOLF_WHITEPAPER_SECTIONS = [
  { id: 'problem', label: 'Bài toán tiền', startSlide: 2 },
  { id: 'method', label: 'Đo 3 mốc & 6 trạng thái', startSlide: 3 },
  { id: 'ops', label: 'Thực địa & Liên kết', startSlide: 6 },
  { id: 'eval', label: 'Đánh giá 12 tuần', startSlide: 9 },
];

export const ALOGOLF_WHITEPAPER_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Bìa — Nhịp chơi không phải cảm giác', theme: 'dark', component: AgWp01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Bài toán', shortTitle: 'Bài toán tiền & 3 lỗi ghi sổ tay', theme: 'light', component: AgWp02MoneyAndManualFlaws },
  { pageNumber: 3, section: 'architecture', sectionLabel: 'Phương pháp', shortTitle: '4 bước đo GPS & tách chờ tee/chơi hố', theme: 'light', component: AgWp03FourStepMeasurement },
  { pageNumber: 4, section: 'architecture', sectionLabel: 'Ngưỡng', shortTitle: '6 trạng thái & ngưỡng 60/180/300s', theme: 'light', component: AgWp04StatesAndThresholds },
  { pageNumber: 5, section: 'results', sectionLabel: 'Phân tích', shortTitle: '5 câu hỏi quản trị & 5 nhóm báo cáo', theme: 'light', component: AgWp05AnalyticsQuestions },
  { pageNumber: 6, section: 'security', sectionLabel: 'Thực địa', shortTitle: '3 phần khó nhất không phải phần mềm', theme: 'light', component: AgWp06HardestParts },
  { pageNumber: 7, section: 'results', sectionLabel: 'Liên kết', shortTitle: 'Nối nhịp chơi với Đặt sân, Caddie, Thu tiền', theme: 'light', component: AgWp07ConnectingOperations },
  { pageNumber: 8, section: 'security', sectionLabel: 'Giới hạn', shortTitle: '4 giới hạn vật lý & vận hành', theme: 'light', component: AgWp08KnownLimits },
  { pageNumber: 9, section: 'results', sectionLabel: 'Đánh giá', shortTitle: '4 KPI đánh giá sau 12 tuần đầu', theme: 'light', component: AgWp09TwelveWeekEval },
  { pageNumber: 10, section: 'results', sectionLabel: 'Kết luận', shortTitle: 'Kết luận & Phụ lục nguồn số liệu', theme: 'dark', component: AgWp10ConclusionAndSources },
];
