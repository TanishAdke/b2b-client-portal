import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface ApproveOfferDialogProps {
  open: boolean;
  t: Translations['approveDialog'];
  onCancel: () => void;
  onConfirm: () => void;
}

export function ApproveOfferDialog({
  open,
  t,
  onCancel,
  onConfirm,
}: ApproveOfferDialogProps) {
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
      onCancel();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onCancel}
      onClick={handleBackdropClick}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="approve-dialog-title"
      className="m-auto w-[min(94vw,540px)] max-w-none overflow-hidden border border-ink bg-surface p-0 text-ink backdrop:bg-neutral-900/60"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
        <h2 id="approve-dialog-title" className="text-lg font-semibold leading-snug text-ink">
          {t.title}
        </h2>
        <button
          type="button"
          onClick={onCancel}
          aria-label={t.cancel}
          className="-mr-2 -mt-1 inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center border border-transparent text-ink-secondary transition hover:border-line hover:text-ink"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="space-y-4 px-5 py-5 sm:px-6">
        <p className="text-base leading-relaxed text-ink-secondary">{t.description}</p>

        <ul className="space-y-2 border-l-2 border-line-strong pl-4 text-sm leading-relaxed text-ink">
          {t.consequences.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>

        <p className="border-l-[3px] border-pending bg-pending-soft px-3.5 py-2.5 text-sm leading-relaxed text-pending">
          {t.preliminaryNote}
        </p>
      </div>

      <div className="flex flex-col-reverse gap-2.5 border-t border-line bg-surface-subtle px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
        <button
          type="button"
          onClick={onCancel}
          autoFocus
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition hover:border-ink"
        >
          {t.cancel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center border border-action bg-action px-5 py-2 text-sm font-semibold text-white transition hover:bg-action-hover"
        >
          {t.confirm}
        </button>
      </div>
    </dialog>
  );
}
