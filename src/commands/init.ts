import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { loadRegistry } from "../lib/registry.js";

export async function init(_args: string[]): Promise<void> {
  const cwd = process.cwd();
  console.log(`Scanning ${cwd}...\n`);

  const signals = await detectProjectSignals(cwd);
  const registry = await loadRegistry();

  const recommendations = registry.skills.filter((skill) =>
    skill.tags.some((tag) => signals.includes(tag))
  );

  if (recommendations.length === 0) {
    console.log("No matching skills found for this project.");
    return;
  }

  console.log("Recommended skills for this project:\n");
  for (const skill of recommendations) {
    console.log(`  ${skill.name}`);
    console.log(`    ${skill.description}`);
    console.log();
  }

  console.log(`Install all with: skillkit install ${recommendations.map((s) => s.name).join(" ")}`);
}

async function detectProjectSignals(dir: string): Promise<string[]> {
  const signals: string[] = [];

  const pkgPath = join(dir, "package.json");
  if (existsSync(pkgPath)) {
    const raw = await readFile(pkgPath, "utf-8");
    const pkg = JSON.parse(raw) as Record<string, unknown>;
    const deps = {
      ...(pkg.dependencies as Record<string, string> | undefined),
      ...(pkg.devDependencies as Record<string, string> | undefined),
    };

    if (deps.react) signals.push("react");
    if (deps.next) signals.push("nextjs", "react");
    if (deps.vue) signals.push("vue");
    if (deps.svelte) signals.push("svelte");
    if (deps.typescript) signals.push("typescript");
    if (deps.vitest || deps.jest) signals.push("testing");
    if (deps.tailwindcss) signals.push("tailwind");
    if (deps.prisma || deps["@prisma/client"]) signals.push("prisma", "database");
    if (deps.drizzle) signals.push("drizzle", "database");
    if (deps.stripe) signals.push("stripe", "billing");
    signals.push("javascript");
  }

  if (existsSync(join(dir, "requirements.txt")) || existsSync(join(dir, "pyproject.toml"))) {
    signals.push("python");
  }

  if (existsSync(join(dir, "Cargo.toml"))) {
    signals.push("rust");
  }

  if (existsSync(join(dir, "go.mod"))) {
    signals.push("go");
  }

  return [...new Set(signals)];
}
