"use client";

import { useCallback, useState } from "react";
import type {
  AutosarModuleId,
  ExplorerViewMode,
  SignalPathNodeId,
} from "@/lib/autosar/types";

export function useLayerExplorer() {
  const [viewMode, setViewMode] = useState<ExplorerViewMode>("explore");
  const [expandedLayerId, setExpandedLayerId] = useState<SignalPathNodeId | null>(
    null
  );
  const [selectedModuleId, setSelectedModuleId] = useState<AutosarModuleId | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [showWhyNot, setShowWhyNot] = useState(false);

  const selectLayer = useCallback((layerId: SignalPathNodeId) => {
    setExpandedLayerId((prev) => (prev === layerId ? null : layerId));
    setSelectedModuleId(null);
    setSearchQuery("");
  }, []);

  const expandLayer = useCallback((layerId: SignalPathNodeId) => {
    setExpandedLayerId(layerId);
    setViewMode("explore");
  }, []);

  const selectModule = useCallback((moduleId: AutosarModuleId) => {
    setSelectedModuleId(moduleId);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedModuleId(null);
    setExpandedLayerId(null);
  }, []);

  const toggleWhyNot = useCallback(() => {
    setShowWhyNot((prev) => !prev);
  }, []);

  return {
    viewMode,
    setViewMode,
    expandedLayerId,
    selectedModuleId,
    searchQuery,
    setSearchQuery,
    showWhyNot,
    selectLayer,
    expandLayer,
    selectModule,
    clearSelection,
    toggleWhyNot,
  };
}
