import { PAL, ROW, GUTTER } from "../render/theme.mjs";
import { esc, wrapText } from "../render/svg.mjs";

export const tiles = ({ profile }) => {
  const w = ROW - GUTTER * 2;
  const h = 112;
  const P = 28;

  return [
    {
      key: "now",
      slot: "now",
      loud: false,
      href: profile.website,
      alt: `Now: ${profile.now}`,
      draw: (t) => {
        const lines = wrapText(profile.now, 78, 2);
        const body = `
          <circle cx="${P + 5}" cy="32" r="4.5" fill="${PAL.mint}" class="anim-pulse"/>
          <circle cx="${P + 5}" cy="32" r="4" fill="${t.accent}"/>
          <text x="${P + 18}" y="36" font-size="12" fill="${t.accent}" class="mono">Now · Current focus</text>
          <rect x="${P + 162}" y="25" width="6" height="12" fill="${t.accent}" class="anim-caret"/>
          <text x="${P}" y="66" font-size="15.5" fill="${t.text}" class="sans-b anim-rise">${esc(lines[0] || "")}</text>
          ${lines[1] ? `<text x="${P}" y="88" font-size="15.5" fill="${t.muted}" class="sans anim-rise" style="animation-delay:0.08s">${esc(lines[1])}</text>` : ""}
        `;
        return { w, h, bg: t.surface, stroke: t.stroke, body, title: `Now — ${profile.now}` };
      },
    },
  ];
};
