import { useEffect, useRef, useState } from 'react'
import { getSevenDayForecastForLatLng } from '../services'

export function useForecastData(latLng) {
  const [forecast, setForecast] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const forecastCacheRef = useRef(new Map())
  const activeRequestKeyRef = useRef(null)

  useEffect(() => {
    if (!latLng) return

    const requestKey = `${latLng.lat.toFixed(4)}:${latLng.lng.toFixed(4)}`

    if (forecastCacheRef.current.has(requestKey)) {
      setForecast(forecastCacheRef.current.get(requestKey))
      setError(null)
      setLoading(false)
      return
    }

    if (activeRequestKeyRef.current === requestKey) return

    const controller = new AbortController()

    async function fetchForecast() {
      activeRequestKeyRef.current = requestKey
      setLoading(true)
      setError(null)
      try {
        const data = await getSevenDayForecastForLatLng({
          lat: latLng.lat,
          lng: latLng.lng,
          signal: controller.signal,
        })
        forecastCacheRef.current.set(requestKey, data)
        setForecast(data)
      } catch (requestError) {
        if (requestError.name === 'AbortError') return
        setForecast([])
        setError(requestError.message || 'Unable to fetch forecast data.')
      } finally {
        if (!controller.signal.aborted) {
          activeRequestKeyRef.current = null
          setLoading(false)
        }
      }
    }

    fetchForecast()
    return () => controller.abort()
  }, [latLng])

  return { forecast, loading, error }
}

