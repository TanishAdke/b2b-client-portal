import { useEffect, useState } from 'react';
import { Download, Eye } from 'lucide-react';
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={[
        'sticky top-0 z-30 border-b bg-header transition-colors',
        scrolled ? 'border-line-strong' : 'border-line',
      ].join(' ')}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
        <div className="flex min-w-0 items-baseline gap-2.5">
          <span className="truncate text-base font-semibold tracking-tight text-ink">
            {supplierName}
          </span>
          <span className="hidden text-line-strong sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="hidden font-mono text-sm text-ink-muted sm:inline">
            {t.orderPrefix}
            {orderNumber}
          </span>
        </div>

        <nav aria-label={t.navLabel} className="no-print flex shrink-0 items-center gap-2">
          {invoiceAvailable ? (
            <>
              <button
                type="button"
                onClick={onOpenPreview}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[2px] px-3 py-2 text-sm font-medium text-ink-secondary transition hover:text-ink active:translate-y-[0.5px]"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{t.previewPdf}</span>
                <span className="sm:hidden">{t.previewPdfShort}</span>
              </button>
              <a
                href={invoice.url}
                download={invoice.filename}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-accent bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-hover active:translate-y-[0.5px]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.downloadInvoice}</span>
              </a>
            </>
          ) : (
            <span className="inline-flex min-h-[44px] items-center font-mono text-xs text-ink-muted">
              {t.invoiceNotIssued}
            </span>
          )}
        </nav>
      </div>
    </header>
  );
}
