import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { sqPath } from "./svg.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const lucideDir = path.resolve(__dirname, "../../node_modules/lucide-static/icons");
const skillIconsDir = path.resolve(__dirname, "../../assets/icons/skillicons");

const lucideCache = new Map();
const skillCache = new Map();

/**
 * Converts any <rect ... rx="..." .../> inside third-party icons into clean squircle <path>
 * so every single generated SVG adheres to strict zero-raw-rx rules.
 */
const replaceRectRxWithPath = (markup) =>
  markup.replace(/<rect\b([^>]*?)\/>/gi, (match, attrs) => {
    if (!/\brx="/i.test(attrs)) return match;
    const get = (name, fallback = 0) => {
      const m = attrs.match(new RegExp(`\\b${name}="([^"]+)"`, "i"));
      return m ? parseFloat(m[1]) : fallback;
    };
    const x = get("x", 0);
    const y = get("y", 0);
    const w = get("width", 0);
    const h = get("height", 0);
    const rx = get("rx", 0);
    const cleaned = attrs
      .replace(/\b(?:x|y|width|height|rx|ry)="[^"]*"/gi, "")
      .replace(/\s+/g, " ")
      .trim();
    return `<path d="${sqPath(x, y, w, h, rx)}" ${cleaned}/>`;
  });

/**
 * Loads an authentic Lucide icon SVG from `lucide-static` (uniform 1.75 stroke, 24x24 viewBox).
 */
export const lucideIcon = (name, x, y, size = 18, color = "currentColor", strokeWidth = 1.75) => {
  let inner = lucideCache.get(name);
  if (!inner) {
    const file = path.join(lucideDir, `${name}.svg`);
    const raw = fs.readFileSync(file, "utf8");
    const match = raw.match(/<svg[^>]*>([\s\S]*?)<\/svg>/i);
    inner = match ? replaceRectRxWithPath(match[1].trim()) : "";
    lucideCache.set(name, inner);
  }
  const scale = (size / 24).toFixed(4);
  return `<g transform="translate(${x}, ${y}) scale(${scale})" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`;
};

/**
 * Loads and sanitizes a cached SkillIcons SVG (dark or light), namespacing all internal IDs.
 */
export const skillIcon = (id, mode, x, y, size = 44, uid = "") => {
  const key = `${id}-${mode}`;
  let data = skillCache.get(key);
  if (!data) {
    const file = path.join(skillIconsDir, `${key}.svg`);
    if (!fs.existsSync(file)) return "";
    const raw = fs.readFileSync(file, "utf8");
    // SkillIcons wraps a 256x256 inner <svg> inside an outer 48x48 <svg><g>...</g></svg>.
    // Strip the outer wrapper and extract only the inner graphic elements cleanly.
    const innerSvgs = [...raw.matchAll(/<svg\b([^>]*)>/gi)];
    let srcW = 256;
    let inner = raw;
    if (innerSvgs.length >= 2) {
      const innerTag = innerSvgs[1];
      const vbMatch = innerTag[1].match(/viewBox="([^"]+)"/i);
      if (vbMatch) {
        const parts = vbMatch[1].trim().split(/\s+/).map(Number);
        srcW = parts[2] || 256;
      }
      const start = innerTag.index + innerTag[0].length;
      const end = raw.indexOf("</svg>", start);
      inner = end > start ? raw.slice(start, end) : "";
    } else if (innerSvgs.length === 1) {
      const vbMatch = innerSvgs[0][1].match(/viewBox="([^"]+)"/i);
      if (vbMatch) {
        const parts = vbMatch[1].trim().split(/\s+/).map(Number);
        srcW = parts[2] || 256;
      }
      const start = innerSvgs[0].index + innerSvgs[0][0].length;
      const end = raw.lastIndexOf("</svg>");
      inner = end > start ? raw.slice(start, end) : "";
    }
    inner = inner
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, "")
      .replace(/<image\b[^>]*>/gi, "")
      .replace(/<title[\s\S]*?<\/title>/gi, "")
      .replace(/\s+xmlns(?::xlink)?="http:\/\/www\.w3\.org\/[^"]+"/gi, "")
      .replace(/\bxlink:href=/gi, "href=");
    inner = replaceRectRxWithPath(inner);
    data = { inner, srcW };
    skillCache.set(key, data);
  }

  // Namespace every id="..." and url(#...) / href="#..." to avoid collisions across icons
  const prefix = `si_${id}_${mode}_${uid}_`;
  const namespaced = data.inner
    .replace(/\bid="([^"]+)"/g, (_, idVal) => `id="${prefix}${idVal}"`)
    .replace(/url\(#([^)]+)\)/g, (_, idVal) => `url(#${prefix}${idVal})`)
    .replace(/href="#([^"]+)"/g, (_, idVal) => `href="#${prefix}${idVal}"`);

  // SkillIcons root SVG often wraps a 256x256 inner <svg width="48" height="48" viewBox="0 0 256 256">
  const scale = (size / data.srcW).toFixed(5);
  return `<g transform="translate(${x}, ${y}) scale(${scale})">${namespaced}</g>`;
};
