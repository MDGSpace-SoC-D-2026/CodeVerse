import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  Car,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Eye,
  Flag,
  Lock,
  LockOpen,
  Map as MapIcon,
  MapPin,
  Moon,
  ShieldAlert,
  Sun,
  Sunrise,
  Zap,
} from 'lucide-react';
import { DISTRICTS, RATING_TIERS } from '../data/districts.js';
import { pickTaskForDistrict } from '../data/tollTasks.js';
import { CityWorld } from '../engine/CityWorld.js';
import BuildingInspector from './BuildingInspector.jsx';
import CityMapModal from './CityMapModal.jsx';
import MultiplayerPanel from './MultiplayerPanel.jsx';
import TollChallengeModal from './TollChallengeModal.jsx';

export default function CityView({ cityData, mode, roomCode, onExitMode }) {
  const mountRef = useRef(null);
  const worldRef = useRef(null);
  const wsRef = useRef(null);
  const myClientIdRef = useRef('local-me');
  const usedTaskIdsRef = useRef(new Set());

  const [cameraMode, setCameraMode] = useState('follow');
  const [lightPreset, setLightPreset] = useState('night');
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [currentDistrictId, setCurrentDistrictId] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(cityData.tier.vehicleId);
  const [demoUnlockVehicles, setDemoUnlockVehicles] = useState(false);

  // City Timeline state
  const [timelineSec, setTimelineSec] = useState(cityData.maxSolvedAt);

  // Focused Mode state: { [districtId]: count }
  const [focusedCleared, setFocusedCleared] = useState({});
  const [activeToll, setActiveToll] = useState(null); // { type: 'focused' | 'checkpoint', districtId, task, checkpointIndex }
  const [toastMsg, setToastMsg] = useState('');

  // Multiplayer Mode state
  const [wsConnected, setWsConnected] = useState(false);
  const [myClientId, setMyClientId] = useState('local-me');
  const [players, setPlayers] = useState([
    {
      id: 'local-me',
      handle: cityData.user.handle,
      rating: cityData.user.rating,
      vehicle: cityData.tier.vehicleId,
      color: '#38bdf8',
      checkpointIndex: 0,
      finishedAt: null,
    },
  ]);
  const [raceState, setRaceState] = useState('idle');
  const [raceStartAt, setRaceStartAt] = useState(null);
  const [raceElapsedMs, setRaceElapsedMs] = useState(0);
  const [checkpoints, setCheckpoints] = useState([]);
  const [myCheckpointIdx, setMyCheckpointIdx] = useState(0);
  const [chatMessages, setChatMessages] = useState([]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg((prev) => (prev === msg ? '' : prev)), 3200);
  };

  // Race clock ticker
  useEffect(() => {
    if (raceState !== 'active' || !raceStartAt) return;
    const id = setInterval(() => {
      setRaceElapsedMs(Date.now() - raceStartAt);
    }, 100);
    return () => clearInterval(id);
  }, [raceState, raceStartAt]);

  // 'M' key shortcut for City Map
  useEffect(() => {
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      if (e.code === 'KeyM') {
        setShowMap((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Mount Three.js CityWorld
  useEffect(() => {
    if (!mountRef.current) return;
    const world = new CityWorld(mountRef.current, {
      onCameraModeChange: (m) => setCameraMode(m),
      onSelectBuilding: (b) => setSelectedBuilding(b),
      onDistrictChange: (dId) => setCurrentDistrictId(dId),
      onFocusedBarrierHit: (dId) => {
        openFocusedChallenge(dId);
      },
      onReachCheckpoint: (cp) => {
        openCheckpointChallenge(cp);
      },
      onPlayerMove: (pose) => {
        if (wsRef.current && wsRef.current.readyState === 1) {
          const now = performance.now();
          if (!wsRef.current._lastSent || now - wsRef.current._lastSent > 60) {
            wsRef.current._lastSent = now;
            wsRef.current.send(
              JSON.stringify({
                type: 'state',
                x: pose.x,
                y: pose.y,
                z: pose.z,
                yaw: pose.yaw,
                vehicle: pose.vehicle,
              })
            );
          }
        }
      },
    });
    world.loadCity(cityData);
    world.setGameMode(mode, {});
    worldRef.current = world;

    return () => {
      world.dispose();
      worldRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cityData, mode]);

  // Sync Focused mode cleared map into 3D world
  useEffect(() => {
    worldRef.current?.updateFocusedCleared(focusedCleared);
  }, [focusedCleared]);

  // Sync Timeline slider into 3D world
  useEffect(() => {
    worldRef.current?.updateTimeline(timelineSec);
  }, [timelineSec]);

  // Sync Race checkpoints into 3D world
  useEffect(() => {
    worldRef.current?.setRaceCheckpoints(checkpoints, myCheckpointIdx);
  }, [checkpoints, myCheckpointIdx]);

  // WebSocket Multiplayer Connection
  useEffect(() => {
    if (mode !== 'multiplayer' || !roomCode) return;
    const proto = window.location.protocol === 'https:' ? 'wss' : 'ws';
    const wsUrl = `${proto}://${window.location.host}/ws`;
    let ws;
    try {
      ws = new WebSocket(wsUrl);
      wsRef.current = ws;
    } catch {
      return;
    }

    ws.onopen = () => {
      setWsConnected(true);
      ws.send(
        JSON.stringify({
          type: 'join',
          roomCode,
          handle: cityData.user.handle,
          rating: cityData.user.rating,
          vehicle: selectedVehicle,
        })
      );
    };

    ws.onmessage = (ev) => {
      let msg;
      try {
        msg = JSON.parse(ev.data);
      } catch {
        return;
      }
      if (msg.type === 'joined') {
        myClientIdRef.current = msg.clientId;
        setMyClientId(msg.clientId);
        setPlayers(msg.players || []);
        setCheckpoints(msg.checkpoints || []);
        setRaceState(msg.raceState || 'idle');
        worldRef.current?.syncRemotePlayers(msg.players || [], msg.clientId);
      } else if (msg.type === 'player_joined') {
        setPlayers((prev) => {
          const next = [...prev.filter((p) => p.id !== msg.player.id), msg.player];
          worldRef.current?.syncRemotePlayers(next, myClientIdRef.current);
          return next;
        });
        showToast(`${msg.player.handle} joined the room!`);
      } else if (msg.type === 'player_left') {
        setPlayers((prev) => {
          const next = prev.filter((p) => p.id !== msg.id);
          worldRef.current?.syncRemotePlayers(next, myClientIdRef.current);
          return next;
        });
      } else if (msg.type === 'player_state') {
        setPlayers((prev) => {
          const next = prev.map((p) =>
            p.id === msg.id
              ? { ...p, x: msg.x, y: msg.y, z: msg.z, yaw: msg.yaw, vehicle: msg.vehicle }
              : p
          );
          worldRef.current?.syncRemotePlayers(next, myClientIdRef.current);
          return next;
        });
      } else if (msg.type === 'race_started') {
        setRaceState('active');
        setRaceStartAt(msg.raceStartAt || Date.now());
        setCheckpoints(msg.checkpoints || []);
        setMyCheckpointIdx(0);
        setPlayers(msg.players || []);
        showToast('Code Race Started! Head to Checkpoint 1!');
      } else if (msg.type === 'race_stopped') {
        setRaceState('idle');
        setCheckpoints([]);
        setMyCheckpointIdx(0);
      } else if (msg.type === 'race_progress') {
        setPlayers(msg.players || []);
        if (msg.finishedAt) {
          showToast(`${msg.handle} finished in ${(msg.finishedAt / 1000).toFixed(1)}s!`);
        }
      } else if (msg.type === 'chat') {
        setChatMessages((prev) => [...prev.slice(-24), msg]);
      }
    };

    ws.onclose = () => {
      setWsConnected(false);
    };

    return () => {
      ws.close();
      wsRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, roomCode]);

  function openFocusedChallenge(districtId) {
    if (!districtId) return;
    setActiveToll((curr) => {
      if (curr) return curr;
      const task = pickTaskForDistrict(districtId, usedTaskIdsRef.current);
      usedTaskIdsRef.current.add(task.id);
      return { type: 'focused', districtId, task };
    });
  }

  function openCheckpointChallenge(cp) {
    setActiveToll((curr) => {
      if (curr) return curr;
      const task = pickTaskForDistrict(cp.districtId, usedTaskIdsRef.current);
      usedTaskIdsRef.current.add(task.id);
      return {
        type: 'checkpoint',
        districtId: cp.districtId,
        checkpointIndex: cp.index,
        checkpointLabel: cp.label,
        task,
      };
    });
  }

  function handleTollSolved() {
    if (!activeToll) return;
    if (activeToll.type === 'focused') {
      const dId = activeToll.districtId;
      const nextCount = (focusedCleared[dId] || 0) + 1;
      setFocusedCleared((prev) => ({ ...prev, [dId]: nextCount }));
      const distName = DISTRICTS.find((d) => d.id === dId)?.shortName || dId;
      if (nextCount >= 2) {
        showToast(`${distName} UNLOCKED! Exit barriers dropped.`);
      } else {
        showToast(`${distName}: ${nextCount}/2 challenges solved!`);
      }
    } else if (activeToll.type === 'checkpoint') {
      const cpIdx = activeToll.checkpointIndex;
      const nextIdx = cpIdx + 1;
      setMyCheckpointIdx(nextIdx);
      if (wsRef.current?.readyState === 1) {
        wsRef.current.send(
          JSON.stringify({ type: 'checkpoint_cleared', checkpointIndex: cpIdx })
        );
      } else {
        // Local solo fallback race progress
        setPlayers((prev) =>
          prev.map((p) =>
            p.id === myClientId
              ? {
                  ...p,
                  checkpointIndex: nextIdx,
                  finishedAt:
                    nextIdx >= checkpoints.length && raceStartAt
                      ? Date.now() - raceStartAt
                      : p.finishedAt,
                }
              : p
          )
        );
      }
      if (nextIdx >= checkpoints.length) {
        showToast('FINISH LINE CROSSED! You completed the Code Race!');
      } else {
        showToast(`Checkpoint ${cpIdx + 1} cleared! Proceed to CP ${nextIdx + 1}.`);
      }
    }
    setActiveToll(null);
  }

  function handleStartRace() {
    if (wsRef.current?.readyState === 1) {
      wsRef.current.send(JSON.stringify({ type: 'start_race' }));
    } else {
      // Local solo practice Code Race fallback
      const localCps = [
        { index: 0, districtId: 'dp', x: -124, z: -124, label: 'DP Citadel' },
        { index: 1, districtId: 'graphs', x: 0, z: -124, label: 'Graph Nexus' },
        { index: 2, districtId: 'greedy', x: 124, z: -124, label: 'Greedy Spire' },
        { index: 3, districtId: 'binary_search', x: 124, z: 0, label: 'Binary Gate' },
        { index: 4, districtId: 'implementation', x: 124, z: 124, label: 'Logic Finish' },
      ];
      setRaceState('active');
      setRaceStartAt(Date.now());
      setCheckpoints(localCps);
      setMyCheckpointIdx(0);
      setPlayers((prev) =>
        prev.map((p) => ({ ...p, checkpointIndex: 0, finishedAt: null }))
      );
      showToast('Solo Practice Code Race Started!');
    }
  }

  function handleStopRace() {
    if (wsRef.current?.readyState === 1) {
      wsRef.current.send(JSON.stringify({ type: 'stop_race' }));
    } else {
      setRaceState('idle');
      setCheckpoints([]);
      setMyCheckpointIdx(0);
    }
  }

  function handleVehicleChange(vId) {
    setSelectedVehicle(vId);
    worldRef.current?.setVehicle(vId, cityData.tier.rankColor);
  }

  const currentDistrict = useMemo(
    () => DISTRICTS.find((d) => d.id === currentDistrictId) || null,
    [currentDistrictId]
  );

  const unlockedTierIndex = RATING_TIERS.findIndex((t) => t.vehicleId === cityData.tier.vehicleId);
  const availableVehicles = demoUnlockVehicles
    ? RATING_TIERS
    : RATING_TIERS.slice(0, Math.max(1, unlockedTierIndex + 1));

  const currentFocusedCount = currentDistrictId ? focusedCleared[currentDistrictId] || 0 : 0;
  const isDistrictLocked = mode === 'focused' && currentDistrict && currentFocusedCount < 2;

  const activeTollDist = activeToll
    ? DISTRICTS.find((d) => d.id === activeToll.districtId)
    : null;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      {/* 3D WebGL Canvas Mount */}
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />

      {/* HUD Overlay */}
      <div className="hud-root">
        {/* Top Bar */}
        <div className="hud-top">
          <div className="glass-panel hud-bar hud-interactive">
            <button type="button" className="btn btn-ghost" style={{ padding: '7px 11px' }} onClick={onExitMode}>
              <ArrowLeft size={15} />
              Modes
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                className="font-mono"
                style={{ fontWeight: 700, color: cityData.tier.rankColor, fontSize: '0.92rem' }}
              >
                @{cityData.user.handle}
              </span>
              <span
                style={{
                  fontSize: '0.72rem',
                  padding: '2px 8px',
                  borderRadius: 999,
                  background: 'rgba(148,163,184,0.16)',
                  color: '#cbd5e1',
                }}
              >
                {cityData.user.rating} · {cityData.tier.cityLevel}
              </span>
              <span
                className="font-mono"
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  padding: '3px 9px',
                  borderRadius: 999,
                  background:
                    mode === 'focused'
                      ? 'rgba(245,158,11,0.2)'
                      : mode === 'multiplayer'
                        ? 'rgba(168,85,247,0.2)'
                        : 'rgba(56,189,248,0.2)',
                  color:
                    mode === 'focused'
                      ? '#fcd34d'
                      : mode === 'multiplayer'
                        ? '#e9d5ff'
                        : '#7dd3fc',
                }}
              >
                {mode === 'focused'
                  ? 'FOCUSED MODE'
                  : mode === 'multiplayer'
                    ? `ROOM ${roomCode}`
                    : 'CITY MODE'}
              </span>
            </div>
          </div>

          {/* Right Controls: Vehicle, Lighting, Camera */}
          <div className="glass-panel hud-bar hud-interactive">
            {/* Vehicle Picker */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Car size={15} color="#38bdf8" />
              <select
                value={selectedVehicle}
                onChange={(e) => handleVehicleChange(e.target.value)}
                style={{
                  background: 'rgba(6,10,22,0.85)',
                  color: '#f8fafc',
                  border: '1px solid rgba(148,163,184,0.28)',
                  borderRadius: 8,
                  padding: '5px 8px',
                  fontSize: '0.8rem',
                  outline: 'none',
                }}
              >
                {availableVehicles.map((t) => (
                  <option key={t.vehicleId} value={t.vehicleId}>
                    {t.vehicleName} ({t.min}+)
                  </option>
                ))}
              </select>
              {mode === 'city' && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ padding: '5px 8px', fontSize: '0.72rem' }}
                  onClick={() => setDemoUnlockVehicles((v) => !v)}
                  title="Preview higher-tier vehicles"
                >
                  {demoUnlockVehicles ? 'Rank Only' : 'Preview All'}
                </button>
              )}
            </div>

            {/* Lighting */}
            <div style={{ display: 'flex', gap: 4 }}>
              {[
                { id: 'night', icon: <Moon size={14} />, title: 'Cyber Night' },
                { id: 'sunset', icon: <Sunrise size={14} />, title: 'Dusk' },
                { id: 'day', icon: <Sun size={14} />, title: 'Daylight' },
              ].map((l) => (
                <button
                  key={l.id}
                  type="button"
                  className="btn btn-ghost"
                  style={{
                    padding: '6px 8px',
                    borderColor: lightPreset === l.id ? '#38bdf8' : undefined,
                    color: lightPreset === l.id ? '#38bdf8' : undefined,
                  }}
                  onClick={() => {
                    setLightPreset(l.id);
                    worldRef.current?.setLightingPreset(l.id);
                  }}
                  title={l.title}
                >
                  {l.icon}
                </button>
              ))}
            </div>

            {/* City Map Button */}
            <button
              type="button"
              className="btn btn-primary"
              style={{ padding: '6px 12px', fontSize: '0.78rem' }}
              onClick={() => setShowMap(true)}
            >
              <MapIcon size={14} />
              City Map [M]
            </button>

            {/* Camera toggle */}
            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: '6px 10px', fontSize: '0.78rem' }}
              onClick={() => {
                const next = cameraMode === 'follow' ? 'overview' : 'follow';
                setCameraMode(next);
                worldRef.current?.setCameraMode(next);
              }}
            >
              {cameraMode === 'follow' ? <Eye size={14} /> : <Camera size={14} />}
              {cameraMode === 'follow' ? 'Follow' : 'Overview'} [C]
            </button>
          </div>
        </div>

        {/* Live District Progress Pill (City/Multiplayer Mode when inside a district) */}
        {mode !== 'focused' && currentDistrict && (
          <div
            className="glass-panel"
            style={{
              position: 'absolute',
              top: 76,
              left: '50%',
              transform: 'translateX(-50%)',
              padding: '7px 16px',
              borderRadius: 999,
              borderColor: `${currentDistrict.color}66`,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              fontSize: '0.78rem',
              zIndex: 18,
            }}
          >
            <span className="font-cyber" style={{ color: currentDistrict.glowColor, fontWeight: 700 }}>
              {currentDistrict.shortName}
            </span>
            <span className="font-mono" style={{ color: '#cbd5e1' }}>
              Stage {cityData.districtStats[currentDistrict.id].stage} (
              {cityData.districtStats[currentDistrict.id].stageName}) ·{' '}
              {cityData.districtStats[currentDistrict.id].solvedCount} solved ·{' '}
              {cityData.districtStats[currentDistrict.id].points} pts
            </span>
          </div>
        )}

        {/* Focused Mode District Lock Alert Banner */}
        {mode === 'focused' && currentDistrict && (
          <div
            className="glass-panel hud-interactive"
            style={{
              position: 'absolute',
              top: 76,
              left: '50%',
              transform: 'translateX(-50%)',
              padding: '10px 18px',
              borderRadius: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              borderColor: isDistrictLocked ? 'rgba(245,158,11,0.6)' : 'rgba(16,185,129,0.6)',
              zIndex: 20,
            }}
          >
            {isDistrictLocked ? (
              <>
                <Lock size={18} color="#fbbf24" />
                <div style={{ fontSize: '0.84rem' }}>
                  <strong>{currentDistrict.shortName} Locked</strong> — Solve{' '}
                  <span className="font-mono" style={{ color: '#fbbf24', fontWeight: 700 }}>
                    {currentFocusedCount}/2
                  </span>{' '}
                  {currentDistrict.name} tasks to drop exit barriers
                </div>
                <button
                  type="button"
                  className="btn btn-amber"
                  style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                  onClick={() => openFocusedChallenge(currentDistrict.id)}
                >
                  <Zap size={14} />
                  Solve Problem
                </button>
              </>
            ) : (
              <>
                <LockOpen size={18} color="#34d399" />
                <span style={{ fontSize: '0.84rem', color: '#a7f3d0', fontWeight: 600 }}>
                  {currentDistrict.shortName} Cleared (2/2) — Exit barriers open!
                </span>
              </>
            )}
          </div>
        )}

        {/* Toast Notification */}
        {toastMsg && (
          <div
            className="glass-panel"
            style={{
              position: 'absolute',
              top: mode === 'focused' && currentDistrict ? 132 : 76,
              left: '50%',
              transform: 'translateX(-50%)',
              padding: '9px 18px',
              borderRadius: 999,
              borderColor: 'rgba(56,189,248,0.55)',
              color: '#e0f2fe',
              fontSize: '0.84rem',
              fontWeight: 600,
              zIndex: 25,
            }}
          >
            {toastMsg}
          </div>
        )}

        {/* Left Drawer (Collapsible on demand — not permanently open) */}
        <div
          className="glass-panel hud-left-drawer hud-interactive"
          style={
            drawerOpen
              ? undefined
              : {
                  width: 'auto',
                  padding: '8px 14px',
                  borderRadius: 999,
                }
          }
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              cursor: 'pointer',
            }}
            onClick={() => setDrawerOpen((o) => !o)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <Compass size={16} color="#38bdf8" />
              <span className="font-display" style={{ fontWeight: 700, fontSize: '0.86rem' }}>
                {drawerOpen
                  ? 'Districts & Weakness Map'
                  : currentDistrict
                    ? `Inside: ${currentDistrict.shortName}`
                    : 'Districts & Info'}
              </span>
            </div>
            {drawerOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>

          {drawerOpen && (
            <>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ padding: '6px 10px', fontSize: '0.76rem', justifyContent: 'flex-start' }}
                onClick={() => worldRef.current?.teleportToCenter()}
              >
                <MapPin size={13} color="#38bdf8" />
                Central Civic Plaza
              </button>

              {DISTRICTS.map((d) => {
                const st = cityData.districtStats[d.id];
                const isHere = currentDistrictId === d.id;
                const cleared = focusedCleared[d.id] || 0;
                const blockedJump = mode === 'focused' && isDistrictLocked && !isHere;
                return (
                  <div
                    key={d.id}
                    className={`district-row ${isHere ? 'active' : ''}`}
                    style={{ opacity: blockedJump ? 0.55 : 1 }}
                    onClick={() => {
                      if (blockedJump) {
                        showToast('Solve 2 problems here before leaving this district!');
                        openFocusedChallenge(currentDistrictId);
                        return;
                      }
                      worldRef.current?.teleportToDistrict(d.id);
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.82rem', color: d.glowColor }}>
                        {d.shortName}
                      </span>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.68rem',
                          padding: '1px 6px',
                          borderRadius: 6,
                          background: `${st.stageBadgeColor}22`,
                          color: st.stageBadgeColor,
                        }}
                      >
                        S{st.stage} · {st.points}pt
                      </span>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.72rem',
                        color: '#94a3b8',
                      }}
                    >
                      <span>
                        {st.solvedCount} solved · H={st.landmarkHeight.toFixed(0)}m
                      </span>
                      {mode === 'focused' ? (
                        <span style={{ color: cleared >= 2 ? '#34d399' : '#fbbf24', fontWeight: 600 }}>
                          {cleared >= 2 ? 'Unlocked' : `${cleared}/2`}
                        </span>
                      ) : st.fogged ? (
                        <span style={{ color: '#f43f5e' }}>Unexplored</span>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>

        {/* Right Side Panel: Multiplayer OR Building Inspector */}
        {mode === 'multiplayer' && (
          <MultiplayerPanel
            roomCode={roomCode}
            connected={wsConnected}
            players={players}
            myClientId={myClientId}
            raceState={raceState}
            checkpoints={checkpoints}
            activeCheckpointIdx={myCheckpointIdx}
            raceElapsedMs={raceElapsedMs}
            chatMessages={chatMessages}
            onStartRace={handleStartRace}
            onStopRace={handleStopRace}
            onSendChat={(text) => {
              if (wsRef.current?.readyState === 1) {
                wsRef.current.send(JSON.stringify({ type: 'chat', text }));
              } else {
                setChatMessages((prev) => [
                  ...prev,
                  { handle: cityData.user.handle, color: '#38bdf8', text },
                ]);
              }
            }}
            onTeleportToCheckpoint={(cp) => {
              worldRef.current?.teleportToDistrict(cp.districtId);
            }}
          />
        )}

        {selectedBuilding && (
          <BuildingInspector
            building={selectedBuilding}
            districtStats={cityData.districtStats}
            onClose={() => setSelectedBuilding(null)}
          />
        )}

        {/* Bottom-Center: City Timeline Slider (City Mode) + Controls Legend */}
        <div className="hud-bottom-center hud-interactive">
          {mode === 'city' && cityData.totalSolved > 0 && (
            <div
              className="glass-panel"
              style={{
                padding: '8px 16px',
                borderRadius: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                minWidth: 320,
              }}
            >
              <Clock size={15} color="#38bdf8" />
              <span style={{ fontSize: '0.76rem', color: '#cbd5e1', whiteSpace: 'nowrap' }}>
                Timeline:
              </span>
              <input
                type="range"
                min={cityData.minSolvedAt}
                max={cityData.maxSolvedAt}
                value={timelineSec}
                onChange={(e) => setTimelineSec(Number(e.target.value))}
                style={{ flex: 1, accentColor: '#38bdf8', cursor: 'pointer' }}
              />
              <span className="font-mono" style={{ fontSize: '0.74rem', color: '#7dd3fc' }}>
                {new Date(timelineSec * 1000).toLocaleDateString()}
              </span>
            </div>
          )}

          <div
            className="glass-panel"
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              fontSize: '0.74rem',
              color: '#94a3b8',
            }}
          >
            <strong>WASD / Arrows</strong> Move · <strong>Shift</strong> Boost ·{' '}
            <strong>Space / Q</strong> Fly (Heli/Jet) · <strong>Drag</strong> Look ·{' '}
            <strong>Click Building</strong> Inspect · <strong>M</strong> Map · <strong>C</strong> Camera
          </div>
        </div>

        {/* Bottom-Right Touch / Mouse Steering Pad */}
        <div className="glass-panel controls-pad hud-interactive">
          <div />
          <button
            type="button"
            className="pad-btn"
            onPointerDown={() => worldRef.current?.setVirtualKey('KeyW', true)}
            onPointerUp={() => worldRef.current?.setVirtualKey('KeyW', false)}
            onPointerLeave={() => worldRef.current?.setVirtualKey('KeyW', false)}
          >
            ▲
          </button>
          <button
            type="button"
            className="pad-btn"
            title="Fly Up"
            onPointerDown={() => worldRef.current?.setVirtualKey('Space', true)}
            onPointerUp={() => worldRef.current?.setVirtualKey('Space', false)}
            onPointerLeave={() => worldRef.current?.setVirtualKey('Space', false)}
          >
            ↑
          </button>
          <button
            type="button"
            className="pad-btn"
            onPointerDown={() => worldRef.current?.setVirtualKey('KeyA', true)}
            onPointerUp={() => worldRef.current?.setVirtualKey('KeyA', false)}
            onPointerLeave={() => worldRef.current?.setVirtualKey('KeyA', false)}
          >
            ◀
          </button>
          <button
            type="button"
            className="pad-btn"
            onPointerDown={() => worldRef.current?.setVirtualKey('KeyS', true)}
            onPointerUp={() => worldRef.current?.setVirtualKey('KeyS', false)}
            onPointerLeave={() => worldRef.current?.setVirtualKey('KeyS', false)}
          >
            ▼
          </button>
          <button
            type="button"
            className="pad-btn"
            onPointerDown={() => worldRef.current?.setVirtualKey('KeyD', true)}
            onPointerUp={() => worldRef.current?.setVirtualKey('KeyD', false)}
            onPointerLeave={() => worldRef.current?.setVirtualKey('KeyD', false)}
          >
            ▶
          </button>
        </div>
      </div>

      {/* Interactive City Map Modal */}
      {showMap && (
        <CityMapModal
          cityData={cityData}
          currentDistrictId={currentDistrictId}
          mode={mode}
          focusedCleared={focusedCleared}
          onSelectCenter={() => worldRef.current?.teleportToCenter()}
          onSelectDistrict={(dId) => {
            if (mode === 'focused' && isDistrictLocked && dId !== currentDistrictId) {
              showToast('Solve 2 problems here before leaving this district!');
              openFocusedChallenge(currentDistrictId);
              return;
            }
            worldRef.current?.teleportToDistrict(dId);
          }}
          onClose={() => setShowMap(false)}
        />
      )}

      {/* Code Toll / Checkpoint Challenge Modal */}
      {activeToll && (
        <TollChallengeModal
          task={activeToll.task}
          districtName={activeTollDist?.name || activeToll.districtId}
          districtColor={activeTollDist?.glowColor || '#38bdf8'}
          contextTitle={
            activeToll.type === 'checkpoint'
              ? `Race Checkpoint ${activeToll.checkpointIndex + 1}: ${activeToll.task.title}`
              : `District Toll: ${activeToll.task.title}`
          }
          progressLabel={
            activeToll.type === 'focused'
              ? `Solved ${focusedCleared[activeToll.districtId] || 0}/2 to Unlock Exit`
              : `Checkpoint ${activeToll.checkpointIndex + 1}/${checkpoints.length}`
          }
          onSolved={handleTollSolved}
          onClose={() => setActiveToll(null)}
        />
      )}
    </div>
  );
}
