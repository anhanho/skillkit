import { loadRegistry } from "../lib/registry.js";
import type { SkillEntry } from "../types/index.js";

export async function search(args: string[]): Promise<void> {
  const query = args.join(" ").toLowerCase();

  if (!query) {
    console.error("Usage: skillkit search <query>");
    process.exit(1);
  }

  const registry = await loadRegistry();
  const results = registry.skills.filter(
    (skill) =>
      skill.name.toLowerCase().includes(query) ||
      skill.description.toLowerCase().includes(query) ||
      skill.tags.some((tag) => tag.toLowerCase().includes(query))
  );

  if (results.length === 0) {
    console.log(`No skills found for "${query}"`);
    return;
  }

  console.log(`Found ${results.length} skill(s):\n`);
  for (const skill of results) {
    printSkill(skill);
  }
}

function printSkill(skill: SkillEntry): void {
  const agents = skill.agents.join(", ");
  console.log(`  ${skill.name}`);
  console.log(`    ${skill.description}`);
  console.log(`    agents: ${agents}  tags: ${skill.tags.join(", ")}`);
  console.log();
}
