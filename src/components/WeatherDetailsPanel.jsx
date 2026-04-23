import { memo } from 'react'
import { FavoritesList } from './FavoritesList'

function WeatherDetailsPanelComponent({
  statusLabel,
  selectedLabel,
  selectedLatLng,
  isFavorite,
  onToggleFavorite,
  weatherCards,
  loading,
  error,
  favorites,
  onSelectFavorite,
  onRemoveFavorite,
}) {
  return (
    <div className="glass-card glass-card-hover p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 transition-colors dark:text-white">
            Weather details
          </h2>
          <p className="mt-1 text-sm text-slate-600 transition-colors dark:text-slate-400">
            Select a point on the map to see live weather.
          </p>
        </div>
        <span className="rounded-full border border-slate-300/60 bg-white/70 px-2 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
          {statusLabel}
        </span>
      </div>

      <div className="mt-4 rounded-xl border border-slate-300/60 bg-white/60 p-3 transition-colors dark:border-white/10 dark:bg-slate-950/30">
        <div className="text-xs text-slate-500 dark:text-slate-400">Selected coordinates</div>
        <div className="mt-1 text-sm font-semibold text-slate-900 transition-colors dark:text-white">
          {selectedLabel}
        </div>
        {selectedLatLng ? (
          <button
            type="button"
            onClick={onToggleFavorite}
            className="mt-2 min-h-9 rounded-lg border border-slate-300/60 bg-white/70 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:-translate-y-0.5 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            {isFavorite ? 'Remove from favorites' : 'Save to favorites'}
          </button>
        ) : null}
      </div>

      {error ? (
        <div className="mt-3 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-200">
          {error}
        </div>
      ) : null}

      <div className="mt-4 grid grid-cols-2 gap-3">
        {weatherCards.map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-slate-300/60 bg-white/60 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-slate-950/30 dark:hover:shadow-none"
          >
            <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
            <div className="mt-1 text-sm font-semibold text-slate-900 transition-colors dark:text-white">
              {loading ? (
                <span className="inline-block h-4 w-16 animate-pulse rounded bg-slate-300/70 dark:bg-slate-700/50" />
              ) : (
                value
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4">
        <div className="mb-2 text-sm font-semibold text-slate-900 transition-colors dark:text-white">
          Saved places
        </div>
        <FavoritesList
          favorites={favorites}
          onSelect={onSelectFavorite}
          onRemove={onRemoveFavorite}
        />
      </div>
    </div>
  )
}

export const WeatherDetailsPanel = memo(WeatherDetailsPanelComponent)

