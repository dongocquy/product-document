import React from 'react';
import { SlideDefinition } from '../components/slides/allSlides';
import {
  ALL_DOMNIGUARD_SLIDES,
  DOMNIGUARD_SECTIONS,
  DOMNIGUARD_BROCHURE_SECTIONS,
  DOMNIGUARD_BROCHURE_SLIDES,
  DOMNIGUARD_CATALOG_SECTIONS,
  DOMNIGUARD_CATALOG_SLIDES,
  DOMNIGUARD_PROPOSAL_SECTIONS,
  DOMNIGUARD_PROPOSAL_SLIDES,
  DOMNIGUARD_DATASHEET_SECTIONS,
  DOMNIGUARD_DATASHEET_SLIDES,
  DOMNIGUARD_WHITEPAPER_SECTIONS,
  DOMNIGUARD_WHITEPAPER_SLIDES,
} from '../components/slides/domniguard/allDomniGuardSlides';
import {
  ALL_VIBEERP_SLIDES,
  VIBEERP_SECTIONS,
  VIBEERP_BROCHURE_SECTIONS,
  VIBEERP_BROCHURE_SLIDES,
  VIBEERP_CATALOG_SECTIONS,
  VIBEERP_CATALOG_SLIDES,
  VIBEERP_PROPOSAL_SECTIONS,
  VIBEERP_PROPOSAL_SLIDES,
  VIBEERP_DATASHEET_SECTIONS,
  VIBEERP_DATASHEET_SLIDES,
  VIBEERP_WHITEPAPER_SECTIONS,
  VIBEERP_WHITEPAPER_SLIDES,
} from '../components/slides/vibeerp/allVibeErpSlides';
import {
  ALL_ALOGOLF_SLIDES,
  ALOGOLF_SECTIONS,
  ALOGOLF_BROCHURE_SLIDES,
  ALOGOLF_BROCHURE_SECTIONS,
  ALOGOLF_CATALOG_SLIDES,
  ALOGOLF_CATALOG_SECTIONS,
  ALOGOLF_PROPOSAL_SLIDES,
  ALOGOLF_PROPOSAL_SECTIONS,
  ALOGOLF_DATASHEET_SLIDES,
  ALOGOLF_DATASHEET_SECTIONS,
  ALOGOLF_WHITEPAPER_SLIDES,
  ALOGOLF_WHITEPAPER_SECTIONS,
} from '../components/slides/alogolf/allAloGolfSlides';

export interface DocumentSectionLink {
  id: string;
  label: string;
  startSlide: number;
}

