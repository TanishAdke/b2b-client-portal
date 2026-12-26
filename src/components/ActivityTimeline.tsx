import { Check, Circle, Clock, CreditCard, Sparkles } from 'lucide-react';
import type { TimelineEvent } from '../types/application';

interface ActivityTimelineProps {
  events: TimelineEvent[];
}

export function ActivityTimeline({ events }: ActivityTimelineProps) {
  return (
    <section
      aria-labelledby="timeline-heading"
      className="rounded-2xl border border-line bg-surface p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="timeline-heading" className="text-base font-bold text-ink">
          История обработки заявки
        </h2>
        <span className="text-xs text-ink-muted">Понятный журнал событий для покупателя</span>
      </div>

      <ol className="mt-4 space-y-4">
        {events.map((event, index) => {
          const isLast = index === events.length - 1;

          const nodeStyle = {
            done: {
              bg: 'bg-success text-white border-success',
              Icon: Check,
            },
            active: {
              bg: 'bg-brand text-white border-brand',
              Icon: Sparkles,
            },
            warning: {
              bg: 'bg-warning-soft text-warning border-warning-border',
              Icon: Clock,
            },
            payment: {
              bg: 'bg-brand-soft text-brand border-brand/25',
              Icon: CreditCard,
            },
            upcoming: {
              bg: 'bg-surface text-ink-muted border-line-strong',
              Icon: Circle,
            },
          }[event.kind];

          const Icon = nodeStyle.Icon;

          return (
            <li key={event.id} className="relative flex gap-3.5">
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute top-7 bottom-[-16px] left-3 w-px bg-line"
                />
              )}

              <span
                className={`relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${nodeStyle.bg}`}
                aria-hidden="true"
              >
                <Icon className="h-3 w-3 stroke-[2.5]" />
              </span>

              <div className="min-w-0 flex-1 pb-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <p
                    className={`text-sm font-semibold ${
                      event.kind === 'upcoming' ? 'text-ink-muted' : 'text-ink'
                    }`}
                  >
                    {event.title}
                  </p>
                  <span className="text-xs font-medium text-ink-muted">{event.timestamp}</span>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                  {event.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
