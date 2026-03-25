import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { SkillEntry } from "../types/index.js";

export async function downloadSkill(
  skill: SkillEntry,
  destDir: string
): Promise<void> {
  const skillMdUrl = buildRawUrl(skill.source, skill.path, "SKILL.md");
  const res = await fetch(skillMdUrl);

  if (!res.ok) {
    throw new Error(
      `Failed to download ${skill.name}: ${res.status} ${res.statusText}`
    );
  }

  const content = await res.text();
  await writeFile(join(destDir, "SKILL.md"), content);
}

function buildRawUrl(repoUrl: string, path: string, file: string): string {
  const match = repoUrl.match(/github\.com\/([^/]+)\/([^/]+)/);
  if (!match) throw new Error(`Unsupported source URL: ${repoUrl}`);
  const [, owner, repo] = match;
  const cleanPath = path.replace(/^\/|\/$/g, "");
  return `https://raw.githubusercontent.com/${owner}/${repo}/main/${cleanPath}/${file}`;
}
