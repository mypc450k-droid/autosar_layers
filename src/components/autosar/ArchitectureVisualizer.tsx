import { SIGNAL_PATH, AUTOSAR_NODES } from "@/lib/autosar/architecture";
import type { LampValue, SignalPathNodeId, SimulationState } from "@/lib/autosar/types";
import { simulationStateToNodeId } from "@/lib/autosar/simulation";
import { LayerBlock } from "./LayerBlock";
import { SignalConnector } from "./SignalConnector";

interface ArchitectureVisualizerProps {
  simulationState: SimulationState;
  currentNodeId: SignalPathNodeId | null;
  lampRequest: LampValue;
  lampCommand: LampValue;
  cabinLampOn: boolean;
  onNodeClick: (id: SignalPathNodeId) => void;
}

const NODE_SUBTITLES: Partial<Record<SignalPathNodeId, string>> = {
  swc1: "Application Software",
  rte: "Runtime Environment",
  "bsw-services": "Services Layer",
  "ecu-abstraction": "ECU Abstraction Layer",
  mcal: "Microcontroller Abstraction",
  microcontroller: "ECU Processor",
  "cabin-lamp": "Physical Output",
};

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
  const isSimulating =
    simulationState !== "idle" && simulationState !== "completed";

  return (
    <div className="flex flex-col items-center gap-0 w-full">
      <div className="mb-6 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--autosar-muted)]">
          Application → RTE → BSW → Hardware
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
          (simulationState === "completed" && index <= SIGNAL_PATH.length - 1);
        const isActive = activeIndex >= index && simulationState !== "idle";

        const connectorCompleted = activeIndex > index;
        const connectorActive = activeIndex === index && isSimulating;
        const connectorTraveling =
          activeNodeId === nodeId &&
          isSimulating &&
          index < SIGNAL_PATH.length - 1;

        return (
          <div key={nodeId} className="flex flex-col items-center w-full">
            <LayerBlock
              id={nodeId}
              layerLabel={node.layerLabel}
              name={node.name}
              subtitle={NODE_SUBTITLES[nodeId]}
              isActive={isActive}
              isCurrent={
                isCurrent || (simulationState === "running" && index === 0)
              }
              isCompleted={isCompleted && !isCurrent}
              simulationState={simulationState}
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
              <SignalConnector
                isCompleted={connectorCompleted}
                isActive={connectorActive}
                isTraveling={connectorTraveling}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
