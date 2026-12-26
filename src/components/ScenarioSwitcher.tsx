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
      aria-label="Переключатель состояний заявки для проверки"
      className="no-print border-b border-line bg-surface-muted"
    >
      <div className="mx-auto max-w-6xl px-4 py-2.5 sm:px-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <span className="font-mono text-[11px] font-medium tracking-wide text-ink-muted uppercase">
            Просмотр этапа (демо):
          </span>

          <div
            role="tablist"
            aria-label="Этапы обработки заявки"
            className="flex flex-wrap gap-1"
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
                    'inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-xs font-medium transition',
                    isActive
                      ? 'border-ink bg-ink text-white'
                      : 'border-line bg-surface text-ink-secondary hover:border-ink-muted hover:text-ink',
                  ].join(' ')}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? 'text-neutral-300' : 'text-ink-muted'
                    }`}
                    aria-hidden="true"
                  >
                    0{idx + 1}
                  </span>
                  <span>{scenario.tabLabel}</span>
                  {scenario.isSourceData && (
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? 'bg-emerald-400' : 'bg-accent'
                      }`}
                      title="Точные учебные данные (order.json)"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {current.demoBanner && (
          <p className="mt-2 border-l-2 border-ink-muted pl-2.5 text-xs leading-relaxed text-ink-secondary">
            {current.demoBanner}
          </p>
        )}
      </div>
    </section>
  );
}
