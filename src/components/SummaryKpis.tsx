import { CheckCircle2, Clock, Truck, Wallet } from 'lucide-react';
import { pluralizePositions } from '../utils/calculations';

interface SummaryKpisProps {
  totalCount: number;
  matchedCount: number;
  pendingCount: number;
  assessedTotalFormatted: string;
  shippingSummary: string;
  hasDemoItems: boolean;
}

export function SummaryKpis({
  totalCount,
  matchedCount,
  pendingCount,
  assessedTotalFormatted,
  shippingSummary,
  hasDemoItems,
}: SummaryKpisProps) {
  const progressPct = totalCount > 0 ? Math.round((matchedCount / totalCount) * 100) : 0;

  return (
    <section aria-label="Сводные показатели заявки" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {/* 1. Подобрано */}
      <div className="rounded-xl border border-line bg-surface p-4 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-ink-muted">Подобрано позиций</span>
          <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
        </div>
        <p className="mt-2 tabular-nums text-xl font-bold text-ink sm:text-2xl">
          {matchedCount} <span className="text-sm font-medium text-ink-muted">из {totalCount}</span>
        </p>
        <div
          className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Доля подобранных позиций"
        >
          <div
            className="h-full rounded-full bg-success transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* 2. Ожидает подбора */}
      <div
        className={[
          'rounded-xl border p-4 shadow-xs',
          pendingCount > 0
            ? 'border-warning-border bg-warning-soft/50'
            : 'border-line bg-surface',
        ].join(' ')}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-ink-muted">Ожидают подбора</span>
          <Clock
            className={`h-4 w-4 ${pendingCount > 0 ? 'text-warning' : 'text-success'}`}
            aria-hidden="true"
          />
        </div>
        <p
          className={`mt-2 tabular-nums text-xl font-bold sm:text-2xl ${
            pendingCount > 0 ? 'text-warning' : 'text-ink'
          }`}
        >
          {pendingCount}{' '}
          <span className="text-sm font-medium">{pluralizePositions(pendingCount)}</span>
        </p>
        <p className="mt-1.5 text-[11px] leading-snug text-ink-muted">
          {hasDemoItems
            ? 'Вкл. 1 демо-позицию (№10)'
            : pendingCount > 0
              ? 'Цена и срок уточняются'
              : 'Все позиции оценены'}
        </p>
      </div>

      {/* 3. Сумма */}
      <div className="rounded-xl border border-line bg-surface p-4 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-ink-muted">
            {pendingCount > 0 ? 'Оценённая сумма' : 'Итого по заявке'}
          </span>
          <Wallet className="h-4 w-4 text-brand" aria-hidden="true" />
        </div>
        <p className="mt-2 tabular-nums text-xl font-bold text-ink sm:text-2xl">
          {matchedCount > 0 ? assessedTotalFormatted : '—'}
        </p>
        <p className="mt-1.5 text-[11px] leading-snug text-ink-muted">
          {matchedCount === 0
            ? 'Появится после оценки позиций'
            : pendingCount > 0
              ? 'Предварительно, без НДС'
              : 'Учебная сумма, без НДС'}
        </p>
      </div>

      {/* 4. Отгрузка */}
      <div className="rounded-xl border border-line bg-surface p-4 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-ink-muted">Срок отгрузки</span>
          <Truck className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
        </div>
        <p className="mt-2 text-lg font-bold leading-tight text-ink sm:text-xl">
          {shippingSummary}
        </p>
        <p className="mt-1.5 text-[11px] leading-snug text-ink-muted">
          {matchedCount > 0 ? 'Рабочие дни после оплаты' : 'Определится после подбора'}
        </p>
      </div>
    </section>
  );
}
