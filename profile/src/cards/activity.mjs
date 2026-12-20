import { LOUD, PAL, R, ROW, GUTTER } from "../render/theme.mjs";
import { esc, fmtInt, pill, sq } from "../render/svg.mjs";
import { lucideIcon } from "../render/icons.mjs";
import { ROW_H } from "./stats.mjs";

const cellFill = (count) => {
  if (count <= 0) return { color: "#0B0D10", op: "0.1" };
  if (count <= 4) return { color: "#0B5E42", op: "0.45" };
  if (count <= 14) return { color: "#1D4ED8", op: "0.78" };
  if (count <= 40) return { color: "#0F294D", op: "0.9" };
  return { color: "#0B0D10", op: "1" };
};

export const tiles = ({ profile, stats }) => {
  const w = ROW / 2 - GUTTER * 2;
  const h = ROW_H;
  const c = LOUD.activity;
  const P = 28;

  const longest = stats.streaks?.longest || 0;
  const activeDays = stats.streaks?.activeDays || 0;
  const pctActive = Math.min(100, Math.round((activeDays / 365) * 100));
  const bestDate = stats.streaks?.maxDay?.date || "2026-11-14";
  const bestCount = stats.streaks?.maxDay?.count || 0;

  // Animated circular progress ring (stroke-dashoffset draw)
  const ringR = 38;
  const circ = Number((2 * Math.PI * ringR).toFixed(2));
  const endOffset = Number((circ * (1 - pctActive / 100)).toFixed(2));

  // Crisp 26-week (182 days) diagonal cascade heatmap
  const recent = (stats.days || []).slice(-182);
  const cols = 26;
  const rows = 7;
  const cell = 11.2;
  const gap = 3.2;
  const gridW = cols * cell + (cols - 1) * gap;
  const gridH = rows * cell + (rows - 1) * gap;
  const trayX = P;
  const trayY = 296;
  const trayW = w - P * 2;
  const trayH = 116;
  const startX = trayX + (trayW - gridW) / 2;
  const startY = trayY + (trayH - gridH) / 2;

  const cells = [];
  for (let i = 0; i < recent.length; i += 1) {
    const col = Math.floor(i / rows);
    const row = i % rows;
    if (col >= cols) break;
    const d = recent[i];
    const { color, op } = cellFill(d.count);
    const x = startX + col * (cell + gap);
    const y = startY + row * (cell + gap);
    const delay = ((col * 0.024) + (row * 0.016)).toFixed(3);
    const waveDelay = (1.2 + col * 0.11 + row * 0.06).toFixed(2);
    const isHot = d.count >= 10;
    cells.push(
      sq(
        x,
        y,
        cell,
        cell,
        R.cell,
        isHot
          ? `fill="${color}" fill-opacity="${op}" class="anim-cell-peak" style="--d:${delay}s;--w:${waveDelay}s;--base-op:${op}"`
          : `fill="${color}" fill-opacity="${op}" class="anim-cell" style="animation-delay:${delay}s"`
      )
    );
  }

  const decor = `
    <circle cx="${w - 20}" cy="${h - 20}" r="120" fill="${PAL.cobalt}" fill-opacity="0.08"/>
  `;

  const body = `
    ${lucideIcon("flame", P, P - 2, 15, c.fg, 1.8)}
    <text x="${P + 22}" y="${P + 10}" font-size="12" fill="${c.sub}" class="mono">Shipping cadence</text>

    ${pill(w - P - 122, P - 6, 122, 24, `fill="${c.fg}"`)}
    <text x="${w - P - 61}" y="${P + 10}" text-anchor="middle" font-size="10.5" fill="${PAL.mint}" class="mono">Always shipping</text>

    <!-- Big Streak Display -->
    <text x="${P - 2}" y="122" font-size="70" fill="${c.fg}" class="display anim-rise">${fmtInt(longest)}d</text>
    <text x="${P}" y="150" font-size="18" fill="${c.fg}" class="title">longest streak</text>
    <text x="${P}" y="172" font-size="12" fill="${c.sub}" class="mono">Peak ${fmtInt(bestCount)} commits on ${esc(bestDate)}</text>

    <!-- Animated Progress Ring & Consistency Panel -->
    <g class="anim-rise" style="animation-delay:0.2s">
      ${sq(P, 192, w - P * 2, 88, R.tile, `fill="#0B0D10" fill-opacity="0.08"`)}
      <g transform="translate(${P + 56}, 236)">
        <circle r="${ringR}" fill="none" stroke="#0B0D10" stroke-opacity="0.14" stroke-width="7"/>
        <circle r="${ringR}" fill="none" stroke="${PAL.cobalt}" stroke-width="7" stroke-linecap="round"
          stroke-dasharray="${circ}" stroke-dashoffset="${endOffset}" transform="rotate(-90)"
          class="anim-ring-loop" style="--len:${circ};--end:${endOffset}"/>
        <text x="0" y="5" text-anchor="middle" font-size="15" fill="${c.fg}" class="display">${pctActive}%</text>
      </g>
      <text x="${P + 114}" y="226" font-size="15" fill="${c.fg}" class="title">${fmtInt(activeDays)} active days</text>
      <text x="${P + 114}" y="247" font-size="12" fill="${c.sub}" class="sans">out of 365 tracked days in the</text>
      <text x="${P + 114}" y="263" font-size="12" fill="${c.sub}" class="sans">rolling GitHub contribution year</text>
    </g>

    <!-- Heatmap Tray -->
    ${sq(trayX, trayY, trayW, trayH, R.tile, `fill="#0B0D10" fill-opacity="0.07"`)}
    <g>${cells.join("")}</g>

    <!-- Bottom Legend -->
    <text x="${P}" y="${h - 32}" font-size="11.5" fill="${c.sub}" class="mono">Last 26 weeks</text>
    <text x="${w - P - 134}" y="${h - 32}" font-size="10.5" fill="${c.sub}" class="mono">Less</text>
    ${[0, 3, 10, 25, 60]
      .map((lvl, idx) => {
        const { color, op } = cellFill(lvl);
        return sq(w - P - 98 + idx * 13, h - 42, 10, 10, 2, `fill="${color}" fill-opacity="${op}"`);
      })
      .join("")}
    <text x="${w - P}" y="${h - 32}" text-anchor="end" font-size="10.5" fill="${c.sub}" class="mono">More</text>
  `;

  return [
    {
      key: "activity",
      slot: "stats",
      loud: true,
      href: `https://github.com/${profile.handle}`,
      alt: `${longest}-day longest streak, ${activeDays} active days, peak ${bestCount} commits on ${bestDate}`,
      draw: () => ({ w, h, bg: c.bg, decor, body, title: `Activity — ${longest}-day streak` }),
    },
  ];
};
