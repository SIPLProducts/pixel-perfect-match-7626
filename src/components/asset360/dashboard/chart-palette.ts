/** Shared presentation palette: distinct hues, identical on Assets and CWIP. */
export const additionColors = Array.from({ length: 12 }, (_, i) => `var(--addition-${i + 1})`);
export const additionGradients = additionColors.map(color => [
  `color-mix(in oklab, ${color} 65%, var(--background))`, color,
  `color-mix(in oklab, ${color} 85%, var(--foreground))`,
] as const);
