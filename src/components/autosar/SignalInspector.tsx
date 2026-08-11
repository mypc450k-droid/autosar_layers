import { SIGNAL_PATH, AUTOSAR_NODES } from "@/lib/autosar/architecture";
import type { SignalPathNodeId } from "@/lib/autosar/types";

interface SignalInspectorProps {
  lampCommand: "OFF" | "ON";
  currentNodeId: SignalPathNodeId | null;
}

export function SignalInspector({
  lampCommand,
  currentNodeId,
}: SignalInspectorProps) {
  const currentIndex =
    currentNodeId !== null ? SIGNAL_PATH.indexOf(currentNodeId) : -1;

  return (
    <div className="autosar-panel rounded-lg p-4">
      <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-[var(--autosar-muted)]">
        Signal Inspector
      </h3>

      <dl className="mb-4 space-y-1 font-mono text-xs">
        <div>
          <span className="text-[var(--autosar-muted)]">Signal: </span>
          <span>LampCommand</span>
        </div>
        <div>
          <span className="text-[var(--autosar-muted)]">Value: </span>
          <span className="text-[var(--autosar-signal)]">{lampCommand}</span>
        </div>
        <div>
          <span className="text-[var(--autosar-muted)]">Origin: </span>
          <span>SWC1</span>
        </div>
        <div>
          <span className="text-[var(--autosar-muted)]">Current Location: </span>
          <span className="text-[var(--autosar-accent)]">
            {currentNodeId ? AUTOSAR_NODES[currentNodeId].name : "—"}
          </span>
        </div>
      </dl>

      <div className="border-t border-[var(--autosar-border)] pt-3">
        <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
          Path
        </p>
        <ul className="space-y-1 font-mono text-xs">
          {SIGNAL_PATH.map((nodeId, index) => {
            const node = AUTOSAR_NODES[nodeId];
            const isPast = currentIndex > index;
            const isCurrent = currentIndex === index;
            const marker = isCurrent ? "● CURRENT" : isPast ? "✓" : "○";

            return (
              <li
                key={nodeId}
                className={[
                  isCurrent ? "text-[var(--autosar-signal)]" : "",
                  isPast ? "text-[var(--autosar-success)]" : "text-[var(--autosar-muted)]",
                ].join(" ")}
              >
                {node.name}
                <span className="ml-2 text-[10px]">{marker}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
