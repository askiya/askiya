import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GUTTER, GUTTER_Y, R, FONT_STACK } from "./theme.mjs";
import { buildFontCss } from "./fonts.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const logoPath = path.resolve(__dirname, "../../assets/media/santriman-logo-240.png");
let cachedLogoDataUri = null;

export const getOfficialLogoDataUri = () => {
  if (!cachedLogoDataUri) {
    const buf = fs.readFileSync(logoPath);
    cachedLogoDataUri = `data:image/png;base64,${buf.toString("base64")}`;
  }
  return cachedLogoDataUri;
};

export const esc = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

export const fmtInt = (n) => Number(n || 0).toLocaleString("en-US");

export const truncate = (str = "", max = 42) => {
  const s = String(str);
  return s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s;
};

export const wrapText = (text = "", maxChars = 34, maxLines = 2) => {
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";
  let idx = 0;

  while (idx < words.length) {
    const word = words[idx];
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
      idx += 1;
    } else if (lines.length < maxLines - 1) {
      if (current) lines.push(current);
      current = word;
      idx += 1;
    } else {
      if (current) {
        const clean = truncate(current, maxChars);
        lines.push(clean.endsWith("…") ? clean : `${clean}…`);
      } else {
        lines.push(truncate(word, maxChars));
      }
      return lines;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines;
};

/**
 * Continuous-curvature squircle path (Apple superellipse corner geometry).
 */
export const sqPath = (x, y, w, h, r) => {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  if (rr === 0) return `M${x},${y}H${x + w}V${y + h}H${x}Z`;
  const k = rr * 0.55;
  const f = (n) => Number(n.toFixed(2));
  return [
    `M${f(x + rr)},${f(y)}`,
    `L${f(x + w - rr)},${f(y)}`,
    `C${f(x + w - k)},${f(y)} ${f(x + w)},${f(y + k)} ${f(x + w)},${f(y + rr)}`,
    `L${f(x + w)},${f(y + h - rr)}`,
    `C${f(x + w)},${f(y + h - k)} ${f(x + w - k)},${f(y + h)} ${f(x + w - rr)},${f(y + h)}`,
    `L${f(x + rr)},${f(y + h)}`,
    `C${f(x + k)},${f(y + h)} ${f(x)},${f(y + h - k)} ${f(x)},${f(y + h - rr)}`,
    `L${f(x)},${f(y + rr)}`,
    `C${f(x)},${f(y + k)} ${f(x + k)},${f(y)} ${f(x + rr)},${f(y)}`,
    "Z",
  ].join("");
};

export const sq = (x, y, w, h, r, attrs = "") =>
  `<path d="${sqPath(x, y, w, h, r)}" ${attrs}/>`;

export const pill = (x, y, w, h, attrs = "") => sq(x, y, w, h, h / 2, attrs);

/**
 * Unified pure-CSS looping & entrance animations (100% GitHub-safe, zero JS, reduced-motion compliant).
 */
export const BASE_CSS = `
  .display { font-family: ${FONT_STACK.display}; font-weight: 800; letter-spacing: -0.03em; }
  .title { font-family: ${FONT_STACK.title}; font-weight: 600; letter-spacing: -0.02em; }
  .sans { font-family: ${FONT_STACK.sans}; font-weight: 400; }
  .sans-b { font-family: ${FONT_STACK.sansBold}; font-weight: 600; }
  .mono { font-family: ${FONT_STACK.mono}; font-weight: 500; font-variant-numeric: tabular-nums; }

  @keyframes rise {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes pop {
    from { opacity: 0; transform: scale(0.86); }
    to { opacity: 1; transform: scale(1); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes pulseLive {
    0% { transform: scale(1); opacity: 0.78; }
    70%, 100% { transform: scale(2.4); opacity: 0; }
  }
  @keyframes growX {
    from { transform: scaleX(0); }
    to { transform: scaleX(1); }
  }
  @keyframes growY {
    from { transform: scaleY(0); }
    to { transform: scaleY(1); }
  }
  @keyframes cellPop {
    from { opacity: 0; transform: scale(0.35); }
    to { opacity: 1; transform: scale(1); }
  }
  @keyframes drawStroke {
    from { stroke-dashoffset: var(--len, 300); }
    to { stroke-dashoffset: var(--end, 0); }
  }
  @keyframes sweepLoop {
    0%, 12% { transform: translateX(-180px) skewX(-18deg); opacity: 0; }
    18% { opacity: 1; }
    42% { transform: translateX(460px) skewX(-18deg); opacity: 1; }
    46%, 100% { transform: translateX(460px) skewX(-18deg); opacity: 0; }
  }
  @keyframes logoHover {
    0%, 100% { transform: translateY(0px) rotate(-1.2deg) scale(1); }
    50% { transform: translateY(-9px) rotate(1.4deg) scale(1.028); }
  }
  @keyframes shadowBreathe {
    0%, 100% { transform: scaleX(1) scaleY(1); opacity: 0.48; }
    50% { transform: scaleX(0.82) scaleY(0.82); opacity: 0.24; }
  }
  @keyframes orbitSlow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes barWave {
    0%, 76%, 100% { transform: scaleY(1); }
    88% { transform: scaleY(1.12); }
  }
  @keyframes cellGlow {
    0%, 72%, 100% { opacity: var(--base-op, 0.85); }
    86% { opacity: 1; }
  }
  @keyframes ringBreathe {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.72; }
  }
  @keyframes iconFloat {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-3.5px); }
  }
  @keyframes dashFlow {
    from { stroke-dashoffset: 36; }
    to { stroke-dashoffset: 0; }
  }
  @keyframes glintBar {
    0%, 25% { transform: translateX(-160px) skewX(-20deg); opacity: 0; }
    32% { opacity: 0.45; }
    60% { transform: translateX(920px) skewX(-20deg); opacity: 0.45; }
    65%, 100% { transform: translateX(920px) skewX(-20deg); opacity: 0; }
  }
  @keyframes caretBlink {
    0%, 49% { opacity: 1; }
    50%, 100% { opacity: 0; }
  }
  @keyframes arrowNudge {
    0%, 76%, 100% { transform: translate(0px, 0px); }
    88% { transform: translate(2.5px, -2.5px); }
  }

  .anim-rise { animation: rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .anim-pop { animation: pop 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; transform-box: fill-box; transform-origin: center; }
  .anim-fade { animation: fadeIn 0.65s ease-out both; }
  .anim-grow-x { animation: growX 0.85s cubic-bezier(0.22, 1, 0.36, 1) both; transform-box: fill-box; transform-origin: left center; }
  .anim-grow-y { animation: growY 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; transform-box: fill-box; transform-origin: center bottom; }
  .anim-bar-loop { animation: growY 0.8s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0.2s) both, barWave 5.4s ease-in-out var(--w, 1.5s) infinite; transform-box: fill-box; transform-origin: center bottom; }
  .anim-cell { animation: cellPop 0.32s cubic-bezier(0.22, 1, 0.36, 1) both; transform-box: fill-box; transform-origin: center; }
  .anim-cell-peak { animation: cellPop 0.32s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0.2s) both, cellGlow 4.4s ease-in-out var(--w, 1.2s) infinite; transform-box: fill-box; transform-origin: center; }
  .anim-draw { animation: drawStroke 1.15s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .anim-ring-loop { animation: drawStroke 1.15s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both, ringBreathe 4.2s ease-in-out 1.6s infinite; }
  .anim-pulse { animation: pulseLive 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite; transform-box: fill-box; transform-origin: center; }
  .anim-sweep-loop { animation: sweepLoop 5.2s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
  .anim-logo-hover { animation: logoHover 4.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
  .anim-shadow { animation: shadowBreathe 4.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
  .anim-orbit { animation: orbitSlow 28s linear infinite; transform-box: fill-box; transform-origin: center; }
  .anim-icon-loop { animation: pop 0.5s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0.1s) both, iconFloat 4.2s ease-in-out var(--f, 0.8s) infinite; transform-box: fill-box; transform-origin: center; }
  .anim-dash-flow { animation: dashFlow 1.6s linear infinite; }
  .anim-glint { animation: glintBar 5.4s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
  .anim-caret { animation: caretBlink 0.95s step-end infinite; }
  .anim-arrow-loop { animation: arrowNudge 4.8s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation: none !important;
      transition: none !important;
    }
  }
`;

/**
 * Pure-CSS odometer roll number where static/reduced-motion ALWAYS renders the real target value.
 */
export const rollNumber = ({
  id,
  value,
  x,
  y,
  fontSize = 72,
  fill = "#FFFFFF",
  align = "start",
  delayBase = 0.14,
}) => {
  const formatted = fmtInt(value);
  const lineH = Math.round(fontSize * 1.15);
  const digitW = fontSize * 0.61;
  const commaW = fontSize * 0.28;
  const chars = formatted.split("");
  const totalW = chars.reduce((acc, ch) => acc + (/\d/.test(ch) ? digitW : commaW), 0);
  let cursorX = align === "middle" ? x - totalW / 2 : align === "end" ? x - totalW : x;
  const topY = y - fontSize * 0.86;
  const clipId = `clip-${id}`;

  const parts = [];
  let digitIdx = 0;
  for (const ch of chars) {
    if (/\d/.test(ch)) {
      const target = Number(ch);
      const strip = Array.from({ length: 10 }, (_, d) =>
        `<text x="${(cursorX + digitW / 2).toFixed(1)}" y="${(y + (d - target) * lineH).toFixed(1)}" text-anchor="middle" font-size="${fontSize}" fill="${fill}" class="display">${d}</text>`
      ).join("");
      const fromOffset = target === 0 ? 0 : target * lineH;
      const animName = `roll_${id}_${digitIdx}`;
      const delay = (delayBase + digitIdx * 0.07).toFixed(2);
      parts.push(
        `<style>@keyframes ${animName}{from{transform:translateY(${fromOffset}px)}to{transform:translateY(0)}}.${animName}{animation:${animName} 0.95s cubic-bezier(0.22,1,0.36,1) ${delay}s both;}</style>`
      );
      parts.push(`<g class="${animName}">${strip}</g>`);
      cursorX += digitW;
      digitIdx += 1;
    } else {
      parts.push(
        `<text x="${(cursorX + commaW / 2).toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="${fontSize}" fill="${fill}" class="display">${esc(ch)}</text>`
      );
      cursorX += commaW;
    }
  }

  return `<defs><clipPath id="${clipId}"><rect x="${(align === "middle" ? x - totalW / 2 - 4 : align === "end" ? x - totalW - 4 : x - 4).toFixed(1)}" y="${topY.toFixed(1)}" width="${(totalW + 8).toFixed(1)}" height="${lineH}"/></clipPath></defs><g clip-path="url(#${clipId})">${parts.join("")}</g>`;
};

/**
 * Renders the REAL official Santriman Studios logo PNG embedded as local base64
 * with looping 3D-feel hover float, reactive shadow, and diagonal specular sheen sweep.
 */
export const officialLogoHover = ({ cx = 0, cy = 0, size = 180, id = "official-logo" }) => {
  const half = size / 2;
  const r = Math.round(size * 0.24);
  const clipPathD = sqPath(-half, -half, size, size, r);
  const dataUri = getOfficialLogoDataUri();

  return `
    <g transform="translate(${cx}, ${cy})">
      <defs>
        <clipPath id="${id}-clip">
          <path d="${clipPathD}"/>
        </clipPath>
        <radialGradient id="${id}-shadow-g" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#14D9C5" stop-opacity="0.45"/>
          <stop offset="60%" stop-color="#000000" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${id}-sheen-g" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
          <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <!-- Reactive soft ground shadow synced inversely to hover height -->
      <ellipse cx="0" cy="${Math.round(half + 20)}" rx="${Math.round(half * 0.72)}" ry="${Math.round(size * 0.08)}" fill="url(#${id}-shadow-g)" class="anim-shadow"/>

      <!-- Floating official logo tile -->
      <g class="anim-logo-hover">
        <g clip-path="url(#${id}-clip)">
          <image href="${dataUri}" x="${-half}" y="${-half}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid slice"/>
          <!-- Looping diagonal specular sheen -->
          <rect x="${-half - 80}" y="${-half - 10}" width="${Math.round(size * 0.42)}" height="${size + 20}" fill="url(#${id}-sheen-g)" class="anim-sweep-loop"/>
        </g>
        <!-- Crisp hairline rim highlight -->
        <path d="${clipPathD}" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="1.2"/>
      </g>
    </g>
  `;
};

/**
 * Pure-CSS seamless looping typing text (cycles through lines with smooth reveal/erase + blinking caret).
 * Works 100% inside GitHub README SVG <img> without JavaScript!
 */
export const typingTextLoop = ({
  id = "type",
  lines = [],
  x = 40,
  y = 278,
  maxWidth = 480,
  fontSize = 14,
  fill = "#9CA3AF",
  caretColor = "#14D9C5",
  bgColor = "#0B0D10",
  durationSec = 16,
}) => {
  const n = Math.max(1, lines.length);
  const seg = 100 / n;
  const charW = fontSize * 0.605;
  const lineH = Math.round(fontSize * 1.48);
  const topY = y - fontSize * 0.94;
  const clipId = `${id}-box-clip`;

  const styles = [];
  const items = [];

  lines.forEach((line, i) => {
    const start = i * seg;
    const typedEnd = start + seg * 0.34;
    const holdEnd = start + seg * 0.74;
    const eraseEnd = start + seg * 0.92;
    const end = (i + 1) * seg;
    const textW = Math.min(maxWidth, Math.round(line.length * charW + 4));
    const steps = Math.max(10, Math.min(40, line.length));

    const kfVis = `${id}_v_${i}`;
    const kfCurtain = `${id}_m_${i}`;

    styles.push(`
      @keyframes ${kfVis} {
        0%, ${Math.max(0, start - 0.1).toFixed(2)}% { opacity: 0; }
        ${start.toFixed(2)}%, ${eraseEnd.toFixed(2)}% { opacity: 1; }
        ${Math.min(100, end).toFixed(2)}%, 100% { opacity: 0; }
      }
      @keyframes ${kfCurtain} {
        0%, ${start.toFixed(2)}% { transform: translateX(0px); }
        ${typedEnd.toFixed(2)}%, ${holdEnd.toFixed(2)}% { transform: translateX(${textW}px); }
        ${eraseEnd.toFixed(2)}%, 100% { transform: translateX(0px); }
      }
      .${kfVis} { animation: ${kfVis} ${durationSec}s linear infinite; }
      .${kfCurtain} { animation: ${kfCurtain} ${durationSec}s steps(${steps}, end) infinite; }
      @media (prefers-reduced-motion: reduce) {
        .${kfVis} { opacity: ${i === 0 ? "1" : "0"} !important; }
        .${kfCurtain} { opacity: 0 !important; }
      }
    `);

    items.push(`
      <g class="${kfVis}">
        <text x="${x}" y="${y}" font-size="${fontSize}" fill="${fill}" class="mono">${esc(line)}</text>
        <g class="${kfCurtain}">
          <rect x="${x}" y="${topY.toFixed(1)}" width="${maxWidth + 40}" height="${lineH}" fill="${bgColor}"/>
          <rect x="${x}" y="${(y - fontSize * 0.82).toFixed(1)}" width="2.2" height="${Math.round(fontSize * 1.05)}" fill="${caretColor}" class="anim-caret"/>
        </g>
      </g>
    `);
  });

  return `<defs><clipPath id="${clipId}"><rect x="${x - 2}" y="${topY.toFixed(1)}" width="${maxWidth + 12}" height="${lineH}"/></clipPath></defs><style>${styles.join("")}</style><g clip-path="url(#${clipId})">${items.join("")}</g>`;
};

/**
 * Wraps a card in an SVG canvas with subsetted embedded WOFF2 fonts, concentric squircle frame,
 * clip path, accessible <title>, and unified CSS animations.
 */
export const renderCardSvg = async ({
  id,
  w,
  h,
  bg,
  stroke = null,
  radius = R.card,
  title,
  defs = "",
  decor = "",
  body = "",
  extraCss = "",
  gx = GUTTER,
  gy = GUTTER_Y,
}) => {
  const outerW = w + gx * 2;
  const outerH = h + gy * 2;
  const clipId = `card-clip-${id}`;
  const cardPath = sqPath(gx, gy, w, h, radius);
  const strokeAttr = stroke ? ` stroke="${stroke}" stroke-width="1"` : "";
  const fontCss = await buildFontCss(body);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${outerW}" height="${outerH}" viewBox="0 0 ${outerW} ${outerH}" role="img" aria-label="${esc(title)}">
  <title>${esc(title)}</title>
  <defs>
    <clipPath id="${clipId}">
      <path d="${cardPath}"/>
    </clipPath>
    ${defs}
  </defs>
  <style>${fontCss}${BASE_CSS}${extraCss}</style>
  <path d="${cardPath}" fill="${bg}"${strokeAttr}/>
  <g clip-path="url(#${clipId})">
    ${decor}
    <g transform="translate(${gx}, ${gy})">
      ${body}
    </g>
  </g>
</svg>
`;
};
