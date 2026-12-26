import { useState } from 'react';
import { Check, ChevronDown, Copy } from 'lucide-react';
import type { ApplicationData } from '../types/application';

interface ApplicationDetailsProps {
  application: ApplicationData;
  updatedAt: string;
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors in restricted environments
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`Скопировать ${label}`}
      aria-label={`Скопировать ${label}: ${value}`}
      className="no-print ml-1.5 inline-flex cursor-pointer items-center gap-1 text-ink-muted transition hover:text-ink"
    >
      {copied ? (
        <span className="inline-flex items-center gap-0.5 font-mono text-[10px] text-accent">
          <Check className="h-3 w-3" aria-hidden="true" />
          ок
        </span>
      ) : (
        <Copy className="h-3 w-3" aria-hidden="true" />
      )}
    </button>
  );
}

export function ApplicationDetails({ application, updatedAt }: ApplicationDetailsProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <section
      aria-label="Реквизиты покупателя и детали заявки"
      className="border border-line bg-surface"
    >
      {/* Mobile toggle */}
      <button
        type="button"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-expanded={mobileOpen}
        aria-controls="application-details-panel"
        className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-3.5 text-left md:hidden"
      >
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-medium tracking-widest text-ink-muted uppercase">
            Реквизиты и контакты
          </p>
          <p className="mt-0.5 truncate text-sm font-medium text-ink">
            {application.payer.name} · ИНН {application.payer.inn}
          </p>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${
            mobileOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <div
        id="application-details-panel"
        className={[
          'grid border-t border-line md:grid-cols-12 md:border-t-0',
          mobileOpen ? 'grid' : 'hidden md:grid',
        ].join(' ')}
      >
        {/* Buyer / Payer */}
        <div className="p-5 sm:p-6 md:col-span-6 md:border-r md:border-line">
          <h2 className="font-mono text-[10px] font-medium tracking-widest text-ink-muted uppercase">
            Покупатель / Плательщик
          </h2>
          <p className="mt-2 text-base font-semibold text-ink">{application.payer.name}</p>

          <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[10px] text-ink-muted uppercase">ИНН</dt>
              <dd className="mt-0.5 flex items-center font-mono text-xs font-medium text-ink">
                {application.payer.inn}
                <CopyButton value={application.payer.inn} label="ИНН" />
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] text-ink-muted uppercase">КПП</dt>
              <dd className="mt-0.5 flex items-center font-mono text-xs font-medium text-ink">
                {application.payer.kpp}
                <CopyButton value={application.payer.kpp} label="КПП" />
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono text-[10px] text-ink-muted uppercase">Адрес</dt>
              <dd className="mt-0.5 text-sm text-ink">{application.payer.address}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono text-[10px] text-ink-muted uppercase">Email</dt>
              <dd className="mt-0.5 flex items-center text-sm">
                <a
                  href={`mailto:${application.payer.email}`}
                  className="font-medium text-accent underline-offset-2 hover:underline"
                >
                  {application.payer.email}
                </a>
                <CopyButton value={application.payer.email} label="email" />
              </dd>
            </div>
          </dl>

          {application.payer.isFictional && (
            <p className="mt-3 text-[11px] leading-snug text-pending">
              {application.payer.note}
            </p>
          )}
        </div>

        {/* Request & Supplier */}
        <div className="border-t border-line p-5 sm:p-6 md:col-span-6 md:border-t-0">
          <h2 className="font-mono text-[10px] font-medium tracking-widest text-ink-muted uppercase">
            Параметры заявки и контакты
          </h2>

          <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            <div>
              <dt className="font-mono text-[10px] text-ink-muted uppercase">Заявка</dt>
              <dd className="mt-0.5 flex items-center font-mono text-xs font-semibold text-ink">
                №{application.number}
                <CopyButton value={application.number} label="номер заявки" />
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] text-ink-muted uppercase">Счёт</dt>
              <dd className="mt-0.5 flex items-center font-mono text-xs font-semibold text-ink">
                {application.invoice.number}
                <CopyButton value={application.invoice.number} label="номер счёта" />
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] text-ink-muted uppercase">Создана</dt>
              <dd className="mt-0.5 text-xs text-ink-secondary">{application.createdAt}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] text-ink-muted uppercase">Обновлена</dt>
              <dd className="mt-0.5 text-xs text-ink-secondary">{updatedAt}</dd>
            </div>
            <div className="col-span-2">
              <dt className="font-mono text-[10px] text-ink-muted uppercase">Поставщик</dt>
              <dd className="mt-0.5 text-sm font-medium text-ink">
                {application.supplier.name}
                <span className="block text-[11px] font-normal text-ink-muted">
                  {application.supplier.note}
                </span>
              </dd>
            </div>
            <div className="col-span-2 border-t border-line-subtle pt-2.5">
              <dt className="font-mono text-[10px] text-ink-muted uppercase">Менеджер</dt>
              <dd className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-secondary">
                <span className="font-medium text-ink">{application.manager.name}</span>
                <a
                  href={`mailto:${application.manager.email}`}
                  className="text-accent underline-offset-2 hover:underline"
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
