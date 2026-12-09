import { SlideDefinition } from '../allSlides';
import {
  VeSlide01Cover,
  VeSlide02Problem,
  VeSlide03JsonMetadata,
  VeSlide04SchemaInheritance,
  VeSlide05SystemScale,
} from './VibeErpOverviewSlides';
import {
  VeSlide06AtomicLedger,
  VeSlide07AccountingRegimes,
  VeSlide08FinancialReports,
  VeSlide09RbacAudit,
  VeSlide10ModularVnAccounting,
} from './VibeErpAccountingSlides';
import {
  VeSlide11PermissionAwareAi,
  VeSlide12Deployment,
  VeSlide13Pricing,
  VeSlide14HonestGaps,
  VeSlide15PilotProposal,
} from './VibeErpPlatformSlides';

export const VIBEERP_SECTIONS: { id: string; label: string; startSlide: number }[] = [
  { id: 'overview', label: 'Tổng quan', startSlide: 1 },
  { id: 'accounting', label: 'Kế toán VN', startSlide: 6 },
  { id: 'platform', label: 'AI & Hạ tầng', startSlide: 11 },
  { id: 'pricing', label: 'Bảng giá & Pilot', startSlide: 13 },
];

export const ALL_VIBEERP_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Trang bìa — VibeERP', theme: 'dark', component: VeSlide01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Phần mềm đóng gói chậm hơn nghiệp vụ', theme: 'light', component: VeSlide02Problem },
  { pageNumber: 3, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Khai báo JSON tự dựng bảng & màn hình', theme: 'light', component: VeSlide03JsonMetadata },
  { pageNumber: 4, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Kế thừa Schema hướng đối tượng', theme: 'light', component: VeSlide04SchemaInheritance },
  { pageNumber: 5, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: '5 Phân hệ · 87 Đối tượng · 28 Báo cáo', theme: 'light', component: VeSlide05SystemScale },
  { pageNumber: 6, section: 'architecture', sectionLabel: 'Kế toán VN', shortTitle: 'Ghi sổ nguyên tử · Lệch 1đ không lưu', theme: 'light', component: VeSlide06AtomicLedger },
  { pageNumber: 7, section: 'architecture', sectionLabel: 'Kế toán VN', shortTitle: 'Chế độ kế toán TT99 · TT133 · TT88', theme: 'light', component: VeSlide07AccountingRegimes },
  { pageNumber: 8, section: 'architecture', sectionLabel: 'Kế toán VN', shortTitle: 'B01 & B02 tính thẳng từ sổ cái', theme: 'light', component: VeSlide08FinancialReports },
  { pageNumber: 9, section: 'security', sectionLabel: 'Phân quyền', shortTitle: 'Phân quyền 5 lớp & Khóa sổ kỳ', theme: 'light', component: VeSlide09RbacAudit },
  { pageNumber: 10, section: 'architecture', sectionLabel: 'Kế toán VN', shortTitle: 'Module kế toán VN không sửa lõi', theme: 'light', component: VeSlide10ModularVnAccounting },
  { pageNumber: 11, section: 'security', sectionLabel: 'AI & Hạ tầng', shortTitle: 'Trợ lý AI đúng quyền dữ liệu', theme: 'light', component: VeSlide11PermissionAwareAi },
  { pageNumber: 12, section: 'demo', sectionLabel: 'AI & Hạ tầng', shortTitle: 'Triển khai Cloud & On-Premise', theme: 'light', component: VeSlide12Deployment },
  { pageNumber: 13, section: 'results', sectionLabel: 'Bảng giá', shortTitle: 'Bảng giá Cloud & On-Premise', theme: 'light', component: VeSlide13Pricing },
  { pageNumber: 14, section: 'results', sectionLabel: 'Lộ trình', shortTitle: 'Minh bạch 4 hạng mục chưa có', theme: 'light', component: VeSlide14HonestGaps },
  { pageNumber: 15, section: 'results', sectionLabel: 'Đề xuất Pilot', shortTitle: 'Đề xuất chạy thử 3 tháng dữ liệu thật', theme: 'dark', component: VeSlide15PilotProposal },
];
