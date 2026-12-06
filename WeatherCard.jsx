export default function WeatherCard({ data, unit }) {
  if (!data) return null
  const { name, sys, main, weather, wind } = data
  const icon = weather?.[0]?.icon
  const desc = weather?.[0]?.description
  
  const symbol = unit === 'metric' ? '°C' : '°F'
  const speedUnit = unit === 'metric' ? 'm/s' : 'mph'

  return (
    <div className="weather-card">
      <h2>{name}, {sys?.country}</h2>
      <img src={`https://openweathermap.org/img/wn/${icon}@4x.png`} alt={desc} width="120" />
      <p className="temp">{Math.round(main.temp)}{symbol}</p>
      <p className="desc">{desc}</p>
      <div className="details">
        <span>Feels like: {Math.round(main.feels_like)}{symbol}</span>
        <span>Humidity: {main.humidity}%</span>
        <span>Wind: {wind.speed} {speedUnit}</span>
      </div>
    </div>
  )
}