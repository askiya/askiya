import { LANG_COLORS, LOUD, PAL, ROW, GUTTER } from "../render/theme.mjs";
import { esc, sq } from "../render/svg.mjs";
import { lucideIcon } from "../render/icons.mjs";

export const tiles = ({ profile, stats }) => {
  const w = ROW - GUTTER * 2;
  const h = 168;
  const c = LOUD.languages;
  const P = 32;

  const entries = Object.entries(stats.languages || {})
    .map(([name, bytes]) => ({ name, bytes: Number(bytes || 0) }))
    .filter((e) => e.bytes > 0)
    .sort((a, b) => b.bytes - a.bytes);

  const total = entries.reduce((a, b) => a + b.bytes, 0) || 1;
  const top = entries.slice(0, 6);

  const barX = P;
  const barY = 72;
  const barW = w - P * 2;
  const barH = 18;

  let cursor = barX;
  const segments = top.map((item, idx) => {
    const pct = item.bytes / total;
    const segW = idx === top.length - 1 ? Math.max(8, barX + barW - cursor) : Math.max(8, Math.round(barW * pct));
    const color = LANG_COLORS[item.name] || LANG_COLORS.Other;
    const seg = sq(
      cursor,
      barY,
      Math.max(4, segW - 3),
      barH,
      5,
      `fill="${color}" class="anim-grow-x" style="animation-delay:${(0.1 + idx * 0.08).toFixed(2)}s"`
    );
    cursor += segW;
    return seg;
  });

  const colW = (w - P * 2) / 3;
  const legend = top.map((item, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const lx = P + col * colW;
    const ly = 120 + row * 24;
    const pct = ((item.bytes / total) * 100).toFixed(1);
    const color = LANG_COLORS[item.name] || LANG_COLORS.Other;
    return `
      <g class="anim-rise" style="animation-delay:${(0.24 + idx * 0.05).toFixed(2)}s">
        <circle cx="${lx + 5}" cy="${ly - 4}" r="4.5" fill="${color}"/>
        <text x="${lx + 16}" y="${ly}" font-size="13" fill="${c.fg}" class="sans-b">${esc(item.name)}</text>
        <text x="${lx + colW - 22}" y="${ly}" text-anchor="end" font-size="12" fill="${c.sub}" class="mono">${pct}%</text>
      </g>
    `;
  });

  const body = `
    ${lucideIcon("code-2", P, 24, 16, PAL.teal, 1.75)}
    <text x="${P + 24}" y="37" font-size="14" fill="${c.fg}" class="title">Languages across own public repositories</text>
    <text x="${w - P}" y="37" text-anchor="end" font-size="12" fill="${PAL.teal}" class="mono">Top: ${esc(top[0]?.name || "JavaScript")}</text>

    <defs>
      <clipPath id="lang-bar-clip">
        <path d="${sq(barX, barY, barW, barH, 5).match(/d="([^"]+)"/)[1]}"/>
      </clipPath>
      <linearGradient id="lang-glint" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
        <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.7"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
      </linearGradient>
    </defs>
    ${sq(barX, barY, barW, barH, 5, `fill="#FFFFFF" fill-opacity="0.08"`)}
    <g clip-path="url(#lang-bar-clip)">
      ${segments.join("")}
      <rect x="${barX - 120}" y="${barY - 4}" width="110" height="${barH + 8}" fill="url(#lang-glint)" class="anim-glint"/>
    </g>
    ${legend.join("")}
  `;

  return [
    {
      key: "languages",
      slot: "languages",
      loud: true,
      href: `https://github.com/${profile.handle}?tab=repositories`,
      alt: `Top languages: ${top.map((t) => t.name).join(", ")}`,
      draw: () => ({ w, h, bg: c.bg, stroke: "#222731", body, title: `Languages — Top: ${top[0]?.name || "JavaScript"}` }),
    },
  ];
};
