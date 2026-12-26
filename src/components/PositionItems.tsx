import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Clock,
  FlaskConical,
  Link2,
  Truck,
} from 'lucide-react';
import type { OrderItem } from '../types/application';
import {
  classifyMatchRelation,
  formatRubFromKopecks,
  formatShippingEta,
} from '../utils/calculations';

interface PositionItemProps {
  item: OrderItem;
}

function MatchBadge({ item }: PositionItemProps) {
  if (item.isDemoPlaceholder) {
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full border border-brand/25 bg-brand-soft px-2 py-0.5 text-[11px] font-medium text-brand"
        title={item.demoNote}
      >
        <FlaskConical className="h-3 w-3" aria-hidden="true" />
        Демо-пример
      </span>
    );
  }

  const info = classifyMatchRelation(item);

  if (info.relation === 'pending') {
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full border border-warning-border bg-warning-soft px-2 py-0.5 text-[11px] font-semibold text-warning"
        title={info.hint}
      >
        <Clock className="h-3 w-3" aria-hidden="true" />
        {info.label}
      </span>
    );
  }

  if (info.relation === 'analog') {
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full border border-brand/20 bg-brand-soft px-2 py-0.5 text-[11px] font-medium text-brand"
        title={info.hint}
      >
        <Link2 className="h-3 w-3" aria-hidden="true" />
        {info.label}
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center gap-1 rounded-full border border-line bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-ink-secondary"
      title={info.hint}
    >
      <Link2 className="h-3 w-3" aria-hidden="true" />
      {info.label}
    </span>
  );
}

export function PositionRow({ item }: PositionItemProps) {
  const isPending = item.status === 'pending' && !item.isDemoPlaceholder;
  const isDemo = Boolean(item.isDemoPlaceholder);

  return (
    <tr
      className={[
        'border-b border-line align-top transition-colors last:border-b-0',
        isPending
          ? 'border-l-4 border-l-amber-500 bg-warning-soft/55'
          : isDemo
            ? 'border-l-4 border-l-brand bg-brand-soft/35'
            : 'hover:bg-surface-muted/70',
      ].join(' ')}
    >
      <td className="py-4 pr-2 pl-4 tabular-nums text-sm font-semibold text-ink-muted">
        {item.id}
      </td>

      {/* Исходная позиция клиента */}
      <td className="min-w-[210px] py-4 pr-3">
        <p className="text-sm leading-snug font-medium text-ink">{item.clientName}</p>
        <p className="mt-1 text-[11px] text-ink-muted">Из вашей заявки</p>
      </td>

      {/* Стрелка связи */}
      <td className="w-8 py-4 text-center" aria-hidden="true">
        <ArrowRight
          className={`mx-auto mt-0.5 h-4 w-4 ${
            isPending ? 'text-amber-500' : isDemo ? 'text-brand' : 'text-ink-muted/70'
          }`}
        />
      </td>

      {/* Предложение поставщика */}
      <td className="min-w-[240px] py-4 pr-4">
        {isPending ? (
          <div className="space-y-1.5">
            <MatchBadge item={item} />
            <p className="text-xs leading-relaxed text-amber-900">
              Менеджер подбирает подходящий товар у поставщиков. Это не бесплатная позиция и не
              ошибка — цена и срок появятся после оценки.
            </p>
          </div>
        ) : (
          <div className="space-y-1.5">
            <p className="text-sm leading-snug font-semibold text-ink">{item.supplierName}</p>
            <div className="flex flex-wrap items-center gap-2">
              {item.supplierSku && (
                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-medium text-ink-secondary">
                  Арт. {item.supplierSku}
                </span>
              )}
              <MatchBadge item={item} />
            </div>
            {isDemo && item.demoNote && (
              <p className="flex items-start gap-1 text-[11px] leading-snug text-brand">
                <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{item.demoNote}</span>
              </p>
            )}
          </div>
        )}
      </td>

      {/* Количество */}
      <td className="py-4 pr-4 text-right whitespace-nowrap tabular-nums text-sm font-medium text-ink">
        {item.quantity} <span className="text-ink-muted">{item.unit}</span>
      </td>

      {/* Цена за единицу */}
      <td className="py-4 pr-4 text-right whitespace-nowrap tabular-nums text-sm">
        {item.unitPriceKopecks !== null ? (
          <span className="text-ink">{formatRubFromKopecks(item.unitPriceKopecks)}</span>
        ) : (
          <span className="inline-flex items-center rounded-md border border-warning-border bg-warning-soft px-2 py-0.5 text-xs font-medium text-warning">
            Уточняется
          </span>
        )}
      </td>

      {/* Сумма по позиции */}
      <td className="py-4 pr-4 text-right whitespace-nowrap tabular-nums text-sm">
        {item.lineTotalKopecks !== null ? (
          <span className="font-bold text-ink">{formatRubFromKopecks(item.lineTotalKopecks)}</span>
        ) : (
          <span className="inline-flex items-center rounded-md border border-warning-border bg-warning-soft px-2 py-0.5 text-xs font-medium text-warning">
            Не оценено
          </span>
        )}
      </td>

      {/* Срок отгрузки */}
      <td className="min-w-[140px] py-4 pr-4 text-xs leading-snug">
        {item.shippingEta ? (
          <span className="inline-flex items-start gap-1.5 text-ink-secondary">
            <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
            <span>{formatShippingEta(item.shippingEta)}</span>
          </span>
        ) : (
          <span className="text-warning">После подбора</span>
        )}
      </td>
    </tr>
  );
}

