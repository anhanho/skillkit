import { loadConfig } from "../lib/config.js";

export async function list(_args: string[]): Promise<void> {
  const config = await loadConfig();
  const skills = config.installedSkills;

  if (skills.length === 0) {
    console.log("No skills installed.");
    console.log('Run "skillkit search <query>" to find skills.');
    return;
  }

  console.log(`${skills.length} skill(s) installed:\n`);
  for (const skill of skills) {
    console.log(`  ${skill.name} (${skill.version})`);
    console.log(`    agent: ${skill.agent}  path: ${skill.path}`);
    console.log();
  }
}
