"use client";

import { useCallback, useState } from "react";
import {
  applyApplicationJourneyStep,
  canStepApplicationJourney,
  getApplicationJourneyDetails,
  getNextApplicationStepIndex,
  getApplicationStepByIndex,
  isApplicationJourneyComplete,
} from "@/lib/autosar/application-journey";
import type {
  ApplicationJourneyFocusId,
  ApplicationTopicId,
  ApplicationWorkspaceMode,
  LampValue,
  RunnableExecutionState,
  StepExecutionDetails,
  StudioSignalLocation,
  TraceEvent,
} from "@/lib/autosar/types";

export function useApplicationLayer(
  lampRequest: LampValue,
  autoRunning: boolean,
  onAppendTrace: (events: TraceEvent[]) => void,
  onLampCommandChange: (value: LampValue) => void
) {
  const [isOpen, setIsOpen] = useState(false);
  const [workspaceMode, setWorkspaceMode] = useState<ApplicationWorkspaceMode>("overview");
  const [selectedTopic, setSelectedTopic] = useState<ApplicationTopicId>("overview");
  const [journeyActive, setJourneyActive] = useState(false);
  const [journeyStepIndex, setJourneyStepIndex] = useState(-1);
  const [focusId, setFocusId] = useState<ApplicationJourneyFocusId | null>(null);
  const [studioLocation, setStudioLocation] = useState<StudioSignalLocation>(null);
  const [executionState, setExecutionState] =
    useState<RunnableExecutionState>("idle");
  const [sensorActuatorView, setSensorActuatorView] = useState<"sensor" | "actuator">(
    "sensor"
  );

  const openApplicationLayer = useCallback((topic?: ApplicationTopicId) => {
    setIsOpen(true);
    if (topic) setSelectedTopic(topic);
  }, []);

  const closeApplicationLayer = useCallback(() => {
    setIsOpen(false);
  }, []);

  const selectTopic = useCallback((topic: ApplicationTopicId) => {
    setSelectedTopic(topic);
    setWorkspaceMode("explore");
  }, []);

  const resetJourney = useCallback(() => {
    setJourneyActive(false);
    setJourneyStepIndex(-1);
    setFocusId(null);
    setStudioLocation(null);
    setExecutionState("idle");
  }, []);

  const startJourney = useCallback(() => {
    if (lampRequest !== "ON") return;
    setJourneyActive(true);
    setJourneyStepIndex(-1);
    setFocusId(null);
    setStudioLocation(null);
    setExecutionState("idle");
    setSelectedTopic("journey");
    setWorkspaceMode("explore");
  }, [lampRequest]);

  const applyJourneyStepAtIndex = useCallback(
    (index: number) => {
      const step = getApplicationStepByIndex(index);
      if (!step) return;

      const result = applyApplicationJourneyStep(step);
      setJourneyStepIndex(index);
      setFocusId(result.focusId);
      setStudioLocation(result.studioLocation);
      setExecutionState(result.executionState);
      onAppendTrace([result.trace]);
      if (result.lampCommand) {
        onLampCommandChange(result.lampCommand);
      }
    },
    [onAppendTrace, onLampCommandChange]
  );

  const stepJourney = useCallback(() => {
    if (!canStepApplicationJourney(journeyActive, journeyStepIndex, lampRequest, autoRunning)) {
      return;
    }

    const nextIndex = getNextApplicationStepIndex(journeyStepIndex, journeyActive);
    if (nextIndex === null) return;

    if (!journeyActive) {
      setJourneyActive(true);
    }

    applyJourneyStepAtIndex(nextIndex);
  }, [
    journeyActive,
    journeyStepIndex,
    lampRequest,
    autoRunning,
    applyJourneyStepAtIndex,
  ]);

  const journeyComplete = isApplicationJourneyComplete(journeyStepIndex);

  const currentJourneyDetails: StepExecutionDetails | null =
    journeyStepIndex >= 0
      ? getApplicationJourneyDetails(journeyStepIndex, lampRequest)
      : null;

  const canStepJourney = canStepApplicationJourney(
    journeyActive,
    journeyStepIndex,
    lampRequest,
    autoRunning
  );

  return {
    isOpen,
    workspaceMode,
    selectedTopic,
    journeyActive,
    journeyStepIndex,
    focusId,
    studioLocation,
    executionState,
    sensorActuatorView,
    journeyComplete,
    currentJourneyDetails,
    canStepJourney,
    openApplicationLayer,
    closeApplicationLayer,
    setWorkspaceMode,
    selectTopic,
    setSensorActuatorView,
    startJourney,
    stepJourney,
    resetJourney,
  };
}
