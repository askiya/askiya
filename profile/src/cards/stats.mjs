import { LOUD, PAL, R, ROW, GUTTER } from "../render/theme.mjs";
import { esc, fmtInt, rollNumber, sq } from "../render/svg.mjs";
import { lucideIcon } from "../render/icons.mjs";

export const ROW_H = 496;

const computeMonthly = (days = []) => {
  const map = new Map();
  for (const d of days) {
    const key = String(d.date || "").slice(0, 7);
    if (!key) continue;
    map.set(key, (map.get(key) || 0) + Number(d.count || 0));
  }
  return [...map.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(-12);
};

export const tiles = ({ profile, stats, projectCount }) => {
  const w = ROW / 2 - GUTTER * 2;
  const h = ROW_H;
  const c = LOUD.stats;
  const P = 28;

  const monthly = computeMonthly(stats.days);
  const maxMonth = Math.max(1, ...monthly.map(([, v]) => v));
  const monthLetters = "JFMAMJJASOND";

  // 12-month animated bar chart
  const chartY = 196;
  const chartH = 92;
  const barGap = 6;
  const barW = (w - P * 2 - barGap * (monthly.length - 1)) / Math.max(1, monthly.length);

  const bars = monthly
    .map(([ym, val], i) => {
      const bh = val === 0 ? 4 : Math.max(6, Math.round((val / maxMonth) * chartH));
      const bx = P + i * (barW + barGap);
      const by = chartY + chartH - bh;
      const isPeak = val === maxMonth && val > 0;
      const monthIdx = Math.max(0, Math.min(11, Number(ym.slice(5, 7)) - 1));
      const delay = (0.35 + i * 0.04).toFixed(2);
      const waveDelay = (1.4 + i * 0.14).toFixed(2);
      return `
        ${sq(bx, by, barW, bh, 5, `fill="${isPeak ? PAL.mint : "#FFFFFF"}" fill-opacity="${isPeak ? "1" : "0.28"}" class="anim-bar-loop" style="--d:${delay}s;--w:${waveDelay}s"`)}
        <text x="${(bx + barW / 2).toFixed(1)}" y="${chartY + chartH + 17}" text-anchor="middle" font-size="10" fill="${isPeak ? PAL.mint : c.sub}" class="mono">${monthLetters[monthIdx]}</text>
      `;
    })
    .join("");

  // 2x3 concentric sub-tiles with Lucide stroke icons
  const metrics = [
    { label: "Studio builds", val: `${projectCount}+`, icon: "layers" },
    { label: "Active days", val: fmtInt(stats.streaks?.activeDays), icon: "calendar" },
    { label: "Best day", val: fmtInt(stats.streaks?.maxDay?.count), icon: "flame" },
    { label: "Own repos", val: fmtInt(stats.ownRepoCount), icon: "folder-git-2" },
    { label: "Stars earned", val: fmtInt(stats.ownStars), icon: "star" },
    { label: "Followers", val: fmtInt(stats.followers), icon: "users" },
  ];

  const tileGap = 10;
  const tw = (w - P * 2 - tileGap * 2) / 3;
  const th = 74;
  const gridTop = h - P - th * 2 - tileGap;

  const gridMarkup = metrics
    .map((m, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const tx = P + col * (tw + tileGap);
      const ty = gridTop + row * (th + tileGap);
      const delay = (0.45 + i * 0.05).toFixed(2);
      return `
        <g class="anim-rise" style="animation-delay:${delay}s">
          ${sq(tx, ty, tw, th, R.tile, `fill="#FFFFFF" fill-opacity="0.12"`)}
          ${lucideIcon(m.icon, tx + 12, ty + 12, 13, c.sub, 1.7)}
          <text x="${tx + 30}" y="${ty + 22}" font-size="10.5" fill="${c.sub}" class="sans">${esc(m.label)}</text>
          <text x="${tx + 12}" y="${ty + 56}" font-size="25" fill="${c.fg}" class="display">${esc(m.val)}</text>
        </g>
      `;
    })
    .join("");

  const decor = `
    <circle cx="${w - 18}" cy="24" r="145" fill="#FFFFFF" fill-opacity="0.06"/>
    <circle cx="${w - 18}" cy="24" r="95" fill="none" stroke="#FFFFFF" stroke-opacity="0.12" stroke-width="1" stroke-dasharray="4 8" class="anim-orbit"/>
  `;

  const body = `
    ${lucideIcon("activity", P, P - 2, 15, PAL.mint, 1.8)}
    <text x="${P + 22}" y="${P + 10}" font-size="12" fill="${PAL.mint}" class="mono">GitHub · since 2023</text>

    <!-- Giant Odometer Roll Number -->
    ${rollNumber({ id: "contribs", value: stats.totalContributionsAllTime, x: P - 2, y: 122, fontSize: 78, fill: c.fg, delayBase: 0.12 })}
    <text x="${P}" y="150" font-size="18" fill="${c.fg}" class="title">contributions, all time</text>
    <text x="${P}" y="172" font-size="12" fill="${c.sub}" class="mono">+${fmtInt(stats.totalContributionsLastYear)} in the last 12 months</text>

    <!-- 12-month bar chart -->
    ${bars}

    <!-- 2x3 concentric metrics -->
    ${gridMarkup}
  `;

  return [
    {
      key: "stats",
      slot: "stats",
      loud: true,
      href: `https://github.com/${profile.handle}`,
      alt: `GitHub stats: ${fmtInt(stats.totalContributionsAllTime)} contributions all time`,
      draw: () => ({ w, h, bg: c.bg, decor, body, title: `GitHub stats — ${fmtInt(stats.totalContributionsAllTime)} contributions` }),
    },
  ];
};
