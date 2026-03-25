import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname } from "node:path";
import { SKILLKIT_CONFIG, DEFAULT_AGENT } from "./constants.js";
import type { SkillkitConfig } from "../types/index.js";

export async function loadConfig(): Promise<SkillkitConfig> {
  if (existsSync(SKILLKIT_CONFIG)) {
    const raw = await readFile(SKILLKIT_CONFIG, "utf-8");
    return JSON.parse(raw) as SkillkitConfig;
  }
  return { defaultAgent: DEFAULT_AGENT, installedSkills: [] };
}

export async function saveConfig(config: SkillkitConfig): Promise<void> {
  await mkdir(dirname(SKILLKIT_CONFIG), { recursive: true });
  await writeFile(SKILLKIT_CONFIG, JSON.stringify(config, null, 2));
}
