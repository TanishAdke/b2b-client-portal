import { ArrowRight, Check } from 'lucide-react';
import { PROCESSING_STEPS } from '../data/scenarios';
import type { InvoiceInfo, ScenarioConfig } from '../types/application';
import { PaymentCard } from './PaymentCard';

interface StatusHeroProps {
  orderNumber: string;
  scenario: ScenarioConfig;
  invoice: InvoiceInfo;
  assessedTotalFormatted: string;
  pendingCount: number;
  onApproveOffer: () => void;
  onOpenPreview: () => void;
  approvalNotice: boolean;
}

export function StatusHero({
  orderNumber,
  scenario,
  invoice,
  assessedTotalFormatted,
  pendingCount,
  onApproveOffer,
  onOpenPreview,
  approvalNotice,
}: StatusHeroProps) {
  const currentStepIndex = PROCESSING_STEPS.findIndex((s) => s.id === scenario.id);

  const badgeTone = (() => {
    if (scenario.id === 'shipped') return 'border-accent-border bg-accent-soft text-accent';
    if (scenario.actionRequired) return 'border-action-border bg-action-soft text-action';
    if (scenario.id === 'matching') return 'border-pending-border bg-pending-soft text-pending';
    return 'border-line bg-surface-subtle text-ink-secondary';
  })();

  return (
    <section
      aria-label="Статус обработки заявки и оплаты"
      className="border border-line bg-surface"
    >
      <div className="grid lg:grid-cols-12">
        {/* Left: Application Processing (Track A) */}
        <div className="p-5 sm:p-7 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-medium tracking-wide text-ink-muted uppercase">
                Заявка №{orderNumber}
              </span>
              <span
                className={`inline-flex items-center border px-2 py-0.5 font-mono text-[11px] font-medium ${badgeTone}`}
              >
                {scenario.badgeText}
              </span>
            </div>
            <span className="font-mono text-[11px] text-ink-muted">
              обновлено {scenario.updatedAt}
            </span>
          </div>

          <h1 className="mt-4 max-w-2xl text-2xl leading-tight font-semibold tracking-tight text-ink sm:text-[28px]">
            {scenario.headline}
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ink-secondary">
            {scenario.summary}
          </p>

          {approvalNotice && (
            <p
              role="status"
              className="mt-4 border-l-2 border-accent bg-accent-soft px-3.5 py-2.5 text-xs leading-relaxed text-accent sm:text-sm"
            >
              Предложение согласовано (демо). Обработка переведена в «В работе», оплата — в
              «Ожидает оплаты».
            </p>
          )}

          {/* Desktop 5-step horizontal ledger track */}
          <div className="mt-7 hidden sm:block">
            <p className="mb-3 font-mono text-[10px] font-medium tracking-widest text-ink-muted uppercase">
              Ход обработки заявки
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
                    <div className="flex items-center gap-1.5 font-mono text-[11px]">
                      {isCompleted ? (
                        <Check className="h-3.5 w-3.5 stroke-[2.5] text-accent" aria-hidden="true" />
                      ) : (
                        <span
                          className={
                            isCurrent ? 'font-semibold text-ink' : 'text-ink-muted'
                          }
                        >
                          0{index + 1}
                        </span>
                      )}
                      <span
                        className={`text-[10px] uppercase tracking-wide ${
                          isCompleted
                            ? 'text-accent'
                            : isCurrent
                              ? 'font-semibold text-ink'
                              : 'text-ink-muted'
                        }`}
                      >
                        {isCompleted ? 'готово' : isCurrent ? 'сейчас' : 'далее'}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-xs leading-snug ${
                        isCurrent || isCompleted
                          ? 'font-semibold text-ink'
                          : 'text-ink-muted'
                      }`}
                    >
                      {step.shortLabel}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Mobile compact vertical list */}
          <div className="mt-6 sm:hidden">
            <p className="mb-2 font-mono text-[10px] font-medium tracking-widest text-ink-muted uppercase">
              Ход обработки заявки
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
                    className="flex items-center justify-between gap-3 py-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`font-mono text-[11px] ${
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
                        className={`truncate text-sm ${
                          isCurrent
                            ? 'font-semibold text-ink'
                            : isCompleted
                              ? 'text-ink'
                              : 'text-ink-muted'
                        }`}
                      >
                        {step.shortLabel}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 font-mono text-[10px] uppercase tracking-wide ${
                        isCompleted
                          ? 'text-accent'
                          : isCurrent
                            ? 'font-semibold text-ink'
                            : 'text-ink-muted'
                      }`}
                    >
                      {isCompleted ? 'готово' : isCurrent ? 'сейчас' : 'далее'}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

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
                  <p className="font-mono text-[10px] font-semibold tracking-wider text-action uppercase">
                    Требуется действие покупателя
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">{scenario.actionTitle}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                    {scenario.actionDescription}
                  </p>
                </div>
                {scenario.actionButtonLabel && (
                  <button
                    type="button"
                    onClick={onApproveOffer}
                    className="no-print inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 border border-action bg-action px-4 py-2 text-xs font-semibold text-white transition hover:bg-action-hover"
                  >
                    <span>{scenario.actionButtonLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            ) : (
              <div>
                <p className="font-mono text-[10px] font-medium tracking-wider text-ink-muted uppercase">
                  Следующий шаг
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink">{scenario.nextStep}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Payment Status (Track B) */}
        <div className="lg:col-span-4">
          <PaymentCard
            paymentStatus={scenario.paymentStatus}
            invoice={invoice}
            invoiceAvailable={scenario.invoiceAvailable}
            invoiceLabel={scenario.invoiceLabel}
            invoiceSubnote={scenario.invoiceSubnote}
            assessedTotalFormatted={assessedTotalFormatted}
            pendingCount={pendingCount}
            onOpenPreview={onOpenPreview}
          />
        </div>
      </div>
    </section>
  );
}
