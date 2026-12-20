import { accentText, PAL, ROW, GUTTER } from "../render/theme.mjs";
import { esc, wrapText } from "../render/svg.mjs";

export const tiles = ({ profile }) => {
  const w = ROW - GUTTER * 2;
  const h = 112;

  return [
    {
      key: "now",
      slot: "now",
      loud: false,
      href: profile.website,
      alt: `Now: ${profile.now}`,
      draw: (t) => {
        const accent = accentText("now", t);
        const lines = wrapText(profile.now, 76, 2);
        const body = `
          <circle cx="38" cy="36" r="5" fill="${PAL.mint}" opacity="0.7" class="anim-pulse"/>
          <circle cx="38" cy="36" r="4.5" fill="${t.name === "dark" ? PAL.mint : PAL.teal}"/>
          <text x="54" y="40" font-size="11" fill="${accent}" class="mono">NOW · CURRENT FOCUS</text>
          <text x="32" y="69" font-size="16" fill="${t.text}" class="sans-b">${esc(lines[0] || "")}</text>
          ${lines[1] ? `<text x="32" y="91" font-size="16" fill="${t.muted}" class="sans">${esc(lines[1])}</text>` : ""}
        `;
        return { w, h, bg: t.surface, stroke: t.stroke, body, title: `Now — ${profile.now}` };
      },
    },
  ];
};
