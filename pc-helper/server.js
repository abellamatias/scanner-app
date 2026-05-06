/**
 * Scanner Gun · PC Helper
 * ------------------------------------------------------------
 * Levanta un servidor WebSocket en la red local, recibe códigos
 * escaneados desde la app móvil y los escribe como si fueran
 * tecleados en el input que tengas enfocado en la PC.
 *
 * Uso:
 *   npm install
 *   npm start
 *
 * Variables opcionales:
 *   PORT=8080          → Puerto del servidor WebSocket
 *   TYPING_DELAY=0     → Retardo entre teclas en ms (0 = lo más rápido posible)
 */

const os = require("os")
const http = require("http")
const { WebSocketServer } = require("ws")
const qrcode = require("qrcode-terminal")
const { keyboard, Key } = require("@nut-tree-fork/nut-js")

const PORT = Number(process.env.PORT || 8080)
const TYPING_DELAY = Number(process.env.TYPING_DELAY || 0)

// Config nut-js
keyboard.config.autoDelayMs = TYPING_DELAY

// ----------------------------------------------------------------------------
// Utilidades
// ----------------------------------------------------------------------------

function getLocalIPs() {
  const ifaces = os.networkInterfaces()
  const ips = []
  for (const name of Object.keys(ifaces)) {
    for (const iface of ifaces[name] || []) {
      if (iface.family === "IPv4" && !iface.internal) {
        ips.push(iface.address)
      }
    }
  }
  return ips
}

function ts() {
  const d = new Date()
  return d.toLocaleTimeString("es-AR", { hour12: false })
}

const c = {
  reset: "\x1b[0m",
  dim: "\x1b[2m",
  bold: "\x1b[1m",
  green: "\x1b[32m",
  cyan: "\x1b[36m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
  gray: "\x1b[90m",
}

function log(msg) {
  console.log(`${c.gray}[${ts()}]${c.reset} ${msg}`)
}

// ----------------------------------------------------------------------------
// Tipeo simulado
// ----------------------------------------------------------------------------

async function typeBarcode(code, pressEnter) {
  // Le damos un respiro mínimo al SO para que el foco esté listo
  await keyboard.type(code)
  if (pressEnter) {
    await keyboard.pressKey(Key.Enter)
    await keyboard.releaseKey(Key.Enter)
  }
}

// ----------------------------------------------------------------------------
// HTTP + WS Server
// ----------------------------------------------------------------------------

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" })
    res.end(JSON.stringify({ ok: true, service: "scanner-gun-pc-helper" }))
    return
  }
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" })
  res.end("Scanner Gun · PC Helper está corriendo. Conecta tu app móvil por WebSocket.")
})

const wss = new WebSocketServer({ server, path: "/" })

wss.on("connection", (ws, req) => {
  const ip = req.socket.remoteAddress
  log(`${c.green}● Cliente conectado${c.reset} ${c.dim}(${ip})${c.reset}`)

  ws.on("message", async (raw) => {
    let msg
    try {
      msg = JSON.parse(raw.toString())
    } catch {
      log(`${c.yellow}⚠ Mensaje no JSON ignorado${c.reset}`)
      return
    }

    if (msg.type === "hello") {
      log(`${c.cyan}↪ Handshake${c.reset} ${c.dim}${msg.client || ""}${c.reset}`)
      try {
        ws.send(JSON.stringify({ type: "welcome", server: "scanner-gun-pc-helper" }))
      } catch {}
      return
    }

    if (msg.type === "scan" && typeof msg.code === "string") {
      const code = msg.code
      const pressEnter = !!msg.pressEnter
      log(
        `${c.bold}⌥ SCAN${c.reset}  ${c.green}${code}${c.reset}  ${c.dim}${pressEnter ? "+ Enter" : ""}${c.reset}`,
      )
      try {
        await typeBarcode(code, pressEnter)
        ws.send(JSON.stringify({ type: "ack", code, ok: true }))
      } catch (err) {
        log(`${c.red}✖ Error tipeando: ${err.message}${c.reset}`)
        try {
          ws.send(JSON.stringify({ type: "ack", code, ok: false, error: err.message }))
        } catch {}
      }
      return
    }
  })

  ws.on("close", () => {
    log(`${c.gray}○ Cliente desconectado${c.reset}`)
  })

  ws.on("error", (err) => {
    log(`${c.red}WS error: ${err.message}${c.reset}`)
  })
})

// ----------------------------------------------------------------------------
// Boot
// ----------------------------------------------------------------------------

server.listen(PORT, "0.0.0.0", () => {
  const ips = getLocalIPs()
  const primary = ips[0] || "localhost"
  const url = `ws://${primary}:${PORT}`

  console.log("")
  console.log(`${c.bold}${c.green}  Scanner Gun · PC Helper${c.reset}`)
  console.log(`${c.dim}  Recibe códigos del móvil y los escribe en la PC.${c.reset}`)
  console.log("")
  console.log(`${c.bold}  Estado:${c.reset}      ${c.green}escuchando en puerto ${PORT}${c.reset}`)
  console.log(`${c.bold}  Conecta tu móvil a:${c.reset}`)
  ips.forEach((ip) => {
    const u = `ws://${ip}:${PORT}`
    console.log(`              ${c.cyan}${u}${c.reset}`)
  })
  console.log("")
  console.log(`${c.dim}  QR de la primera URL (escanéalo o copia la dirección):${c.reset}`)
  console.log("")
  qrcode.generate(url, { small: true })
  console.log("")
  console.log(`${c.dim}  Asegurate de que el móvil esté en la misma red WiFi.${c.reset}`)
  console.log(`${c.dim}  Pulsá Ctrl+C para detener.${c.reset}`)
  console.log("")
})

process.on("SIGINT", () => {
  log(`${c.yellow}Apagando servidor…${c.reset}`)
  wss.close()
  server.close(() => process.exit(0))
})
