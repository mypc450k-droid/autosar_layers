import type { LampValue } from "@/lib/autosar/types";

export function Swc1LogicDiagram({ lampRequest }: { lampRequest: LampValue }) {
  return (
    <div className="autosar-panel rounded-lg p-4">
      <h4 className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-warning)]">
        Educational SWC1 Logic
      </h4>
      <pre className="font-mono text-[10px] leading-relaxed text-[var(--autosar-muted)]">
        LampRequest = {lampRequest}
        {"\n"}     │
        {"\n"}     ▼
        {"\n"}┌───────────────────────┐
        {"\n"}│ SWC1_Main             │
        {"\n"}│                       │
        {"\n"}│ Request == ON ?       │
        {"\n"}│                       │
        {"\n"}│ YES → LampCommand ON  │
        {"\n"}│ NO  → LampCommand OFF │
        {"\n"}└───────────────────────┘
        {"\n"}     │
        {"\n"}     ▼
        {"\n"}LampCommand
      </pre>
    </div>
  );
}
