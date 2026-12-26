import { useMemo, useState } from 'react';
import { Check, ClipboardCopy, Download, FileSpreadsheet, Search, X } from 'lucide-react';
import {
  localizePositionsWord,
  localizeShippingEta,
  type Locale,
  type Translations,
} from '../i18n/translations';
import type { ApplicationData, OrderItem } from '../types/application';
import {
  classifyMatchRelation,
  formatRubFromKopecks,
  getItemCounts,
  getShippingGroups,
} from '../utils/calculations';
import {
  buildPlainTextSummary,
  downloadPositionsCsv,
  groupItemsByShipping,
  sortOrderItems,
  type SortMode,
} from '../utils/exports';
import { PositionCard, PositionRow } from './PositionItems';

type FilterMode = 'all' | 'matched' | 'pending' | 'analogs';
type ViewMode = 'list' | 'grouped';

interface PositionsListProps {
  application: ApplicationData;
  items: OrderItem[];
  assessedTotalKopecks: number;
  invoiceAvailable: boolean;
  locale: Locale;
  t: Translations['positions'];
}

export function PositionsList({
  application,
  items,
  assessedTotalKopecks,
  invoiceAvailable,
  locale,
  t,
}: PositionsListProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [query, setQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('default');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const [partialOnly, setPartialOnly] = useState(false);

  const invoice = application.invoice;
  const counts = useMemo(() => getItemCounts(items), [items]);
  const shippingGroups = useMemo(() => getShippingGroups(items), [items]);
  const analogCount = useMemo(
    () => items.filter((i) => classifyMatchRelation(i).relation === 'analog').length,
    [items]
  );

  const filteredAndSorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = items.filter((item) => {
      if (filter === 'matched' && item.status !== 'matched') return false;
      if (filter === 'pending' && item.status !== 'pending') return false;
      if (filter === 'analogs' && classifyMatchRelation(item).relation !== 'analog') return false;
      if (!q) return true;
      return (
        item.clientName.toLowerCase().includes(q) ||
        (item.supplierName?.toLowerCase().includes(q) ?? false) ||
        (item.supplierSku?.toLowerCase().includes(q) ?? false) ||
        String(item.id) === q
      );
    });
    return sortOrderItems(filtered, sortMode);
  }, [items, filter, query, sortMode]);

  const batches = useMemo(
    () => groupItemsByShipping(filteredAndSorted, locale),
    [filteredAndSorted, locale]
  );

  const handleCopySummary = async () => {
    try {
      const text = buildPlainTextSummary(application, items, locale);
      await navigator.clipboard.writeText(text);
      setCopyState('copied');
      window.setTimeout(() => setCopyState('idle'), 2000);
    } catch {
      setCopyState('error');
      window.setTimeout(() => setCopyState('idle'), 3000);
    }
  };

  const filterButtons: Array<{ id: FilterMode; label: string; count: number }> = [
    { id: 'all', label: t.filterAll, count: counts.total },
    { id: 'matched', label: t.filterMatched, count: counts.matched },
    { id: 'pending', label: t.filterPending, count: counts.pending },
    { id: 'analogs', label: t.filterAnalogs, count: analogCount },
  ];

  const pendingRealItems = items.filter((i) => i.status === 'pending' && !i.isDemoPlaceholder);
  const pendingNames = pendingRealItems.map((i) => `№${i.id} «${i.clientName}»`);
  const showPartialToggle = pendingRealItems.length === 1 && counts.matched > 0;

  return (
    <section aria-labelledby="positions-heading" className="border border-line bg-surface">
      {/* Header + Toolbar */}
      <div className="border-b border-line p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <h2 id="positions-heading" className="text-xl font-semibold tracking-tight text-ink">
              {t.heading}
            </h2>
            <p className="mt-1 text-base text-ink-secondary">{t.subtitle}</p>
            {t.originalDataNote && (
              <p className="mt-1 font-mono text-xs text-ink-muted">{t.originalDataNote}</p>
            )}
          </div>

          {/* Export / Copy utility actions */}
          <div className="no-print flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border border-line-strong bg-surface px-3 py-2 text-sm font-medium text-ink transition hover:border-ink"
            >
              {copyState === 'copied' ? (
                <>
                  <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span className="text-accent">{t.copiedSummary}</span>
                </>
              ) : (
                <>
                  <ClipboardCopy className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                  <span>{t.copySummary}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => downloadPositionsCsv(items, application.number, locale)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border border-line-strong bg-surface px-3 py-2 text-sm font-medium text-ink transition hover:border-ink"
            >
              <FileSpreadsheet className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
              <span>{t.exportCsv}</span>
            </button>
          </div>
        </div>

        {copyState === 'error' && (
          <p role="alert" className="mt-2 text-xs font-medium text-action">
            {t.copySummaryError}
          </p>
        )}

        {/* Search + View mode + Sort row */}
        <div className="no-print mt-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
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

          <div className="flex flex-wrap items-center gap-2">
            {/* List vs By-Dispatch toggle */}
            <div role="group" aria-label={t.viewGroupAria} className="inline-flex">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-pressed={viewMode === 'list'}
                className={[
                  'min-h-[44px] cursor-pointer border px-3 py-2 text-sm font-medium transition',
                  viewMode === 'list'
                    ? 'border-ink bg-ink text-white'
                    : 'border-line-strong bg-surface text-ink-secondary hover:border-ink hover:text-ink',
                ].join(' ')}
              >
                {t.viewList}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grouped')}
                aria-pressed={viewMode === 'grouped'}
                className={[
                  '-ml-px min-h-[44px] cursor-pointer border px-3 py-2 text-sm font-medium transition',
                  viewMode === 'grouped'
                    ? 'border-ink bg-ink text-white'
                    : 'border-line-strong bg-surface text-ink-secondary hover:border-ink hover:text-ink',
                ].join(' ')}
              >
                {t.viewGrouped}
              </button>
            </div>

            {/* Sort select */}
            <label className="inline-flex items-center gap-2 text-sm text-ink-secondary">
              <span className="sr-only sm:not-sr-only sm:font-mono sm:text-xs sm:text-ink-muted sm:uppercase">
                {t.sortLabel}:
              </span>
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                aria-label={t.sortLabel}
                className="min-h-[44px] cursor-pointer border border-line-strong bg-surface px-3 py-2 text-sm text-ink focus:border-ink"
              >
                <option value="default">{t.sortDefault}</option>
                <option value="sum_desc">{t.sortSumDesc}</option>
                <option value="sum_asc">{t.sortSumAsc}</option>
                <option value="price_desc">{t.sortPriceDesc}</option>
                <option value="qty_desc">{t.sortQtyDesc}</option>
                <option value="eta_asc">{t.sortEtaAsc}</option>
              </select>
            </label>
          </div>
        </div>

        {/* Underline filters + shipping split */}
        <div className="mt-4 flex flex-col gap-3 border-t border-line-subtle pt-2 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label={t.filtersAria} className="no-print flex flex-wrap gap-1.5">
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
                      btn.id === 'pending' && btn.count > 0
                        ? 'font-semibold text-pending'
                        : btn.id === 'analogs' && btn.count > 0
                          ? 'font-semibold text-accent'
                          : 'text-ink-muted'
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

      {/* Content: Flat list OR Grouped by dispatch batch */}
      {filteredAndSorted.length > 0 && viewMode === 'list' && (
        <>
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
                {filteredAndSorted.map((item) => (
                  <PositionRow
                    key={item.id}
                    application={application}
                    item={item}
                    locale={locale}
                    t={t}
                  />
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 p-4 md:hidden">
            {filteredAndSorted.map((item) => (
              <PositionCard
                key={item.id}
                application={application}
                item={item}
                locale={locale}
                t={t}
              />
            ))}
          </div>
        </>
      )}

      {filteredAndSorted.length > 0 && viewMode === 'grouped' && (
        <div className="divide-y divide-line">
          {batches.map((batch) => (
            <div key={batch.key}>
              <div
                className={[
                  'flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3',
                  batch.isPending ? 'bg-pending-soft' : 'bg-surface-muted/70',
                ].join(' ')}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`font-mono text-xs font-semibold uppercase ${
                      batch.isPending ? 'text-pending' : 'text-ink'
                    }`}
                  >
                    {batch.label}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    ({batch.items.length} {localizePositionsWord(batch.items.length, locale)})
                  </span>
                </div>
                <span className="font-mono text-xs font-semibold text-ink">
                  {batch.isPending ? (
                    <span className="text-pending">{t.batchNotPriced}</span>
                  ) : (
                    <>
                      <span className="mr-1.5 font-normal text-ink-muted">{t.batchSubtotal}</span>
                      <span className="tabular-nums">
                        {formatRubFromKopecks(batch.subtotalKopecks)}
                      </span>
                    </>
                  )}
                </span>
              </div>

              <div className="hidden overflow-x-auto md:block">
                <table className="w-full border-collapse text-left">
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">{t.colNum}</th>
                      <th scope="col">{t.colClient}</th>
                      <th scope="col">{t.colLink}</th>
                      <th scope="col">{t.colSupplier}</th>
                      <th scope="col">{t.colQty}</th>
                      <th scope="col">{t.colPrice}</th>
                      <th scope="col">{t.colSum}</th>
                      <th scope="col">{t.colEta}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {batch.items.map((item) => (
                      <PositionRow
                        key={item.id}
                        application={application}
                        item={item}
                        locale={locale}
                        t={t}
                      />
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-3 p-4 md:hidden">
                {batch.items.map((item) => (
                  <PositionCard
                    key={item.id}
                    application={application}
                    item={item}
                    locale={locale}
                    t={t}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {filteredAndSorted.length === 0 && (
        <div className="px-6 py-12 text-center">
          <p className="text-base text-ink">{t.emptyTitle}</p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
              setSortMode('default');
            }}
            className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-ink"
          >
            {t.resetFilters}
          </button>
        </div>
      )}

      {/* Editorial Footer Total + Partial Quote Control */}
      <div className="grid gap-5 border-t border-line bg-surface-subtle p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
        <div className="space-y-3 lg:col-span-7">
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

          {showPartialToggle && (
            <div className="no-print">
              <label className="inline-flex min-h-[44px] cursor-pointer items-start gap-2.5 text-sm font-medium text-ink">
                <input
                  type="checkbox"
                  checked={partialOnly}
                  onChange={(e) => setPartialOnly(e.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#1b4636]"
                />
                <span>
                  {t.partialQuoteLabel(counts.matched, pendingRealItems[0].id)}
                </span>
              </label>
              {partialOnly && (
                <p
                  role="status"
                  className="mt-2 border-l-[3px] border-accent bg-accent-soft px-3.5 py-2 text-sm leading-relaxed text-accent"
                >
                  {t.partialQuoteActive(
                    counts.matched,
                    formatRubFromKopecks(assessedTotalKopecks),
                    pendingNames[0]
                  )}
                </p>
              )}
            </div>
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
