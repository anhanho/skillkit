import { search } from "./commands/search.js";
import { install } from "./commands/install.js";
import { list } from "./commands/list.js";
import { init } from "./commands/init.js";
import { pack } from "./commands/pack.js";
import { VERSION } from "./lib/constants.js";

const HELP = `
skillkit v${VERSION} — The package manager for AI agent skills

Usage:
  skillkit <command> [options]
  sk <command> [options]

Commands:
  search <query>       Search skills across the registry
  install <name>       Install a skill to your agent
  list                 Show installed skills
  init                 Scan repo and recommend skills
  pack use <name>      Install a curated starter pack
  pack list            Show available starter packs
  pack create <name>   Bundle installed skills into a pack

Options:
  --agent <name>       Target agent (claude-code, cursor, copilot, codex)
  --global             Install to user-level (default)
  --local              Install to project-level
  -h, --help           Show this help
  -v, --version        Show version

Examples:
  sk search "react testing"
  sk install @antigravity/tdd
  sk init
  sk pack use "solo-founder"
`;

async function main(): Promise<void> {
  const args = process.argv.slice(2);

  if (args.length === 0 || args.includes("-h") || args.includes("--help")) {
    console.log(HELP);
    return;
  }

  if (args.includes("-v") || args.includes("--version")) {
    console.log(`skillkit v${VERSION}`);
    return;
  }

  const command = args[0];
  const rest = args.slice(1);

  switch (command) {
    case "search":
      await search(rest);
      break;
    case "install":
      await install(rest);
      break;
    case "list":
      await list(rest);
      break;
    case "init":
      await init(rest);
      break;
    case "pack":
      await pack(rest);
      break;
    default:
      console.error(`Unknown command: ${command}`);
      console.log(HELP);
      process.exit(1);
  }
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
