import React from 'react';
import {
  Slide01Cover,
  Slide02ProblemContext,
  Slide03ExpectedOutcomes,
  Slide04SolutionSummary,
  Slide05LayeredArchitecture,
  Slide06FeatureMap,
} from './OverviewSlides';
import {
  Slide07UserRoles,
  Slide08CoreModules,
  Slide09LinksafeZeroTrust,
  Slide10SecurityCompliance,
  Slide11DemoDivider,
} from './SecurityArchitectureSlides';
import {
  Slide12AiAssistant,
  Slide13MeetingHome,
  Slide14Autopilot,
  Slide15SessionControl,
  Slide16ElectronicVoting,
  Slide17Participants,
  Slide18AiTranscription,
  Slide19MultiMicRecording,
  Slide20SelfLearningAi,
  Slide21WatermarkReport,
  Slide22TasksFromMinutes,
  Slide23DocumentVault,
  Slide24AuditTrail,
  Slide25ProjectorControl,
  Slide26MeetingChat,
  Slide27MeetingSetup,
} from './DemoSlides';
import { Slide28MeasuredResults, Slide29Closing } from './ClosingSlides';

export type SlideSectionId = 'overview' | 'architecture' | 'security' | 'demo' | 'results';

export interface SlideDefinition {
  pageNumber: number;
  section: SlideSectionId;
  sectionLabel: string;
  shortTitle: string;
  theme: 'dark' | 'light';
  component: React.ComponentType;
}

export const SLIDE_SECTIONS: { id: SlideSectionId; label: string; startSlide: number }[] = [
  { id: 'overview', label: 'Tổng quan', startSlide: 1 },
  { id: 'architecture', label: 'Kiến trúc', startSlide: 5 },
  { id: 'security', label: 'Bảo mật', startSlide: 9 },
  { id: 'demo', label: 'Demo 16 màn hình', startSlide: 11 },
  { id: 'results', label: 'Kết quả', startSlide: 28 },
];

export const ALL_SLIDES: SlideDefinition[] = [
  { pageNumber: 1, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Trang bìa — LANCS PMS', theme: 'dark', component: Slide01Cover },
  { pageNumber: 2, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Bài toán & Bối cảnh', theme: 'light', component: Slide02ProblemContext },
  { pageNumber: 3, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Kết quả kỳ vọng', theme: 'light', component: Slide03ExpectedOutcomes },
  { pageNumber: 4, section: 'overview', sectionLabel: 'Tổng quan', shortTitle: 'Tóm tắt Giải pháp', theme: 'light', component: Slide04SolutionSummary },
  { pageNumber: 5, section: 'architecture', sectionLabel: 'Kiến trúc', shortTitle: 'Kiến trúc Giải pháp Phân lớp', theme: 'light', component: Slide05LayeredArchitecture },
  { pageNumber: 6, section: 'architecture', sectionLabel: 'Kiến trúc', shortTitle: 'Bản đồ Chức năng Vòng đời', theme: 'light', component: Slide06FeatureMap },
  { pageNumber: 7, section: 'architecture', sectionLabel: 'Kiến trúc', shortTitle: 'Phân vai RBAC + ABAC', theme: 'light', component: Slide07UserRoles },
  { pageNumber: 8, section: 'architecture', sectionLabel: 'Kiến trúc', shortTitle: 'Chi tiết Phân hệ Trọng tâm', theme: 'light', component: Slide08CoreModules },
  { pageNumber: 9, section: 'security', sectionLabel: 'Bảo mật', shortTitle: 'Hệ sinh thái LINKSAFE Zero Trust', theme: 'dark', component: Slide09LinksafeZeroTrust },
  { pageNumber: 10, section: 'security', sectionLabel: 'Bảo mật', shortTitle: 'Bảo Mật và Tuân Thủ', theme: 'light', component: Slide10SecurityCompliance },
  { pageNumber: 11, section: 'demo', sectionLabel: 'Demo', shortTitle: 'DEMO — Hệ thống LANCS PMS', theme: 'dark', component: Slide11DemoDivider },
  { pageNumber: 12, section: 'demo', sectionLabel: 'Demo', shortTitle: 'Trợ lý AI Tạo Cuộc họp', theme: 'light', component: Slide12AiAssistant },
  { pageNumber: 13, section: 'demo', sectionLabel: 'Demo', shortTitle: 'Trang chủ Cuộc họp', theme: 'light', component: Slide13MeetingHome },
  { pageNumber: 14, section: 'demo', sectionLabel: 'Demo', shortTitle: 'Chế độ Tự động (Autopilot)', theme: 'light', component: Slide14Autopilot },
  { pageNumber: 15, section: 'demo', sectionLabel: 'Demo', shortTitle: 'Điều hành Phiên họp', theme: 'light', component: Slide15SessionControl },
  { pageNumber: 16, section: 'demo', sectionLabel: 'Demo', shortTitle: 'Biểu quyết Điện tử', theme: 'light', component: Slide16ElectronicVoting },
  { pageNumber: 17, section: 'demo', sectionLabel: 'Demo', shortTitle: 'Quản lý Đại biểu & Điểm danh', theme: 'light', component: Slide17Participants },
  { pageNumber: 18, section: 'demo', sectionLabel: 'Demo', shortTitle: 'AI Bóc băng & Sinh Biên bản', theme: 'light', component: Slide18AiTranscription },
  { pageNumber: 19, section: 'demo', sectionLabel: 'Demo', shortTitle: 'Ghi âm phòng họp đa micro', theme: 'light', component: Slide19MultiMicRecording },
  { pageNumber: 20, section: 'demo', sectionLabel: 'Demo', shortTitle: 'AI tự học cải thiện bóc băng', theme: 'light', component: Slide20SelfLearningAi },
  { pageNumber: 21, section: 'demo', sectionLabel: 'Demo', shortTitle: 'Báo cáo truy cập (Watermark)', theme: 'light', component: Slide21WatermarkReport },
  { pageNumber: 22, section: 'demo', sectionLabel: 'Demo', shortTitle: 'Công việc từ Biên bản', theme: 'light', component: Slide22TasksFromMinutes },
  { pageNumber: 23, section: 'demo', sectionLabel: 'Demo', shortTitle: 'Kho Tài liệu Nội bộ', theme: 'light', component: Slide23DocumentVault },
  { pageNumber: 24, section: 'demo', sectionLabel: 'Demo', shortTitle: 'Audit Trail Bất biến', theme: 'light', component: Slide24AuditTrail },
  { pageNumber: 25, section: 'demo', sectionLabel: 'Demo', shortTitle: 'Trình chiếu & Máy chiếu', theme: 'light', component: Slide25ProjectorControl },
  { pageNumber: 26, section: 'demo', sectionLabel: 'Demo', shortTitle: 'Chat Phòng họp Mã hóa', theme: 'light', component: Slide26MeetingChat },
  { pageNumber: 27, section: 'demo', sectionLabel: 'Demo', shortTitle: 'Thiết lập Cuộc họp', theme: 'light', component: Slide27MeetingSetup },
  { pageNumber: 28, section: 'results', sectionLabel: 'Kết quả', shortTitle: 'Kết quả Đo được', theme: 'light', component: Slide28MeasuredResults },
  { pageNumber: 29, section: 'results', sectionLabel: 'Kết quả', shortTitle: 'Tổng kết & Bước tiếp theo', theme: 'dark', component: Slide29Closing },
];
