import { accentText, CYCLE, R, ROW, GUTTER } from "../render/theme.mjs";
import { esc, sq } from "../render/svg.mjs";

export const tiles = ({ profile }) => {
  const w = ROW - GUTTER * 2;
  const h = 216;

  return [
    {
      key: "stack",
      slot: "stack",
      loud: false,
      alt: "Tech Stack & Tools used at Santriman Studios",
      draw: (t) => {
        const accent = accentText("stack", t);
        const groups = profile.stack || [];
        const rows = groups.map((grp, gIdx) => {
          const gy = 68 + gIdx * 48;
          let cx = 192;
          const chips = (grp.items || [])
            .map((item, iIdx) => {
              const cw = Math.max(48, Math.round(item.length * 6.2 + 24));
              if (cx + cw > w - 18) return "";
              const dotColor = CYCLE[(gIdx * 3 + iIdx) % CYCLE.length];
              const chip = `
                <g class="anim-rise" style="animation-delay:${(gIdx * 0.08 + iIdx * 0.03).toFixed(2)}s">
                  ${sq(cx, gy - 16, cw, 28, R.chip + 2, `fill="${t.tile}" stroke="${t.stroke}" stroke-width="1"`)}
                  <circle cx="${cx + 11}" cy="${gy - 2}" r="3.1" fill="${dotColor}"/>
                  <text x="${cx + 19}" y="${gy + 2}" font-size="10.2" fill="${t.text}" class="sans-b">${esc(item)}</text>
                </g>
              `;
              cx += cw + 6;
              return chip;
            })
            .join("");
          return `
            <text x="28" y="${gy + 2}" font-size="11.5" fill="${t.muted}" class="mono">${esc(grp.group.toUpperCase())}</text>
            ${chips}
          `;
        });

        const body = `
          <text x="28" y="34" font-size="10.5" fill="${accent}" class="mono">TECH STACK &amp; CREATIVE TOOLS</text>
          ${rows.join("")}
        `;
        return { w, h, bg: t.surface, stroke: t.stroke, body, title: "Tech Stack & Tools" };
      },
    },
  ];
};
