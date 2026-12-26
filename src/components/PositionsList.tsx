import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Download,
  Search,
  Truck,
  X,
} from 'lucide-react';
import type { InvoiceInfo, OrderItem } from '../types/application';
import {
  formatRubFromKopecks,
  formatShippingEta,
  getItemCounts,
  getShippingGroups,
  pluralizePositions,
} from '../utils/calculations';
import { PositionCard, PositionRow } from './PositionItems';

type FilterMode = 'all' | 'matched' | 'pending';

interface PositionsListProps {
  items: OrderItem[];
  assessedTotalKopecks: number;
  invoice: InvoiceInfo;
  invoiceAvailable: boolean;
}

export function PositionsList({
  items,
  assessedTotalKopecks,
  invoice,
  invoiceAvailable,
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
    { id: 'all', label: 'Все', count: counts.total },
    { id: 'matched', label: 'Подобраны', count: counts.matched },
    { id: 'pending', label: 'Ожидают подбора', count: counts.pending },
  ];

  const pendingNames = items
    .filter((i) => i.status === 'pending' && !i.isDemoPlaceholder)
    .map((i) => `№${i.id} «${i.clientName}»`);

  return (
    <section
      aria-labelledby="positions-heading"
      className="overflow-hidden rounded-2xl border border-line bg-surface shadow-xs"
    >
      {/* Header + Controls */}
      <div className="border-b border-line p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="positions-heading" className="text-lg font-bold text-ink">
              Товарные позиции
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Слева — исходный запрос из вашей заявки, справа — подобранное предложение поставщика
              с артикулом и сроком отгрузки.
            </p>
          </div>

          {/* Search */}
          <div className="no-print relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск по названию или артикулу"
              aria-label="Поиск по товарным позициям"
              className="w-full rounded-lg border border-line-strong bg-surface py-2 pr-8 pl-9 text-sm text-ink placeholder:text-ink-muted focus:border-brand"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Очистить поиск"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded p-0.5 text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Filter chips + Shipping summary */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Фильтр позиций по статусу подбора"
            className="no-print flex flex-wrap gap-1.5"
          >
            {filterButtons.map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  aria-pressed={active}
                  className={[
                    'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition',
                    active
                      ? 'border-brand bg-brand-soft text-brand'
                      : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink',
                  ].join(' ')}
                >
                  <span>{btn.label}</span>
                  <span
                    className={[
                      'tabular-nums rounded-full px-1.5 py-0.5 text-[10px] font-bold',
                      active
                        ? 'bg-brand/15 text-brand'
                        : btn.id === 'pending' && btn.count > 0
                          ? 'bg-warning-soft text-warning'
                          : 'bg-slate-100 text-ink-muted',
                    ].join(' ')}
                  >
                    {btn.count}
                  </span>
                </button>
              );
            })}
          </div>

          {shippingGroups.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
              <Truck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {shippingGroups.map((group) => (
                <span key={group.eta}>
                  <strong className="font-semibold text-ink-secondary">
                    {group.count} {pluralizePositions(group.count)}
                  </strong>
                  : {formatShippingEta(group.eta)}
                </span>
              ))}
            </div>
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
            Сравнение исходных позиций заявки №853933 и предложений поставщика с ценами, суммами и
            сроками отгрузки.
          </caption>
          <thead>
            <tr className="border-b border-line bg-surface-muted text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
              <th scope="col" className="py-3 pr-2 pl-4">
                №
              </th>
              <th scope="col" className="py-3 pr-3">
                Ваша заявка
              </th>
              <th scope="col" className="w-8 py-3" aria-label="Связь" />
              <th scope="col" className="py-3 pr-4">
                Предложение поставщика
              </th>
              <th scope="col" className="py-3 pr-4 text-right">
                Кол-во
              </th>
              <th scope="col" className="py-3 pr-4 text-right">
                Цена, ₽
              </th>
              <th scope="col" className="py-3 pr-4 text-right">
                Сумма, ₽
              </th>
              <th scope="col" className="py-3 pr-4">
                Срок отгрузки
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item) => (
              <PositionRow key={item.id} item={item} />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="space-y-3 p-4 md:hidden">
        {filteredItems.map((item) => (
          <PositionCard key={item.id} item={item} />
        ))}
      </div>

      {/* Empty state */}
      {filteredItems.length === 0 && (
        <div className="px-6 py-12 text-center">
          <p className="text-sm font-medium text-ink">По заданному фильтру ничего не найдено</p>
          <p className="mt-1 text-xs text-ink-muted">
            Попробуйте сбросить поиск или переключить фильтр статуса.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="mt-3 cursor-pointer rounded-lg border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:bg-surface-muted"
          >
            Сбросить фильтры
          </button>
        </div>
      )}

      {/* Summary Footer */}
      <div className="border-t border-line bg-surface-muted p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Disclaimer for partial offers */}
          <div className="max-w-2xl space-y-2">
            {counts.pending > 0 ? (
              <div className="flex items-start gap-2.5 rounded-xl border border-warning-border bg-warning-soft p-3.5 text-xs leading-relaxed text-amber-950 sm:text-sm">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-warning"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">Итог предварительный и может измениться</p>
                  <p className="mt-0.5 text-amber-900">
                    {counts.matched === 0
                      ? 'Ни одна позиция ещё не оценена. Сумма появится после подбора товаров.'
                      : pendingNames.length === 1
                        ? `В сумму не включена 1 позиция (${pendingNames[0]}, ожидает подбора). После добавления её стоимости итоговая сумма увеличится.`
                        : counts.hasDemoItems
                          ? 'Позиция №10 показана как демо-пример без выдуманной цены. В исходных данных (order.json) в счёт включены только 9 позиций на сумму 131 786,00 ₽.'
                          : `В сумму не включены ${counts.pending} ${pluralizePositions(counts.pending)}, ожидающие подбора. После оценки всех позиций итог обновится.`}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-ink-secondary">
                Все позиции оценены. Учебная сумма; отдельное начисление НДС не предусмотрено.
              </p>
            )}
          </div>

          {/* Total + CTA */}
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-end">
            <div className="lg:text-right">
              <p className="text-xs font-medium text-ink-muted">
                {counts.matched > 0
                  ? `Итог по оценённым (${counts.matched} из ${counts.total})`
                  : 'Итог по заявке'}
              </p>
              <p className="mt-0.5 tabular-nums text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {counts.matched > 0 ? formatRubFromKopecks(assessedTotalKopecks) : 'Уточняется'}
              </p>
              <p className="mt-0.5 text-[11px] text-ink-muted">
                Отдельное начисление НДС не предусмотрено
              </p>
            </div>

            {invoiceAvailable && (
              <a
                href={invoice.url}
                download={invoice.filename}
                className="no-print inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-hover"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Скачать счёт {invoice.number}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
