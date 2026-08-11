import Link from "next/link";

export function LabHeader() {
  return (
    <header className="border-b border-[var(--autosar-border)] bg-[color-mix(in_srgb,var(--autosar-surface)_90%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h1 className="font-mono text-sm font-semibold tracking-[0.15em] text-[var(--autosar-text)] sm:text-base">
              AUTOSAR VISUAL LAB
            </h1>
            <span className="hidden font-mono text-[10px] text-[var(--autosar-muted)] sm:inline">
              |
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
              CLASSIC PLATFORM
            </span>
          </div>
          <p className="mt-0.5 font-mono text-[11px] text-[var(--autosar-muted)]">
            Watch AUTOSAR software come alive.
          </p>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden text-right sm:block">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
              Module
            </p>
            <p className="font-mono text-xs text-[var(--autosar-accent)]">
              SWC1 / FOUNDATION
            </p>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-widest neon-status-online">
            SYSTEM ONLINE
          </div>
          <Link
            href="/"
            className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)] transition-colors hover:text-[var(--autosar-accent)]"
          >
            Home
          </Link>
        </div>
      </div>
    </header>
  );
}
