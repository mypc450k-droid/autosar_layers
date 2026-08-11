"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  getRteSimulationStep,
  getTotalRteSimulationSteps,
} from "@/lib/autosar/rte-simulation-data";
import {
  applyRteSimulationStep,
  canStepRteSimulation,
  createIdleRteSimulation,
  getRteInspector,
  getRteNextStepIndex,
} from "@/lib/autosar/rte-simulation";
import type {
  LampValue,
  RteSimulationInspector,
  RteSimulationNodeId,
  RteSimulationState,
  TraceEvent,
} from "@/lib/autosar/types";

export function useRteSimulation() {
  const idle = createIdleRteSimulation();
  const [stepIndex, setStepIndex] = useState(-1);
  const [lampCommand, setLampCommand] = useState<LampValue>(idle.lampCommand);
  const [rteState, setRteState] = useState<RteSimulationState>(idle.rteState);
  const [currentNodeId, setCurrentNodeId] = useState<RteSimulationNodeId | null>(
    idle.currentNodeId
  );
  const [traceEvents, setTraceEvents] = useState<TraceEvent[]>(idle.traceEvents);
  const [readyToStart, setReadyToStart] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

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
    stepIndex >= getTotalRteSimulationSteps() - 1 &&
    rteState === "BSW_BOUNDARY";

  const applyStepAtIndex = useCallback((index: number) => {
    const step = getRteSimulationStep(index);
    if (!step) return;

    const result = applyRteSimulationStep(step);
    setStepIndex(index);
    setRteState(result.rteState);
    setCurrentNodeId(result.currentNodeId);
    setTraceEvents((prev) => [...prev, result.trace]);

    if (result.lampCommand) setLampCommand(result.lampCommand);
  }, []);

  const reset = useCallback(() => {
    clearTimeouts();
    setIsPlaying(false);
    setIsPaused(false);
    pausedAtRef.current = null;
    setStepIndex(-1);
    setLampCommand("OFF");
    setRteState("IDLE");
    setCurrentNodeId(null);
    setTraceEvents([]);
    setReadyToStart(false);
  }, [clearTimeouts]);

  const armFromApplication = useCallback(() => {
    if (isPlaying) return;
    if (isComplete) {
      reset();
    }
    setReadyToStart(true);
    setLampCommand("ON");
  }, [isPlaying, isComplete, reset]);

  const scheduleFromIndex = useCallback(
    (startIndex: number) => {
      clearTimeouts();
      setIsPlaying(true);
      setIsPaused(false);

      const runFrom = (index: number) => {
        if (index >= getTotalRteSimulationSteps()) {
          setIsPlaying(false);
          return;
        }

        const step = getRteSimulationStep(index);
        if (!step) {
          setIsPlaying(false);
          return;
        }

        applyStepAtIndex(index);

        if (index >= getTotalRteSimulationSteps() - 1) {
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

    if (!readyToStart) {
      setReadyToStart(true);
      setLampCommand("ON");
    }

    if (isPaused && pausedAtRef.current !== null) {
      const next = pausedAtRef.current;
      pausedAtRef.current = null;
      scheduleFromIndex(next);
      return;
    }

    if (stepIndex < 0) {
      scheduleFromIndex(0);
    } else if (stepIndex < getTotalRteSimulationSteps() - 1) {
      scheduleFromIndex(stepIndex + 1);
    }
  }, [isPlaying, isPaused, readyToStart, stepIndex, scheduleFromIndex]);

  const pause = useCallback(() => {
    if (!isPlaying) return;
    clearTimeouts();
    setIsPlaying(false);
    setIsPaused(true);
    pausedAtRef.current =
      stepIndex < getTotalRteSimulationSteps() - 1 ? stepIndex + 1 : null;
  }, [isPlaying, clearTimeouts, stepIndex]);

  const step = useCallback(() => {
    if (isPlaying) return;
    if (isComplete) return;

    if (!readyToStart) {
      setReadyToStart(true);
      setLampCommand("ON");
    }

    const next = stepIndex < 0 ? 0 : getRteNextStepIndex(stepIndex);
    if (next === null) return;
    applyStepAtIndex(next);
  }, [stepIndex, isPlaying, isComplete, readyToStart, applyStepAtIndex]);

  const replay = useCallback(() => {
    reset();
    setReadyToStart(true);
    setLampCommand("ON");
  }, [reset]);

  const currentStep = stepIndex >= 0 ? getRteSimulationStep(stepIndex) : null;
  const inspector: RteSimulationInspector | null = getRteInspector(stepIndex, lampCommand);

  return {
    stepIndex,
    totalSteps: getTotalRteSimulationSteps(),
    currentNodeId,
    currentStep,
    lampCommand,
    rteState,
    traceEvents,
    readyToStart,
    isPlaying,
    isPaused,
    isComplete,
    inspector,
    canStep:
      canStepRteSimulation(stepIndex, isPlaying, isComplete) ||
      (stepIndex < 0 && readyToStart),
    armFromApplication,
    startAutoPlay,
    pause,
    step,
    reset,
    replay,
  };
}
