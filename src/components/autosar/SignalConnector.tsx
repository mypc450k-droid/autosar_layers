interface SignalConnectorProps {
  isCompleted: boolean;
  isActive: boolean;
  isTraveling: boolean;
}

export function SignalConnector({
  isCompleted,
  isActive,
  isTraveling,
}: SignalConnectorProps) {
  const lineClass = [
    "signal-connector-line",
    isCompleted ? "completed" : "",
    isActive && !isCompleted ? "active" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex flex-col items-center py-1" aria-hidden="true">
      <div className={lineClass}>
        {isTraveling && <span className="signal-connector-dot" />}
      </div>
    </div>
  );
}
