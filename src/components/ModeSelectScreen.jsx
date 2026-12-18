import React, { useState } from 'react';
import { ArrowLeft, Compass, Lock, Users } from 'lucide-react';
import { RATING_TIERS } from '../data/districts.js';
import MultiplayerRoomModal from './MultiplayerRoomModal.jsx';

export default function ModeSelectScreen({ cityData, onSelectMode, onChangeHandle }) {
  const [showRoomModal, setShowRoomModal] = useState(false);

  const { user, tier, totalSolved, activeDays, source } = cityData;

  // Next rating / vehicle unlock progress
  const currentTierIdx = RATING_TIERS.findIndex((t) => t.vehicleId === tier.vehicleId);
  const nextTier = currentTierIdx >= 0 && currentTierIdx < RATING_TIERS.length - 1
    ? RATING_TIERS[currentTierIdx + 1]
    : null;
  const ratingPct = nextTier
    ? Math.max(
        5,
        Math.min(100, Math.round(((user.rating - tier.min) / Math.max(1, nextTier.min - tier.min)) * 100))
      )
    : 100;

  return (
    <div className="screen-backdrop" style={{ justifyContent: 'flex-start', paddingTop: 28 }}>
      <div className="grid-overlay" />
      <div className="scanlines" />

      <div className="mode-shell" style={{ maxWidth: 1120 }}>
        {/* Compact User Profile & Next-Unlock Progress Header */}
        <div className="glass-panel profile-banner" style={{ padding: '16px 22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              className="font-cyber"
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: `${tier.rankColor}22`,
                border: `2px solid ${tier.rankColor}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '1.1rem',
                color: tier.rankColor,
              }}
            >
              {user.handle.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span className="font-cyber" style={{ fontSize: '1.18rem', fontWeight: 700 }}>
                  @{user.handle}
                </span>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: 999,
                    background: `${tier.rankColor}22`,
                    color: tier.rankColor,
                    border: `1px solid ${tier.rankColor}55`,
                    textTransform: 'uppercase',
                  }}
                >
                  {tier.rankTitle} • {user.rating}
                </span>
                <span
                  style={{
                    fontSize: '0.68rem',
                    padding: '2px 7px',
                    borderRadius: 999,
                    background: source === 'demo' ? 'rgba(245,158,11,0.16)' : 'rgba(16,185,129,0.16)',
                    color: source === 'demo' ? '#fbbf24' : '#34d399',
                  }}
                >
                  {source === 'demo' ? 'Snapshot' : 'Live CF'}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6, flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                  <strong style={{ color: '#e2e8f0' }}>{tier.cityLevel}</strong> · {totalSolved} Solved ·{' '}
                  {activeDays} Active Days · Ride:{' '}
                  <strong style={{ color: '#38bdf8' }}>{tier.vehicleName}</strong>
                </span>
                {nextTier && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div
                      style={{
                        width: 86,
                        height: 6,
                        borderRadius: 999,
                        background: 'rgba(148,163,184,0.2)',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${ratingPct}%`,
                          height: '100%',
                          background: `linear-gradient(90deg, ${tier.rankColor}, #38bdf8)`,
                        }}
                      />
                    </div>
                    <span className="font-mono" style={{ fontSize: '0.7rem', color: '#7dd3fc' }}>
                      {nextTier.min - user.rating} rating to {nextTier.vehicleName}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <button type="button" className="btn btn-ghost" onClick={onChangeHandle}>
            <ArrowLeft size={16} />
            Change Handle
          </button>
        </div>

        {/* Lobby Title in Glitchy Font */}
        <div style={{ textAlign: 'center', marginTop: 4 }}>
          <h1
            className="glitch-title"
            data-text="SELECT A GAME MODE"
            style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.4rem)' }}
          >
            SELECT A GAME MODE
          </h1>
        </div>

        {/* 3 Tall Poster Tiles (Fortnite Lobby Style) */}
        <div className="poster-grid">
          {/* Tile 1: CITY MODE */}
          <div
            className="poster-card city"
            onClick={() => onSelectMode('city')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectMode('city')}
          >
            <svg className="poster-art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
              <defs>
                <radialGradient id="cGlow" cx="50%" cy="35%" r="60%">
                  <stop offset="0%" stopColor="#0284c7" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#060913" stopOpacity="1" />
                </radialGradient>
              </defs>
              <rect width="400" height="500" fill="url(#cGlow)" />
              {/* Stylized Cyber City Skyline */}
              <g fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" opacity="0.9">
                <rect x="35" y="190" width="55" height="240" rx="3" />
                <rect x="105" y="130" width="68" height="300" rx="3" />
                <polygon points="175,430 190,65 225,65 245,430" fill="#111c36" />
                <rect x="255" y="155" width="60" height="275" rx="3" />
                <rect x="325" y="210" width="48" height="220" rx="3" />
              </g>
              <ellipse cx="207" cy="120" rx="58" ry="14" fill="none" stroke="#22d3ee" strokeWidth="3" />
              <circle cx="207" cy="52" r="6" fill="#7dd3fc" />
            </svg>
            <div className="poster-scrim" />

            <div className="poster-content">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Compass size={18} color="#38bdf8" />
                <span className="font-mono" style={{ fontSize: '0.74rem', color: '#7dd3fc' }}>
                  FREE EXPLORATION
                </span>
              </div>
              <h2 className="glitch-title" data-text="CITY MODE" style={{ fontSize: '2.1rem' }}>
                CITY MODE
              </h2>
              <p style={{ color: '#cbd5e1', fontSize: '0.85rem', lineHeight: 1.45 }}>
                Roam your entire 3D Codeforces skyline, inspect solved problems, open the City Map,
                and replay growth over time.
              </p>
              <button
                type="button"
                className="poster-play-btn"
                style={{ background: '#38bdf8', color: '#040711' }}
              >
                PLAY
              </button>
            </div>
          </div>

          {/* Tile 2: FOCUSED MODE */}
          <div
            className="poster-card focused"
            onClick={() => onSelectMode('focused')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectMode('focused')}
          >
            <svg className="poster-art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
              <defs>
                <radialGradient id="fGlow" cx="50%" cy="35%" r="60%">
                  <stop offset="0%" stopColor="#d97706" stopOpacity="0.62" />
                  <stop offset="100%" stopColor="#09070d" stopOpacity="1" />
                </radialGradient>
              </defs>
              <rect width="400" height="500" fill="url(#fGlow)" />
              {/* Energy Gate & Padlock Emblem */}
              <g stroke="#fbbf24" strokeWidth="2.5" fill="none" opacity="0.88">
                <rect x="65" y="135" width="270" height="210" rx="12" strokeDasharray="10 8" />
                <line x1="65" y1="190" x2="335" y2="190" strokeOpacity="0.45" />
                <line x1="65" y1="245" x2="335" y2="245" strokeOpacity="0.45" />
                <line x1="65" y1="300" x2="335" y2="300" strokeOpacity="0.45" />
              </g>
              <rect x="155" y="170" width="90" height="78" rx="12" fill="#1e1b18" stroke="#fbbf24" strokeWidth="3.5" />
              <path d="M172 170 V142 A28 28 0 0 1 228 142 V170" fill="none" stroke="#fbbf24" strokeWidth="5" />
              <circle cx="200" cy="208" r="10" fill="#fbbf24" />
            </svg>
            <div className="poster-scrim" />

            <div className="poster-content">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Lock size={18} color="#fbbf24" />
                <span className="font-mono" style={{ fontSize: '0.74rem', color: '#fde68a' }}>
                  2/2 TOLL CHALLENGE
                </span>
              </div>
              <h2 className="glitch-title" data-text="FOCUSED MODE" style={{ fontSize: '2.1rem' }}>
                FOCUSED MODE
              </h2>
              <p style={{ color: '#cbd5e1', fontSize: '0.85rem', lineHeight: 1.45 }}>
                District exit roads lock behind energy gates. Solve at least{' '}
                <strong>2 problems</strong> of that district’s topic before you can leave!
              </p>
              <button
                type="button"
                className="poster-play-btn"
                style={{ background: '#fbbf24', color: '#09070d' }}
              >
                PLAY
              </button>
            </div>
          </div>

          {/* Tile 3: MULTIPLAYER */}
          <div
            className="poster-card multiplayer"
            onClick={() => setShowRoomModal(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setShowRoomModal(true)}
          >
            <svg className="poster-art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
              <defs>
                <radialGradient id="mGlow" cx="50%" cy="35%" r="60%">
                  <stop offset="0%" stopColor="#9333ea" stopOpacity="0.68" />
                  <stop offset="100%" stopColor="#070511" stopOpacity="1" />
                </radialGradient>
              </defs>
              <rect width="400" height="500" fill="url(#mGlow)" />
              {/* Dual Racing Lanes + Checkpoint Beams */}
              <polygon points="110,450 175,110 225,110 290,450" fill="#130f26" stroke="#c084fc" strokeWidth="2" />
              <line x1="200" y1="120" x2="200" y2="450" stroke="#e879f9" strokeWidth="3" strokeDasharray="14 12" />
              <rect x="192" y="40" width="16" height="170" fill="#fbbf24" opacity="0.55" />
              <ellipse cx="200" cy="190" rx="52" ry="14" fill="none" stroke="#fbbf24" strokeWidth="3.5" />
              <rect x="135" y="295" width="46" height="72" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
              <rect x="219" y="255" width="46" height="72" rx="8" fill="#0f172a" stroke="#f43f5e" strokeWidth="2.5" />
            </svg>
            <div className="poster-scrim" />

            <div className="poster-content">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Users size={18} color="#c084fc" />
                <span className="font-mono" style={{ fontSize: '0.74rem', color: '#e9d5ff' }}>
                  ROOM CODE • CODE RACE
                </span>
              </div>
              <h2 className="glitch-title" data-text="MULTIPLAYER" style={{ fontSize: '2.1rem' }}>
                MULTIPLAYER
              </h2>
              <p style={{ color: '#cbd5e1', fontSize: '0.85rem', lineHeight: 1.45 }}>
                Connect via Room Code, roam the city together, and race across coding-problem
                checkpoints!
              </p>
              <button
                type="button"
                className="poster-play-btn"
                style={{ background: '#c084fc', color: '#070511' }}
              >
                OPEN ROOM CODE
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Room Code Window */}
      {showRoomModal && (
        <MultiplayerRoomModal
          userHandle={user.handle}
          onClose={() => setShowRoomModal(false)}
          onEnterRoom={(code) => {
            setShowRoomModal(false);
            onSelectMode('multiplayer', { roomCode: code });
          }}
        />
      )}
    </div>
  );
}
