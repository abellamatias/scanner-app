import { View, StyleSheet } from "react-native"
import { colors, radius } from "../lib/theme"

/**
 * Marco de mira tipo scanner profesional.
 * Esquinas en color acento, fondo semitransparente alrededor.
 */
export function ScannerOverlay({ flashKey }: { flashKey: number }) {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {/* Vignette oscura */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(0,0,0,0.45)" }]} />

      <View style={styles.container}>
        <View style={styles.frame}>
          {/* Esquinas */}
          <View style={[styles.corner, styles.tl]} />
          <View style={[styles.corner, styles.tr]} />
          <View style={[styles.corner, styles.bl]} />
          <View style={[styles.corner, styles.br]} />

          {/* Hueco transparente: cubrimos el resto pero esto se logra con marco. */}
          {/* Pulso al escanear */}
          <View
            key={flashKey}
            style={[
              styles.flash,
              { borderColor: colors.accent, opacity: flashKey === 0 ? 0 : 0.9 },
            ]}
          />
        </View>
      </View>
    </View>
  )
}

const CORNER = 28
const THICK = 4

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  frame: {
    width: 280,
    height: 280,
    position: "relative",
  },
  corner: {
    position: "absolute",
    width: CORNER,
    height: CORNER,
    borderColor: colors.accent,
  },
  tl: { top: 0, left: 0, borderLeftWidth: THICK, borderTopWidth: THICK, borderTopLeftRadius: radius.md },
  tr: { top: 0, right: 0, borderRightWidth: THICK, borderTopWidth: THICK, borderTopRightRadius: radius.md },
  bl: { bottom: 0, left: 0, borderLeftWidth: THICK, borderBottomWidth: THICK, borderBottomLeftRadius: radius.md },
  br: { bottom: 0, right: 0, borderRightWidth: THICK, borderBottomWidth: THICK, borderBottomRightRadius: radius.md },
  flash: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 2,
    borderRadius: radius.lg,
  },
})
