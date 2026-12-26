import {
  ENGLISH_ITEM_NAMES,
  formatEnNumberFromKopecks,
} from '../data/englishInvoice';
import { localizeShippingEta, type Locale } from '../i18n/translations';
import type { ApplicationData, OrderItem } from '../types/application';
import {
  calculateAssessedTotalKopecks,
  formatRubFromKopecks,
} from './calculations';

export type SortMode =
  | 'default'
  | 'sum_desc'
  | 'sum_asc'
  | 'price_desc'
  | 'qty_desc'
  | 'eta_asc';

/**
 * Извлекает первое число из срока отгрузки ("2-3 рабочих дня" -> 2) для сортировки.
 */
function parseEtaStartDays(eta: string | null): number {
  if (!eta) return Number.POSITIVE_INFINITY;
  const match = eta.match(/(\d+)/);
  return match ? Number(match[1]) : Number.POSITIVE_INFINITY;
}

/**
 * Сортирует позиции по выбранному критерию.
 * Необработанные позиции (null цена/сумма/срок) всегда остаются внизу и никогда не трактуются как 0.
 */
export function sortOrderItems(items: OrderItem[], mode: SortMode): OrderItem[] {
  const copy = [...items];
  if (mode === 'default') {
    return copy.sort((a, b) => a.id - b.id);
  }

  return copy.sort((a, b) => {
    const aPending = a.status !== 'matched' || a.isDemoPlaceholder;
    const bPending = b.status !== 'matched' || b.isDemoPlaceholder;

    if (mode === 'sum_desc' || mode === 'sum_asc') {
      if (aPending !== bPending) return aPending ? 1 : -1;
      const aVal = a.lineTotalKopecks ?? -1;
      const bVal = b.lineTotalKopecks ?? -1;
      if (aVal === bVal) return a.id - b.id;
      return mode === 'sum_desc' ? bVal - aVal : aVal - bVal;
    }

    if (mode === 'price_desc') {
      if (aPending !== bPending) return aPending ? 1 : -1;
      const aVal = a.unitPriceKopecks ?? -1;
      const bVal = b.unitPriceKopecks ?? -1;
      if (aVal === bVal) return a.id - b.id;
      return bVal - aVal;
    }

    if (mode === 'qty_desc') {
      if (a.quantity === b.quantity) return a.id - b.id;
      return b.quantity - a.quantity;
    }

    if (mode === 'eta_asc') {
      const aDays = parseEtaStartDays(a.shippingEta);
      const bDays = parseEtaStartDays(b.shippingEta);
      if (aDays === bDays) return a.id - b.id;
      return aDays - bDays;
    }

    return a.id - b.id;
  });
}

export interface ShippingBatch {
  key: string;
  label: string;
  isPending: boolean;
  items: OrderItem[];
  subtotalKopecks: number;
}

/**
 * Группирует позиции по срокам отгрузки (раздельные поставки / split shipments).
 */
export function groupItemsByShipping(items: OrderItem[], locale: Locale): ShippingBatch[] {
  const matchedBuckets = new Map<string, OrderItem[]>();
  const pendingItems: OrderItem[] = [];

  for (const item of items) {
    if (item.status === 'matched' && item.shippingEta) {
      const existing = matchedBuckets.get(item.shippingEta) ?? [];
      existing.push(item);
      matchedBuckets.set(item.shippingEta, existing);
    } else {
      pendingItems.push(item);
    }
  }

  const sortedEntries = Array.from(matchedBuckets.entries()).sort(
    ([etaA], [etaB]) => parseEtaStartDays(etaA) - parseEtaStartDays(etaB)
  );

  const batches: ShippingBatch[] = sortedEntries.map(([eta, groupItems], idx) => ({
    key: eta,
    label:
      locale === 'en'
        ? `Batch ${idx + 1} · ${localizeShippingEta(eta, 'en')}`
        : `Партия ${idx + 1} · ${localizeShippingEta(eta, 'ru')}`,
    isPending: false,
    items: groupItems,
    subtotalKopecks: calculateAssessedTotalKopecks(groupItems),
  }));

  if (pendingItems.length > 0) {
    batches.push({
      key: '__pending__',
      label:
        locale === 'en'
          ? 'Awaiting sourcing · lead time TBD'
          : 'Ожидают подбора · срок уточняется',
      isPending: true,
      items: pendingItems,
      subtotalKopecks: 0,
    });
  }

  return batches;
}

