import { useEffect, useRef, useState } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { InvoiceInfo } from '../types/application';

interface PdfPreviewModalProps {
  open: boolean;
  invoice: InvoiceInfo;
  t: Translations['pdfModal'];
  onClose: () => void;
}

export function PdfPreviewModal({ open, invoice, t, onClose }: PdfPreviewModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setLoadError(false);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    if (e.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();
    const isInside =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;

    if (!isInside) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="pdf-modal-title"
      className="m-auto w-[min(96vw,960px)] max-w-none overflow-hidden border border-ink bg-surface p-0 text-ink backdrop:bg-neutral-900/60"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <h2 id="pdf-modal-title" className="truncate font-mono text-sm font-semibold text-ink">
            {invoice.number} · {invoice.filename}
          </h2>
          <p className="text-xs text-pending">{t.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={invoice.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 border border-line-strong bg-surface px-3 py-2 text-sm font-medium text-ink transition hover:border-ink"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t.newTab}</span>
          </a>
          <a
            href={invoice.url}
            download={invoice.filename}
            className="inline-flex min-h-[44px] items-center gap-1.5 border border-accent bg-accent px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-accent-hover"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{t.download}</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-line text-ink-secondary transition hover:border-ink hover:text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {loadError ? (
        <div role="alert" className="bg-pending-soft px-6 py-12 text-center text-sm text-pending">
          <p>{t.errorBanner}</p>
        </div>
      ) : (
        <div className="bg-surface-muted">
          {open && (
            <iframe
              src={invoice.url}
              title={t.iframeTitle(invoice.number)}
              onError={() => setLoadError(true)}
              className="h-[72vh] w-full border-0"
            />
          )}
        </div>
      )}

      <p className="border-t border-line bg-surface-subtle px-4 py-2.5 text-xs text-ink-muted sm:px-5">
        {t.fallbackHint}
      </p>
    </dialog>
  );
}
