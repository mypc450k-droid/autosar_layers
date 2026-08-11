import type { AutosarNode } from "@/lib/autosar/types";
import { LayerIcon } from "./LayerIcon";

interface InfoPanelProps {
  node: AutosarNode;
  onClose: () => void;
}

export function InfoPanel({ node, onClose }: InfoPanelProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${node.name} information`}
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close panel backdrop"
      />
      <div
        className="panel-enter relative z-10 w-full max-w-md autosar-panel autosar-panel-glow rounded-lg border-[var(--autosar-signal)]/30 shadow-[0_0_40px_rgba(0,212,255,0.12)] max-h-[85vh] overflow-hidden"
      >
        <div className="flex items-center justify-between border-b border-[var(--autosar-border)] px-4 py-3">
          <div className="flex items-center gap-3">
            <LayerIcon nodeId={node.id} />
            <div>
              <h3 className="font-mono text-sm font-semibold text-[var(--autosar-text)]">
                {node.name}
              </h3>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
                {node.layerLabel}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-[var(--autosar-border)] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)] transition-colors hover:border-[var(--autosar-signal)] hover:text-[var(--autosar-text)]"
            aria-label="Close panel"
          >
            Close
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto p-4 text-sm leading-relaxed max-h-[calc(85vh-4rem)]">
          {!node.whatIsIt && (
            <section>
              <h4 className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-accent)]">
                Overview
              </h4>
              <p className="text-[var(--autosar-muted)]">{node.simpleExplanation}</p>
            </section>
          )}

          {node.whatIsIt && (
            <section>
              <h4 className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-accent)]">
                What is it?
              </h4>
              <p className="text-[var(--autosar-muted)]">{node.whatIsIt}</p>
            </section>
          )}

          {node.whyHere && (
            <section>
              <h4 className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-violet)]">
                Why it exists
              </h4>
              <p className="text-[var(--autosar-muted)]">{node.whyHere}</p>
            </section>
          )}

          {node.whatDoesItDo && (
            <section>
              <h4 className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-accent)]">
                In this example
              </h4>
              <p className="text-[var(--autosar-muted)]">{node.whatDoesItDo}</p>
            </section>
          )}

          {node.detailLines && (
            <section>
              <pre className="rounded-md border border-[var(--autosar-border-dim)] bg-[var(--autosar-panel-elevated)] p-3 font-mono text-xs leading-relaxed text-[var(--autosar-signal)]">
                {node.detailLines.join("\n")}
              </pre>
            </section>
          )}

          {node.inputs && (
            <section>
              <h4 className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
                Input
              </h4>
              <ul className="font-mono text-xs text-[var(--autosar-accent)]">
                {node.inputs.map((input) => (
                  <li key={input}>{input}</li>
                ))}
              </ul>
            </section>
          )}

          {node.outputs && (
            <section>
              <h4 className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
                Output
              </h4>
              <ul className="font-mono text-xs text-[var(--autosar-accent)]">
                {node.outputs.map((output) => (
                  <li key={output}>{output}</li>
                ))}
              </ul>
            </section>
          )}

          {node.children && !node.detailLines && (
            <section>
              <ul className="font-mono text-xs text-[var(--autosar-muted)]">
                {node.children.map((child) => (
                  <li key={child}>{child}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
