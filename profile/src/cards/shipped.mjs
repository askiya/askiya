import { accentText, LANG_COLORS, PAL, ROW, GUTTER } from "../render/theme.mjs";
import { esc, pill, truncate } from "../render/svg.mjs";

export const tiles = ({ profile, stats }) => {
  const excluded = new Set(profile.projects_auto?.exclude || []);
  const limit = profile.projects_auto?.limit || 4;
  const recentRepos = (stats.repos || [])
    .filter((r) => !excluded.has(r.name))
    .slice(0, limit);

  const wHeader = ROW - GUTTER * 2;
  const header = {
    key: "h-shipped",
    slot: "h-shipped",
    loud: false,
    alt: "Recently Shipped Public Repositories",
    draw: (t) => {
      const accent = accentText("shipped", t);
      const body = `
        <text x="28" y="34" font-size="10.5" fill="${accent}" class="mono">AUTO-SYNCED FROM GITHUB API</text>
        <text x="28" y="62" font-size="24" fill="${t.text}" class="display">Recently Shipped Public Repos</text>
        ${pill(wHeader - 186, 28, 158, 28, `fill="${t.tile}" stroke="${t.stroke}" stroke-width="1"`)}
        <text x="${wHeader - 107}" y="46" text-anchor="middle" font-size="10.5" fill="${t.muted}" class="mono">${stats.ownRepoCount} OWN · ${stats.forkRepoCount} FORKS</text>
      `;
      return { w: wHeader, h: 84, bg: t.surface, stroke: t.stroke, body, title: "Recently Shipped Public Repos" };
    },
  };

  const w = ROW / 2 - GUTTER * 2;
  const h = 114;
  const cards = recentRepos.map((repo) => {
    const lang = repo.language || "Code";
    const dotColor = LANG_COLORS[lang] || PAL.cyan;
    const pushed = (repo.pushedAt || "").slice(0, 10) || "2026";
    const desc = repo.description || "Open repository in the Santriman Studios ecosystem.";

    return {
      key: `shipped-${repo.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      slot: "shipped",
      loud: false,
      href: repo.url,
      alt: `${repo.name} (${lang}) — ${desc}`,
      draw: (t) => {
        const body = `
          <circle cx="28" cy="30" r="5" fill="${dotColor}"/>
          <text x="41" y="34" font-size="10.5" fill="${t.muted}" class="mono">${esc(lang.toUpperCase())}</text>
          <text x="${w - 22}" y="34" text-anchor="end" font-size="10.5" fill="${t.faint}" class="mono">${esc(pushed)}</text>
          <text x="22" y="64" font-size="18" fill="${t.text}" class="display">${esc(truncate(repo.name, 26))}</text>
          <text x="22" y="88" font-size="11.5" fill="${t.muted}" class="sans">${esc(truncate(desc, 48))}</text>
          ${repo.stars > 0 ? `${pill(w - 68, 72, 46, 22, `fill="${t.tile}" stroke="${t.stroke}" stroke-width="1"`)}<text x="${w - 45}" y="87" text-anchor="middle" font-size="10" fill="${t.text}" class="mono">★ ${repo.stars}</text>` : ""}
        `;
        return { w, h, bg: t.surface, stroke: t.stroke, body, title: repo.name };
      },
    };
  });

  return [header, ...cards];
};
