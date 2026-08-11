import {
  SIGNAL_PATH,
  AUTOSAR_NODES,
  OVERVIEW_LAYER_IDS,
  getOverviewLabel,
} from "@/lib/autosar/architecture";
import { getActiveModulesForSimulation } from "@/lib/autosar/modules";
import type {
  AutosarModuleId,
  ExplorerViewMode,
  LampValue,
  SignalPathNodeId,
  SimulationState,
} from "@/lib/autosar/types";
import { simulationStateToNodeId } from "@/lib/autosar/simulation";
import { LayerBlock } from "./LayerBlock";
import { SignalConnector } from "./SignalConnector";
import { ExplorerControls } from "./ExplorerControls";

interface ArchitectureVisualizerProps {
  simulationState: SimulationState;
  currentNodeId: SignalPathNodeId | null;
  lampRequest: LampValue;
  lampCommand: LampValue;
  cabinLampOn: boolean;
  viewMode: ExplorerViewMode;
  expandedLayerId: SignalPathNodeId | null;
  selectedModuleId: AutosarModuleId | null;
  searchQuery: string;
  onViewModeChange: (mode: ExplorerViewMode) => void;
  onSearchChange: (query: string) => void;
  onSearchSelect: (moduleId: string, layerId: string) => void;
  onLayerClick: (id: SignalPathNodeId) => void;
  onModuleClick: (moduleId: AutosarModuleId) => void;
  onOpenSwc1Studio?: () => void;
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
  viewMode,
  expandedLayerId,
  selectedModuleId,
  searchQuery,
  onViewModeChange,
  onSearchChange,
  onSearchSelect,
  onLayerClick,
  onModuleClick,
  onOpenSwc1Studio,
}: ArchitectureVisualizerProps) {
  const activeNodeId =
    currentNodeId ?? simulationStateToNodeId(simulationState);
  const activeIndex =
    activeNodeId !== null ? getPathIndex(activeNodeId) : -1;
  const isSimulating =
    simulationState !== "idle" && simulationState !== "completed";

  const activeModuleIds = getActiveModulesForSimulation(
    currentNodeId,
    simulationState
  );

  const visiblePath =
    viewMode === "overview" ? OVERVIEW_LAYER_IDS : SIGNAL_PATH;

  return (
    <div className="flex flex-col items-center gap-0 w-full">
      <ExplorerControls
        viewMode={viewMode}
        searchQuery={searchQuery}
        onViewModeChange={onViewModeChange}
        onSearchChange={onSearchChange}
        onSearchSelect={onSearchSelect}
      />

      <div className="mb-4 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--autosar-muted)]">
          {viewMode === "overview"
            ? "Architecture overview"
            : "Application → RTE → BSW → Hardware"}
        </p>
      </div>

      {visiblePath.map((nodeId) => {
        const node = AUTOSAR_NODES[nodeId];
        const pathIndex = SIGNAL_PATH.indexOf(nodeId);
        const isCurrent =
          activeNodeId === nodeId &&
          simulationState !== "idle" &&
          simulationState !== "running";
        const isCompleted =
          activeIndex > pathIndex ||
          (simulationState === "completed" &&
            pathIndex <= SIGNAL_PATH.length - 1);
        const isActive = activeIndex >= pathIndex && simulationState !== "idle";
        const isSelected = expandedLayerId === nodeId;
        const isExpanded = viewMode === "explore" && isSelected;
        const showModules = viewMode === "explore";

        const connectorCompleted = activeIndex > pathIndex;
        const connectorActive = activeIndex === pathIndex && isSimulating;
        const connectorTraveling =
          activeNodeId === nodeId &&
          isSimulating &&
          pathIndex < SIGNAL_PATH.length - 1;

        const displayName =
          viewMode === "overview" ? getOverviewLabel(nodeId) : node.name;

        return (
          <div key={nodeId} className="flex flex-col items-center w-full">
            <LayerBlock
              id={nodeId}
              layerLabel={node.layerLabel}
              name={node.name}
              displayName={displayName}
              subtitle={NODE_SUBTITLES[nodeId]}
              isActive={isActive}
              isCurrent={
                isCurrent || (simulationState === "running" && pathIndex === 0)
              }
              isCompleted={isCompleted && !isCurrent}
              isSelected={isSelected}
              isExpanded={isExpanded}
              showModules={showModules}
              simulationState={simulationState}
              showSwcDetails={nodeId === "swc1"}
              lampRequest={lampRequest}
              lampCommand={lampCommand}
              cabinLampOn={cabinLampOn}
              selectedModuleId={selectedModuleId}
              activeModuleIds={activeModuleIds}
              onClick={onLayerClick}
              onModuleClick={onModuleClick}
              onOpenStudio={nodeId === "swc1" ? onOpenSwc1Studio : undefined}
            />
            {pathIndex < SIGNAL_PATH.length - 1 &&
              (viewMode === "explore" ||
                OVERVIEW_LAYER_IDS.includes(
                  SIGNAL_PATH[pathIndex + 1] as SignalPathNodeId
                )) && (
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
