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
      className="no-print border-b border-line-subtle bg-surface-muted/70"
    >
      <div className="mx-auto max-w-6xl px-4 py-1.5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-1 gap-y-1">
            <span className="mr-2 font-mono text-xs text-ink-muted uppercase">
              {t.switcher.label}
            </span>

            <div
              role="tablist"
              aria-label={t.switcher.ariaTablist}
              className="flex flex-wrap gap-1"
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
                      'inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border-b-2 px-2.5 py-1.5 text-sm transition',
                      isActive
                        ? 'border-ink font-semibold text-ink'
                        : 'border-transparent font-medium text-ink-muted hover:text-ink',
                    ].join(' ')}
                  >
                    <span>{t.scenarios[id].tabLabel}</span>
                    {isSource && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                        title={t.switcher.sourceDataTitle}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 px-2.5 py-1.5 font-mono text-xs text-ink-muted transition hover:text-ink"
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

        {linkState === 'error' && (
          <p role="alert" className="pb-1 text-xs font-medium text-action">
            {t.switcher.copyLinkError}
          </p>
        )}

        {current.demoBanner && (
          <p className="pb-2 text-xs leading-relaxed text-ink-secondary">{current.demoBanner}</p>
        )}
      </div>
    </section>
  );
}
