// Design tokens: Santriman Studios — "Electric Cyan x Wrapped Bento"
// Concentric squircle radii: card 36 -(pad 20)-> tile 16 -(inset 10)-> chip 6 ; pill = h/2 ; cell = 2.
// Every card embeds an 8px transparent gutter so side-by-side and stacked tiles align on a 900-unit row.

export const R = { card: 36, pad: 20, tile: 16, inset: 10, chip: 6, cell: 2 };
R.tile = R.card - R.pad;
R.chip = R.tile - R.inset;

export const GUTTER = 8;
export const GUTTER_Y = 6;
export const ROW = 900;

export const PAL = {
  ink: "#0A0F14",
  inkAlt: "#101821",
  paper: "#F4F8FA",
  cyan: "#18E2D0",
  teal: "#0FA8A8",
  mint: "#6EF2A5",
  sky: "#1CB0FF",
  cobalt: "#2563EB",
  violet: "#5B4BFF",
  amber: "#FFB020",
  coral: "#FF5A5F",
};

// Loud theme-independent signature cards (stay vibrant on both light and dark GitHub modes)
export const LOUD = {
  hero: { bg: PAL.ink, fg: PAL.paper, sub: "#9DB2C0", accent: PAL.cyan, accent2: PAL.sky },
  stats: { bg: PAL.cobalt, fg: "#F8FAFC", sub: "#C7DBFF", accent: PAL.mint },
  activity: { bg: PAL.mint, fg: PAL.ink, sub: "#173D2A", accent: PAL.cobalt },
  languages: { bg: PAL.inkAlt, fg: PAL.paper, sub: "#9DB2C0", accent: PAL.cyan },
  history: { bg: PAL.coral, fg: "#FFFFFF", sub: "#FFE2E3", accent: PAL.ink },
  showcase3d: { bg: "#0B1622", fg: PAL.paper, sub: "#9EC2D6", accent: PAL.cyan, accent2: PAL.mint },
  footer: { bg: PAL.ink, fg: PAL.paper, sub: "#9DB2C0", accent: PAL.cyan },
};

// Calm adaptive surfaces per GitHub theme
export const THEMES = {
  light: {
    name: "light",
    surface: "#F2F6F8",
    stroke: "#D8E3E9",
    tile: "#FFFFFF",
    text: PAL.ink,
    muted: "#475966",
    faint: "#788B99",
    track: "#DDE6EC",
  },
  dark: {
    name: "dark",
    surface: "#121922",
    stroke: "#23303F",
    tile: "#18222E",
    text: PAL.paper,
    muted: "#9DB2C0",
    faint: "#6A8091",
    track: "#263445",
  },
};

export const GROUP = {
  story: { shape: PAL.coral, light: "#C93338", dark: PAL.coral },
  now: { shape: PAL.cyan, light: "#0B7A75", dark: PAL.cyan },
  projects: { shape: PAL.sky, light: PAL.cobalt, dark: PAL.cyan },
  shipped: { shape: PAL.teal, light: "#0B7A75", dark: PAL.mint },
  stack: { shape: PAL.amber, light: "#A35C00", dark: PAL.amber },
  connect: { shape: PAL.cobalt, light: PAL.cobalt, dark: PAL.sky },
};

export const accentText = (group, theme) => GROUP[group][theme.name];

export const CYCLE = [PAL.cyan, PAL.cobalt, PAL.mint, PAL.amber, PAL.coral, PAL.sky, PAL.violet, PAL.teal, PAL.cyan];

export const LANG_COLORS = {
  JavaScript: "#F7DF1E",
  TypeScript: "#3178C6",
  CSS: "#38BDF8",
  HTML: "#F97316",
  Python: "#6EF2A5",
  PowerShell: "#A78BFA",
  Shell: "#2DD4BF",
  Dockerfile: "#0EA5E9",
  Lua: "#6366F1",
  Other: "#94A3B8",
};

export const FONT_STACK = {
  display: "'Bricolage Grotesque', 'Space Grotesk', 'Segoe UI', system-ui, -apple-system, sans-serif",
  sans: "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif",
  mono: "'JetBrains Mono', 'Cascadia Code', ui-monospace, SFMono-Regular, Menlo, monospace",
};
