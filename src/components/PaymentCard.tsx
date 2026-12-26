import { useState } from 'react';
import { Download, Eye, FileText } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { ApplicationData, PaymentStatus } from '../types/application';
import { downloadEnglishInvoicePdf } from '../utils/englishInvoicePdf';

interface PaymentCardProps {
  application: ApplicationData;
  paymentStatus: PaymentStatus;
  invoiceAvailable: boolean;
  invoiceLabel: string;
  invoiceSubnote: string;
  assessedTotalFormatted: string;
  pendingCount: number;
  t: Translations;
  onOpenPreview: () => void;
}

export function PaymentCard({
  application,
  paymentStatus,
  invoiceAvailable,
  invoiceLabel,
  invoiceSubnote,
  assessedTotalFormatted,
  pendingCount,
  t,
  onOpenPreview,
}: PaymentCardProps) {
  const [generatingEn, setGeneratingEn] = useState(false);
  const [enError, setEnError] = useState(false);

  const invoice = application.invoice;
  const meta = t.payment[paymentStatus];

  const handleGenerateEn = async () => {
    setGeneratingEn(true);
    setEnError(false);
    try {
      await downloadEnglishInvoicePdf(application);
    } catch {
      setEnError(true);
    } finally {
      setGeneratingEn(false);
    }
  };

  const stateClass = {
    neutral: 'border-line bg-surface text-ink-secondary',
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
      aria-label={t.paymentCard.ariaLabel}
      className="flex h-full flex-col justify-between border-t border-line bg-surface-subtle p-5 sm:p-6 lg:border-t-0 lg:border-l"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-medium tracking-wide text-ink-muted uppercase">
            {t.paymentCard.heading}
          </span>
          <span className="font-mono text-xs text-ink-muted">{invoice.number}</span>
        </div>

        <div className="mt-3">
          <span
            className={`inline-flex items-center gap-2 border px-2.5 py-1 text-xs font-semibold ${stateClass}`}
          >
            <span className={`h-2 w-2 rounded-full ${dotClass}`} aria-hidden="true" />
            {meta.shortLabel}
          </span>
        </div>

        <h2 className="mt-3 text-base font-semibold text-ink">{meta.label}</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{meta.description}</p>

        <div className="mt-5 border-t border-line-subtle pt-4">
          <span className="text-xs text-ink-muted">
            {pendingCount > 0 ? t.paymentCard.assessedLabel : t.paymentCard.totalLabel}
          </span>
          <p className="mt-0.5 tabular-nums text-2xl font-semibold tracking-tight text-ink">
            {assessedTotalFormatted}
          </p>
          {pendingCount > 0 && (
            <p className="mt-1 text-xs leading-snug text-pending">
              {t.paymentCard.preliminaryNote(pendingCount)}
            </p>
          )}
          {invoiceAvailable && paymentStatus !== 'paid' && (
            <p className="mt-2.5 border-t border-line-subtle pt-2.5 font-mono text-xs text-ink-muted">
              <span className="text-ink-secondary">{t.paymentCard.priceLockLabel}:</span>{' '}
              {t.paymentCard.priceLockNote}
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
              className="flex min-h-[44px] w-full items-center justify-center gap-2 border border-accent bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-hover"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{invoiceLabel}</span>
            </a>
            <button
              type="button"
              onClick={onOpenPreview}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 border border-line-strong bg-surface px-3 py-2 text-sm font-medium text-ink transition hover:border-ink"
            >
              <Eye className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
              <span>{t.paymentCard.openPreview}</span>
            </button>
            <button
              type="button"
              disabled={generatingEn}
              onClick={handleGenerateEn}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 border border-line bg-surface px-3 py-2 text-sm font-medium text-ink-secondary transition hover:border-ink hover:text-ink disabled:cursor-wait disabled:opacity-70"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>
                {generatingEn ? t.paymentCard.generatingEnPdf : t.paymentCard.downloadEnPdf}
              </span>
            </button>
            {enError && (
              <p role="alert" className="text-xs font-medium text-action">
                {t.paymentCard.enPdfError}
              </p>
            )}
          </>
        ) : (
          <div className="flex min-h-[44px] items-center justify-center border border-dashed border-line-strong bg-surface px-3 py-2 text-center font-mono text-xs text-ink-muted">
            {invoiceLabel}
          </div>
        )}
        <p className="text-xs leading-snug text-ink-muted">
          {invoiceSubnote}. {t.paymentCard.trainingNote}
        </p>
      </div>
    </aside>
  );
}
