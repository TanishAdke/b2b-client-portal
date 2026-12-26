import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { PROCESSING_STEPS } from '../data/scenarios';
import type { Translations } from '../i18n/translations';
import type { ApplicationData, ScenarioConfig } from '../types/application';
import { PaymentCard } from './PaymentCard';

interface StatusHeroProps {
  application: ApplicationData;
  scenario: ScenarioConfig;
  assessedTotalFormatted: string;
  pendingCount: number;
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
  pendingCount,
  t,
  onRequestApprove,
  onUndoApproval,
  onOpenPreview,
  approvalNotice,
  undoneNotice,
}: StatusHeroProps) {
  const orderNumber = application.number;
  const scenarioText = t.scenarios[scenario.id];
  const currentStepIndex = PROCESSING_STEPS.findIndex((s) => s.id === scenario.id);

  const badgeTone = (() => {
    if (scenario.id === 'shipped') return 'border-accent-border bg-accent-soft text-accent';
    if (scenario.actionRequired) return 'border-action-border bg-action-soft text-action';
    if (scenario.id === 'matching') return 'border-pending-border bg-pending-soft text-pending';
    return 'border-line bg-surface-subtle text-ink-secondary';
  })();

  return (
    <section
      id="scenario-tabpanel"
      role="tabpanel"
      aria-labelledby={`tab-${scenario.id}`}
      className="border border-line bg-surface"
    >
      <div className="grid lg:grid-cols-12">
        {/* Left: Application Processing (Track A) */}
        <div className="p-5 sm:p-7 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-sm font-medium tracking-wide text-ink-muted uppercase">
                {t.hero.orderLabel} {t.header.orderPrefix}
                {orderNumber}
              </span>
              <span
                className={`inline-flex items-center border px-2.5 py-0.5 font-mono text-xs font-medium ${badgeTone}`}
              >
                {scenarioText.badgeText}
              </span>
            </div>
            <span className="font-mono text-xs text-ink-muted">
              {t.hero.updatedLabel} {scenarioText.updatedAt}
            </span>
          </div>

          <h1 className="mt-4 max-w-2xl text-2xl leading-tight font-semibold tracking-tight text-ink sm:text-[30px]">
            {scenarioText.headline}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            {scenarioText.summary}
          </p>

          {approvalNotice && (
            <div
              role="status"
              className="mt-4 flex flex-col gap-3 border-l-[3px] border-accent bg-accent-soft px-4 py-3 text-sm leading-relaxed text-accent sm:flex-row sm:items-center sm:justify-between"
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
              className="mt-4 border-l-[3px] border-ink-muted bg-surface-subtle px-4 py-3 text-sm text-ink-secondary"
            >
              {t.hero.undoneBanner}
            </p>
          )}

          {/* Desktop 5-step horizontal ledger track */}
          <div className="mt-7 hidden sm:block">
            <p className="mb-3 font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
              {t.stepState.trackHeading}
            </p>
            <ol className="grid grid-cols-5 border-t border-line">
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
                      'relative -mt-px border-t-2 pt-3 pr-2',
                      isCompleted
                        ? 'border-accent'
                        : isCurrent
                          ? 'border-ink'
                          : 'border-transparent',
                    ].join(' ')}
                  >
                    <div className="flex items-center gap-1.5 font-mono text-xs">
                      {isCompleted ? (
                        <Check className="h-3.5 w-3.5 stroke-[2.5] text-accent" aria-hidden="true" />
                      ) : (
                        <span className={isCurrent ? 'font-semibold text-ink' : 'text-ink-muted'}>
                          0{index + 1}
                        </span>
                      )}
                      <span
                        className={`text-xs uppercase tracking-wide ${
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
                    </div>
                    <p
                      className={`mt-1 text-sm leading-snug ${
                        isCurrent || isCompleted ? 'font-semibold text-ink' : 'text-ink-muted'
                      }`}
                    >
                      {t.steps[step.id].shortLabel}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Mobile compact vertical list */}
          <div className="mt-6 sm:hidden">
            <p className="mb-2 font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
              {t.stepState.trackHeading}
            </p>
            <ol className="divide-y divide-line-subtle border-y border-line">
              {PROCESSING_STEPS.map((step, index) => {
                const isCompleted =
                  index < currentStepIndex ||
                  (scenario.id === 'shipped' && index === currentStepIndex);
                const isCurrent = index === currentStepIndex && scenario.id !== 'shipped';

                return (
                  <li
                    key={step.id}
                    aria-current={index === currentStepIndex ? 'step' : undefined}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`font-mono text-xs ${
                          isCompleted
                            ? 'font-semibold text-accent'
                            : isCurrent
                              ? 'font-semibold text-ink'
                              : 'text-ink-muted'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span
                        className={`truncate text-base ${
                          isCurrent
                            ? 'font-semibold text-ink'
                            : isCompleted
                              ? 'text-ink'
                              : 'text-ink-muted'
                        }`}
                      >
                        {t.steps[step.id].shortLabel}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 font-mono text-xs uppercase tracking-wide ${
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
          </div>

          {/* Next Step / Action Required */}
          <div
            className={[
              'mt-6 border-l-[3px] p-4 sm:p-5',
              scenario.actionRequired
                ? 'border-action bg-action-soft'
                : 'border-line-strong bg-surface-subtle',
            ].join(' ')}
          >
            {scenario.actionRequired ? (
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-lg">
                  <p className="font-mono text-xs font-semibold tracking-wider text-action uppercase">
                    {t.hero.actionHeading}
                  </p>
                  <p className="mt-1 text-base font-semibold text-ink">
                    {scenarioText.actionTitle}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    {scenarioText.actionDescription}
                  </p>
                </div>
                {scenarioText.actionButtonLabel && (
                  <button
                    type="button"
                    onClick={onRequestApprove}
                    className="no-print inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 border border-action bg-action px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-action-hover"
                  >
                    <span>{scenarioText.actionButtonLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            ) : (
              <div>
                <p className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
                  {t.hero.nextHeading}
                </p>
                <p className="mt-1 text-base leading-relaxed text-ink">{scenarioText.nextStep}</p>
              </div>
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
            invoiceSubnote={scenarioText.invoiceSubnote}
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
