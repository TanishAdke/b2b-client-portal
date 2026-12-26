import { useEffect, useRef, useState } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  ENGLISH_INVOICE_META,
  ENGLISH_ITEM_NAMES,
  formatEnNumberFromKopecks,
} from '../data/englishInvoice';
import type { Locale, Translations } from '../i18n/translations';
import type { ApplicationData } from '../types/application';
import { calculateAssessedTotalKopecks, formatRubFromKopecks } from '../utils/calculations';
import { downloadEnglishInvoicePdf } from '../utils/englishInvoicePdf';

interface PdfPreviewModalProps {
  open: boolean;
  initialLang: Locale;
  application: ApplicationData;
  t: Translations['pdfModal'];
  onClose: () => void;
}

export function PdfPreviewModal({
  open,
  initialLang,
  application,
  t,
  onClose,
}: PdfPreviewModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [docLang, setDocLang] = useState<Locale>(initialLang);
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setDocLang(initialLang);
      setGenError(false);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, initialLang]);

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

  const handleDownloadEnglish = async () => {
    setGenerating(true);
    setGenError(false);
    try {
      await downloadEnglishInvoicePdf(application);
    } catch {
      setGenError(true);
    } finally {
      setGenerating(false);
    }
  };

  const matchedItems = application.items.filter(
    (item) =>
      item.status === 'matched' &&
      item.unitPriceKopecks !== null &&
      item.lineTotalKopecks !== null
  );
  const pendingItems = application.items.filter((item) => item.status !== 'matched');
  const invoiceTotalKopecks = calculateAssessedTotalKopecks(matchedItems);
  const isEn = docLang === 'en';

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="pdf-modal-title"
      className="m-auto max-h-[92vh] w-[min(96vw,920px)] max-w-none overflow-hidden border border-ink bg-surface p-0 text-ink backdrop:bg-neutral-900/60"
    >
      <div className="flex h-full max-h-[92vh] flex-col">
        {/* Top bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h2 id="pdf-modal-title" className="truncate font-mono text-sm font-semibold text-ink">
              {application.invoice.number} ·{' '}
              {isEn ? ENGLISH_INVOICE_META.outputFilename : application.invoice.filename}
            </h2>
            <p className="text-xs text-pending">{t.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Document language switcher */}
            <div role="group" aria-label={t.langGroupAria} className="inline-flex">
              <button
                type="button"
                onClick={() => {
                  setDocLang('ru');
                  setGenError(false);
                }}
                aria-pressed={!isEn}
                className={[
                  'min-h-[44px] cursor-pointer border px-3 py-2 font-mono text-xs font-medium transition',
                  !isEn
                    ? 'border-ink bg-ink text-white'
                    : 'border-line-strong bg-surface text-ink-secondary hover:border-ink hover:text-ink',
                ].join(' ')}
              >
                {t.langRu}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDocLang('en');
                  setGenError(false);
                }}
                aria-pressed={isEn}
                className={[
                  '-ml-px min-h-[44px] cursor-pointer border px-3 py-2 font-mono text-xs font-medium transition',
                  isEn
                    ? 'border-ink bg-ink text-white'
                    : 'border-line-strong bg-surface text-ink-secondary hover:border-ink hover:text-ink',
                ].join(' ')}
              >
                {t.langEn}
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden min-h-[44px] cursor-pointer items-center gap-1.5 border border-line-strong bg-surface px-3 py-2 text-sm font-medium text-ink transition hover:border-ink sm:inline-flex"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>{t.print}</span>
            </button>

            {isEn ? (
              <button
                type="button"
                disabled={generating}
                onClick={handleDownloadEnglish}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border border-accent bg-accent px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-accent-hover disabled:cursor-wait disabled:opacity-70"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{generating ? t.generatingEn : t.downloadEn}</span>
              </button>
            ) : (
              <a
                href={application.invoice.url}
                download={application.invoice.filename}
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-accent bg-accent px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-accent-hover"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.download}</span>
              </a>
            )}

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

        {genError && (
          <p
            role="alert"
            className="border-b border-action-border bg-action-soft px-5 py-2.5 text-sm font-medium text-action"
          >
            {t.enError}
          </p>
        )}

        {/* Built-in faithful invoice preview sheet (never triggers browser auto-download) */}
        <div className="flex-1 overflow-y-auto bg-surface-muted p-4 sm:p-6">
          <article
            aria-label={t.iframeTitle(application.invoice.number)}
            className="mx-auto max-w-[780px] border border-line bg-surface p-6 text-ink sm:p-10"
          >
            <header className="space-y-1">
              <h3 className="text-2xl font-bold tracking-tight text-ink sm:text-[26px]">
                {isEn ? ENGLISH_INVOICE_META.title : 'УЧЕБНЫЙ СЧЁТ'}
              </h3>
              <p className="font-mono text-sm font-semibold text-ink-secondary">
                {isEn
                  ? ENGLISH_INVOICE_META.subtitle(application.invoice.number, application.number)
                  : `${application.invoice.number} / Заявка №${application.number}`}
              </p>
            </header>

            <div className="mt-5 border border-pending-border bg-pending-soft px-4 py-3 text-xs font-semibold tracking-wide text-ink uppercase sm:text-sm">
              {isEn
                ? ENGLISH_INVOICE_META.warningBanner
                : 'ВЫМЫШЛЕННЫЕ ДАННЫЕ. НЕ ДЛЯ РЕАЛЬНЫХ ПЛАТЕЖЕЙ.'}
            </div>

            {isEn ? (
              <div className="mt-5 space-y-1 text-sm leading-relaxed text-ink-secondary">
                <p>
                  <span className="font-medium text-ink">{ENGLISH_INVOICE_META.supplierLabel}</span>{' '}
                  {ENGLISH_INVOICE_META.supplierValue}
                </p>
                <p>
                  <span className="font-medium text-ink">{ENGLISH_INVOICE_META.payerLabel}</span>{' '}
                  {ENGLISH_INVOICE_META.payerValue}
                </p>
                <p className="font-mono text-xs sm:text-sm">
                  {ENGLISH_INVOICE_META.taxIds(application.payer.inn, application.payer.kpp)}
                </p>
                <p>{ENGLISH_INVOICE_META.addressLine(application.payer.email)}</p>
                <p>{ENGLISH_INVOICE_META.noBankDetails}</p>
              </div>
            ) : (
              <div className="mt-5 space-y-1 text-sm leading-relaxed text-ink-secondary">
                <p>
                  <span className="font-medium text-ink">Поставщик:</span>{' '}
                  {application.supplier.name} (вымышленная организация).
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
            )}

            <div className="mt-6 overflow-x-auto border-t border-line">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-surface-subtle font-mono text-xs font-medium text-ink-muted">
                    <th scope="col" className="py-2.5 pr-2 pl-2">
                      {isEn ? ENGLISH_INVOICE_META.columns.num : '№'}
                    </th>
                    <th scope="col" className="py-2.5 pr-3">
                      {isEn ? ENGLISH_INVOICE_META.columns.product : 'Товар поставщика'}
                    </th>
                    <th scope="col" className="py-2.5 pr-3 text-right whitespace-nowrap">
                      {isEn ? ENGLISH_INVOICE_META.columns.qty : 'Кол-во'}
                    </th>
                    <th scope="col" className="py-2.5 pr-3 text-right whitespace-nowrap">
                      {isEn ? ENGLISH_INVOICE_META.columns.unitPrice : 'Цена, руб.'}
                    </th>
                    <th scope="col" className="py-2.5 pr-2 text-right whitespace-nowrap">
                      {isEn ? ENGLISH_INVOICE_META.columns.lineTotal : 'Сумма, руб.'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-subtle">
                  {matchedItems.map((item) => (
                    <tr key={item.id}>
                      <td className="py-2.5 pr-2 pl-2 font-mono text-xs text-ink-muted">
                        {item.id}
                      </td>
                      <td className="min-w-[210px] py-2.5 pr-3 break-words text-ink">
                        {isEn ? (
                          <div>
                            <p className="font-medium">
                              {ENGLISH_ITEM_NAMES[item.id] ?? item.supplierName}
                            </p>
                            <p className="mt-0.5 text-xs text-ink-muted">
                              {item.supplierSku ? `${item.supplierSku} · ` : ''}
                              {item.supplierName}
                            </p>
                          </div>
                        ) : (
                          item.supplierName
                        )}
                      </td>
                      <td className="py-2.5 pr-3 text-right whitespace-nowrap font-mono text-xs text-ink">
                        {item.quantity} {isEn ? ENGLISH_INVOICE_META.unitShort : item.unit}
                      </td>
                      <td className="py-2.5 pr-3 text-right whitespace-nowrap tabular-nums text-ink-secondary">
                        {isEn
                          ? formatEnNumberFromKopecks(item.unitPriceKopecks!)
                          : formatRubFromKopecks(item.unitPriceKopecks!).replace(/\s?₽$/, '')}
                      </td>
                      <td className="py-2.5 pr-2 text-right whitespace-nowrap tabular-nums font-medium text-ink">
                        {isEn
                          ? formatEnNumberFromKopecks(item.lineTotalKopecks!)
                          : formatRubFromKopecks(item.lineTotalKopecks!).replace(/\s?₽$/, '')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 border-t-2 border-ink pt-4 text-right">
              <p className="tabular-nums text-xl font-bold text-ink sm:text-2xl">
                {isEn
                  ? `${ENGLISH_INVOICE_META.totalLabel} ${formatEnNumberFromKopecks(invoiceTotalKopecks)} RUB`
                  : `Итого к оплате: ${formatRubFromKopecks(invoiceTotalKopecks).replace(/\s?₽$/, '')} руб.`}
              </p>
              <p className="mt-1 text-left text-xs text-ink-secondary sm:text-sm">
                {isEn
                  ? ENGLISH_INVOICE_META.vatNote
                  : 'Учебная сумма; отдельное начисление НДС не предусмотрено.'}
              </p>
            </div>

            <div className="mt-5 space-y-1.5 border-t border-line-subtle pt-4 text-xs leading-relaxed text-ink-secondary sm:text-sm">
              {pendingItems.map((item) => (
                <p key={item.id} className={isEn ? 'font-medium text-pending' : ''}>
                  {isEn
                    ? ENGLISH_INVOICE_META.pendingPrefix(
                        item.id,
                        ENGLISH_ITEM_NAMES[item.id] ?? item.clientName,
                        item.clientName,
                        item.quantity
                      )
                    : `Позиция ${item.id}: ${item.clientName}, ${item.quantity} ${item.unit} — ожидает подбора, в счёт и итог не включена.`}
                </p>
              ))}
              <p>
                {isEn
                  ? ENGLISH_INVOICE_META.footerSummary(matchedItems.length)
                  : `В счёт включены только ${matchedItems.length} подобранных позиций. Сроки отгрузки по каждой позиции приведены в order.json. Статус оплаты: не оплачено.`}
              </p>
            </div>

            <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 font-mono text-xs text-ink-muted">
              <span>
                {isEn
                  ? ENGLISH_INVOICE_META.pageFooterLeft
                  : 'Учебный документ / Вымышленные реквизиты / Не для реальных платежей'}
              </span>
              <span>1 / 1</span>
            </footer>
          </article>
        </div>

        <p className="no-print border-t border-line bg-surface-subtle px-4 py-2.5 text-xs text-ink-muted sm:px-5">
          {isEn ? t.enFallbackHint : t.fallbackHint}
        </p>
      </div>
    </dialog>
  );
}
