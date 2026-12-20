// Unslop Design System: Santriman Studios — "Precision Drafting x Cyanotype Studio"
// Quiet graphite chrome, hairline borders, sentence case, ONE deliberate brand accent (#14D9C5),
// and vivid color reserved strictly for 4 signature telemetry moments.
// Concentric squircle radii: card 32 -(pad 20)-> tile 12 -(inset 6)-> chip 6 ; pill = h/2 ; cell = 2.

export const R = { card: 32, pad: 20, tile: 14, inset: 8, chip: 6, cell: 2 };
export const GUTTER = 8;
export const GUTTER_Y = 6;
export const ROW = 900;

export const PAL = {
  ink: "#0B0D10",
  inkRaised: "#13171D",
  paper: "#F5F6F8",
  teal: "#14D9C5",
  tealDeep: "#0B8F84",
  mint: "#5EF2B0",
  cobalt: "#1D4ED8",
  cobaltSoft: "#2563EB",
  coral: "#E5484D",
  amber: "#D97706",
};

// Vivid telemetry moments (only these signature cards carry saturated fills)
export const LOUD = {
  hero: { bg: "#0B0D10", fg: "#F5F6F8", sub: "#9CA3AF", muted: "#6B7280", accent: PAL.teal },
  stats: { bg: PAL.cobalt, fg: "#F8FAFC", sub: "#BFDBFE", accent: PAL.mint },
  activity: { bg: PAL.mint, fg: "#0B0D10", sub: "#123A29", accent: PAL.cobalt },
  languages: { bg: "#101318", fg: "#F5F6F8", sub: "#9CA3AF", accent: PAL.teal },
  history: { bg: PAL.coral, fg: "#FFFFFF", sub: "#FFE4E6", accent: "#0B0D10" },
};

// Quiet graphite neutral ramp for chrome, projects, stack, story, socials & footer
export const THEMES = {
  light: {
    name: "light",
    surface: "#F6F7F8",
    stroke: "#E2E5EA",
    tile: "#FFFFFF",
    tileHover: "#EFF1F4",
    text: "#111317",
    muted: "#525866",
    faint: "#858D9D",
    accent: PAL.tealDeep,
    accentBg: "#E6FAF7",
    track: "#E5E8ED",
    btnBg: "#111317",
    btnFg: "#F6F7F8",
  },
  dark: {
    name: "dark",
    surface: "#121418",
    stroke: "#232730",
    tile: "#191C22",
    tileHover: "#22262E",
    text: "#F3F4F6",
    muted: "#9CA3AF",
    faint: "#6B7280",
    accent: PAL.teal,
    accentBg: "#132928",
    track: "#252932",
    btnBg: "#F3F4F6",
    btnFg: "#0B0D10",
  },
};

export const LANG_COLORS = {
  JavaScript: "#F7DF1E",
  TypeScript: "#3B82F6",
  CSS: "#38BDF8",
  HTML: "#F97316",
  Python: "#5EF2B0",
  PowerShell: "#A78BFA",
  Shell: "#14D9C5",
  Dockerfile: "#0EA5E9",
  Lua: "#818CF8",
  Other: "#9CA3AF",
};

export const FONT_STACK = {
  display: "'BricolageDisplay', 'Bricolage Grotesque', system-ui, sans-serif",
  title: "'BricolageSemi', 'Bricolage Grotesque', system-ui, sans-serif",
  sans: "'InterSans', 'Inter', system-ui, sans-serif",
  sansBold: "'InterBold', 'Inter', system-ui, sans-serif",
  mono: "'JetBrainsMono', ui-monospace, monospace",
};
