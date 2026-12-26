import {
  AlertCircle,
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  Eye,
  FileWarning,
} from 'lucide-react';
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

  const toneStyles = {
    neutral: {
      badge: 'border-line bg-surface-muted text-ink-secondary',
      Icon: Clock,
      iconColor: 'text-ink-muted',
    },
    warning: {
      badge: 'border-warning-border bg-warning-soft text-warning',
      Icon: FileWarning,
      iconColor: 'text-warning',
    },
    action: {
      badge: 'border-action-border bg-action-soft text-action',
      Icon: AlertCircle,
      iconColor: 'text-action',
    },
    success: {
      badge: 'border-success-border bg-success-soft text-success',
      Icon: CheckCircle2,
      iconColor: 'text-success',
    },
  }[meta.tone];

  const StatusIcon = toneStyles.Icon;

  return (
    <aside
      aria-label="Статус оплаты и счёт"
      className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-xs"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-ink-muted uppercase">
            <CreditCard className="h-4 w-4" aria-hidden="true" />
            <span>Оплата (отдельно)</span>
          </div>
          <span className="text-[11px] font-medium text-ink-muted">№{invoice.number}</span>
        </div>

        <div className="mt-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${toneStyles.badge}`}
          >
            <StatusIcon className={`h-3.5 w-3.5 ${toneStyles.iconColor}`} aria-hidden="true" />
            {meta.shortLabel}
          </span>
        </div>

        <h2 className="mt-3 text-base font-semibold text-ink">{meta.label}</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{meta.description}</p>

        <div className="mt-4 rounded-xl border border-line bg-surface-muted p-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-ink-muted">
              {pendingCount > 0 ? 'Сумма по оценённым позициям' : 'Сумма к оплате'}
            </span>
            <span className="tabular-nums text-lg font-bold text-ink">
              {assessedTotalFormatted}
            </span>
          </div>
          {pendingCount > 0 && (
            <p className="mt-1 text-[11px] leading-snug text-warning">
              Без учёта {pendingCount === 1 ? '1 позиции' : `${pendingCount} позиций`}, ожидающих подбора.
            </p>
          )}
        </div>
      </div>

      <div className="no-print mt-4 space-y-2 border-t border-line pt-4">
        {invoiceAvailable ? (
          <>
            <a
              href={invoice.url}
              download={invoice.filename}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{invoiceLabel}</span>
            </a>
            <button
              type="button"
              onClick={onOpenPreview}
              className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-medium text-ink-secondary transition hover:bg-surface-muted hover:text-ink"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Открыть предпросмотр PDF</span>
            </button>
          </>
        ) : (
          <div className="rounded-lg border border-dashed border-line-strong bg-surface-muted px-3 py-2.5 text-center text-xs font-medium text-ink-muted">
            {invoiceLabel}
          </div>
        )}
        <p className="text-center text-[11px] leading-snug text-ink-muted">
          {invoiceSubnote}. Документ учебный — не для оплаты.
        </p>
      </div>
    </aside>
  );
}
