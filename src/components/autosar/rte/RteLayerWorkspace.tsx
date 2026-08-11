"use client";

import type { ReactNode } from "react";
import {
  RTE_API_EXAMPLES,
  RTE_BOUNDARY_NOTES,
  RTE_COMMUNICATION_PATTERNS,
  RTE_LAYER,
  RTE_RESPONSIBILITIES,
  VFB_VS_RTE,
  LEARNING_TOPICS,
  getRteTopicContent,
} from "@/lib/autosar/rte-layer-data";
import type { RteTopicId, RteWorkspaceMode } from "@/lib/autosar/types";
import { RteSimulationLab } from "./RteSimulationLab";
import type { RteSimulationController } from "./RteSimulationLab";

interface RteLayerWorkspaceProps {
  workspaceMode: RteWorkspaceMode;
  selectedTopic: RteTopicId;
  beginnerMode: boolean;
  onWorkspaceModeChange: (mode: RteWorkspaceMode) => void;
  onSelectTopic: (topic: RteTopicId) => void;
  onToggleBeginnerMode: () => void;
  onClose: () => void;
  rteSim?: RteSimulationController;
}

function EducationalBadge() {
  return (
    <span className="font-mono text-[9px] uppercase text-[var(--autosar-warning)]">
      Simplified learning model
    </span>
  );
}

function TopicPanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="autosar-panel rounded-lg border border-[var(--autosar-border-dim)] p-4">
      <h3 className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
        {title}
      </h3>
      {children}
    </div>
  );
}

