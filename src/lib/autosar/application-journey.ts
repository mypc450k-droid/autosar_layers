import {
  APPLICATION_JOURNEY_STEPS,
  getTotalApplicationJourneySteps,
} from "./application-layer-data";
import type {
  ApplicationJourneyFocusId,
  ApplicationJourneyStep,
  LampValue,
  RunnableExecutionState,
  StepExecutionDetails,
  StudioSignalLocation,
  TraceEvent,
} from "./types";

export function getApplicationStepByIndex(index: number): ApplicationJourneyStep | null {
  return APPLICATION_JOURNEY_STEPS[index] ?? null;
}

export function canStepApplicationJourney(
  journeyActive: boolean,
  stepIndex: number,
  lampRequest: LampValue,
  autoRunning: boolean
): boolean {
  if (autoRunning) return false;
  if (!journeyActive) return lampRequest === "ON" && stepIndex === -1;
  if (stepIndex >= APPLICATION_JOURNEY_STEPS.length - 1) return false;
  return stepIndex >= -1;
}

export function getNextApplicationStepIndex(
  stepIndex: number,
  journeyActive: boolean
): number | null {
  if (!journeyActive && stepIndex === -1) return 0;
  if (stepIndex >= APPLICATION_JOURNEY_STEPS.length - 1) return null;
  if (stepIndex >= 0) return stepIndex + 1;
  return null;
}

export function applyApplicationJourneyStep(step: ApplicationJourneyStep): {
  trace: TraceEvent;
  lampCommand?: LampValue;
  studioLocation: StudioSignalLocation;
  executionState: RunnableExecutionState;
  focusId: ApplicationJourneyFocusId;
} {
  return {
    trace: step.trace,
    lampCommand: step.lampCommand,
    studioLocation: step.studioLocation ?? null,
    executionState: step.executionState ?? "running",
    focusId: step.focusId,
  };
}

export function getApplicationJourneyDetails(
  stepIndex: number,
  lampRequest: LampValue
): StepExecutionDetails | null {
  if (stepIndex < 0 || stepIndex >= APPLICATION_JOURNEY_STEPS.length) return null;
  const step = APPLICATION_JOURNEY_STEPS[stepIndex];
  const prev = stepIndex > 0 ? APPLICATION_JOURNEY_STEPS[stepIndex - 1] : null;

  return {
    stepNumber: step.stepNumber,
    totalSteps: getTotalApplicationJourneySteps(),
    title: step.title,
    signal: step.signal,
    value: step.lampCommand ?? (lampRequest === "ON" ? "ON" : "OFF"),
    action: step.stage,
    explanation: step.explanation,
    why: "Educational application-layer journey step.",
    nextStepTitle:
      stepIndex < APPLICATION_JOURNEY_STEPS.length - 1
        ? APPLICATION_JOURNEY_STEPS[stepIndex + 1].title
        : null,
    justCompleted: prev ? `✓ ${prev.title}` : null,
    educationalSimulation: step.educationalSimulation,
  };
}

export function getApplicationFocusPhase(
  focusId: ApplicationJourneyFocusId,
  stepIndex: number,
  journeyActive: boolean
): "none" | "pending" | "current" | "completed" {
  if (!journeyActive && stepIndex < 0) return "none";

  const current = stepIndex >= 0 ? APPLICATION_JOURNEY_STEPS[stepIndex] : null;
  if (!current) return "none";

  const focusSteps = APPLICATION_JOURNEY_STEPS.filter((s) => s.focusId === focusId);
  if (focusSteps.length === 0) return "none";

  const lastFocusIndex = APPLICATION_JOURNEY_STEPS.findIndex(
    (s) => s.focusId === focusId && s.id === focusSteps[focusSteps.length - 1].id
  );
  const firstFocusIndex = APPLICATION_JOURNEY_STEPS.findIndex(
    (s) => s.focusId === focusId
  );

  if (stepIndex > lastFocusIndex) return "completed";
  if (stepIndex >= firstFocusIndex && stepIndex <= lastFocusIndex) {
    return stepIndex === lastFocusIndex || current.focusId === focusId
      ? "current"
      : stepIndex > lastFocusIndex
        ? "completed"
        : "completed";
  }
  if (stepIndex < firstFocusIndex) return "pending";
  if (current.focusId === focusId) return "current";
  if (stepIndex > lastFocusIndex) return "completed";
  return "pending";
}

export function isApplicationJourneyComplete(stepIndex: number): boolean {
  return stepIndex >= APPLICATION_JOURNEY_STEPS.length - 1;
}
