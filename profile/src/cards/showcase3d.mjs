import { PAL, ROW, GUTTER } from "../render/theme.mjs";
import { esc, santrimanSculpture, sq } from "../render/svg.mjs";
import { lucideIcon } from "../render/icons.mjs";

export const tiles = ({ profile, projectCount }) => {
  const w = ROW - GUTTER * 2;
  const h = 164;
  const P = 32;

  const decor = `
    <g transform="translate(${w - 132}, ${h / 2})">
      <circle r="68" fill="none" stroke="#FFFFFF" stroke-opacity="0.06" stroke-width="1"/>
      <circle r="52" fill="none" stroke="${PAL.teal}" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="4 7" class="anim-orbit"/>
    </g>
  `;

  const body = `
    ${lucideIcon("box", P, 26, 15, PAL.teal, 1.8)}
    <text x="${P + 22}" y="38" font-size="12" fill="${PAL.teal}" class="mono">Interactive 3D web vault</text>
    <text x="${P}" y="76" font-size="28" fill="#F5F6F8" class="display anim-rise">Explore ${projectCount} builds in Three.js &amp; Framer Motion</text>
    <text x="${P}" y="102" font-size="13.5" fill="#9CA3AF" class="sans anim-rise" style="animation-delay:0.08s">Filter by category, inspect project architecture, and interact with the 3D Santriman mark</text>

    <!-- Quiet crisp off-white primary button (unslop dark-theme rule) -->
    <g class="anim-rise" style="animation-delay:0.16s">
      ${sq(P, 114, 214, 34, 9, `fill="#F5F6F8"`)}
      ${lucideIcon("compass", P + 14, 123, 15, "#0B0D10", 1.8)}
      <text x="${P + 36}" y="135.5" font-size="12.5" fill="#0B0D10" class="sans-b">Open 3D showcase</text>
      ${lucideIcon("arrow-up-right", P + 184, 123, 15, "#0B0D10", 1.8)}
    </g>

    <g class="anim-pop" style="animation-delay:0.15s">
      ${santrimanSculpture({ cx: w - 132, cy: h / 2, scale: 0.72, id: "s3d-mini" })}
    </g>
  `;

  return [
    {
      key: "showcase-3d",
      slot: "showcase-3d",
      loud: true,
      href: profile.showcase3dUrl,
      alt: `Explore ${projectCount} Santriman Studios projects in interactive Three.js and Framer Motion`,
      draw: () => ({ w, h, bg: "#0D1015", stroke: "#232833", decor, body, title: "Interactive 3D Portfolio Vault" }),
    },
  ];
};
