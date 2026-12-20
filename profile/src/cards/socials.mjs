import { R, ROW, GUTTER } from "../render/theme.mjs";
import { esc, sq } from "../render/svg.mjs";
import { lucideIcon } from "../render/icons.mjs";

export const tiles = ({ profile }) => {
  const wHeader = ROW - GUTTER * 2;
  const P = 28;
  const header = {
    key: "h-connect",
    slot: "h-connect",
    loud: false,
    alt: "Connect with Santriman Studios",
    draw: (t) => {
      const body = `
        ${lucideIcon("send", P, 22, 15, t.muted, 1.75)}
        <text x="${P + 22}" y="34" font-size="12" fill="${t.muted}" class="mono">Channels &amp; collaboration</text>
        <text x="${P}" y="60" font-size="23" fill="${t.text}" class="display anim-rise">Connect with Santriman Studios</text>
      `;
      return { w: wHeader, h: 78, bg: t.surface, stroke: t.stroke, body, title: "Connect with Santriman Studios" };
    },
  };

  // Unslop Icons Rule: one Lucide icon set at one size (18px, 1.75 stroke) tinted to text role — ZERO rainbow boxes!
  const cardW = ROW / 4 - GUTTER * 2;
  const cardH = 88;
  const socialCards = (profile.socials || []).map((soc, idx) => ({
    key: `social-${soc.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    slot: "socials",
    loud: false,
    href: soc.url,
    alt: `${soc.label}: ${soc.handle}`,
    draw: (t) => {
      const delay = (0.05 + idx * 0.04).toFixed(2);
      const body = `
        <g class="anim-rise" style="animation-delay:${delay}s">
          ${sq(16, 22, 42, 42, R.tile - 2, `fill="${t.tile}" stroke="${t.stroke}" stroke-width="1"`)}
          ${lucideIcon(soc.icon, 28, 34, 18, idx === 0 ? t.accent : t.text, 1.75)}
          <text x="68" y="40" font-size="14" fill="${t.text}" class="title">${esc(soc.label)}</text>
          <text x="68" y="57" font-size="10.5" fill="${t.muted}" class="mono">${esc(soc.handle)}</text>
          ${lucideIcon("arrow-up-right", cardW - 28, 16, 13, t.faint, 1.7)}
        </g>
      `;
      return { w: cardW, h: cardH, bg: t.surface, stroke: t.stroke, body, title: `${soc.label} — ${soc.handle}` };
    },
  }));

  return [header, ...socialCards];
};
