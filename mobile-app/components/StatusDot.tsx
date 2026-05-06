import { View, Text, StyleSheet } from "react-native"
import { colors, radius, spacing, typography } from "../lib/theme"
import type { ConnectionStatus } from "../hooks/useScannerSocket"

const LABELS: Record<ConnectionStatus, string> = {
  idle: "Sin configurar",
  connecting: "Conectando…",
  connected: "Conectado",
  error: "Error de conexión",
  closed: "Desconectado",
}

const COLOR_FOR: Record<ConnectionStatus, string> = {
  idle: colors.textMuted,
  connecting: colors.warning,
  connected: colors.accent,
  error: colors.danger,
  closed: colors.textMuted,
}

export function StatusDot({ status }: { status: ConnectionStatus }) {
  const color = COLOR_FOR[status]
  return (
    <View style={styles.row}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.label, { color }]}>{LABELS[status]}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  label: {
    ...typography.caption,
    textTransform: "uppercase",
  },
})
