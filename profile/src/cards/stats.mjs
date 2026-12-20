import { LOUD, PAL, R, ROW, GUTTER } from "../render/theme.mjs";
import { fmtInt, pill, rollNumber, sq } from "../render/svg.mjs";

export const tiles = ({ profile, stats, projectCount }) => {
  const w = ROW / 2 - GUTTER * 2;
  const h = 256;
  const c = LOUD.stats;

  const decor = `
    <circle cx="${w + 10}" cy="10" r="145" fill="#FFFFFF" fill-opacity="0.06"/>
    <circle cx="40" cy="${h + 24}" r="110" fill="${PAL.mint}" fill-opacity="0.1"/>
  `;

  const body = `
    <text x="28" y="38" font-size="11" fill="${c.sub}" class="mono">GITHUB PULSE · ALL TIME</text>
    ${pill(w - 134, 20, 108, 24, `fill="${PAL.mint}"`)}
    <text x="${w - 80}" y="36" text-anchor="middle" font-size="10.5" fill="${PAL.ink}" class="mono">LIVE SYNC</text>

    <!-- Big Odometer Roll Metric -->
    ${rollNumber({ id: "contribs", value: stats.totalContributionsAllTime, x: 28, y: 102, fontSize: 54, fill: c.fg, delayBase: 0.08 })}
    <text x="28" y="126" font-size="14" fill="${c.sub}" class="sans-b">Total contributions across GitHub (${fmtInt(stats.totalContributionsLastYear)} in the last year)</text>

    <!-- 4 Concentric Sub-tiles -->
    <g class="anim-rise" style="animation-delay:0.25s">
      ${sq(24, 150, 91, 82, R.tile, `fill="#FFFFFF" fill-opacity="0.12"`)}
      <text x="36" y="176" font-size="10" fill="${c.sub}" class="mono">STUDIO</text>
      <text x="36" y="212" font-size="28" fill="${c.fg}" class="display">${projectCount}+</text>

      ${sq(125, 150, 91, 82, R.tile, `fill="#FFFFFF" fill-opacity="0.12"`)}
      <text x="137" y="176" font-size="10" fill="${c.sub}" class="mono">ACTIVE</text>
      <text x="137" y="212" font-size="28" fill="${c.fg}" class="display">${fmtInt(stats.streaks?.activeDays)}</text>

      ${sq(226, 150, 91, 82, R.tile, `fill="#FFFFFF" fill-opacity="0.12"`)}
      <text x="238" y="176" font-size="10" fill="${c.sub}" class="mono">BEST DAY</text>
      <text x="238" y="212" font-size="28" fill="${c.fg}" class="display">${fmtInt(stats.streaks?.maxDay?.count)}</text>

      ${sq(327, 150, 83, 82, R.tile, `fill="#FFFFFF" fill-opacity="0.12"`)}
      <text x="339" y="176" font-size="10" fill="${c.sub}" class="mono">STARS</text>
      <text x="339" y="212" font-size="28" fill="${PAL.mint}" class="display">${fmtInt(stats.ownStars)}</text>
    </g>
  `;

  return [
    {
      key: "stats",
      slot: "stats",
      loud: true,
      href: `https://github.com/${profile.handle}`,
      alt: `GitHub stats: ${fmtInt(stats.totalContributionsAllTime)} contributions all time, ${projectCount}+ studio projects`,
      draw: () => ({ w, h, bg: c.bg, decor, body, title: `GitHub Stats — ${fmtInt(stats.totalContributionsAllTime)} contributions` }),
    },
  ];
};
