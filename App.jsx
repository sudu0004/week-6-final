import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'

export default function App() {
  // Read theme from localStorage, default to 'dark'
  const [theme, setTheme] = useState(() => localStorage.getItem('weather:theme') || 'dark')

  // Apply theme class to the body element whenever it changes
  useEffect(() => {
    document.body.className = theme
    localStorage.setItem('weather:theme', theme)
  }, [theme])

  return (
    <div className="app">
      {/* Pass theme and setTheme down to Navbar so the toggle can live there */}
      <Navbar theme={theme} setTheme={setTheme} />
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<h2 style={{padding:'2rem'}}>404 — Page Not Found</h2>} />
        </Routes>
      </main>
    </div>
  )
}