function escapeCsvCell(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (/[",;\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Генерирует RFC 4180 CSV с UTF-8 BOM, чтобы Excel в Windows/macOS корректно открывал кириллицу.
 * Пустые поля необработанной позиции №10 остаются пустыми (не подставляется 0).
 */
export function buildPositionsCsv(items: OrderItem[], locale: Locale): string {
  const header =
    locale === 'en'
      ? [
          'No',
          'Client request',
          'Supplier offer',
          'SKU',
          'Qty',
          'Unit',
          'Unit price (RUB)',
          'Line total (RUB)',
          'Dispatch ETA',
          'Status',
        ]
      : [
          '№',
          'Ваша заявка',
          'Предложение поставщика',
          'Артикул',
          'Кол-во',
          'Ед.',
          'Цена, руб.',
          'Сумма, руб.',
          'Срок отгрузки',
          'Статус',
        ];

  const rows = items.map((item) => {
    const isMatched = item.status === 'matched';
    const unitPrice =
      isMatched && item.unitPriceKopecks !== null
        ? (item.unitPriceKopecks / 100).toFixed(2)
        : '';
    const lineTotal =
      isMatched && item.lineTotalKopecks !== null
        ? (item.lineTotalKopecks / 100).toFixed(2)
        : '';
    const eta = item.shippingEta ? localizeShippingEta(item.shippingEta, locale) : '';
    const statusText = item.isDemoPlaceholder
      ? locale === 'en'
        ? 'demo placeholder'
        : 'демо-пример'
      : isMatched
        ? locale === 'en'
          ? 'matched'
          : 'подобрано'
        : locale === 'en'
          ? 'pending'
          : 'ожидает подбора';

    return [
      item.id,
      item.clientName,
      item.supplierName ?? '',
      item.supplierSku ?? '',
      item.quantity,
      item.unit,
      unitPrice,
      lineTotal,
      eta,
      statusText,
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  return '\uFEFF' + [header.map(escapeCsvCell).join(','), ...rows].join('\r\n');
}

export function downloadPositionsCsv(
  items: OrderItem[],
  orderNumber: string,
  locale: Locale
): void {
  const csv = buildPositionsCsv(items, locale);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  try {
    const link = document.createElement('a');
    link.href = url;
    link.download = `positions-${orderNumber}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  } finally {
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

/**
 * Формирует компактную текстовую сводку заявки для вставки в почту, Telegram или чат согласования.
 */
export function buildPlainTextSummary(
  application: ApplicationData,
  items: OrderItem[],
  locale: Locale
): string {
  const matched = items.filter((i) => i.status === 'matched');
  const pending = items.filter((i) => i.status !== 'matched');
  const totalKopecks = calculateAssessedTotalKopecks(matched);
  const totalStr =
    locale === 'en'
      ? `${formatEnNumberFromKopecks(totalKopecks)} RUB`
      : formatRubFromKopecks(totalKopecks).replace(/\u00a0/g, ' ');

  const lines: string[] =
    locale === 'en'
      ? [
          `Request #${application.number} (Invoice ${application.invoice.number})`,
          `Buyer: ${application.payer.name} (INN ${application.payer.inn})`,
          `Matched: ${matched.length} of ${items.length} | Assessed subtotal: ${totalStr} (preliminary)`,
          '',
        ]
      : [
          `Заявка №${application.number} (Счёт ${application.invoice.number})`,
          `Покупатель: ${application.payer.name} (ИНН ${application.payer.inn})`,
          `Подобрано: ${matched.length} из ${items.length} | Сумма оценённых: ${totalStr} (предварительно)`,
          '',
        ];

  for (const item of items) {
    if (item.status === 'matched' && item.lineTotalKopecks !== null) {
      const sum =
        locale === 'en'
          ? `${formatEnNumberFromKopecks(item.lineTotalKopecks)} RUB`
          : formatRubFromKopecks(item.lineTotalKopecks, { hideZeroDecimals: true }).replace(
              /\u00a0/g,
              ' '
            );
      const sku = item.supplierSku ? ` [${item.supplierSku}]` : '';
      lines.push(
        `${item.id}. ${item.supplierName}${sku} — ${item.quantity} ${item.unit} — ${sum}`
      );
    } else {
      const statusLabel = item.isDemoPlaceholder
        ? locale === 'en'
          ? 'demo example (no price)'
          : 'демо-пример (без цены)'
        : locale === 'en'
          ? 'awaiting match (price TBD)'
          : 'ожидает подбора (цена уточняется)';
      lines.push(`${item.id}. ${item.clientName} — ${item.quantity} ${item.unit} — ${statusLabel}`);
    }
  }

  if (pending.length > 0) {
    lines.push('');
    lines.push(
      locale === 'en'
        ? 'Note: Training data, not for real payment. Final total may change once pending items are priced.'
        : 'Примечание: учебные данные, не для оплаты. Итог может измениться после оценки ожидающих позиций.'
    );
  }

  return lines.join('\n');
}

/**
 * Формирует pre-filled mailto: ссылку для быстрого вопроса менеджеру по конкретной позиции.
 */
export function buildLineMailtoHref(
  application: ApplicationData,
  item: OrderItem,
  locale: Locale
): string {
  const skuPart = item.supplierSku ? ` (${item.supplierSku})` : '';
  const enHint = ENGLISH_ITEM_NAMES[item.id] ? ` / ${ENGLISH_ITEM_NAMES[item.id]}` : '';

  const subject =
    locale === 'en'
      ? `Request #${application.number} — line #${item.id}${skuPart}`
      : `Заявка №${application.number} — вопрос по позиции №${item.id}${skuPart}`;

  const bodyLines =
    locale === 'en'
      ? [
          `Hello,`,
          ``,
          `Question about request #${application.number}, line #${item.id}:`,
          `Requested: ${item.clientName}${enHint} (${item.quantity} ${item.unit})`,
          item.supplierName ? `Offered: ${item.supplierName}${skuPart}` : `Status: awaiting supplier offer`,
          ``,
          `My question:`,
        ]
      : [
          `Здравствуйте!`,
          ``,
          `Вопрос по заявке №${application.number}, позиция №${item.id}:`,
          `Запрошено: ${item.clientName} (${item.quantity} ${item.unit})`,
          item.supplierName
            ? `Предложено: ${item.supplierName}${skuPart}`
            : `Статус: ожидает подбора поставщика`,
          ``,
          `Комментарий / вопрос:`,
        ];

  return `mailto:${application.manager.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}
