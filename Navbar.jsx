import { NavLink } from 'react-router-dom'

export default function Navbar({ theme, setTheme }) {
  const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <nav className="navbar">
      <div className="nav-brand">🌤️ WeatherApp</div>
      
      <ul className="nav-links">
        <li><NavLink to="/" end className={linkClass}>Home</NavLink></li>
        <li><NavLink to="/about" className={linkClass}>About</NavLink></li>
        <li><NavLink to="/contact" className={linkClass}>Contact</NavLink></li>
        
        {/* Theme Toggle Button */}
        <li>
          <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle Theme">
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
        </li>
      </ul>
    </nav>
  )
}