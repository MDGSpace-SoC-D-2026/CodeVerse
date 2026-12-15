
import { useState } from 'react'
import './App.css'
import CityScene from './CityScene'

function App() {

  // Remember the currently selected game mode
  const [selectedMode, setSelectedMode] = useState('city')

  // Remember whether the login panel is open
  const [loginOpen, setLoginOpen] = useState(false)

  const [activeScreen, setActiveScreen] = useState('home')

  const [graphics, setGraphics] = useState('high')

  // All available game modes
  const modes = [
    {
      id: 'city',
      title: 'CITY MODE',
      description: 'Explore the city freely.',
      icon: '🏙️',
    },
    {
      id: 'focused',
      title: 'FOCUSED MODE',
      description: 'Solve problems to progress.',
      icon: '⚡',
    },
    {
      id: 'multiplayer',
      title: 'MULTIPLAYER',
      description: 'Connect with friends using a room code.',
      icon: '👥',
    },
  ]

  function handlePlay() {
  setActiveScreen(selectedMode)
}

if (activeScreen === 'city') {
  return (
    <div className="city-page">
      <button
        className="login-toggle"
        onClick={() => setActiveScreen('home')}
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          zIndex: 10,
        }}
      >
        ← BACK TO HOME
      </button>

      <CityScene />
    </div>
  )
}

if (activeScreen !== 'home') {
  return (
    <div className="home-page">
      <button
        className="login-toggle"
        onClick={() => setActiveScreen('home')}
      >
        ← BACK TO HOME
      </button>

      <main className="mode-screen">
        <h1>{activeScreen.toUpperCase()} MODE</h1>
        <p>Welcome to your new CodeVerse experience.</p>
      </main>
    </div>
  )
}
  

  return (
    <div className="home-page">

      {/* Top navigation */}
      <header className="top-bar">

        <div className="brand">
          CODE<span>VERSE</span>
        </div>

       <div className="nav-controls">

  <div className="graphics-selector">
    <span>GRAPHICS</span>

    <select
      value={graphics}
      onChange={(e) => setGraphics(e.target.value)}
    >
      <option value="low">LOW</option>
      <option value="medium">MEDIUM</option>
      <option value="high">HIGH</option>
    </select>
  </div>

  <button
    className="login-toggle"
    onClick={() => setLoginOpen(!loginOpen)}
  >
    {loginOpen ? 'CLOSE LOGIN ✕' : 'CONNECT ACCOUNT +'}
  </button>

</div>

      </header>

      {/* Login panel */}
      {loginOpen && (
        <div className="login-panel">

          <h2>CONNECT YOUR PROFILE</h2>
          <p>Choose your competitive programming platform.</p>

          <button>CODEFORCES — PRIMARY</button>
          <button>CODECHEF</button>
          <button>ATCODER</button>

        </div>
      )}

      {/* Main mode selection */}
      <main className="mode-screen">

        <div className="heading">
          <p>WELCOME TO THE UNIVERSE</p>
          <h1>SELECT YOUR MODE</h1>
          <span>Choose how you want to experience CodeVerse.</span>
        </div>

        <div className="mode-container">

          {modes.map((mode) => (

            <button
              key={mode.id}
              className={`mode-card ${
                selectedMode === mode.id ? 'selected' : ''
              }`}
              onClick={() => setSelectedMode(mode.id)}
            >

              <div className="mode-image">
                <span>{mode.icon}</span>
              </div>

              <div className="mode-info">
                <h2>{mode.title}</h2>
                <p>{mode.description}</p>
              </div>

            </button>

          ))}

        </div>

       <button
  className="play-button"
  onClick={handlePlay}
>
  ENTER THE VERSE →
</button>

      </main>

      {/* Footer */}
      <footer className="bottom-bar">
        <span>CODEVERSE © 2026</span>
        <span>BUILT BY AADITYA AGARWAL</span>
      </footer>

    </div>
  )
}

export default App
