# Scanner Gun · PC Helper

Servidor de escritorio que recibe los códigos escaneados por la app móvil y los **escribe en el input que tengas enfocado en la PC**, igual que una pistola scanner USB.

## Requisitos

- Node.js 18 o superior
- PC y móvil en la **misma red WiFi**

### Linux

`@nut-tree-fork/nut-js` necesita estas librerías para simular teclado a nivel de sistema:

```bash
sudo apt-get install libxtst-dev libpng++-dev
```

### macOS

La primera vez te va a pedir permitir **Accesibilidad** para Node/Terminal en  
`Ajustes del Sistema → Privacidad y Seguridad → Accesibilidad`.

### Windows

Funciona out-of-the-box. Si Windows Defender pregunta por la red, permití el acceso a tu red **privada** (no pública).

## Instalación

```bash
npm install
```

## Uso

```bash
npm start
```

Vas a ver algo como:

```
Scanner Gun · PC Helper
Estado:      escuchando en puerto 8080
Conecta tu móvil a:
              ws://192.168.1.42:8080

[QR ASCII]
```

1. Abrí la app **Scanner Gun** en tu móvil.
2. Pegá la URL `ws://...` que ves en consola.
3. Tocá **Conectar y escanear**.
4. **Hacé click en cualquier input de tu PC** (Excel, navegador, ERP, etc.).
5. Apuntá el móvil al código de barras.

## Variables de entorno

| Variable        | Default | Descripción                                     |
| --------------- | ------- | ----------------------------------------------- |
| `PORT`          | `8080`  | Puerto del servidor WebSocket                   |
| `TYPING_DELAY`  | `0`     | Retardo entre teclas en ms (subir si pierde caracteres en apps lentas) |

Ejemplo:

```bash
PORT=9000 TYPING_DELAY=5 npm start
```
