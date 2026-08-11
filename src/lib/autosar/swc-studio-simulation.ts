import type {
  LampValue,
  RunnableExecutionState,
  StudioSignalLocation,
  StudioTraceStep,
} from "./types";

const TIME_SCALE = 4;

export const STUDIO_EXECUTION_STEPS: StudioTraceStep[] = [
  {
    delayMs: 0,
    location: "driver",
    executionState: "triggered",
    trace: { time: "00.000", message: "DriverRequest changed → ON" },
  },
  {
    delayMs: 100,
    location: "r-port",
    executionState: "triggered",
    trace: { time: "00.100", message: "R-Port received LampRequest" },
  },
  {
    delayMs: 200,
    location: "swc1_main",
    executionState: "running",
    trace: { time: "00.200", message: "SWC1_Main triggered" },
  },
  {
    delayMs: 300,
    location: "swc1_main",
    executionState: "running",
    trace: { time: "00.300", message: "Runnable execution started" },
  },
  {
    delayMs: 400,
    location: "swc1_main",
    executionState: "running",
    trace: { time: "00.400", message: "Application logic evaluated" },
  },
  {
    delayMs: 500,
    location: "p-port",
    executionState: "output_generated",
    trace: { time: "00.500", message: "LampCommand generated → ON" },
    lampCommand: "ON",
  },
  {
    delayMs: 600,
    location: "p-port",
    executionState: "output_generated",
    trace: { time: "00.600", message: "P-Port produced LampCommand" },
  },
  {
    delayMs: 700,
    location: "rte",
    executionState: "completed",
    trace: { time: "00.700", message: "RTE communication started" },
  },
];

export function computeLampCommand(lampRequest: LampValue): LampValue {
  return lampRequest === "ON" ? "ON" : "OFF";
}

export function getStudioStepsForRequest(
  lampRequest: LampValue
): StudioTraceStep[] {
  const command = computeLampCommand(lampRequest);
  return STUDIO_EXECUTION_STEPS.map((step) => {
    if (step.lampCommand !== undefined) {
      return { ...step, lampCommand: command };
    }
    if (step.trace.message.includes("DriverRequest changed")) {
      return {
        ...step,
        trace: {
          ...step.trace,
          message: `DriverRequest changed → ${lampRequest}`,
        },
      };
    }
    if (step.trace.message.includes("LampCommand generated")) {
      return {
        ...step,
        trace: {
          ...step.trace,
          message: `LampCommand generated → ${command}`,
        },
        lampCommand: command,
      };
    }
    return step;
  });
}

export function getSignalLocationLabel(location: StudioSignalLocation): string {
  const labels: Record<string, string> = {
    driver: "Driver",
    "r-port": "R-Port",
    interface: "AUTOSAR Interface",
    swc1: "SWC1",
    swc1_main: "SWC1_Main",
    "p-port": "P-Port",
    rte: "RTE",
  };
  return location ? labels[location] ?? location : "—";
}

export function getExecutionStateLabel(state: RunnableExecutionState): string {
  const labels: Record<RunnableExecutionState, string> = {
    idle: "IDLE",
    triggered: "TRIGGERED",
    running: "RUNNING",
    output_generated: "OUTPUT GENERATED",
    completed: "COMPLETED",
  };
  return labels[state];
}

export const STUDIO_TIME_SCALE = TIME_SCALE;
