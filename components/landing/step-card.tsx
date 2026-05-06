import type { ReactNode } from "react"

type Props = {
  number: number
  title: string
  description: string
  children?: ReactNode
}

export function StepCard({ number, title, description, children }: Props) {
  return (
    <div className="relative rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6 transition hover:border-zinc-700">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 font-mono text-sm font-bold text-emerald-500">
          {number}
        </div>
        <h3 className="text-base font-semibold text-zinc-100">{title}</h3>
      </div>
      <p className="mb-4 text-sm leading-relaxed text-zinc-400">{description}</p>
      {children}
    </div>
  )
}
