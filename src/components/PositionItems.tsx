import { ArrowDown, ArrowRight } from 'lucide-react';
import type { OrderItem } from '../types/application';
import {
  classifyMatchRelation,
  formatRubFromKopecks,
  formatShippingEta,
} from '../utils/calculations';

interface PositionItemProps {
  item: OrderItem;
}

function MatchTag({ item }: PositionItemProps) {
  if (item.isDemoPlaceholder) {
    return (
      <span
        className="inline-block border border-line-strong bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-ink-secondary"
        title={item.demoNote}
      >
        демо-пример
      </span>
    );
  }

  const info = classifyMatchRelation(item);

  if (info.relation === 'pending') {
    return (
      <span
        className="inline-block border border-pending-border bg-pending-soft px-1.5 py-0.5 font-mono text-[10px] font-semibold text-pending"
        title={info.hint}
      >
        ожидает подбора
      </span>
    );
  }

  if (info.relation === 'analog') {
    return (
      <span
        className="inline-block border border-accent-border bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] font-medium text-accent"
        title={info.hint}
      >
        аналог / марка
      </span>
    );
  }

  return (
    <span
      className="inline-block border border-line bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-muted"
      title={info.hint}
    >
      уточнено
    </span>
  );
}

export function PositionRow({ item }: PositionItemProps) {
  const isPending = item.status === 'pending' && !item.isDemoPlaceholder;
  const isDemo = Boolean(item.isDemoPlaceholder);

  return (
    <tr
      className={[
        'border-b border-line-subtle align-top transition-colors last:border-b-0',
        isPending
          ? 'border-l-[3px] border-l-pending bg-pending-soft'
          : isDemo
            ? 'border-l-[3px] border-l-ink-muted bg-surface-subtle'
            : 'hover:bg-surface-subtle',
      ].join(' ')}
    >
      <td className="py-3.5 pr-2 pl-4 font-mono text-xs text-ink-muted">
        {String(item.id).padStart(2, '0')}
      </td>

      {/* Client request */}
      <td className="min-w-[200px] py-3.5 pr-3">
        <p className="text-[13px] leading-snug text-ink">{item.clientName}</p>
      </td>

      {/* Link arrow */}
      <td className="w-7 py-3.5 text-center" aria-hidden="true">
        <ArrowRight
          className={`mx-auto mt-0.5 h-3.5 w-3.5 ${
            isPending ? 'text-pending' : 'text-line-strong'
          }`}
        />
      </td>

      {/* Supplier offer */}
      <td className="min-w-[250px] py-3.5 pr-4">
        {isPending ? (
          <div className="space-y-1">
            <MatchTag item={item} />
            <p className="text-xs leading-relaxed text-ink-secondary">
              Поставщик ещё не выбран. Это не бесплатная позиция и не ошибка — цена и срок появятся
              после ответа.
            </p>
          </div>
        ) : (
          <div className="space-y-1.5">
            <p className="text-[13px] leading-snug font-medium text-ink">{item.supplierName}</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {item.supplierSku && (
                <span className="font-mono text-[10px] text-ink-muted">{item.supplierSku}</span>
              )}
              <MatchTag item={item} />
            </div>
            {isDemo && item.demoNote && (
              <p className="text-[11px] leading-snug text-ink-muted">{item.demoNote}</p>
            )}
          </div>
        )}
      </td>

      {/* Quantity */}
      <td className="py-3.5 pr-4 text-right whitespace-nowrap font-mono text-xs text-ink">
        {item.quantity} <span className="text-ink-muted">{item.unit}</span>
      </td>

      {/* Unit price */}
      <td className="py-3.5 pr-4 text-right whitespace-nowrap tabular-nums text-[13px]">
        {item.unitPriceKopecks !== null ? (
          <span className="text-ink-secondary">
            {formatRubFromKopecks(item.unitPriceKopecks)}
          </span>
        ) : (
          <span className="font-mono text-[11px] text-pending">уточняется</span>
        )}
      </td>

      {/* Line total */}
      <td className="py-3.5 pr-4 text-right whitespace-nowrap tabular-nums text-[13px]">
        {item.lineTotalKopecks !== null ? (
          <span className="font-semibold text-ink">
            {formatRubFromKopecks(item.lineTotalKopecks)}
          </span>
        ) : (
          <span className="font-mono text-[11px] font-medium text-pending">не оценено</span>
        )}
      </td>

      {/* Shipping ETA */}
      <td className="min-w-[140px] py-3.5 pr-4 text-xs leading-snug">
        {item.shippingEta ? (
          <span className="text-ink-secondary">{formatShippingEta(item.shippingEta)}</span>
        ) : (
          <span className="font-mono text-[11px] text-pending">после подбора</span>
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
        'border p-4',
        isPending
          ? 'border-pending-border border-l-[3px] border-l-pending bg-pending-soft'
          : isDemo
            ? 'border-line-strong border-l-[3px] border-l-ink-muted bg-surface-subtle'
            : 'border-line bg-surface',
      ].join(' ')}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-medium text-ink-muted">
          №{String(item.id).padStart(2, '0')}
        </span>
        <MatchTag item={item} />
      </div>

      <div className="mt-2.5 space-y-1">
        <p className="font-mono text-[10px] text-ink-muted uppercase">Ваша заявка</p>
        <p className="text-sm leading-snug text-ink">{item.clientName}</p>
      </div>

      <div className="my-2 flex items-center gap-2 text-line-strong" aria-hidden="true">
        <span className="h-px flex-1 bg-line-subtle" />
        <ArrowDown className={`h-3.5 w-3.5 ${isPending ? 'text-pending' : 'text-ink-muted'}`} />
        <span className="h-px flex-1 bg-line-subtle" />
      </div>

      <div className="space-y-1">
        <p className="font-mono text-[10px] text-ink-muted uppercase">Предложение поставщика</p>
        {isPending ? (
          <p className="text-xs leading-relaxed text-ink-secondary">
            Поставщик ещё не выбран. Не бесплатная позиция и не ошибка — цена и срок появятся после
            ответа.
          </p>
        ) : (
          <>
            <p className="text-sm leading-snug font-medium text-ink">{item.supplierName}</p>
            {item.supplierSku && (
              <p className="font-mono text-[10px] text-ink-muted">{item.supplierSku}</p>
            )}
            {isDemo && item.demoNote && (
              <p className="text-[11px] leading-snug text-ink-muted">{item.demoNote}</p>
            )}
          </>
        )}
      </div>

      <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-line-subtle pt-3 text-xs">
        <div>
          <dt className="font-mono text-[10px] text-ink-muted uppercase">Кол-во</dt>
          <dd className="mt-0.5 font-mono font-medium text-ink">
            {item.quantity} {item.unit}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] text-ink-muted uppercase">Цена</dt>
          <dd className="mt-0.5 tabular-nums text-ink-secondary">
            {item.unitPriceKopecks !== null ? (
              formatRubFromKopecks(item.unitPriceKopecks, { hideZeroDecimals: true })
            ) : (
              <span className="font-mono text-[11px] text-pending">уточн.</span>
            )}
          </dd>
        </div>
        <div className="text-right">
          <dt className="font-mono text-[10px] text-ink-muted uppercase">Сумма</dt>
          <dd className="mt-0.5 tabular-nums font-semibold text-ink">
            {item.lineTotalKopecks !== null ? (
              formatRubFromKopecks(item.lineTotalKopecks, { hideZeroDecimals: true })
            ) : (
              <span className="font-mono text-[11px] text-pending">нет цены</span>
            )}
          </dd>
        </div>
      </dl>

      <p className="mt-2 text-[11px] text-ink-muted">
        {item.shippingEta
          ? `Отгрузка: ${formatShippingEta(item.shippingEta)}`
          : 'Отгрузка: уточняется после подбора'}
      </p>
    </article>
  );
}
