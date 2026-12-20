import { GUTTER, GUTTER_Y, R, FONT_STACK } from "./theme.mjs";
import { buildFontCss } from "./fonts.mjs";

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
 * One unified easing curve across every card — crisp, deliberate, zero bouncy slop.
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
    0% { transform: scale(1); opacity: 0.75; }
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
  @keyframes sweepOnce {
    from { transform: translateX(-160px) skewX(-18deg); }
    to { transform: translateX(480px) skewX(-18deg); }
  }
  @keyframes driftSoft {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-5px); }
  }
  @keyframes orbitSlow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .anim-rise { animation: rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .anim-pop { animation: pop 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; transform-box: fill-box; transform-origin: center; }
  .anim-fade { animation: fadeIn 0.65s ease-out both; }
  .anim-grow-x { animation: growX 0.85s cubic-bezier(0.22, 1, 0.36, 1) both; transform-box: fill-box; transform-origin: left center; }
  .anim-grow-y { animation: growY 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; transform-box: fill-box; transform-origin: center bottom; }
  .anim-cell { animation: cellPop 0.32s cubic-bezier(0.22, 1, 0.36, 1) both; transform-box: fill-box; transform-origin: center; }
  .anim-draw { animation: drawStroke 1.15s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .anim-pulse { animation: pulseLive 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite; transform-box: fill-box; transform-origin: center; }
  .anim-sweep { animation: sweepOnce 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.75s both; }
  .anim-drift { animation: driftSoft 6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
  .anim-orbit { animation: orbitSlow 32s linear infinite; transform-box: fill-box; transform-origin: center; }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation: none !important;
      transition: none !important;
    }
  }
`;

/**
 * Pure-CSS odometer roll number where static/reduced-motion ALWAYS renders the exact real target value.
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
 * Renders the sculptural 3D Santriman "S" ribbon emblem (crisp vector bevel, zero neon blur slop).
 */
export const santrimanSculpture = ({ cx = 0, cy = 0, scale = 1, id = "s-sculpt" }) => `
  <g transform="translate(${cx}, ${cy}) scale(${scale})">
    <defs>
      <linearGradient id="${id}-top" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#6EF9C4"/>
        <stop offset="55%" stop-color="#14D9C5"/>
        <stop offset="100%" stop-color="#1CB0FF"/>
      </linearGradient>
      <linearGradient id="${id}-mid" x1="0%" y1="0%" x2="90%" y2="100%">
        <stop offset="0%" stop-color="#5EF2B0"/>
        <stop offset="48%" stop-color="#14D9C5"/>
        <stop offset="100%" stop-color="#2563EB"/>
      </linearGradient>
      <linearGradient id="${id}-bot" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#38BDF8"/>
        <stop offset="100%" stop-color="#1D4ED8"/>
      </linearGradient>
      <linearGradient id="${id}-spec" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.52"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
      </linearGradient>
    </defs>

    <!-- Soft geometric depth extrusion -->
    <g transform="translate(8, 10)" opacity="0.35">
      <path d="M-4,-62 L24,-62 C31,-62 36,-57 40,-50 L56,-22 C59,-16 55,-9 48,-9 L35,-9 C29,-9 24,-13 21,-18 L-6,-62 Z" fill="#0B4F6C"/>
      <path d="M-56,-56 C-56,-63 -50,-66 -42,-66 L-18,-66 C-12,-66 -6,-62 -3,-56 L42,28 C46,36 41,45 32,45 L7,45 C0,45 -5,40 -9,34 L-53,-46 C-55,-50 -56,-53 -56,-56 Z" fill="#0A2B5E"/>
      <path d="M-50,35 C-50,30 -46,27 -40,27 L-25,27 C-20,27 -16,30 -13,34 L-2,53 C1,58 -2,64 -8,64 L-26,64 C-32,64 -36,60 -39,55 Z" fill="#0A2B5E"/>
    </g>

    <!-- Main long ribbon -->
    <g class="anim-drift">
      <path d="M-56,-56 C-56,-63 -50,-66 -42,-66 L-18,-66 C-12,-66 -6,-62 -3,-56 L42,28 C46,36 41,45 32,45 L7,45 C0,45 -5,40 -9,34 L-53,-46 C-55,-50 -56,-53 -56,-56 Z" fill="url(#${id}-mid)" stroke="#B5FFF3" stroke-opacity="0.4" stroke-width="1.2"/>
      <path d="M-47,-59 L-17,-59 C-13,-59 -9,-56 -7,-52 L28,15 C18,10 11,4 6,-4 Z" fill="url(#${id}-spec)"/>
    </g>

    <!-- Top-right ribbon -->
    <g class="anim-drift" style="animation-delay:0.8s">
      <path d="M-4,-62 L24,-62 C31,-62 36,-57 40,-50 L56,-22 C59,-16 55,-9 48,-9 L35,-9 C29,-9 24,-13 21,-18 L-6,-62 Z" fill="url(#${id}-top)" stroke="#D0FFF7" stroke-opacity="0.45" stroke-width="1.1"/>
      <path d="M2,-56 L22,-56 C27,-56 31,-53 33,-48 L45,-26 C35,-30 28,-36 22,-42 Z" fill="url(#${id}-spec)"/>
    </g>

    <!-- Bottom-left wedge -->
    <g class="anim-drift" style="animation-delay:1.5s">
      <path d="M-50,35 C-50,30 -46,27 -40,27 L-25,27 C-20,27 -16,30 -13,34 L-2,53 C1,58 -2,64 -8,64 L-26,64 C-32,64 -36,60 -39,55 Z" fill="url(#${id}-bot)" stroke="#BAE6FD" stroke-opacity="0.45" stroke-width="1.1"/>
      <path d="M-43,34 L-26,34 C-22,34 -19,36 -17,39 L-10,50 C-20,47 -28,42 -43,34 Z" fill="url(#${id}-spec)"/>
    </g>
  </g>
`;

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
