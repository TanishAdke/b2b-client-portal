import { useMemo, useState } from 'react';
import { Download, Search, X } from 'lucide-react';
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
    { id: 'pending', label: 'Ожидают', count: counts.pending },
  ];

  const pendingNames = items
    .filter((i) => i.status === 'pending' && !i.isDemoPlaceholder)
    .map((i) => `№${i.id} «${i.clientName}»`);

  return (
    <section
      aria-labelledby="positions-heading"
      className="border border-line bg-surface"
    >
      {/* Header + Toolbar */}
      <div className="border-b border-line p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="positions-heading" className="text-lg font-semibold tracking-tight text-ink">
              Спецификация позиций
            </h2>
            <p className="mt-1 text-xs text-ink-secondary sm:text-sm">
              Сопоставление вашей заявки и предложений поставщиков с ценами и сроками отгрузки.
            </p>
          </div>

          <div className="no-print relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Название или артикул"
              aria-label="Поиск по товарным позициям"
              className="w-full border border-line bg-surface-subtle py-1.5 pr-8 pl-8 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:bg-surface sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Очистить поиск"
                className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer p-0.5 text-ink-muted hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Underline filters + shipping split */}
        <div className="mt-5 flex flex-col gap-3 border-t border-line-subtle pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Фильтр позиций по статусу"
            className="no-print flex flex-wrap gap-4"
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
                    '-mb-px inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-1 text-xs font-medium transition',
                    active
                      ? 'border-ink text-ink'
                      : 'border-transparent text-ink-muted hover:text-ink',
                  ].join(' ')}
                >
                  <span>{btn.label}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      btn.id === 'pending' && btn.count > 0 ? 'text-pending' : 'text-ink-muted'
                    }`}
                  >
                    {btn.count}
                  </span>
                </button>
              );
            })}
          </div>

          {shippingGroups.length > 0 && (
            <p className="font-mono text-[11px] text-ink-muted">
              {shippingGroups
                .map(
                  (g) => `${g.count} ${pluralizePositions(g.count)}: ${formatShippingEta(g.eta)}`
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
            Сравнение исходных позиций заявки №853933 и предложений поставщика с ценами, суммами и
            сроками отгрузки.
          </caption>
          <thead>
            <tr className="border-b border-line bg-surface-subtle font-mono text-[10px] font-medium tracking-wider text-ink-muted uppercase">
              <th scope="col" className="py-2.5 pr-2 pl-4">
                №
              </th>
              <th scope="col" className="py-2.5 pr-3">
                Ваша заявка
              </th>
              <th scope="col" className="w-7 py-2.5" aria-label="Связь" />
              <th scope="col" className="py-2.5 pr-4">
                Предложение поставщика
              </th>
              <th scope="col" className="py-2.5 pr-4 text-right">
                Кол-во
              </th>
              <th scope="col" className="py-2.5 pr-4 text-right">
                Цена, ₽
              </th>
              <th scope="col" className="py-2.5 pr-4 text-right">
                Сумма, ₽
              </th>
              <th scope="col" className="py-2.5 pr-4">
                Отгрузка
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
        <div className="px-6 py-10 text-center">
          <p className="text-sm text-ink">Ничего не найдено.</p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="mt-2.5 cursor-pointer border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-ink"
          >
            Сбросить фильтры
          </button>
        </div>
      )}

      {/* Editorial Footer Total */}
      <div className="grid gap-5 border-t border-line bg-surface-subtle p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          {counts.pending > 0 ? (
            <div className="border-l-[3px] border-pending pl-3.5 text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
              <p className="font-semibold text-ink">Итог предварительный — сумма изменится</p>
              <p className="mt-0.5">
                {counts.matched === 0
                  ? 'Позиции ещё не оценены. Сумма появится после подбора товаров.'
                  : pendingNames.length === 1
                    ? `Не включена 1 позиция (${pendingNames[0]}, ожидает подбора). После оценки её стоимость добавится к итогу.`
                    : counts.hasDemoItems
                      ? 'Позиция №10 показана как демо-пример без выдуманной цены. В исходных данных (order.json) в счёт включены только 9 позиций на 131 786,00 ₽.'
                      : `Не включены ${counts.pending} ${pluralizePositions(counts.pending)}, ожидающие подбора.`}
              </p>
            </div>
          ) : (
            <p className="text-xs text-ink-secondary sm:text-sm">
              Все позиции оценены. Отдельное начисление НДС не предусмотрено.
            </p>
          )}
        </div>

        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between lg:col-span-5 lg:flex-col lg:items-end">
          <div className="lg:text-right">
            <p className="font-mono text-[10px] font-medium tracking-wider text-ink-muted uppercase">
              {counts.matched > 0
                ? `Оценённые позиции (${counts.matched} из ${counts.total})`
                : 'Итог по заявке'}
            </p>
            <p className="mt-0.5 tabular-nums text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">
              {counts.matched > 0 ? formatRubFromKopecks(assessedTotalKopecks) : 'уточняется'}
            </p>
          </div>

          {invoiceAvailable && (
            <a
              href={invoice.url}
              download={invoice.filename}
              className="no-print inline-flex items-center gap-2 border border-accent bg-accent px-4 py-2 text-xs font-semibold text-white transition hover:bg-accent-hover"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Скачать счёт {invoice.number}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
