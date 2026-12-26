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
      <h2
        id="documents-heading"
        className="pb-3 font-mono text-xs font-medium tracking-wider text-ink-muted uppercase"
      >
        {t.heading}
      </h2>

      {enError && (
        <p role="alert" className="mb-3 text-sm font-medium text-action">
          {t.enError}
        </p>
      )}

      <ul className="divide-y divide-line-subtle border-t border-line">
        <li className="flex flex-wrap items-center justify-between gap-3 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <FileText className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink">{t.ruInvoiceTitle}</p>
              <p className="font-mono text-xs text-ink-muted">{application.invoice.filename}</p>
            </div>
          </div>
          <div className="no-print flex items-center gap-4">
            {invoiceAvailable ? (
              <>
                <button
                  type="button"
                  onClick={() => onPreviewLang('ru')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-sm text-ink-secondary underline-offset-4 hover:text-ink hover:underline"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>{t.preview}</span>
                </button>
                <a
                  href={application.invoice.url}
                  download={application.invoice.filename}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.download}</span>
                </a>
              </>
            ) : (
              <span className="font-mono text-xs text-ink-muted">{t.unavailable}</span>
            )}
          </div>
        </li>

        <li className="flex flex-wrap items-center justify-between gap-3 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <FileText className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink">{t.enInvoiceTitle}</p>
              <p className="font-mono text-xs text-ink-muted">invoice-demo-en.pdf</p>
            </div>
          </div>
          <div className="no-print flex items-center gap-4">
            {invoiceAvailable ? (
              <>
                <button
                  type="button"
                  onClick={() => onPreviewLang('en')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-sm text-ink-secondary underline-offset-4 hover:text-ink hover:underline"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>{t.preview}</span>
                </button>
                <button
                  type="button"
                  disabled={generatingEn}
                  onClick={handleGenerateEn}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline disabled:cursor-wait disabled:opacity-70"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{generatingEn ? t.generatingEn : t.download}</span>
                </button>
              </>
            ) : (
              <span className="font-mono text-xs text-ink-muted">{t.unavailable}</span>
            )}
          </div>
        </li>

        <li className="flex flex-wrap items-center justify-between gap-3 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <FileSpreadsheet className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink">{t.csvTitle}</p>
              <p className="font-mono text-xs text-ink-muted">positions-{application.number}.csv</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => downloadPositionsCsv(items, application.number, locale)}
            className="no-print inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{t.download}</span>
          </button>
        </li>

        <li className="flex flex-wrap items-center justify-between gap-3 py-3 text-ink-muted">
          <div className="flex min-w-0 items-center gap-3">
            <FileText className="h-4 w-4 shrink-0 text-line-strong" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink-secondary">{t.closingTitle}</p>
              <p className="text-xs text-ink-muted">
                {isShipped ? t.closingMetaReady : t.closingMetaPending}
              </p>
            </div>
          </div>
          <span className="font-mono text-xs text-ink-muted">{t.unavailable}</span>
        </li>
      </ul>
    </section>
  );
}
