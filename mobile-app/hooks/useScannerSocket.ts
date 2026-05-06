import { useCallback, useEffect, useRef, useState } from "react"

export type ConnectionStatus = "idle" | "connecting" | "connected" | "error" | "closed"

type Options = {
  url: string
  enabled: boolean
}

export function useScannerSocket({ url, enabled }: Options) {
  const wsRef = useRef<WebSocket | null>(null)
  const reconnectTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [status, setStatus] = useState<ConnectionStatus>("idle")
  const [error, setError] = useState<string | null>(null)

  const cleanup = useCallback(() => {
    if (reconnectTimer.current) {
      clearTimeout(reconnectTimer.current)
      reconnectTimer.current = null
    }
    if (wsRef.current) {
      try {
        wsRef.current.onopen = null
        wsRef.current.onclose = null
        wsRef.current.onerror = null
        wsRef.current.onmessage = null
        wsRef.current.close()
      } catch {}
      wsRef.current = null
    }
  }, [])

  const connect = useCallback(() => {
    if (!url) return
    cleanup()

    let normalized = url.trim()
    if (!/^wss?:\/\//i.test(normalized)) {
      normalized = `ws://${normalized}`
    }

    setStatus("connecting")
    setError(null)

    try {
      const ws = new WebSocket(normalized)
      wsRef.current = ws

      ws.onopen = () => {
        setStatus("connected")
        setError(null)
        try {
          ws.send(JSON.stringify({ type: "hello", client: "scanner-mobile" }))
        } catch {}
      }
      ws.onerror = () => {
        setError("No se pudo conectar al servidor")
        setStatus("error")
      }
      ws.onclose = () => {
        setStatus((prev) => (prev === "error" ? "error" : "closed"))
        // Reintento automático si seguimos habilitados
        if (enabled) {
          reconnectTimer.current = setTimeout(connect, 2500)
        }
      }
    } catch (e: any) {
      setError(e?.message ?? "Error desconocido")
      setStatus("error")
    }
  }, [url, enabled, cleanup])

  useEffect(() => {
    if (enabled && url) {
      connect()
    } else {
      cleanup()
      setStatus("idle")
    }
    return cleanup
  }, [enabled, url, connect, cleanup])

  const sendScan = useCallback(
    (code: string, pressEnter: boolean) => {
      const ws = wsRef.current
      if (!ws || ws.readyState !== WebSocket.OPEN) return false
      try {
        ws.send(
          JSON.stringify({
            type: "scan",
            code,
            pressEnter,
            ts: Date.now(),
          }),
        )
        return true
      } catch {
        return false
      }
    },
    [],
  )

  return { status, error, sendScan, reconnect: connect }
}
