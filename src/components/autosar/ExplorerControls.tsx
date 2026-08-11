import type { ExplorerViewMode } from "@/lib/autosar/types";
import { searchModules } from "@/lib/autosar/modules";

interface ExplorerControlsProps {
  viewMode: ExplorerViewMode;
  searchQuery: string;
  onViewModeChange: (mode: ExplorerViewMode) => void;
  onSearchChange: (query: string) => void;
  onSearchSelect: (moduleId: string, layerId: string) => void;
}

export function ExplorerControls({
  viewMode,
  searchQuery,
  onViewModeChange,
  onSearchChange,
  onSearchSelect,
}: ExplorerControlsProps) {
  const results = searchModules(searchQuery);

  return (
    <div className="mb-4 space-y-3">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onViewModeChange("overview")}
          className={[
            "rounded border px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-all",
            viewMode === "overview"
              ? "border-[var(--autosar-signal)] bg-[rgba(0,212,255,0.1)] text-[var(--autosar-signal)]"
              : "border-[var(--autosar-border)] text-[var(--autosar-muted)] hover:border-[var(--autosar-accent)]",
          ].join(" ")}
        >
          Overview
        </button>
        <button
          type="button"
          onClick={() => onViewModeChange("explore")}
          className={[
            "rounded border px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-all",
            viewMode === "explore"
              ? "border-[var(--autosar-signal)] bg-[rgba(0,212,255,0.1)] text-[var(--autosar-signal)]"
              : "border-[var(--autosar-border)] text-[var(--autosar-muted)] hover:border-[var(--autosar-accent)]",
          ].join(" ")}
        >
          Explore
        </button>
      </div>

      <div>
        <label
          htmlFor="module-search"
          className="mb-1 block font-mono text-[9px] uppercase tracking-widest text-[var(--autosar-muted)]"
        >
          Search AUTOSAR modules
        </label>
        <input
          id="module-search"
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="RTE, COM, Dio, CanIf..."
          className="w-full rounded border border-[var(--autosar-border)] bg-[var(--autosar-panel-elevated)] px-3 py-2 font-mono text-xs text-[var(--autosar-text)] placeholder:text-[var(--autosar-muted)] focus:border-[var(--autosar-signal)] focus:outline-none focus:ring-1 focus:ring-[var(--autosar-signal)]"
        />
        {results.length > 0 && searchQuery.trim() && (
          <ul className="mt-2 max-h-32 overflow-y-auto rounded border border-[var(--autosar-border-dim)] bg-[var(--autosar-panel-elevated)]">
            {results.slice(0, 8).map(({ moduleId, layerId, module }) => (
              <li key={moduleId}>
                <button
                  type="button"
                  onClick={() => onSearchSelect(moduleId, layerId)}
                  className="flex w-full items-center justify-between gap-2 px-3 py-2 font-mono text-[11px] text-left text-[var(--autosar-text)] hover:bg-[rgba(0,212,255,0.08)]"
                >
                  <span>{module.name}</span>
                  <span className="text-[9px] text-[var(--autosar-muted)]">
                    {layerId}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
