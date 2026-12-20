import { LOUD, PAL, ROW, GUTTER } from "../render/theme.mjs";
import { esc, fmtInt, pill, sq } from "../render/svg.mjs";
import { lucideIcon } from "../render/icons.mjs";

export const tiles = ({ profile, stats }) => {
  const w = ROW / 2 - GUTTER * 2;
  const h = 252;
  const c = LOUD.history;
  const P = 28;

  const entries = Object.entries(stats.yearly || {})
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-4);
  const maxVal = Math.max(1, ...entries.map(([, v]) => Number(v || 0)));

  const chartX = P + 6;
  const chartBottom = 202;
  const chartMaxH = 96;
  const slotW = (w - P * 2 - 12) / Math.max(1, entries.length);
  const barW = Math.min(54, slotW * 0.54);

  const pts = [];
  const bars = entries.map(([year, raw], i) => {
    const val = Number(raw || 0);
    const barH = val === 0 ? 5 : Math.max(10, Math.round((val / maxVal) * chartMaxH));
    const bx = chartX + i * slotW + (slotW - barW) / 2;
    const by = chartBottom - barH;
    pts.push({ x: bx + barW / 2, y: by });
    const isPeak = val === maxVal && val > 0;
    return `
      <g>
        <text x="${(bx + barW / 2).toFixed(1)}" y="${(by - 9).toFixed(1)}" text-anchor="middle" font-size="11.5" fill="${isPeak ? PAL.ink : "#FFFFFF"}" class="mono anim-fade" style="animation-delay:${(0.32 + i * 0.08).toFixed(2)}s">${fmtInt(val)}</text>
        ${sq(bx, by, barW, barH, 6, `fill="${isPeak ? PAL.ink : "#FFFFFF"}" fill-opacity="${isPeak ? "0.95" : val === 0 ? "0.24" : "0.7"}" class="anim-grow-y" style="animation-delay:${(0.14 + i * 0.09).toFixed(2)}s"`)}
        <text x="${(bx + barW / 2).toFixed(1)}" y="${chartBottom + 21}" text-anchor="middle" font-size="11.5" fill="#FFFFFF" class="mono">${esc(year)}</text>
      </g>
    `;
  });

  // Animated trend polyline linking bar tops
  const lineD = pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${p.x.toFixed(1)},${(p.y - 2).toFixed(1)}`).join(" ");

  const latest = entries[entries.length - 1] || ["2026", 0];
  const body = `
    ${lucideIcon("trending-up", P, P - 2, 15, "#FFFFFF", 1.8)}
    <text x="${P + 22}" y="${P + 10}" font-size="12" fill="${c.sub}" class="mono">Yearly velocity · 2023–${esc(latest[0])}</text>

    ${pill(w - P - 98, P - 6, 98, 24, `fill="${PAL.ink}"`)}
    <text x="${w - P - 49}" y="${P + 10}" text-anchor="middle" font-size="10.5" fill="${PAL.mint}" class="mono">2026 surge</text>

    <text x="${P}" y="76" font-size="24" fill="${c.fg}" class="display anim-rise">All-out shipping year</text>

    <line x1="${P}" y1="${chartBottom}" x2="${w - P}" y2="${chartBottom}" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="1"/>
    <path d="${lineD}" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.6" stroke-dasharray="420" class="anim-draw" style="--len:420;--end:0;animation-delay:0.45s"/>
    ${bars.join("")}
  `;

  return [
    {
      key: "history",
      slot: "story-row",
      loud: true,
      href: `https://github.com/${profile.handle}`,
      alt: `Yearly velocity: ${entries.map(([y, v]) => `${y}: ${v}`).join(", ")}`,
      draw: () => ({ w, h, bg: c.bg, body, title: "Yearly Contribution Velocity" }),
    },
  ];
};
