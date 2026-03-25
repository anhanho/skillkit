import { loadRegistry } from "../lib/registry.js";
import { install } from "./install.js";

export async function pack(args: string[]): Promise<void> {
  const subcommand = args[0];

  switch (subcommand) {
    case "use":
      await usePack(args.slice(1));
      break;
    case "list":
      await listPacks();
      break;
    case "create":
      await createPack(args.slice(1));
      break;
    default:
      console.error("Usage: skillkit pack <use|list|create> [args]");
      process.exit(1);
  }
}

async function usePack(args: string[]): Promise<void> {
  const packName = args[0];
  if (!packName) {
    console.error("Usage: skillkit pack use <pack-name>");
    process.exit(1);
  }

  const registry = await loadRegistry();
  const foundPack = registry.packs.find((p) => p.name === packName);

  if (!foundPack) {
    console.error(`Pack "${packName}" not found.`);
    console.error('Run "skillkit pack list" to see available packs.');
    process.exit(1);
  }

  console.log(`Installing pack "${foundPack.name}": ${foundPack.description}\n`);

  for (const skillName of foundPack.skills) {
    await install([skillName]);
  }

  console.log(`\n✓ Pack "${foundPack.name}" installed (${foundPack.skills.length} skills)`);
}

async function listPacks(): Promise<void> {
  const registry = await loadRegistry();

  if (registry.packs.length === 0) {
    console.log("No starter packs available.");
    return;
  }

  console.log(`${registry.packs.length} starter pack(s):\n`);
  for (const p of registry.packs) {
    console.log(`  ${p.name}`);
    console.log(`    ${p.description}`);
    console.log(`    skills: ${p.skills.join(", ")}`);
    console.log();
  }
}

async function createPack(_args: string[]): Promise<void> {
  console.log("Pack creation coming in v0.2.0");
}
