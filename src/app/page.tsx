import Link from "next/link";

export default function Home() {
  return (
    <div className="neon-lab">
      <div className="neon-lab-bg" aria-hidden="true" />
      <div className="neon-lab-grid" aria-hidden="true" />

      <main className="neon-lab-content relative flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--autosar-muted)]">
          Interactive Learning Platform
        </p>
        <h1 className="mb-2 font-mono text-3xl font-semibold tracking-tight text-[var(--autosar-text)] sm:text-4xl">
          AUTOSAR Layers
        </h1>
        <p className="mb-2 font-mono text-[11px] text-[var(--autosar-accent)]">
          Watch AUTOSAR software come alive.
        </p>
        <p className="mb-10 max-w-lg text-sm leading-relaxed text-[var(--autosar-muted)]">
          Don&apos;t memorize AUTOSAR. Watch it run. Explore a fictional software
          component as signals travel from application logic through RTE, BSW,
          and hardware.
        </p>
        <Link
          href="/learn/autosar"
          className="neon-btn-run rounded-md px-8 py-3 font-mono text-sm font-semibold tracking-wide"
        >
          Open AUTOSAR Visual Lab
        </Link>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-widest neon-status-online">
          SYSTEM ONLINE
        </p>
      </main>
    </div>
  );
}
