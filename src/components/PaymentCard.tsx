import { useState } from 'react';
import { Download } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { ApplicationData, PaymentStatus } from '../types/application';
import { downloadEnglishInvoicePdf } from '../utils/englishInvoicePdf';

interface PaymentCardProps {
  application: ApplicationData;
  paymentStatus: PaymentStatus;
  invoiceAvailable: boolean;
  invoiceLabel: string;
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

  const dotClass = {
    neutral: 'bg-ink-muted',
    warning: 'bg-pending',
    action: 'bg-action',
    success: 'bg-accent',
  }[meta.tone];

  const statusTextClass = {
    neutral: 'text-ink-secondary',
    warning: 'text-pending',
    action: 'text-action',
    success: 'text-accent',
  }[meta.tone];

  return (
    <aside
      aria-label={t.paymentCard.ariaLabel}
      className="flex h-full flex-col justify-between border-t border-line bg-surface-subtle p-6 sm:p-7 lg:border-t-0 lg:border-l"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
            {t.paymentCard.heading}
          </span>
          <span className="font-mono text-xs text-ink-muted">{invoice.number}</span>
        </div>

        <p className={`mt-3 inline-flex items-center gap-2 text-sm font-semibold ${statusTextClass}`}>
          <span className={`h-2 w-2 rounded-full ${dotClass}`} aria-hidden="true" />
          {meta.shortLabel}
        </p>

        <div className="mt-5">
          <span className="text-xs text-ink-muted">
            {pendingCount > 0 ? t.paymentCard.assessedLabel : t.paymentCard.totalLabel}
          </span>
          <p className="mt-1 tabular-nums text-3xl font-semibold tracking-tight text-ink sm:text-[34px]">
            {assessedTotalFormatted}
          </p>
          {pendingCount > 0 && (
            <p className="mt-1.5 text-sm leading-snug text-pending">
              {t.paymentCard.preliminaryNote(pendingCount)}
            </p>
          )}
          {invoiceAvailable && paymentStatus !== 'paid' && (
            <p className="mt-2 font-mono text-xs text-ink-muted">
              {t.paymentCard.priceLockNote}
            </p>
          )}
        </div>
      </div>

      <div className="no-print mt-6 pt-5">
        {invoiceAvailable ? (
          <>
            <a
              href={invoice.url}
              download={invoice.filename}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] border border-accent bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-hover active:translate-y-[0.5px]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{invoiceLabel}</span>
            </a>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={onOpenPreview}
                className="min-h-[44px] cursor-pointer text-sm font-medium text-ink-secondary underline-offset-4 transition hover:text-ink hover:underline"
              >
                {t.paymentCard.openPreview}
              </button>
              <button
                type="button"
                disabled={generatingEn}
                onClick={handleGenerateEn}
                className="min-h-[44px] cursor-pointer font-mono text-xs font-medium text-ink-secondary underline-offset-4 transition hover:text-ink hover:underline disabled:cursor-wait disabled:opacity-70"
              >
                {generatingEn ? t.paymentCard.generatingEnPdf : 'EN PDF ↓'}
              </button>
            </div>

            {enError && (
              <p role="alert" className="mt-1 text-xs font-medium text-action">
                {t.paymentCard.enPdfError}
              </p>
            )}
          </>
        ) : (
          <div className="flex min-h-[44px] items-center justify-center border border-dashed border-line-strong bg-surface px-3 py-2 text-center font-mono text-xs text-ink-muted">
            {invoiceLabel}
          </div>
        )}
      </div>
    </aside>
  );
}
