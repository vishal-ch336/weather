import { memo } from 'react'

function FavoritesListComponent({ favorites, onSelect, onRemove }) {
  if (favorites.length === 0) {
    return (
      <div className="rounded-xl border border-slate-300/60 bg-white/60 p-3 text-sm text-slate-600 dark:border-white/10 dark:bg-slate-950/30 dark:text-slate-400">
        No saved places yet.
      </div>
    )
  }

  return (
    <div className="grid gap-2">
      {favorites.map((favorite) => (
        <div
          key={favorite.id}
          className="flex items-center justify-between gap-2 rounded-xl border border-slate-300/60 bg-white/60 p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-slate-950/30 dark:hover:shadow-none"
        >
          <button
            type="button"
            onClick={() => onSelect?.(favorite)}
            className="min-w-0 text-left focus:outline-none"
          >
            <div className="truncate text-sm font-semibold text-slate-900 dark:text-white">
              {favorite.name}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {favorite.lat.toFixed(3)}, {favorite.lng.toFixed(3)}
            </div>
          </button>
          <button
            type="button"
            onClick={() => onRemove?.(favorite.id)}
            className="rounded-lg border border-rose-400/30 bg-rose-500/10 px-2 py-1 text-xs text-rose-200 hover:bg-rose-500/20 focus:outline-none"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  )
}

export const FavoritesList = memo(FavoritesListComponent)

