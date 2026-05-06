// Sistema de diseño minimalista, dark, profesional.
// Solo 4 colores: fondo, superficie, texto, acento.

export const colors = {
  background: "#0A0A0A",
  surface: "#141414",
  surfaceElevated: "#1C1C1C",
  border: "#262626",
  text: "#FAFAFA",
  textMuted: "#737373",
  accent: "#22C55E", // verde scanner
  accentDim: "rgba(34, 197, 94, 0.15)",
  danger: "#EF4444",
  warning: "#F59E0B",
}

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
}

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
}

export const typography = {
  display: { fontSize: 32, fontWeight: "700" as const, letterSpacing: -0.5 },
  title: { fontSize: 22, fontWeight: "600" as const, letterSpacing: -0.3 },
  body: { fontSize: 16, fontWeight: "400" as const },
  bodyBold: { fontSize: 16, fontWeight: "600" as const },
  caption: { fontSize: 13, fontWeight: "500" as const, letterSpacing: 0.2 },
  mono: { fontFamily: "Courier", fontSize: 15, fontWeight: "600" as const },
}
