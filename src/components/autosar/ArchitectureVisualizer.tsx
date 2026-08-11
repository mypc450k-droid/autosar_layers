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
import {
  getNodeExecutionPhase,
  simulationStateToNodeId,
} from "@/lib/autosar/simulation";
import { LayerBlock } from "./LayerBlock";
import { SignalConnector } from "./SignalConnector";
import { ExplorerControls } from "./ExplorerControls";

interface ArchitectureVisualizerProps {
  simulationState: SimulationState;
  currentNodeId: SignalPathNodeId | null;
  stepIndex: number;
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
  onOpenApplicationLayer?: () => void;
  onOpenRteLayer?: () => void;
  onApplicationSearchSelect?: (topicId: string) => void;
  onRteSearchSelect?: (topicId: string) => void;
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
  stepIndex,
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
  onOpenApplicationLayer,
  onOpenRteLayer,
  onApplicationSearchSelect,
  onRteSearchSelect,
}: ArchitectureVisualizerProps) {
  const activeNodeId =
    currentNodeId ?? simulationStateToNodeId(simulationState);
  const activeIndex =
    activeNodeId !== null ? getPathIndex(activeNodeId) : -1;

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
        onApplicationSearchSelect={onApplicationSearchSelect}
        onRteSearchSelect={onRteSearchSelect}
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
        const executionPhase = getNodeExecutionPhase(
          nodeId,
          stepIndex,
          simulationState
        );
        const isSelected = expandedLayerId === nodeId;
        const isExpanded = viewMode === "explore" && isSelected;
        const showModules = viewMode === "explore";

        const connectorCompleted =
          executionPhase === "completed" ||
          (activeIndex > pathIndex && simulationState !== "idle");
        const connectorActive =
          executionPhase === "current" ||
          (simulationState === "running" && pathIndex === 0);
        const connectorTraveling =
          connectorActive && pathIndex < SIGNAL_PATH.length - 1;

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
              executionPhase={executionPhase}
              isSelected={isSelected}
              isExpanded={isExpanded}
              showModules={showModules}
              showSwcDetails={nodeId === "swc1"}
              lampRequest={lampRequest}
              lampCommand={lampCommand}
              cabinLampOn={cabinLampOn}
              selectedModuleId={selectedModuleId}
              activeModuleIds={activeModuleIds}
              onClick={onLayerClick}
              onModuleClick={onModuleClick}
              onOpenStudio={nodeId === "swc1" ? onOpenSwc1Studio : undefined}
              onOpenRteLayer={nodeId === "rte" ? onOpenRteLayer : undefined}
            />
            {nodeId === "swc1" && onOpenApplicationLayer && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenApplicationLayer();
                }}
                className="mt-2 w-full max-w-lg rounded border border-[var(--autosar-violet)]/50 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-violet)] hover:bg-[rgba(139,92,246,0.08)]"
              >
                Enter Application Layer
              </button>
            )}
            {nodeId === "rte" && onOpenRteLayer && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenRteLayer();
                }}
                className="mt-2 w-full max-w-lg rounded border border-[var(--autosar-signal)]/50 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-signal)] hover:bg-[rgba(0,212,255,0.08)]"
              >
                Enter RTE Layer
              </button>
            )}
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
