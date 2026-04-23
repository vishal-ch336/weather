import { useNavigate } from 'react-router-dom'
import { FavoritesList } from '../components/FavoritesList'
import { useFavoriteLocations } from '../hooks/useFavoriteLocations'

export function FavoritesPage() {
  const navigate = useNavigate()
  const { favorites, removeFavorite } = useFavoriteLocations()

  return (
    <div className="grid gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 transition-colors dark:text-white">
          Favorites
        </h1>
        <p className="mt-1 text-sm text-slate-600 transition-colors dark:text-slate-400">
          Your saved places are stored locally for quick access.
        </p>
      </div>

      <div className="glass-card glass-card-hover p-4">
        <FavoritesList
          favorites={favorites}
          onSelect={(favorite) => {
            navigate('/', { state: { place: favorite } })
          }}
          onRemove={removeFavorite}
        />
      </div>
    </div>
  )
}

