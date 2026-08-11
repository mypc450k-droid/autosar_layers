import { SIGNAL_PATH, AUTOSAR_NODES } from "@/lib/autosar/architecture";
import type { LampValue, SignalPathNodeId, SimulationState } from "@/lib/autosar/types";
import { simulationStateToNodeId } from "@/lib/autosar/simulation";
import { LayerBlock } from "./LayerBlock";

interface ArchitectureVisualizerProps {
  simulationState: SimulationState;
  currentNodeId: SignalPathNodeId | null;
  lampRequest: LampValue;
  lampCommand: LampValue;
  cabinLampOn: boolean;
  onNodeClick: (id: SignalPathNodeId) => void;
}

function getPathIndex(nodeId: SignalPathNodeId): number {
  return SIGNAL_PATH.indexOf(nodeId);
}

export function ArchitectureVisualizer({
  simulationState,
  currentNodeId,
  lampRequest,
  lampCommand,
  cabinLampOn,
  onNodeClick,
}: ArchitectureVisualizerProps) {
  const activeNodeId =
    currentNodeId ?? simulationStateToNodeId(simulationState);
  const activeIndex =
    activeNodeId !== null ? getPathIndex(activeNodeId) : -1;

  return (
    <div className="flex flex-col items-center gap-0 w-full">
      <div className="mb-4 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--autosar-muted)]">
          Application
        </p>
        <p className="font-mono text-[10px] text-[var(--autosar-muted)]">↓</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--autosar-muted)]">
          RTE
        </p>
        <p className="font-mono text-[10px] text-[var(--autosar-muted)]">↓</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--autosar-muted)]">
          BSW
        </p>
        <p className="font-mono text-[10px] text-[var(--autosar-muted)]">↓</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--autosar-muted)]">
          Hardware
        </p>
      </div>

      {SIGNAL_PATH.map((nodeId, index) => {
        const node = AUTOSAR_NODES[nodeId];
        const isCurrent =
          activeNodeId === nodeId &&
          simulationState !== "idle" &&
          simulationState !== "running";
        const isCompleted =
          activeIndex > index ||
          simulationState === "completed" &&
            index <= SIGNAL_PATH.length - 1;
        const isActive = activeIndex >= index && simulationState !== "idle";

        return (
          <div key={nodeId} className="flex flex-col items-center w-full">
            <LayerBlock
              id={nodeId}
              layerLabel={node.layerLabel}
              name={node.name}
              isActive={isActive}
              isCurrent={isCurrent || (simulationState === "running" && index === 0)}
              isCompleted={isCompleted && !isCurrent}
              showSwcDetails={nodeId === "swc1"}
              lampRequest={lampRequest}
              lampCommand={lampCommand}
              cabinLampOn={cabinLampOn}
              childrenLabels={
                nodeId === "mcal"
                  ? ["Dio", "GPIO"]
                  : nodeId === "microcontroller"
                    ? ["CPU", "GPIO", "Memory", "Peripherals"]
                    : undefined
              }
              onClick={onNodeClick}
            />
            {index < SIGNAL_PATH.length - 1 && (
              <div className="flex flex-col items-center py-1" aria-hidden="true">
                <div
                  className={[
                    "h-6 w-0.5 transition-colors duration-300",
                    isActive ? "bg-[var(--autosar-signal)]" : "bg-[var(--autosar-border)]",
                  ].join(" ")}
                />
                <span className="font-mono text-[10px] text-[var(--autosar-muted)]">↓</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
