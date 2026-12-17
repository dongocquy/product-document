import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileDown,
  Grid2X2,
  Home,
  Maximize2,
  Minimize2,
  PanelLeftClose,
  PanelLeftOpen,
  Presentation,
  Printer,
  QrCode,
  Rows3,
  Search,
  X,
} from 'lucide-react';
import { SlideDefinition } from './components/slides/allSlides';
import { ScaledSlide } from './components/ScaledSlide';
import { IndexPage } from './components/IndexPage';
import { QrShareModal } from './components/QrShareModal';
import {
  DOCUMENTS,
  DocumentItem,
  PRODUCTS,
  getDocumentBySlug,
  getProductByDocSlug,
} from './data/documents';
import { exportSlidesToPdf } from './utils/exportPdf';

type ViewerSubMode = 'present' | 'scroll' | 'grid';

interface ExportTask {
  slides: SlideDefinition[];
  fileName: string;
  lossless: boolean;
}

function parsePageNumber(raw: string | undefined, maxPages: number): number | null {
  if (!raw || !/^\d+$/.test(raw)) return null;
  const num = Number(raw);
  if (!Number.isInteger(num) || num < 1 || num > maxPages) return null;
  return num;
}

function LegacySlideRedirect() {
  const { pageNumber } = useParams<{ pageNumber: string }>();
  const defaultDoc = DOCUMENTS[0];
  const valid = parsePageNumber(pageNumber, defaultDoc.pageCount) ?? 1;
  return <Navigate to={`${defaultDoc.route}/slide/${valid}`} replace />;
}

interface SlidePresentationViewProps {
  doc: DocumentItem;
  pageNumber: number;
  sidebarOpen: boolean;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onExitFullscreen: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  stageWrapperRef: React.RefObject<HTMLDivElement | null>;
}

