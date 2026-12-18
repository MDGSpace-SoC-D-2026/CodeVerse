import React, { useState } from 'react';
import { fetchCodeforcesCityData } from './data/codeforcesService.js';
import LoginScreen from './components/LoginScreen.jsx';
import ModeSelectScreen from './components/ModeSelectScreen.jsx';
import CityView from './components/CityView.jsx';

export default function App() {
  const [cityData, setCityData] = useState(null);
  const [mode, setMode] = useState(null); // null | 'city' | 'focused' | 'multiplayer'
  const [roomCode, setRoomCode] = useState('');

  async function handleLogin(handle) {
    const data = await fetchCodeforcesCityData(handle);
    setCityData(data);
    setMode(null);
  }

  function handleSelectMode(selectedMode, opts = {}) {
    if (selectedMode === 'multiplayer') {
      setRoomCode(opts.roomCode || 'CV2026');
    }
    setMode(selectedMode);
  }

  if (!cityData) {
    return <LoginScreen onLoginSuccess={handleLogin} />;
  }

  if (!mode) {
    return (
      <ModeSelectScreen
        cityData={cityData}
        onSelectMode={handleSelectMode}
        onChangeHandle={() => {
          setCityData(null);
          setMode(null);
        }}
      />
    );
  }

  return (
    <CityView
      cityData={cityData}
      mode={mode}
      roomCode={roomCode}
      onExitMode={() => setMode(null)}
    />
  );
}
