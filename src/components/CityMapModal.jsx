import React from 'react';
import { Compass, Lock, MapPin, Navigation, Sparkles, X } from 'lucide-react';
import { DISTRICTS, RATING_TIERS } from '../data/districts.js';

function getStageProgress(points) {
  if (points < 5) {
    return { nextStage: 2, nextName: 'Development', target: 5, pct: Math.round((points / 5) * 100) };
  }
  if (points < 15) {
    return {
      nextStage: 3,
      nextName: 'Expansion',
      target: 15,
      pct: Math.round(((points - 5) / 10) * 100),
    };
  }
  if (points < 60) {
    return {
      nextStage: 4,
      nextName: 'Landmark',
      target: 60,
      pct: Math.round(((points - 15) / 45) * 100),
    };
  }
  return { nextStage: null, nextName: 'Maxed', target: 60, pct: 100 };
}

export default function CityMapModal({
  cityData,
  currentDistrictId,
  mode,
  focusedCleared,
  onSelectDistrict,
  onSelectCenter,
  onClose,
}) {
  const { user, tier, totalSolved, totalPoints } = cityData;
  const currentTierIdx = RATING_TIERS.findIndex((t) => t.vehicleId === tier.vehicleId);
  const nextTier =
    currentTierIdx >= 0 && currentTierIdx < RATING_TIERS.length - 1
      ? RATING_TIERS[currentTierIdx + 1]
      : null;

  // Map 3x3 layout cells matching world gridX (-1..1), gridZ (-1..1)
  const cells = [];
  for (let gz = -1; gz <= 1; gz++) {
    for (let gx = -1; gx <= 1; gx++) {
      if (gx === 0 && gz === 0) {
        cells.push({ type: 'center' });
      } else {
        const dist = DISTRICTS.find((d) => d.gridX === gx && d.gridZ === gz);
        cells.push({ type: 'district', dist });
      }
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="city-map-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                background: 'rgba(56,189,248,0.16)',
                border: '1px solid rgba(56,189,248,0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Compass size={22} color="#38bdf8" />
            </div>
            <div>
              <h2
                className="glitch-title"
                data-text="CITY MAP"
                style={{ fontSize: '1.55rem', color: '#f8fafc' }}
              >
                CITY MAP
              </h2>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                Click any district node to fast-travel · Progress updates from your Codeforces solves
              </p>
            </div>
          </div>

          <button type="button" className="btn btn-ghost" style={{ padding: 8 }} onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Overall City & Vehicle Progress Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 10,
          }}
        >
          <div className="stat-pill">
            <span className="label">City Level</span>
            <span className="val" style={{ color: tier.rankColor }}>
              {tier.cityLevel} ({tier.rankTitle})
            </span>
          </div>
          <div className="stat-pill">
            <span className="label">Total Solved / Points</span>
            <span className="val font-mono" style={{ color: '#38bdf8' }}>
              {totalSolved} problems · {totalPoints} pts
            </span>
          </div>
          <div className="stat-pill">
            <span className="label">Current Ride</span>
            <span className="val" style={{ color: '#34d399' }}>
              {tier.vehicleName}
            </span>
          </div>
          <div className="stat-pill">
            <span className="label">Next Upgrade</span>
            <span className="val" style={{ fontSize: '0.86rem', color: '#fbbf24' }}>
              {nextTier
                ? `${Math.max(1, nextTier.min - user.rating)} CF pts → ${nextTier.vehicleName}`
                : 'Max Grandmaster Tier'}
            </span>
          </div>
        </div>

        {/* Interactive 3x3 Urban Map Board */}
        <div className="map-board">
          <div className="map-grid-3x3">
            {cells.map((cell, idx) => {
              if (cell.type === 'center') {
                const isHere = currentDistrictId === null;
                return (
                  <div
                    key="center"
                    className="map-node"
                    style={{
                      borderColor: isHere ? '#38bdf8' : 'rgba(56,189,248,0.4)',
                      background: 'radial-gradient(circle at center, rgba(14,165,233,0.18), rgba(11,17,34,0.92))',
                      boxShadow: isHere ? '0 0 24px rgba(56,189,248,0.3)' : undefined,
                      justifyContent: 'center',
                      alignItems: 'center',
                      textAlign: 'center',
                    }}
                    onClick={() => {
                      onSelectCenter();
                      onClose();
                    }}
                  >
                    <MapPin size={22} color="#38bdf8" />
                    <div className="font-cyber" style={{ fontSize: '0.92rem', fontWeight: 700 }}>
                      CENTRAL PLAZA
                    </div>
                    <span style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                      @{user.handle} • {cityData.contests?.length || 0} Contests
                    </span>
                    {isHere && (
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.68rem',
                          padding: '2px 8px',
                          borderRadius: 999,
                          background: '#38bdf8',
                          color: '#040711',
                          fontWeight: 700,
                        }}
                      >
                        YOU ARE HERE
                      </span>
                    )}
                  </div>
                );
              }

              const d = cell.dist;
              const st = cityData.districtStats[d.id];
              const prog = getStageProgress(st.points);
              const isHere = currentDistrictId === d.id;
              const cleared = focusedCleared[d.id] || 0;
              const lockedHere = mode === 'focused' && isHere && cleared < 2;

              return (
                <div
                  key={d.id}
                  className="map-node"
                  style={{
                    borderColor: isHere ? '#ffffff' : `${d.color}66`,
                    boxShadow: isHere ? `0 0 24px ${d.color}55` : undefined,
                  }}
                  onClick={() => {
                    onSelectDistrict(d.id);
                    onClose();
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                    <span className="font-cyber" style={{ fontSize: '0.84rem', fontWeight: 700, color: d.glowColor }}>
                      {d.shortName}
                    </span>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.66rem',
                        fontWeight: 700,
                        padding: '2px 7px',
                        borderRadius: 999,
                        background: `${st.stageBadgeColor}24`,
                        color: st.stageBadgeColor,
                      }}
                    >
                      STAGE {st.stage} • {st.stageName}
                    </span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#cbd5e1' }}>
                    <span>
                      <strong>{st.solvedCount}</strong> solved
                    </span>
                    <span className="font-mono" style={{ color: '#94a3b8' }}>
                      {st.points} pts · {st.landmarkHeight.toFixed(0)}m
                    </span>
                  </div>

                  {/* District Mastery Progress Bar */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <div
                      style={{
                        width: '100%',
                        height: 7,
                        borderRadius: 999,
                        background: 'rgba(148,163,184,0.18)',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${Math.max(4, prog.pct)}%`,
                          height: '100%',
                          background: `linear-gradient(90deg, ${d.color}, ${d.glowColor})`,
                        }}
                      />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#94a3b8' }}>
                      <span>
                        {prog.nextStage
                          ? `${Math.max(0, prog.target - st.points)} pts to Stage ${prog.nextStage} (${prog.nextName})`
                          : 'Max Landmark Stage Reached!'}
                      </span>
                      {isHere && (
                        <span style={{ color: '#38bdf8', fontWeight: 700 }}>
                          {lockedHere ? `LOCKED ${cleared}/2` : 'HERE'}
                        </span>
                      )}
                      {!isHere && mode === 'focused' && (
                        <span style={{ color: cleared >= 2 ? '#34d399' : '#fbbf24' }}>
                          {cleared >= 2 ? 'Unlocked' : `${cleared}/2`}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
