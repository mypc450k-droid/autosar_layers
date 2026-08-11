import type { TraceEvent } from "@/lib/autosar/types";

interface TraceLogProps {
  events: TraceEvent[];
}

export function TraceLog({ events }: TraceLogProps) {
  return (
    <div className="autosar-panel rounded-lg p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--autosar-muted)]">
          Trace
        </h3>
        <span className="font-mono text-[10px] text-[var(--autosar-muted)]">
          conceptual simulation
        </span>
      </div>

      <div className="max-h-48 overflow-y-auto font-mono text-xs leading-relaxed">
        {events.length === 0 ? (
          <p className="text-[var(--autosar-muted)]">No trace events yet.</p>
        ) : (
          <ul className="space-y-2">
            {events.map((event, index) => (
              <li key={`${event.time}-${index}`} className="flex gap-3">
                <span className="shrink-0 text-[var(--autosar-muted)]">
                  {event.time}
                </span>
                <span>{event.message}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
