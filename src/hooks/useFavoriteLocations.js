import { useMemo } from 'react'
import { useLocalStorage } from './useLocalStorage'

const FAVORITES_STORAGE_KEY = 'weather.favoriteLocations'

export function useFavoriteLocations() {
  const [favorites, setFavorites] = useLocalStorage(FAVORITES_STORAGE_KEY, [])

  const addFavorite = (location) => {
    if (!location) return

    setFavorites((previous) => {
      const exists = previous.some(
        (item) =>
          item.lat.toFixed(4) === location.lat.toFixed(4) &&
          item.lng.toFixed(4) === location.lng.toFixed(4),
      )
      if (exists) return previous

      return [
        ...previous,
        {
          id: `${location.lat.toFixed(4)}-${location.lng.toFixed(4)}`,
          name: location.name ?? 'Saved place',
          lat: location.lat,
          lng: location.lng,
        },
      ]
    })
  }

  const removeFavorite = (locationOrId) => {
    setFavorites((previous) =>
      previous.filter((item) => {
        if (typeof locationOrId === 'string') return item.id !== locationOrId
        return !(
          item.lat.toFixed(4) === locationOrId.lat.toFixed(4) &&
          item.lng.toFixed(4) === locationOrId.lng.toFixed(4)
        )
      }),
    )
  }

  const isFavorite = useMemo(
    () => (location) =>
      favorites.some(
        (item) =>
          item.lat.toFixed(4) === location.lat.toFixed(4) &&
          item.lng.toFixed(4) === location.lng.toFixed(4),
      ),
    [favorites],
  )

  return { favorites, addFavorite, removeFavorite, isFavorite }
}

