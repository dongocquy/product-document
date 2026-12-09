import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { ArrowUpRight, Check, Copy, Share2, X } from 'lucide-react';
import { DocumentItem } from '../data/documents';

interface QrShareModalProps {
  doc: DocumentItem | null;
  siblingDocs?: DocumentItem[];
  onSelectDoc?: (doc: DocumentItem) => void;
  onClose: () => void;
  showOpenButton?: boolean;
}

export function QrShareModal({
  doc,
  siblingDocs,
  onSelectDoc,
  onClose,
  showOpenButton = true,
}: QrShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const fullUrl = doc ? `${window.location.origin}${doc.route}` : '';

  useEffect(() => {
    if (!doc) return;
    setCopied(false);
    setShareFeedback(null);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [doc, onClose]);

  if (!doc) return null;

  const copyLinkToClipboard = async (url: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        return true;
      }
    } catch {
      // Fallback below
    }
    try {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  };

  const handleCopy = async () => {
    const ok = await copyLinkToClipboard(fullUrl);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleMobileShare = async () => {
    setShareFeedback(null);

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: doc.title,
          text: `${doc.docTypeLabel} — ${doc.title}`,
          url: fullUrl,
        });
        setShareFeedback('Đã mở bảng chia sẻ');
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }

    const ok = await copyLinkToClipboard(fullUrl);
    if (ok) {
      setCopied(true);
      setShareFeedback('Đã sao chép đường dẫn để chia sẻ');
      setTimeout(() => {
        setCopied(false);
        setShareFeedback(null);
      }, 2600);
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 pt-5 pb-4 border-b border-slate-800 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-sky-400 font-medium tabular-nums">
              {doc.publisher} · {doc.docTypeLabel} · {doc.pageCount} trang
            </p>
            <h2
              id="qr-modal-title"
              className="mt-1 text-base font-bold text-white leading-snug"
              style={{ fontFamily: '"Plus Jakarta Sans", "Be Vietnam Pro", sans-serif' }}
            >
              {doc.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 -mr-2 -mt-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            aria-label="Đóng hộp thoại mã QR"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sibling Document-Type Quick Switcher */}
        {siblingDocs && siblingDocs.length > 1 && onSelectDoc && (
          <div className="px-6 py-2.5 bg-slate-950/70 border-b border-slate-800 flex flex-wrap gap-1.5">
            {siblingDocs.map((sib) => {
              const isCurrent = sib.slug === doc.slug;
              return (
                <button
                  key={sib.slug}
                  type="button"
                  onClick={() => onSelectDoc(sib)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {sib.docTypeLabel}
                </button>
              );
            })}
          </div>
        )}

        {/* Body */}
        <div className="px-6 py-6 flex flex-col items-center">
          <div className="p-4 rounded-2xl bg-white shadow-inner">
            <QRCodeSVG
              value={fullUrl}
              size={212}
              level="M"
              bgColor="#FFFFFF"
              fgColor="#0F172A"
            />
          </div>

          <p className="mt-4 text-xs text-slate-400 text-center">
            Quét mã QR bằng điện thoại để mở trực tiếp <strong className="text-slate-200">{doc.docTypeLabel}</strong>
          </p>

          {/* Copyable Direct URL */}
          <div className="mt-4 w-full flex items-center gap-2 rounded-xl bg-slate-950 border border-slate-800 px-3 py-2">
            <span className="font-mono text-xs text-slate-300 truncate flex-1 select-all">
              {fullUrl}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Sao chép đường dẫn"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Đã chép</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Sao chép</span>
                </>
              )}
            </button>
          </div>

          {shareFeedback && (
            <p className="mt-2.5 text-xs text-emerald-400 font-medium">{shareFeedback}</p>
          )}

          {/* Action Buttons: Mobile Share + Open Direct Route */}
          <div
            className={`mt-6 w-full grid gap-3 ${showOpenButton ? 'grid-cols-2' : 'grid-cols-1'}`}
          >
            <button
              type="button"
              onClick={handleMobileShare}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-100 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Share2 className="w-4 h-4 text-sky-400" />
              <span>Chia sẻ</span>
            </button>

            {showOpenButton && (
              <Link
                to={doc.route}
                onClick={onClose}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 active:bg-sky-700 transition-colors whitespace-nowrap"
              >
                <span>Mở tài liệu</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
