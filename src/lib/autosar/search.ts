import { searchApplicationConcepts } from "./application-layer-data";
import { searchRteConcepts } from "./rte-layer-data";
import { searchModules } from "./modules";
import type { UnifiedSearchResult } from "./types";

export function unifiedSearch(query: string): UnifiedSearchResult[] {
  const q = query.trim();
  if (!q) return [];

  const moduleResults = searchModules(q).map((r) => ({
    kind: "module" as const,
    label: r.module.name,
    moduleId: r.moduleId,
    layerId: r.layerId,
  }));

  const appResults = searchApplicationConcepts(q).map((entry) => ({
    kind: "application" as const,
    label: entry.label,
    topicId: entry.topicId,
  }));

  const rteResults = searchRteConcepts(q).map((entry) => ({
    kind: "rte" as const,
    label: entry.label,
    topicId: entry.topicId,
  }));

  const seen = new Set<string>();
  const combined: UnifiedSearchResult[] = [];

  for (const item of [...appResults, ...rteResults, ...moduleResults]) {
    const key = `${item.kind}-${item.label}`;
    if (seen.has(key)) continue;
    seen.add(key);
    combined.push(item);
  }

  return combined.slice(0, 12);
}
