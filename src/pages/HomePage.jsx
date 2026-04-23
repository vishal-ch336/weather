import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { InteractiveMap } from '../components/Map/InteractiveMap'
import { WeatherLayerControl } from '../components/Map/WeatherLayerControl'
import { WeatherAnalyticsDashboard } from '../components/WeatherAnalyticsDashboard'
import { WeatherDetailsPanel } from '../components/WeatherDetailsPanel'
import { WeatherInfoPopup } from '../components/WeatherInfoPopup'
import { useFavoriteLocations } from '../hooks/useFavoriteLocations'
import { useForecastData } from '../hooks/useForecastData'
import { useUserGeolocation } from '../hooks/useUserGeolocation'
import { useWeatherData } from '../hooks/useWeatherData'
import { SearchBar } from '../components/SearchBar'

export function HomePage() {
  const location = useLocation()
  const [selectedPlace, setSelectedPlace] = useState(null)
  const [activeWeatherLayer, setActiveWeatherLayer] = useState('temperature')
  const { favorites, addFavorite, removeFavorite, isFavorite } =
    useFavoriteLocations()
  const routePlace = location.state?.place ?? null
  const activePlace = selectedPlace ?? routePlace
  const selectedLatLng = useMemo(
    () =>
      activePlace
        ? { lat: activePlace.lat, lng: activePlace.lng }
        : null,
    [activePlace],
  )
  const { weather, loading, error } = useWeatherData(selectedLatLng)
  const {
    forecast,
    loading: forecastLoading,
    error: forecastError,
  } = useForecastData(selectedLatLng)
  const hasWeatherApiKey = Boolean(import.meta.env.VITE_OPENWEATHER_API_KEY)
  const handleLocationDetected = useCallback((latLng) => {
    setSelectedPlace({ ...latLng, name: 'My Location' })
  }, [])
  const {
    loading: geolocationLoading,
    error: geolocationError,
    requestLocation,
  } = useUserGeolocation({ onSuccess: handleLocationDetected })

  useEffect(() => {
    if (activePlace) return
    const timer = window.setTimeout(() => requestLocation(), 0)
    return () => window.clearTimeout(timer)
  }, [requestLocation, activePlace])

  const selectedLabel = useMemo(() => {
    if (!activePlace) return 'Click the map'
    const lat = activePlace.lat.toFixed(4)
    const lng = activePlace.lng.toFixed(4)
    return `${activePlace.name || 'Selected'} (${lat}, ${lng})`
  }, [activePlace])

  const statusLabel = useMemo(() => {
    if (!selectedLatLng) return 'Idle'
    if (loading) return 'Loading'
    if (error) return 'Error'
    if (weather) return 'Live'
    return 'Idle'
  }, [selectedLatLng, loading, error, weather])

  const weatherCards = useMemo(
    () => [
      [
        'Temperature',
        weather?.temperature != null ? `${weather.temperature.toFixed(1)} °C` : '-- °C',
      ],
      ['Humidity', weather?.humidity != null ? `${weather.humidity} %` : '-- %'],
      ['Wind', weather?.windSpeed != null ? `${weather.windSpeed} m/s` : '-- m/s'],
      ['Condition', weather?.condition ?? '--'],
    ],
    [weather],
  )

  const handleMapClick = useCallback((latLng) => {
    setSelectedPlace({ ...latLng, name: 'Pinned location' })
  }, [])

  const handleSearchSelect = useCallback((location) => {
    const latLng = { lat: location.lat, lng: location.lng }
    setSelectedPlace({
      ...latLng,
      name: location.label || location.name || 'Searched place',
    })
  }, [])

  const handleFavoriteToggle = useCallback(() => {
    if (!selectedLatLng) return
    if (isFavorite(selectedLatLng)) {
      removeFavorite(selectedLatLng)
      return
    }
    addFavorite({
      lat: selectedLatLng.lat,
      lng: selectedLatLng.lng,
      name: activePlace?.name ?? 'Saved place',
    })
  }, [activePlace?.name, addFavorite, isFavorite, removeFavorite, selectedLatLng])

  const handleFavoriteSelect = useCallback((favorite) => {
    const latLng = { lat: favorite.lat, lng: favorite.lng }
    setSelectedPlace({ ...latLng, name: favorite.name })
  }, [])

  const detailsPanelProps = useMemo(
    () => ({
      statusLabel,
      selectedLabel,
      selectedLatLng,
      isFavorite: Boolean(selectedLatLng && isFavorite(selectedLatLng)),
      onToggleFavorite: handleFavoriteToggle,
      weatherCards,
      loading,
      error,
      favorites,
      onSelectFavorite: handleFavoriteSelect,
      onRemoveFavorite: removeFavorite,
    }),
    [
      error,
      favorites,
      handleFavoriteSelect,
      handleFavoriteToggle,
      isFavorite,
      loading,
      removeFavorite,
      selectedLabel,
      selectedLatLng,
      statusLabel,
      weatherCards,
    ],
  )

  return (
    <div className="grid gap-6 pb-[22rem] lg:pb-0">
      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 transition-colors dark:text-white sm:text-3xl">
            Interactive Weather Map
          </h1>
          <p className="mt-1 text-sm text-slate-600 transition-colors dark:text-slate-400">
            Search, detect your location, or click the map to view live weather.
          </p>
        </div>
        <div className="sm:w-[33rem]">
          <SearchBar onLocationSelect={handleSearchSelect} />
          <div className="mt-2 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={requestLocation}
              className="rounded-xl border border-sky-400/40 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-700 transition hover:-translate-y-0.5 hover:bg-sky-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/80 dark:text-sky-200"
            >
              {geolocationLoading ? 'Detecting location...' : 'Use my location'}
            </button>
            {geolocationError ? (
              <span className="text-xs text-rose-300">{geolocationError}</span>
            ) : (
              <span className="text-xs text-slate-500">
                Weather auto-loads when location access is allowed.
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-12">
        <div className="relative lg:col-span-8">
          <WeatherLayerControl
            activeLayer={activeWeatherLayer}
            onLayerChange={setActiveWeatherLayer}
          />
          <InteractiveMap
            onMapClick={handleMapClick}
            flyToLocation={selectedLatLng}
            activeWeatherLayer={activeWeatherLayer}
          />
          <WeatherInfoPopup
            latLng={selectedLatLng}
            weather={weather}
            loading={loading}
            error={error}
          />
          {!hasWeatherApiKey ? (
            <div className="pointer-events-none absolute bottom-3 right-3 z-[500] rounded-xl border border-amber-400/40 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-200 sm:right-4">
              Set `VITE_OPENWEATHER_API_KEY` to enable map weather overlays.
            </div>
          ) : null}
        </div>
        <div className="hidden lg:col-span-4 lg:block">
          <WeatherDetailsPanel {...detailsPanelProps} />
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-[600] px-3 pb-3 lg:hidden">
        <div className="mb-2 flex justify-center">
          <div className="h-1.5 w-12 rounded-full bg-slate-400/40 dark:bg-white/20" />
        </div>
        <div className="max-h-[52svh] overflow-y-auto rounded-t-3xl">
          <WeatherDetailsPanel {...detailsPanelProps} />
        </div>
      </div>

      <WeatherAnalyticsDashboard
        forecast={forecast}
        loading={forecastLoading}
        error={forecastError}
      />
    </div>
  )
}

