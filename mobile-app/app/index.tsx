import { useEffect, useState } from "react"
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { router } from "expo-router"
import { colors, radius, spacing, typography } from "../lib/theme"
import { PrimaryButton } from "../components/PrimaryButton"
import { loadSettings, saveServerUrl } from "../lib/storage"

export default function ConnectionScreen() {
  const [url, setUrl] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadSettings().then((s) => {
      setUrl(s.serverUrl)
      setLoading(false)
    })
  }, [])

  const handleConnect = async () => {
    const cleaned = url.trim()
    if (!cleaned) return
    await saveServerUrl(cleaned)
    router.push("/scanner")
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.logoMark}>
              <View style={styles.logoBar} />
              <View style={[styles.logoBar, { width: 3 }]} />
              <View style={styles.logoBar} />
              <View style={[styles.logoBar, { width: 5 }]} />
              <View style={styles.logoBar} />
              <View style={[styles.logoBar, { width: 3 }]} />
              <View style={styles.logoBar} />
            </View>
            <Text style={styles.title}>Scanner Gun</Text>
            <Text style={styles.subtitle}>
              Convierte tu móvil en una pistola de códigos de barras inalámbrica.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Dirección del servidor PC</Text>
            <TextInput
              value={url}
              onChangeText={setUrl}
              placeholder="ws://192.168.1.10:8080"
              placeholderTextColor={colors.textMuted}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="url"
              style={styles.input}
              editable={!loading}
            />
            <Text style={styles.hint}>
              Ejecuta el helper en tu PC y pega aquí la URL que aparece en la consola.
            </Text>
          </View>

          <View style={styles.steps}>
            <Step n={1} title="Inicia el servidor en la PC">
              {"Dentro de la carpeta pc-helper:\nnpm install\nnpm start"}
            </Step>
            <Step n={2} title="Conecta el móvil a la misma red WiFi" />
            <Step n={3} title="Pega la URL ws://… arriba y pulsa Conectar" />
            <Step n={4} title="Selecciona un input en la PC y escanea" />
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <PrimaryButton
            label="Conectar y escanear"
            onPress={handleConnect}
            disabled={!url.trim()}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

function Step({ n, title, children }: { n: number; title: string; children?: React.ReactNode }) {
  return (
    <View style={styles.step}>
      <View style={styles.stepNum}>
        <Text style={styles.stepNumText}>{n}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.stepTitle}>{title}</Text>
        {children ? <Text style={styles.stepBody}>{children}</Text> : null}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.xl,
  },
  header: {
    alignItems: "flex-start",
    gap: spacing.md,
    marginTop: spacing.md,
  },
  logoMark: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    height: 28,
    marginBottom: spacing.sm,
  },
  logoBar: {
    width: 2,
    height: "100%",
    backgroundColor: colors.accent,
    borderRadius: 1,
  },
  title: {
    ...typography.display,
    color: colors.text,
  },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    lineHeight: 22,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  label: {
    ...typography.caption,
    color: colors.textMuted,
    textTransform: "uppercase",
  },
  input: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    color: colors.text,
    ...typography.mono,
  },
  hint: {
    ...typography.caption,
    color: colors.textMuted,
    textTransform: "none",
    fontWeight: "400",
    lineHeight: 18,
  },
  steps: {
    gap: spacing.md,
  },
  step: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "flex-start",
  },
  stepNum: {
    width: 28,
    height: 28,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNumText: {
    ...typography.caption,
    color: colors.text,
  },
  stepTitle: {
    ...typography.bodyBold,
    color: colors.text,
  },
  stepBody: {
    ...typography.caption,
    color: colors.textMuted,
    fontWeight: "400",
    textTransform: "none",
    marginTop: 4,
    lineHeight: 18,
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
})
