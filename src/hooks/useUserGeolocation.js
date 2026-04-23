import { useCallback, useState } from 'react'

function getGeolocationErrorMessage(errorCode) {
  switch (errorCode) {
    case 1:
      return 'Location permission was denied. Allow access to auto-detect your weather.'
    case 2:
      return 'Location is currently unavailable. Please try again in a moment.'
    case 3:
      return 'Location request timed out. Please try again.'
    default:
      return 'Unable to detect your location right now.'
  }
}

export function useUserGeolocation({ onSuccess } = {}) {
  const [location, setLocation] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.')
      return
    }

    setLoading(true)
    setError(null)

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const nextLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        }
        setLocation(nextLocation)
        onSuccess?.(nextLocation)
        setLoading(false)
      },
      (positionError) => {
        setError(getGeolocationErrorMessage(positionError.code))
        setLoading(false)
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 },
    )
  }, [onSuccess])

  return { location, loading, error, requestLocation }
}

