"use client";

import { useAutosarSimulation } from "@/hooks/useAutosarSimulation";
import { getNodeById } from "@/lib/autosar/architecture";
import { isSimulationActive } from "@/lib/autosar/simulation";
import { ArchitectureVisualizer } from "./ArchitectureVisualizer";
import { ContextPanel } from "./ContextPanel";
import { InfoPanel } from "./InfoPanel";
import { LabHeader } from "./LabHeader";
import { SignalInspector } from "./SignalInspector";
import { TraceLog } from "./TraceLog";

export function AutosarLab() {
  const {
    lampRequest,
    lampCommand,
    simulationState,
    currentNodeId,
    traceEvents,
    selectedNodeId,
    cabinLampOn,
    canRun,
    toggleLampRequest,
    runSignal,
    reset,
    selectNode,
    closeInfoPanel,
  } = useAutosarSimulation();

  const simulationActive = isSimulationActive(simulationState);
  const selectedNode = selectedNodeId ? getNodeById(selectedNodeId) : null;

  return (
    <div className="neon-lab">
      <div className="neon-lab-bg" aria-hidden="true" />
      <div className="neon-lab-grid" aria-hidden="true" />
      <div className="neon-lab-scanlines" aria-hidden="true" />

      <div className="neon-lab-content">
        <LabHeader />

        <main className="mx-auto max-w-[1600px] px-4 py-4 sm:px-6 sm:py-6">
          <div className="flex flex-col gap-4 lg:gap-6">
            {/* Mobile: context first */}
            <div className="order-1 lg:hidden">
              <ContextPanel
                lampRequest={lampRequest}
                lampCommand={lampCommand}
                simulationState={simulationState}
                simulationActive={simulationActive}
                canRun={canRun}
                onToggleRequest={toggleLampRequest}
                onRun={runSignal}
                onReset={reset}
              />
            </div>

            <div className="order-2 grid gap-4 lg:order-1 lg:grid-cols-[minmax(240px,280px)_1fr_minmax(260px,300px)] lg:gap-6">
              <div className="hidden lg:block">
                <ContextPanel
                  lampRequest={lampRequest}
                  lampCommand={lampCommand}
                  simulationState={simulationState}
                  simulationActive={simulationActive}
                  canRun={canRun}
                  onToggleRequest={toggleLampRequest}
                  onRun={runSignal}
                  onReset={reset}
                />
              </div>

              <section
                className="autosar-panel autosar-panel-glow relative min-h-[420px] rounded-lg p-4 sm:p-6 lg:min-h-[560px]"
                aria-label="Architecture visualizer"
              >
                <div className="pointer-events-none absolute inset-0 rounded-lg bg-[radial-gradient(ellipse_at_center,rgba(0,212,255,0.04)_0%,transparent_70%)]" />
                <h2 className="mb-4 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--autosar-muted)] sm:mb-6">
                  Architecture Visualizer
                </h2>
                <ArchitectureVisualizer
                  simulationState={simulationState}
                  currentNodeId={currentNodeId}
                  lampRequest={lampRequest}
                  lampCommand={lampCommand}
                  cabinLampOn={cabinLampOn}
                  onNodeClick={selectNode}
                />
              </section>

              <SignalInspector
                lampCommand={lampCommand}
                currentNodeId={currentNodeId}
                simulationState={simulationState}
                selectedNodeId={selectedNodeId}
              />
            </div>

            <div className="order-3">
              <TraceLog events={traceEvents} />
            </div>
          </div>
        </main>
      </div>

      {selectedNode && (
        <InfoPanel node={selectedNode} onClose={closeInfoPanel} />
      )}
    </div>
  );
}
