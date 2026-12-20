import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadStats } from "./github/collect.mjs";
import { collectAllTiles } from "./cards/index.mjs";
import { renderCardSvg } from "./render/svg.mjs";
import { THEMES } from "./render/theme.mjs";
import { buildReadme } from "./readme.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const profileDir = path.resolve(__dirname, "..");
const rootDir = path.resolve(profileDir, "..");
const dataDir = path.join(profileDir, "data");
const outDir = path.join(profileDir, "dist", "cards");

const args = process.argv.slice(2);
const offline = args.includes("--offline");
const onlyArg = args.find((a) => a.startsWith("--only="));
const onlyPrefix = onlyArg ? onlyArg.slice("--only=".length) : "";

const main = async () => {
  const profile = JSON.parse(await fs.readFile(path.join(dataDir, "profile.json"), "utf8"));
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN || "";
  const stats = await loadStats({ dataDir, handle: profile.handle, offline, token });

  const projectCount = (profile.catalog || []).reduce(
    (acc, group) => acc + (group.projects || []).length,
    0
  );

  const ctx = { profile, stats, projectCount };
  const tiles = collectAllTiles(ctx);
  await fs.mkdir(outDir, { recursive: true });

  const written = new Set();
  for (const tile of tiles) {
    if (onlyPrefix && !tile.key.startsWith(onlyPrefix)) continue;

    if (tile.loud) {
      const drawn = tile.draw(THEMES.dark);
      const svg = renderCardSvg({ id: tile.key, ...drawn });
      const file = `${tile.key}.svg`;
      await fs.writeFile(path.join(outDir, file), svg, "utf8");
      written.add(file);
    } else {
      for (const mode of ["light", "dark"]) {
        const drawn = tile.draw(THEMES[mode]);
        const svg = renderCardSvg({ id: `${tile.key}-${mode}`, ...drawn });
        const file = `${tile.key}-${mode}.svg`;
        await fs.writeFile(path.join(outDir, file), svg, "utf8");
        written.add(file);
      }
    }
  }

  // Delete stale generated SVGs only during full rebuild
  if (!onlyPrefix) {
    const existing = await fs.readdir(outDir);
    for (const file of existing) {
      if (file.endsWith(".svg") && !written.has(file)) {
        await fs.unlink(path.join(outDir, file));
      }
    }
    await buildReadme({ rootDir, profile, tiles });
    console.log(`Generated ${written.size} animated SVG cards and updated README.md (${projectCount} cataloged projects).`);
  } else {
    console.log(`Regenerated ${written.size} card(s) matching prefix "${onlyPrefix}".`);
  }
};

main().catch((err) => {
  console.error("Profile build failed:", err);
  process.exit(1);
});
