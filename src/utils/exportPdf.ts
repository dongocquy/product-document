import { toJpeg, toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

export interface ExportSlidesOptions {
  elements: HTMLElement[];
  backgrounds: string[];
  fileName: string;
  lossless?: boolean;
  shouldCancel?: () => boolean;
  onProgress?: (current: number, total: number) => void;
}

async function waitForImagesInElement(el: HTMLElement): Promise<void> {
  const imgs = Array.from(el.querySelectorAll('img'));
  await Promise.all(
    imgs.map(async (img) => {
      if (img.complete && img.naturalWidth > 0) {
        if (typeof img.decode === 'function') {
          try {
            await img.decode();
          } catch {
            // Ignore decode rejection for already loaded images
          }
        }
        return;
      }
      await new Promise<void>((resolve) => {
        const done = () => resolve();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
        setTimeout(done, 3500);
      });
    })
  );
}

function nextFrame(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

async function captureSlideDataUrl(
  el: HTMLElement,
  backgroundColor: string,
  lossless: boolean
): Promise<{ dataUrl: string; format: 'PNG' | 'JPEG' }> {
  const baseOptions = {
    width: 1280,
    height: 720,
    pixelRatio: lossless ? 2 : 1.75,
    backgroundColor,
    quality: 0.94,
    style: {
      transform: 'none',
      margin: '0',
    },
  };

  try {
    if (lossless) {
      const dataUrl = await toPng(el, baseOptions);
      return { dataUrl, format: 'PNG' };
    }
    const dataUrl = await toJpeg(el, baseOptions);
    return { dataUrl, format: 'JPEG' };
  } catch {
    // Fallback with skipFonts if an external font stylesheet refuses CORS serialization
    const fallbackOptions = { ...baseOptions, skipFonts: true };
    if (lossless) {
      const dataUrl = await toPng(el, fallbackOptions);
      return { dataUrl, format: 'PNG' };
    }
    const dataUrl = await toJpeg(el, fallbackOptions);
    return { dataUrl, format: 'JPEG' };
  }
}

/**
 * Exports rendered 1280x720 slide DOM nodes directly to a 16:9 landscape PDF file.
 */
export async function exportSlidesToPdf({
  elements,
  backgrounds,
  fileName,
  lossless = false,
  shouldCancel,
  onProgress,
}: ExportSlidesOptions): Promise<boolean> {
  if (elements.length === 0) {
    return false;
  }

  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness rejects
    }
  }

  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'px',
    format: [1280, 720],
    hotfixes: ['px_scaling'],
    compress: true,
  });

  const total = elements.length;

  for (let i = 0; i < total; i++) {
    if (shouldCancel?.()) {
      return false;
    }

    const el = elements[i];
    const bg = backgrounds[i] || '#F7F8FA';

    onProgress?.(i + 1, total);
    await waitForImagesInElement(el);
    await nextFrame();

    const { dataUrl, format } = await captureSlideDataUrl(el, bg, lossless);

    if (i > 0) {
      pdf.addPage([1280, 720], 'landscape');
    }

    pdf.addImage(dataUrl, format, 0, 0, 1280, 720, undefined, 'FAST');
  }

  if (shouldCancel?.()) {
    return false;
  }

  pdf.save(fileName);
  return true;
}
