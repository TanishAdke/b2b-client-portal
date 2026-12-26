import { ArrowDown, ArrowRight, MessageSquare } from 'lucide-react';
import { localizeShippingEta, type Locale, type Translations } from '../i18n/translations';
import type { ApplicationData, OrderItem } from '../types/application';
import { classifyMatchRelation, formatRubFromKopecks } from '../utils/calculations';
import { buildLineMailtoHref } from '../utils/exports';

interface PositionItemProps {
  application: ApplicationData;
  item: OrderItem;
  locale: Locale;
  t: Translations['positions'];
}

function MatchTag({ item, t }: { item: OrderItem; t: Translations['positions'] }) {
  if (item.isDemoPlaceholder) {
    return (
      <span
        className="inline-block border border-line-strong bg-surface-muted px-2 py-0.5 font-mono text-xs font-medium text-ink-secondary"
        title={t.demoNote}
      >
        {t.demoBadge}
      </span>
    );
  }

  const info = classifyMatchRelation(item);

  if (info.relation === 'pending') {
    return (
      <span
        className="inline-block border border-pending-border bg-pending-soft px-2 py-0.5 font-mono text-xs font-semibold text-pending"
        title={info.hint}
      >
        {t.pendingBadge}
      </span>
    );
  }

  if (info.relation === 'analog') {
    return (
      <span
        className="inline-block border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-xs font-medium text-accent"
        title={info.hint}
      >
        {t.analogBadge}
      </span>
    );
  }

  if (info.relation === 'exact') {
    return (
      <span className="inline-block border border-line bg-surface-subtle px-2 py-0.5 font-mono text-xs text-ink-muted">
        {t.exactBadge}
      </span>
    );
  }

  return (
    <span
      className="inline-block border border-line bg-surface-subtle px-2 py-0.5 font-mono text-xs text-ink-muted"
      title={info.hint}
    >
      {t.normalizedBadge}
    </span>
  );
}

export function PositionRow({ application, item, locale, t }: PositionItemProps) {
  const isPending = item.status === 'pending' && !item.isDemoPlaceholder;
  const isDemo = Boolean(item.isDemoPlaceholder);
  const mailtoHref = buildLineMailtoHref(application, item, locale);

  return (
    <tr
      className={[
        'border-b border-line-subtle align-top transition-colors last:border-b-0',
        isPending
          ? 'border-l-[3px] border-l-pending bg-pending-soft'
          : isDemo
            ? 'border-l-[3px] border-l-ink-muted bg-surface-subtle'
            : 'hover:bg-surface-subtle',
      ].join(' ')}
    >
      <td className="py-4 pr-2 pl-4 font-mono text-sm text-ink-muted">
        {String(item.id).padStart(2, '0')}
      </td>

      {/* Client request */}
      <td className="min-w-[200px] py-4 pr-3">
        <p className="text-sm leading-snug break-words text-ink">{item.clientName}</p>
      </td>

      {/* Link arrow */}
      <td className="w-7 py-4 text-center" aria-hidden="true">
        <ArrowRight
          className={`mx-auto mt-0.5 h-4 w-4 ${isPending ? 'text-pending' : 'text-line-strong'}`}
        />
      </td>

      {/* Supplier offer */}
      <td className="min-w-[250px] py-4 pr-4">
        {isPending ? (
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <MatchTag item={item} t={t} />
              <a
                href={mailtoHref}
                aria-label={t.askLineAria(item.id)}
                className="no-print inline-flex items-center gap-1 font-mono text-xs text-accent underline-offset-2 hover:underline"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                {t.askLine}
              </a>
            </div>
            <p className="text-sm leading-relaxed text-ink-secondary">{t.pendingBody}</p>
          </div>
        ) : (
          <div className="space-y-1.5">
            <p className="text-sm leading-snug font-medium break-words text-ink">
              {item.supplierName}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {item.supplierSku && (
                <span className="font-mono text-xs break-all text-ink-muted">
                  {item.supplierSku}
                </span>
              )}
              <MatchTag item={item} t={t} />
              <a
                href={mailtoHref}
                aria-label={t.askLineAria(item.id)}
                className="no-print inline-flex items-center gap-1 font-mono text-xs text-ink-muted underline-offset-2 hover:text-accent hover:underline"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                {t.askLine}
              </a>
            </div>
            {isDemo && <p className="text-xs leading-relaxed text-ink-muted">{t.demoNote}</p>}
          </div>
        )}
      </td>

      {/* Quantity */}
      <td className="py-4 pr-4 text-right whitespace-nowrap font-mono text-sm text-ink">
        {item.quantity} <span className="text-ink-muted">{item.unit}</span>
      </td>

      {/* Unit price */}
      <td className="py-4 pr-4 text-right whitespace-nowrap tabular-nums text-sm">
        {item.unitPriceKopecks !== null ? (
          <span className="text-ink-secondary">
            {formatRubFromKopecks(item.unitPriceKopecks)}
          </span>
        ) : (
          <span className="font-mono text-xs font-medium text-pending">{t.pricePending}</span>
        )}
      </td>

      {/* Line total */}
      <td className="py-4 pr-4 text-right whitespace-nowrap tabular-nums text-sm">
        {item.lineTotalKopecks !== null ? (
          <span className="font-semibold text-ink">
            {formatRubFromKopecks(item.lineTotalKopecks)}
          </span>
        ) : (
          <span className="font-mono text-xs font-semibold text-pending">{t.sumPending}</span>
        )}
      </td>

      {/* Shipping ETA */}
      <td className="min-w-[150px] py-4 pr-4 text-sm leading-snug">
        {item.shippingEta ? (
          <span className="text-ink-secondary">
            {localizeShippingEta(item.shippingEta, locale)}
          </span>
        ) : (
          <span className="font-mono text-xs text-pending">{t.etaPending}</span>
        )}
      </td>
    </tr>
  );
}

