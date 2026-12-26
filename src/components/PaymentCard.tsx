import { Download, Eye } from 'lucide-react';
import { PAYMENT_STATUS_META } from '../data/scenarios';
import type { InvoiceInfo, PaymentStatus } from '../types/application';

interface PaymentCardProps {
  paymentStatus: PaymentStatus;
  invoice: InvoiceInfo;
  invoiceAvailable: boolean;
  invoiceLabel: string;
  invoiceSubnote: string;
  assessedTotalFormatted: string;
  pendingCount: number;
  onOpenPreview: () => void;
}

export function PaymentCard({
  paymentStatus,
  invoice,
  invoiceAvailable,
  invoiceLabel,
  invoiceSubnote,
  assessedTotalFormatted,
  pendingCount,
  onOpenPreview,
}: PaymentCardProps) {
  const meta = PAYMENT_STATUS_META[paymentStatus];

  const stateClass = {
    neutral: 'border-line bg-surface-subtle text-ink-secondary',
    warning: 'border-pending-border bg-pending-soft text-pending',
    action: 'border-action-border bg-action-soft text-action',
    success: 'border-accent-border bg-accent-soft text-accent',
  }[meta.tone];

  const dotClass = {
    neutral: 'bg-ink-muted',
    warning: 'bg-pending',
    action: 'bg-action',
    success: 'bg-accent',
  }[meta.tone];

  return (
    <aside
      aria-label="Статус оплаты и счёт"
      className="flex h-full flex-col justify-between border-t border-line bg-surface-subtle p-5 sm:p-6 lg:border-t-0 lg:border-l"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium tracking-wide text-ink-muted uppercase">
            Оплата (отдельно)
          </span>
          <span className="font-mono text-[11px] text-ink-muted">{invoice.number}</span>
        </div>

        <div className="mt-3">
          <span
            className={`inline-flex items-center gap-2 border px-2 py-0.5 text-xs font-medium ${stateClass}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} aria-hidden="true" />
            {meta.shortLabel}
          </span>
        </div>

        <h2 className="mt-3 text-[15px] font-semibold text-ink">{meta.label}</h2>
        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{meta.description}</p>

        <div className="mt-5 border-t border-line-subtle pt-4">
          <span className="text-[11px] text-ink-muted">
            {pendingCount > 0 ? 'Оценённая сумма' : 'Сумма по счёту'}
          </span>
          <p className="mt-0.5 tabular-nums text-2xl font-semibold tracking-tight text-ink">
            {assessedTotalFormatted}
          </p>
          {pendingCount > 0 && (
            <p className="mt-1 text-[11px] leading-snug text-pending">
              Предварительно — не включена {pendingCount === 1 ? '1 позиция' : `${pendingCount} поз.`}
            </p>
          )}
        </div>
      </div>

      <div className="no-print mt-5 space-y-2 border-t border-line-subtle pt-4">
        {invoiceAvailable ? (
          <>
            <a
              href={invoice.url}
              download={invoice.filename}
              className="flex w-full items-center justify-center gap-2 border border-accent bg-accent px-4 py-2 text-xs font-semibold text-white transition hover:bg-accent-hover"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{invoiceLabel}</span>
            </a>
            <button
              type="button"
              onClick={onOpenPreview}
              className="flex w-full cursor-pointer items-center justify-center gap-1.5 border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition hover:border-ink hover:text-ink"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Открыть предпросмотр</span>
            </button>
          </>
        ) : (
          <div className="border border-dashed border-line-strong bg-surface px-3 py-2 text-center font-mono text-[11px] text-ink-muted">
            {invoiceLabel}
          </div>
        )}
        <p className="text-[11px] leading-snug text-ink-muted">
          {invoiceSubnote}. Не для реальной оплаты.
        </p>
      </div>
    </aside>
  );
}
