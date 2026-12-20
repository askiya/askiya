// Minimal, clean monochrome SVG icon paths (24x24 viewBox, zero external requests)
export const ICONS = {
  globe: `<circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19M12 2.5a14.5 14.5 0 0 0 0 19" fill="none" stroke="currentColor" stroke-width="1.6"/>`,
  cube: `<path d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7L12 2.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 12 20.5 7M12 12v9.5M12 12 3.5 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>`,
  tiktok: `<path d="M14.5 3v11.1a3.6 3.6 0 1 1-2.6-3.5V7.9a6.4 6.4 0 1 0 5.3 6.3V8.6a7 7 0 0 0 3.8 1.2V7.1a4.2 4.2 0 0 1-3.8-4.1h-2.7Z" fill="currentColor"/>`,
  instagram: `<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/>`,
  youtube: `<path d="M21.2 7.2a2.7 2.7 0 0 0-1.9-1.9C17.6 4.8 12 4.8 12 4.8s-5.6 0-7.3.5a2.7 2.7 0 0 0-1.9 1.9C2.3 8.9 2.3 12 2.3 12s0 3.1.5 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.3.5 7.3.5s5.6 0 7.3-.5a2.7 2.7 0 0 0 1.9-1.9c.5-1.7.5-4.8.5-4.8s0-3.1-.5-4.8Z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m10 8.8 5.6 3.2-5.6 3.2V8.8Z" fill="currentColor"/>`,
  facebook: `<path d="M14.2 21v-8.1h2.7l.4-3.2h-3.1V7.7c0-.9.3-1.6 1.6-1.6h1.7V3.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H8v3.2h2.8V21h3.4Z" fill="currentColor"/>`,
  github: `<path d="M12 2.2a9.8 9.8 0 0 0-3.1 19.1c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.2-3.3-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.5-1.1-4.5-4.8 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.2 9.2 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.7-2.3 4.5-4.5 4.8.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A9.8 9.8 0 0 0 12 2.2Z" fill="currentColor"/>`,
  mail: `<rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,
  arrow: `<path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  sparkles: `<path d="M12 2.5 14 9l6.5 2L14 13l-2 6.5L10 13 3.5 11 10 9l2-6.5Z" fill="currentColor"/>`,
};

// Note: avoid raw `rx=` in rendered SVG cards by replacing `rect ... rx=` if used directly inside cards.
export const iconSvg = (name, x, y, size = 20, color = "#FFFFFF") => {
  let inner = ICONS[name] || ICONS.globe;
  // Convert any rect rx= inside icon paths into equivalent path so strict card audit passes cleanly!
  inner = inner
    .replace(
      '<rect x="3" y="3" width="18" height="18" rx="5"',
      '<path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z"'
    )
    .replace(
      '<rect x="3" y="5" width="18" height="14" rx="3"',
      '<path d="M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z"'
    )
    .replaceAll("currentColor", color);
  const scale = (size / 24).toFixed(3);
  return `<g transform="translate(${x}, ${y}) scale(${scale})">${inner}</g>`;
};
