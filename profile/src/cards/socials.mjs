import { accentText, CYCLE, PAL, R, ROW, GUTTER } from "../render/theme.mjs";
import { esc, sq } from "../render/svg.mjs";
import { iconSvg } from "../render/icons.mjs";

export const tiles = ({ profile }) => {
  const wHeader = ROW - GUTTER * 2;
  const header = {
    key: "h-connect",
    slot: "h-connect",
    loud: false,
    alt: "Connect with Santriman Studios",
    draw: (t) => {
      const accent = accentText("connect", t);
      const body = `
        <text x="28" y="32" font-size="10.5" fill="${accent}" class="mono">CHANNELS &amp; COLLABORATION</text>
        <text x="28" y="58" font-size="22" fill="${t.text}" class="display">Connect with Santriman Studios</text>
      `;
      return { w: wHeader, h: 74, bg: t.surface, stroke: t.stroke, body, title: "Connect with Santriman Studios" };
    },
  };

  const cardW = ROW / 4 - GUTTER * 2;
  const cardH = 88;
  const socialCards = (profile.socials || []).map((soc, idx) => {
    const accent = CYCLE[idx % CYCLE.length];
    return {
      key: `social-${soc.icon}`,
      slot: "socials",
      loud: false,
      href: soc.url,
      alt: `${soc.label}: ${soc.handle}`,
      draw: (t) => {
        const iconFg = accent === PAL.mint || accent === PAL.cyan || accent === PAL.amber ? PAL.ink : "#FFFFFF";
        const body = `
          ${sq(16, 20, 44, 44, R.tile - 2, `fill="${accent}"`)}
          ${iconSvg(soc.icon, 27, 31, 22, iconFg)}
          <text x="72" y="39" font-size="14" fill="${t.text}" class="display">${esc(soc.label)}</text>
          <text x="72" y="57" font-size="10.5" fill="${t.muted}" class="mono">${esc(soc.handle)}</text>
        `;
        return { w: cardW, h: cardH, bg: t.surface, stroke: t.stroke, body, title: `${soc.label} — ${soc.handle}` };
      },
    };
  });

  return [header, ...socialCards];
};
