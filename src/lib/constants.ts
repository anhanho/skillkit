import { homedir } from "node:os";
import { join } from "node:path";

export const VERSION = "0.1.0";

export const REGISTRY_URL =
  "https://raw.githubusercontent.com/skillkit-dev/registry/main/index.json";

/** Agent-specific skill install paths */
export const AGENT_PATHS: Record<string, { global: string; local: string }> = {
  "claude-code": {
    global: join(homedir(), ".claude", "skills"),
    local: ".claude/skills",
  },
  cursor: {
    global: join(homedir(), ".cursor", "skills"),
    local: ".cursor/skills",
  },
  copilot: {
    global: join(homedir(), ".github", "skills"),
    local: ".github/skills",
  },
  codex: {
    global: join(homedir(), ".codex", "skills"),
    local: ".codex/skills",
  },
  opencode: {
    global: join(homedir(), ".opencode", "skills"),
    local: ".opencode/skills",
  },
};

export const DEFAULT_AGENT = "claude-code";

export const SKILLKIT_DIR = join(homedir(), ".skillkit");
export const SKILLKIT_CACHE = join(SKILLKIT_DIR, "cache");
export const SKILLKIT_CONFIG = join(SKILLKIT_DIR, "config.json");
