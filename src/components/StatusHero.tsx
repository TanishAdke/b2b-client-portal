import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react';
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
    if (scenario.id === 'shipped') {
      return 'border-success-border bg-success-soft text-success';
    }
    if (scenario.actionRequired) {
      return 'border-action-border bg-action-soft text-action';
    }
    if (scenario.id === 'matching') {
      return 'border-warning-border bg-warning-soft text-warning';
    }
    return 'border-brand/25 bg-brand-soft text-brand';
  })();

  return (
    <section aria-label="Текущий статус заявки и оплаты" className="grid gap-4 lg:grid-cols-12">
      {/* Track A: Обработка заявки */}
      <div className="rounded-2xl border border-line bg-surface p-5 shadow-xs sm:p-6 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
              Заявка №{orderNumber}
            </h1>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeTone}`}
            >
              {scenario.badgeText}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Обновлено: {scenario.updatedAt}
          </span>
        </div>

        <h2 className="mt-3 text-base font-semibold text-ink sm:text-lg">{scenario.headline}</h2>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-ink-secondary">
          {scenario.summary}
        </p>

        {approvalNotice && (
          <div
            role="status"
            className="mt-4 flex items-center gap-2.5 rounded-xl border border-success-border bg-success-soft px-4 py-3 text-sm text-success"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>
              <strong>Предложение согласовано (демо-действие).</strong> Заявка переведена на этап
              «В работе», статус оплаты обновлён отдельно на «Ожидает оплаты».
            </span>
          </div>
        )}

        {/* Horizontal Stepper (Tablet/Desktop) */}
        <div className="mt-6 hidden sm:block">
          <p className="mb-3 text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
            Этапы обработки заявки
          </p>
          <ol className="grid grid-cols-5 gap-2">
            {PROCESSING_STEPS.map((step, index) => {
              const isCompleted =
                index < currentStepIndex ||
                (scenario.id === 'shipped' && index === currentStepIndex);
              const isCurrent = index === currentStepIndex && scenario.id !== 'shipped';

              return (
                <li
                  key={step.id}
                  aria-current={index === currentStepIndex ? 'step' : undefined}
                  className="relative flex flex-col items-start"
                >
                  {/* Connector line */}
                  {index < PROCESSING_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={[
                        'absolute top-3.5 right-0 left-7 h-0.5',
                        index < currentStepIndex ? 'bg-success' : 'bg-line',
                      ].join(' ')}
                    />
                  )}

                  <span
                    className={[
                      'relative z-10 flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold transition',
                      isCompleted
                        ? 'border-success bg-success text-white'
                        : isCurrent
                          ? 'border-brand bg-brand text-white ring-4 ring-brand/15'
                          : 'border-line-strong bg-surface text-ink-muted',
                    ].join(' ')}
                  >
                    {isCompleted ? (
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                    ) : (
                      index + 1
                    )}
                  </span>

                  <span
                    className={[
                      'mt-2 text-xs font-semibold leading-tight',
                      isCurrent
                        ? 'text-brand'
                        : isCompleted
                          ? 'text-ink'
                          : 'text-ink-muted',
                    ].join(' ')}
                  >
                    {step.shortLabel}
                  </span>
                  <span className="mt-0.5 text-[11px] leading-snug text-ink-muted">
                    {isCompleted
                      ? 'Выполнено'
                      : isCurrent
                        ? 'Сейчас здесь'
                        : 'Далее'}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Vertical Stepper (Mobile) */}
        <div className="mt-5 sm:hidden">
          <p className="mb-2.5 text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
            Этапы обработки заявки
          </p>
          <ol className="space-y-2.5">
            {PROCESSING_STEPS.map((step, index) => {
              const isCompleted =
                index < currentStepIndex ||
                (scenario.id === 'shipped' && index === currentStepIndex);
              const isCurrent = index === currentStepIndex && scenario.id !== 'shipped';

              return (
                <li
                  key={step.id}
                  aria-current={index === currentStepIndex ? 'step' : undefined}
                  className="flex items-start gap-3"
                >
                  <span
                    className={[
                      'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold',
                      isCompleted
                        ? 'border-success bg-success text-white'
                        : isCurrent
                          ? 'border-brand bg-brand text-white ring-3 ring-brand/15'
                          : 'border-line-strong bg-surface text-ink-muted',
                    ].join(' ')}
                  >
                    {isCompleted ? (
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                    ) : (
                      index + 1
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={[
                          'text-sm font-semibold',
                          isCurrent
                            ? 'text-brand'
                            : isCompleted
                              ? 'text-ink'
                              : 'text-ink-muted',
                        ].join(' ')}
                      >
                        {step.shortLabel}
                      </span>
                      {isCurrent && (
                        <span className="rounded bg-brand-soft px-1.5 py-0.5 text-[10px] font-semibold text-brand">
                          текущий этап
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-ink-muted">{step.buyerDescription}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Next step / Action required */}
        <div
          className={[
            'mt-6 rounded-xl border p-4',
            scenario.actionRequired
              ? 'border-action-border bg-action-soft'
              : 'border-line bg-surface-muted',
          ].join(' ')}
        >
          {scenario.actionRequired ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5">
                <AlertTriangle
                  className="mt-0.5 h-5 w-5 shrink-0 text-action"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-ink">{scenario.actionTitle}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {scenario.actionDescription}
                  </p>
                </div>
              </div>
              {scenario.actionButtonLabel && (
                <button
                  type="button"
                  onClick={onApproveOffer}
                  className="no-print inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-action px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-orange-700"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{scenario.actionButtonLabel}</span>
                </button>
              )}
            </div>
          ) : (
            <div className="flex items-start gap-2.5">
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold tracking-wide text-ink-muted uppercase">
                  Что будет дальше
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-ink">{scenario.nextStep}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Track B: Оплата (независимый статус) */}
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
    </section>
  );
}
