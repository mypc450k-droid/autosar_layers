import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--autosar-bg)] text-[var(--autosar-text)]">
      <main className="mx-auto flex flex-1 w-full max-w-3xl flex-col items-center justify-center px-6 py-16 text-center">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--autosar-muted)]">
          Interactive Learning Platform
        </p>
        <h1 className="mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          AUTOSAR Layers
        </h1>
        <p className="mb-10 max-w-lg text-base leading-relaxed text-[var(--autosar-muted)]">
          Don&apos;t memorize AUTOSAR. Watch it run. Explore a fictional software
          component as signals travel from application logic through RTE, BSW,
          and hardware.
        </p>
        <Link
          href="/learn/autosar"
          className="rounded-md bg-[var(--autosar-accent)] px-8 py-3 font-mono text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Open AUTOSAR Visual Lab
        </Link>
      </main>
    </div>
  );
}
