export default function About() {
  return (
    <div className="page">
      <h1>About This Project</h1>
      <p>
        Welcome to <strong>WeatherApp</strong>! This is a responsive, client-side 
        Single Page Application (SPA) built to demonstrate modern web development 
        practices, including asynchronous data fetching, complex state management, 
        and persistent user preferences.
      </p>
      <h2>🛠️ The Build Stack</h2>
      <div className="stack-list">
        <ul>
          <li>
            <strong>React 18:</strong> Used for building the modular, component-based 
            user interface. The app utilizes hooks like <code>useState</code> and <code>useEffect</code> for state and lifecycle management.
          </li>
          <li>
            <strong>Vite:</strong> The build tool and development server. Vite was chosen 
            for its incredibly fast Hot Module Replacement (HMR) and optimized production builds.
          </li>
          <li>
            <strong>React Router v6:</strong> Powers the client-side routing. This allows 
            users to navigate between the Home, About, and Contact pages seamlessly without 
            full-page browser reloads.
          </li>
          <li>
            <strong>OpenWeatherMap API:</strong> A third-party REST API used to fetch live, 
            real-time weather metrics (temperature, humidity, wind speed, and conditions) 
            for major global cities.
          </li>
          <li>
            <strong>Local Storage:</strong> Leveraged to persist user preferences. Your selected 
            city, temperature unit (Celsius/Fahrenheit), and Light/Dark theme are saved directly 
            in your browser, surviving page refreshes and reboots.
          </li>
          <li>
            <strong>Firebase Hosting:</strong> The platform used to deploy and serve this 
            live application. It is configured with URL rewrites to support seamless React Router navigation.
          </li>
        </ul>
      </div>

      <h2>✨ Key Features</h2>
      <ul>
        <li><strong>Live Weather Engine:</strong> Select from five global cities to instantly fetch and display current weather data.</li>
        <li><strong>Dynamic Theming:</strong> Toggle seamlessly between Light Mode and Dark Mode.</li>
        <li><strong>Unit Conversion:</strong> Switch between Metric (°C) and Imperial (°F) units on the fly.</li>
        <li><strong>Accessible Contact Form:</strong> A fully accessible form with explicitly paired <code>&lt;label&gt;</code> tags for screen readers.</li>
      </ul>
    </div>
  )
}