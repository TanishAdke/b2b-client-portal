import { FlaskConical, Info } from 'lucide-react';
import { SCENARIO_ORDER, SCENARIOS } from '../data/scenarios';
import type { ProcessingStatus } from '../types/application';

interface ScenarioSwitcherProps {
  activeScenario: ProcessingStatus;
  onChange: (scenario: ProcessingStatus) => void;
}

export function ScenarioSwitcher({ activeScenario, onChange }: ScenarioSwitcherProps) {
  const current = SCENARIOS[activeScenario];

  return (
    <section
      aria-label="Переключатель демонстрационных состояний заявки"
      className="no-print border-b border-line bg-surface-muted/90 backdrop-blur-xs"
    >
      <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 text-xs font-medium text-ink-secondary">
            <FlaskConical className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            <span>Демо-переключатель этапов заявки:</span>
          </div>

          <div
            role="tablist"
            aria-label="Сценарии обработки заявки"
            className="flex flex-wrap gap-1.5"
          >
            {SCENARIO_ORDER.map((id, idx) => {
              const scenario = SCENARIOS[id];
              const isActive = id === activeScenario;

              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onChange(id)}
                  className={[
                    'inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition sm:px-3',
                    isActive
                      ? 'border-ink bg-ink text-white shadow-xs'
                      : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink',
                  ].join(' ')}
                >
                  <span
                    className={[
                      'inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-semibold',
                      isActive ? 'bg-white/20 text-white' : 'bg-surface-muted text-ink-muted',
                    ].join(' ')}
                    aria-hidden="true"
                  >
                    {idx + 1}
                  </span>
                  <span>{scenario.tabLabel}</span>
                  {scenario.isSourceData && (
                    <span
                      className={[
                        'hidden h-1.5 w-1.5 rounded-full sm:inline-block',
                        isActive ? 'bg-emerald-400' : 'bg-emerald-500',
                      ].join(' ')}
                      title="Исходные учебные данные (order.json)"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {current.demoBanner && (
          <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-brand/20 bg-brand-soft px-3 py-2 text-xs text-slate-700">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
            <p className="leading-relaxed">{current.demoBanner}</p>
          </div>
        )}
      </div>
    </section>
  );
}
