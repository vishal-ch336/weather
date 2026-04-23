const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'
const OPENWEATHER_ONECALL_URL = 'https://api.openweathermap.org/data/3.0/onecall'

export async function getWeatherForLatLng({ lat, lng, signal } = {}) {
  if (typeof lat !== 'number' || typeof lng !== 'number') {
    throw new Error('Latitude and longitude must be valid numbers.')
  }

  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY
  if (!apiKey) {
    throw new Error('Missing OpenWeather API key. Set VITE_OPENWEATHER_API_KEY.')
  }

  const url = new URL(OPENWEATHER_BASE_URL)
  url.searchParams.set('lat', String(lat))
  url.searchParams.set('lon', String(lng))
  url.searchParams.set('appid', apiKey)
  url.searchParams.set('units', 'metric')

  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new Error(`OpenWeather request failed (${response.status}).`)
  }

  const payload = await response.json()

  return {
    temperature: payload?.main?.temp ?? null,
    humidity: payload?.main?.humidity ?? null,
    windSpeed: payload?.wind?.speed ?? null,
    condition: payload?.weather?.[0]?.main ?? 'Unknown',
  }
}

export async function getSevenDayForecastForLatLng({ lat, lng, signal } = {}) {
  if (typeof lat !== 'number' || typeof lng !== 'number') {
    throw new Error('Latitude and longitude must be valid numbers.')
  }

  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY
  if (!apiKey) {
    throw new Error('Missing OpenWeather API key. Set VITE_OPENWEATHER_API_KEY.')
  }

  const url = new URL(OPENWEATHER_ONECALL_URL)
  url.searchParams.set('lat', String(lat))
  url.searchParams.set('lon', String(lng))
  url.searchParams.set('exclude', 'current,minutely,hourly,alerts')
  url.searchParams.set('units', 'metric')
  url.searchParams.set('appid', apiKey)

  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new Error(`OpenWeather forecast request failed (${response.status}).`)
  }

  const payload = await response.json()
  const daily = Array.isArray(payload?.daily) ? payload.daily.slice(0, 7) : []

  return daily.map((day) => ({
    date: new Date(day.dt * 1000),
    dayLabel: new Date(day.dt * 1000).toLocaleDateString('en-US', {
      weekday: 'short',
    }),
    minTemp: day?.temp?.min ?? null,
    maxTemp: day?.temp?.max ?? null,
    avgTemp:
      day?.temp?.day ??
      ((typeof day?.temp?.min === 'number' && typeof day?.temp?.max === 'number'
        ? (day.temp.min + day.temp.max) / 2
        : null)),
  }))
}

