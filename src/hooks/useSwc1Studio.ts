"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { LampValue, RunnableExecutionState, StudioSignalLocation, TraceEvent } from "@/lib/autosar/types";
import {
  getStudioStepsForRequest,
  STUDIO_TIME_SCALE,
} from "@/lib/autosar/swc-studio-simulation";

export function useSwc1Studio(
  lampRequest: LampValue,
  onAppendTrace: (events: TraceEvent[]) => void,
  onLampCommandChange: (value: LampValue) => void
) {
  const [isOpen, setIsOpen] = useState(false);
  const [executionState, setExecutionState] =
    useState<RunnableExecutionState>("idle");
  const [signalLocation, setSignalLocation] =
    useState<StudioSignalLocation>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [revealRte, setRevealRte] = useState(false);
  const [showArchitectureShift, setShowArchitectureShift] = useState(false);
  const timeoutsRef = useRef<number[]>([]);

  const clearTimeouts = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimeouts();
  }, [clearTimeouts]);

  const openStudio = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeStudio = useCallback(() => {
    if (!isExecuting) {
      setExecutionState("idle");
      setSignalLocation(null);
    }
    setIsOpen(false);
  }, [isExecuting]);

  const resetStudioExecution = useCallback(() => {
    clearTimeouts();
    setIsExecuting(false);
    setExecutionState("idle");
    setSignalLocation(null);
  }, [clearTimeouts]);

  const runStudioFlow = useCallback(() => {
      if (isExecuting) return;

      clearTimeouts();
      setIsExecuting(true);
      setExecutionState("triggered");
      setSignalLocation("driver");

      const steps = getStudioStepsForRequest(lampRequest);

      steps.forEach((step) => {
        const timeoutId = window.setTimeout(() => {
          setExecutionState(step.executionState);
          setSignalLocation(step.location);
          onAppendTrace([step.trace]);

          if (step.lampCommand !== undefined) {
            onLampCommandChange(step.lampCommand);
          }

          if (step.executionState === "completed") {
            setIsExecuting(false);
          }
        }, step.delayMs * STUDIO_TIME_SCALE);

        timeoutsRef.current.push(timeoutId);
      });
    },
    [isExecuting, lampRequest, clearTimeouts, onAppendTrace, onLampCommandChange]
  );

  const triggerEvent = useCallback(() => {
    runStudioFlow();
  }, [runStudioFlow]);

  const executeRunnable = useCallback(() => {
    runStudioFlow();
  }, [runStudioFlow]);

  const toggleRevealRte = useCallback(() => {
    setRevealRte((prev) => !prev);
  }, []);

  const toggleArchitectureShift = useCallback(() => {
    setShowArchitectureShift((prev) => !prev);
  }, []);

  return {
    isOpen,
    executionState,
    signalLocation,
    isExecuting,
    revealRte,
    showArchitectureShift,
    openStudio,
    closeStudio,
    resetStudioExecution,
    triggerEvent,
    executeRunnable,
    toggleRevealRte,
    toggleArchitectureShift,
  };
}
