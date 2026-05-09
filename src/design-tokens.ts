export const colors = {
  bg: "#1A1210",
  bgLight: "#231A16",
  bgCard: "#2A1F1A",
  amber: "#D4893F",
  amberLight: "#E8A85C",
  amberDark: "#B06B2A",
  copper: "#C27840",
  rust: "#8B4513",
  cream: "#F5E6D3",
  creamMuted: "#C9B8A8",
  smoke: "#3A302A",
  charcoal: "#2C2420",
  white: "#FFF8F0",
  red: "#C0392B",
  green: "#27AE60",
} as const;

export const fonts = {
  display: "'Bebas Neue', sans-serif",
  body: "'Inter', sans-serif",
  accent: "'Playfair Display', serif",
} as const;

export const animation = {
  spring: { type: "spring" as const, stiffness: 100, damping: 20 },
  slow: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as number[] },
  medium: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as number[] },
} as const;
