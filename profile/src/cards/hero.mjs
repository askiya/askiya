import { LOUD, PAL, R, ROW, GUTTER } from "../render/theme.mjs";
import { esc, fmtInt, pill, santrimanMark3D, sq } from "../render/svg.mjs";

export const tiles = ({ profile, stats, projectCount }) => {
  const w = ROW - GUTTER * 2;
  const h = 300;
  const c = LOUD.hero;

  const decor = `
    <defs>
      <radialGradient id="hero-orb-1" cx="80%" cy="48%" r="48%">
        <stop offset="0%" stop-color="${PAL.cyan}" stop-opacity="0.28"/>
        <stop offset="50%" stop-color="${PAL.sky}" stop-opacity="0.1"/>
        <stop offset="100%" stop-color="${PAL.ink}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="hero-orb-2" cx="15%" cy="18%" r="42%">
        <stop offset="0%" stop-color="${PAL.cobalt}" stop-opacity="0.24"/>
        <stop offset="100%" stop-color="${PAL.ink}" stop-opacity="0"/>
      </radialGradient>
      <pattern id="hero-grid" width="36" height="36" patternUnits="userSpaceOnUse">
        <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#1E3142" stroke-opacity="0.45" stroke-width="0.9"/>
      </pattern>
      <linearGradient id="hero-shimmer" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${PAL.cyan}" stop-opacity="0"/>
        <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="${PAL.cyan}" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="${w + GUTTER * 2}" height="${h + GUTTER * 2}" fill="url(#hero-grid)"/>
    <rect x="0" y="0" width="${w + GUTTER * 2}" height="${h + GUTTER * 2}" fill="url(#hero-orb-1)"/>
    <rect x="0" y="0" width="${w + GUTTER * 2}" height="${h + GUTTER * 2}" fill="url(#hero-orb-2)"/>
    <!-- Rotating orbital rings behind 3D emblem -->
    <g transform="translate(${w - 165}, ${h / 2 + 6})">
      <circle r="118" fill="none" stroke="${PAL.cyan}" stroke-opacity="0.16" stroke-width="1" stroke-dasharray="6 10" class="anim-spin"/>
      <circle r="88" fill="none" stroke="${PAL.sky}" stroke-opacity="0.2" stroke-width="1"/>
      <circle cx="88" cy="0" r="3.5" fill="${PAL.mint}" class="anim-spin"/>
    </g>
    <!-- Soft glass sheen sweep -->
    <g class="anim-shimmer" opacity="0.5">
      <polygon points="0,0 160,0 60,${h + 40} -100,${h + 40}" fill="url(#hero-shimmer)"/>
    </g>
  `;

  const body = `
    <!-- Live Status Pill -->
    <g class="anim-rise" style="animation-delay:0.05s">
      ${pill(36, 34, 248, 30, `fill="#13222E" stroke="${PAL.cyan}" stroke-opacity="0.45" stroke-width="1"`)}
      <circle cx="55" cy="49" r="4.5" fill="${PAL.mint}" opacity="0.85" class="anim-pulse"/>
      <circle cx="55" cy="49" r="4" fill="${PAL.mint}"/>
      <text x="69" y="54" font-size="11.5" fill="${PAL.paper}" class="mono">${esc(profile.availability.toUpperCase())}</text>
    </g>

    <!-- Handle Tag -->
    <text x="36" y="102" font-size="13" fill="${PAL.cyan}" class="mono anim-rise" style="animation-delay:0.1s">@${esc(profile.handle.toUpperCase())} · DIGITAL ECOSYSTEM</text>

    <!-- Brand Headline -->
    <text x="36" y="156" font-size="50" fill="${c.fg}" class="display anim-rise" style="animation-delay:0.15s">${esc(profile.name)}</text>

    <!-- Tagline -->
    <text x="36" y="191" font-size="19" fill="${c.sub}" class="title anim-rise" style="animation-delay:0.22s">${esc(profile.tagline)}</text>

    <!-- Mini Metrics Pills -->
    <g class="anim-rise" style="animation-delay:0.3s">
      ${pill(36, 224, 152, 40, `fill="#12202B" stroke="#22384C" stroke-width="1"`)}
      <text x="54" y="249" font-size="15" fill="${PAL.cyan}" class="display">${projectCount}+</text>
      <text x="92" y="249" font-size="12" fill="${c.sub}" class="sans-b">PROJECTS</text>

      ${pill(200, 224, 186, 40, `fill="#12202B" stroke="#22384C" stroke-width="1"`)}
      <text x="218" y="249" font-size="15" fill="${PAL.mint}" class="display">${fmtInt(stats.totalContributionsAllTime)}</text>
      <text x="268" y="249" font-size="12" fill="${c.sub}" class="sans-b">CONTRIBS</text>

      ${pill(398, 224, 168, 40, `fill="${PAL.cyan}"`)}
      <text x="482" y="249" text-anchor="middle" font-size="12" fill="${PAL.ink}" class="mono">SANTRIMAN.COM ↗</text>
    </g>

    <!-- 3D Isometric Glass/Ribbon Santriman "S" Mark -->
    <g>
      ${sq(w - 270, 42, 210, 216, R.tile + 10, `fill="#0F1C28" fill-opacity="0.72" stroke="${PAL.cyan}" stroke-opacity="0.28" stroke-width="1.2"`)}
      ${santrimanMark3D({ cx: w - 165, cy: 150, scale: 1.15, id: "hero-s", animated: true })}
      <text x="${w - 165}" y="244" text-anchor="middle" font-size="9.5" fill="${PAL.cyan}" fill-opacity="0.78" class="mono">3D IDENTITY · V2</text>
    </g>
  `;

  return [
    {
      key: "hero",
      slot: "hero",
      loud: true,
      href: profile.website,
      alt: `${profile.name} (@${profile.handle}) — ${profile.tagline}`,
      draw: () => ({ w, h, bg: c.bg, stroke: "#1E3040", decor, body, title: `${profile.name} — ${profile.headline}` }),
    },
  ];
};