export function RteLayerWorkspace({
  workspaceMode,
  selectedTopic,
  beginnerMode,
  onWorkspaceModeChange,
  onSelectTopic,
  onToggleBeginnerMode,
  onClose,
  rteSim,
}: RteLayerWorkspaceProps) {
  const renderOverview = () => (
    <div className="space-y-4">
      <TopicPanel title="What is RTE?">
        <p className="text-sm text-[var(--autosar-text)]">{RTE_LAYER.description}</p>
        <p className="mt-2 text-sm text-[var(--autosar-muted)]">{RTE_LAYER.why}</p>
        <p className="mt-2 font-mono text-[10px] text-[var(--autosar-violet)]">
          Conceptual learning explanation — not a normative AUTOSAR requirement.
        </p>
      </TopicPanel>

      <TopicPanel title="RTE Responsibilities">
        <ul className="space-y-2 text-xs text-[var(--autosar-muted)]">
          {RTE_RESPONSIBILITIES.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
        <EducationalBadge />
      </TopicPanel>

      <TopicPanel title="VFB vs RTE">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded border border-[var(--autosar-border-dim)] p-3">
            <p className="font-mono text-[10px] text-[var(--autosar-violet)]">
              {VFB_VS_RTE.vfb.title}
            </p>
            <p className="mt-1 text-xs text-[var(--autosar-muted)]">
              {VFB_VS_RTE.vfb.description}
            </p>
          </div>
          <div className="rounded border border-[var(--autosar-signal)]/30 p-3">
            <p className="font-mono text-[10px] text-[var(--autosar-signal)]">
              {VFB_VS_RTE.rte.title}
            </p>
            <p className="mt-1 text-xs text-[var(--autosar-muted)]">
              {VFB_VS_RTE.rte.description}
            </p>
          </div>
        </div>
      </TopicPanel>

      <TopicPanel title="Application ↔ RTE ↔ BSW">
        <p className="text-xs text-[var(--autosar-muted)]">{RTE_LAYER.vfbRole}</p>
        <p className="mt-2 text-xs text-[var(--autosar-muted)]">{RTE_LAYER.bswBoundary}</p>
        <button
          type="button"
          onClick={() => onWorkspaceModeChange("simulate")}
          className="mt-3 rounded border border-[var(--autosar-signal)] px-3 py-2 font-mono text-[10px] text-[var(--autosar-signal)]"
        >
          OPEN RTE SIMULATION LAB →
        </button>
      </TopicPanel>
    </div>
  );

  const renderTopic = () => {
    const content = getRteTopicContent(selectedTopic);

    switch (selectedTopic) {
      case "api":
        return (
          <div className="space-y-4">
            <TopicPanel title={content.title}>
              <p className="text-xs text-[var(--autosar-muted)]">{content.body}</p>
            </TopicPanel>
            {RTE_API_EXAMPLES.map((api) => (
              <TopicPanel key={api.name} title={api.name}>
                <p className="font-mono text-[10px] text-[var(--autosar-signal)]">{api.type}</p>
                <pre className="mt-2 rounded bg-[var(--autosar-panel-elevated)] p-2 font-mono text-[10px]">
                  {api.example}
                </pre>
                <p className="mt-2 text-[9px] text-[var(--autosar-warning)]">{api.note}</p>
              </TopicPanel>
            ))}
          </div>
        );
      case "sender-receiver":
      case "client-server":
        const pattern =
          selectedTopic === "sender-receiver"
            ? RTE_COMMUNICATION_PATTERNS[0]
            : RTE_COMMUNICATION_PATTERNS[1];
        return (
          <TopicPanel title={pattern.title}>
            <p className="text-xs text-[var(--autosar-muted)]">{pattern.description}</p>
            {"intraEcu" in pattern && (
              <p className="mt-2 text-xs text-[var(--autosar-muted)]">{pattern.intraEcu}</p>
            )}
            {"interEcu" in pattern && (
              <p className="mt-2 text-xs text-[var(--autosar-muted)]">{pattern.interEcu}</p>
            )}
            {"note" in pattern && pattern.note && (
              <p className="mt-2 text-[9px] text-[var(--autosar-warning)]">{pattern.note}</p>
            )}
          </TopicPanel>
        );
      case "boundaries":
      case "rte-vs-bsw":
      case "rte-vs-pdur":
        return (
          <TopicPanel title={content.title}>
            <ul className="space-y-2 text-xs text-[var(--autosar-muted)]">
              {RTE_BOUNDARY_NOTES.map((note) => (
                <li key={note}>• {note}</li>
              ))}
            </ul>
          </TopicPanel>
        );
      case "simulation":
        return rteSim ? (
          <RteSimulationLab sim={rteSim} beginnerMode={beginnerMode} />
        ) : (
          <p className="text-sm text-[var(--autosar-muted)]">Simulation loading…</p>
        );
      default:
        return (
          <TopicPanel title={content.title}>
            <p className="text-xs text-[var(--autosar-muted)]">{content.body}</p>
            <p className="mt-3">
              <EducationalBadge />
            </p>
            {!beginnerMode && selectedTopic === "routing" && (
              <p className="mt-2 text-xs text-[var(--autosar-muted)]">
                Expert note: routing tables are generated from the ECU extract and ARXML
                configuration.
              </p>
            )}
          </TopicPanel>
        );
    }
  };

  const renderExplore = () => (
    <div className="grid gap-4 lg:grid-cols-[200px_1fr]">
      <nav className="space-y-1">
        <p className="mb-2 font-mono text-[9px] uppercase text-[var(--autosar-muted)]">
          Learning map
        </p>
        {LEARNING_TOPICS.map((topic) => {
          const isCurrent = selectedTopic === topic.topicId;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => onSelectTopic(topic.topicId)}
              className={[
                "w-full rounded px-2 py-1.5 text-left font-mono text-[10px]",
                isCurrent
                  ? "bg-[rgba(0,212,255,0.1)] text-[var(--autosar-signal)]"
                  : "text-[var(--autosar-muted)] hover:text-[var(--autosar-text)]",
              ].join(" ")}
            >
              {String(topic.order).padStart(2, "0")} {topic.title}
              {isCurrent && " 🟢"}
            </button>
          );
        })}
      </nav>
      <div>{renderTopic()}</div>
    </div>
  );

  return (
    <div className="flex h-full flex-col">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-mono text-lg font-semibold tracking-tight text-[var(--autosar-text)]">
            {RTE_LAYER.title}
          </h2>
          <p className="font-mono text-[11px] text-[var(--autosar-muted)]">
            {RTE_LAYER.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onWorkspaceModeChange("overview")}
            className={[
              "rounded border px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest",
              workspaceMode === "overview"
                ? "border-[var(--autosar-signal)] text-[var(--autosar-signal)]"
                : "border-[var(--autosar-border)] text-[var(--autosar-muted)]",
            ].join(" ")}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => onWorkspaceModeChange("explore")}
            className={[
              "rounded border px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest",
              workspaceMode === "explore"
                ? "border-[var(--autosar-signal)] text-[var(--autosar-signal)]"
                : "border-[var(--autosar-border)] text-[var(--autosar-muted)]",
            ].join(" ")}
          >
            Explore
          </button>
          <button
            type="button"
            onClick={() => onWorkspaceModeChange("simulate")}
            className={[
              "rounded border px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest",
              workspaceMode === "simulate"
                ? "border-[var(--autosar-violet)] text-[var(--autosar-violet)]"
                : "border-[var(--autosar-border)] text-[var(--autosar-muted)]",
            ].join(" ")}
          >
            Simulate
          </button>
          <button
            type="button"
            onClick={onToggleBeginnerMode}
            className="rounded border border-[var(--autosar-border)] px-3 py-1.5 font-mono text-[10px] text-[var(--autosar-muted)]"
          >
            {beginnerMode ? "Beginner" : "Expert"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-[var(--autosar-border)] px-3 py-1.5 font-mono text-[10px] text-[var(--autosar-muted)] hover:text-[var(--autosar-text)]"
          >
            ← Architecture
          </button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {workspaceMode === "overview" && renderOverview()}
        {workspaceMode === "explore" && renderExplore()}
        {workspaceMode === "simulate" &&
          (rteSim ? (
            <RteSimulationLab sim={rteSim} beginnerMode={beginnerMode} />
          ) : (
            <p className="text-sm text-[var(--autosar-muted)]">Simulation loading…</p>
          ))}
      </div>
    </div>
  );
}
