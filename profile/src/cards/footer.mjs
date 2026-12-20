import { PAL, ROW, GUTTER } from "../render/theme.mjs";
import { esc } from "../render/svg.mjs";
import { lucideIcon } from "../render/icons.mjs";

export const tiles = ({ profile }) => {
  const fw = ROW - GUTTER * 2;
  const fh = 128;

  const footerCard = {
    key: "footer",
    slot: "footer",
    loud: true,
    href: profile.website,
    alt: "Let's build digital solutions together with Santriman Studios",
    draw: () => {
      const body = `
        <text x="${fw / 2}" y="44" text-anchor="middle" font-size="12" fill="${PAL.teal}" class="mono anim-fade">Santriman Studios · github.com/${esc(profile.handle)}</text>
        <text x="${fw / 2}" y="80" text-anchor="middle" font-size="28" fill="#F5F6F8" class="display anim-rise">Let&apos;s build something practical together</text>
        <text x="${fw / 2}" y="105" text-anchor="middle" font-size="13" fill="#9CA3AF" class="sans anim-fade" style="animation-delay:0.1s">Web apps · Google Apps Script · AI automation · Visual &amp; 3D systems</text>
      `;
      return { w: fw, h: fh, bg: "#0B0D10", stroke: "#20252E", body, title: "Santriman Studios Footer" };
    },
  };

  // Unslop button hierarchy: 1 crisp primary off-white action + 2 quiet dark hairline actions (no rainbow circus!)
  const cw = ROW / 3 - GUTTER * 2;
  const ch = 60;
  const ctas = [
    { key: "cta-3d", label: "Open 3D showcase", primary: true, icon: "box", href: profile.showcase3dUrl },
    { key: "cta-website", label: "Visit santriman.com", primary: false, icon: "globe", href: profile.website },
    { key: "cta-youtube", label: "Watch on YouTube", primary: false, icon: "play", href: "https://www.youtube.com/@SantriManOfficial-cf6tf" },
  ].map((item, idx) => ({
    key: item.key,
    slot: "cta",
    loud: false,
    href: item.href,
    alt: item.label,
    draw: (t) => {
      const bg = item.primary ? t.btnBg : t.surface;
      const fg = item.primary ? t.btnFg : t.text;
      const stroke = item.primary ? null : t.stroke;
      const delay = (0.06 + idx * 0.06).toFixed(2);
      const body = `
        <g class="anim-rise" style="animation-delay:${delay}s">
          ${lucideIcon(item.icon, 26, 21, 17, item.primary ? fg : t.muted, 1.75)}
          <text x="54" y="34.5" font-size="13.5" fill="${fg}" class="sans-b">${esc(item.label)}</text>
          <g class="${item.primary ? "anim-arrow-loop" : ""}">${lucideIcon("arrow-up-right", cw - 40, 22, 16, item.primary ? fg : t.faint, 1.75)}</g>
        </g>
      `;
      return { w: cw, h: ch, bg, stroke, body, title: item.label, radius: 18 };
    },
  }));

  return [footerCard, ...ctas];
};
