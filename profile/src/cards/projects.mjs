import { PAL, R, ROW, GUTTER } from "../render/theme.mjs";
import { esc, sq, truncate, wrapText } from "../render/svg.mjs";
import { lucideIcon } from "../render/icons.mjs";

const headerCard = ({ key, slot, icon, kicker, heading, meta, alt }) => {
  const w = ROW - GUTTER * 2;
  const h = 84;
  const P = 28;
  return {
    key,
    slot,
    loud: false,
    alt,
    draw: (t) => {
      const body = `
        ${lucideIcon(icon, P, 22, 15, t.muted, 1.75)}
        <text x="${P + 22}" y="34" font-size="12" fill="${t.muted}" class="mono">${esc(kicker)}</text>
        <text x="${P}" y="62" font-size="24" fill="${t.text}" class="display anim-rise">${esc(heading)}</text>
        <text x="${w - P}" y="58" text-anchor="end" font-size="12" fill="${t.faint}" class="mono">${esc(meta)}</text>
      `;
      return { w, h, bg: t.surface, stroke: t.stroke, body, title: heading };
    },
  };
};

export const tiles = ({ profile, projectCount }) => {
  const cardW = ROW / 3 - GUTTER * 2;
  const cardH = 204;
  const P = 22;

  const list = (profile.featured_projects || []).slice(0, 9).map((proj, idx) => {
    const descLines = wrapText(proj.description, 32, 2);
    const chips = (proj.stack || []).slice(0, 3);
    const isLive = /live|public/i.test(proj.status);
    const cleanStatus = proj.status
      .replace("PUBLIC · ", "Public · ")
      .replace("PUBLIC", "Public")
      .replace("LIVE APP", "Live")
      .replace("STUDIO BUILD", "Studio");

    return {
      key: `project-${proj.key}`,
      slot: "projects",
      loud: false,
      href: proj.url || profile.showcase3dUrl,
      alt: `${proj.name}: ${proj.description}`,
      draw: (t) => {
        let cx = P;
        const chipMarkup = chips
          .map((label) => {
            const cw = Math.max(46, Math.round(label.length * 6.3 + 18));
            if (cx + cw > cardW - P) return "";
            const svg = `${sq(cx, 158, cw, 22, R.chip, `fill="${t.tile}" stroke="${t.stroke}" stroke-width="1"`)}<text x="${cx + cw / 2}" y="172.5" text-anchor="middle" font-size="10" fill="${t.muted}" class="mono">${esc(label)}</text>`;
            cx += cw + 6;
            return svg;
          })
          .join("");

        const delay = (0.06 + (idx % 3) * 0.06).toFixed(2);
        const body = `
          <g class="anim-rise" style="animation-delay:${delay}s">
            <!-- Quiet status dot (live pulse on public/live projects) + uniform Lucide arrow -->
            ${isLive ? `<circle cx="${P + 4}" cy="26" r="3.5" fill="${t.accent}" class="anim-pulse"/>` : ""}
            <circle cx="${P + 4}" cy="26" r="3.5" fill="${isLive ? t.accent : t.faint}"/>
            <text x="${P + 14}" y="30" font-size="11" fill="${isLive ? t.accent : t.muted}" class="mono">${esc(cleanStatus)}</text>
            <g class="${isLive ? "anim-arrow-loop" : ""}">${lucideIcon("arrow-up-right", cardW - P - 16, 18, 16, t.faint, 1.7)}</g>

            <text x="${P}" y="58" font-size="11.5" fill="${t.faint}" class="sans">${esc(proj.category)}</text>
            <text x="${P}" y="86" font-size="19" fill="${t.text}" class="display">${esc(truncate(proj.name, 20))}</text>
            <text x="${P}" y="112" font-size="12.5" fill="${t.muted}" class="sans">${esc(descLines[0] || "")}</text>
            <text x="${P}" y="130" font-size="12.5" fill="${t.muted}" class="sans">${esc(descLines[1] || "")}</text>
            ${chipMarkup}
          </g>
        `;
        return { w: cardW, h: cardH, bg: t.surface, stroke: t.stroke, body, title: proj.name };
      },
    };
  });

  return [
    headerCard({
      key: "h-projects",
      slot: "h-projects",
      icon: "layers",
      kicker: "Curated ecosystem",
      heading: "Featured products & builds",
      meta: `${projectCount} cataloged projects`,
      alt: "Featured products and builds",
    }),
    ...list,
  ];
};
