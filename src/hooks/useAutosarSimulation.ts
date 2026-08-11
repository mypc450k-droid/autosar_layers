"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  applyStepDefinition,
  canRunSignal,
  canStepSignal,
  createIdleState,
  getNextStepIndex,
  getStepByIndex,
  getStepExecutionDetails,
  SIGNAL_DEBUG_STEPS,
  AUTO_ANIMATION_SCALE,
} from "@/lib/autosar/simulation";
import type {
  ExecutionMode,
  LampValue,
  SignalPathNodeId,
  SimulationState,
  StepExecutionDetails,
  TraceEvent,
} from "@/lib/autosar/types";

export function useAutosarSimulation() {
  const [lampRequest, setLampRequest] = useState<LampValue>("OFF");
  const [lampCommand, setLampCommand] = useState<LampValue>("OFF");
  const [simulationState, setSimulationState] =
    useState<SimulationState>("idle");
  const [currentNodeId, setCurrentNodeId] = useState<SignalPathNodeId | null>(
    null
  );
  const [traceEvents, setTraceEvents] = useState<TraceEvent[]>([]);
  const [selectedNodeId, setSelectedNodeId] = useState<SignalPathNodeId | null>(
    null
  );
  const [cabinLampOn, setCabinLampOn] = useState(false);
  const [stepIndex, setStepIndex] = useState(-1);
  const [executionMode, setExecutionMode] = useState<ExecutionMode>("auto");
  const [autoRunning, setAutoRunning] = useState(false);

  const timeoutsRef = useRef<number[]>([]);

  const clearTimeouts = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
    setAutoRunning(false);
  }, []);

  useEffect(() => {
    return () => clearTimeouts();
  }, [clearTimeouts]);

  const applyStepAtIndex = useCallback((index: number) => {
    const step = getStepByIndex(index);
    if (!step) return;

    const result = applyStepDefinition(step);
    setSimulationState(result.simulationState);
    setCurrentNodeId(result.currentNodeId);
    setTraceEvents((prev) => [...prev, result.trace]);
    setStepIndex(index);

    if (result.lampCommand) {
      setLampCommand(result.lampCommand);
    }
    setCabinLampOn(result.cabinLampOn);
  }, []);

  const reset = useCallback(() => {
    clearTimeouts();
    const idle = createIdleState();
    setLampRequest(idle.lampRequest);
    setLampCommand(idle.lampCommand);
    setSimulationState(idle.simulationState);
    setCurrentNodeId(idle.currentNodeId);
    setTraceEvents(idle.traceEvents);
    setCabinLampOn(idle.cabinLampOn);
    setStepIndex(idle.stepIndex);
    setExecutionMode(idle.executionMode);
  }, [clearTimeouts]);

  const appendTrace = useCallback((events: TraceEvent[]) => {
    setTraceEvents((prev) => [...prev, ...events]);
  }, []);

  const setLampCommandValue = useCallback((value: LampValue) => {
    setLampCommand(value);
  }, []);

  const runSignal = useCallback(() => {
    if (executionMode !== "auto") return;
    if (!canRunSignal(lampRequest, simulationState, autoRunning)) return;

    clearTimeouts();
    setTraceEvents([]);
    setSimulationState("running");
    setCurrentNodeId("swc1");
    setCabinLampOn(false);
    setStepIndex(-1);
    setAutoRunning(true);

    SIGNAL_DEBUG_STEPS.forEach((step, index) => {
      const timeoutId = window.setTimeout(() => {
        applyStepAtIndex(index);
        if (step.state === "completed") {
          setAutoRunning(false);
        }
      }, step.delayMs * AUTO_ANIMATION_SCALE);

      timeoutsRef.current.push(timeoutId);
    });
  }, [
    executionMode,
    lampRequest,
    simulationState,
    autoRunning,
    clearTimeouts,
    applyStepAtIndex,
  ]);

  const stepSimulation = useCallback(() => {
    if (executionMode !== "step") return;
    if (!canStepSignal(lampRequest, simulationState, stepIndex, autoRunning)) {
      return;
    }

    const nextIndex = getNextStepIndex(stepIndex, simulationState);
    if (nextIndex === null) return;

    applyStepAtIndex(nextIndex);
  }, [
    executionMode,
    lampRequest,
    simulationState,
    stepIndex,
    autoRunning,
    applyStepAtIndex,
  ]);

  const toggleLampRequest = useCallback(() => {
    if (simulationState !== "idle" && simulationState !== "completed") return;
    setLampRequest((prev) => (prev === "OFF" ? "ON" : "OFF"));
    if (simulationState === "completed") {
      reset();
    }
  }, [simulationState, reset]);

  const selectNode = useCallback((id: SignalPathNodeId) => {
    setSelectedNodeId(id);
  }, []);

  const closeInfoPanel = useCallback(() => {
    setSelectedNodeId(null);
  }, []);

  const currentStepDetails: StepExecutionDetails | null =
    stepIndex >= 0
      ? getStepExecutionDetails(stepIndex, lampCommand)
      : null;

  return {
    lampRequest,
    lampCommand,
    simulationState,
    currentNodeId,
    traceEvents,
    selectedNodeId,
    cabinLampOn,
    stepIndex,
    executionMode,
    autoRunning,
    currentStepDetails,
    canRun:
      executionMode === "auto" &&
      canRunSignal(lampRequest, simulationState, autoRunning),
    canStep:
      executionMode === "step" &&
      canStepSignal(lampRequest, simulationState, stepIndex, autoRunning),
    setExecutionMode,
    toggleLampRequest,
    runSignal,
    stepSimulation,
    reset,
    appendTrace,
    setLampCommandValue,
    selectNode,
    closeInfoPanel,
  };
}
