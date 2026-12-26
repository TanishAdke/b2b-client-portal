import { useRef, useState } from 'react';
import { Check, Link2 } from 'lucide-react';
import { SCENARIO_ORDER, SCENARIOS } from '../data/scenarios';
import type { Translations } from '../i18n/translations';
import type { ProcessingStatus } from '../types/application';

interface ScenarioSwitcherProps {
  activeScenario: ProcessingStatus;
  t: Translations;
  onChange: (scenario: ProcessingStatus) => void;
}

export function ScenarioSwitcher({ activeScenario, t, onChange }: ScenarioSwitcherProps) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [linkState, setLinkState] = useState<'idle' | 'copied' | 'error'>('idle');
  const current = t.scenarios[activeScenario];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = -1;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % SCENARIO_ORDER.length;
    else if (e.key === 'ArrowLeft')
      nextIndex = (index - 1 + SCENARIO_ORDER.length) % SCENARIO_ORDER.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = SCENARIO_ORDER.length - 1;

    if (nextIndex !== -1) {
      e.preventDefault();
      const targetId = SCENARIO_ORDER[nextIndex];
      onChange(targetId);
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLinkState('copied');
      window.setTimeout(() => setLinkState('idle'), 1800);
    } catch {
      setLinkState('error');
      window.setTimeout(() => setLinkState('idle'), 3000);
    }
  };

  return (
    <section
      aria-label={t.switcher.ariaSection}
      className="no-print border-b border-line bg-surface-muted"
    >
      <div className="mx-auto max-w-6xl px-4 py-2.5 sm:px-6">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2 lg:justify-start">
            <span className="font-mono text-xs font-medium tracking-wide text-ink-muted uppercase">
              {t.switcher.label}
            </span>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-xs font-medium text-ink-secondary transition hover:border-ink hover:text-ink lg:hidden"
            >
              {linkState === 'copied' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span className="text-accent">{t.switcher.copiedLink}</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.switcher.copyLink}</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <div
              role="tablist"
              aria-label={t.switcher.ariaTablist}
              className="flex flex-wrap gap-1.5"
            >
              {SCENARIO_ORDER.map((id, idx) => {
                const isSource = SCENARIOS[id].isSourceData;
                const isActive = id === activeScenario;

                return (
                  <button
                    key={id}
                    id={`tab-${id}`}
                    ref={(el) => {
                      buttonRefs.current[idx] = el;
                    }}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    aria-controls="scenario-tabpanel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => onChange(id)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={[
                      'inline-flex min-h-[44px] cursor-pointer items-center gap-2 border px-3 py-2 text-sm font-medium transition',
                      isActive
                        ? 'border-ink bg-ink text-white'
                        : 'border-line bg-surface text-ink-secondary hover:border-ink hover:text-ink',
                    ].join(' ')}
                  >
                    <span
                      className={`font-mono text-xs ${
                        isActive ? 'text-neutral-300' : 'text-ink-muted'
                      }`}
                      aria-hidden="true"
                    >
                      0{idx + 1}
                    </span>
                    <span>{t.scenarios[id].tabLabel}</span>
                    {isSource && (
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isActive ? 'bg-emerald-400' : 'bg-accent'
                        }`}
                        title={t.switcher.sourceDataTitle}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="hidden min-h-[44px] cursor-pointer items-center gap-1.5 border border-line-strong bg-surface px-3 py-2 font-mono text-xs font-medium text-ink-secondary transition hover:border-ink hover:text-ink lg:inline-flex"
            >
              {linkState === 'copied' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span className="text-accent">{t.switcher.copiedLink}</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.switcher.copyLink}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {linkState === 'error' && (
          <p role="alert" className="mt-2 text-xs font-medium text-action">
            {t.switcher.copyLinkError}
          </p>
        )}

        {current.demoBanner && (
          <p className="mt-2.5 border-l-2 border-ink-muted pl-3 text-sm leading-relaxed text-ink-secondary">
            {current.demoBanner}
          </p>
        )}
      </div>
    </section>
  );
}
