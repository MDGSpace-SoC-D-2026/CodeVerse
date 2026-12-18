import React, { useState } from 'react';
import { Loader2, Sparkles, Terminal } from 'lucide-react';

const PRESET_HANDLES = ['technicalaa115', 'tourist', 'jiangly', 'newbie_dev'];

export default function LoginScreen({ onLoginSuccess }) {
  const [handle, setHandle] = useState('technicalaa115');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e, customHandle = null) {
    if (e) e.preventDefault();
    const target = (customHandle ?? handle).trim();
    if (!target) {
      setError('Enter your Codeforces handle to enter the city.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await onLoginSuccess(target);
    } catch (err) {
      setError(err.message || 'Could not load Codeforces profile.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="screen-backdrop" style={{ justifyContent: 'center' }}>
      <div className="grid-overlay" />
      <div className="scanlines" />

      {/* Decorative Cyber Skyline Silhouette */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '38vh',
          pointerEvents: 'none',
          opacity: 0.38,
          zIndex: 0,
        }}
      >
        <defs>
          <linearGradient id="skylineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#060913" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path
          fill="url(#skylineGrad)"
          d="M0,320 L0,230 L48,230 L48,170 L96,170 L96,245 L140,245 L140,120 L195,120 L195,210 L240,210 L240,95 L290,75 L340,95 L340,220 L395,220 L395,155 L460,155 L460,240 L515,240 L515,60 L565,30 L615,60 L615,205 L675,205 L675,135 L730,135 L730,225 L790,225 L790,85 L845,85 L845,190 L910,190 L910,45 L965,45 L965,215 L1035,215 L1035,140 L1100,140 L1100,230 L1160,230 L1160,105 L1220,105 L1220,195 L1285,195 L1285,150 L1350,150 L1350,240 L1440,240 L1440,320 Z"
        />
      </svg>

      <div className="hero-login-wrap">
        <div className="brand-pill" style={{ borderColor: 'rgba(168,85,247,0.45)', color: '#d8b4fe' }}>
          <Sparkles size={14} />
          Codeforces 3D Universe
        </div>

        <h1
          className="glitch-title"
          data-text="CODEVERSE"
          style={{
            fontSize: 'clamp(3rem, 7.5vw, 5.4rem)',
            lineHeight: 1.0,
          }}
        >
          CODEVERSE
        </h1>

        <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.55, maxWidth: 520 }}>
          Your competitive programming journey rebuilt as a living 3D cyber-city. Explore your
          districts, unlock faster rides, and race friends through code checkpoints.
        </p>

        {/* Clean Terminal Login Box (No formulas!) */}
        <div className="glass-panel hero-terminal-card">
          <form
            onSubmit={(e) => handleSubmit(e)}
            style={{ display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'left' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label
                htmlFor="cf-handle-input"
                className="font-cyber"
                style={{ fontSize: '0.76rem', fontWeight: 700, color: '#7dd3fc', letterSpacing: '0.1em' }}
              >
                CODEFORCES HANDLE
              </label>
              <span className="font-mono" style={{ fontSize: '0.72rem', color: '#64748b' }}>
                NO PASSWORD NEEDED
              </span>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <input
                id="cf-handle-input"
                type="text"
                className="input-box font-mono"
                placeholder="Enter handle (e.g. tourist)"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                disabled={loading}
                style={{ flex: 1, minWidth: 220 }}
              />
              <button
                type="submit"
                className="btn btn-primary font-cyber"
                style={{ minWidth: 168, letterSpacing: '0.06em', fontSize: '0.86rem' }}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 size={17} className="spin" />
                    SYNCING...
                  </>
                ) : (
                  <>
                    <Terminal size={17} />
                    ENTER CITY
                  </>
                )}
              </button>
            </div>

            {error && (
              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: 10,
                  background: 'rgba(244, 63, 94, 0.14)',
                  border: '1px solid rgba(244, 63, 94, 0.45)',
                  color: '#fda4af',
                  fontSize: '0.84rem',
                }}
              >
                {error}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 4 }}>
              <span style={{ fontSize: '0.74rem', color: '#64748b' }}>
                Try a handle right away:
              </span>
              <div className="preset-row">
                {PRESET_HANDLES.map((h) => (
                  <button
                    key={h}
                    type="button"
                    className="preset-chip"
                    onClick={() => {
                      setHandle(h);
                      handleSubmit(null, h);
                    }}
                    disabled={loading}
                  >
                    @{h}
                  </button>
                ))}
              </div>
            </div>
          </form>
        </div>

        <div
          className="font-mono"
          style={{
            display: 'flex',
            gap: 20,
            flexWrap: 'wrap',
            justifyContent: 'center',
            fontSize: '0.76rem',
            color: '#64748b',
          }}
        >
          <span>[ 01 ] CITY ROAM</span>
          <span>[ 02 ] FOCUSED DISTRICT LOCK</span>
          <span>[ 03 ] MULTIPLAYER RACE</span>
        </div>
      </div>
    </div>
  );
}
