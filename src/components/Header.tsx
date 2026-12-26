import { Download, Eye, Printer } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { InvoiceInfo } from '../types/application';

interface HeaderProps {
  orderNumber: string;
  supplierName: string;
  invoice: InvoiceInfo;
  invoiceAvailable: boolean;
  t: Translations['header'];
  onOpenPreview: () => void;
}

export function Header({
  orderNumber,
  supplierName,
  invoice,
  invoiceAvailable,
  t,
  onOpenPreview,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
        <div className="flex min-w-0 items-baseline gap-3">
          <span className="truncate text-base font-semibold tracking-tight text-ink">
            {supplierName}
          </span>
          <span className="hidden text-line-strong sm:inline" aria-hidden="true">
            /
          </span>
          <span className="hidden font-mono text-sm font-medium text-ink-muted sm:inline">
            {t.orderPrefix}
            {orderNumber}
          </span>
          <span className="hidden border border-pending-border bg-pending-soft px-2 py-0.5 font-mono text-xs font-medium text-pending md:inline">
            {t.trainingBadge}
          </span>
        </div>

        <nav aria-label={t.navLabel} className="no-print flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            title={t.printTitle}
            className="hidden min-h-[44px] cursor-pointer items-center gap-2 border border-line bg-surface px-3 py-2 text-sm font-medium text-ink-secondary transition hover:border-ink hover:text-ink lg:inline-flex"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>{t.print}</span>
          </button>

          {invoiceAvailable ? (
            <>
              <button
                type="button"
                onClick={onOpenPreview}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-line bg-surface px-3 py-2 text-sm font-medium text-ink transition hover:border-ink"
              >
                <Eye className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                <span className="hidden sm:inline">{t.previewPdf}</span>
                <span className="sm:hidden">{t.previewPdfShort}</span>
              </button>
              <a
                href={invoice.url}
                download={invoice.filename}
                className="inline-flex min-h-[44px] items-center gap-2 border border-accent bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-hover"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.downloadInvoice}</span>
              </a>
            </>
          ) : (
            <span className="inline-flex min-h-[44px] items-center border border-line bg-surface-subtle px-3.5 py-2 font-mono text-xs text-ink-muted">
              {t.invoiceNotIssued}
            </span>
          )}
        </nav>
      </div>
    </header>
  );
}
