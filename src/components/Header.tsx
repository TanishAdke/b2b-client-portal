import { Download, Eye, FileText, Package } from 'lucide-react';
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
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-xs"
            aria-hidden="true"
          >
            <Package className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="truncate text-sm font-semibold text-ink sm:text-base">
                {supplierName}
              </span>
              <span className="inline-flex items-center rounded-full border border-warning-border bg-warning-soft px-2 py-0.5 text-[11px] font-medium text-warning">
                Учебные данные
              </span>
            </div>
            <p className="text-xs text-ink-muted sm:text-sm">
              Кабинет покупателя · Заявка №{orderNumber}
            </p>
          </div>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          {invoiceAvailable ? (
            <>
              <button
                type="button"
                onClick={onOpenPreview}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 py-2 text-sm font-medium text-ink transition hover:bg-surface-muted"
              >
                <Eye className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                <span className="hidden sm:inline">Просмотр счёта</span>
                <span className="sm:hidden">PDF</span>
              </button>
              <a
                href={invoice.url}
                download={invoice.filename}
                className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-hover"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Скачать счёт (PDF)</span>
              </a>
            </>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-muted px-3.5 py-2 text-sm font-medium text-ink-muted">
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Счёт формируется</span>
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
