"use client";

import { useCallback, useState } from "react";
import type { RteTopicId, RteWorkspaceMode } from "@/lib/autosar/types";

export function useRteLayer() {
  const [isOpen, setIsOpen] = useState(false);
  const [workspaceMode, setWorkspaceMode] = useState<RteWorkspaceMode>("overview");
  const [selectedTopic, setSelectedTopic] = useState<RteTopicId>("overview");
  const [beginnerMode, setBeginnerMode] = useState(true);

  const openRteLayer = useCallback((topic?: RteTopicId, mode?: RteWorkspaceMode) => {
    setIsOpen(true);
    if (topic) setSelectedTopic(topic);
    if (mode) setWorkspaceMode(mode);
  }, []);

  const closeRteLayer = useCallback(() => {
    setIsOpen(false);
  }, []);

  const selectTopic = useCallback((topic: RteTopicId) => {
    setSelectedTopic(topic);
    setWorkspaceMode("explore");
  }, []);

  const openSimulation = useCallback(() => {
    setSelectedTopic("simulation");
    setWorkspaceMode("simulate");
  }, []);

  const toggleBeginnerMode = useCallback(() => {
    setBeginnerMode((prev) => !prev);
  }, []);

  return {
    isOpen,
    workspaceMode,
    selectedTopic,
    beginnerMode,
    openRteLayer,
    closeRteLayer,
    setWorkspaceMode,
    selectTopic,
    openSimulation,
    toggleBeginnerMode,
  };
}
