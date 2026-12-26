import type { TimelineEvent } from '../types/application';

interface ActivityTimelineProps {
  events: TimelineEvent[];
}

export function ActivityTimeline({ events }: ActivityTimelineProps) {
  return (
    <section
      aria-labelledby="timeline-heading"
      className="border border-line bg-surface p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
        <h2 id="timeline-heading" className="font-mono text-[11px] font-medium tracking-widest text-ink-muted uppercase">
          Журнал обработки заявки
        </h2>
        <span className="font-mono text-[11px] text-ink-muted">хронология</span>
      </div>

      <ol className="divide-y divide-line-subtle border-t border-line">
        {events.map((event) => {
          const marker = {
            done: 'bg-accent',
            active: 'bg-ink',
            warning: 'bg-pending',
            payment: 'bg-ink-secondary',
            upcoming: 'bg-line-strong',
          }[event.kind];

          return (
            <li
              key={event.id}
              className="grid gap-1 py-3 sm:grid-cols-12 sm:items-baseline sm:gap-4"
            >
              <div className="flex items-center gap-2 sm:col-span-3">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${marker}`} aria-hidden="true" />
                <span className="font-mono text-[11px] text-ink-muted">{event.timestamp}</span>
              </div>
              <div className="sm:col-span-9">
                <p
                  className={`text-sm font-medium ${
                    event.kind === 'upcoming' ? 'text-ink-muted' : 'text-ink'
                  }`}
                >
                  {event.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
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
