import type { SignalPathNodeId } from "@/lib/autosar/types";

const iconClass = "h-4 w-4 shrink-0 text-[var(--autosar-accent)]";

export function LayerIcon({ nodeId }: { nodeId: SignalPathNodeId }) {
  switch (nodeId) {
    case "swc1":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 9h8M8 12h6M8 15h4" />
        </svg>
      );
    case "rte":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M4 12h6l2-3 2 3h6" />
          <path d="M4 12v4h16v-4" />
        </svg>
      );
    case "bsw-services":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      );
    case "ecu-abstraction":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M12 4v16M4 12h16" opacity="0.4" />
          <rect x="6" y="6" width="12" height="12" rx="1" />
        </svg>
      );
    case "mcal":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="5" y="5" width="14" height="14" rx="1" />
          <path d="M9 9h6v6H9z" />
        </svg>
      );
    case "microcontroller":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="7" y="7" width="10" height="10" rx="1" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
        </svg>
      );
    case "cabin-lamp":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M12 3v2M8 5h8a2 2 0 012 2v6a4 4 0 01-4 4H10a4 4 0 01-4-4V7a2 2 0 012-2z" />
          <path d="M9 21h6" />
        </svg>
      );
    default:
      return null;
  }
}
