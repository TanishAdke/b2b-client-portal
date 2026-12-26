import { useState } from 'react';
import { Download, Eye, FileSpreadsheet, FileText } from 'lucide-react';
import type { Locale, Translations } from '../i18n/translations';
import type { ApplicationData, OrderItem, ProcessingStatus } from '../types/application';
import { downloadEnglishInvoicePdf } from '../utils/englishInvoicePdf';
import { downloadPositionsCsv } from '../utils/exports';

interface DocumentsSectionProps {
  application: ApplicationData;
  items: OrderItem[];
  scenarioId: ProcessingStatus;
  invoiceAvailable: boolean;
  locale: Locale;
  t: Translations['documents'];
  onPreviewLang: (lang: Locale) => void;
}

export function DocumentsSection({
  application,
  items,
  scenarioId,
  invoiceAvailable,
  locale,
  t,
  onPreviewLang,
}: DocumentsSectionProps) {
  const [generatingEn, setGeneratingEn] = useState(false);
  const [enError, setEnError] = useState(false);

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

  const isShipped = scenarioId === 'shipped';

  return (
    <section aria-labelledby="documents-heading" className="border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
        <h2
          id="documents-heading"
          className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase"
        >
          {t.heading}
        </h2>
        <span className="font-mono text-xs text-ink-muted">{t.subLabel}</span>
      </div>

      {enError && (
        <p
          role="alert"
          className="mb-3 border-l-[3px] border-action bg-action-soft px-3.5 py-2 text-sm text-action"
        >
          {t.enError}
        </p>
      )}

      <ul className="divide-y divide-line-subtle border-t border-line">
        {/* 1. Original RU Invoice */}
        <li className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <FileText className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-base font-medium text-ink">{t.ruInvoiceTitle}</p>
              <p className="font-mono text-xs break-all text-ink-muted">{t.ruInvoiceMeta}</p>
            </div>
          </div>

          <div className="no-print flex shrink-0 flex-wrap gap-2">
            {invoiceAvailable ? (
              <>
                <button
                  type="button"
                  onClick={() => onPreviewLang('ru')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border border-line-strong bg-surface px-3 py-2 text-sm font-medium text-ink transition hover:border-ink"
                >
                  <Eye className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                  <span>{t.preview}</span>
                </button>
                <a
                  href={application.invoice.url}
                  download={application.invoice.filename}
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-accent bg-accent px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-accent-hover"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.download}</span>
                </a>
              </>
            ) : (
              <span className="inline-flex min-h-[44px] items-center border border-dashed border-line-strong px-3 py-2 font-mono text-xs text-ink-muted">
                {t.unavailable}
              </span>
            )}
          </div>
        </li>

        {/* 2. English Translated Invoice */}
        <li className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <FileText className="mt-0.5 h-5 w-5 shrink-0 text-ink-secondary" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-base font-medium text-ink">{t.enInvoiceTitle}</p>
              <p className="font-mono text-xs break-all text-ink-muted">{t.enInvoiceMeta}</p>
            </div>
          </div>

          <div className="no-print flex shrink-0 flex-wrap gap-2">
            {invoiceAvailable ? (
              <>
                <button
                  type="button"
                  onClick={() => onPreviewLang('en')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border border-line-strong bg-surface px-3 py-2 text-sm font-medium text-ink transition hover:border-ink"
                >
                  <Eye className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                  <span>{t.preview}</span>
                </button>
                <button
                  type="button"
                  disabled={generatingEn}
                  onClick={handleGenerateEn}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border border-line-strong bg-surface px-3.5 py-2 text-sm font-medium text-ink transition hover:border-ink disabled:cursor-wait disabled:opacity-70"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{generatingEn ? t.generatingEn : t.generateEn}</span>
                </button>
              </>
            ) : (
              <span className="inline-flex min-h-[44px] items-center border border-dashed border-line-strong px-3 py-2 font-mono text-xs text-ink-muted">
                {t.unavailable}
              </span>
            )}
          </div>
        </li>

        {/* 3. CSV Specification */}
        <li className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <FileSpreadsheet className="mt-0.5 h-5 w-5 shrink-0 text-ink-secondary" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-base font-medium text-ink">{t.csvTitle}</p>
              <p className="font-mono text-xs break-all text-ink-muted">{t.csvMeta(items.length)}</p>
            </div>
          </div>

          <div className="no-print flex shrink-0">
            <button
              type="button"
              onClick={() => downloadPositionsCsv(items, application.number, locale)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border border-line-strong bg-surface px-3.5 py-2 text-sm font-medium text-ink transition hover:border-ink"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t.download}</span>
            </button>
          </div>
        </li>

        {/* 4. Closing documents placeholder */}
        <li className="flex flex-col gap-3 py-3.5 text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <FileText className="mt-0.5 h-5 w-5 shrink-0 text-line-strong" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-base font-medium text-ink-secondary">{t.closingTitle}</p>
              <p className="text-xs text-ink-muted">
                {isShipped ? t.closingMetaReady : t.closingMetaPending}
              </p>
            </div>
          </div>

          <span className="inline-flex min-h-[44px] shrink-0 items-center border border-dashed border-line px-3 py-2 font-mono text-xs text-ink-muted">
            {t.unavailable}
          </span>
        </li>
      </ul>
    </section>
  );
}