export interface DocumentItem {
  slug: string;
  productSlug: string;
  docTypeLabel: string;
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

export interface ProductGroup {
  productSlug: string;
  name: string;
  publisher: string;
  publisherShort: string;
  tagline: string;
  description: string;
  coverComponent: React.ComponentType;
  documents: DocumentItem[];
}

/**
 * Multi-document product catalog.
 * Each product card on IndexPage groups its independent document types,
 * and every document maps to its own dedicated /docs/:slug route.
 */
export const PRODUCTS: ProductGroup[] = [
  {
    productSlug: 'domniguard',
    name: 'DOmniGuard',
    publisher: 'Công ty TNHH Công nghệ DSoft',
    publisherShort: 'DSoft',
    tagline: 'Daemon Bảo mật Máy chủ Linux · Kiểm soát AI (v0.15.1)',
    description:
      '1 binary Go tĩnh (~17 MB · 256 MB RAM), 48 công cụ MCP, 29 rule MITRE + Sigma, 26 tiêu chí CIS L1, Hosting/Container Guard và Fleet Hub mTLS.',
    coverComponent: ALL_DOMNIGUARD_SLIDES[0].component,
    documents: [
      {
        slug: 'domniguard',
        productSlug: 'domniguard',
        docTypeLabel: 'Product Deck',
        shortName: 'DOmniGuard · Product Deck',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/domniguard',
        title: 'DOmniGuard — Bộ slide Giới thiệu Sản phẩm (Product Deck v0.15.1)',
        category: 'Product Deck',
        description:
          '14 slide trình bày đội hạ tầng và bảo mật: telemetry tại chỗ, triage tất định, 3 tầng kiểm soát, 48 MCP tools, Fleet mTLS, Hosting/Container Guard và chạy thử 2 tuần.',
        pageCount: ALL_DOMNIGUARD_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Product Deck · 14 trang',
        pdfFileName: 'DOmniGuard_01_Product_Deck.pdf',
        singlePagePrefix: 'DOmniGuard_Deck_Trang',
        coverComponent: ALL_DOMNIGUARD_SLIDES[0].component,
        slides: ALL_DOMNIGUARD_SLIDES,
        sections: DOMNIGUARD_SECTIONS,
      },
      {
        slug: 'domniguard-brochure',
        productSlug: 'domniguard',
        docTypeLabel: 'Brochure',
        shortName: 'DOmniGuard · Brochure',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/domniguard-brochure',
        title: 'DOmniGuard — Product Brochure (Tài liệu giới thiệu tóm tắt v0.15.1)',
        category: 'Product Brochure',
        description:
          '6 nhóm năng lực cốt lõi, 8 con số kiểm chứng từ mã nguồn, phạm vi phù hợp/không phù hợp và triển khai 2 dòng lệnh.',
        pageCount: DOMNIGUARD_BROCHURE_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Brochure · 5 trang',
        pdfFileName: 'DOmniGuard_02_Product_Brochure.pdf',
        singlePagePrefix: 'DOmniGuard_Brochure_Trang',
        coverComponent: DOMNIGUARD_BROCHURE_SLIDES[0].component,
        slides: DOMNIGUARD_BROCHURE_SLIDES,
        sections: DOMNIGUARD_BROCHURE_SECTIONS,
      },
      {
        slug: 'domniguard-catalog',
        productSlug: 'domniguard',
        docTypeLabel: 'Catalog',
        shortName: 'DOmniGuard · Catalog',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/domniguard-catalog',
        title: 'DOmniGuard — Danh mục Năng lực Sản phẩm (Product Catalog v0.15.1)',
        category: 'Product Catalog',
        description:
          'Chi tiết 10 nhóm năng lực, 8 nguồn telemetry, 29 rule MITRE + Sigma, 20 công cụ hành động & hoàn tác, 48 MCP tools, Fleet Hub, CLI và SBOM/cosign.',
        pageCount: DOMNIGUARD_CATALOG_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Catalog · 10 trang',
        pdfFileName: 'DOmniGuard_03_Product_Catalog.pdf',
        singlePagePrefix: 'DOmniGuard_Catalog_Trang',
        coverComponent: DOMNIGUARD_CATALOG_SLIDES[0].component,
        slides: DOMNIGUARD_CATALOG_SLIDES,
        sections: DOMNIGUARD_CATALOG_SECTIONS,
      },
      {
        slug: 'domniguard-proposal',
        productSlug: 'domniguard',
        docTypeLabel: 'Proposal',
        shortName: 'DOmniGuard · Proposal',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/domniguard-proposal',
        title: 'DOmniGuard — Đề xuất Triển khai (Solution Proposal)',
        category: 'Solution Proposal',
        description:
          'Bối cảnh & 4 KPI chạy thử, phạm vi trong/ngoài, kiến trúc Fleet mTLS, lộ trình 5 giai đoạn có điểm dừng đo false positive, 32 tiêu chí nghiệm thu và RACI.',
        pageCount: DOMNIGUARD_PROPOSAL_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Proposal · 10 trang',
        pdfFileName: 'DOmniGuard_04_Solution_Proposal.pdf',
        singlePagePrefix: 'DOmniGuard_Proposal_Trang',
        coverComponent: DOMNIGUARD_PROPOSAL_SLIDES[0].component,
        slides: DOMNIGUARD_PROPOSAL_SLIDES,
        sections: DOMNIGUARD_PROPOSAL_SECTIONS,
      },
      {
        slug: 'domniguard-datasheet',
        productSlug: 'domniguard',
        docTypeLabel: 'Datasheet',
        shortName: 'DOmniGuard · Datasheet',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/domniguard-datasheet',
        title: 'DOmniGuard — Bảng Thông số Kỹ thuật (Product Datasheet v0.15.1)',
        category: 'Product Datasheet',
        description:
          'Thông số Go 1.27 (~17 MB CGO=0), nền tảng Linux & 5 firewall, tài nguyên & SQLite WAL, MCP/Webhook/Syslog/Fleet, 20 actions, 6 lớp bảo mật và 10 giới hạn.',
        pageCount: DOMNIGUARD_DATASHEET_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Datasheet · 10 trang',
        pdfFileName: 'DOmniGuard_05_Product_Datasheet.pdf',
        singlePagePrefix: 'DOmniGuard_Datasheet_Trang',
        coverComponent: DOMNIGUARD_DATASHEET_SLIDES[0].component,
        slides: DOMNIGUARD_DATASHEET_SLIDES,
        sections: DOMNIGUARD_DATASHEET_SECTIONS,
      },
      {
        slug: 'domniguard-whitepaper',
        productSlug: 'domniguard',
        docTypeLabel: 'Whitepaper',
        shortName: 'DOmniGuard · Whitepaper',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/domniguard-whitepaper',
        title: 'DOmniGuard — Whitepaper: Bảo vệ máy chủ Linux trong thời đại AI agent (v0.15.1)',
        category: 'Whitepaper',
        description:
          'Phân tích kiến trúc quyết định tất định vs LLM diễn giải, kinh tế context AI (10 sự kiện ≤ 3.000 byte), so sánh 8 giải pháp, số liệu đếm từ code và 3 phép đo ưu tiên.',
        pageCount: DOMNIGUARD_WHITEPAPER_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Whitepaper · 10 trang',
        pdfFileName: 'DOmniGuard_06_Whitepaper.pdf',
        singlePagePrefix: 'DOmniGuard_Whitepaper_Trang',
        coverComponent: DOMNIGUARD_WHITEPAPER_SLIDES[0].component,
        slides: DOMNIGUARD_WHITEPAPER_SLIDES,
        sections: DOMNIGUARD_WHITEPAPER_SECTIONS,
      },
    ],
  },
  {
    productSlug: 'vibeerp',
    name: 'VibeERP',
    publisher: 'Công ty TNHH Công nghệ DSoft',
    publisherShort: 'DSoft',
    tagline: 'Phần mềm Quản trị Dựng theo Quy trình Riêng',
    description:
      '87 đối tượng & 28 báo cáo trên nền metadata, Studio & MCP AI, 5 template khởi tạo, kế toán VN (TT99/133/88/200) và Cloud / On-Premise.',
    coverComponent: ALL_VIBEERP_SLIDES[0].component,
    documents: [
      {
        slug: 'vibeerp',
        productSlug: 'vibeerp',
        docTypeLabel: 'Product Deck',
        shortName: 'VibeERP · Product Deck',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/vibeerp',
        title: 'VibeERP — Bộ slide Giới thiệu Sản phẩm (Product Deck)',
        category: 'Product Deck',
        description:
          '14 slide trình bày khách hàng doanh nghiệp: Studio & MCP AI, 5 mẫu sẵn dùng, kế toán Việt Nam, phân quyền 4 lớp, bảng giá và chạy thử 3 tháng.',
        pageCount: ALL_VIBEERP_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Product Deck · 14 trang',
        pdfFileName: 'VibeERP_01_Product_Deck.pdf',
        singlePagePrefix: 'VibeERP_Deck_Trang',
        coverComponent: ALL_VIBEERP_SLIDES[0].component,
        slides: ALL_VIBEERP_SLIDES,
        sections: VIBEERP_SECTIONS,
      },
      {
        slug: 'vibeerp-brochure',
        productSlug: 'vibeerp',
        docTypeLabel: 'Brochure',
        shortName: 'VibeERP · Brochure',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/vibeerp-brochure',
        title: 'VibeERP — Product Brochure (Tài liệu giới thiệu tóm tắt)',
        category: 'Product Brochure',
        description:
          '3 việc làm được ngay tuần đầu (Studio, MCP AI, 5 template), 8 năng lực bản giao, bảng giá 6 gói Cloud/On-Premise và thông tin đăng ký dùng thử.',
        pageCount: VIBEERP_BROCHURE_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Brochure · 5 trang',
        pdfFileName: 'VibeERP_02_Product_Brochure.pdf',
        singlePagePrefix: 'VibeERP_Brochure_Trang',
        coverComponent: VIBEERP_BROCHURE_SLIDES[0].component,
        slides: VIBEERP_BROCHURE_SLIDES,
        sections: VIBEERP_BROCHURE_SECTIONS,
      },
      {
        slug: 'vibeerp-catalog',
        productSlug: 'vibeerp',
        docTypeLabel: 'Catalog',
        shortName: 'VibeERP · Catalog',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/vibeerp-catalog',
        title: 'VibeERP — Danh mục Sản phẩm & Module (Product Catalog)',
        category: 'Product Catalog',
        description:
          'Chi tiết Platform & ERP Runtime, 5 template khởi tạo (87 đối tượng & 28 báo cáo), 9 năng lực lõi metadata, quản trị license và 4 mục ngoài phạm vi.',
        pageCount: VIBEERP_CATALOG_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Catalog · 8 trang',
        pdfFileName: 'VibeERP_03_Product_Catalog.pdf',
        singlePagePrefix: 'VibeERP_Catalog_Trang',
        coverComponent: VIBEERP_CATALOG_SLIDES[0].component,
        slides: VIBEERP_CATALOG_SLIDES,
        sections: VIBEERP_CATALOG_SECTIONS,
      },
      {
        slug: 'vibeerp-proposal',
        productSlug: 'vibeerp',
        docTypeLabel: 'Proposal',
        shortName: 'VibeERP · Proposal',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/vibeerp-proposal',
        title: 'VibeERP — Đề xuất Giải pháp Triển khai (Solution Proposal)',
        category: 'Solution Proposal',
        description:
          'Khảo sát bối cảnh, phạm vi 3 gói A/B/C, kiến trúc Cloud & On-Premise, kế hoạch 12 tuần, chi phí license & dịch vụ, SLA, 5 tiêu chí nghiệm thu và rủi ro.',
        pageCount: VIBEERP_PROPOSAL_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Proposal · 10 trang',
        pdfFileName: 'VibeERP_04_Solution_Proposal.pdf',
        singlePagePrefix: 'VibeERP_Proposal_Trang',
        coverComponent: VIBEERP_PROPOSAL_SLIDES[0].component,
        slides: VIBEERP_PROPOSAL_SLIDES,
        sections: VIBEERP_PROPOSAL_SECTIONS,
      },
      {
        slug: 'vibeerp-datasheet',
        productSlug: 'vibeerp',
        docTypeLabel: 'Datasheet',
        shortName: 'VibeERP · Datasheet',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/vibeerp-datasheet',
        title: 'VibeERP — Bảng Thông số Kỹ thuật (Product Datasheet v1.0)',
        category: 'Product Datasheet',
        description:
          'Stack Go 1.26.4 / React 18 / PostgreSQL 16, 9 thành phần hệ thống, hạ tầng Cloud/On-Prem, REST /api/v1 & MCP, bảo mật, sao lưu R2 và 7 giới hạn đã biết.',
        pageCount: VIBEERP_DATASHEET_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Datasheet · 10 trang',
        pdfFileName: 'VibeERP_05_Product_Datasheet.pdf',
        singlePagePrefix: 'VibeERP_Datasheet_Trang',
        coverComponent: VIBEERP_DATASHEET_SLIDES[0].component,
        slides: VIBEERP_DATASHEET_SLIDES,
        sections: VIBEERP_DATASHEET_SECTIONS,
      },
      {
        slug: 'vibeerp-whitepaper',
        productSlug: 'vibeerp',
        docTypeLabel: 'Whitepaper',
        shortName: 'VibeERP · Whitepaper',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/vibeerp-whitepaper',
        title: 'VibeERP — Sách trắng: Phần mềm quản trị nên theo kịp ai? (Whitepaper v1.0)',
        category: 'Whitepaper',
        description:
          'Phân tích cách tiếp cận metadata cho doanh nghiệp Việt Nam 2026–2028: nhịp đổi vs phát hành, kế toán TT99/133/88, AI MCP, 4 KPI sau 12 tuần và 4 rủi ro.',
        pageCount: VIBEERP_WHITEPAPER_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Whitepaper · 10 trang',
        pdfFileName: 'VibeERP_06_Whitepaper.pdf',
        singlePagePrefix: 'VibeERP_Whitepaper_Trang',
        coverComponent: VIBEERP_WHITEPAPER_SLIDES[0].component,
        slides: VIBEERP_WHITEPAPER_SLIDES,
        sections: VIBEERP_WHITEPAPER_SECTIONS,
      },
    ],
  },
  {
    productSlug: 'alogolf',
    name: 'AloGolf',
    publisher: 'Công ty TNHH Công nghệ DSoft',
    publisherShort: 'DSoft',
    tagline: 'Hệ thống Điều hành Sân Golf Toàn diện',
    description:
      'Đặt tee time, Zalo OA riêng, Kiosk Bag Tag, bảng nhịp chơi GPS thời gian thực, App Caddie, POS/VAT/PayOS/SePay, hội viên và 46 phân hệ.',
    coverComponent: ALL_ALOGOLF_SLIDES[0].component,
    documents: [
      {
        slug: 'alogolf',
        productSlug: 'alogolf',
        docTypeLabel: 'Product Deck',
        shortName: 'AloGolf · Product Deck',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/alogolf',
        title: 'AloGolf — Bộ slide Giới thiệu Sản phẩm (Product Deck)',
        category: 'Product Deck',
        description:
          '15 slide giới thiệu trực tiếp cho chủ sân và ban điều hành: 4 chặng vận hành, Zalo OA, Kiosk, nhịp chơi GPS, POS/Hội viên và đề xuất chạy thử 1 tháng.',
        pageCount: ALL_ALOGOLF_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Product Deck · 15 trang',
        pdfFileName: 'AloGolf_01_Product_Deck.pdf',
        singlePagePrefix: 'AloGolf_Deck_Trang',
        coverComponent: ALL_ALOGOLF_SLIDES[0].component,
        slides: ALL_ALOGOLF_SLIDES,
        sections: ALOGOLF_SECTIONS,
      },
      {
        slug: 'alogolf-brochure',
        productSlug: 'alogolf',
        docTypeLabel: 'Brochure',
        shortName: 'AloGolf · Brochure',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/alogolf-brochure',
        title: 'AloGolf — Product Brochure (Tài liệu giới thiệu tóm tắt)',
        category: 'Product Brochure',
        description:
          'Tóm tắt 4 việc giảm tải rõ nhất, 10 năng lực có trong bản giao, 4 điều kiện hạ tầng để chạy và 3 thông tin chuẩn bị khi liên hệ báo giá.',
        pageCount: ALOGOLF_BROCHURE_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Brochure · 5 trang',
        pdfFileName: 'AloGolf_02_Product_Brochure.pdf',
        singlePagePrefix: 'AloGolf_Brochure_Trang',
        coverComponent: ALOGOLF_BROCHURE_SLIDES[0].component,
        slides: ALOGOLF_BROCHURE_SLIDES,
        sections: ALOGOLF_BROCHURE_SECTIONS,
      },
      {
        slug: 'alogolf-catalog',
        productSlug: 'alogolf',
        docTypeLabel: 'Catalog',
        shortName: 'AloGolf · Catalog',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/alogolf-catalog',
        title: 'AloGolf — Danh mục 46 Phân hệ & 5 Bề mặt (Product Catalog)',
        category: 'Product Catalog',
        description:
          'Chi tiết 5 bề mặt người dùng, trọn bộ 46 module chia theo 8 nhóm quyền, cơ chế nhịp chơi 6 trạng thái, bấm giờ cú đánh và 6 hệ thống tích hợp.',
        pageCount: ALOGOLF_CATALOG_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Catalog · 8 trang',
        pdfFileName: 'AloGolf_03_Product_Catalog.pdf',
        singlePagePrefix: 'AloGolf_Catalog_Trang',
        coverComponent: ALOGOLF_CATALOG_SLIDES[0].component,
        slides: ALOGOLF_CATALOG_SLIDES,
        sections: ALOGOLF_CATALOG_SECTIONS,
      },
      {
        slug: 'alogolf-proposal',
        productSlug: 'alogolf',
        docTypeLabel: 'Proposal',
        shortName: 'AloGolf · Proposal',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/alogolf-proposal',
        title: 'AloGolf — Đề xuất Giải pháp Triển khai (Solution Proposal)',
        category: 'Solution Proposal',
        description:
          'Phạm vi 4 giai đoạn, kiến trúc Docker Swarm, kế hoạch triển khai 10 tuần, cấu trúc chi phí 3 khoản, mức SLA đề xuất, 6 tiêu chí nghiệm thu và 5 rủi ro.',
        pageCount: ALOGOLF_PROPOSAL_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Proposal · 10 trang',
        pdfFileName: 'AloGolf_04_Solution_Proposal.pdf',
        singlePagePrefix: 'AloGolf_Proposal_Trang',
        coverComponent: ALOGOLF_PROPOSAL_SLIDES[0].component,
        slides: ALOGOLF_PROPOSAL_SLIDES,
        sections: ALOGOLF_PROPOSAL_SECTIONS,
      },
      {
        slug: 'alogolf-datasheet',
        productSlug: 'alogolf',
        docTypeLabel: 'Datasheet',
        shortName: 'AloGolf · Datasheet',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/alogolf-datasheet',
        title: 'AloGolf — Bảng Thông số Kỹ thuật (Product Datasheet v1.0)',
        category: 'Product Datasheet',
        description:
          'Tech stack NestJS 11 / Next.js 16 / Go / PostgreSQL (98 models, 71 enums), 12 cổng dịch vụ, 81 controllers/444 routes, Pace Pipeline, CASL/Swarm & 8 giới hạn đã biết.',
        pageCount: ALOGOLF_DATASHEET_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Datasheet · 10 trang',
        pdfFileName: 'AloGolf_05_Product_Datasheet.pdf',
        singlePagePrefix: 'AloGolf_Datasheet_Trang',
        coverComponent: ALOGOLF_DATASHEET_SLIDES[0].component,
        slides: ALOGOLF_DATASHEET_SLIDES,
        sections: ALOGOLF_DATASHEET_SECTIONS,
      },
      {
        slug: 'alogolf-whitepaper',
        productSlug: 'alogolf',
        docTypeLabel: 'Whitepaper',
        shortName: 'AloGolf · Whitepaper',
        publisher: 'Công ty TNHH Công nghệ DSoft',
        publisherShort: 'DSoft',
        route: '/docs/alogolf-whitepaper',
        title: 'AloGolf — Sách trắng: Nhịp chơi không phải cảm giác (Whitepaper v1.0)',
        category: 'Whitepaper',
        description:
          'Phân tích sâu quản trị nhịp chơi tại sân golf Việt Nam: tách chờ tee và chơi trong hố, ngưỡng 60/180/300s, 3 yếu tố thực địa và khung 4 KPI đánh giá sau 12 tuần.',
        pageCount: ALOGOLF_WHITEPAPER_SLIDES.length,
        aspectRatio: '16:9',
        updatedLabel: 'Whitepaper · 10 trang',
        pdfFileName: 'AloGolf_06_Whitepaper.pdf',
        singlePagePrefix: 'AloGolf_Whitepaper_Trang',
        coverComponent: ALOGOLF_WHITEPAPER_SLIDES[0].component,
        slides: ALOGOLF_WHITEPAPER_SLIDES,
        sections: ALOGOLF_WHITEPAPER_SECTIONS,
      },
    ],
  },
];

export const DOCUMENTS: DocumentItem[] = PRODUCTS.flatMap((p) => p.documents);

export function getDocumentBySlug(slug?: string): DocumentItem | undefined {
  if (!slug) return undefined;
  return DOCUMENTS.find((d) => d.slug === slug);
}

export function getProductByDocSlug(slug?: string): ProductGroup | undefined {
  if (!slug) return undefined;
  return PRODUCTS.find((p) => p.documents.some((d) => d.slug === slug));
}
