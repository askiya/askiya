import { LOUD, PAL, ROW, GUTTER } from "../render/theme.mjs";
import { esc, fmtInt, officialLogoHover, pill, sq, typingTextLoop } from "../render/svg.mjs";
import { lucideIcon } from "../render/icons.mjs";

export const tiles = ({ profile, stats, projectCount }) => {
  const w = ROW - GUTTER * 2;
  const h = 412;
  const c = LOUD.hero;
  const P = 40;

  const [firstWord, ...restWords] = profile.name.split(" ");
  const secondWord = restWords.join(" ") || "Studios";

  const typingLines = [
    "Building fullstack web apps & SaaS products",
    "Automating workflows with Apps Script & n8n",
    "Crafting 3D visuals & AI agent workflows",
    `Shipping ${projectCount}+ digital builds for businesses`,
  ];

  const decor = `
    <!-- Clean architectural concentric rings behind official logo -->
    <g transform="translate(${w - 178}, ${h / 2 + 2})">
      <circle r="142" fill="none" stroke="#FFFFFF" stroke-opacity="0.06" stroke-width="1"/>
      <circle r="118" fill="none" stroke="${PAL.teal}" stroke-opacity="0.2" stroke-width="1.2" stroke-dasharray="6 10" class="anim-orbit"/>
      <circle cx="118" cy="0" r="3.5" fill="${PAL.mint}" class="anim-orbit"/>
    </g>
    <!-- Signature diagonal corner accent -->
    <path d="M${w - 48},${h} L${w + 16},${h - 148} L${w + 16},${h} Z" fill="${PAL.teal}" fill-opacity="0.07"/>
  `;

  const body = `
    <!-- Quiet mono path top-left -->
    <text x="${P}" y="${P + 10}" font-size="13" fill="${c.accent}" class="mono anim-rise" style="animation-delay:0.04s">github.com/${esc(profile.handle)}</text>

    <!-- Live status pill top-right -->
    <g class="anim-pop" style="animation-delay:0.18s">
      ${pill(w - P - 224, P - 10, 224, 30, `fill="#171B22" stroke="#28303D" stroke-width="1"`)}
      <circle cx="${w - P - 206}" cy="${P + 5}" r="4" fill="${PAL.mint}" class="anim-pulse"/>
      <circle cx="${w - P - 206}" cy="${P + 5}" r="4" fill="${PAL.mint}"/>
      <text x="${w - P - 192}" y="${P + 9.5}" font-size="11.5" fill="${c.fg}" class="sans-b">Building Santriverse</text>
    </g>

    <!-- Giant Stacked Editorial Display Name -->
    <text x="${P - 2}" y="136" font-size="76" fill="${c.fg}" class="display anim-rise" style="animation-delay:0.08s">${esc(firstWord)}</text>

    <!-- Second word in Santriman Teal with periodic light sweep loop -->
    <defs>
      <linearGradient id="hero-sweep-g" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
        <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
      </linearGradient>
      <clipPath id="hero-word-clip">
        <text x="${P - 2}" y="208" font-size="76" class="display">${esc(secondWord)}</text>
      </clipPath>
    </defs>
    <g class="anim-rise" style="animation-delay:0.15s">
      <text x="${P - 2}" y="208" font-size="76" fill="${c.accent}" class="display">${esc(secondWord)}</text>
      <g clip-path="url(#hero-word-clip)">
        <rect x="${P - 60}" y="134" width="120" height="90" fill="url(#hero-sweep-g)" class="anim-sweep-loop"/>
      </g>
    </g>

    <!-- Clear plain headline -->
    <text x="${P}" y="248" font-size="18.5" fill="${c.fg}" class="title anim-rise" style="animation-delay:0.22s">${esc(profile.headline)}</text>

    <!-- Pure-CSS Seamless Looping Typing Text with Blinking Cursor -->
    ${lucideIcon("terminal", P, 265, 14, c.accent, 1.8)}
    ${typingTextLoop({
      id: "heroType",
      lines: typingLines,
      x: P + 22,
      y: 277,
      maxWidth: 460,
      fontSize: 13.2,
      fill: c.sub,
      caretColor: PAL.teal,
      durationSec: 18,
    })}

    <!-- Quiet off-white primary CTA + secondary hairline button -->
    <g class="anim-rise" style="animation-delay:0.32s">
      ${sq(P, 304, 174, 38, 10, `fill="${c.fg}"`)}
      ${lucideIcon("globe", P + 16, 314, 16, c.bg, 1.8)}
      <text x="${P + 40}" y="327.5" font-size="13" fill="${c.bg}" class="sans-b">santriman.com</text>
      <g class="anim-arrow-loop">${lucideIcon("arrow-up-right", P + 144, 315, 15, c.bg, 1.8)}</g>

      ${sq(P + 186, 304, 162, 38, 10, `fill="#171B22" stroke="#28303D" stroke-width="1"`)}
      ${lucideIcon("box", P + 202, 314, 16, c.accent, 1.75)}
      <text x="${P + 226}" y="327.5" font-size="13" fill="${c.fg}" class="sans-b">3D showcase</text>
    </g>

    <!-- Quiet tabular metadata -->
    <text x="${P}" y="${h - 26}" font-size="12" fill="${c.muted}" class="mono anim-fade" style="animation-delay:0.4s">${projectCount} projects  ·  ${fmtInt(stats.totalContributionsAllTime)} contributions  ·  ${esc(profile.location)}</text>

    <!-- OFFICIAL Santriman Studios Logo with Looping Hover Float, Shadow & Sheen -->
    ${officialLogoHover({ cx: w - 178, cy: h / 2 - 4, size: 196, id: "hero-official-logo" })}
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
