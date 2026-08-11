"use client";

import { useEffect, useCallback } from "react";
import { useAutosarSimulation } from "@/hooks/useAutosarSimulation";
import { useApplicationLayer } from "@/hooks/useApplicationLayer";
import { useApplicationSimulation } from "@/hooks/useApplicationSimulation";
import { useRteLayer } from "@/hooks/useRteLayer";
import { useRteSimulation } from "@/hooks/useRteSimulation";
import { useLayerExplorer } from "@/hooks/useLayerExplorer";
import { useSwc1Studio } from "@/hooks/useSwc1Studio";
import { SIMULATION_LAYER_MODULE } from "@/lib/autosar/modules";
import type { ApplicationTopicId, RteTopicId, SignalPathNodeId } from "@/lib/autosar/types";
import { ApplicationLayerWorkspace } from "./application/ApplicationLayerWorkspace";
import { RteLayerWorkspace } from "./rte/RteLayerWorkspace";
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

  const applicationLayer = useApplicationLayer(
    lampRequest,
    autoRunning,
    appendTrace,
    setLampCommandValue
  );

  const appSim = useApplicationSimulation();
  const rteLayer = useRteLayer();
  const rteSim = useRteSimulation();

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

  const useAppSimulationView =
    applicationLayer.isOpen && applicationLayer.selectedTopic === "simulation";

  const useRteSimulationView =
    rteLayer.isOpen &&
    (rteLayer.workspaceMode === "simulate" || rteLayer.selectedTopic === "simulation");

  const simulationActive = isSimulationActive(simulationState, autoRunning);
  const useApplicationStepping =
    applicationLayer.isOpen && executionMode === "step";

  const effectiveCanStep = useApplicationStepping
    ? applicationLayer.canStepJourney && executionMode === "step"
    : canStep;

  const effectiveStepDetails = useApplicationStepping
    ? applicationLayer.currentJourneyDetails
    : currentStepDetails;

  const effectiveStudioOpen = studio.isOpen;
  const effectiveStudioLocation = applicationLayer.isOpen
    ? applicationLayer.studioLocation
    : studio.signalLocation;

  const handleReset = useCallback(() => {
    reset();
    clearSelection();
    studio.resetStudioExecution();
    applicationLayer.resetJourney();
    appSim.reset();
    rteSim.reset();
  }, [reset, clearSelection, studio, applicationLayer, appSim, rteSim]);

  useEffect(() => {
    if (
      currentNodeId &&
      simulationState !== "idle" &&
      !studio.isOpen &&
      !applicationLayer.isOpen &&
      !rteLayer.isOpen
    ) {
      expandLayer(currentNodeId);
      const primaryModule = SIMULATION_LAYER_MODULE[currentNodeId];
      if (primaryModule) {
        selectModule(primaryModule);
      }
    }
  }, [
    currentNodeId,
    simulationState,
    expandLayer,
    selectModule,
    studio.isOpen,
    applicationLayer.isOpen,
    rteLayer.isOpen,
  ]);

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
        if (effectiveCanStep) {
          if (useApplicationStepping) {
            applicationLayer.stepJourney();
          } else {
            stepSimulation();
          }
        }
        return;
      }
      if (event.key === "r" || event.key === "R") {
        handleReset();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    canRun,
    effectiveCanStep,
    useApplicationStepping,
    runSignal,
    stepSimulation,
    applicationLayer,
    handleReset,
  ]);

  const handleLayerClick = (layerId: SignalPathNodeId) => {
    if (layerId === "swc1") {
      applicationLayer.openApplicationLayer("overview");
      expandLayer("swc1");
      return;
    }
    if (layerId === "rte") {
      rteLayer.openRteLayer("overview");
      expandLayer("rte");
      return;
    }
    selectLayer(layerId);
  };

  const handleOpenApplicationLayer = () => {
    expandLayer("swc1");
    setViewMode("explore");
    applicationLayer.openApplicationLayer("overview");
  };

  const handleOpenRteLayer = () => {
    expandLayer("rte");
    setViewMode("explore");
    rteLayer.openRteLayer("overview");
  };

  const handleRteSearchSelect = (topicId: string) => {
    rteLayer.openRteLayer(topicId as RteTopicId, "explore");
    expandLayer("rte");
    setViewMode("explore");
    setSearchQuery("");
  };

  const handleApplicationSearchSelect = (topicId: string) => {
    applicationLayer.openApplicationLayer(topicId as ApplicationTopicId);
    expandLayer("swc1");
    setViewMode("explore");
    setSearchQuery("");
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
      applicationLayer.openApplicationLayer(
        moduleId === "swc1_main" ? "runnable" : "swc1"
      );
    }
  };

  const handleStep = () => {
    if (useApplicationStepping) {
      applicationLayer.stepJourney();
    } else {
      stepSimulation();
    }
  };

  const isExecutionIdle =
    !useApplicationStepping &&
    simulationState === "idle" &&
    stepIndex < 0 &&
    !autoRunning;

  const centerLabel = applicationLayer.isOpen
    ? "Application Layer"
    : rteLayer.isOpen
      ? "RTE Layer"
      : studio.isOpen
        ? "SWC1 Studio"
        : "Architecture visualizer";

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
                canStep={effectiveCanStep}
                onToggleRequest={toggleLampRequest}
                onRun={runSignal}
                onStep={handleStep}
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
                  canStep={effectiveCanStep}
                  onToggleRequest={toggleLampRequest}
                  onRun={runSignal}
                  onStep={handleStep}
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
                aria-label={centerLabel}
              >
                <div className="pointer-events-none absolute inset-0 rounded-lg bg-[radial-gradient(ellipse_at_center,rgba(0,212,255,0.04)_0%,transparent_70%)]" />
                {applicationLayer.isOpen ? (
                  <ApplicationLayerWorkspace
                    workspaceMode={applicationLayer.workspaceMode}
                    selectedTopic={applicationLayer.selectedTopic}
                    lampRequest={lampRequest}
                    lampCommand={lampCommand}
                    journeyStepIndex={applicationLayer.journeyStepIndex}
                    focusId={applicationLayer.focusId}
                    executionState={applicationLayer.executionState}
                    sensorActuatorView={applicationLayer.sensorActuatorView}
                    journeyComplete={applicationLayer.journeyComplete}
                    currentJourneyDetails={applicationLayer.currentJourneyDetails}
                    onWorkspaceModeChange={applicationLayer.setWorkspaceMode}
                    onSelectTopic={applicationLayer.selectTopic}
                    onStartJourney={applicationLayer.startJourney}
                    onSetSensorActuatorView={applicationLayer.setSensorActuatorView}
                    onClose={applicationLayer.closeApplicationLayer}
                    applicationSim={appSim}
                  />
                ) : rteLayer.isOpen ? (
                  <RteLayerWorkspace
                    workspaceMode={rteLayer.workspaceMode}
                    selectedTopic={rteLayer.selectedTopic}
                    beginnerMode={rteLayer.beginnerMode}
                    onWorkspaceModeChange={rteLayer.setWorkspaceMode}
                    onSelectTopic={rteLayer.selectTopic}
                    onToggleBeginnerMode={rteLayer.toggleBeginnerMode}
                    onClose={rteLayer.closeRteLayer}
                    rteSim={rteSim}
                  />
                ) : studio.isOpen ? (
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
                      onApplicationSearchSelect={handleApplicationSearchSelect}
                      onLayerClick={handleLayerClick}
                      onModuleClick={selectModule}
                      onOpenSwc1Studio={handleOpenStudio}
                      onOpenApplicationLayer={handleOpenApplicationLayer}
                      onOpenRteLayer={handleOpenRteLayer}
                      onRteSearchSelect={handleRteSearchSelect}
                    />
                  </>
                )}
              </section>

              <div className="space-y-4">
                {!studio.isOpen && !applicationLayer.isOpen && !rteLayer.isOpen && (
                  <>
                    <StepExecutionPanel
                      details={effectiveStepDetails}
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
                {applicationLayer.isOpen && !useAppSimulationView && (
                  <StepExecutionPanel
                    details={effectiveStepDetails}
                    isIdle={
                      applicationLayer.journeyStepIndex < 0 &&
                      !applicationLayer.journeyActive
                    }
                  />
                )}
                <SignalInspector
                  lampRequest={
                    useAppSimulationView ? appSim.lampRequest : lampRequest
                  }
                  lampCommand={
                    useAppSimulationView || useRteSimulationView
                      ? useRteSimulationView
                        ? rteSim.lampCommand
                        : appSim.lampCommand
                      : lampCommand
                  }
                  currentNodeId={currentNodeId}
                  simulationState={simulationState}
                  stepIndex={
                    useApplicationStepping
                      ? applicationLayer.journeyStepIndex
                      : stepIndex
                  }
                  currentStepDetails={effectiveStepDetails}
                  studioOpen={
                    (effectiveStudioOpen || applicationLayer.isOpen) &&
                    !useAppSimulationView &&
                    !useRteSimulationView &&
                    !rteLayer.isOpen
                  }
                  studioSignalLocation={effectiveStudioLocation}
                  applicationSimulationMode={useAppSimulationView}
                  applicationInspector={appSim.inspector}
                  rteSimulationMode={useRteSimulationView}
                  rteInspector={rteSim.inspector}
                />
                <div className="lg:hidden">
                  <ArchitectureRulePanel
                    showWhyNot={showWhyNot}
                    onToggleWhyNot={toggleWhyNot}
                  />
                </div>
              </div>
            </div>

            <div className="order-3 space-y-4">
              {useAppSimulationView && (
                <TraceLog
                  events={appSim.traceEvents}
                  title="Application Trace"
                  emptyMessage="No application events yet. Press driver and run simulation."
                />
              )}
              {useRteSimulationView && (
                <TraceLog
                  events={rteSim.traceEvents}
                  title="RTE Trace"
                  emptyMessage="No RTE events yet. Arm simulation and run AUTO PLAY or STEP."
                />
              )}
              {!useAppSimulationView && !useRteSimulationView && (
                <TraceLog events={traceEvents} />
              )}
              {applicationLayer.isOpen && !useAppSimulationView && (
                <p className="font-mono text-[9px] text-[var(--autosar-muted)] text-center">
                  GLOBAL ECU SIMULATION — use Context panel for full ECU journey
                </p>
              )}
              {rteLayer.isOpen && !useRteSimulationView && (
                <p className="font-mono text-[9px] text-[var(--autosar-muted)] text-center">
                  RTE LAB — use Simulate tab for dedicated RTE simulation
                </p>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
