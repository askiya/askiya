import { LOUD, PAL, R, ROW, GUTTER } from "../render/theme.mjs";
import { esc, fmtInt, pill } from "../render/svg.mjs";

export const tiles = ({ profile, stats }) => {
  const w = ROW / 2 - GUTTER * 2;
  const h = 236;
  const c = LOUD.history;

  const entries = Object.entries(stats.yearly || {})
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-4);
  const maxVal = Math.max(1, ...entries.map(([, v]) => Number(v || 0)));

  const chartX = 34;
  const chartBottom = 190;
  const chartMaxH = 92;
  const slotW = (w - 68) / Math.max(1, entries.length);
  const barW = Math.min(54, slotW * 0.56);

  const bars = entries.map(([year, raw], i) => {
    const val = Number(raw || 0);
    const barH = val === 0 ? 6 : Math.max(10, Math.round((val / maxVal) * chartMaxH));
    const bx = chartX + i * slotW + (slotW - barW) / 2;
    const by = chartBottom - barH;
    const isPeak = val === maxVal && val > 0;
    const fill = isPeak ? PAL.ink : "#FFFFFF";
    const fillOp = isPeak ? "1" : val === 0 ? "0.28" : "0.75";
    return `
      <g>
        <text x="${(bx + barW / 2).toFixed(1)}" y="${(by - 8).toFixed(1)}" text-anchor="middle" font-size="12" fill="${isPeak ? PAL.ink : "#FFFFFF"}" class="mono anim-fade" style="animation-delay:${(0.25 + i * 0.08).toFixed(2)}s">${fmtInt(val)}</text>
        <path d="M${bx.toFixed(1)},${(by + 6).toFixed(1)} C${bx.toFixed(1)},${by.toFixed(1)} ${(bx + barW).toFixed(1)},${by.toFixed(1)} ${(bx + barW).toFixed(1)},${(by + 6).toFixed(1)} L${(bx + barW).toFixed(1)},${chartBottom} L${bx.toFixed(1)},${chartBottom} Z" fill="${fill}" fill-opacity="${fillOp}" class="anim-grow-y" style="animation-delay:${(0.1 + i * 0.09).toFixed(2)}s"/>
        <text x="${(bx + barW / 2).toFixed(1)}" y="${chartBottom + 22}" text-anchor="middle" font-size="12" fill="#FFFFFF" class="mono">${esc(year)}</text>
      </g>
    `;
  });

  const latest = entries[entries.length - 1] || ["2026", 0];
  const decor = `<circle cx="${w - 20}" cy="24" r="95" fill="#FFFFFF" fill-opacity="0.09"/>`;

  const body = `
    <text x="28" y="38" font-size="11" fill="${c.sub}" class="mono">YEARLY VELOCITY · 2023–${esc(latest[0])}</text>
    ${pill(w - 134, 20, 108, 24, `fill="${PAL.ink}"`)}
    <text x="${w - 80}" y="36" text-anchor="middle" font-size="10.5" fill="${PAL.mint}" class="mono">2026 SURGE</text>

    <text x="28" y="76" font-size="24" fill="${c.fg}" class="display anim-rise">All-out shipping year</text>
    <line x1="28" y1="${chartBottom}" x2="${w - 28}" y2="${chartBottom}" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="1"/>
    ${bars.join("")}
  `;

  return [
    {
      key: "history",
      slot: "story-row",
      loud: true,
      href: `https://github.com/${profile.handle}`,
      alt: `Contribution history per year: ${entries.map(([y, v]) => `${y}: ${v}`).join(", ")}`,
      draw: () => ({ w, h, bg: c.bg, decor, body, title: "Contribution Velocity by Year" }),
    },
  ];
};
