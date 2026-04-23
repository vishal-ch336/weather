import { useEffect, useRef, useState } from 'react'
import { getWeatherForLatLng } from '../services'

export function useWeatherData(latLng) {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const weatherCacheRef = useRef(new Map())
  const activeRequestKeyRef = useRef(null)

  useEffect(() => {
    if (!latLng) {
      activeRequestKeyRef.current = null
      return
    }

    const requestKey = `${latLng.lat.toFixed(4)}:${latLng.lng.toFixed(4)}`

    if (weatherCacheRef.current.has(requestKey)) {
      setWeather(weatherCacheRef.current.get(requestKey))
      setError(null)
      setLoading(false)
      return
    }

    if (activeRequestKeyRef.current === requestKey) {
      return
    }

    const controller = new AbortController()

    async function fetchWeather() {
      activeRequestKeyRef.current = requestKey
      setLoading(true)
      setError(null)
      try {
        const data = await getWeatherForLatLng({
          lat: latLng.lat,
          lng: latLng.lng,
          signal: controller.signal,
        })
        weatherCacheRef.current.set(requestKey, data)
        setWeather(data)
      } catch (requestError) {
        if (requestError.name === 'AbortError') return
        setWeather(null)
        setError(requestError.message || 'Unable to fetch weather data.')
      } finally {
        if (!controller.signal.aborted) {
          activeRequestKeyRef.current = null
          setLoading(false)
        }
      }
    }

    fetchWeather()

    return () => controller.abort()
  }, [latLng])

  return { weather, loading, error }
}
