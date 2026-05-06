import { ScanLine, Wifi, ChevronLeft, RotateCw } from "lucide-react"

export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[320px]">
      {/* Glow */}
      <div
        aria-hidden
        className="absolute -inset-10 rounded-[3rem] bg-emerald-500/10 blur-3xl"
      />

      {/* Phone frame */}
      <div className="relative rounded-[2.5rem] border border-zinc-800 bg-zinc-950 p-2 shadow-2xl shadow-black/60">
        <div className="rounded-[2rem] bg-[#0A0A0A] p-3 ring-1 ring-zinc-900">
          {/* Notch */}
          <div className="mx-auto mb-3 mt-1 h-5 w-24 rounded-full bg-zinc-900" />

          {/* Top bar */}
          <div className="mb-3 flex items-center justify-between px-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900">
              <ChevronLeft className="h-4 w-4 text-zinc-300" />
            </div>
            <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-500">
                Conectado
              </span>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900">
              <RotateCw className="h-3.5 w-3.5 text-zinc-300" />
            </div>
          </div>

          {/* Camera viewport */}
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black">
            {/* Fake barcode in scene */}
            <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-end gap-[2px] opacity-50">
              {[3, 2, 4, 2, 3, 5, 2, 3, 2, 4, 3, 2, 5, 3, 2, 4, 2, 3].map((w, i) => (
                <div
                  key={i}
                  className="bg-zinc-100"
                  style={{ width: `${w}px`, height: 110 }}
                />
              ))}
            </div>

            {/* Vignette */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Frame corners */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative h-[60%] w-[70%]">
                <Corner className="-left-0 -top-0 border-l-[3px] border-t-[3px] rounded-tl-lg" />
                <Corner className="-right-0 -top-0 border-r-[3px] border-t-[3px] rounded-tr-lg" />
                <Corner className="-bottom-0 -left-0 border-b-[3px] border-l-[3px] rounded-bl-lg" />
                <Corner className="-bottom-0 -right-0 border-b-[3px] border-r-[3px] rounded-br-lg" />
                {/* Scan line */}
                <div className="absolute left-2 right-2 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-emerald-500 shadow-[0_0_12px_2px_rgba(34,197,94,0.7)]" />
              </div>
            </div>

            {/* HUD pill */}
            <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-black/70 px-3 py-1.5">
              <ScanLine className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                Escaneos
              </span>
              <span className="text-[11px] font-bold text-zinc-100">12</span>
            </div>
          </div>

          {/* Last scan card */}
          <div className="mt-3 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-3">
            <div className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
              Último escaneo · EAN13
            </div>
            <div className="mt-1 font-mono text-base font-semibold text-zinc-100">
              7790070410016
            </div>
          </div>

          {/* Settings rows */}
          <div className="mt-2 space-y-2">
            <SettingPreview label="Pulsar Enter al final" on />
            <SettingPreview label="Modo continuo" />
            <SettingPreview label="Vibración" on />
          </div>
        </div>
      </div>

      {/* Floating wifi pill */}
      <div className="absolute -right-4 top-10 hidden items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-2 shadow-xl shadow-black/40 sm:flex">
        <Wifi className="h-4 w-4 text-emerald-500" />
        <span className="text-xs font-medium text-zinc-300">WebSocket activo</span>
      </div>
    </div>
  )
}

function Corner({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute h-5 w-5 border-emerald-500 ${className}`}
      aria-hidden
    />
  )
}

function SettingPreview({ label, on = false }: { label: string; on?: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 px-3 py-2">
      <span className="text-xs font-semibold text-zinc-200">{label}</span>
      <span
        className={`flex h-5 w-9 items-center rounded-full p-0.5 transition ${
          on ? "bg-emerald-500" : "bg-zinc-700"
        }`}
      >
        <span
          className={`h-4 w-4 rounded-full bg-white shadow transition ${
            on ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </span>
    </div>
  )
}
