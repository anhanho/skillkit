import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { loadRegistry } from "../lib/registry.js";
import { resolveAgentPath } from "../lib/agents.js";
import { loadConfig, saveConfig } from "../lib/config.js";
import { downloadSkill } from "../lib/download.js";
import type { AgentName } from "../types/index.js";

export async function install(args: string[]): Promise<void> {
  const isLocal = args.includes("--local");
  const agentFlag = args.indexOf("--agent");
  const agentName: AgentName | undefined =
    agentFlag !== -1 ? (args[agentFlag + 1] as AgentName) : undefined;

  const skillName = args.find(
    (a) => !a.startsWith("--") && (agentFlag === -1 || a !== args[agentFlag + 1])
  );

  if (!skillName) {
    console.error("Usage: skillkit install <skill-name> [--agent <name>] [--local]");
    process.exit(1);
  }

  const registry = await loadRegistry();
  const skill = registry.skills.find((s) => s.name === skillName);

  if (!skill) {
    console.error(`Skill "${skillName}" not found in registry.`);
    console.error(`Run "skillkit search ${skillName}" to find similar skills.`);
    process.exit(1);
  }

  const config = await loadConfig();
  const agent = agentName ?? config.defaultAgent;
  const installDir = resolveAgentPath(agent, isLocal);

  console.log(`Installing ${skill.name} for ${agent}...`);

  const skillDir = join(installDir, skill.name.replace(/^@[^/]+\//, ""));
  await mkdir(skillDir, { recursive: true });
  await downloadSkill(skill, skillDir);

  config.installedSkills.push({
    name: skill.name,
    version: skill.version,
    agent,
    installedAt: new Date().toISOString(),
    path: skillDir,
  });
  await saveConfig(config);

  console.log(`✓ Installed ${skill.name} → ${skillDir}`);
}
