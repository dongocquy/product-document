import React, { useMemo, useState } from 'react';
import { QrCode, Search, X } from 'lucide-react';
import { DOCUMENTS, DocumentItem, PRODUCTS, getProductByDocSlug } from '../data/documents';
import { ScaledSlide } from './ScaledSlide';
import { QrShareModal } from './QrShareModal';

export function IndexPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.publisher.toLowerCase().includes(q) ||
        p.publisherShort.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.documents.some(
          (d) =>
            d.docTypeLabel.toLowerCase().includes(q) ||
            d.title.toLowerCase().includes(q) ||
            d.category.toLowerCase().includes(q) ||
            d.route.toLowerCase().includes(q)
        )
    );
  }, [searchQuery]);

  const activeProduct = selectedDoc ? getProductByDocSlug(selectedDoc.slug) : undefined;

  return (
    <div className="flex-1 bg-slate-950 text-slate-100">
      <div className="max-w-[1440px] mx-auto px-6 py-10 space-y-8">
        {/* Header */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800/90 pb-7">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-sky-400 tracking-wide">
              Công ty TNHH Công nghệ DSoft · Cổng Tài liệu Giải pháp Kỹ thuật
            </p>
            <h1
              className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white"
              style={{
                fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                textWrap: 'balance',
              }}
            >
              Thư viện tài liệu theo sản phẩm
            </h1>
            <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
              Mỗi sản phẩm có đầy đủ các loại tài liệu riêng biệt. Bấm vào từng loại tài liệu trên
              thẻ để lấy mã QR, chia sẻ nhanh trên di động hoặc mở trực tiếp trang tài liệu.
            </p>
          </div>

          <div className="w-full md:w-72 shrink-0">
            <label htmlFor="library-search" className="sr-only">
              Tìm kiếm sản phẩm hoặc loại tài liệu
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="library-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm sản phẩm, brochure, datasheet..."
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
        </section>

        {/* Compact 5-Column Product Cards Grid */}
        <section aria-label="Danh sách sản phẩm và bộ tài liệu">
          <div className="flex items-center justify-between mb-4 text-xs text-slate-400 tabular-nums">
            <span>
              {filteredProducts.length} sản phẩm · {DOCUMENTS.length} tài liệu độc lập
            </span>
            <span>Bấm vào loại tài liệu để mở mã QR &amp; chia sẻ</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredProducts.map((product) => {
              const CoverComp = product.coverComponent;
              const primaryDoc = product.documents[0];

              return (
                <article
                  key={product.productSlug}
                  className="rounded-xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors flex flex-col"
                >
                  {/* Clickable Live Cover Preview → opens primary doc QR modal */}
                  <button
                    type="button"
                    onClick={() => setSelectedDoc(primaryDoc)}
                    className="group text-left block w-full border-b border-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    aria-label={`Mở mã QR tài liệu chính của ${product.name}`}
                  >
                    <div className="pointer-events-none">
                      <ScaledSlide>
                        <CoverComp />
                      </ScaledSlide>
                    </div>
                  </button>

                  {/* Compact Card Content */}
                  <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 tabular-nums">
                        <span
                          className="text-sky-400 font-medium truncate"
                          title={product.publisher}
                        >
                          {product.publisher}
                        </span>
                        <span className="shrink-0">{product.documents.length} tài liệu</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedDoc(primaryDoc)}
                        className="mt-1.5 text-left block w-full cursor-pointer group focus-visible:outline-none focus-visible:text-sky-300"
                      >
                        <h2
                          className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors leading-snug"
                          style={{
                            fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif',
                          }}
                        >
                          {product.name}
                        </h2>
                        <p className="mt-0.5 text-[11.5px] font-medium text-slate-300 line-clamp-1">
                          {product.tagline}
                        </p>
                      </button>

                      <p className="mt-1.5 text-xs text-slate-400 leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    {/* Interactive Document-Type Badges */}
                    <div className="pt-2.5 border-t border-slate-800">
                      <div className="flex items-center justify-between gap-1 mb-2">
                        <span className="text-[10.5px] font-medium text-slate-500 uppercase tracking-wide">
                          Bộ tài liệu
                        </span>
                        <QrCode className="w-3 h-3 text-slate-500" aria-hidden="true" />
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {product.documents.map((doc) => (
                          <button
                            key={doc.slug}
                            type="button"
                            onClick={() => setSelectedDoc(doc)}
                            title={`${doc.title} (${doc.pageCount} trang) — Bấm để xem QR & chia sẻ`}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold bg-slate-800/90 hover:bg-sky-600 text-slate-200 hover:text-white border border-slate-700 hover:border-sky-500 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                          >
                            <span>{doc.docTypeLabel}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <div className="py-12 text-center text-sm text-slate-400">
              Không tìm thấy sản phẩm hoặc tài liệu phù hợp với từ khóa &ldquo;{searchQuery}&rdquo;.
            </div>
          )}
        </section>
      </div>

      {/* QR & Share Modal with sibling document switching */}
      <QrShareModal
        doc={selectedDoc}
        siblingDocs={activeProduct?.documents}
        onSelectDoc={(nextDoc) => setSelectedDoc(nextDoc)}
        onClose={() => setSelectedDoc(null)}
        showOpenButton
      />
    </div>
  );
}
