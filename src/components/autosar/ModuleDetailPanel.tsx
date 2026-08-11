import {
  CABIN_LAMP_JOURNEY,
  getModuleById,
  isModuleInJourney,
} from "@/lib/autosar/modules";
import { getNodeById } from "@/lib/autosar/architecture";
import type { AutosarModuleId, LampValue, SignalPathNodeId } from "@/lib/autosar/types";

interface ModuleDetailPanelProps {
  layerId: SignalPathNodeId | null;
  moduleId: AutosarModuleId | null;
  lampCommand: LampValue;
  onOpenSwc1Studio?: () => void;
}

export function ModuleDetailPanel({
  layerId,
  moduleId,
  lampCommand,
  onOpenSwc1Studio,
}: ModuleDetailPanelProps) {
  if (moduleId) {
    const autosarModule = getModuleById(moduleId);
    const inJourney = isModuleInJourney(moduleId, CABIN_LAMP_JOURNEY);
    const layer = getNodeById(autosarModule.parentLayerId);

    return (
      <div className="autosar-panel autosar-panel-glow rounded-lg p-4 panel-enter">
        <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
          {layer.layerLabel}
        </p>
        <h3 className="mt-1 font-mono text-lg font-semibold text-[var(--autosar-text)]">
          {autosarModule.name}
        </h3>
        <p className="font-mono text-[11px] text-[var(--autosar-accent)]">
          {autosarModule.category}
        </p>

        <div className="mt-4 space-y-3 text-xs">
          <section>
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
              Role
            </h4>
            <p className="mt-1 leading-relaxed text-[var(--autosar-muted)]">
              {autosarModule.role}
            </p>
          </section>

          <section>
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
              Used in current journey
            </h4>
            <p
              className={
                inJourney
                  ? "mt-1 font-mono text-[var(--autosar-success)]"
                  : "mt-1 font-mono text-[var(--autosar-muted)]"
              }
            >
              {inJourney ? "● YES" : "○ NO"}
            </p>
            {!inJourney && autosarModule.nextJourneyLabel && (
              <p className="mt-1 font-mono text-[10px] text-[var(--autosar-violet)]">
                Next journey: {autosarModule.nextJourneyLabel}
              </p>
            )}
            {!inJourney && autosarModule.id === "com" && (
              <p className="mt-1 text-[var(--autosar-muted)]">
                COM will participate in a future CAN communication journey.
              </p>
            )}
          </section>

          {inJourney && moduleId === "dio" && (
            <section>
              <h4 className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
                Signal
              </h4>
              <p className="mt-1 font-mono text-[var(--autosar-signal)]">
                LampCommand = {lampCommand}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[var(--autosar-muted)]">
                Next → GPIO
              </p>
            </section>
          )}

          {autosarModule.interfaces && autosarModule.interfaces.length > 0 && (
            <section>
              <h4 className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-warning)]">
                Conceptual simulation API
              </h4>
              <ul className="mt-1 font-mono text-[11px] text-[var(--autosar-signal)]">
                {autosarModule.interfaces.map((iface) => (
                  <li key={iface}>{iface}</li>
                ))}
              </ul>
            </section>
          )}
          {(moduleId === "swc1" || moduleId === "swc1_main") && onOpenSwc1Studio && (
            <button
              type="button"
              onClick={onOpenSwc1Studio}
              className="mt-3 w-full rounded border border-[var(--autosar-signal)]/50 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-signal)] hover:bg-[rgba(0,212,255,0.08)]"
            >
              Enter SWC1 Studio
            </button>
          )}
        </div>
      </div>
    );
  }

  if (layerId) {
    const layer = getNodeById(layerId);
    return (
      <div className="autosar-panel autosar-panel-glow rounded-lg p-4 panel-enter">
        <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
          Layer
        </p>
        <h3 className="mt-1 font-mono text-lg font-semibold text-[var(--autosar-text)]">
          {layer.name}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-[var(--autosar-muted)]">
          {layer.simpleExplanation}
        </p>
        {layer.why && (
          <section className="mt-4">
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-violet)]">
              Why?
            </h4>
            <p className="mt-1 text-xs text-[var(--autosar-muted)]">{layer.why}</p>
          </section>
        )}
        {layer.detailLines && (
          <pre className="mt-3 rounded border border-[var(--autosar-border-dim)] bg-[var(--autosar-panel-elevated)] p-2 font-mono text-[10px] leading-relaxed text-[var(--autosar-signal)]">
            {layer.detailLines.join("\n")}
          </pre>
        )}
        <p className="mt-3 font-mono text-[10px] text-[var(--autosar-muted)]">
          Click layer in architecture for full details.
        </p>
        {onOpenSwc1Studio && (
          <button
            type="button"
            onClick={onOpenSwc1Studio}
            className="mt-3 w-full rounded border border-[var(--autosar-signal)]/50 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-signal)] hover:bg-[rgba(0,212,255,0.08)]"
          >
            Enter SWC1 Studio
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="autosar-panel rounded-lg p-4">
      <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
        Layer Explorer
      </p>
      <p className="mt-2 text-xs text-[var(--autosar-muted)]">
        Click a layer to expand modules, or search for a specific AUTOSAR module.
      </p>
    </div>
  );
}
