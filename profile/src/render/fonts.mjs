import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import subsetFont from "subset-font";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fontsDir = path.resolve(__dirname, "../../assets/fonts");

const FONT_FILES = {
  display: { file: "bricolage-800.woff2", family: "BricolageDisplay", weight: 800 },
  displaySemi: { file: "bricolage-600.woff2", family: "BricolageSemi", weight: 600 },
  sans: { file: "inter-400.woff2", family: "InterSans", weight: 400 },
  sansBold: { file: "inter-600.woff2", family: "InterBold", weight: 600 },
  mono: { file: "jetbrains-mono-500.woff2", family: "JetBrainsMono", weight: 500 },
};

const buffers = {};
for (const [key, meta] of Object.entries(FONT_FILES)) {
  buffers[key] = fs.readFileSync(path.join(fontsDir, meta.file));
}

const subsetCache = new Map();

/**
 * Extracts visible text glyphs from SVG markup and embeds subsetted WOFF2 @font-face rules
 * so GitHub's isolated <img> sandbox renders authentic Bricolage Grotesque, Inter & JetBrains Mono.
 */
export const buildFontCss = async (svgBodyMarkup) => {
  // Strip tags and entities to collect exact glyph set needed for this card
  const plainText = svgBodyMarkup
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

  const uniqueChars = [...new Set((plainText + "0123456789…·+-.,/%@#()[]↗").split(""))]
    .sort()
    .join("");

  const usedKeys = [];
  if (svgBodyMarkup.includes('class="display') || svgBodyMarkup.includes(" display")) usedKeys.push("display");
  if (svgBodyMarkup.includes('class="title') || svgBodyMarkup.includes(" title")) usedKeys.push("displaySemi");
  if (svgBodyMarkup.includes('class="sans"') || svgBodyMarkup.includes('class="sans ')) usedKeys.push("sans");
  if (svgBodyMarkup.includes('class="sans-b')) usedKeys.push("sansBold");
  if (svgBodyMarkup.includes('class="mono')) usedKeys.push("mono");
  if (usedKeys.length === 0) usedKeys.push("display", "sans");

  const rules = [];
  for (const key of usedKeys) {
    const meta = FONT_FILES[key];
    const cacheKey = `${key}:${uniqueChars}`;
    let b64 = subsetCache.get(cacheKey);
    if (!b64) {
      const sub = await subsetFont(buffers[key], uniqueChars, { targetFormat: "woff2" });
      b64 = Buffer.from(sub).toString("base64");
      subsetCache.set(cacheKey, b64);
    }
    rules.push(
      `@font-face{font-family:'${meta.family}';font-weight:${meta.weight};font-style:normal;src:url(data:font/woff2;base64,${b64}) format('woff2');}`
    );
  }
  return rules.join("");
};