export function PositionCard({ item }: PositionItemProps) {
  const isPending = item.status === 'pending' && !item.isDemoPlaceholder;
  const isDemo = Boolean(item.isDemoPlaceholder);

  return (
    <article
      className={[
        'rounded-xl border p-4 transition-colors',
        isPending
          ? 'border-warning-border border-l-4 border-l-amber-500 bg-warning-soft/50'
          : isDemo
            ? 'border-brand/30 border-l-4 border-l-brand bg-brand-soft/30'
            : 'border-line bg-surface',
      ].join(' ')}
    >
      {/* Top row: number + badge */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="tabular-nums text-xs font-bold text-ink-muted">Позиция №{item.id}</span>
        <MatchBadge item={item} />
      </div>

      {/* Client request */}
      <div className="mt-3 rounded-lg bg-surface-muted p-3">
        <p className="text-[11px] font-medium tracking-wide text-ink-muted uppercase">
          Ваш запрос
        </p>
        <p className="mt-1 text-sm leading-snug font-medium text-ink">{item.clientName}</p>
      </div>

      <div className="my-1.5 flex justify-center" aria-hidden="true">
        <ArrowDown
          className={`h-4 w-4 ${isPending ? 'text-amber-500' : isDemo ? 'text-brand' : 'text-ink-muted'}`}
        />
      </div>

      {/* Supplier offer */}
      <div
        className={[
          'rounded-lg border p-3',
          isPending
            ? 'border-dashed border-warning-border bg-white/80'
            : 'border-line bg-surface',
        ].join(' ')}
      >
        <p className="text-[11px] font-medium tracking-wide text-ink-muted uppercase">
          Товар поставщика
        </p>
        {isPending ? (
          <p className="mt-1 text-xs leading-relaxed text-amber-900">
            Ожидает подбора поставщика. Не является бесплатным товаром или ошибкой — цена и срок
            появятся после оценки.
          </p>
        ) : (
          <>
            <p className="mt-1 text-sm leading-snug font-semibold text-ink">{item.supplierName}</p>
            {item.supplierSku && (
              <span className="mt-1.5 inline-block rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-medium text-ink-secondary">
                Арт. {item.supplierSku}
              </span>
            )}
            {isDemo && item.demoNote && (
              <p className="mt-2 text-[11px] leading-snug text-brand">{item.demoNote}</p>
            )}
          </>
        )}
      </div>

      {/* Metrics grid */}
      <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3 text-xs">
        <div>
          <dt className="text-ink-muted">Кол-во</dt>
          <dd className="mt-0.5 tabular-nums font-semibold text-ink">
            {item.quantity} {item.unit}
          </dd>
        </div>
        <div>
          <dt className="text-ink-muted">Цена</dt>
          <dd className="mt-0.5 tabular-nums font-medium text-ink">
            {item.unitPriceKopecks !== null ? (
              formatRubFromKopecks(item.unitPriceKopecks, { hideZeroDecimals: true })
            ) : (
              <span className="font-semibold text-warning">Уточн.</span>
            )}
          </dd>
        </div>
        <div className="text-right">
          <dt className="text-ink-muted">Сумма</dt>
          <dd className="mt-0.5 tabular-nums font-bold text-ink">
            {item.lineTotalKopecks !== null ? (
              formatRubFromKopecks(item.lineTotalKopecks, { hideZeroDecimals: true })
            ) : (
              <span className="font-semibold text-warning">Нет цены</span>
            )}
          </dd>
        </div>
      </dl>

      {/* ETA */}
      <div className="mt-2.5 flex items-center gap-1.5 text-xs text-ink-secondary">
        <Truck
          className={`h-3.5 w-3.5 shrink-0 ${isPending ? 'text-warning' : 'text-ink-muted'}`}
          aria-hidden="true"
        />
        <span>
          {item.shippingEta
            ? `Отгрузка: ${formatShippingEta(item.shippingEta)}`
            : 'Срок отгрузки уточняется после подбора'}
        </span>
      </div>
    </article>
  );
}
