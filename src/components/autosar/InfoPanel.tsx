import type { AutosarNode } from "@/lib/autosar/types";

interface InfoPanelProps {
  node: AutosarNode;
  onClose: () => void;
}

export function InfoPanel({ node, onClose }: InfoPanelProps) {
  return (
    <div
      className="autosar-panel absolute right-0 top-0 z-20 h-full w-full max-w-sm border-l border-[var(--autosar-border)] bg-[var(--autosar-panel)] shadow-xl"
      role="dialog"
      aria-label={`${node.name} information`}
    >
      <div className="flex items-center justify-between border-b border-[var(--autosar-border)] px-4 py-3">
        <h3 className="font-mono text-sm font-semibold tracking-wide text-[var(--autosar-accent)]">
          {node.name}
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="rounded px-2 py-1 text-xs text-[var(--autosar-muted)] hover:bg-[var(--autosar-surface)] hover:text-[var(--autosar-text)]"
          aria-label="Close panel"
        >
          Close
        </button>
      </div>

      <div className="space-y-4 overflow-y-auto p-4 text-sm leading-relaxed">
        {node.whatIsIt && (
          <section>
            <h4 className="mb-1 font-semibold text-[var(--autosar-text)]">
              What is it?
            </h4>
            <p className="text-[var(--autosar-muted)]">{node.whatIsIt}</p>
          </section>
        )}

        {node.whyHere && (
          <section>
            <h4 className="mb-1 font-semibold text-[var(--autosar-text)]">
              Why is it here?
            </h4>
            <p className="text-[var(--autosar-muted)]">{node.whyHere}</p>
          </section>
        )}

        {node.whatDoesItDo && (
          <section>
            <h4 className="mb-1 font-semibold text-[var(--autosar-text)]">
              What does it do in our example?
            </h4>
            <p className="text-[var(--autosar-muted)]">{node.whatDoesItDo}</p>
          </section>
        )}

        {!node.whatIsIt && (
          <section>
            <p className="text-[var(--autosar-muted)]">{node.simpleExplanation}</p>
          </section>
        )}

        {node.detailLines && (
          <section>
            <pre className="rounded-md bg-[var(--autosar-surface)] p-3 font-mono text-xs leading-relaxed text-[var(--autosar-text)]">
              {node.detailLines.join("\n")}
            </pre>
          </section>
        )}

        {node.inputs && (
          <section>
            <h4 className="mb-1 font-semibold text-[var(--autosar-text)]">Input</h4>
            <ul className="font-mono text-xs text-[var(--autosar-accent)]">
              {node.inputs.map((input) => (
                <li key={input}>{input}</li>
              ))}
            </ul>
          </section>
        )}

        {node.outputs && (
          <section>
            <h4 className="mb-1 font-semibold text-[var(--autosar-text)]">Output</h4>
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
  );
}
