import { GUTTER, GUTTER_Y, R, FONT_STACK } from "./theme.mjs";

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

export const wrapText = (text = "", maxChars = 34, maxLines = 3) => {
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
      // On the last allowed line: stop and append ellipsis
      if (current) {
        lines.push(truncate(current, maxChars - 1) + (current.endsWith("…") ? "" : "…"));
      } else {
        lines.push(truncate(word, maxChars));
      }
      return lines;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
};

/**
 * Continuous-curvature squircle path (Apple-style superellipse corner approximation).
 * Intentionally avoids raw SVG `rx=` for cleaner card silhouettes.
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

export const BASE_CSS = `
  .display { font-family: ${FONT_STACK.display}; font-weight: 800; letter-spacing: -0.03em; }
  .title { font-family: ${FONT_STACK.display}; font-weight: 600; letter-spacing: -0.02em; }
  .sans { font-family: ${FONT_STACK.sans}; font-weight: 400; }
  .sans-b { font-family: ${FONT_STACK.sans}; font-weight: 600; }
  .mono { font-family: ${FONT_STACK.mono}; font-weight: 500; letter-spacing: 0.04em; }

  @keyframes rise {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes pulseDot {
    0%, 100% { transform: scale(1); opacity: 0.9; }
    50% { transform: scale(2.1); opacity: 0; }
  }
  @keyframes floatSlow {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-7px) rotate(0.8deg); }
  }
  @keyframes floatAlt {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(6px) rotate(-1deg); }
  }
  @keyframes spinSlow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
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
    from { opacity: 0; transform: scale(0.3); }
    to { opacity: 1; transform: scale(1); }
  }
  @keyframes shimmer {
    0% { background-position: 0% 50%; transform: translateX(-120%); }
    100% { background-position: 100% 50%; transform: translateX(220%); }
  }
  @keyframes rollUp {
    from { transform: translateY(0); }
    to { transform: translateY(var(--end, 0px)); }
  }

  .anim-rise { animation: rise 0.65s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .anim-fade { animation: fadeIn 0.7s ease-out both; }
  .anim-float { animation: floatSlow 5.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
  .anim-float-alt { animation: floatAlt 6.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
  .anim-spin { animation: spinSlow 24s linear infinite; transform-box: fill-box; transform-origin: center; }
  .anim-grow-x { animation: growX 0.9s cubic-bezier(0.22, 1, 0.36, 1) both; transform-box: fill-box; transform-origin: left center; }
  .anim-grow-y { animation: growY 0.85s cubic-bezier(0.22, 1, 0.36, 1) both; transform-box: fill-box; transform-origin: center bottom; }
  .anim-cell { animation: cellPop 0.35s cubic-bezier(0.22, 1, 0.36, 1) both; transform-box: fill-box; transform-origin: center; }
  .anim-pulse { animation: pulseDot 2.1s ease-out infinite; transform-box: fill-box; transform-origin: center; }
  .anim-shimmer { animation: shimmer 4.6s cubic-bezier(0.4, 0, 0.2, 1) infinite; }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation: none !important;
      transition: none !important;
    }
  }
`;

/**
 * Pure CSS odometer roll number (SVG clipPath + vertical digit strips).
 */
