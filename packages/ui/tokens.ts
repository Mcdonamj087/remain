// Night Relay Foundations. Prefer the bound action-primary over its older swatch caption.
const dark = {
  surface: "#000000",
  card: "#171719",
  selected: "#242428",
  media: "#38383B",
  presentation: "#101012",
  border: "#3D3C41",
  text: "#F6F4EF",
  muted: "#B9B7BC",
  accent: "#A679FF",
  onAccent: "#1A0B36",
  data: "#35C8FF",
  timer: "#FFB737",
  timerSurface: "#2C2110",
  complete: "#42E6A0",
  onComplete: "#08261A",
  error: "#FF5C70"
}

export type Palette = typeof dark

// Provisional until light mode is designed. Type checking keeps both sets of roles in sync.
const light: Palette = {
  surface: "#FFFFFF",
  card: "#F5F4F8",
  selected: "#EAE2FF",
  media: "#E3E1E8",
  presentation: "#F0EFF4",
  border: "#CECBD6",
  text: "#1B1921",
  muted: "#5C5867",
  accent: "#6735BF",
  onAccent: "#FFFFFF",
  data: "#006481",
  timer: "#804800",
  timerSurface: "#FFF0D6",
  complete: "#06734B",
  onComplete: "#FFFFFF",
  error: "#B21C3B"
}
export const palettes = { dark, light }

export const space = { 4: 4, 8: 8, 12: 12, 16: 16, 20: 20 } as const
export const radius = { 12: 12, 14: 14, 24: 24 } as const
export const fontSize = {
  small: 12,
  label: 14,
  body: 16,
  sectionTitle: 18,
  cardTitle: 32,
  displayCompact: 47
} as const
export const layout = {
  // Figma 42:243 uses a literal 14px gap. Propose space/14 in Foundations.
  card: { borderRadius: radius[24], padding: space[16], gap: 14 },
  button: {
    borderRadius: radius[12],
    paddingHorizontal: space[16],
    paddingVertical: space[12]
  }
}
