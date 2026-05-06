import { View, Text, Switch, StyleSheet } from "react-native"
import { colors, radius, spacing, typography } from "../lib/theme"

type Props = {
  title: string
  description?: string
  value: boolean
  onValueChange: (v: boolean) => void
}

export function SettingRow({ title, description, value, onValueChange }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.text}>
        <Text style={styles.title}>{title}</Text>
        {description ? <Text style={styles.description}>{description}</Text> : null}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.border, true: colors.accent }}
        thumbColor={"#FFFFFF"}
        ios_backgroundColor={colors.border}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  text: {
    flex: 1,
    gap: 2,
  },
  title: {
    ...typography.bodyBold,
    color: colors.text,
  },
  description: {
    ...typography.caption,
    color: colors.textMuted,
    fontWeight: "400",
    textTransform: "none",
  },
})
