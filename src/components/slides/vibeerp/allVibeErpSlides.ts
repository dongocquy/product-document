import { SlideDefinition } from '../allSlides';
import {
  VeSlide01Cover,
  VeSlide02Problem,
  VeSlide03StudioAndMcp,
  VeSlide04InstantScreens,
  VeSlide05ReadyTemplates,
} from './VibeErpOverviewSlides';
import {
  VeSlide06AtomicLedger,
  VeSlide07AccountingRegimes,
  VeSlide08FinancialReports,
  VeSlide09RbacAudit,
} from './VibeErpAccountingSlides';
import {
  VeSlide10DailyAiAssistant,
  VeSlide11Deployment,
  VeSlide12Pricing,
  VeSlide13HonestGaps,
  VeSlide14PilotProposal,
} from './VibeErpPlatformSlides';

export const VIBEERP_SECTIONS: { id: string; label: string; startSlide: number }[] = [
  { id: 'overview', label: 'Tổng quan', startSlide: 1 },
  { id: 'accounting', label: 'Kế toán VN', startSlide: 6 },
  { id: 'platform', label: 'AI & Hạ tầng', startSlide: 10 },
  { id: 'pricing', label: 'Bảng giá & Pilot', startSlide: 12 },
];

export const ALL_VIBEERP_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Trang bìa — VibeERP', theme: 'dark', component: VeSlide01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Phần mềm đóng gói chậm hơn nghiệp vụ', theme: 'light', component: VeSlide02Problem },
  { pageNumber: 3, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Tự dựng bằng Studio hoặc AI Agent (MCP)', theme: 'light', component: VeSlide03StudioAndMcp },
  { pageNumber: 4, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Dựng xong là có màn hình dùng ngay', theme: 'light', component: VeSlide04InstantScreens },
  { pageNumber: 5, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: '5 Mẫu sẵn · 5 phút có sản phẩm xem', theme: 'light', component: VeSlide05ReadyTemplates },
  { pageNumber: 6, section: 'architecture', sectionLabel: 'Kế toán VN', shortTitle: 'Ghi sổ 1 lần lưu · Lệch 1đ không ghi', theme: 'light', component: VeSlide06AtomicLedger },
  { pageNumber: 7, section: 'architecture', sectionLabel: 'Kế toán VN', shortTitle: 'Chế độ kế toán TT99 · TT133 · TT88', theme: 'light', component: VeSlide07AccountingRegimes },
  { pageNumber: 8, section: 'architecture', sectionLabel: 'Kế toán VN', shortTitle: 'B01 & B02 thẳng sổ cái · In kéo thả', theme: 'light', component: VeSlide08FinancialReports },
  { pageNumber: 9, section: 'security', sectionLabel: 'Phân quyền', shortTitle: 'Phân quyền sâu · Không chỉ ẩn màn hình', theme: 'light', component: VeSlide09RbacAudit },
  { pageNumber: 10, section: 'security', sectionLabel: 'AI & Hạ tầng', shortTitle: 'Trợ lý AI hỏi số liệu & nhập liệu', theme: 'light', component: VeSlide10DailyAiAssistant },
  { pageNumber: 11, section: 'demo', sectionLabel: 'AI & Hạ tầng', shortTitle: 'Triển khai Cloud & On-Premise', theme: 'light', component: VeSlide11Deployment },
  { pageNumber: 12, section: 'results', sectionLabel: 'Bảng giá', shortTitle: 'Bảng giá Cloud & On-Premise', theme: 'light', component: VeSlide12Pricing },
  { pageNumber: 13, section: 'results', sectionLabel: 'Lộ trình', shortTitle: 'Minh bạch 4 hạng mục chưa có', theme: 'light', component: VeSlide13HonestGaps },
  { pageNumber: 14, section: 'results', sectionLabel: 'Đề xuất Pilot', shortTitle: 'Đề xuất chạy thử 3 tháng dữ liệu thật', theme: 'dark', component: VeSlide14PilotProposal },
];

export { VIBEERP_BROCHURE_SLIDES, VIBEERP_BROCHURE_SECTIONS } from './VibeErpBrochureSlides';
export { VIBEERP_CATALOG_SLIDES, VIBEERP_CATALOG_SECTIONS } from './VibeErpCatalogSlides';
export { VIBEERP_PROPOSAL_SLIDES, VIBEERP_PROPOSAL_SECTIONS } from './VibeErpProposalSlides';
export { VIBEERP_DATASHEET_SLIDES, VIBEERP_DATASHEET_SECTIONS } from './VibeErpDatasheetSlides';
export { VIBEERP_WHITEPAPER_SLIDES, VIBEERP_WHITEPAPER_SECTIONS } from './VibeErpWhitepaperSlides';
