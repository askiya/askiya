import { ROW, GUTTER } from "../render/theme.mjs";
import { esc } from "../render/svg.mjs";
import { lucideIcon, skillIcon } from "../render/icons.mjs";

export const tiles = ({ profile }) => {
  const w = ROW - GUTTER * 2;
  const h = 258;
  const P = 28;
  const groups = Object.entries(profile.skillicons || {});

  return [
    {
      key: "stack",
      slot: "stack",
      loud: false,
      alt: `Tech stack: ${groups.flatMap(([, ids]) => ids).join(", ")}`,
      draw: (t) => {
        const iconSize = 48;
        const iconGap = 18;
        const maxCols = Math.max(...groups.map(([, ids]) => ids.length), 1);
        const gridW = maxCols * iconSize + (maxCols - 1) * iconGap;
        const startX = w - P - gridW - 8;
        let idxGlobal = 0;

        const rows = groups
          .map(([label, ids], gIdx) => {
            const ry = 74 + gIdx * 62;
            const iconsMarkup = ids
              .map((id, i) => {
                const ix = startX + i * (iconSize + iconGap);
                const delay = (0.06 + idxGlobal * 0.028).toFixed(3);
                const floatDelay = (0.8 + i * 0.22 + gIdx * 0.35).toFixed(2);
                idxGlobal += 1;
                return `<g class="anim-icon-loop" style="--d:${delay}s;--f:${floatDelay}s">${skillIcon(id, t.name, ix, ry - 22, iconSize, `${gIdx}_${i}`)}</g>`;
              })
              .join("");

            return `
              <text x="${P}" y="${ry + 4}" font-size="13.5" fill="${t.text}" class="title">${esc(label)}</text>
              ${iconsMarkup}
            `;
          })
          .join("");

        const body = `
          ${lucideIcon("cpu", P, 22, 15, t.muted, 1.75)}
          <text x="${P + 22}" y="34" font-size="12" fill="${t.muted}" class="mono">Tech stack &amp; creative tools</text>
          ${rows}
        `;
        return { w, h, bg: t.surface, stroke: t.stroke, body, title: "Tech stack and creative tools" };
      },
    },
  ];
};
