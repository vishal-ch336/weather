import { motion as Motion } from 'framer-motion'

const WEATHER_LAYERS = [
  { id: 'temperature', label: 'Temperature' },
  { id: 'clouds', label: 'Clouds' },
  { id: 'precipitation', label: 'Precipitation' },
]

export function WeatherLayerControl({ activeLayer, onLayerChange }) {
  return (
    <div className="absolute left-3 top-3 z-[500] rounded-2xl border border-slate-300/60 bg-white/75 p-1.5 shadow-xl backdrop-blur-xl transition-colors duration-500 dark:border-white/20 dark:bg-slate-900/85 sm:left-4 sm:top-4">
      <div className="flex flex-wrap gap-1">
        {WEATHER_LAYERS.map((layer) => (
          <Motion.button
            key={layer.id}
            type="button"
            onClick={() => onLayerChange?.(layer.id)}
            className={`min-h-9 rounded-xl px-3 py-2 text-xs font-medium transition ${
              activeLayer === layer.id
                ? 'bg-sky-400/90 text-slate-950'
                : 'bg-slate-900/5 text-slate-600 hover:bg-slate-900/10 hover:text-slate-900 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
            }`}
            whileTap={{ scale: 0.97 }}
            animate={{ scale: activeLayer === layer.id ? 1.02 : 1 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            {layer.label}
          </Motion.button>
        ))}
      </div>
    </div>
  )
}

