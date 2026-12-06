import { useEffect, useState } from 'react'
import WeatherCard from '../components/WeatherCard'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE = 'https://api.openweathermap.org/data/2.5/weather'
const CITIES = [
  { name: 'London', q: 'London' },
  { name: 'New York', q: 'New York' },
  { name: 'Tokyo', q: 'Tokyo' },
  { name: 'Sydney', q: 'Sydney' },
  { name: 'Paris', q: 'Paris' }
]
export default function Home() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedCity, setSelectedCity] = useState(() => localStorage.getItem('weather:city') || 'London')
  const [unit, setUnit] = useState(() => localStorage.getItem('weather:unit') || 'metric')

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true)
      setError('')
      // Debug check: If the key is missing, stop and show an error
      if (!API_KEY) {
        setError("API Key is missing. Check your .env file.")
        setLoading(false)
        return
      }

      try {
        const query = new URLSearchParams({ 
          q: selectedCity, 
          appid: API_KEY, 
          units: unit 
        })
        const res = await fetch(`${BASE}?${query}`)
        if (!res.ok) {
          // If the API rejects the key, show the exact reason
          const errorData = await res.json()
          throw new Error(errorData.message || 'Failed to fetch weather data')
        }
        const data = await res.json()
        setWeather(data)
      } catch (err) {
        setError(err.message)
        setWeather(null)
      } finally {
        setLoading(false)
      }
    }
    fetchWeather()
  }, [selectedCity, unit])
  const handleCityChange = (e) => {
    setSelectedCity(e.target.value)
    localStorage.setItem('weather:city', e.target.value)
  }
  const toggleUnit = () => {
    const newUnit = unit === 'metric' ? 'imperial' : 'metric'
    setUnit(newUnit)
    localStorage.setItem('weather:unit', newUnit)
  }
  return (
    <div className="page">
      <div className="header-controls">
        <h1>Weather Dashboard</h1>
        <button onClick={toggleUnit} className="unit-toggle">
          Switch to {unit === 'metric' ? '°F' : '°C'}
        </button>
      </div>

      <div className="controls">
        <label htmlFor="city-select">Choose a city:</label>
        <select id="city-select" value={selectedCity} onChange={handleCityChange}>
          {CITIES.map(c => <option key={c.q} value={c.q}>{c.name}</option>)}
        </select>
      </div>
      {/* This will now show the exact API error if one occurs */}
      {error && <p className="error" role="alert">{error}</p>}
      {loading && <p>Loading weather...</p>}
      
      <WeatherCard data={weather} unit={unit} />
    </div>
  )
}