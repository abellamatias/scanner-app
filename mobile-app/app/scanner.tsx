import { useCallback, useEffect, useRef, useState } from "react"
import { View, Text, StyleSheet, Pressable, ScrollView, Platform } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { router } from "expo-router"
import { CameraView, useCameraPermissions, type BarcodeScanningResult } from "expo-camera"
import * as Haptics from "expo-haptics"

import { colors, radius, spacing, typography } from "../lib/theme"
import { PrimaryButton } from "../components/PrimaryButton"
import { SettingRow } from "../components/SettingRow"
import { StatusDot } from "../components/StatusDot"
import { ScannerOverlay } from "../components/ScannerOverlay"
import { useScannerSocket } from "../hooks/useScannerSocket"
import { loadSettings, saveBool } from "../lib/storage"

const COOLDOWN_MS = 1500 // anti-doble-escaneo
const SUPPORTED = [
  "qr",
  "ean13",
  "ean8",
  "upc_a",
  "upc_e",
  "code39",
  "code93",
  "code128",
  "codabar",
  "itf14",
  "pdf417",
  "datamatrix",
  "aztec",
] as const

export default function ScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions()
  const [serverUrl, setServerUrl] = useState("")
  const [pressEnter, setPressEnter] = useState(true)
  const [haptics, setHaptics] = useState(true)
  const [continuous, setContinuous] = useState(false)
  const [paused, setPaused] = useState(false)
  const [lastScan, setLastScan] = useState<{ code: string; type: string; ts: number } | null>(null)
  const [count, setCount] = useState(0)
  const [flashKey, setFlashKey] = useState(0)
  const lastScanTs = useRef(0)
  const lastScanCode = useRef("")

  const { status, sendScan, reconnect } = useScannerSocket({
    url: serverUrl,
    enabled: !!serverUrl,
  })

  // Cargar settings
  useEffect(() => {
    loadSettings().then((s) => {
      setServerUrl(s.serverUrl)
      setPressEnter(s.pressEnter)
      setHaptics(s.haptics)
      setContinuous(s.continuous)
    })
  }, [])

  // Persistir cambios
  useEffect(() => {
    saveBool("pressEnter", pressEnter)
  }, [pressEnter])
  useEffect(() => {
    saveBool("haptics", haptics)
  }, [haptics])
  useEffect(() => {
    saveBool("continuous", continuous)
  }, [continuous])

  const handleBarcode = useCallback(
    (result: BarcodeScanningResult) => {
      if (paused) return
      const now = Date.now()
      const code = result.data
      if (!code) return

      // Anti rebote: mismo código dentro del cooldown
      if (code === lastScanCode.current && now - lastScanTs.current < COOLDOWN_MS) return
      // Cooldown global si no es modo continuo
      if (!continuous && now - lastScanTs.current < COOLDOWN_MS) return

      lastScanTs.current = now
      lastScanCode.current = code

      const ok = sendScan(code, pressEnter)

      setLastScan({ code, type: String(result.type), ts: now })
      setCount((c) => c + 1)
      setFlashKey((k) => k + 1)

      if (haptics) {
        Haptics.notificationAsync(
          ok ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error,
        )
      }

      // Si no es continuo, pausamos brevemente
      if (!continuous) {
        setPaused(true)
        setTimeout(() => setPaused(false), COOLDOWN_MS)
      }
    },
    [paused, continuous, haptics, pressEnter, sendScan],
  )

  // --- Permission states ---
  if (!permission) {
    return <View style={styles.safe} />
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
        <View style={styles.permission}>
          <Text style={styles.permTitle}>Permiso de cámara requerido</Text>
          <Text style={styles.permBody}>
            Necesitamos acceso a la cámara para poder leer códigos de barras.
          </Text>
          <PrimaryButton label="Conceder permiso" onPress={requestPermission} />
          <Pressable onPress={() => router.back()} style={{ paddingVertical: spacing.md }}>
            <Text style={styles.linkBtn}>Volver</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      {/* TOP BAR */}
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.iconBtn} hitSlop={12}>
          <Text style={styles.iconBtnText}>{"‹"}</Text>
        </Pressable>
        <StatusDot status={status} />
        <Pressable onPress={reconnect} style={styles.iconBtn} hitSlop={12}>
          <Text style={[styles.iconBtnText, { fontSize: 16 }]}>{"↻"}</Text>
        </Pressable>
      </View>

      {/* CAMERA */}
      <View style={styles.cameraWrap}>
        <CameraView
          style={StyleSheet.absoluteFill}
          facing="back"
          onBarcodeScanned={paused ? undefined : handleBarcode}
          barcodeScannerSettings={{
            barcodeTypes: [...SUPPORTED],
          }}
        />
        <ScannerOverlay flashKey={flashKey} />

        {/* HUD inferior superpuesto a la cámara */}
        <View style={styles.hud}>
          <View style={styles.hudRow}>
            <View style={styles.hudPill}>
              <Text style={styles.hudPillLabel}>Escaneos</Text>
              <Text style={styles.hudPillValue}>{count}</Text>
            </View>
            {paused && !continuous ? (
              <View style={[styles.hudPill, { backgroundColor: colors.accentDim }]}>
                <Text style={[styles.hudPillLabel, { color: colors.accent }]}>Listo en…</Text>
                <Text style={[styles.hudPillValue, { color: colors.accent }]}>•</Text>
              </View>
            ) : null}
          </View>
        </View>
      </View>

      {/* BOTTOM SHEET */}
      <ScrollView
        style={styles.sheet}
        contentContainerStyle={styles.sheetContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.handle} />

        {lastScan ? (
          <View style={styles.lastScan}>
            <Text style={styles.lastScanLabel}>Último escaneo · {lastScan.type.toUpperCase()}</Text>
            <Text numberOfLines={2} style={styles.lastScanCode}>
              {lastScan.code}
            </Text>
          </View>
        ) : (
          <View style={styles.lastScan}>
            <Text style={styles.lastScanLabel}>Apunta al código</Text>
            <Text style={[styles.lastScanCode, { color: colors.textMuted }]}>
              Esperando primer escaneo…
            </Text>
          </View>
        )}

        <View style={{ gap: spacing.sm }}>
          <SettingRow
            title="Pulsar Enter al final"
            description="Simula la tecla Enter después de escribir el código en la PC."
            value={pressEnter}
            onValueChange={setPressEnter}
          />
          <SettingRow
            title="Modo continuo"
            description="Permite escanear varios códigos seguidos sin pausa."
            value={continuous}
            onValueChange={setContinuous}
          />
          <SettingRow
            title="Vibración"
            description="Feedback háptico al confirmar un escaneo."
            value={haptics}
            onValueChange={setHaptics}
          />
        </View>

        <View style={styles.serverInfo}>
          <Text style={styles.serverInfoLabel}>Servidor</Text>
          <Text style={styles.serverInfoUrl} numberOfLines={1}>
            {serverUrl || "—"}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },

  // Top bar
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.md,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  iconBtnText: {
    color: colors.text,
    fontSize: 22,
    lineHeight: 24,
    fontWeight: "600",
  },

  // Camera
  cameraWrap: {
    height: 380,
    marginHorizontal: spacing.md,
    borderRadius: radius.lg,
    overflow: "hidden",
    backgroundColor: "#000",
    borderWidth: 1,
    borderColor: colors.border,
  },
  hud: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: spacing.md,
  },
  hudRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  hudPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: "rgba(20,20,20,0.85)",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  hudPillLabel: {
    ...typography.caption,
    color: colors.textMuted,
  },
  hudPillValue: {
    ...typography.bodyBold,
    color: colors.text,
  },

  // Sheet
  sheet: {
    flex: 1,
    marginTop: spacing.md,
  },
  sheetContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  handle: {
    alignSelf: "center",
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginBottom: spacing.sm,
  },
  lastScan: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 6,
  },
  lastScanLabel: {
    ...typography.caption,
    color: colors.textMuted,
  },
  lastScanCode: {
    ...typography.title,
    color: colors.text,
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
    fontSize: 18,
  },
  serverInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.md,
  },
  serverInfoLabel: {
    ...typography.caption,
    color: colors.textMuted,
  },
  serverInfoUrl: {
    ...typography.caption,
    color: colors.text,
    fontWeight: "400",
    textTransform: "none",
    flex: 1,
    textAlign: "right",
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },

  // Permission
  permission: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: "center",
    gap: spacing.lg,
  },
  permTitle: {
    ...typography.title,
    color: colors.text,
  },
  permBody: {
    ...typography.body,
    color: colors.textMuted,
    lineHeight: 22,
  },
  linkBtn: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: "center",
  },
})
