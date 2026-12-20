import { R, ROW, GUTTER } from "../render/theme.mjs";
import { esc, sq, wrapText } from "../render/svg.mjs";
import { lucideIcon } from "../render/icons.mjs";

export const tiles = ({ profile }) => {
  const w = ROW / 2 - GUTTER * 2;
  const h = 252;
  const P = 28;

  return [
    {
      key: "story",
      slot: "story-row",
      loud: false,
      href: profile.website,
      alt: `${profile.story.title} — ${profile.story.quote}`,
      draw: (t) => {
        const quoteLines = wrapText(profile.story.quote, 52, 2);
        const chapters = profile.story.chapters.slice(0, 3);
        const labels = ["Origin", "Fase 3M", "Evolusi"];

        // Vertical timeline line drawn cleanly with stroke animation
        const timelineLine = `<line x1="${P + 6}" y1="142" x2="${P + 6}" y2="216" stroke="${t.stroke}" stroke-width="1.5" stroke-dasharray="100" class="anim-draw" style="--len:100;--end:0;animation-delay:0.2s"/>`;

        const items = chapters.map((ch, i) => {
          const cy = 144 + i * 34;
          const shortText = ch.text.length > 44 ? `${ch.text.slice(0, 43).trimEnd()}…` : ch.text;
          const isLast = i === chapters.length - 1;
          return `
            <g class="anim-rise" style="animation-delay:${(0.22 + i * 0.08).toFixed(2)}s">
              <circle cx="${P + 6}" cy="${cy - 4}" r="4" fill="${isLast ? t.accent : t.muted}"/>
              <text x="${P + 20}" y="${cy}" font-size="11.5" fill="${t.text}" class="sans-b">${esc(labels[i] || ch.tag)}</text>
              <text x="${P + 84}" y="${cy}" font-size="11.5" fill="${t.muted}" class="sans">${esc(shortText)}</text>
            </g>
          `;
        });

        const body = `
          ${lucideIcon("book-open", P, P - 2, 15, t.muted, 1.75)}
          <text x="${P + 22}" y="${P + 10}" font-size="12" fill="${t.muted}" class="mono">Studio story</text>
          <text x="${P}" y="68" font-size="22" fill="${t.text}" class="display">${esc(profile.story.title)}</text>

          ${sq(P, 80, w - P * 2, 42, R.tile - 4, `fill="${t.tile}" stroke="${t.stroke}" stroke-width="1"`)}
          <text x="${P + 12}" y="97" font-size="11" fill="${t.muted}" class="sans">${esc(quoteLines[0] || "")}</text>
          <text x="${P + 12}" y="113" font-size="11" fill="${t.muted}" class="sans">${esc(quoteLines[1] || "")}</text>

          ${timelineLine}
          ${items.join("")}
        `;

        return { w, h, bg: t.surface, stroke: t.stroke, body, title: profile.story.title };
      },
    },
  ];
};
