export function MapPlaceholder() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -left-24 -top-24 size-72 rounded-full bg-sky-500 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 size-72 rounded-full bg-indigo-500 blur-3xl" />
      </div>

      <div className="relative p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-white">
              Map (placeholder)
            </div>
            <div className="mt-1 text-sm text-slate-400">
              Leaflet/Mapbox will render here.
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
              Temperature
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
              Wind
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
              Rain
            </span>
          </div>
        </div>

        <div className="mt-4 grid h-[22rem] place-items-center rounded-xl border border-dashed border-white/15 bg-slate-950/30 sm:h-[28rem]">
          <div className="max-w-sm text-center">
            <div className="text-sm font-medium text-white">
              Interactive map coming next
            </div>
            <div className="mt-1 text-sm text-slate-400">
              This project is set up for a clean UI and responsive layout first.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

