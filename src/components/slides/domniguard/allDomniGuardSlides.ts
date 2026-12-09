import { SlideDefinition } from '../allSlides';
import {
  DgSlide01Cover,
  DgSlide02ProblemContext,
  DgSlide03ExpectedOutcomes,
  DgSlide04SolutionSummary,
  DgSlide05LayeredArchitecture,
  DgSlide06FeatureMap,
} from './DomniGuardOverviewSlides';
import {
  DgSlide07AiGovernance,
  DgSlide08CoreModules,
  DgSlide09ZeroTrustEcosystem,
  DgSlide10SecurityCompliance,
  DgSlide11PracticeDivider,
} from './DomniGuardSecuritySlides';
import {
  DgSlide12SevenDayRollout,
  DgSlide13IncidentFlow,
  DgSlide14EcosystemPosition,
  DgSlide15MeasuredResults,
  DgSlide16Closing,
} from './DomniGuardPracticeSlides';

export const DOMNIGUARD_SECTIONS: { id: string; label: string; startSlide: number }[] = [
  { id: 'overview', label: 'Tổng quan', startSlide: 1 },
  { id: 'architecture', label: 'Kiến trúc', startSlide: 5 },
  { id: 'security', label: 'Bảo mật', startSlide: 9 },
  { id: 'demo', label: 'Thực chiến', startSlide: 11 },
  { id: 'results', label: 'Kết quả', startSlide: 15 },
];

export const ALL_DOMNIGUARD_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Trang bìa — DOmniGuard', theme: 'dark', component: DgSlide01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Bài toán & Bối cảnh Linux', theme: 'light', component: DgSlide02ProblemContext },
  { pageNumber: 3, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Kết quả kỳ vọng', theme: 'light', component: DgSlide03ExpectedOutcomes },
  { pageNumber: 4, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Tóm tắt Giải pháp', theme: 'light', component: DgSlide04SolutionSummary },
  { pageNumber: 5, section: 'architecture', sectionLabel: 'Kiến trúc', shortTitle: 'Kiến trúc Phân lớp 4 tầng', theme: 'light', component: DgSlide05LayeredArchitecture },
  { pageNumber: 6, section: 'architecture', sectionLabel: 'Kiến trúc', shortTitle: 'Bản đồ Chức năng Bảo vệ', theme: 'light', component: DgSlide06FeatureMap },
  { pageNumber: 7, section: 'architecture', sectionLabel: 'Kiến trúc', shortTitle: 'Kiểm soát AI — Policy & Guardrail', theme: 'light', component: DgSlide07AiGovernance },
  { pageNumber: 8, section: 'architecture', sectionLabel: 'Kiến trúc', shortTitle: '4 Phân hệ Chuyên sâu', theme: 'light', component: DgSlide08CoreModules },
  { pageNumber: 9, section: 'security', sectionLabel: 'Bảo mật', shortTitle: 'Kiến trúc An toàn Zero Trust', theme: 'dark', component: DgSlide09ZeroTrustEcosystem },
  { pageNumber: 10, section: 'security', sectionLabel: 'Bảo mật', shortTitle: 'Bảo Mật, Cô Lập & Tuân Thủ', theme: 'light', component: DgSlide10SecurityCompliance },
  { pageNumber: 11, section: 'demo', sectionLabel: 'Thực chiến', shortTitle: 'THỰC CHIẾN — Vận hành DOmniGuard', theme: 'dark', component: DgSlide11PracticeDivider },
  { pageNumber: 12, section: 'demo', sectionLabel: 'Thực chiến', shortTitle: 'Lộ trình 10 phút · 7 ngày', theme: 'light', component: DgSlide12SevenDayRollout },
  { pageNumber: 13, section: 'demo', sectionLabel: 'Thực chiến', shortTitle: 'Luồng AI MCP & Phê duyệt Sự cố', theme: 'light', component: DgSlide13IncidentFlow },
  { pageNumber: 14, section: 'demo', sectionLabel: 'Thực chiến', shortTitle: 'Vị trí Hệ sinh thái & So sánh', theme: 'light', component: DgSlide14EcosystemPosition },
  { pageNumber: 15, section: 'results', sectionLabel: 'Kết quả', shortTitle: 'Kết quả & Thông số Vận hành', theme: 'light', component: DgSlide15MeasuredResults },
  { pageNumber: 16, section: 'results', sectionLabel: 'Kết quả', shortTitle: 'Tổng kết & Bước tiếp theo', theme: 'dark', component: DgSlide16Closing },
];
