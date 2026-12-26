import { useEffect, useRef } from 'react';
import { Download, ExternalLink, ShieldAlert, X } from 'lucide-react';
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
    // Fallback light-dismiss for browsers without `closedby` (e.g., Safari)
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
      className="m-auto w-[min(96vw,920px)] max-w-none overflow-hidden rounded-2xl border border-line bg-surface p-0 text-ink shadow-2xl backdrop:bg-slate-900/55 backdrop:backdrop-blur-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <h2 id="pdf-modal-title" className="truncate text-sm font-bold text-ink sm:text-base">
            Учебный счёт {invoice.number}
          </h2>
          <p className="flex items-center gap-1 text-xs text-warning">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Вымышленные реквизиты · не предназначен для оплаты</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={invoice.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-surface-muted"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Новая вкладка</span>
          </a>
          <a
            href={invoice.url}
            download={invoice.filename}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-hover"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Скачать</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть предпросмотр счёта"
            className="cursor-pointer rounded-lg border border-line p-1.5 text-ink-secondary transition hover:bg-surface-muted hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="bg-slate-100">
        {open && (
          <iframe
            src={invoice.url}
            title={`Предпросмотр счёта ${invoice.number}`}
            className="h-[72vh] w-full border-0"
          />
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line bg-surface-muted px-4 py-2.5 text-xs text-ink-muted sm:px-5">
        <span>Если браузер не отображает PDF внутри окна, нажмите «Новая вкладка» или «Скачать».</span>
      </div>
    </dialog>
  );
}
