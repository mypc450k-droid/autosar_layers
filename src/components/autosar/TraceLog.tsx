import type { TraceEvent } from "@/lib/autosar/types";

interface TraceLogProps {
  events: TraceEvent[];
  title?: string;
  emptyMessage?: string;
}

export function TraceLog({
  events,
  title = "Signal Trace",
  emptyMessage = "No execution yet. Use STEP or RUN SIGNAL to begin.",
}: TraceLogProps) {
  const lastIndex = events.length - 1;

  return (
    <div className="autosar-panel autosar-panel-glow rounded-lg p-4 panel-enter">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--autosar-muted)]">
          {title}
        </h3>
        <span className="font-mono text-[10px] text-[var(--autosar-muted)]">
          conceptual simulation time
        </span>
      </div>

      <div className="max-h-40 overflow-y-auto overflow-x-hidden font-mono text-xs leading-relaxed sm:max-h-48">
        {events.length === 0 ? (
          <p className="text-[var(--autosar-muted)]">
            <span className="text-[var(--autosar-border)]">$</span> {emptyMessage}
          </p>
        ) : (
          <ul className="space-y-1.5">
            {events.map((event, index) => {
              const isLatest = index === lastIndex;
              return (
                <li
                  key={`${event.time}-${index}`}
                  className={[
                    "flex gap-4 trace-event-new",
                    isLatest ? "trace-event-latest" : "text-[var(--autosar-muted)]",
                  ].join(" ")}
                >
                  <span className="shrink-0 tabular-nums">{event.time}</span>
                  <span>{event.message}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
