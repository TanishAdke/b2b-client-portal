import { useState } from 'react';
import { Check, ChevronDown, Copy } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { ApplicationData } from '../types/application';

interface ApplicationDetailsProps {
  application: ApplicationData;
  updatedAt: string;
  t: Translations['details'];
}

function CopyButton({
  value,
  label,
  copyTitle,
  copiedText,
  errorText,
}: {
  value: string;
  label: string;
  copyTitle: (label: string) => string;
  copiedText: string;
  errorText: string;
}) {
  const [state, setState] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState('copied');
      window.setTimeout(() => setState('idle'), 1800);
    } catch {
      setState('error');
      window.setTimeout(() => setState('idle'), 3500);
    }
  };

  return (
    <span className="inline-flex flex-wrap items-center">
      <button
        type="button"
        onClick={handleCopy}
        title={copyTitle(label)}
        aria-label={`${copyTitle(label)}: ${value}`}
        className="no-print -my-2 ml-1 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1 px-2 text-ink-muted transition hover:text-ink"
      >
        {state === 'copied' ? (
          <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-accent">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            {copiedText}
          </span>
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
      {state === 'error' && (
        <span role="alert" className="text-xs font-medium text-action">
          {errorText}
        </span>
      )}
    </span>
  );
}

export function ApplicationDetails({ application, updatedAt, t }: ApplicationDetailsProps) {
  const [open, setOpen] = useState(false);

  return (
    <section aria-label={t.ariaLabel} className="border border-line bg-surface">
      {/* Sleek single-line summary bar on BOTH desktop and mobile */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="application-details-panel"
        className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-3 text-left transition hover:bg-surface-subtle sm:px-6"
      >
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <span className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
            {t.mobileToggleLabel}
          </span>
          <span className="truncate text-sm font-semibold text-ink">
            {application.payer.name}
          </span>
          <span className="font-mono text-xs text-ink-muted">
            {t.inn} {application.payer.inn} · {t.kpp} {application.payer.kpp}
          </span>
          <span className="hidden font-mono text-xs text-ink-muted lg:inline">
            · {application.payer.email}
          </span>
        </div>

        <ChevronDown
          className={`h-5 w-5 shrink-0 text-ink-muted transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <div
        id="application-details-panel"
        className={open ? 'grid border-t border-line md:grid-cols-12' : 'hidden border-t border-line print:grid md:grid-cols-12'}
      >
          {/* Buyer / Payer */}
          <div className="p-5 sm:p-6 md:col-span-6 md:border-r md:border-line">
            <h2 className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
              {t.buyerHeading}
            </h2>
            <p className="mt-2 text-lg font-semibold text-ink">{application.payer.name}</p>

            <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-xs text-ink-muted uppercase">{t.inn}</dt>
                <dd className="mt-0.5 flex flex-wrap items-center font-mono text-sm font-medium text-ink">
                  {application.payer.inn}
                  <CopyButton
                    value={application.payer.inn}
                    label={t.inn}
                    copyTitle={t.copyTitle}
                    copiedText={t.copied}
                    errorText={t.copyError}
                  />
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-ink-muted uppercase">{t.kpp}</dt>
                <dd className="mt-0.5 flex flex-wrap items-center font-mono text-sm font-medium text-ink">
                  {application.payer.kpp}
                  <CopyButton
                    value={application.payer.kpp}
                    label={t.kpp}
                    copyTitle={t.copyTitle}
                    copiedText={t.copied}
                    errorText={t.copyError}
                  />
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono text-xs text-ink-muted uppercase">{t.address}</dt>
                <dd className="mt-0.5 text-base break-words text-ink">
                  {application.payer.address}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono text-xs text-ink-muted uppercase">{t.email}</dt>
                <dd className="mt-0.5 flex flex-wrap items-center text-base">
                  <a
                    href={`mailto:${application.payer.email}`}
                    className="font-medium break-all text-accent underline-offset-2 hover:underline"
                  >
                    {application.payer.email}
                  </a>
                  <CopyButton
                    value={application.payer.email}
                    label={t.email}
                    copyTitle={t.copyTitle}
                    copiedText={t.copied}
                    errorText={t.copyError}
                  />
                </dd>
              </div>
            </dl>

            {application.payer.isFictional && (
              <p className="mt-3 text-xs leading-relaxed text-pending">{t.payerNote}</p>
            )}
          </div>

          {/* Request & Supplier */}
          <div className="border-t border-line p-5 sm:p-6 md:col-span-6 md:border-t-0">
            <h2 className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
              {t.requestHeading}
            </h2>

            <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-xs text-ink-muted uppercase">{t.order}</dt>
                <dd className="mt-0.5 flex flex-wrap items-center font-mono text-sm font-semibold text-ink">
                  №{application.number}
                  <CopyButton
                    value={application.number}
                    label={t.order}
                    copyTitle={t.copyTitle}
                    copiedText={t.copied}
                    errorText={t.copyError}
                  />
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-ink-muted uppercase">{t.invoice}</dt>
                <dd className="mt-0.5 flex flex-wrap items-center font-mono text-sm font-semibold text-ink">
                  {application.invoice.number}
                  <CopyButton
                    value={application.invoice.number}
                    label={t.invoice}
                    copyTitle={t.copyTitle}
                    copiedText={t.copied}
                    errorText={t.copyError}
                  />
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-ink-muted uppercase">{t.created}</dt>
                <dd className="mt-0.5 text-sm text-ink-secondary">{t.createdAt}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-ink-muted uppercase">{t.updated}</dt>
                <dd className="mt-0.5 text-sm text-ink-secondary">{updatedAt}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono text-xs text-ink-muted uppercase">{t.supplier}</dt>
                <dd className="mt-0.5 text-base font-medium text-ink">
                  {application.supplier.name}
                  <span className="mt-0.5 block text-xs font-normal text-ink-muted">
                    {t.supplierNote}
                  </span>
                </dd>
              </div>
              <div className="border-t border-line-subtle pt-3 sm:col-span-2">
                <dt className="font-mono text-xs text-ink-muted uppercase">{t.manager}</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-secondary">
                  <span className="font-medium text-ink">{t.managerName}</span>
                  <a
                    href={`mailto:${application.manager.email}`}
                    className="break-all text-accent underline-offset-2 hover:underline"
                  >
                    {application.manager.email}
                  </a>
                  <span className="font-mono">{application.manager.phone}</span>
                </dd>
              </div>
            </dl>
          </div>
        </div>
    </section>
  );
}
