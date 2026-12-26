import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { PROCESSING_STEPS } from '../data/scenarios';
import { localizePositionsWord, type Locale, type Translations } from '../i18n/translations';
import type { ApplicationData, ScenarioConfig } from '../types/application';
import { PaymentCard } from './PaymentCard';

interface StatusHeroProps {
  application: ApplicationData;
  scenario: ScenarioConfig;
  assessedTotalFormatted: string;
  matchedCount: number;
  totalCount: number;
  pendingCount: number;
  shippingSummary: string;
  locale: Locale;
  t: Translations;
  onRequestApprove: () => void;
  onUndoApproval: () => void;
  onOpenPreview: () => void;
  approvalNotice: boolean;
  undoneNotice: boolean;
}

export function StatusHero({
  application,
  scenario,
  assessedTotalFormatted,
  matchedCount,
  totalCount,
  pendingCount,
  shippingSummary,
  locale,
  t,
  onRequestApprove,
  onUndoApproval,
  onOpenPreview,
  approvalNotice,
  undoneNotice,
}: StatusHeroProps) {
  const scenarioText = t.scenarios[scenario.id];
  const currentStepIndex = PROCESSING_STEPS.findIndex((s) => s.id === scenario.id);
  const progressPct = totalCount > 0 ? Math.round((matchedCount / totalCount) * 100) : 0;

  return (
    <section
      id="scenario-tabpanel"
      role="tabpanel"
      aria-labelledby={`tab-${scenario.id}`}
      className="border border-line bg-surface"
    >
      <div className="grid lg:grid-cols-12">
        {/* Left: Application Processing (Track A) */}
        <div className="p-6 sm:p-7 lg:col-span-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
                {t.hero.orderLabel} {t.header.orderPrefix}
                {application.number}
              </span>
              <span className="text-line-strong" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-xs font-medium text-pending">
                {t.hero.trainingMark}
              </span>
            </div>
            <span className="font-mono text-xs text-ink-muted">
              {t.hero.updatedLabel} {scenarioText.updatedAt}
            </span>
          </div>

          <h1 className="mt-3 max-w-2xl text-2xl leading-tight font-semibold tracking-tight text-ink sm:text-[30px]">
            {scenarioText.headline}
          </h1>

          {/* Compact consolidated progress metrics (replaces separate KPI box band) */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-ink-secondary">
            <span>
              <strong className="font-semibold text-ink">
                {matchedCount} / {totalCount}
              </strong>{' '}
              {t.kpis.matchedHeading.toLowerCase()}
            </span>
            <span className="text-line-strong" aria-hidden="true">
              ·
            </span>
            <span className={pendingCount > 0 ? 'font-semibold text-pending' : ''}>
              {pendingCount} {localizePositionsWord(pendingCount, locale)}{' '}
              {pendingCount > 0 ? t.kpis.pendingHint : t.kpis.pendingDone}
            </span>
            <span className="text-line-strong" aria-hidden="true">
              ·
            </span>
            <span>
              {t.kpis.shippingHeading}: <strong className="font-medium text-ink">{shippingSummary}</strong>
            </span>
          </div>

          {/* Subtle progress hairline */}
          <div
            className="mt-3 h-1 w-full max-w-md bg-surface-muted"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={t.kpis.progressLabel}
          >
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {approvalNotice && (
            <div
              role="status"
              className="mt-5 flex flex-col gap-3 border-l-[3px] border-accent bg-accent-soft px-4 py-3 text-sm text-accent sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="font-medium">{t.hero.approvalBanner}</span>
              <button
                type="button"
                onClick={onUndoApproval}
                className="no-print inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 border border-accent-border bg-surface px-3 py-2 text-sm font-medium text-accent transition hover:border-accent"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.undoApproval}</span>
              </button>
            </div>
          )}

          {undoneNotice && (
            <p
              role="status"
              className="mt-5 border-l-[3px] border-ink-muted bg-surface-subtle px-4 py-3 text-sm text-ink-secondary"
            >
              {t.hero.undoneBanner}
            </p>
          )}

          {/* Desktop 5-step horizontal track */}
          <ol className="mt-7 hidden grid-cols-5 border-t border-line sm:grid">
            {PROCESSING_STEPS.map((step, index) => {
              const isCompleted =
                index < currentStepIndex ||
                (scenario.id === 'shipped' && index === currentStepIndex);
              const isCurrent = index === currentStepIndex && scenario.id !== 'shipped';

              return (
                <li
                  key={step.id}
                  aria-current={index === currentStepIndex ? 'step' : undefined}
                  className={[
                    '-mt-px border-t-2 pt-3 pr-2',
                    isCompleted
                      ? 'border-accent'
                      : isCurrent
                        ? 'border-ink'
                        : 'border-transparent',
                  ].join(' ')}
                >
                  <div className="flex items-center gap-1.5 text-sm">
                    {isCompleted && (
                      <Check className="h-3.5 w-3.5 shrink-0 stroke-[2.5] text-accent" aria-hidden="true" />
                    )}
                    <span
                      className={
                        isCurrent
                          ? 'font-semibold text-ink'
                          : isCompleted
                            ? 'font-medium text-accent'
                            : 'text-ink-muted'
                      }
                    >
                      {t.steps[step.id].shortLabel}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Mobile compact vertical list */}
          <ol className="mt-6 divide-y divide-line-subtle border-y border-line sm:hidden">
            {PROCESSING_STEPS.map((step, index) => {
              const isCompleted =
                index < currentStepIndex ||
                (scenario.id === 'shipped' && index === currentStepIndex);
              const isCurrent = index === currentStepIndex && scenario.id !== 'shipped';

              return (
                <li
                  key={step.id}
                  aria-current={index === currentStepIndex ? 'step' : undefined}
                  className="flex items-center justify-between gap-3 py-2.5"
                >
                  <span
                    className={`text-base ${
                      isCurrent
                        ? 'font-semibold text-ink'
                        : isCompleted
                          ? 'text-ink'
                          : 'text-ink-muted'
                    }`}
                  >
                    {t.steps[step.id].shortLabel}
                  </span>
                  <span
                    className={`font-mono text-xs uppercase ${
                      isCompleted
                        ? 'text-accent'
                        : isCurrent
                          ? 'font-semibold text-ink'
                          : 'text-ink-muted'
                    }`}
                  >
                    {isCompleted
                      ? t.stepState.done
                      : isCurrent
                        ? t.stepState.current
                        : t.stepState.next}
                  </span>
                </li>
              );
            })}
          </ol>

          {/* Next Step / Action Required */}
          <div
            className={[
              'mt-6 border-l-[3px] p-4',
              scenario.actionRequired
                ? 'border-action bg-action-soft'
                : 'border-line-strong bg-surface-subtle',
            ].join(' ')}
          >
            {scenario.actionRequired ? (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-lg">
                  <p className="font-mono text-xs font-semibold tracking-wider text-action uppercase">
                    {t.hero.actionHeading}
                  </p>
                  <p className="mt-1 text-base font-semibold text-ink">
                    {scenarioText.actionTitle}
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink-secondary">
                    {scenarioText.actionDescription}
                  </p>
                </div>
                {scenarioText.actionButtonLabel && (
                  <button
                    type="button"
                    onClick={onRequestApprove}
                    className="no-print inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-action bg-action px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-action-hover active:translate-y-[0.5px]"
                  >
                    <span>{scenarioText.actionButtonLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            ) : (
              <p className="text-base leading-relaxed text-ink-secondary">
                <strong className="font-medium text-ink">{t.hero.nextHeading}:</strong>{' '}
                {scenarioText.nextStep}
              </p>
            )}
          </div>
        </div>

        {/* Right: Payment Status (Track B) */}
        <div className="lg:col-span-4">
          <PaymentCard
            application={application}
            paymentStatus={scenario.paymentStatus}
            invoiceAvailable={scenario.invoiceAvailable}
            invoiceLabel={scenarioText.invoiceLabel}
            assessedTotalFormatted={assessedTotalFormatted}
            pendingCount={pendingCount}
            t={t}
            onOpenPreview={onOpenPreview}
          />
        </div>
      </div>
    </section>
  );
}