export const rollNumber = ({
  id,
  value,
  x,
  y,
  fontSize = 44,
  fill = "#FFFFFF",
  align = "start",
  delayBase = 0.1,
}) => {
  const formatted = fmtInt(value);
  const lineH = Math.round(fontSize * 1.15);
  const digitW = fontSize * 0.6;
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
      // Render strip so transform: translateY(0) shows the REAL target digit in static/reduced-motion mode!
      const strip = Array.from({ length: 10 }, (_, d) =>
        `<text x="${(cursorX + digitW / 2).toFixed(1)}" y="${(y + (d - target) * lineH).toFixed(1)}" text-anchor="middle" font-size="${fontSize}" fill="${fill}" class="display">${d}</text>`
      ).join("");
      const fromOffset = target === 0 ? 0 : target * lineH;
      const animName = `roll_${id}_${digitIdx}`;
      const delay = (delayBase + digitIdx * 0.06).toFixed(2);
      parts.push(
        `<style>@keyframes ${animName}{from{transform:translateY(${fromOffset}px)}to{transform:translateY(0)}}.${animName}{animation:${animName} 0.95s cubic-bezier(0.16,1,0.3,1) ${delay}s both;}</style>`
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
 * Wraps a card drawing in an SVG canvas with outer transparent gutter, concentric squircle shell,
 * clip path, accessible <title>, and shared animation stylesheet.
 */
export const renderCardSvg = ({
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
  const strokeAttr = stroke ? ` stroke="${stroke}" stroke-width="1.2"` : "";

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${outerW}" height="${outerH}" viewBox="0 0 ${outerW} ${outerH}" role="img" aria-label="${esc(title)}">
  <title>${esc(title)}</title>
  <defs>
    <clipPath id="${clipId}">
      <path d="${cardPath}"/>
    </clipPath>
    ${defs}
  </defs>
  <style>${BASE_CSS}${extraCss}</style>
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

/**
 * Renders the iconic Santriman Studios diagonal ribbon "S" mark in vector 3D shading.
 * Geometry faithfully mirrors public/santriman/logo.png (3 slanted glossy ribbons).
 */
export const santrimanMark3D = ({ cx = 0, cy = 0, scale = 1, id = "s-mark", animated = true }) => {
  const fClass = animated ? ' class="anim-float"' : "";
  const fAltClass = animated ? ' class="anim-float-alt"' : "";
  return `
    <g transform="translate(${cx}, ${cy}) scale(${scale})">
      <defs>
        <linearGradient id="${id}-grad-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#6EF9C4"/>
          <stop offset="55%" stop-color="#18E2D0"/>
          <stop offset="100%" stop-color="#1CB0FF"/>
        </linearGradient>
        <linearGradient id="${id}-grad-mid" x1="0%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stop-color="#5CF7BF"/>
          <stop offset="48%" stop-color="#18E2D0"/>
          <stop offset="100%" stop-color="#1494FF"/>
        </linearGradient>
        <linearGradient id="${id}-grad-bot" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1EDBFF"/>
          <stop offset="100%" stop-color="#2563EB"/>
        </linearGradient>
        <linearGradient id="${id}-shine" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.62"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </linearGradient>
        <filter id="${id}-glow" x="-45%" y="-45%" width="190%" height="190%">
          <feGaussianBlur stdDeviation="12" result="blur"/>
          <feColorMatrix type="matrix" values="0 0 0 0 0.09  0 0 0 0 0.89  0 0 0 0 0.82  0 0 0 0.42 0" result="colored"/>
          <feMerge>
            <feMergeNode in="colored"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#${id}-glow)">
        <!-- Ambient 3D back bevel shadow -->
        <g transform="translate(7, 8)" opacity="0.28">
          <path d="M-4,-62 L24,-62 C31,-62 36,-57 40,-50 L56,-22 C59,-16 55,-9 48,-9 L35,-9 C29,-9 24,-13 21,-18 L-6,-62 Z" fill="#0B5E78"/>
          <path d="M-56,-56 C-56,-63 -50,-66 -42,-66 L-18,-66 C-12,-66 -6,-62 -3,-56 L42,28 C46,36 41,45 32,45 L7,45 C0,45 -5,40 -9,34 L-53,-46 C-55,-50 -56,-53 -56,-56 Z" fill="#0A3A70"/>
          <path d="M-50,35 C-50,30 -46,27 -40,27 L-25,27 C-20,27 -16,30 -13,34 L-2,53 C1,58 -2,64 -8,64 L-26,64 C-32,64 -36,60 -39,55 Z" fill="#0A3A70"/>
        </g>

        <!-- Main long diagonal ribbon -->
        <g${fClass}>
          <path d="M-56,-56 C-56,-63 -50,-66 -42,-66 L-18,-66 C-12,-66 -6,-62 -3,-56 L42,28 C46,36 41,45 32,45 L7,45 C0,45 -5,40 -9,34 L-53,-46 C-55,-50 -56,-53 -56,-56 Z" fill="url(#${id}-grad-mid)" stroke="#A7FFF0" stroke-opacity="0.55" stroke-width="1.4"/>
          <path d="M-47,-59 L-17,-59 C-13,-59 -9,-56 -7,-52 L28,15 C18,10 11,4 6,-4 L-47,-59 Z" fill="url(#${id}-shine)"/>
        </g>

        <!-- Top-right floating ribbon -->
        <g${fAltClass}>
          <path d="M-4,-62 L24,-62 C31,-62 36,-57 40,-50 L56,-22 C59,-16 55,-9 48,-9 L35,-9 C29,-9 24,-13 21,-18 L-6,-62 Z" fill="url(#${id}-grad-top)" stroke="#C6FFF5" stroke-opacity="0.6" stroke-width="1.2"/>
          <path d="M2,-56 L22,-56 C27,-56 31,-53 33,-48 L45,-26 C35,-30 28,-36 22,-42 Z" fill="url(#${id}-shine)"/>
        </g>

        <!-- Bottom-left floating wedge -->
        <g${fAltClass}>
          <path d="M-50,35 C-50,30 -46,27 -40,27 L-25,27 C-20,27 -16,30 -13,34 L-2,53 C1,58 -2,64 -8,64 L-26,64 C-32,64 -36,60 -39,55 Z" fill="url(#${id}-grad-bot)" stroke="#BAE6FD" stroke-opacity="0.55" stroke-width="1.2"/>
          <path d="M-43,34 L-26,34 C-22,34 -19,36 -17,39 L-10,50 C-20,47 -28,42 -43,34 Z" fill="url(#${id}-shine)"/>
        </g>
      </g>
    </g>
  `;
};
