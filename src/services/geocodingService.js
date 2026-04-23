const OPENWEATHER_GEOCODING_URL = 'https://api.openweathermap.org/geo/1.0/direct'

export async function geocodeQuery(query, { limit = 5, signal } = {}) {
  const trimmedQuery = query?.trim()
  if (!trimmedQuery || trimmedQuery.length < 2) return []

  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY
  if (!apiKey) {
    throw new Error('Missing OpenWeather API key. Set VITE_OPENWEATHER_API_KEY.')
  }

  const url = new URL(OPENWEATHER_GEOCODING_URL)
  url.searchParams.set('q', trimmedQuery)
  url.searchParams.set('limit', String(limit))
  url.searchParams.set('appid', apiKey)

  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new Error(`Geocoding request failed (${response.status}).`)
  }

  const payload = await response.json()
  return payload.map((item) => {
    const region = item.state ? `, ${item.state}` : ''
    const country = item.country ? `, ${item.country}` : ''

    return {
      id: `${item.lat}-${item.lon}-${item.name}`,
      name: item.name,
      region: item.state ?? '',
      country: item.country ?? '',
      lat: item.lat,
      lng: item.lon,
      label: `${item.name}${region}${country}`,
    }
  })
}

