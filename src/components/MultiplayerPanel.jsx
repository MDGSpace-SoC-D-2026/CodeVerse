import React, { useState } from 'react';
import { Check, Copy, Flag, MessageSquare, Play, Send, Square, Trophy, Users, Wifi, WifiOff } from 'lucide-react';

export default function MultiplayerPanel({
  roomCode,
  connected,
  players,
  myClientId,
  raceState,
  checkpoints,
  activeCheckpointIdx,
  raceElapsedMs,
  chatMessages,
  onStartRace,
  onStopRace,
  onSendChat,
  onTeleportToCheckpoint,
}) {
  const [copied, setCopied] = useState(false);
  const [chatText, setChatText] = useState('');

  function handleCopy() {
    navigator.clipboard?.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  function submitChat(e) {
    e.preventDefault();
    if (!chatText.trim()) return;
    onSendChat(chatText.trim());
    setChatText('');
  }

  const currentCp = checkpoints?.[activeCheckpointIdx];
  const sortedRacers = [...players].sort((a, b) => {
    if (a.finishedAt && b.finishedAt) return a.finishedAt - b.finishedAt;
    if (a.finishedAt) return -1;
    if (b.finishedAt) return 1;
    return (b.checkpointIndex || 0) - (a.checkpointIndex || 0);
  });

  return (
    <div
      className="glass-panel hud-interactive"
      style={{
        position: 'absolute',
        top: 78,
        right: 14,
        width: 315,
        maxHeight: 'calc(100vh - 170px)',
        overflowY: 'auto',
        borderRadius: 16,
        padding: 15,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        borderColor: 'rgba(168, 85, 247, 0.45)',
      }}
    >
      {/* Room Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Users size={17} color="#c084fc" />
          <span className="font-display" style={{ fontWeight: 700, fontSize: '0.98rem' }}>
            Room <span className="font-mono" style={{ color: '#e9d5ff' }}>{roomCode}</span>
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              fontSize: '0.7rem',
              padding: '2px 7px',
              borderRadius: 999,
              background: connected ? 'rgba(16,185,129,0.16)' : 'rgba(245,158,11,0.16)',
              color: connected ? '#34d399' : '#fbbf24',
            }}
          >
            {connected ? <Wifi size={11} /> : <WifiOff size={11} />}
            {connected ? 'Live' : 'Local'}
          </span>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ padding: '4px 8px', fontSize: '0.72rem' }}
            onClick={handleCopy}
          >
            {copied ? <Check size={13} color="#34d399" /> : <Copy size={13} />}
          </button>
        </div>
      </div>

      {/* Race Controls */}
      <div
        style={{
          padding: 12,
          borderRadius: 12,
          background: 'rgba(6, 10, 22, 0.72)',
          border: '1px solid rgba(168,85,247,0.28)',
          display: 'flex',
          flexDirection: 'column',
          gap: 9,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#e9d5ff', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Flag size={14} color="#fbbf24" />
            Checkpoint Code Race
          </span>
          {raceState === 'active' && (
            <span className="font-mono" style={{ fontSize: '0.78rem', color: '#fbbf24' }}>
              {(raceElapsedMs / 1000).toFixed(1)}s
            </span>
          )}
        </div>

        {raceState !== 'active' ? (
          <button type="button" className="btn btn-emerald" style={{ padding: '8px 12px', fontSize: '0.82rem' }} onClick={onStartRace}>
            <Play size={14} />
            Start 5-Checkpoint Code Race
          </button>
        ) : (
          <>
            {currentCp ? (
              <div style={{ fontSize: '0.78rem', color: '#cbd5e1', lineHeight: 1.45 }}>
                Next CP ({activeCheckpointIdx + 1}/{checkpoints.length}):{' '}
                <strong style={{ color: '#fbbf24' }}>{currentCp.label}</strong>
                <div style={{ marginTop: 6, display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className="btn btn-amber"
                    style={{ padding: '6px 10px', fontSize: '0.74rem', flex: 1 }}
                    onClick={() => onTeleportToCheckpoint(currentCp)}
                  >
                    Fly / Warp Near CP
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ padding: '6px 10px', fontSize: '0.74rem' }}
                    onClick={onStopRace}
                    title="End Race"
                  >
                    <Square size={12} />
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#34d399', fontSize: '0.82rem', fontWeight: 700 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Trophy size={15} /> Race Completed!
                </span>
                <button type="button" className="btn btn-ghost" style={{ padding: '5px 9px', fontSize: '0.74rem' }} onClick={onStopRace}>
                  Reset
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Players / Leaderboard */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '0.05em' }}>
          Players in City ({players.length})
        </span>
        {sortedRacers.map((p) => (
          <div
            key={p.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '7px 10px',
              borderRadius: 10,
              background: p.id === myClientId ? 'rgba(56,189,248,0.14)' : 'rgba(6,10,22,0.55)',
              border: '1px solid rgba(148,163,184,0.14)',
              fontSize: '0.8rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  background: p.color || '#38bdf8',
                }}
              />
              <span style={{ fontWeight: 600 }}>
                {p.handle} {p.id === myClientId ? '(You)' : ''}
              </span>
            </div>
            <span className="font-mono" style={{ fontSize: '0.74rem', color: p.finishedAt ? '#34d399' : '#94a3b8' }}>
              {raceState === 'active'
                ? p.finishedAt
                  ? `${(p.finishedAt / 1000).toFixed(1)}s`
                  : `CP ${p.checkpointIndex || 0}/${checkpoints.length}`
                : `${p.rating}`}
            </span>
          </div>
        ))}
      </div>

      {/* Compact Room Chat */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: 5 }}>
          <MessageSquare size={12} /> Room Chat
        </span>
        <div
          style={{
            maxHeight: 96,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            padding: 8,
            borderRadius: 10,
            background: 'rgba(4,7,17,0.65)',
            fontSize: '0.76rem',
          }}
        >
          {chatMessages.length === 0 ? (
            <span style={{ color: '#64748b' }}>Share Room Code "{roomCode}" in another tab or with friends!</span>
          ) : (
            chatMessages.map((m, i) => (
              <div key={i}>
                <strong style={{ color: m.color || '#38bdf8' }}>{m.handle}:</strong>{' '}
                <span style={{ color: '#e2e8f0' }}>{m.text}</span>
              </div>
            ))
          )}
        </div>
        <form onSubmit={submitChat} style={{ display: 'flex', gap: 6 }}>
          <input
            type="text"
            className="input-box"
            placeholder="Say hi..."
            value={chatText}
            onChange={(e) => setChatText(e.target.value)}
            style={{ padding: '7px 10px', fontSize: '0.78rem' }}
          />
          <button type="submit" className="btn btn-primary" style={{ padding: '7px 10px' }}>
            <Send size={13} />
          </button>
        </form>
      </div>
    </div>
  );
}
