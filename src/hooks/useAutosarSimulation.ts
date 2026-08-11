"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  canRunSignal,
  createIdleState,
  SIMULATION_STEPS,
} from "@/lib/autosar/simulation";

const ANIMATION_TIME_SCALE = 5;
import type { LampValue, SignalPathNodeId, SimulationState, TraceEvent } from "@/lib/autosar/types";

export function useAutosarSimulation() {
  const [lampRequest, setLampRequest] = useState<LampValue>("OFF");
  const [lampCommand, setLampCommand] = useState<LampValue>("OFF");
  const [simulationState, setSimulationState] =
    useState<SimulationState>("idle");
  const [currentNodeId, setCurrentNodeId] = useState<SignalPathNodeId | null>(
    null
  );
  const [traceEvents, setTraceEvents] = useState<
    ReturnType<typeof createIdleState>["traceEvents"]
  >([]);
  const [selectedNodeId, setSelectedNodeId] = useState<SignalPathNodeId | null>(
    null
  );
  const [cabinLampOn, setCabinLampOn] = useState(false);

  const timeoutsRef = useRef<number[]>([]);

  const clearTimeouts = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimeouts();
  }, [clearTimeouts]);

  const reset = useCallback(() => {
    clearTimeouts();
    const idle = createIdleState();
    setLampRequest(idle.lampRequest);
    setLampCommand(idle.lampCommand);
    setSimulationState(idle.simulationState);
    setCurrentNodeId(idle.currentNodeId);
    setTraceEvents(idle.traceEvents);
    setCabinLampOn(idle.cabinLampOn);
  }, [clearTimeouts]);

  const appendTrace = useCallback((events: TraceEvent[]) => {
    setTraceEvents((prev) => [...prev, ...events]);
  }, []);

  const setLampCommandValue = useCallback((value: LampValue) => {
    setLampCommand(value);
  }, []);

  const runSignal = useCallback(() => {
    if (!canRunSignal(lampRequest, simulationState)) return;

    clearTimeouts();
    setTraceEvents([]);
    setSimulationState("running");
    setCurrentNodeId("swc1");
    setCabinLampOn(false);

    SIMULATION_STEPS.forEach((step) => {
      const timeoutId = window.setTimeout(() => {
        setSimulationState(step.state);
        setCurrentNodeId(step.nodeId);
        setTraceEvents((prev) => [...prev, step.trace]);

        if (step.lampCommand) {
          setLampCommand(step.lampCommand);
        }

        if (step.state === "completed") {
          setCabinLampOn(true);
        }
      }, step.delayMs * ANIMATION_TIME_SCALE);

      timeoutsRef.current.push(timeoutId);
    });
  }, [lampRequest, simulationState, clearTimeouts]);

  const toggleLampRequest = useCallback(() => {
    if (simulationState !== "idle" && simulationState !== "completed") return;
    setLampRequest((prev) => (prev === "OFF" ? "ON" : "OFF"));
    if (simulationState === "completed") {
      setLampCommand("OFF");
      setCabinLampOn(false);
      setSimulationState("idle");
      setCurrentNodeId(null);
      setTraceEvents([]);
    }
  }, [simulationState]);

  const selectNode = useCallback((id: SignalPathNodeId) => {
    setSelectedNodeId(id);
  }, []);

  const closeInfoPanel = useCallback(() => {
    setSelectedNodeId(null);
  }, []);

  return {
    lampRequest,
    lampCommand,
    simulationState,
    currentNodeId,
    traceEvents,
    selectedNodeId,
    cabinLampOn,
    canRun: canRunSignal(lampRequest, simulationState),
    setLampRequest,
    toggleLampRequest,
    runSignal,
    reset,
    appendTrace,
    setLampCommandValue,
    selectNode,
    closeInfoPanel,
  };
}
