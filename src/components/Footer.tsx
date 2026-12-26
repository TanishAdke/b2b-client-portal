import type { Locale, Translations } from '../i18n/translations';

interface FooterProps {
  invoiceNumber: string;
  locale: Locale;
  t: Translations['footer'];
  onLocaleChange: (locale: Locale) => void;
}

export function Footer({ invoiceNumber, locale, t, onLocaleChange }: FooterProps) {
  return (
    <footer className="mt-10 border-t border-line bg-surface pb-20 md:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p className="text-sm leading-relaxed text-ink-secondary">
            {t.disclaimerBefore}{' '}
            <span className="font-mono font-medium text-ink">{invoiceNumber}</span>{' '}
            {t.disclaimerAfter}
          </p>
          <p className="font-mono text-xs text-ink-muted">{t.prototypeLabel}</p>
        </div>

        {/* QoL Language Switcher */}
        <div
          role="group"
          aria-label={t.languageLabel}
          className="no-print flex shrink-0 items-center"
        >
          <span className="mr-3 font-mono text-xs text-ink-muted uppercase">
            {t.languageLabel}:
          </span>
          <button
            type="button"
            onClick={() => onLocaleChange('ru')}
            aria-pressed={locale === 'ru'}
            className={[
              'min-h-[44px] cursor-pointer border px-3.5 py-2 font-mono text-xs font-medium transition',
              locale === 'ru'
                ? 'border-ink bg-ink text-white'
                : 'border-line-strong bg-surface text-ink-secondary hover:border-ink hover:text-ink',
            ].join(' ')}
          >
            Русский
          </button>
          <button
            type="button"
            onClick={() => onLocaleChange('en')}
            aria-pressed={locale === 'en'}
            className={[
              '-ml-px min-h-[44px] cursor-pointer border px-3.5 py-2 font-mono text-xs font-medium transition',
              locale === 'en'
                ? 'border-ink bg-ink text-white'
                : 'border-line-strong bg-surface text-ink-secondary hover:border-ink hover:text-ink',
            ].join(' ')}
          >
            English
          </button>
        </div>
      </div>
    </footer>
  );
}
