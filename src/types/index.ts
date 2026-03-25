/** A skill entry in the registry index */
export interface SkillEntry {
  /** Unique identifier: @scope/name or just name */
  name: string;
  /** Short description (from SKILL.md frontmatter) */
  description: string;
  /** Source repository URL */
  source: string;
  /** Path within the source repo (e.g., "skills/tdd") */
  path: string;
  /** Compatible agents */
  agents: AgentName[];
  /** Tags for search */
  tags: string[];
  /** Author or org */
  author: string;
  /** Version (semver or "latest") */
  version: string;
}

export type AgentName =
  | "claude-code"
  | "cursor"
  | "copilot"
  | "codex"
  | "opencode"
  | "goose"
  | "amp"
  | "kiro";

/** A starter pack — curated collection of skills */
export interface StarterPack {
  name: string;
  description: string;
  author: string;
  skills: string[];
  tags: string[];
}

/** Registry index structure */
export interface RegistryIndex {
  version: number;
  updated: string;
  skills: SkillEntry[];
  packs: StarterPack[];
}

/** Local config stored at ~/.skillkit/config.json */
export interface SkillkitConfig {
  defaultAgent: AgentName;
  installedSkills: InstalledSkill[];
}

export interface InstalledSkill {
  name: string;
  version: string;
  agent: AgentName;
  installedAt: string;
  path: string;
}
