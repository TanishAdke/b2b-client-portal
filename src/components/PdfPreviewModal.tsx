import { useEffect, useRef } from 'react';
import { Download, Printer, X } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { ApplicationData } from '../types/application';
import { calculateAssessedTotalKopecks, formatRubFromKopecks } from '../utils/calculations';

interface PdfPreviewModalProps {
  open: boolean;
  application: ApplicationData;
  t: Translations['pdfModal'];
  onClose: () => void;
}

export function PdfPreviewModal({ open, application, t, onClose }: PdfPreviewModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    if (e.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();
    const isInside =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;

    if (!isInside) {
      onClose();
    }
  };

  const matchedItems = application.items.filter(
    (item) => item.status === 'matched' && item.unitPriceKopecks !== null && item.lineTotalKopecks !== null
  );
  const pendingItems = application.items.filter((item) => item.status !== 'matched');
  const invoiceTotalKopecks = calculateAssessedTotalKopecks(matchedItems);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="pdf-modal-title"
      className="m-auto max-h-[92vh] w-[min(96vw,880px)] max-w-none overflow-hidden border border-ink bg-surface p-0 text-ink backdrop:bg-neutral-900/60"
    >
      <div className="flex h-full max-h-[92vh] flex-col">
        {/* Top bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h2 id="pdf-modal-title" className="truncate font-mono text-sm font-semibold text-ink">
              {application.invoice.number} · {application.invoice.filename}
            </h2>
            <p className="text-xs text-pending">{t.subtitle}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden min-h-[44px] cursor-pointer items-center gap-1.5 border border-line-strong bg-surface px-3 py-2 text-sm font-medium text-ink transition hover:border-ink sm:inline-flex"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>{t.print}</span>
            </button>
            <a
              href={application.invoice.url}
              download={application.invoice.filename}
              className="inline-flex min-h-[44px] items-center gap-1.5 border border-accent bg-accent px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-accent-hover"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t.download}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeAria}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-line text-ink-secondary transition hover:border-ink hover:text-ink"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Built-in faithful invoice preview sheet (never triggers browser auto-download) */}
        <div className="flex-1 overflow-y-auto bg-surface-muted p-4 sm:p-6">
          <article
            aria-label={t.iframeTitle(application.invoice.number)}
            className="mx-auto max-w-[780px] border border-line bg-surface p-6 text-ink sm:p-10"
          >
            <header className="space-y-1">
              <h3 className="text-2xl font-bold tracking-tight text-ink sm:text-[26px]">
                УЧЕБНЫЙ СЧЁТ
              </h3>
              <p className="font-mono text-sm font-semibold text-ink-secondary">
                {application.invoice.number} / Заявка №{application.number}
              </p>
            </header>

            <div className="mt-5 border border-pending-border bg-pending-soft px-4 py-3 text-xs font-semibold tracking-wide text-ink uppercase sm:text-sm">
              ВЫМЫШЛЕННЫЕ ДАННЫЕ. НЕ ДЛЯ РЕАЛЬНЫХ ПЛАТЕЖЕЙ.
            </div>

            <div className="mt-5 space-y-1 text-sm leading-relaxed text-ink-secondary">
              <p>
                <span className="font-medium text-ink">Поставщик:</span> {application.supplier.name}{' '}
                (вымышленная организация).
              </p>
              <p>
                <span className="font-medium text-ink">Плательщик:</span> {application.payer.name}
              </p>
              <p className="font-mono text-xs sm:text-sm">
                Тестовые ИНН {application.payer.inn} / КПП {application.payer.kpp}
              </p>
              <p>
                {application.payer.address} / {application.payer.email}
              </p>
              <p>Банковские реквизиты не указаны: документ учебный.</p>
            </div>

            <div className="mt-6 overflow-x-auto border-t border-line">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-surface-subtle font-mono text-xs font-medium text-ink-muted">
                    <th scope="col" className="py-2.5 pr-2 pl-2">
                      №
                    </th>
                    <th scope="col" className="py-2.5 pr-3">
                      Товар поставщика
                    </th>
                    <th scope="col" className="py-2.5 pr-3 text-right whitespace-nowrap">
                      Кол-во
                    </th>
                    <th scope="col" className="py-2.5 pr-3 text-right whitespace-nowrap">
                      Цена, руб.
                    </th>
                    <th scope="col" className="py-2.5 pr-2 text-right whitespace-nowrap">
                      Сумма, руб.
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-subtle">
                  {matchedItems.map((item) => (
                    <tr key={item.id}>
                      <td className="py-2.5 pr-2 pl-2 font-mono text-xs text-ink-muted">
                        {item.id}
                      </td>
                      <td className="min-w-[200px] py-2.5 pr-3 break-words text-ink">
                        {item.supplierName}
                      </td>
                      <td className="py-2.5 pr-3 text-right whitespace-nowrap font-mono text-xs text-ink">
                        {item.quantity} {item.unit}
                      </td>
                      <td className="py-2.5 pr-3 text-right whitespace-nowrap tabular-nums text-ink-secondary">
                        {formatRubFromKopecks(item.unitPriceKopecks!).replace(/\s?₽$/, '')}
                      </td>
                      <td className="py-2.5 pr-2 text-right whitespace-nowrap tabular-nums font-medium text-ink">
                        {formatRubFromKopecks(item.lineTotalKopecks!).replace(/\s?₽$/, '')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 border-t-2 border-ink pt-4 text-right">
              <p className="tabular-nums text-xl font-bold text-ink sm:text-2xl">
                Итого к оплате:{' '}
                {formatRubFromKopecks(invoiceTotalKopecks).replace(/\s?₽$/, '')} руб.
              </p>
              <p className="mt-1 text-left text-xs text-ink-secondary sm:text-sm">
                Учебная сумма; отдельное начисление НДС не предусмотрено.
              </p>
            </div>

            <div className="mt-5 space-y-1.5 border-t border-line-subtle pt-4 text-xs leading-relaxed text-ink-secondary sm:text-sm">
              {pendingItems.map((item) => (
                <p key={item.id}>
                  Позиция {item.id}: {item.clientName}, {item.quantity} {item.unit} — ожидает
                  подбора, в счёт и итог не включена.
                </p>
              ))}
              <p>
                В счёт включены только {matchedItems.length} подобранных позиций. Сроки отгрузки по
                каждой позиции приведены в order.json. Статус оплаты: не оплачено.
              </p>
            </div>

            <footer className="mt-8 flex items-center justify-between border-t border-line pt-3 font-mono text-xs text-ink-muted">
              <span>Учебный документ / Вымышленные реквизиты / Не для реальных платежей</span>
              <span>1 / 1</span>
            </footer>
          </article>
        </div>

        <p className="no-print border-t border-line bg-surface-subtle px-4 py-2.5 text-xs text-ink-muted sm:px-5">
          {t.fallbackHint}
        </p>
      </div>
    </dialog>
  );
}
