import { Download, Eye, Printer } from 'lucide-react';
import type { InvoiceInfo } from '../types/application';

interface HeaderProps {
  orderNumber: string;
  supplierName: string;
  invoice: InvoiceInfo;
  invoiceAvailable: boolean;
  onOpenPreview: () => void;
}

export function Header({
  orderNumber,
  supplierName,
  invoice,
  invoiceAvailable,
  onOpenPreview,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-baseline gap-3">
          <span className="truncate text-sm font-semibold tracking-tight text-ink sm:text-[15px]">
            {supplierName}
          </span>
          <span className="hidden text-line-strong sm:inline" aria-hidden="true">
            /
          </span>
          <span className="hidden font-mono text-xs font-medium text-ink-muted sm:inline">
            №{orderNumber}
          </span>
          <span className="hidden border border-pending-border bg-pending-soft px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-pending uppercase md:inline">
            учебные данные
          </span>
        </div>

        <nav aria-label="Действия с заявкой и счётом" className="no-print flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            title="Распечатать страницу заявки"
            className="hidden cursor-pointer items-center gap-1.5 border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition hover:border-ink hover:text-ink lg:inline-flex"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Печать</span>
          </button>

          {invoiceAvailable ? (
            <>
              <button
                type="button"
                onClick={onOpenPreview}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink transition hover:border-ink sm:px-3"
              >
                <Eye className="h-3.5 w-3.5 text-ink-secondary" aria-hidden="true" />
                <span className="hidden sm:inline">Просмотр PDF</span>
                <span className="sm:hidden">PDF</span>
              </button>
              <a
                href={invoice.url}
                download={invoice.filename}
                className="inline-flex items-center gap-1.5 border border-accent bg-accent px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-accent-hover sm:px-3.5"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Скачать счёт</span>
              </a>
            </>
          ) : (
            <span className="inline-flex items-center border border-line bg-surface-subtle px-3 py-1.5 font-mono text-[11px] text-ink-muted">
              счёт не выставлен
            </span>
          )}
        </nav>
      </div>
    </header>
  );
}
