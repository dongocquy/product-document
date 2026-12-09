import React from 'react';
import { ALL_SLIDES, SLIDE_SECTIONS, SlideDefinition } from '../components/slides/allSlides';
import {
  ALL_DOMNIGUARD_SLIDES,
  DOMNIGUARD_SECTIONS,
} from '../components/slides/domniguard/allDomniGuardSlides';
import {
  ALL_VIBEERP_SLIDES,
  VIBEERP_SECTIONS,
} from '../components/slides/vibeerp/allVibeErpSlides';

export interface DocumentSectionLink {
  id: string;
  label: string;
  startSlide: number;
}

export interface DocumentItem {
  slug: string;
  shortName: string;
  publisher: string;
  publisherShort: string;
  route: string;
  title: string;
  category: string;
  description: string;
  pageCount: number;
  aspectRatio: string;
  updatedLabel: string;
  pdfFileName: string;
  singlePagePrefix: string;
  coverComponent: React.ComponentType;
  slides: SlideDefinition[];
  sections: DocumentSectionLink[];
}

/**
 * Central registry of independent product documents.
 * Each entry renders as a card on the Index page (/) and maps to its own isolated /docs/:slug route.
 */
export const DOCUMENTS: DocumentItem[] = [
  {
    slug: 'lancs-pms',
    shortName: 'LANCS PMS',
    publisher: 'Công ty CP Công nghệ mạng Lancs Việt Nam',
    publisherShort: 'LANCS Networks',
    route: '/docs/lancs-pms',
    title: 'LANCS PMS — Giải pháp Hệ thống Phòng họp Không giấy',
    category: 'Tài liệu Giải pháp Kỹ thuật',
    description:
      'Hệ thống phòng họp không giấy vận hành 100% nội bộ (On-Premise / Air-Gapped): quản trị vòng đời cuộc họp, AI bóc băng tiếng Việt, biểu quyết điện tử, watermark truy vết và tích hợp bảo mật Zero Trust LINKSAFE.',
    pageCount: ALL_SLIDES.length,
    aspectRatio: '16:9',
    updatedLabel: 'On-Premise · Air-Gapped',
    pdfFileName: 'LANCS_PMS_Tai_lieu_Giai_phap_Ky_thuat.pdf',
    singlePagePrefix: 'LANCS_PMS_Trang',
    coverComponent: ALL_SLIDES[0].component,
    slides: ALL_SLIDES,
    sections: SLIDE_SECTIONS,
  },
  {
    slug: 'domniguard',
    shortName: 'DOmniGuard',
    publisher: 'Công ty TNHH Công nghệ DSOFT',
    publisherShort: 'DSOFT',
    route: '/docs/domniguard',
    title: 'DOmniGuard — Giải pháp Bảo vệ & Điều hành An toàn Máy chủ Linux',
    category: 'Tài liệu Giải pháp Kỹ thuật',
    description:
      'Giải pháp bảo vệ máy chủ Linux gói gọn trong 1 file Go tĩnh (≤ 256 MB RAM): 48 MCP tool cho AI điều tra qua 5 lớp kiểm soát, Fleet Hub mTLS không mở cổng inbound, miễn dịch bầy đàn, Hosting/Container Guard và CVE vá ảo.',
    pageCount: ALL_DOMNIGUARD_SLIDES.length,
    aspectRatio: '16:9',
    updatedLabel: 'Go Static Binary · MCP AI',
    pdfFileName: 'DOmniGuard_Tai_lieu_Giai_phap_Ky_thuat.pdf',
    singlePagePrefix: 'DOmniGuard_Trang',
    coverComponent: ALL_DOMNIGUARD_SLIDES[0].component,
    slides: ALL_DOMNIGUARD_SLIDES,
    sections: DOMNIGUARD_SECTIONS,
  },
  {
    slug: 'vibeerp',
    shortName: 'VibeERP',
    publisher: 'VibeERP',
    publisherShort: 'VibeERP',
    route: '/docs/vibeerp',
    title: 'VibeERP — Phần mềm Quản trị Doanh nghiệp Dựng theo Quy trình Riêng',
    category: 'Bộ slide Giới thiệu Sản phẩm',
    description:
      'Tự dựng đối tượng bằng Studio web hoặc AI Agent qua MCP (Claude Code, Cursor, Antigravity), 5 mẫu sẵn dùng sau 5 phút, kế toán Việt Nam TT99/TT133/TT88, phân quyền sâu, trợ lý AI theo khóa cá nhân và tùy chọn Cloud / On-Premise.',
    pageCount: ALL_VIBEERP_SLIDES.length,
    aspectRatio: '16:9',
    updatedLabel: 'Studio & MCP AI · Cloud & On-Premise',
    pdfFileName: 'VibeERP_Bo_slide_Gioi_thieu_San_pham.pdf',
    singlePagePrefix: 'VibeERP_Trang',
    coverComponent: ALL_VIBEERP_SLIDES[0].component,
    slides: ALL_VIBEERP_SLIDES,
    sections: VIBEERP_SECTIONS,
  },
];

export function getDocumentBySlug(slug?: string): DocumentItem | undefined {
  if (!slug) return undefined;
  return DOCUMENTS.find((d) => d.slug === slug);
}
