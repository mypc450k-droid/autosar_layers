"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  getApplicationSimulationStep,
  getTotalApplicationSimulationSteps,
} from "@/lib/autosar/application-simulation-data";
import {
  applySimulationStep,
  canStepSimulation,
  createIdleApplicationSimulation,
  getApplicationInspector,
  getNextStepIndex,
} from "@/lib/autosar/application-simulation";
import type {
  ApplicationSimulationInspector,
  ApplicationSimulationNodeId,
  ApplicationSimulationState,
  LampValue,
  TraceEvent,
} from "@/lib/autosar/types";

export function useApplicationSimulation() {
  const idle = createIdleApplicationSimulation();
  const [stepIndex, setStepIndex] = useState(-1);
  const [lampRequest, setLampRequest] = useState<LampValue>(idle.lampRequest);
  const [lampCommand, setLampCommand] = useState<LampValue>(idle.lampCommand);
  const [applicationState, setApplicationState] =
    useState<ApplicationSimulationState>(idle.applicationState);
  const [currentNodeId, setCurrentNodeId] = useState<ApplicationSimulationNodeId | null>(
    idle.currentNodeId
  );
  const [traceEvents, setTraceEvents] = useState<TraceEvent[]>(idle.traceEvents);
  const [driverPressed, setDriverPressed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [runnableProgress, setRunnableProgress] = useState(0);

  const timeoutsRef = useRef<number[]>([]);
  const pausedAtRef = useRef<number | null>(null);

  const clearTimeouts = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimeouts();
  }, [clearTimeouts]);

  const isComplete =
    stepIndex >= getTotalApplicationSimulationSteps() - 1 &&
    applicationState === "COMPLETE";

  const applyStepAtIndex = useCallback((index: number) => {
    const step = getApplicationSimulationStep(index);
    if (!step) return;

    const result = applySimulationStep(step);
    setStepIndex(index);
    setApplicationState(result.applicationState);
    setCurrentNodeId(result.currentNodeId);
    setTraceEvents((prev) => [...prev, result.trace]);

    if (result.lampRequest) setLampRequest(result.lampRequest);
    if (result.lampCommand) setLampCommand(result.lampCommand);

    if (step.nodeId === "swc1Main" && step.status === "RUNNING") {
      setRunnableProgress(60);
    } else if (step.nodeId === "appLogic") {
      setRunnableProgress(100);
    } else if (step.nodeId === "swc1Main" && step.status === "TRIGGERED") {
      setRunnableProgress(20);
    }
  }, []);

  const reset = useCallback(() => {
    clearTimeouts();
    setIsPlaying(false);
    setIsPaused(false);
    pausedAtRef.current = null;
    setStepIndex(-1);
    setLampRequest("OFF");
    setLampCommand("OFF");
    setApplicationState("IDLE");
    setCurrentNodeId(null);
    setTraceEvents([]);
    setDriverPressed(false);
    setRunnableProgress(0);
  }, [clearTimeouts]);

  const pressDriver = useCallback(() => {
    if (isPlaying) return;
    if (isComplete) {
      reset();
    }
    setDriverPressed(true);
    setLampRequest("ON");
  }, [isPlaying, isComplete, reset]);

  const scheduleFromIndex = useCallback(
    (startIndex: number) => {
      clearTimeouts();
      setIsPlaying(true);
      setIsPaused(false);

      const runFrom = (index: number) => {
        if (index >= getTotalApplicationSimulationSteps()) {
          setIsPlaying(false);
          return;
        }

        const step = getApplicationSimulationStep(index);
        if (!step) {
          setIsPlaying(false);
          return;
        }

        applyStepAtIndex(index);

        if (index >= getTotalApplicationSimulationSteps() - 1) {
          setIsPlaying(false);
          return;
        }

        const timeoutId = window.setTimeout(() => {
          runFrom(index + 1);
        }, step.delayMs);

        timeoutsRef.current.push(timeoutId);
      };

      runFrom(startIndex);
    },
    [clearTimeouts, applyStepAtIndex]
  );

  const startAutoPlay = useCallback(() => {
    if (isPlaying && !isPaused) return;
    if (!driverPressed) {
      setDriverPressed(true);
      setLampRequest("ON");
    }

    if (isPaused && pausedAtRef.current !== null) {
      const next = pausedAtRef.current;
      pausedAtRef.current = null;
      scheduleFromIndex(next);
      return;
    }

    if (stepIndex < 0) {
      scheduleFromIndex(0);
    } else if (stepIndex < getTotalApplicationSimulationSteps() - 1) {
      scheduleFromIndex(stepIndex + 1);
    }
  }, [isPlaying, isPaused, driverPressed, stepIndex, scheduleFromIndex]);

  const pause = useCallback(() => {
    if (!isPlaying) return;
    clearTimeouts();
    setIsPlaying(false);
    setIsPaused(true);
    pausedAtRef.current =
      stepIndex < getTotalApplicationSimulationSteps() - 1 ? stepIndex + 1 : null;
  }, [isPlaying, clearTimeouts, stepIndex]);

  const step = useCallback(() => {
    if (isPlaying) return;
    if (isComplete) return;

    if (!driverPressed) {
      setDriverPressed(true);
      setLampRequest("ON");
    }

    const next = stepIndex < 0 ? 0 : getNextStepIndex(stepIndex);
    if (next === null) return;
    applyStepAtIndex(next);
  }, [stepIndex, isPlaying, isComplete, driverPressed, applyStepAtIndex]);

  const replay = useCallback(() => {
    reset();
    setDriverPressed(true);
    setLampRequest("ON");
  }, [reset]);

  const currentStep = stepIndex >= 0 ? getApplicationSimulationStep(stepIndex) : null;
  const inspector: ApplicationSimulationInspector | null = getApplicationInspector(
    stepIndex,
    lampRequest,
    lampCommand
  );

  return {
    stepIndex,
    totalSteps: getTotalApplicationSimulationSteps(),
    currentNodeId,
    currentStep,
    lampRequest,
    lampCommand,
    applicationState,
    traceEvents,
    driverPressed,
    isPlaying,
    isPaused,
    isComplete,
    runnableProgress,
    inspector,
    canStep: canStepSimulation(stepIndex, isPlaying, isComplete) || (stepIndex < 0 && driverPressed),
    pressDriver,
    startAutoPlay,
    pause,
    step,
    reset,
    replay,
  };
}
