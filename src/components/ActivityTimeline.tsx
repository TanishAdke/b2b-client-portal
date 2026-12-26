import type { TimelineEvent } from '../types/application';

interface ActivityTimelineProps {
  heading: string;
  subLabel: string;
  events: TimelineEvent[];
}

export function ActivityTimeline({ heading, subLabel, events }: ActivityTimelineProps) {
  return (
    <section aria-labelledby="timeline-heading" className="border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
        <h2
          id="timeline-heading"
          className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase"
        >
          {heading}
        </h2>
        <span className="font-mono text-xs text-ink-muted">{subLabel}</span>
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
              className="grid gap-1 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
            >
              <div className="flex items-center gap-2 sm:col-span-3">
                <span className={`h-2 w-2 shrink-0 rounded-full ${marker}`} aria-hidden="true" />
                <span className="font-mono text-xs text-ink-muted">{event.timestamp}</span>
              </div>
              <div className="sm:col-span-9">
                <p
                  className={`text-base font-medium ${
                    event.kind === 'upcoming' ? 'text-ink-muted' : 'text-ink'
                  }`}
                >
                  {event.title}
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-ink-secondary">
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
