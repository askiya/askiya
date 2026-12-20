import { accentText, R, ROW, GUTTER } from "../render/theme.mjs";
import { esc, pill, sq, wrapText } from "../render/svg.mjs";

export const tiles = ({ profile }) => {
  const w = ROW / 2 - GUTTER * 2;
  const h = 236;

  return [
    {
      key: "story",
      slot: "story-row",
      loud: false,
      href: profile.website,
      alt: `${profile.story.title} — ${profile.story.quote}`,
      draw: (t) => {
        const accent = accentText("story", t);
        const lines = wrapText(profile.story.quote, 56, 2);
        const chapters = profile.story.chapters.slice(0, 3);

        const items = chapters.map((ch, i) => {
          const cy = 126 + i * 33;
          const shortText = ch.text.length > 46 ? `${ch.text.slice(0, 45).trimEnd()}…` : ch.text;
          return `
            <g class="anim-rise" style="animation-delay:${(0.14 + i * 0.08).toFixed(2)}s">
              ${pill(24, cy, 68, 22, `fill="${t.tile}" stroke="${t.stroke}" stroke-width="1"`)}
              <text x="58" y="${cy + 14.5}" text-anchor="middle" font-size="9" fill="${accent}" class="mono">${esc(ch.tag)}</text>
              <text x="102" y="${cy + 14.5}" font-size="11.2" fill="${t.muted}" class="sans">${esc(shortText)}</text>
            </g>
          `;
        });

        const body = `
          <text x="24" y="34" font-size="11" fill="${accent}" class="mono">STORY · FASE 3M TO ECOSYSTEM</text>
          <text x="24" y="61" font-size="21" fill="${t.text}" class="display">${esc(profile.story.title)}</text>
          ${sq(24, 72, w - 48, 42, R.chip + 4, `fill="${t.tile}"`)}
          <text x="34" y="89" font-size="10.8" fill="${t.muted}" class="sans">${esc(lines[0] || "")}</text>
          <text x="34" y="105" font-size="10.8" fill="${t.muted}" class="sans">${esc(lines[1] || "")}</text>
          ${items.join("")}
        `;

        return { w, h, bg: t.surface, stroke: t.stroke, body, title: profile.story.title };
      },
    },
  ];
};
