import { AnimatePresence, motion as Motion } from 'framer-motion'

export function WeatherInfoPopup({ latLng, weather, loading, error }) {
  const metricCards = [
    [
      'Temperature',
      weather?.temperature != null ? `${weather.temperature.toFixed(1)} °C` : '-- °C',
    ],
    ['Humidity', weather?.humidity != null ? `${weather.humidity} %` : '-- %'],
    ['Wind Speed', weather?.windSpeed != null ? `${weather.windSpeed} m/s` : '-- m/s'],
  ]

  const statusLabel = loading ? 'Loading weather...' : error ? 'Unable to fetch weather' : 'Latest weather snapshot'

  return (
    <AnimatePresence>
      {latLng ? (
        <Motion.div
          key={`${latLng.lat}-${latLng.lng}`}
          className="pointer-events-none absolute inset-x-3 bottom-3 z-[500] hidden md:block md:inset-x-auto md:left-4 md:w-[23rem]"
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.98 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
        >
          <div className="rounded-2xl border border-slate-300/60 bg-white/75 p-4 shadow-2xl backdrop-blur-xl transition-colors duration-500 dark:border-white/20 dark:bg-slate-900/85">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Selected point</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {latLng.lat.toFixed(4)}, {latLng.lng.toFixed(4)}
                </p>
              </div>
              <span className="rounded-full border border-slate-300/60 bg-white/70 px-2 py-1 text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                {statusLabel}
              </span>
            </div>

            {error ? (
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-200">
                {error}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {metricCards.map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-slate-300/60 bg-white/60 p-2.5 dark:border-white/10 dark:bg-slate-950/40">
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{label}</p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{value}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Motion.div>
      ) : null}
    </AnimatePresence>
  )
}

