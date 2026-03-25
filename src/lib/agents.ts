import { join } from "node:path";
import { AGENT_PATHS, DEFAULT_AGENT } from "./constants.js";
import type { AgentName } from "../types/index.js";

export function resolveAgentPath(agent: AgentName, local: boolean): string {
  const paths = AGENT_PATHS[agent];
  if (!paths) {
    throw new Error(
      `Unknown agent: ${agent}. Supported: ${Object.keys(AGENT_PATHS).join(", ")}`
    );
  }
  return local ? join(process.cwd(), paths.local) : paths.global;
}

export function detectAgent(): AgentName {
  return DEFAULT_AGENT;
}
