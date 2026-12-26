import { localizePositionsWord, type Locale, type Translations } from '../i18n/translations';

interface SummaryKpisProps {
  totalCount: number;
  matchedCount: number;
  pendingCount: number;
  assessedTotalFormatted: string;
  shippingSummary: string;
  hasDemoItems: boolean;
  locale: Locale;
  t: Translations['kpis'];
}

export function SummaryKpis({
  totalCount,
  matchedCount,
  pendingCount,
  assessedTotalFormatted,
  shippingSummary,
  hasDemoItems,
  locale,
  t,
}: SummaryKpisProps) {
  const progressPct = totalCount > 0 ? Math.round((matchedCount / totalCount) * 100) : 0;

  return (
    <section aria-label={t.ariaLabel} className="grid border border-line bg-surface md:grid-cols-12">
      {/* Dominant figure */}
      <div className="border-b border-line p-5 md:col-span-5 md:border-r md:border-b-0 sm:p-6">
        <span className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
          {pendingCount > 0 ? t.totalHeadingAssessed : t.totalHeadingFinal}
        </span>
        <p className="mt-1.5 tabular-nums text-3xl font-semibold tracking-tight text-ink sm:text-[36px]">
          {matchedCount > 0 ? assessedTotalFormatted : '—'}
        </p>
        <p
          className={`mt-1.5 text-sm ${
            pendingCount > 0 && matchedCount > 0 ? 'font-medium text-pending' : 'text-ink-muted'
          }`}
        >
          {matchedCount === 0
            ? t.totalSubZero
            : pendingCount > 0
              ? t.totalSubPreliminary
              : t.totalSubFinal}
        </p>
      </div>

      {/* Right asymmetric cells */}
      <div className="grid grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:col-span-7">
        <div className="flex flex-col justify-between p-5 sm:p-6">
          <span className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
            {t.matchedHeading}
          </span>
          <div className="mt-2">
            <p className="tabular-nums text-2xl font-semibold text-ink">
              {matchedCount}
              <span className="text-base font-normal text-ink-muted"> / {totalCount}</span>
            </p>
            <div
              className="mt-2.5 h-1.5 w-full bg-surface-muted"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={t.progressLabel}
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
            'flex flex-col justify-between p-5 sm:p-6',
            pendingCount > 0 ? 'bg-pending-soft/65' : '',
          ].join(' ')}
        >
          <span className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
            {t.pendingHeading}
          </span>
          <div className="mt-2">
            <p
              className={`tabular-nums text-2xl font-semibold ${
                pendingCount > 0 ? 'text-pending' : 'text-ink'
              }`}
            >
              {pendingCount}{' '}
              <span className="text-base font-normal">
                {localizePositionsWord(pendingCount, locale)}
              </span>
            </p>
            <p className="mt-1 text-xs leading-snug text-ink-muted">
              {hasDemoItems ? t.pendingDemo : pendingCount > 0 ? t.pendingHint : t.pendingDone}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-6">
          <span className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
            {t.shippingHeading}
          </span>
          <div className="mt-2">
            <p className="text-base font-semibold leading-snug text-ink">{shippingSummary}</p>
            <p className="mt-1 text-xs leading-snug text-ink-muted">
              {matchedCount > 0 ? t.shippingSubActive : t.shippingSubEmpty}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
