import React, { useState } from 'react';
import { KeyRound, Shield, Users, X } from 'lucide-react';

export default function MultiplayerRoomModal({ userHandle, onClose, onEnterRoom }) {
  const [inviteCode, setInviteCode] = useState('');
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');

  async function handleInitializeRoom() {
    setError('');
    setCreating(true);
    try {
      const res = await fetch('/api/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ handle: userHandle }),
      });
      if (res.ok) {
        const { code } = await res.json();
        onEnterRoom(code);
        return;
      }
      const fallback = Math.random().toString(36).substring(2, 8).toUpperCase();
      onEnterRoom(fallback);
    } catch {
      const fallback = Math.random().toString(36).substring(2, 8).toUpperCase();
      onEnterRoom(fallback);
    } finally {
      setCreating(false);
    }
  }

  function handleJoin(e) {
    e.preventDefault();
    const clean = inviteCode.toUpperCase().replace(/[^A-Z0-9]/g, '').trim();
    if (clean.length < 4 || clean.length > 8) {
      setError('Enter a valid 4–8 character invite code (e.g. A1B2C3).');
      return;
    }
    setError('');
    onEnterRoom(clean);
  }

  return (
    <div className="modal-overlay">
      <div className="mp-window">
        {/* Header matching reference */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            paddingBottom: 16,
            borderBottom: '1px solid rgba(148,163,184,0.18)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <h2
              className="glitch-title"
              data-text="MULTIPLAYER"
              style={{ fontSize: '1.8rem', color: '#7dd3fc' }}
            >
              MULTIPLAYER
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              className="font-cyber"
              style={{
                display: 'inline-flex',
                borderRadius: 8,
                overflow: 'hidden',
                border: '1px solid rgba(56,189,248,0.35)',
                fontSize: '0.72rem',
                fontWeight: 700,
              }}
            >
              <span style={{ padding: '7px 14px', background: '#7dd3fc', color: '#040711' }}>
                PRIVATE ROOMS
              </span>
              <span style={{ padding: '7px 14px', background: 'rgba(15,23,42,0.9)', color: '#94a3b8' }}>
                CODE RACE
              </span>
            </div>

            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: 7 }}
              onClick={onClose}
              title="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Two Side-by-Side Room Panels */}
        <div className="mp-split">
          {/* Left: Create Private Room */}
          <div className="mp-panel">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                className="font-cyber"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 9,
                  fontSize: '0.96rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                }}
              >
                <Shield size={17} color="#7dd3fc" />
                CREATE PRIVATE ROOM
              </div>
              <p style={{ color: '#94a3b8', fontSize: '0.86rem', lineHeight: 1.55 }}>
                Generate a private Room Code to roam the 3D city with friends or launch a live
                5-checkpoint Code Race.
              </p>
            </div>

            <button
              type="button"
              className="mp-btn-cyan"
              onClick={handleInitializeRoom}
              disabled={creating}
            >
              {creating ? 'INITIALIZING...' : 'INITIALIZE ROOM'}
            </button>
          </div>

          {/* Right: Join via Invite Code */}
          <form className="mp-panel" onSubmit={handleJoin}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                className="font-cyber"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 9,
                  fontSize: '0.96rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                }}
              >
                <KeyRound size={17} color="#c084fc" />
                JOIN VIA INVITE CODE
              </div>
              <p style={{ color: '#94a3b8', fontSize: '0.86rem', lineHeight: 1.55 }}>
                Enter a 6-character room code shared by your friend to connect instantly.
              </p>

              <input
                type="text"
                className="mp-code-input"
                placeholder="A1B2C3"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                maxLength={8}
                autoFocus
              />

              {error && (
                <span style={{ color: '#fda4af', fontSize: '0.78rem' }}>{error}</span>
              )}
            </div>

            <button type="submit" className="mp-btn-outline">
              AUTHENTICATE &amp; JOIN
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
