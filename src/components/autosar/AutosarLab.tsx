"use client";

import Link from "next/link";
import { useAutosarSimulation } from "@/hooks/useAutosarSimulation";
import { getNodeById } from "@/lib/autosar/architecture";
import { isSimulationActive } from "@/lib/autosar/simulation";
import { ArchitectureVisualizer } from "./ArchitectureVisualizer";
import { DriverControl } from "./DriverControl";
import { InfoPanel } from "./InfoPanel";
import { SignalInspector } from "./SignalInspector";
import { SignalStatus } from "./SignalStatus";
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
    <div className="min-h-screen bg-[var(--autosar-bg)] text-[var(--autosar-text)]">
      <header className="border-b border-[var(--autosar-border)] bg-[var(--autosar-surface)]/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--autosar-muted)]">
              AUTOSAR Visual Lab
            </p>
            <h1 className="text-lg font-semibold tracking-tight sm:text-xl">
              SWC1 — Cabin Lamp Foundation
            </h1>
          </div>
          <Link
            href="/"
            className="font-mono text-xs text-[var(--autosar-muted)] hover:text-[var(--autosar-accent)]"
          >
            Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <p className="mb-6 max-w-2xl text-sm text-[var(--autosar-muted)]">
          Don&apos;t memorize AUTOSAR. Watch it run. This is a conceptual
          simulation — signal timing and paths are simplified for learning.
        </p>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <section className="relative min-h-[480px]">
            <div className="autosar-panel rounded-xl p-6">
              <h2 className="mb-6 text-center font-mono text-xs uppercase tracking-widest text-[var(--autosar-muted)]">
                Architecture Stack
              </h2>
              <ArchitectureVisualizer
                simulationState={simulationState}
                currentNodeId={currentNodeId}
                lampRequest={lampRequest}
                lampCommand={lampCommand}
                cabinLampOn={cabinLampOn}
                onNodeClick={selectNode}
              />
            </div>

            {selectedNode && (
              <InfoPanel node={selectedNode} onClose={closeInfoPanel} />
            )}
          </section>

          <aside className="space-y-4">
            <DriverControl
              lampRequest={lampRequest}
              disabled={simulationActive}
              onToggle={toggleLampRequest}
            />

            <div className="flex gap-2">
              <button
                type="button"
                onClick={runSignal}
                disabled={!canRun}
                className={[
                  "flex-1 rounded-md px-4 py-3 font-mono text-sm font-semibold transition-all",
                  canRun
                    ? "bg-[var(--autosar-accent)] text-white hover:opacity-90"
                    : "bg-[var(--autosar-surface)] text-[var(--autosar-muted)] cursor-not-allowed",
                ].join(" ")}
              >
                RUN SIGNAL
              </button>
              <button
                type="button"
                onClick={reset}
                disabled={simulationActive}
                className="rounded-md border border-[var(--autosar-border)] px-4 py-3 font-mono text-sm text-[var(--autosar-muted)] hover:border-[var(--autosar-accent)] hover:text-[var(--autosar-text)] disabled:opacity-50"
              >
                Reset
              </button>
            </div>

            <SignalStatus
              simulationState={simulationState}
              lampCommand={lampCommand}
            />
            <SignalInspector
              lampCommand={lampCommand}
              currentNodeId={currentNodeId}
            />
            <TraceLog events={traceEvents} />
          </aside>
        </div>
      </main>
    </div>
  );
}
