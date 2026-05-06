import { ScanLine, Smartphone, Wifi, Keyboard, Shield, Zap, Github } from "lucide-react"
import { PhoneMockup } from "@/components/landing/phone-mockup"
import { CodeBlock } from "@/components/landing/code-block"
import { StepCard } from "@/components/landing/step-card"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-zinc-100">
      {/* NAV */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950">
            <BarcodeIcon />
          </div>
          <span className="font-semibold tracking-tight">Scanner Gun</span>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span className="text-xs font-medium text-zinc-400">Listo para usar</span>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-12 lg:grid-cols-2 lg:gap-8 lg:py-20">
        <div className="flex flex-col justify-center">
          <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1.5">
            <ScanLine className="h-3.5 w-3.5 text-emerald-500" />
            <span className="text-xs font-medium text-zinc-300">Expo · React Native · WebSocket</span>
          </div>

          <h1 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Convierte tu móvil en una{" "}
            <span className="text-emerald-500">pistola scanner</span> inalámbrica.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-zinc-400 lg:text-lg">
            Escaneá un código de barras con la cámara y aparece escrito al instante en el input que tengas
            seleccionado en tu PC. Como una pistola USB, pero sin cables.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#instalacion"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-emerald-400"
            >
              <Zap className="h-4 w-4" />
              Empezar en 3 minutos
            </a>
            <a
              href="#como-funciona"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:bg-zinc-900"
            >
              ¿Cómo funciona?
            </a>
          </div>

          {/* Feature pills */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <FeaturePill icon={<Keyboard className="h-4 w-4" />} label="Tipea como teclado" />
            <FeaturePill icon={<Wifi className="h-4 w-4" />} label="WiFi local" />
            <FeaturePill icon={<Shield className="h-4 w-4" />} label="100% offline" />
          </div>
        </div>

        <div className="flex items-center justify-center py-8 lg:py-0">
          <PhoneMockup />
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section id="como-funciona" className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeader
          eyebrow="Arquitectura"
          title="Tres piezas. Una pistola scanner."
          description="El móvil escanea, el helper de PC recibe y escribe en cualquier programa que tenga el foco."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <ArchCard
            icon={<Smartphone className="h-5 w-5 text-emerald-500" />}
            title="App móvil (Expo)"
            description="Lee el código con la cámara y lo envía por WebSocket. Funciona en Expo Go sin compilar nada."
          />
          <ArchCard
            icon={<Wifi className="h-5 w-5 text-emerald-500" />}
            title="WebSocket en LAN"
            description="Conexión directa por WiFi. No usa internet, no hay servidores intermedios, no hay latencia."
          />
          <ArchCard
            icon={<Keyboard className="h-5 w-5 text-emerald-500" />}
            title="Helper de PC"
            description="Pequeño script Node.js que simula el teclado y escribe el código en el input enfocado."
          />
        </div>
      </section>

      {/* INSTALACION */}
      <section id="instalacion" className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeader
          eyebrow="Setup"
          title="Configuración paso a paso"
          description="Necesitás Node.js 18+ en la PC y la app Expo Go en el móvil."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <StepCard
            number={1}
            title="Levantá el helper en tu PC"
            description="Entrá a la carpeta pc-helper, instalá las dependencias y arrancá el servidor."
          >
            <CodeBlock
              code={`cd pc-helper
npm install
npm start`}
            />
            <p className="mt-3 text-xs text-zinc-500">
              La consola te muestra una URL <span className="font-mono text-zinc-300">ws://192.168.x.x:8080</span> y un QR.
            </p>
          </StepCard>

          <StepCard
            number={2}
            title="Levantá la app móvil con Expo"
            description="En otra terminal, dentro de mobile-app, iniciá Expo y escaneá el QR con tu Expo Go."
          >
            <CodeBlock
              code={`cd mobile-app
npm install
npx expo start`}
            />
            <p className="mt-3 text-xs text-zinc-500">
              Asegurate de tener instalada la app{" "}
              <span className="font-semibold text-zinc-300">Expo Go</span> en tu móvil.
            </p>
          </StepCard>

          <StepCard
            number={3}
            title="Conectá el móvil con la PC"
            description="En la pantalla inicial de la app, pegá la URL ws:// que viste en la consola del helper. El móvil y la PC deben estar en la misma red WiFi."
          />

          <StepCard
            number={4}
            title="Escaneá y listo"
            description="Hacé click en cualquier input de tu PC (Excel, navegador, ERP, etc.) y apuntá la cámara al código. Aparece escrito al instante."
          >
            <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15">
                <Zap className="h-4 w-4 text-emerald-500" />
              </div>
              <p className="text-xs text-zinc-300">
                El switch{" "}
                <span className="font-semibold text-zinc-100">&quot;Pulsar Enter al final&quot;</span> simula la
                tecla Enter automáticamente luego de cada código.
              </p>
            </div>
          </StepCard>
        </div>
      </section>

      {/* PROTOCOLO */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeader
          eyebrow="Detalles técnicos"
          title="Protocolo y formatos soportados"
          description="Mensajería simple sobre WebSocket. Soporta los códigos más comunes del retail e industria."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-400">
              Mensaje móvil → PC
            </h3>
            <CodeBlock
              lang="json"
              code={`{
  "type": "scan",
  "code": "7790070410016",
  "pressEnter": true,
  "ts": 1730000000000
}`}
            />
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-400">
              Formatos de código soportados
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "QR",
                "EAN-13",
                "EAN-8",
                "UPC-A",
                "UPC-E",
                "Code 39",
                "Code 93",
                "Code 128",
                "Codabar",
                "ITF-14",
                "PDF417",
                "Data Matrix",
                "Aztec",
              ].map((f) => (
                <span
                  key={f}
                  className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-300"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col items-center justify-between gap-4 border-t border-zinc-900 pt-8 sm:flex-row">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <BarcodeIcon className="h-4 w-4" />
            <span>Scanner Gun · Expo + Node.js</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-zinc-500">
            <Github className="h-4 w-4" />
            <span>Código en /mobile-app y /pc-helper</span>
          </div>
        </div>
      </footer>
    </main>
  )
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div className="max-w-2xl">
      <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-500">
        {eyebrow}
      </div>
      <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      <p className="mt-3 text-pretty text-base leading-relaxed text-zinc-400">{description}</p>
    </div>
  )
}

function ArchCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6 transition hover:border-zinc-700">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900">
        {icon}
      </div>
      <h3 className="mb-2 text-base font-semibold text-zinc-100">{title}</h3>
      <p className="text-sm leading-relaxed text-zinc-400">{description}</p>
    </div>
  )
}

function FeaturePill({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2">
      <span className="text-emerald-500">{icon}</span>
      <span className="text-xs font-medium text-zinc-300">{label}</span>
    </div>
  )
}

function BarcodeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} text-emerald-500`}
      fill="currentColor"
      aria-hidden
    >
      <rect x="3" y="5" width="1.5" height="14" rx="0.5" />
      <rect x="6" y="5" width="1" height="14" rx="0.5" />
      <rect x="8.5" y="5" width="2" height="14" rx="0.5" />
      <rect x="11.5" y="5" width="1" height="14" rx="0.5" />
      <rect x="13.5" y="5" width="1.5" height="14" rx="0.5" />
      <rect x="16" y="5" width="1" height="14" rx="0.5" />
      <rect x="18" y="5" width="2" height="14" rx="0.5" />
    </svg>
  )
}
