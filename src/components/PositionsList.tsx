import { useMemo, useState } from 'react';
import { Download, Search, X } from 'lucide-react';
import {
  localizePositionsWord,
  localizeShippingEta,
  type Locale,
  type Translations,
} from '../i18n/translations';
import type { InvoiceInfo, OrderItem } from '../types/application';
import { formatRubFromKopecks, getItemCounts, getShippingGroups } from '../utils/calculations';
import { PositionCard, PositionRow } from './PositionItems';

type FilterMode = 'all' | 'matched' | 'pending';

interface PositionsListProps {
  items: OrderItem[];
  assessedTotalKopecks: number;
  invoice: InvoiceInfo;
  invoiceAvailable: boolean;
  locale: Locale;
  t: Translations['positions'];
}

export function PositionsList({
  items,
  assessedTotalKopecks,
  invoice,
  invoiceAvailable,
  locale,
  t,
}: PositionsListProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => getItemCounts(items), [items]);
  const shippingGroups = useMemo(() => getShippingGroups(items), [items]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter === 'matched' && item.status !== 'matched') return false;
      if (filter === 'pending' && item.status !== 'pending') return false;
      if (!q) return true;
      return (
        item.clientName.toLowerCase().includes(q) ||
        (item.supplierName?.toLowerCase().includes(q) ?? false) ||
        (item.supplierSku?.toLowerCase().includes(q) ?? false) ||
        String(item.id) === q
      );
    });
  }, [items, filter, query]);

  const filterButtons: Array<{ id: FilterMode; label: string; count: number }> = [
    { id: 'all', label: t.filterAll, count: counts.total },
    { id: 'matched', label: t.filterMatched, count: counts.matched },
    { id: 'pending', label: t.filterPending, count: counts.pending },
  ];

  const pendingNames = items
    .filter((i) => i.status === 'pending' && !i.isDemoPlaceholder)
    .map((i) => `№${i.id} «${i.clientName}»`);

  return (
    <section aria-labelledby="positions-heading" className="border border-line bg-surface">
      {/* Header + Toolbar */}
      <div className="border-b border-line p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="positions-heading" className="text-xl font-semibold tracking-tight text-ink">
              {t.heading}
            </h2>
            <p className="mt-1 text-base text-ink-secondary">{t.subtitle}</p>
            {t.originalDataNote && (
              <p className="mt-1 font-mono text-xs text-ink-muted">{t.originalDataNote}</p>
            )}
          </div>

          <div className="no-print relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchAria}
              className="min-h-[44px] w-full border border-line-strong bg-surface-subtle py-2 pr-12 pl-10 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:bg-surface"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t.clearSearch}
                className="absolute top-1/2 right-0 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 cursor-pointer items-center justify-center text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Underline filters + shipping split */}
        <div className="mt-5 flex flex-col gap-3 border-t border-line-subtle pt-2 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label={t.filtersAria} className="no-print flex flex-wrap gap-2">
            {filterButtons.map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  aria-pressed={active}
                  className={[
                    'inline-flex min-h-[44px] cursor-pointer items-center gap-2 border-b-2 px-2.5 py-2 text-sm font-medium transition',
                    active
                      ? 'border-ink text-ink'
                      : 'border-transparent text-ink-muted hover:text-ink',
                  ].join(' ')}
                >
                  <span>{btn.label}</span>
                  <span
                    className={`font-mono text-xs ${
                      btn.id === 'pending' && btn.count > 0 ? 'font-semibold text-pending' : 'text-ink-muted'
                    }`}
                  >
                    {btn.count}
                  </span>
                </button>
              );
            })}
          </div>

          {shippingGroups.length > 0 && (
            <p className="font-mono text-xs text-ink-muted">
              {shippingGroups
                .map(
                  (g) =>
                    `${g.count} ${localizePositionsWord(g.count, locale)}: ${localizeShippingEta(g.eta, locale)}`
                )
                .join(' · ')}
            </p>
          )}
        </div>
      </div>

      {/* Desktop Table */}
      <div
        tabIndex={0}
        role="region"
        aria-labelledby="positions-table-caption"
        className="hidden overflow-x-auto md:block"
      >
        <table className="w-full border-collapse text-left">
          <caption id="positions-table-caption" className="sr-only">
            {t.tableCaption}
          </caption>
          <thead>
            <tr className="border-b border-line bg-surface-subtle font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
              <th scope="col" className="py-3 pr-2 pl-4">
                {t.colNum}
              </th>
              <th scope="col" className="py-3 pr-3">
                {t.colClient}
              </th>
              <th scope="col" className="w-7 py-3" aria-label={t.colLink} />
              <th scope="col" className="py-3 pr-4">
                {t.colSupplier}
              </th>
              <th scope="col" className="py-3 pr-4 text-right">
                {t.colQty}
              </th>
              <th scope="col" className="py-3 pr-4 text-right">
                {t.colPrice}
              </th>
              <th scope="col" className="py-3 pr-4 text-right">
                {t.colSum}
              </th>
              <th scope="col" className="py-3 pr-4">
                {t.colEta}
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item) => (
              <PositionRow key={item.id} item={item} locale={locale} t={t} />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="space-y-3 p-4 md:hidden">
        {filteredItems.map((item) => (
          <PositionCard key={item.id} item={item} locale={locale} t={t} />
        ))}
      </div>

      {/* Empty state */}
      {filteredItems.length === 0 && (
        <div className="px-6 py-12 text-center">
          <p className="text-base text-ink">{t.emptyTitle}</p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-ink"
          >
            {t.resetFilters}
          </button>
        </div>
      )}

      {/* Editorial Footer Total */}
      <div className="grid gap-5 border-t border-line bg-surface-subtle p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          {counts.pending > 0 ? (
            <div className="border-l-[3px] border-pending pl-4 text-sm leading-relaxed text-ink-secondary">
              <p className="font-semibold text-ink">{t.preliminaryTitle}</p>
              <p className="mt-1">
                {counts.matched === 0
                  ? t.preliminaryZero
                  : pendingNames.length === 1
                    ? t.preliminaryOne(pendingNames[0])
                    : counts.hasDemoItems
                      ? t.preliminaryDemo
                      : t.preliminaryMany(counts.pending)}
              </p>
            </div>
          ) : (
            <p className="text-base text-ink-secondary">{t.allAssessedNote}</p>
          )}
        </div>

        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between lg:col-span-5 lg:flex-col lg:items-end">
          <div className="lg:text-right">
            <p className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
              {counts.matched > 0
                ? t.footerAssessedLabel(counts.matched, counts.total)
                : t.footerTotalLabel}
            </p>
            <p className="mt-0.5 tabular-nums text-2xl font-semibold tracking-tight text-ink sm:text-[30px]">
              {counts.matched > 0
                ? formatRubFromKopecks(assessedTotalKopecks)
                : t.footerPendingValue}
            </p>
          </div>

          {invoiceAvailable && (
            <a
              href={invoice.url}
              download={invoice.filename}
              className="no-print inline-flex min-h-[44px] items-center gap-2 border border-accent bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-hover"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t.downloadInvoiceBtn(invoice.number)}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
