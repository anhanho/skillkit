import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { SKILLKIT_CACHE, REGISTRY_URL } from "./constants.js";
import type { RegistryIndex } from "../types/index.js";

const CACHE_TTL_MS = 1000 * 60 * 60; // 1 hour

export async function loadRegistry(): Promise<RegistryIndex> {
  const cachePath = join(SKILLKIT_CACHE, "registry.json");

  if (existsSync(cachePath)) {
    const stat = await import("node:fs").then((fs) =>
      fs.statSync(cachePath)
    );
    const age = Date.now() - stat.mtimeMs;
    if (age < CACHE_TTL_MS) {
      const raw = await readFile(cachePath, "utf-8");
      return JSON.parse(raw) as RegistryIndex;
    }
  }

  try {
    const res = await fetch(REGISTRY_URL);
    if (!res.ok) throw new Error(`Registry fetch failed: ${res.status}`);
    const data = (await res.json()) as RegistryIndex;

    await mkdir(SKILLKIT_CACHE, { recursive: true });
    await writeFile(cachePath, JSON.stringify(data, null, 2));
    return data;
  } catch {
    if (existsSync(cachePath)) {
      const raw = await readFile(cachePath, "utf-8");
      return JSON.parse(raw) as RegistryIndex;
    }

    return { version: 1, updated: new Date().toISOString(), skills: [], packs: [] };
  }
}
