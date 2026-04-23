import { useEffect } from 'react'
import { motion as Motion } from 'framer-motion'
import { MapContainer, TileLayer, useMap, useMapEvents } from 'react-leaflet'

function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click: (event) => {
      if (!onMapClick) return
      const { lat, lng } = event.latlng
      onMapClick({ lat, lng })
    },
  })

  return null
}

const INDIA_CENTER = { lat: 20.5937, lng: 78.9629 }
const OPENWEATHER_LAYER_CODES = {
  temperature: 'temp_new',
  clouds: 'clouds_new',
  precipitation: 'precipitation_new',
}

function MapViewportController({ flyToLocation, zoomOnSelect }) {
  const map = useMap()

  useEffect(() => {
    if (!flyToLocation) return
    map.flyTo([flyToLocation.lat, flyToLocation.lng], zoomOnSelect, {
      animate: true,
      duration: 1.2,
    })
  }, [flyToLocation, map, zoomOnSelect])

  return null
}

export function InteractiveMap({
  center = INDIA_CENTER,
  zoom = 5,
  minZoom = 2,
  maxZoom = 18,
  zoomOnSelect = 8,
  className = '',
  onMapClick,
  flyToLocation,
  activeWeatherLayer = 'temperature',
}) {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY
  const openWeatherLayerCode = OPENWEATHER_LAYER_CODES[activeWeatherLayer]

  return (
    <Motion.div
      className={[
        'overflow-hidden rounded-2xl border border-slate-300/60 bg-white/60 shadow-lg backdrop-blur-xl transition-all duration-300 dark:border-white/10 dark:bg-slate-950/30',
        className,
      ].join(' ')}
      animate={{
        scale: flyToLocation ? 1.003 : 1,
      }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <MapContainer
        center={[center.lat, center.lng]}
        zoom={zoom}
        minZoom={minZoom}
        maxZoom={maxZoom}
        scrollWheelZoom={false}
        className="h-[54svh] min-h-[20rem] w-full sm:h-[28rem] lg:h-[34rem]"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {apiKey && openWeatherLayerCode ? (
          <TileLayer
            attribution='&copy; <a href="https://openweathermap.org/">OpenWeather</a>'
            url={`https://tile.openweathermap.org/map/${openWeatherLayerCode}/{z}/{x}/{y}.png?appid=${apiKey}`}
            opacity={0.65}
          />
        ) : null}
        <MapViewportController
          flyToLocation={flyToLocation}
          zoomOnSelect={zoomOnSelect}
        />
        <MapClickHandler onMapClick={onMapClick} />
      </MapContainer>
    </Motion.div>
  )
}

