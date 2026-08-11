import { getModulesByCategory } from "@/lib/autosar/modules";
import type { AutosarModuleId, SignalPathNodeId } from "@/lib/autosar/types";
import { ModuleCard } from "./ModuleCard";

interface LayerModulesGridProps {
  layerId: SignalPathNodeId;
  selectedModuleId: AutosarModuleId | null;
  activeModuleIds: AutosarModuleId[];
  onModuleClick: (moduleId: AutosarModuleId) => void;
}

export function LayerModulesGrid({
  layerId,
  selectedModuleId,
  activeModuleIds,
  onModuleClick,
}: LayerModulesGridProps) {
  const grouped = getModulesByCategory(layerId);

  return (
    <div className="mt-3 space-y-3 border-t border-[var(--autosar-border-dim)] pt-3">
      {Object.entries(grouped).map(([category, modules]) => (
        <div key={category}>
          <p className="mb-1.5 font-mono text-[9px] uppercase tracking-widest text-[var(--autosar-muted)]">
            {category}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {modules.map((module) => (
              <ModuleCard
                key={module.id}
                module={module}
                isSelected={selectedModuleId === module.id}
                isActiveInSimulation={activeModuleIds.includes(module.id)}
                onClick={() => onModuleClick(module.id)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
