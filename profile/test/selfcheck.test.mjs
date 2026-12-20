import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const profileDir = path.resolve(__dirname, "..");
const rootDir = path.resolve(profileDir, "..");
const cardsDir = path.join(profileDir, "dist", "cards");

test("profile.json and stats.json exist and are valid", async () => {
  const profile = JSON.parse(await fs.readFile(path.join(profileDir, "data", "profile.json"), "utf8"));
  const stats = JSON.parse(await fs.readFile(path.join(profileDir, "data", "stats.json"), "utf8"));

  assert.equal(profile.handle, "askiya");
  assert.ok(Array.isArray(profile.featured_projects) && profile.featured_projects.length >= 6);
  assert.ok(Array.isArray(profile.catalog) && profile.catalog.length >= 4);
  const totalCatalog = profile.catalog.reduce((acc, c) => acc + c.projects.length, 0);
  assert.ok(totalCatalog >= 30, `Expected >=30 cataloged projects, found ${totalCatalog}`);
  assert.ok(stats.totalContributionsAllTime >= 0);
  assert.ok(Array.isArray(stats.days) && stats.days.length > 0);
});

test("all generated SVG cards pass strict security, size, and squircle rules", async () => {
  const files = (await fs.readdir(cardsDir)).filter((f) => f.endsWith(".svg"));
  assert.ok(files.length >= 25, `Expected >=25 SVG cards, found ${files.length}`);

  for (const file of files) {
    const content = await fs.readFile(path.join(cardsDir, file), "utf8");
    const byteSize = Buffer.byteLength(content, "utf8");

    assert.ok(byteSize <= 150 * 1024, `${file} exceeds 150KB (${byteSize} bytes)`);
    assert.match(content, /<title>[^<]+<\/title>/, `${file} missing <title>`);
    assert.doesNotMatch(content, /<script\b/i, `${file} must not contain <script>`);
    assert.doesNotMatch(content, /<foreignObject\b/i, `${file} must not contain <foreignObject>`);
    assert.doesNotMatch(content, /<image\b(?![^>]*href="data:image\/(?:png|webp);base64,)/i, `${file} may only embed local base64 PNG/WebP images`);
    assert.doesNotMatch(content, /<rect\b[^>]*\brx="/i, `${file} must use squircle paths, not <rect rx=>`);
    assert.doesNotMatch(content, /https?:\/\/(?!www\.w3\.org\/2000\/svg)/i, `${file} must not embed external URLs`);
    assert.match(content, /prefers-reduced-motion:\s*reduce/, `${file} missing reduced-motion guard`);
    const openSvg = (content.match(/<svg\b/gi) || []).length;
    const closeSvg = (content.match(/<\/svg>/gi) || []).length;
    assert.equal(openSvg, closeSvg, `${file} has unbalanced <svg> tags (${openSvg} vs ${closeSvg})`);
  }
});

test("generated README.md has no unresolved template tags, no target=_blank, and valid local card refs", async () => {
  const readme = await fs.readFile(path.join(rootDir, "README.md"), "utf8");

  assert.doesNotMatch(readme, /<!--\s*tiles:/, "Unresolved tiles placeholder found in README.md");
  assert.doesNotMatch(readme, /<!--\s*catalog:/, "Unresolved catalog placeholder found in README.md");
  assert.doesNotMatch(readme, /\{\{[a-zA-Z]+\}\}/, "Unresolved template variable found in README.md");
  assert.doesNotMatch(readme, /target="_blank"/i, "GitHub strips target=_blank; remove it from template");
  assert.doesNotMatch(readme, /github-readme-stats\.vercel\.app/i, "Legacy flaky stats endpoint still present");
  assert.doesNotMatch(readme, /github-readme-activity-graph\.vercel\.app/i, "Broken activity graph endpoint still present");

  const cardRefs = [...readme.matchAll(/profile\/dist\/cards\/([a-zA-Z0-9._-]+\.svg)/g)].map((m) => m[1]);
  assert.ok(cardRefs.length >= 25, `Expected >=25 SVG references in README.md, found ${cardRefs.length}`);
  for (const ref of cardRefs) {
    await fs.access(path.join(cardsDir, ref));
  }
});
