import { LOUD, PAL, R, ROW, GUTTER } from "../render/theme.mjs";
import { esc, fmtInt, pill, santrimanSculpture, sq } from "../render/svg.mjs";
import { lucideIcon } from "../render/icons.mjs";

export const tiles = ({ profile, stats, projectCount }) => {
  const w = ROW - GUTTER * 2;
  const h = 408;
  const c = LOUD.hero;
  const P = 40;

  const [firstWord, ...restWords] = profile.name.split(" ");
  const secondWord = restWords.join(" ") || "Studios";

  // Quiet obsidian backdrop with ONE sculptural architectural framing for the 3D Santriman "S"
  const decor = `
    <!-- Clean architectural concentric rings behind right-side 3D sculpture -->
    <g transform="translate(${w - 178}, ${h / 2 + 6})">
      <circle r="136" fill="none" stroke="#FFFFFF" stroke-opacity="0.06" stroke-width="1"/>
      <circle r="102" fill="none" stroke="${PAL.teal}" stroke-opacity="0.16" stroke-width="1" stroke-dasharray="5 9" class="anim-orbit"/>
      <circle cx="102" cy="0" r="3" fill="${PAL.mint}" class="anim-orbit"/>
    </g>
    <!-- Subtle signature 22-deg diagonal slash accent in bottom-right corner -->
    <path d="M${w - 48},${h} L${w + 16},${h - 148} L${w + 16},${h} Z" fill="${PAL.teal}" fill-opacity="0.07"/>
  `;

  const body = `
    <!-- Quiet mono path top-left (sentence/path case, no ALL CAPS shout) -->
    <text x="${P}" y="${P + 10}" font-size="13" fill="${c.accent}" class="mono anim-rise" style="animation-delay:0.04s">github.com/${esc(profile.handle)}</text>

    <!-- Live availability status pill top-right -->
    <g class="anim-pop" style="animation-delay:0.18s">
      ${pill(w - P - 224, P - 10, 224, 30, `fill="#171B22" stroke="#28303D" stroke-width="1"`)}
      <circle cx="${w - P - 206}" cy="${P + 5}" r="4" fill="${PAL.mint}" class="anim-pulse"/>
      <circle cx="${w - P - 206}" cy="${P + 5}" r="4" fill="${PAL.mint}"/>
      <text x="${w - P - 192}" y="${P + 9.5}" font-size="11.5" fill="${c.fg}" class="sans-b">Building Santriverse</text>
    </g>

    <!-- Giant Stacked Editorial Display Name -->
    <text x="${P - 2}" y="138" font-size="76" fill="${c.fg}" class="display anim-rise" style="animation-delay:0.08s">${esc(firstWord)}</text>

    <!-- Second word in signature Santriman Teal with single light sweep shimmer -->
    <defs>
      <linearGradient id="hero-sweep-g" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
        <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
      </linearGradient>
      <clipPath id="hero-word-clip">
        <text x="${P - 2}" y="210" font-size="76" class="display">${esc(secondWord)}</text>
      </clipPath>
    </defs>
    <g class="anim-rise" style="animation-delay:0.15s">
      <text x="${P - 2}" y="210" font-size="76" fill="${c.accent}" class="display">${esc(secondWord)}</text>
      <g clip-path="url(#hero-word-clip)">
        <rect x="${P - 60}" y="136" width="120" height="90" fill="url(#hero-sweep-g)" class="anim-sweep"/>
      </g>
    </g>

    <!-- Clear plain-word headline & tagline (no period on short strings) -->
    <text x="${P}" y="252" font-size="19" fill="${c.fg}" class="title anim-rise" style="animation-delay:0.22s">${esc(profile.headline)}</text>
    <text x="${P}" y="278" font-size="14" fill="${c.sub}" class="sans anim-rise" style="animation-delay:0.28s">Web apps, Google Apps Script systems, AI skills, and visual products</text>

    <!-- Single quiet primary CTA + secondary quiet link (unslop rule: off-white button on dark) -->
    <g class="anim-rise" style="animation-delay:0.34s">
      ${sq(P, 300, 174, 38, 10, `fill="${c.fg}"`)}
      ${lucideIcon("globe", P + 16, 310, 16, c.bg, 1.8)}
      <text x="${P + 40}" y="323.5" font-size="13" fill="${c.bg}" class="sans-b">santriman.com</text>
      ${lucideIcon("arrow-up-right", P + 144, 311, 15, c.bg, 1.8)}

      ${sq(P + 186, 300, 162, 38, 10, `fill="#171B22" stroke="#28303D" stroke-width="1"`)}
      ${lucideIcon("box", P + 202, 310, 16, c.accent, 1.75)}
      <text x="${P + 226}" y="323.5" font-size="13" fill="${c.fg}" class="sans-b">3D showcase</text>
    </g>

    <!-- Quiet tabular metadata pinned cleanly to the bottom margin -->
    <g class="anim-fade" style="animation-delay:0.42s">
      <text x="${P}" y="${h - 28}" font-size="12" fill="${c.muted}" class="mono">${projectCount} projects  ·  ${fmtInt(stats.totalContributionsAllTime)} contributions  ·  ${esc(profile.location)}</text>
    </g>

    <!-- Hero Visual Moment: Sculptural 3D Santriman "S" (no heavy neon box!) -->
    <g class="anim-pop" style="animation-delay:0.2s">
      ${santrimanSculpture({ cx: w - 178, cy: h / 2 + 4, scale: 1.5, id: "hero-s" })}
    </g>
  `;

  return [
    {
      key: "hero",
      slot: "hero",
      loud: true,
      href: profile.website,
      alt: `${profile.name} (@${profile.handle}) — ${profile.headline}`,
      draw: () => ({ w, h, bg: c.bg, stroke: "#20252E", decor, body, title: `${profile.name} — ${profile.headline}` }),
    },
  ];
};
