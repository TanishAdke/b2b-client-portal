import { Download } from 'lucide-react';
import type { InvoiceInfo } from '../types/application';

interface MobileInvoiceBarProps {
  invoice: InvoiceInfo;
  invoiceAvailable: boolean;
  assessedTotalFormatted: string;
  pendingCount: number;
  prelimLabel: string;
  downloadLabel: string;
}

export function MobileInvoiceBar({
  invoice,
  invoiceAvailable,
  assessedTotalFormatted,
  pendingCount,
  prelimLabel,
  downloadLabel,
}: MobileInvoiceBarProps) {
  if (!invoiceAvailable) return null;

  return (
    <div className="no-print fixed right-0 bottom-0 left-0 z-20 border-t border-line-strong bg-header px-4 py-2.5 md:hidden">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="tabular-nums text-lg font-semibold leading-tight text-ink">
            {assessedTotalFormatted}
          </p>
          {pendingCount > 0 && (
            <p className="font-mono text-xs text-pending">{prelimLabel}</p>
          )}
        </div>

        <a
          href={invoice.url}
          download={invoice.filename}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[2px] border border-accent bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-hover active:translate-y-[0.5px]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>{downloadLabel}</span>
        </a>
      </div>
    </div>
  );
}
