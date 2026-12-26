import { useState } from 'react';
import { Building2, ChevronDown, Mail, Phone, ShieldAlert, User } from 'lucide-react';
import type { ApplicationData } from '../types/application';

interface ApplicationDetailsProps {
  application: ApplicationData;
  updatedAt: string;
}

export function ApplicationDetails({ application, updatedAt }: ApplicationDetailsProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <section
      aria-label="Реквизиты покупателя и детали заявки"
      className="rounded-2xl border border-line bg-surface shadow-xs"
    >
      {/* Mobile toggle header */}
      <button
        type="button"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-expanded={mobileOpen}
        aria-controls="application-details-panel"
        className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left md:hidden"
      >
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wide text-ink-muted uppercase">
            Реквизиты и контакты
          </p>
          <p className="mt-0.5 truncate text-sm font-semibold text-ink">
            {application.payer.name} · ИНН {application.payer.inn}
          </p>
        </div>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-ink-muted transition-transform ${
            mobileOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Content */}
      <div
        id="application-details-panel"
        className={[
          'grid gap-6 border-t border-line p-5 sm:p-6 md:grid-cols-2 md:border-t-0',
          mobileOpen ? 'grid' : 'hidden md:grid',
        ].join(' ')}
      >
        {/* Buyer / Payer */}
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-ink-muted uppercase">
            <Building2 className="h-4 w-4 text-brand" aria-hidden="true" />
            <span>Покупатель / Плательщик</span>
          </div>

          <p className="mt-2.5 text-base font-semibold text-ink">{application.payer.name}</p>

          <dl className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-ink-muted">ИНН</dt>
              <dd className="tabular-nums font-medium text-ink">{application.payer.inn}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted">КПП</dt>
              <dd className="tabular-nums font-medium text-ink">{application.payer.kpp}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-ink-muted">Юридический адрес</dt>
              <dd className="font-medium text-ink">{application.payer.address}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-ink-muted">Электронная почта</dt>
              <dd>
                <a
                  href={`mailto:${application.payer.email}`}
                  className="inline-flex items-center gap-1.5 font-medium text-brand hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {application.payer.email}
                </a>
              </dd>
            </div>
          </dl>

          {application.payer.isFictional && (
            <p className="mt-3 inline-flex items-start gap-1.5 rounded-lg border border-warning-border bg-warning-soft px-2.5 py-1.5 text-[11px] leading-snug text-warning">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{application.payer.note}</span>
            </p>
          )}
        </div>

        {/* Request & Supplier / Manager */}
        <div className="border-t border-line pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-6">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-ink-muted uppercase">
            <User className="h-4 w-4 text-brand" aria-hidden="true" />
            <span>Данные заявки и поставщик</span>
          </div>

          <dl className="mt-3 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-ink-muted">Номер заявки</dt>
              <dd className="tabular-nums font-semibold text-ink">№{application.number}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted">Учебный счёт</dt>
              <dd className="tabular-nums font-semibold text-ink">{application.invoice.number}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted">Заявка создана</dt>
              <dd className="font-medium text-ink">{application.createdAt}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted">Последнее обновление</dt>
              <dd className="font-medium text-ink">{updatedAt}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-ink-muted">Поставщик</dt>
              <dd className="font-medium text-ink">
                {application.supplier.name}
                <span className="mt-0.5 block text-xs font-normal text-ink-muted">
                  {application.supplier.note}
                </span>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-ink-muted">Ответственный менеджер</dt>
              <dd className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-ink-secondary sm:text-sm">
                <span className="text-ink">{application.manager.name}</span>
                <a
                  href={`mailto:${application.manager.email}`}
                  className="inline-flex items-center gap-1 text-brand hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {application.manager.email}
                </a>
                <span className="inline-flex items-center gap-1 text-ink-muted">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {application.manager.phone}
                </span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
