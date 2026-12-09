import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileDown,
  Grid2X2,
  Maximize2,
  Minimize2,
  PanelLeftClose,
  PanelLeftOpen,
  Presentation,
  Printer,
  Rows3,
  Search,
  X,
} from 'lucide-react';
import { ALL_SLIDES, SLIDE_SECTIONS, SlideDefinition } from './components/slides/allSlides';
import { ScaledSlide } from './components/ScaledSlide';
import { exportSlidesToPdf } from './utils/exportPdf';

type ViewMode = 'present' | 'scroll' | 'grid';

interface ExportTask {
  slides: SlideDefinition[];
  fileName: string;
  lossless: boolean;
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('present');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);

  // PDF Export state
  const [exportTask, setExportTask] = useState<ExportTask | null>(null);
  const [exportProgress, setExportProgress] = useState<{ current: number; total: number }>({
    current: 0,
    total: 0,
  });
  const [exportError, setExportError] = useState<string | null>(null);
  const cancelExportRef = useRef(false);
  const exportStageRef = useRef<HTMLDivElement>(null);
  const stageWrapperRef = useRef<HTMLDivElement>(null);

  const activeSlide = ALL_SLIDES[currentIndex];
  const ActiveComponent = activeSlide.component;

  const filteredSlides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ALL_SLIDES;
    return ALL_SLIDES.filter(
      (s) =>
        s.shortTitle.toLowerCase().includes(q) ||
        s.sectionLabel.toLowerCase().includes(q) ||
        String(s.pageNumber).includes(q)
    );
  }, [searchQuery]);

  const goToSlide = useCallback((pageNumber: number) => {
    const idx = Math.max(0, Math.min(ALL_SLIDES.length - 1, pageNumber - 1));
    setCurrentIndex(idx);
    if (viewMode === 'scroll') {
      const target = document.getElementById(`scroll-slide-${pageNumber}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (viewMode === 'grid') {
      setViewMode('present');
    }
  }, [viewMode]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(ALL_SLIDES.length - 1, prev + 1));
  }, []);

  // Keyboard navigation in presentation mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (viewMode === 'present') {
        if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
          e.preventDefault();
          goNext();
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          e.preventDefault();
          goPrev();
        } else if (e.key === 'Home') {
          e.preventDefault();
          setCurrentIndex(0);
        } else if (e.key === 'End') {
          e.preventDefault();
          setCurrentIndex(ALL_SLIDES.length - 1);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, goNext, goPrev]);

  // Track fullscreen changes
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    const node = stageWrapperRef.current;
    if (!node) return;
    try {
      if (!document.fullscreenElement) {
        await node.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen is blocked by iframe policy
    }
  };

  // Start PDF export from live rendered DOM slides
  const startExportAllPdf = () => {
    if (exportTask) return;
    setExportError(null);
    cancelExportRef.current = false;
    setExportProgress({ current: 1, total: ALL_SLIDES.length });
    setExportTask({
      slides: ALL_SLIDES,
      fileName: 'LANCS_PMS_Tai_lieu_Giai_phap_Ky_thuat.pdf',
      lossless: false,
    });
  };

  const startExportSinglePdf = (slide: SlideDefinition) => {
    if (exportTask) return;
    setExportError(null);
    cancelExportRef.current = false;
    setExportProgress({ current: 1, total: 1 });
    const num = String(slide.pageNumber).padStart(2, '0');
    setExportTask({
      slides: [slide],
      fileName: `LANCS_PMS_Trang_${num}.pdf`,
      lossless: true,
    });
  };

  const handleCancelExport = () => {
    cancelExportRef.current = true;
    setExportTask(null);
  };

  // Run export once offscreen export stage is mounted
  useEffect(() => {
    if (!exportTask) return;
    let active = true;

    const run = async () => {
      // Wait 2 frames for React to flush all offscreen slides into the DOM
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
      {/* TOP BAR: Strictly 3 zones (Brand — Section Links — Primary Export CTA) */}
      <header className="no-print sticky top-0 z-30 h-15 bg-slate-950/95 backdrop-blur border-b border-slate-800 px-6 flex items-center justify-between gap-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            goToSlide(1);
          }}
          className="text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif' }}
        >
          LANCS PMS
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
          {SLIDE_SECTIONS.map((sec) => {
            const isCurrent = activeSlide.section === sec.id && viewMode === 'present';
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => goToSlide(sec.startSlide)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  isCurrent
                    ? 'text-sky-400 border-sky-400'
                    : 'text-slate-300 border-transparent hover:text-white hover:border-slate-600'
                }`}
              >
                {sec.label}
              </button>
            );
          })}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={startExportAllPdf}
            disabled={Boolean(exportTask)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 active:bg-sky-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Tải PDF (29 trang)</span>
          </button>
        </div>
      </header>

      {/* WORKSPACE TOOLBAR */}
      <div className="no-print bg-slate-900/90 border-b border-slate-800 px-6 py-2.5 flex flex-wrap items-center justify-between gap-4">
        {/* Left: Sidebar Toggle + View Mode Switcher */}
        <div className="flex items-center gap-3">
          {viewMode === 'present' && (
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
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'present'}
              onClick={() => setViewMode('present')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'present'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>Trình chiếu</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'scroll'}
              onClick={() => setViewMode('scroll')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'scroll'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Rows3 className="w-3.5 h-3.5" />
              <span>Cuộn toàn bộ</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Grid2X2 className="w-3.5 h-3.5" />
              <span>Lưới 29 trang</span>
            </button>
          </div>

          <span className="hidden sm:inline text-xs text-slate-400 tabular-nums">
            Trang {String(activeSlide.pageNumber).padStart(2, '0')} / {ALL_SLIDES.length}
            <span className="mx-2 text-slate-600">·</span>
            <span className="text-slate-300">{activeSlide.shortTitle}</span>
          </span>
        </div>

        {/* Right: Quick Slide Nav + Single Slide PDF + Vector Print */}
        <div className="flex items-center gap-2">
          {viewMode === 'present' && (
            <div className="flex items-center gap-1 mr-1">
              <button
                type="button"
                onClick={goPrev}
                disabled={currentIndex === 0}
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                title="Trang trước (←)"
                aria-label="Trang trước"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={currentIndex === ALL_SLIDES.length - 1}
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
            onClick={() => startExportSinglePdf(activeSlide)}
            disabled={Boolean(exportTask)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5 text-sky-400" />
            <span>Tải trang {activeSlide.pageNumber}</span>
          </button>

          <button
            type="button"
            onClick={handlePrintVectorPdf}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Xuất PDF vector chuẩn sắc nét bằng hộp thoại In trình duyệt"
          >
            <Printer className="w-3.5 h-3.5 text-slate-300" />
            <span>In PDF Vector</span>
          </button>
        </div>
      </div>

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

      {/* MAIN WORKSPACE */}
      <main id="top" className="no-print flex-1 flex min-h-0">
        {/* PRESENTATION MODE */}
        {viewMode === 'present' && (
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
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Tìm trang hoặc nội dung..."
                      className="w-full pl-8 pr-7 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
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
                      <button
                        key={slide.pageNumber}
                        type="button"
                        onClick={() => setCurrentIndex(slide.pageNumber - 1)}
                        className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-start gap-2.5 cursor-pointer ${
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
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {slide.sectionLabel}
                          </div>
                        </div>
                      </button>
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

            {/* Center 16:9 Presentation Stage */}
            <div
              ref={stageWrapperRef}
              className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-950 overflow-auto"
            >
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
                      disabled={currentIndex === ALL_SLIDES.length - 1}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <span>Tiếp theo</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Quick Progress Scrubber */}
                  <div className="hidden sm:flex items-center gap-3 flex-1 max-w-md mx-4">
                    <input
                      type="range"
                      min={1}
                      max={ALL_SLIDES.length}
                      value={activeSlide.pageNumber}
                      onChange={(e) => setCurrentIndex(Number(e.target.value) - 1)}
                      aria-label="Chuyển nhanh đến trang"
                      className="w-full accent-sky-500 cursor-pointer"
                    />
                    <span className="font-mono tabular-nums text-slate-300 shrink-0">
                      {String(activeSlide.pageNumber).padStart(2, '0')} / {ALL_SLIDES.length}
                    </span>
                  </div>

                  <span className="hidden lg:inline text-slate-500">
                    Phím mũi tên ← / → để chuyển trang
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CONTINUOUS SCROLL MODE (All 29 Pages) */}
        {viewMode === 'scroll' && (
          <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-8 bg-slate-950">
            <div className="max-w-[1140px] mx-auto space-y-10">
              {ALL_SLIDES.map((slide) => {
                const SlideComp = slide.component;
                return (
                  <section
                    key={slide.pageNumber}
                    id={`scroll-slide-${slide.pageNumber}`}
                    className="scroll-mt-28"
                  >
                    <div className="flex items-center justify-between mb-2.5 px-1">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono font-semibold text-sky-400 tabular-nums">
                          Trang {String(slide.pageNumber).padStart(2, '0')} / {ALL_SLIDES.length}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{slide.sectionLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-200 font-medium">{slide.shortTitle}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => startExportSinglePdf(slide)}
                        disabled={Boolean(exportTask)}
                        className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-sky-400 transition-colors cursor-pointer"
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
        )}

        {/* OVERVIEW GRID MODE (29 Thumbnails) */}
        {viewMode === 'grid' && (
          <div className="flex-1 overflow-y-auto px-6 py-8 bg-slate-950">
            <div className="max-w-[1360px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ALL_SLIDES.map((slide) => {
                const SlideComp = slide.component;
                const isSelected = slide.pageNumber === activeSlide.pageNumber;
                return (
                  <button
                    key={slide.pageNumber}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(slide.pageNumber - 1);
                      setViewMode('present');
                    }}
                    className={`group text-left rounded-xl overflow-hidden bg-slate-900 border transition-all cursor-pointer ${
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
                      <span className="text-[11px] text-slate-500 shrink-0">
                        {slide.sectionLabel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </main>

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
              <span className="text-xs text-slate-500">
                Định dạng 16:9 chuẩn 1280×720
              </span>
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

      {/* PRINT-ONLY FULL 29-PAGE VECTOR DECK */}
      <div className="hidden print-deck" aria-hidden="true">
        {ALL_SLIDES.map((slide) => {
          const SlideComp = slide.component;
          return (
            <div key={slide.pageNumber} className="print-slide-page">
              <SlideComp />
            </div>
          );
        })}
      </div>
    </div>

    {/* IN-VIEWPORT 1:1 UNSCALED EXPORT STAGE (Behind opaque z-10 app shell, mounted only while exporting) */}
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