export function PositionCard({ application, item, locale, t }: PositionItemProps) {
  const isPending = item.status === 'pending' && !item.isDemoPlaceholder;
  const isDemo = Boolean(item.isDemoPlaceholder);
  const mailtoHref = buildLineMailtoHref(application, item, locale);

  return (
    <article
      className={[
        'border p-4',
        isPending
          ? 'border-pending-border border-l-[3px] border-l-pending bg-pending-soft'
          : isDemo
            ? 'border-line-strong border-l-[3px] border-l-ink-muted bg-surface-subtle'
            : 'border-line bg-surface',
      ].join(' ')}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-medium text-ink-muted">
          №{String(item.id).padStart(2, '0')}
        </span>
        <MatchTag item={item} t={t} />
      </div>

      <div className="mt-3 space-y-1">
        <p className="font-mono text-xs text-ink-muted uppercase">{t.cardClient}</p>
        <p className="text-base leading-snug break-words text-ink">{item.clientName}</p>
      </div>

      <div className="my-2.5 flex items-center gap-2 text-line-strong" aria-hidden="true">
        <span className="h-px flex-1 bg-line-subtle" />
        <ArrowDown className={`h-4 w-4 ${isPending ? 'text-pending' : 'text-ink-muted'}`} />
        <span className="h-px flex-1 bg-line-subtle" />
      </div>

      <div className="space-y-1">
        <p className="font-mono text-xs text-ink-muted uppercase">{t.cardSupplier}</p>
        {isPending ? (
          <p className="text-sm leading-relaxed text-ink-secondary">{t.pendingBody}</p>
        ) : (
          <>
            <p className="text-base leading-snug font-medium break-words text-ink">
              {item.supplierName}
            </p>
            {item.supplierSku && (
              <p className="font-mono text-xs break-all text-ink-muted">{item.supplierSku}</p>
            )}
            {isDemo && <p className="text-xs leading-relaxed text-ink-muted">{t.demoNote}</p>}
          </>
        )}
      </div>

      <dl className="mt-3.5 grid grid-cols-3 gap-2 border-t border-line-subtle pt-3 text-sm">
        <div>
          <dt className="font-mono text-xs text-ink-muted uppercase">{t.cardQty}</dt>
          <dd className="mt-0.5 font-mono font-medium text-ink">
            {item.quantity} {item.unit}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-xs text-ink-muted uppercase">{t.cardPrice}</dt>
          <dd className="mt-0.5 tabular-nums text-ink-secondary">
            {item.unitPriceKopecks !== null ? (
              formatRubFromKopecks(item.unitPriceKopecks, { hideZeroDecimals: true })
            ) : (
              <span className="font-mono text-xs text-pending">{t.pricePending}</span>
            )}
          </dd>
        </div>
        <div className="text-right">
          <dt className="font-mono text-xs text-ink-muted uppercase">{t.cardSum}</dt>
          <dd className="mt-0.5 tabular-nums font-semibold text-ink">
            {item.lineTotalKopecks !== null ? (
              formatRubFromKopecks(item.lineTotalKopecks, { hideZeroDecimals: true })
            ) : (
              <span className="font-mono text-xs text-pending">{t.sumPending}</span>
            )}
          </dd>
        </div>
      </dl>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line-subtle pt-2">
        <p className="text-xs text-ink-muted">
          {item.shippingEta
            ? `${t.cardEtaPrefix} ${localizeShippingEta(item.shippingEta, locale)}`
            : t.cardEtaPending}
        </p>
        <a
          href={mailtoHref}
          aria-label={t.askLineAria(item.id)}
          className="no-print inline-flex min-h-[44px] items-center gap-1.5 border border-line bg-surface-subtle px-3 py-2 font-mono text-xs font-medium text-ink hover:border-ink"
        >
          <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.askLine}</span>
        </a>
      </div>
    </article>
  );
}
