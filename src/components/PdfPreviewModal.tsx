import { useEffect, useRef } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import type { InvoiceInfo } from '../types/application';

interface PdfPreviewModalProps {
  open: boolean;
  invoice: InvoiceInfo;
  onClose: () => void;
}

export function PdfPreviewModal({ open, invoice, onClose }: PdfPreviewModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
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
      className="m-auto w-[min(96vw,920px)] max-w-none overflow-hidden border border-ink bg-surface p-0 text-ink backdrop:bg-neutral-900/60"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <h2 id="pdf-modal-title" className="truncate font-mono text-sm font-semibold text-ink">
            {invoice.number} · {invoice.filename}
          </h2>
          <p className="text-[11px] text-pending">
            Учебный документ с вымышленными реквизитами — не для оплаты
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={invoice.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink transition hover:border-ink"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Новая вкладка</span>
          </a>
          <a
            href={invoice.url}
            download={invoice.filename}
            className="inline-flex items-center gap-1.5 border border-accent bg-accent px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-accent-hover"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Скачать</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть предпросмотр"
            className="cursor-pointer border border-line p-1.5 text-ink-secondary transition hover:border-ink hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="bg-surface-muted">
        {open && (
          <iframe
            src={invoice.url}
            title={`Предпросмотр счёта ${invoice.number}`}
            className="h-[72vh] w-full border-0"
          />
        )}
      </div>

      <p className="border-t border-line bg-surface-subtle px-4 py-2 text-[11px] text-ink-muted sm:px-5">
        Если браузер не показывает PDF внутри окна, нажмите «Новая вкладка» или «Скачать».
      </p>
    </dialog>
  );
}
