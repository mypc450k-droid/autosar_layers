"use client";

import { useEffect, useCallback } from "react";
import { useAutosarSimulation } from "@/hooks/useAutosarSimulation";
import { useLayerExplorer } from "@/hooks/useLayerExplorer";
import { useSwc1Studio } from "@/hooks/useSwc1Studio";
import { SIMULATION_LAYER_MODULE } from "@/lib/autosar/modules";
import type { SignalPathNodeId } from "@/lib/autosar/types";
import { ArchitectureVisualizer } from "./ArchitectureVisualizer";
import { ArchitectureRulePanel } from "./ArchitectureRulePanel";
import { ContextPanel } from "./ContextPanel";
import { LabHeader } from "./LabHeader";
import { ModuleDetailPanel } from "./ModuleDetailPanel";
import { SignalInspector } from "./SignalInspector";
import { StepExecutionPanel } from "./StepExecutionPanel";
import { TraceLog } from "./TraceLog";
import { Swc1Studio } from "./studio/Swc1Studio";
import { isSimulationActive } from "@/lib/autosar/simulation";

export function AutosarLab() {
  const {
    lampRequest,
    lampCommand,
    simulationState,
    currentNodeId,
    traceEvents,
    cabinLampOn,
    stepIndex,
    executionMode,
    autoRunning,
    currentStepDetails,
    canRun,
    canStep,
    setExecutionMode,
    toggleLampRequest,
    runSignal,
    stepSimulation,
    reset,
    appendTrace,
    setLampCommandValue,
  } = useAutosarSimulation();

  const studio = useSwc1Studio(lampRequest, appendTrace, setLampCommandValue);

  const explorer = useLayerExplorer();
  const {
    expandLayer,
    selectModule,
    viewMode,
    expandedLayerId,
    selectedModuleId,
    searchQuery,
    setViewMode,
    setSearchQuery,
    showWhyNot,
    selectLayer,
    clearSelection,
    toggleWhyNot,
  } = explorer;

  const simulationActive = isSimulationActive(simulationState, autoRunning);

  const handleReset = useCallback(() => {
    reset();
    clearSelection();
    studio.resetStudioExecution();
  }, [reset, clearSelection, studio]);

  useEffect(() => {
    if (currentNodeId && simulationState !== "idle" && !studio.isOpen) {
      expandLayer(currentNodeId);
      const primaryModule = SIMULATION_LAYER_MODULE[currentNodeId];
      if (primaryModule) {
        selectModule(primaryModule);
      }
    }
  }, [currentNodeId, simulationState, expandLayer, selectModule, studio.isOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === " " || event.code === "Space") {
        event.preventDefault();
        if (canRun) runSignal();
        return;
      }
      if (event.key === "ArrowRight") {
        if (canStep) stepSimulation();
        return;
      }
      if (event.key === "r" || event.key === "R") {
        handleReset();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canRun, canStep, runSignal, stepSimulation, handleReset]);

  const handleLayerClick = (layerId: SignalPathNodeId) => {
    selectLayer(layerId);
    if (layerId === "swc1") {
      expandLayer("swc1");
    }
  };

  const handleOpenStudio = () => {
    expandLayer("swc1");
    setViewMode("explore");
    studio.openStudio();
  };

  const handleSearchSelect = (moduleId: string, layerId: string) => {
    setViewMode("explore");
    expandLayer(layerId as SignalPathNodeId);
    selectModule(moduleId);
    setSearchQuery("");
    if (layerId === "swc1" || moduleId === "swc1" || moduleId === "swc1_main") {
      studio.openStudio();
    }
  };

  const isExecutionIdle =
    simulationState === "idle" && stepIndex < 0 && !autoRunning;

  return (
    <div className="neon-lab">
      <div className="neon-lab-bg" aria-hidden="true" />
      <div className="neon-lab-grid" aria-hidden="true" />
      <div className="neon-lab-scanlines" aria-hidden="true" />

      <div className="neon-lab-content">
        <LabHeader />

        <main className="mx-auto max-w-[1600px] px-4 py-4 sm:px-6 sm:py-6">
          <div className="flex flex-col gap-4 lg:gap-6">
            <div className="order-1 lg:hidden">
              <ContextPanel
                lampRequest={lampRequest}
                lampCommand={lampCommand}
                simulationState={simulationState}
                simulationActive={simulationActive}
                executionMode={executionMode}
                autoRunning={autoRunning}
                canRun={canRun}
                canStep={canStep}
                onToggleRequest={toggleLampRequest}
                onRun={runSignal}
                onStep={stepSimulation}
                onReset={handleReset}
                onExecutionModeChange={setExecutionMode}
              />
            </div>

            <div className="order-2 grid gap-4 lg:order-1 lg:grid-cols-[minmax(240px,280px)_1fr_minmax(260px,300px)] lg:gap-6">
              <div className="hidden lg:block space-y-4">
                <ContextPanel
                  lampRequest={lampRequest}
                  lampCommand={lampCommand}
                  simulationState={simulationState}
                  simulationActive={simulationActive}
                  executionMode={executionMode}
                  autoRunning={autoRunning}
                  canRun={canRun}
                  canStep={canStep}
                  onToggleRequest={toggleLampRequest}
                  onRun={runSignal}
                  onStep={stepSimulation}
                  onReset={handleReset}
                  onExecutionModeChange={setExecutionMode}
                />
                <ArchitectureRulePanel
                  showWhyNot={showWhyNot}
                  onToggleWhyNot={toggleWhyNot}
                />
              </div>

              <section
                className="autosar-panel autosar-panel-glow relative min-h-[420px] rounded-lg p-4 sm:p-6 lg:min-h-[560px]"
                aria-label={studio.isOpen ? "SWC1 Studio" : "Architecture visualizer"}
              >
                <div className="pointer-events-none absolute inset-0 rounded-lg bg-[radial-gradient(ellipse_at_center,rgba(0,212,255,0.04)_0%,transparent_70%)]" />
                {studio.isOpen ? (
                  <Swc1Studio
                    lampRequest={lampRequest}
                    lampCommand={lampCommand}
                    executionState={studio.executionState}
                    signalLocation={studio.signalLocation}
                    isExecuting={studio.isExecuting}
                    revealRte={studio.revealRte}
                    showArchitectureShift={studio.showArchitectureShift}
                    onClose={studio.closeStudio}
                    onTriggerEvent={studio.triggerEvent}
                    onExecuteRunnable={studio.executeRunnable}
                    onToggleRevealRte={studio.toggleRevealRte}
                    onToggleArchitectureShift={studio.toggleArchitectureShift}
                  />
                ) : (
                  <>
                    <h2 className="mb-2 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--autosar-muted)]">
                      Architecture Visualizer
                    </h2>
                    <ArchitectureVisualizer
                      simulationState={simulationState}
                      currentNodeId={currentNodeId}
                      stepIndex={stepIndex}
                      lampRequest={lampRequest}
                      lampCommand={lampCommand}
                      cabinLampOn={cabinLampOn}
                      viewMode={viewMode}
                      expandedLayerId={expandedLayerId}
                      selectedModuleId={selectedModuleId}
                      searchQuery={searchQuery}
                      onViewModeChange={setViewMode}
                      onSearchChange={setSearchQuery}
                      onSearchSelect={handleSearchSelect}
                      onLayerClick={handleLayerClick}
                      onModuleClick={selectModule}
                      onOpenSwc1Studio={handleOpenStudio}
                    />
                  </>
                )}
              </section>

              <div className="space-y-4">
                {!studio.isOpen && (
                  <>
                    <StepExecutionPanel
                      details={currentStepDetails}
                      isIdle={isExecutionIdle}
                    />
                    <ModuleDetailPanel
                      layerId={selectedModuleId ? null : expandedLayerId}
                      moduleId={selectedModuleId}
                      lampCommand={lampCommand}
                      onOpenSwc1Studio={
                        expandedLayerId === "swc1" ||
                        selectedModuleId === "swc1" ||
                        selectedModuleId === "swc1_main"
                          ? handleOpenStudio
                          : undefined
                      }
                    />
                  </>
                )}
                <SignalInspector
                  lampRequest={lampRequest}
                  lampCommand={lampCommand}
                  currentNodeId={currentNodeId}
                  simulationState={simulationState}
                  stepIndex={stepIndex}
                  currentStepDetails={currentStepDetails}
                  studioOpen={studio.isOpen}
                  studioSignalLocation={studio.signalLocation}
                />
                <div className="lg:hidden">
                  <ArchitectureRulePanel
                    showWhyNot={showWhyNot}
                    onToggleWhyNot={toggleWhyNot}
                  />
                </div>
              </div>
            </div>

            <div className="order-3">
              <TraceLog events={traceEvents} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
