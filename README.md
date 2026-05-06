# Scanner Gun

Convierte tu móvil en una **pistola scanner inalámbrica** que escribe códigos de barras directamente en el input que tengas seleccionado en tu PC.

## Estructura del proyecto

```
.
├── mobile-app/      → App Expo (React Native) que usa la cámara para escanear
├── pc-helper/       → Servidor Node.js que corre en la PC y simula el teclado
└── app/             → Landing Next.js con instrucciones (lo que ves en el preview)
```

## Cómo funciona

1. **Móvil (Expo)** lee el código con la cámara → envía por WebSocket.
2. **PC (Node.js helper)** recibe el código → lo escribe con `@nut-tree-fork/nut-js` como si fuera un teclado.
3. Opcional: presiona `Enter` automáticamente al final, igual que una pistola scanner USB.

Ambos dispositivos deben estar en la **misma red WiFi**. No hay servidores intermedios ni internet, todo es LAN.

## Quick start

### 1. PC helper

```bash
cd pc-helper
npm install
npm start
```

Verás algo como:

```
Conecta tu móvil a:
  ws://192.168.1.42:8080
```

> En **Linux** instalá primero `sudo apt-get install libxtst-dev libpng++-dev`.  
> En **macOS** vas a tener que dar permiso de Accesibilidad a la Terminal/Node.

### 2. App móvil (Expo)

```bash
cd mobile-app
npm install
npx expo start
```

Escaneá el QR con **Expo Go** en tu móvil. En la pantalla de conexión pegá la URL `ws://...` que viste en la consola del helper.

### 3. A escanear

1. Hacé click en cualquier input de tu PC (Excel, ERP, navegador, lo que sea).
2. Apuntá la cámara al código de barras.
3. Aparece tipeado al instante.

## Switches en la app móvil

- **Pulsar Enter al final** → simula la tecla Enter después de cada código (default: ON).
- **Modo continuo** → permite escanear múltiples códigos seguidos sin pausa (default: OFF).
- **Vibración** → feedback háptico al confirmar (default: ON).

## Códigos soportados

QR, EAN-13, EAN-8, UPC-A, UPC-E, Code 39, Code 93, Code 128, Codabar, ITF-14, PDF417, Data Matrix, Aztec.

## Tech stack

- **Móvil:** Expo SDK 55 (RN 0.83 + React 19.2, New Architecture), expo-camera, expo-router, expo-haptics, AsyncStorage
- **PC:** Node.js + ws + @nut-tree-fork/nut-js + qrcode-terminal
- **Landing:** Next.js 16 + Tailwind 4
