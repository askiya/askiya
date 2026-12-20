import { accentText, CYCLE, PAL, R, ROW, GUTTER } from "../render/theme.mjs";
import { esc, pill, sq, truncate, wrapText } from "../render/svg.mjs";

const headerCard = ({ key, slot, group, kicker, heading, meta, alt }) => {
  const w = ROW - GUTTER * 2;
  const h = 84;
  return {
    key,
    slot,
    loud: false,
    alt,
    draw: (t) => {
      const accent = accentText(group, t);
      const body = `
        <text x="28" y="34" font-size="10.5" fill="${accent}" class="mono">${esc(kicker)}</text>
        <text x="28" y="62" font-size="24" fill="${t.text}" class="display">${esc(heading)}</text>
        ${pill(w - 178, 28, 150, 28, `fill="${t.tile}" stroke="${t.stroke}" stroke-width="1"`)}
        <text x="${w - 103}" y="46" text-anchor="middle" font-size="10.5" fill="${t.muted}" class="mono">${esc(meta)}</text>
      `;
      return { w, h, bg: t.surface, stroke: t.stroke, body, title: heading };
    },
  };
};

export const tiles = ({ profile, projectCount }) => {
  const cardW = ROW / 3 - GUTTER * 2;
  const cardH = 198;

  const list = (profile.featured_projects || []).slice(0, 9).map((proj, idx) => {
    const color = CYCLE[idx % CYCLE.length];
    const descLines = wrapText(proj.description, 32, 2);
    const chips = (proj.stack || []).slice(0, 3);

    return {
      key: `project-${proj.key}`,
      slot: "projects",
      loud: false,
      href: proj.url || profile.showcase3dUrl,
      alt: `${proj.name}: ${proj.description}`,
      draw: (t) => {
        const chipBg = t.name === "dark" ? "#223041" : "#E8EFF4";
        const chipFg = t.name === "dark" ? "#D5E4EF" : "#1E2F3D";
        const pillFg = color === PAL.amber || color === PAL.mint || color === PAL.cyan ? PAL.ink : "#FFFFFF";
        let cx = 20;
        const chipMarkup = chips
          .map((label) => {
            const cw = Math.max(46, Math.round(label.length * 6.4 + 18));
            if (cx + cw > cardW - 20) return "";
            const svg = `${sq(cx, 154, cw, 22, R.chip, `fill="${chipBg}"`)}<text x="${cx + cw / 2}" y="169" text-anchor="middle" font-size="9.5" fill="${chipFg}" class="mono">${esc(label)}</text>`;
            cx += cw + 6;
            return svg;
          })
          .join("");

        const body = `
          <!-- Accent top bar -->
          ${sq(20, 18, 36, 6, 3, `fill="${color}"`)}
          ${pill(cardW - 116, 12, 96, 22, `fill="${color}"`)}
          <text x="${cardW - 68}" y="27" text-anchor="middle" font-size="8.8" fill="${pillFg}" class="mono">${esc(truncate(proj.status, 14))}</text>

          <text x="20" y="56" font-size="9.8" fill="${t.faint}" class="mono">${esc(proj.category.toUpperCase())}</text>
          <text x="20" y="84" font-size="18.5" fill="${t.text}" class="display">${esc(truncate(proj.name, 21))}</text>
          <text x="20" y="109" font-size="12" fill="${t.muted}" class="sans">${esc(descLines[0] || "")}</text>
          <text x="20" y="126" font-size="12" fill="${t.muted}" class="sans">${esc(descLines[1] || "")}</text>
          ${chipMarkup}
        `;
        return { w: cardW, h: cardH, bg: t.surface, stroke: t.stroke, body, title: proj.name };
      },
    };
  });

  return [
    headerCard({
      key: "h-projects",
      slot: "h-projects",
      group: "projects",
      kicker: "ECOSYSTEM CATALOG · CURATED",
      heading: "Featured Products & Builds",
      meta: `${projectCount}+ TOTAL PROJECTS`,
      alt: "Featured Projects",
    }),
    ...list,
  ];
};
