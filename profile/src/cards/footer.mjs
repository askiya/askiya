import { LOUD, PAL, ROW, GUTTER } from "../render/theme.mjs";
import { esc, pill } from "../render/svg.mjs";
import { iconSvg } from "../render/icons.mjs";

export const tiles = ({ profile }) => {
  const fw = ROW - GUTTER * 2;
  const fh = 128;
  const c = LOUD.footer;

  const footerCard = {
    key: "footer",
    slot: "footer",
    loud: true,
    href: profile.website,
    alt: "Let's build digital solutions together with Santriman Studios",
    draw: () => {
      const decor = `
        <circle cx="80" cy="140" r="120" fill="${PAL.cyan}" fill-opacity="0.1"/>
        <circle cx="${fw - 60}" cy="-10" r="130" fill="${PAL.cobalt}" fill-opacity="0.14"/>
      `;
      const body = `
        <text x="${fw / 2}" y="46" text-anchor="middle" font-size="11" fill="${PAL.cyan}" class="mono">SANTRIMAN STUDIOS · ASKIYA</text>
        <text x="${fw / 2}" y="82" text-anchor="middle" font-size="28" fill="${c.fg}" class="display">Let&apos;s build something impactful together.</text>
        <text x="${fw / 2}" y="106" text-anchor="middle" font-size="12.5" fill="${c.sub}" class="sans">Web Apps · Google Apps Script · AI Automation · Visual &amp; 3D Identity</text>
      `;
      return { w: fw, h: fh, bg: c.bg, stroke: "#1E3040", decor, body, title: "Santriman Studios Footer" };
    },
  };

  const cw = ROW / 3 - GUTTER * 2;
  const ch = 64;
  const ctas = [
    { key: "cta-3d", label: "3D SHOWCASE", bg: PAL.cyan, fg: PAL.ink, icon: "cube", href: profile.showcase3dUrl },
    { key: "cta-website", label: "SANTRIMAN.COM", bg: PAL.cobalt, fg: "#FFFFFF", icon: "globe", href: profile.website },
    { key: "cta-youtube", label: "YOUTUBE CHANNEL", bg: PAL.coral, fg: "#FFFFFF", icon: "youtube", href: "https://www.youtube.com/@SantriManOfficial-cf6tf" },
  ].map((item) => ({
    key: item.key,
    slot: "cta",
    loud: true,
    href: item.href,
    alt: item.label,
    draw: () => {
      const body = `
        ${iconSvg(item.icon, cw / 2 - 76, 22, 20, item.fg)}
        <text x="${cw / 2 + 12}" y="37" text-anchor="middle" font-size="12" fill="${item.fg}" class="mono">${esc(item.label)}</text>
      `;
      return { w: cw, h: ch, bg: item.bg, body, title: item.label, radius: 22 };
    },
  }));

  return [footerCard, ...ctas];
};
