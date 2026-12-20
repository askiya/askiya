import { LANG_COLORS, LOUD, PAL, R, ROW, GUTTER } from "../render/theme.mjs";
import { esc, sq } from "../render/svg.mjs";

export const tiles = ({ profile, stats }) => {
  const w = ROW - GUTTER * 2;
  const h = 166;
  const c = LOUD.languages;

  const entries = Object.entries(stats.languages || {})
    .map(([name, bytes]) => ({ name, bytes: Number(bytes || 0) }))
    .filter((e) => e.bytes > 0)
    .sort((a, b) => b.bytes - a.bytes);

  const total = entries.reduce((a, b) => a + b.bytes, 0) || 1;
  const top = entries.slice(0, 6);

  const barX = 32;
  const barY = 74;
  const barW = w - 64;
  const barH = 22;

  let cursor = barX;
  const segments = top.map((item, idx) => {
    const pct = item.bytes / total;
    const segW = idx === top.length - 1 ? Math.max(6, barX + barW - cursor) : Math.max(6, Math.round(barW * pct));
    const color = LANG_COLORS[item.name] || LANG_COLORS.Other;
    const seg = sq(
      cursor,
      barY,
      Math.max(4, segW - 3),
      barH,
      6,
      `fill="${color}" class="anim-grow-x" style="animation-delay:${(idx * 0.08).toFixed(2)}s"`
    );
    cursor += segW;
    return seg;
  });

  const colW = (w - 64) / 3;
  const legend = top.map((item, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const lx = 32 + col * colW;
    const ly = 122 + row * 24;
    const pct = ((item.bytes / total) * 100).toFixed(1);
    const color = LANG_COLORS[item.name] || LANG_COLORS.Other;
    return `
      <g class="anim-rise" style="animation-delay:${(0.18 + idx * 0.05).toFixed(2)}s">
        <circle cx="${lx + 6}" cy="${ly - 4}" r="5" fill="${color}"/>
        <text x="${lx + 18}" y="${ly}" font-size="13.5" fill="${c.fg}" class="sans-b">${esc(item.name)}</text>
        <text x="${lx + colW - 24}" y="${ly}" text-anchor="end" font-size="12.5" fill="${c.sub}" class="mono">${pct}%</text>
      </g>
    `;
  });

  const decor = `
    <circle cx="80" cy="${h + 30}" r="140" fill="${PAL.cyan}" fill-opacity="0.08"/>
    <circle cx="${w - 80}" cy="-20" r="140" fill="${PAL.cobalt}" fill-opacity="0.1"/>
  `;

  const body = `
    <text x="32" y="38" font-size="11" fill="${c.sub}" class="mono">LANGUAGE DISTRIBUTION · OWN PUBLIC REPOS</text>
    <text x="${w - 32}" y="38" text-anchor="end" font-size="11.5" fill="${PAL.cyan}" class="mono">TOP: ${esc((top[0]?.name || "JavaScript").toUpperCase())}</text>

    <!-- Track & Animated Segments -->
    ${sq(barX, barY, barW, barH, 6, `fill="#FFFFFF" fill-opacity="0.08"`)}
    ${segments.join("")}

    ${legend.join("")}
  `;

  return [
    {
      key: "languages",
      slot: "languages",
      loud: true,
      href: `https://github.com/${profile.handle}?tab=repositories`,
      alt: `Top programming languages: ${top.map((t) => t.name).join(", ")}`,
      draw: () => ({ w, h, bg: c.bg, stroke: "#1F2E3E", decor, body, title: `Languages — Top: ${top[0]?.name || "JavaScript"}` }),
    },
  ];
};
