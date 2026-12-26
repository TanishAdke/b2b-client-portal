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
    <section
      aria-label="Сводка по заявке"
      className="grid border border-line bg-surface md:grid-cols-12"
    >
      {/* Dominant figure: Preliminary / Final total */}
      <div className="border-b border-line p-5 md:col-span-5 md:border-r md:border-b-0 sm:p-6">
        <span className="font-mono text-[10px] font-medium tracking-widest text-ink-muted uppercase">
          {pendingCount > 0 ? 'Итог по оценённым позициям' : 'Итого по заявке'}
        </span>
        <p className="mt-1.5 tabular-nums text-3xl font-semibold tracking-tight text-ink sm:text-[34px]">
          {matchedCount > 0 ? assessedTotalFormatted : '—'}
        </p>
        <p
          className={`mt-1.5 text-xs ${
            pendingCount > 0 && matchedCount > 0 ? 'text-pending' : 'text-ink-muted'
          }`}
        >
          {matchedCount === 0
            ? 'Сумма появится после оценки позиций'
            : pendingCount > 0
              ? 'Предварительный расчёт · без НДС · может вырасти'
              : 'Учебная сумма · без отдельного НДС'}
        </p>
      </div>

      {/* Right asymmetric cells */}
      <div className="grid grid-cols-3 divide-x divide-line md:col-span-7">
        <div className="flex flex-col justify-between p-4 sm:p-6">
          <span className="font-mono text-[10px] font-medium tracking-wider text-ink-muted uppercase">
            Подобрано
          </span>
          <div className="mt-2">
            <p className="tabular-nums text-lg font-semibold text-ink sm:text-2xl">
              {matchedCount}
              <span className="text-sm font-normal text-ink-muted"> / {totalCount}</span>
            </p>
            <div
              className="mt-2.5 h-1 w-full bg-surface-muted"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Доля подобранных позиций"
            >
              <div
                className="h-full bg-accent transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        <div
          className={[
            'flex flex-col justify-between p-4 sm:p-6',
            pendingCount > 0 ? 'bg-pending-soft/60' : '',
          ].join(' ')}
        >
          <span className="font-mono text-[10px] font-medium tracking-wider text-ink-muted uppercase">
            В подборе
          </span>
          <div className="mt-2">
            <p
              className={`tabular-nums text-lg font-semibold sm:text-2xl ${
                pendingCount > 0 ? 'text-pending' : 'text-ink'
              }`}
            >
              {pendingCount}{' '}
              <span className="hidden text-sm font-normal sm:inline">
                {pluralizePositions(pendingCount)}
              </span>
            </p>
            <p className="mt-1 text-[11px] leading-snug text-ink-muted">
              {hasDemoItems
                ? 'вкл. демо №10'
                : pendingCount > 0
                  ? 'цена уточняется'
                  : 'всё оценено'}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between p-4 sm:p-6">
          <span className="font-mono text-[10px] font-medium tracking-wider text-ink-muted uppercase">
            Отгрузка
          </span>
          <div className="mt-2">
            <p className="text-sm font-semibold leading-snug text-ink sm:text-base">
              {shippingSummary}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-ink-muted">
              {matchedCount > 0 ? 'раб. дн. после оплаты' : 'после подбора'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
