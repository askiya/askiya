import { LOUD, PAL, ROW, GUTTER } from "../render/theme.mjs";
import { esc, pill } from "../render/svg.mjs";
import { iconSvg } from "../render/icons.mjs";

export const tiles = ({ profile, projectCount }) => {
  const w = ROW - GUTTER * 2;
  const h = 158;
  const c = LOUD.showcase3d;

  const decor = `
    <defs>
      <radialGradient id="s3d-glow" cx="82%" cy="50%" r="42%">
        <stop offset="0%" stop-color="${PAL.cyan}" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="${c.bg}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect x="0" y="0" width="${w + GUTTER * 2}" height="${h + GUTTER * 2}" fill="url(#s3d-glow)"/>
    <!-- Isometric wireframe cubes floating right side -->
    <g transform="translate(${w - 175}, 82)" class="anim-float">
      <polygon points="0,-46 42,-24 0,-2 -42,-24" fill="${PAL.cyan}" fill-opacity="0.24" stroke="${PAL.cyan}" stroke-width="1.4"/>
      <polygon points="0,-2 42,-24 42,24 0,46" fill="${PAL.cobalt}" fill-opacity="0.35" stroke="${PAL.sky}" stroke-width="1.2"/>
      <polygon points="0,-2 -42,-24 -42,24 0,46" fill="${PAL.teal}" fill-opacity="0.3" stroke="${PAL.mint}" stroke-width="1.2"/>
    </g>
    <g transform="translate(${w - 92}, 52) scale(0.45)" class="anim-float-alt">
      <polygon points="0,-46 42,-24 0,-2 -42,-24" fill="${PAL.mint}" fill-opacity="0.32" stroke="${PAL.mint}" stroke-width="2"/>
      <polygon points="0,-2 42,-24 42,24 0,46" fill="${PAL.sky}" fill-opacity="0.32" stroke="${PAL.cyan}" stroke-width="1.8"/>
      <polygon points="0,-2 -42,-24 -42,24 0,46" fill="${PAL.cobalt}" fill-opacity="0.38" stroke="${PAL.cyan}" stroke-width="1.8"/>
    </g>
  `;

  const body = `
    <text x="32" y="38" font-size="10.5" fill="${PAL.cyan}" class="mono">INTERACTIVE 3D WEB · LAYER 2</text>
    <text x="32" y="76" font-size="29" fill="${c.fg}" class="display">Explore ${projectCount}+ Builds in 3D &amp; Motion</text>
    <text x="32" y="102" font-size="13.5" fill="${c.sub}" class="sans">Full Framer Motion transitions · Three.js 3D sculpture &quot;S&quot; logo · live GitHub stats sync</text>

    ${pill(32, 114, 246, 30, `fill="${PAL.cyan}"`)}
    ${iconSvg("cube", 48, 120, 17, PAL.ink)}
    <text x="74" y="133" font-size="11" fill="${PAL.ink}" class="mono">LAUNCH 3D SHOWCASE ↗</text>
  `;

  return [
    {
      key: "showcase-3d",
      slot: "showcase-3d",
      loud: true,
      href: profile.showcase3dUrl,
      alt: `Launch Interactive 3D & Framer Motion Portfolio showcasing ${projectCount}+ Santriman Studios projects`,
      draw: () => ({ w, h, bg: c.bg, stroke: "#1E3A4D", decor, body, title: "Interactive 3D Portfolio Showcase" }),
    },
  ];
};
