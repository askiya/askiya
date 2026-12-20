import { LOUD, PAL, R, ROW, GUTTER } from "../render/theme.mjs";
import { esc, fmtInt, pill, sq } from "../render/svg.mjs";

const cellColor = (count) => {
  if (count <= 0) return "#10281C";
  if (count <= 4) return "#277A52";
  if (count <= 14) return "#1D4ED8";
  if (count <= 40) return "#0A2540";
  return "#0A0F14";
};

const cellOpacity = (count) => {
  if (count <= 0) return "0.14";
  if (count <= 4) return "0.45";
  if (count <= 14) return "0.75";
  if (count <= 40) return "0.88";
  return "1";
};

export const tiles = ({ profile, stats }) => {
  const w = ROW / 2 - GUTTER * 2;
  const h = 256;
  const c = LOUD.activity;
  const longest = stats.streaks?.longest || 0;
  const bestDate = stats.streaks?.maxDay?.date || "2026";
  const bestCount = stats.streaks?.maxDay?.count || 0;

  // Render crisp 26-week (last 182 days) mini heatmap cascade centered inside card tray
  const recent = (stats.days || []).slice(-182);
  const cols = 26;
  const rows = 7;
  const cell = 11.2;
  const gap = 3.2;
  const gridW = cols * cell + (cols - 1) * gap;
  const gridH = rows * cell + (rows - 1) * gap;
  const trayX = 18;
  const trayY = 124;
  const trayW = w - 36;
  const trayH = 112;
  const startX = trayX + (trayW - gridW) / 2;
  const startY = trayY + (trayH - gridH) / 2;

  const cells = [];
  for (let i = 0; i < recent.length; i += 1) {
    const col = Math.floor(i / rows);
    const row = i % rows;
    if (col >= cols) break;
    const d = recent[i];
    const x = startX + col * (cell + gap);
    const y = startY + row * (cell + gap);
    const delay = ((col * 0.025) + (row * 0.015)).toFixed(3);
    cells.push(
      sq(
        x,
        y,
        cell,
        cell,
        R.cell,
        `fill="${cellColor(d.count)}" fill-opacity="${cellOpacity(d.count)}" class="anim-cell" style="animation-delay:${delay}s"`
      )
    );
  }

  const decor = `
    <circle cx="${w - 16}" cy="${h - 10}" r="120" fill="${PAL.cobalt}" fill-opacity="0.09"/>
  `;

  const body = `
    <text x="28" y="38" font-size="11" fill="${c.sub}" class="mono">SHIPPING CADENCE · HEATMAP</text>
    ${pill(w - 142, 20, 116, 24, `fill="${PAL.ink}"`)}
    <text x="${w - 84}" y="36" text-anchor="middle" font-size="10.5" fill="${PAL.mint}" class="mono">ALWAYS SHIPPING</text>

    <text x="28" y="84" font-size="42" fill="${c.fg}" class="display anim-rise">${fmtInt(longest)} days</text>
    <text x="28" y="111" font-size="12.5" fill="${c.sub}" class="sans-b">Longest streak · Peak ${fmtInt(bestCount)} commits on ${esc(bestDate)}</text>

    <!-- Heatmap Background Tray -->
    ${sq(trayX, trayY, trayW, trayH, R.tile, `fill="#0A0F14" fill-opacity="0.06"`)}
    <g>${cells.join("")}</g>
  `;

  return [
    {
      key: "activity",
      slot: "stats",
      loud: true,
      href: `https://github.com/${profile.handle}`,
      alt: `${longest}-day longest streak, peak ${bestCount} contributions on ${bestDate}`,
      draw: () => ({ w, h, bg: c.bg, decor, body, title: `Activity & Streak — ${longest} days longest streak` }),
    },
  ];
};
