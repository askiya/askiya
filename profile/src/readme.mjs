import fs from "node:fs/promises";
import path from "node:path";

const WIDTH_BY_SLOT = {
  hero: "100%",
  stats: "50%",
  languages: "100%",
  "story-row": "50%",
  now: "100%",
  "h-projects": "100%",
  projects: "33.33%",
  "h-shipped": "100%",
  shipped: "50%",
  "showcase-3d": "100%",
  stack: "100%",
  "h-connect": "100%",
  socials: "25%",
  footer: "100%",
  cta: "33.33%",
};

const escAttr = (str = "") =>
  String(str).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const renderTileImg = (tile) => {
  const width = WIDTH_BY_SLOT[tile.slot] || "100%";
  const alt = escAttr(tile.alt || tile.key);
  const inner = tile.loud
    ? `<img src="profile/dist/cards/${tile.key}.svg" width="${width}" alt="${alt}">`
    : `<picture><source media="(prefers-color-scheme: dark)" srcset="profile/dist/cards/${tile.key}-dark.svg"><img src="profile/dist/cards/${tile.key}-light.svg" width="${width}" alt="${alt}"></picture>`;
  return tile.href ? `<a href="${escAttr(tile.href)}">${inner}</a>` : inner;
};

const renderCatalogTables = (profile) => {
  const sections = (profile.catalog || []).map((group) => {
    const rows = (group.projects || []).map((p) => {
      const link = p.url ? `[${p.name}](${p.url})` : `**${p.name}**`;
      return `| ${link} | \`${p.stack}\` | ${p.type} | ${p.summary} |`;
    });
    return [
      `#### ${group.cluster} (${group.projects.length})`,
      "",
      "| Project | Stack | Status | Description |",
      "| :--- | :--- | :--- | :--- |",
      ...rows,
      "",
    ].join("\n");
  });
  return sections.join("\n").trim();
};

const renderMissionList = (profile) =>
  (profile.mission || []).map((m) => `- ${m}`).join("\n");

export const buildReadme = async ({ rootDir, profile, tiles }) => {
  const templatePath = path.join(rootDir, "profile", "templates", "README.md");
  let template = await fs.readFile(templatePath, "utf8");

  const bySlot = new Map();
  for (const tile of tiles) {
    if (!bySlot.has(tile.slot)) bySlot.set(tile.slot, []);
    bySlot.get(tile.slot).push(tile);
  }

  template = template.replaceAll("{{handle}}", profile.handle);
  template = template.replaceAll("{{name}}", profile.name);
  template = template.replaceAll("{{vision}}", profile.vision);
  template = template.replaceAll("{{projectCount}}", String(
    (profile.catalog || []).reduce((acc, c) => acc + (c.projects || []).length, 0)
  ));
  template = template.replace("<!-- catalog: table -->", renderCatalogTables(profile));
  template = template.replace("<!-- mission: list -->", renderMissionList(profile));

  const usedSlots = new Set();
  template = template.replace(/<!--\s*tiles:\s*([a-z0-9-]+)\s*-->/g, (_, slot) => {
    usedSlots.add(slot);
    const items = bySlot.get(slot) || [];
    return items.map(renderTileImg).join("");
  });

  // Guard: fail build if a card slot was registered but never placed in the template
  const unplaced = [...bySlot.keys()].filter((slot) => !usedSlots.has(slot));
  if (unplaced.length > 0) {
    throw new Error(`Unplaced card slot(s) in templates/README.md: ${unplaced.join(", ")}`);
  }

  const outPath = path.join(rootDir, "README.md");
  await fs.writeFile(outPath, template, "utf8");
  return outPath;
};
