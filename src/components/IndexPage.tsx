import React, { useMemo, useState } from 'react';
import { QrCode, Search, X } from 'lucide-react';
import { DOCUMENTS, DocumentItem } from '../data/documents';
import { ScaledSlide } from './ScaledSlide';
import { QrShareModal } from './QrShareModal';

export function IndexPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);

  const filteredDocs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return DOCUMENTS;
    return DOCUMENTS.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.shortName.toLowerCase().includes(q) ||
        d.publisher.toLowerCase().includes(q) ||
        d.publisherShort.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.route.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div className="flex-1 bg-slate-950 text-slate-100">
      <div className="max-w-[1440px] mx-auto px-6 py-10 space-y-8">
        {/* Header */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800/90 pb-7">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-sky-400 tracking-wide">
              Cổng Tài liệu Giải pháp Kỹ thuật
            </p>
            <h1
              className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white"
              style={{
                fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                textWrap: 'balance',
              }}
            >
              Thư viện tài liệu giải pháp
            </h1>
            <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
              Mỗi thẻ tương ứng với một bộ tài liệu hoàn chỉnh. Chọn thẻ để hiển thị mã QR truy cập
              nhanh, chia sẻ trên di động hoặc mở trực tiếp trang tài liệu.
            </p>
          </div>

          {DOCUMENTS.length > 1 && (
            <div className="w-full md:w-72 shrink-0">
              <label htmlFor="library-search" className="sr-only">
                Tìm kiếm tài liệu
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="library-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm tài liệu, sản phẩm, đơn vị..."
                  className="w-full pl-10 pr-9 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
                    aria-label="Xóa tìm kiếm"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Compact 5-Column Document Cards Grid */}
        <section aria-label="Danh sách tài liệu">
          <div className="flex items-center justify-between mb-4 text-xs text-slate-400 tabular-nums">
            <span>{filteredDocs.length} tài liệu hiện có</span>
            <span>Bấm vào thẻ để lấy mã QR &amp; mở liên kết</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredDocs.map((doc) => {
              const CoverComp = doc.coverComponent;
              return (
                <button
                  key={doc.slug}
                  type="button"
                  onClick={() => setSelectedDoc(doc)}
                  className="group text-left rounded-xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-sky-500/70 transition-colors flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  {/* Live Cover Preview */}
                  <div className="pointer-events-none border-b border-slate-800">
                    <ScaledSlide>
                      <CoverComp />
                    </ScaledSlide>
                  </div>

                  {/* Compact Card Details */}
                  <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 tabular-nums">
                        <span className="text-sky-400 font-medium truncate">
                          {doc.publisherShort}
                        </span>
                        <span className="shrink-0">{doc.pageCount} trang</span>
                      </div>

                      <h2
                        className="mt-1.5 text-sm font-bold text-white group-hover:text-sky-300 transition-colors leading-snug line-clamp-2"
                        style={{
                          fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                        }}
                      >
                        {doc.title}
                      </h2>

                      <p className="mt-1.5 text-xs text-slate-400 leading-relaxed line-clamp-2">
                        {doc.description}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-slate-800 flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-mono text-slate-500 truncate">{doc.route}</span>
                      <span className="inline-flex items-center gap-1 text-sky-400 font-medium whitespace-nowrap shrink-0">
                        <QrCode className="w-3.5 h-3.5" />
                        <span>QR</span>
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {filteredDocs.length === 0 && (
            <div className="py-12 text-center text-sm text-slate-400">
              Không tìm thấy tài liệu phù hợp với từ khóa "{searchQuery}".
            </div>
          )}
        </section>
      </div>

      {/* QR & Share Modal */}
      <QrShareModal doc={selectedDoc} onClose={() => setSelectedDoc(null)} showOpenButton />
    </div>
  );
}
