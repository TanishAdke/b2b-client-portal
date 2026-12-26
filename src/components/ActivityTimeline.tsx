import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { TimelineEvent } from '../types/application';

interface ActivityTimelineProps {
  heading: string;
  showAllLabel: (count: number) => string;
  hideAllLabel: string;
  events: TimelineEvent[];
}

export function ActivityTimeline({
  heading,
  showAllLabel,
  hideAllLabel,
  events,
}: ActivityTimelineProps) {
  const [open, setOpen] = useState(false);

  const highlight =
    events.find((e) => e.kind === 'active' || e.kind === 'warning') ??
    events[events.length - 1];

  return (
    <section aria-labelledby="timeline-heading" className="border border-line bg-surface">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="activity-timeline-panel"
        className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-3 text-left transition hover:bg-surface-subtle sm:px-6"
      >
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <h2
            id="timeline-heading"
            className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase"
          >
            {heading}
          </h2>
          {highlight && (
            <span className="truncate text-sm text-ink">
              {highlight.title}{' '}
              <span className="font-mono text-xs text-ink-muted">· {highlight.timestamp}</span>
            </span>
          )}
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-ink-muted">
          <span className="hidden sm:inline">
            {open ? hideAllLabel : showAllLabel(events.length)}
          </span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </span>
      </button>

      {open && (
        <ol
          id="activity-timeline-panel"
          className="divide-y divide-line-subtle border-t border-line px-5 sm:px-6"
        >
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
                    className={`text-sm font-medium ${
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
      )}
    </section>
  );
}
