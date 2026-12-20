import { LANG_COLORS, PAL, ROW, GUTTER } from "../render/theme.mjs";
import { esc, truncate } from "../render/svg.mjs";
import { lucideIcon } from "../render/icons.mjs";

export const tiles = ({ profile, stats }) => {
  const excluded = new Set(profile.projects_auto?.exclude || []);
  const limit = profile.projects_auto?.limit || 4;
  const recentRepos = (stats.repos || [])
    .filter((r) => !excluded.has(r.name))
    .slice(0, limit);

  const wHeader = ROW - GUTTER * 2;
  const P = 28;
  const header = {
    key: "h-shipped",
    slot: "h-shipped",
    loud: false,
    alt: "Recently shipped public repositories",
    draw: (t) => {
      const body = `
        ${lucideIcon("folder-git-2", P, 22, 15, t.muted, 1.75)}
        <text x="${P + 22}" y="34" font-size="12" fill="${t.muted}" class="mono">Synced from GitHub API</text>
        <text x="${P}" y="62" font-size="24" fill="${t.text}" class="display anim-rise">Recently shipped public repos</text>
        <text x="${wHeader - P}" y="58" text-anchor="end" font-size="12" fill="${t.faint}" class="mono">${stats.ownRepoCount} own · ${stats.forkRepoCount} forks</text>
      `;
      return { w: wHeader, h: 84, bg: t.surface, stroke: t.stroke, body, title: "Recently shipped public repos" };
    },
  };

  const w = ROW / 2 - GUTTER * 2;
  const h = 116;
  const cards = recentRepos.map((repo, idx) => {
    const lang = repo.language || "Code";
    const dotColor = LANG_COLORS[lang] || PAL.teal;
    const pushed = (repo.pushedAt || "").slice(0, 10) || "2026";
    const desc = repo.description || "Open repository in the Santriman Studios ecosystem";

    return {
      key: `shipped-${repo.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      slot: "shipped",
      loud: false,
      href: repo.url,
      alt: `${repo.name} (${lang}) — ${desc}`,
      draw: (t) => {
        const delay = (0.08 + idx * 0.06).toFixed(2);
        const body = `
          <g class="anim-rise" style="animation-delay:${delay}s">
            <circle cx="28" cy="28" r="4" fill="${dotColor}"/>
            <text x="40" y="32" font-size="11.5" fill="${t.muted}" class="mono">${esc(lang)}</text>
            <text x="${w - 44}" y="32" text-anchor="end" font-size="11" fill="${t.faint}" class="mono">${esc(pushed)}</text>
            ${lucideIcon("arrow-up-right", w - 36, 20, 15, t.faint, 1.7)}

            <text x="24" y="64" font-size="18.5" fill="${t.text}" class="display">${esc(truncate(repo.name, 26))}</text>
            <text x="24" y="88" font-size="12" fill="${t.muted}" class="sans">${esc(truncate(desc, 48))}</text>
            ${repo.stars > 0 ? `${lucideIcon("star", w - 62, 76, 13, t.accent, 1.75)}<text x="${w - 44}" y="87" font-size="11.5" fill="${t.text}" class="mono">${repo.stars}</text>` : ""}
          </g>
        `;
        return { w, h, bg: t.surface, stroke: t.stroke, body, title: repo.name };
      },
    };
  });

  return [header, ...cards];
};