function SlidePresentationView({
  doc,
  pageNumber,
  sidebarOpen,
  isFullscreen,
  onToggleFullscreen,
  onExitFullscreen,
  searchQuery,
  onSearchChange,
  stageWrapperRef,
}: SlidePresentationViewProps) {
  const navigate = useNavigate();

  const activeSlide = doc.slides[pageNumber - 1];
  const ActiveComponent = activeSlide.component;
  const currentIndex = activeSlide.pageNumber - 1;

  const filteredSlides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return doc.slides;
    return doc.slides.filter(
      (s) =>
        s.shortTitle.toLowerCase().includes(q) ||
        s.sectionLabel.toLowerCase().includes(q) ||
        String(s.pageNumber).includes(q)
    );
  }, [doc.slides, searchQuery]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      navigate(`${doc.route}/slide/${currentIndex}`);
    }
  }, [currentIndex, doc.route, navigate]);

  const goNext = useCallback(() => {
    if (currentIndex < doc.slides.length - 1) {
      navigate(`${doc.route}/slide/${currentIndex + 2}`);
    }
  }, [currentIndex, doc.route, doc.slides.length, navigate]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        navigate(`${doc.route}/slide/1`);
      } else if (e.key === 'End') {
        e.preventDefault();
        navigate(`${doc.route}/slide/${doc.slides.length}`);
      } else if (e.key === 'Escape' && isFullscreen) {
        e.preventDefault();
        onExitFullscreen();
      } else if ((e.key === 'f' || e.key === 'F') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        onToggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [doc.route, doc.slides.length, goNext, goPrev, isFullscreen, navigate, onExitFullscreen, onToggleFullscreen]);

  return (
    <div className="flex-1 flex min-h-0">
      {/* Left Slide Outline Sidebar */}
      {sidebarOpen && (
        <aside className="hidden md:flex w-[272px] shrink-0 flex-col bg-slate-900/70 border-r border-slate-800">
          <div className="p-3 border-b border-slate-800">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Tìm trang hoặc nội dung..."
                className="w-full pl-8 pr-7 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  aria-label="Xóa tìm kiếm"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-1 max-h-[calc(100vh-175px)]">
            {filteredSlides.map((slide) => {
              const isSelected = slide.pageNumber === activeSlide.pageNumber;
              return (
                <Link
                  key={slide.pageNumber}
                  to={`${doc.route}/slide/${slide.pageNumber}`}
                  className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-start gap-2.5 ${
                    isSelected
                      ? 'bg-sky-600/20 text-white border border-sky-500/50'
                      : 'text-slate-300 hover:bg-slate-800/70 border border-transparent'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums pt-0.5 shrink-0 ${
                      isSelected ? 'text-sky-400' : 'text-slate-500'
                    }`}
                  >
                    {String(slide.pageNumber).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-medium leading-snug truncate">
                      {slide.shortTitle}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{slide.sectionLabel}</div>
                  </div>
                </Link>
              );
            })}
            {filteredSlides.length === 0 && (
              <div className="px-3 py-8 text-center text-xs text-slate-500">
                Không tìm thấy trang phù hợp.
              </div>
            )}
          </div>
        </aside>
      )}

      {/* Center 16:9 Presentation Stage (Full-bleed overlay when fullscreen) */}
      <div
        ref={stageWrapperRef}
        className={
          isFullscreen
            ? 'fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden select-none'
            : 'flex-1 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-950 overflow-auto'
        }
      >
        {isFullscreen ? (
          <>
            <div
              className="relative shadow-2xl"
              style={{
                width: 'min(100vw, calc(100vh * 16 / 9))',
                height: 'min(100vh, calc(100vw * 9 / 16))',
              }}
            >
              <ScaledSlide>
                <ActiveComponent />
              </ScaledSlide>
            </div>

            {/* Subtle Floating Fullscreen Controls */}
            <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-3 py-2 rounded-full bg-slate-950/80 hover:bg-slate-950/95 border border-slate-700/80 backdrop-blur-md shadow-2xl text-xs text-slate-200 opacity-35 hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
              <button
                type="button"
                onClick={goPrev}
                disabled={currentIndex === 0}
                className="p-1.5 rounded-full hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                title="Trang trước (←)"
                aria-label="Trang trước"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-mono tabular-nums px-2 text-slate-100 font-semibold">
                {String(activeSlide.pageNumber).padStart(2, '0')} / {doc.slides.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                disabled={currentIndex === doc.slides.length - 1}
                className="p-1.5 rounded-full hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                title="Trang tiếp theo (→)"
                aria-label="Trang tiếp theo"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="w-px h-4 bg-slate-700 mx-1" aria-hidden="true" />
              <button
                type="button"
                onClick={onExitFullscreen}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full hover:bg-slate-800 text-slate-200 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                title="Thoát toàn màn hình (Esc)"
                aria-label="Thoát toàn màn hình"
              >
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Thoát</span>
              </button>
            </div>
          </>
        ) : (
          <div className="w-full max-w-[1160px]">
            <div className="rounded-xl overflow-hidden shadow-2xl ring-1 ring-slate-700/80 bg-slate-900">
              <ScaledSlide>
                <ActiveComponent />
              </ScaledSlide>
            </div>

            {/* Bottom Stage Stepper Bar */}
            <div className="mt-4 flex items-center justify-between gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={currentIndex === 0}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Trước</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={currentIndex === doc.slides.length - 1}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <span>Tiếp theo</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="hidden sm:flex items-center gap-3 flex-1 max-w-md mx-4">
                <input
                  type="range"
                  min={1}
                  max={doc.slides.length}
                  value={activeSlide.pageNumber}
                  onChange={(e) => navigate(`${doc.route}/slide/${e.target.value}`)}
                  aria-label="Chuyển nhanh đến trang"
                  className="w-full accent-sky-500 cursor-pointer"
                />
                <span className="font-mono tabular-nums text-slate-300 shrink-0">
                  {String(activeSlide.pageNumber).padStart(2, '0')} / {doc.slides.length}
                </span>
              </div>

              <span className="hidden lg:inline text-slate-500">
                Phím ← / → chuyển trang · F toàn màn hình
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface ScrollDeckViewProps {
  doc: DocumentItem;
  onExportSingle: (doc: DocumentItem, slide: SlideDefinition) => void;
  exportDisabled: boolean;
}

function ScrollDeckView({ doc, onExportSingle, exportDisabled }: ScrollDeckViewProps) {
  const [searchParams] = useSearchParams();
  const targetSlide = searchParams.get('slide');

  useEffect(() => {
    if (!targetSlide) return;
    const el = document.getElementById(`scroll-slide-${doc.slug}-${targetSlide}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [doc.slug, targetSlide]);

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-8 bg-slate-950">
      <div className="max-w-[1140px] mx-auto space-y-10">
        {doc.slides.map((slide) => {
          const SlideComp = slide.component;
          return (
            <section
              key={slide.pageNumber}
              id={`scroll-slide-${doc.slug}-${slide.pageNumber}`}
              className="scroll-mt-28"
            >
              <div className="flex items-center justify-between mb-2.5 px-1 gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-400 min-w-0">
                  <Link
                    to={`${doc.route}/slide/${slide.pageNumber}`}
                    className="font-mono font-semibold text-sky-400 hover:text-sky-300 tabular-nums shrink-0"
                  >
                    Trang {String(slide.pageNumber).padStart(2, '0')} / {doc.slides.length}
                  </Link>
                  <span aria-hidden="true">·</span>
                  <span className="shrink-0">{slide.sectionLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-200 font-medium truncate">{slide.shortTitle}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onExportSingle(doc, slide)}
                  disabled={exportDisabled}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-sky-400 disabled:opacity-50 transition-colors shrink-0 cursor-pointer"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Tải PDF trang này</span>
                </button>
              </div>
              <div className="rounded-xl overflow-hidden shadow-2xl ring-1 ring-slate-800">
                <ScaledSlide>
                  <SlideComp />
                </ScaledSlide>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

interface GridOverviewViewProps {
  doc: DocumentItem;
  lastPageNumber: number;
}

function GridOverviewView({ doc, lastPageNumber }: GridOverviewViewProps) {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-8 bg-slate-950">
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {doc.slides.map((slide) => {
          const SlideComp = slide.component;
          const isSelected = slide.pageNumber === lastPageNumber;
          return (
            <Link
              key={slide.pageNumber}
              to={`${doc.route}/slide/${slide.pageNumber}`}
              className={`group text-left rounded-xl overflow-hidden bg-slate-900 border transition-all block ${
                isSelected
                  ? 'border-sky-500 ring-2 ring-sky-500/30'
                  : 'border-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="pointer-events-none">
                <ScaledSlide>
                  <SlideComp />
                </ScaledSlide>
              </div>
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 bg-slate-900 border-t border-slate-800">
                <div className="min-w-0 flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-sky-400 tabular-nums shrink-0">
                    {String(slide.pageNumber).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-medium text-slate-200 truncate group-hover:text-white">
                    {slide.shortTitle}
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 shrink-0">{slide.sectionLabel}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

interface DocumentViewerPageProps {
  onExportSinglePdf: (doc: DocumentItem, slide: SlideDefinition) => void;
  onPrintVectorPdf: () => void;
  onOpenQrModal: (doc: DocumentItem) => void;
  exportDisabled: boolean;
}

/**
 * Isolated Document Viewer Page for any product registered at /docs/:slug/*
 */
function DocumentViewerPage({
  onExportSinglePdf,
  onPrintVectorPdf,
  onOpenQrModal,
  exportDisabled,
}: DocumentViewerPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const doc = getDocumentBySlug(slug);
  const productGroup = getProductByDocSlug(slug);

  const [lastPageNumber, setLastPageNumber] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const nativeFullscreenRef = useRef(false);
  const stageWrapperRef = useRef<HTMLDivElement>(null);

  // Reset local viewer state cleanly when switching between independent documents
  useEffect(() => {
    setLastPageNumber(1);
    setSearchQuery('');
  }, [slug]);

  const subMode: ViewerSubMode = useMemo(() => {
    if (location.pathname.endsWith('/scroll')) return 'scroll';
    if (location.pathname.endsWith('/grid')) return 'grid';
    return 'present';
  }, [location.pathname]);

  const routePageNumber = useMemo(() => {
    if (!doc) return null;
    const match = location.pathname.match(/\/slide\/(\d+)$/);
    if (match) {
      return parsePageNumber(match[1], doc.pageCount);
    }
    return null;
  }, [doc, location.pathname]);

  const isInvalidSlidePath = useMemo(() => {
    return location.pathname.includes('/slide/') && routePageNumber === null;
  }, [location.pathname, routePageNumber]);

  useEffect(() => {
    if (!doc) return;
    if (routePageNumber !== null) {
      setLastPageNumber(routePageNumber);
    } else if (location.pathname === doc.route) {
      setLastPageNumber(1);
    }
  }, [doc, routePageNumber, location.pathname]);

  const safePageNumber = doc
    ? Math.min(doc.pageCount, Math.max(1, routePageNumber ?? lastPageNumber))
    : 1;
  const activeSlide = doc ? doc.slides[safePageNumber - 1] : null;

  useEffect(() => {
    if (!doc || !activeSlide) return;
    if (subMode === 'scroll') {
      document.title = `Cuộn toàn bộ | ${doc.shortName}`;
    } else if (subMode === 'grid') {
      document.title = `Lưới ${doc.pageCount} trang | ${doc.shortName}`;
    } else {
      document.title = `Trang ${String(activeSlide.pageNumber).padStart(2, '0')} · ${activeSlide.shortTitle} | ${doc.shortName}`;
    }
  }, [doc, subMode, activeSlide]);

  useEffect(() => {
    const onFsChange = () => {
      const activeNative = Boolean(document.fullscreenElement);
      if (activeNative) {
        nativeFullscreenRef.current = true;
        setIsFullscreen(true);
      } else if (nativeFullscreenRef.current) {
        nativeFullscreenRef.current = false;
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    if (subMode !== 'present' && isFullscreen) {
      setIsFullscreen(false);
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    }
  }, [subMode, isFullscreen]);

  const exitFullscreen = useCallback(async () => {
    setIsFullscreen(false);
    nativeFullscreenRef.current = false;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore exit error
    }
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (isFullscreen) {
      await exitFullscreen();
      return;
    }

    // Immediately activate full-bleed viewport presentation mode (works even inside iframes)
    setIsFullscreen(true);

    // Also request native browser fullscreen when allowed by the host environment
    const node = stageWrapperRef.current ?? document.documentElement;
    try {
      if (node.requestFullscreen && !document.fullscreenElement) {
        await node.requestFullscreen();
      }
    } catch {
      // Seamless fallback: viewport-fullscreen overlay remains active
    }
  }, [exitFullscreen, isFullscreen]);

  if (!doc || !activeSlide) {
    return <Navigate to="/" replace />;
  }

  if (isInvalidSlidePath) {
    return <Navigate to={`${doc.route}/slide/1`} replace />;
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* DOCUMENT VIEWER TOOLBAR */}
      <div className="no-print bg-slate-900/90 border-b border-slate-800 px-6 py-2.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            title="Quay lại Thư viện tài liệu"
          >
            <Home className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Thư viện</span>
          </Link>

          {subMode === 'present' && (
            <button
              type="button"
              onClick={() => setSidebarOpen((o) => !o)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              title={sidebarOpen ? 'Ẩn danh sách trang' : 'Hiện danh sách trang'}
              aria-label={sidebarOpen ? 'Ẩn danh sách trang' : 'Hiện danh sách trang'}
            >
              {sidebarOpen ? (
                <PanelLeftClose className="w-4 h-4" />
              ) : (
                <PanelLeftOpen className="w-4 h-4" />
              )}
            </button>
          )}

          <div
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-950 border border-slate-800"
            role="tablist"
            aria-label="Chế độ xem tài liệu"
          >
            <Link
              to={`${doc.route}/slide/${safePageNumber}`}
              role="tab"
              aria-selected={subMode === 'present'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                subMode === 'present'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>Trình chiếu</span>
            </Link>
            <Link
              to={`${doc.route}/scroll`}
              role="tab"
              aria-selected={subMode === 'scroll'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                subMode === 'scroll'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Rows3 className="w-3.5 h-3.5" />
              <span>Cuộn toàn bộ</span>
            </Link>
            <Link
              to={`${doc.route}/grid`}
              role="tab"
              aria-selected={subMode === 'grid'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                subMode === 'grid'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Grid2X2 className="w-3.5 h-3.5" />
              <span>Lưới {doc.pageCount} trang</span>
            </Link>
          </div>

          <span className="hidden xl:inline text-xs text-slate-400 tabular-nums">
            <strong className="text-sky-400 font-semibold">{doc.shortName}</strong>
            <span className="mx-2 text-slate-600">·</span>
            Trang {String(activeSlide.pageNumber).padStart(2, '0')} / {doc.pageCount}
            <span className="mx-2 text-slate-600">·</span>
            <span className="text-slate-300">{activeSlide.shortTitle}</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          {subMode === 'present' && (
            <div className="flex items-center gap-1 mr-1">
              <button
                type="button"
                onClick={() => navigate(`${doc.route}/slide/${Math.max(1, safePageNumber - 1)}`)}
                disabled={safePageNumber <= 1}
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                title="Trang trước (←)"
                aria-label="Trang trước"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  navigate(`${doc.route}/slide/${Math.min(doc.pageCount, safePageNumber + 1)}`)
                }
                disabled={safePageNumber >= doc.pageCount}
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                title="Trang tiếp theo (→)"
                aria-label="Trang tiếp theo"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                title={isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
                aria-label={isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => onOpenQrModal(doc)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Hiển thị mã QR & chia sẻ tài liệu"
          >
            <QrCode className="w-3.5 h-3.5 text-sky-400" />
            <span>QR &amp; Chia sẻ</span>
          </button>

          <button
            type="button"
            onClick={() => onExportSinglePdf(doc, activeSlide)}
            disabled={exportDisabled}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5 text-sky-400" />
            <span>Tải trang {activeSlide.pageNumber}</span>
          </button>

          <button
            type="button"
            onClick={onPrintVectorPdf}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Xuất PDF vector chuẩn sắc nét bằng hộp thoại In trình duyệt"
          >
            <Printer className="w-3.5 h-3.5 text-slate-300" />
            <span>In PDF Vector</span>
          </button>
        </div>
      </div>

      {/* SIBLING DOCUMENT-TYPE SWITCHER FOR MULTI-DOC PRODUCTS */}
      {productGroup && productGroup.documents.length > 1 && (
        <div className="no-print bg-slate-950/90 border-b border-slate-800/90 px-6 py-2 flex items-center gap-2 overflow-x-auto">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide shrink-0 mr-1">
            {productGroup.publisher} · {productGroup.name}:
          </span>
          {productGroup.documents.map((sib) => {
            const isCurrent = sib.slug === doc.slug;
            return (
              <Link
                key={sib.slug}
                to={sib.route}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isCurrent
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                }`}
              >
                {sib.docTypeLabel}
              </Link>
            );
          })}
        </div>
      )}

      {/* Document Sub-Views */}
      {subMode === 'scroll' ? (
        <ScrollDeckView
          doc={doc}
          onExportSingle={onExportSinglePdf}
          exportDisabled={exportDisabled}
        />
      ) : subMode === 'grid' ? (
        <GridOverviewView doc={doc} lastPageNumber={safePageNumber} />
      ) : (
        <SlidePresentationView
          doc={doc}
          pageNumber={safePageNumber}
          sidebarOpen={sidebarOpen}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onExitFullscreen={exitFullscreen}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          stageWrapperRef={stageWrapperRef}
        />
      )}
    </div>
  );
}

export default function App() {
  const location = useLocation();

  const [qrModalDoc, setQrModalDoc] = useState<DocumentItem | null>(null);

  // PDF Export state
  const [exportTask, setExportTask] = useState<ExportTask | null>(null);
  const [exportProgress, setExportProgress] = useState<{ current: number; total: number }>({
    current: 0,
    total: 0,
  });
  const [exportError, setExportError] = useState<string | null>(null);
  const cancelExportRef = useRef(false);
  const exportStageRef = useRef<HTMLDivElement>(null);

  // Resolve active document (if currently inside /docs/:slug/*)
  const activeDoc = useMemo(() => {
    const match = location.pathname.match(/^\/docs\/([^/]+)/);
    return match ? getDocumentBySlug(match[1]) : undefined;
  }, [location.pathname]);

  const isIndexPage = location.pathname === '/';

  useEffect(() => {
    if (isIndexPage) {
      document.title = 'Công ty TNHH Công nghệ DSoft · Thư viện Tài liệu Giải pháp';
    }
  }, [isIndexPage]);

  const startExportAllPdf = (doc: DocumentItem) => {
    if (exportTask) return;
    setExportError(null);
    cancelExportRef.current = false;
    setExportProgress({ current: 1, total: doc.slides.length });
    setExportTask({
      slides: doc.slides,
      fileName: doc.pdfFileName,
      lossless: false,
    });
  };

  const startExportSinglePdf = useCallback(
    (doc: DocumentItem, slide: SlideDefinition) => {
      if (exportTask) return;
      setExportError(null);
      cancelExportRef.current = false;
      setExportProgress({ current: 1, total: 1 });
      const num = String(slide.pageNumber).padStart(2, '0');
      setExportTask({
        slides: [slide],
        fileName: `${doc.singlePagePrefix}_${num}.pdf`,
        lossless: true,
      });
    },
    [exportTask]
  );

  const handleCancelExport = () => {
    cancelExportRef.current = true;
    setExportTask(null);
  };

  useEffect(() => {
    if (!exportTask) return;
    let active = true;

    const run = async () => {
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      if (!active || cancelExportRef.current) return;

      const stage = exportStageRef.current;
      if (!stage) {
        setExportTask(null);
        return;
      }

      const slideNodes = Array.from(
        stage.querySelectorAll<HTMLElement>('[data-export-slide="true"]')
      );
      const backgrounds = exportTask.slides.map((s) =>
        s.theme === 'dark' ? '#0C1427' : '#F7F8FA'
      );

      try {
        await exportSlidesToPdf({
          elements: slideNodes,
          backgrounds,
          fileName: exportTask.fileName,
          lossless: exportTask.lossless,
          shouldCancel: () => cancelExportRef.current,
          onProgress: (current, total) => {
            if (active) {
              setExportProgress({ current, total });
            }
          },
        });
      } catch (err) {
        if (active) {
          setExportError(
            err instanceof Error
              ? err.message
              : 'Không thể tạo tệp PDF. Vui lòng thử lại hoặc dùng chức năng In PDF Vector.'
          );
        }
      } finally {
        if (active) {
          setExportTask(null);
        }
      }
    };

    run();
    return () => {
      active = false;
    };
  }, [exportTask]);

  const handlePrintVectorPdf = () => {
    window.print();
  };

  return (
    <>
      <div className="relative z-10 min-h-screen flex flex-col bg-slate-950 text-slate-100">
        {/* TOP BAR: Strictly 3 zones (Brand — Clean Nav Links — 1 Primary Action) */}
        <header className="no-print sticky top-0 z-30 h-15 bg-slate-950/95 backdrop-blur border-b border-slate-800 px-6 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0"
            style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif' }}
          >
            <span className="hidden sm:inline">Công ty TNHH Công nghệ DSoft</span>
            <span className="sm:hidden">DSoft</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
            {activeDoc ? (
              <>
                <Link
                  to="/"
                  className="py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 border-transparent text-slate-300 hover:text-white hover:border-slate-600"
                >
                  Thư viện
                </Link>
                {activeDoc.sections.slice(0, 4).map((sec) => {
                  const targetTo = location.pathname.endsWith('/scroll')
                    ? `${activeDoc.route}/scroll?slide=${sec.startSlide}`
                    : `${activeDoc.route}/slide/${sec.startSlide}`;
                  return (
                    <Link
                      key={sec.id}
                      to={targetTo}
                      className="py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 border-transparent text-slate-300 hover:text-white hover:border-slate-600"
                    >
                      {sec.label}
                    </Link>
                  );
                })}
              </>
            ) : (
              <>
                <Link
                  to="/"
                  className="py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 text-sky-400 border-sky-400"
                >
                  Thư viện
                </Link>
                {PRODUCTS.map((product) => (
                  <Link
                    key={product.productSlug}
                    to={product.documents[0].route}
                    className="py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 border-transparent text-slate-300 hover:text-white hover:border-slate-600"
                  >
                    {product.name}
                  </Link>
                ))}
              </>
            )}
          </nav>

          <div className="shrink-0">
            {activeDoc ? (
              <button
                type="button"
                onClick={() => startExportAllPdf(activeDoc)}
                disabled={Boolean(exportTask)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 active:bg-sky-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Tải PDF ({activeDoc.pageCount} trang)</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setQrModalDoc(DOCUMENTS[0])}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 active:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
                <span>Chia sẻ nhanh</span>
              </button>
            )}
          </div>
        </header>

        {/* Export Error Notice */}
        {exportError && (
          <div className="no-print bg-red-950/80 border-b border-red-800 px-6 py-2.5 flex items-center justify-between text-xs text-red-200">
            <span>{exportError}</span>
            <button
              type="button"
              onClick={() => setExportError(null)}
              className="p-1 hover:text-white cursor-pointer"
              aria-label="Đóng thông báo lỗi"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ROUTED PAGES */}
        <main id="top" className="no-print flex-1 flex min-h-0">
          <Routes>
            {/* Index Page: Document Library where each card is 1 independent document/route */}
            <Route path="/" element={<IndexPage />} />

            {/* Independent Document Routes: /docs/domniguard/*, /docs/vibeerp/*, /docs/alogolf/* */}
            <Route
              path="/docs/:slug/*"
              element={
                <DocumentViewerPage
                  onExportSinglePdf={startExportSinglePdf}
                  onPrintVectorPdf={handlePrintVectorPdf}
                  onOpenQrModal={(doc) => setQrModalDoc(doc)}
                  exportDisabled={Boolean(exportTask)}
                />
              }
            />

            {/* Backwards-compatible redirects */}
            <Route path="/slide/:pageNumber" element={<LegacySlideRedirect />} />
            <Route
              path="/scroll"
              element={<Navigate to={`${DOCUMENTS[0].route}/scroll`} replace />}
            />
            <Route
              path="/grid"
              element={<Navigate to={`${DOCUMENTS[0].route}/grid`} replace />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* QR Modal when triggered inside viewer or header */}
        <QrShareModal
          doc={qrModalDoc}
          siblingDocs={qrModalDoc ? getProductByDocSlug(qrModalDoc.slug)?.documents : undefined}
          onSelectDoc={(nextDoc) => setQrModalDoc(nextDoc)}
          onClose={() => setQrModalDoc(null)}
          showOpenButton={!activeDoc}
        />

        {/* EXPORT PROGRESS MODAL */}
        {exportTask && (
          <div
            className="no-print fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Đang xuất tệp PDF"
          >
            <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 p-6 shadow-2xl">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-base font-semibold text-white">
                  Đang xuất giao diện sang PDF
                </h2>
                <span className="font-mono text-xs font-semibold text-sky-400 tabular-nums">
                  {exportProgress.current} / {exportProgress.total}
                </span>
              </div>

              <p className="mt-2 text-xs text-slate-400 truncate">
                Trang hiện tại:{' '}
                <span className="text-slate-200">
                  {exportTask.slides[Math.max(0, exportProgress.current - 1)]?.shortTitle}
                </span>
              </p>

              <div className="mt-4 h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-sky-500 transition-all duration-200"
                  style={{
                    width: `${
                      exportProgress.total > 0
                        ? Math.round((exportProgress.current / exportProgress.total) * 100)
                        : 0
                    }%`,
                  }}
                />
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs text-slate-500">Định dạng 16:9 chuẩn 1280×720</span>
                <button
                  type="button"
                  onClick={handleCancelExport}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Hủy xuất
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PRINT-ONLY VECTOR DECK FOR THE CURRENTLY ACTIVE DOCUMENT */}
        {activeDoc && (
          <div className="hidden print-deck" aria-hidden="true">
            {activeDoc.slides.map((slide) => {
              const SlideComp = slide.component;
              return (
                <div key={slide.pageNumber} className="print-slide-page">
                  <SlideComp />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* IN-VIEWPORT 1:1 UNSCALED EXPORT STAGE */}
      {exportTask && (
        <div
          ref={exportStageRef}
          aria-hidden="true"
          className="no-print"
          style={{
            position: 'fixed',
            left: 0,
            top: 0,
            width: '1280px',
            height: '720px',
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          {exportTask.slides.map((slide) => {
            const SlideComp = slide.component;
            return (
              <div
                key={slide.pageNumber}
                data-export-slide="true"
                style={{ width: '1280px', height: '720px', position: 'relative' }}
              >
                <SlideComp />
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
