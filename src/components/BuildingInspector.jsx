import React from 'react';
import { Building2, Calendar, ExternalLink, Layers, Tag, X } from 'lucide-react';

export default function BuildingInspector({ building, districtStats, onClose }) {
  if (!building) return null;

  const stats = districtStats?.[building.districtId];
  const solvedDate = building.solvedAt
    ? new Date(building.solvedAt * 1000).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null;

  return (
    <div
      className="glass-panel hud-interactive"
      style={{
        position: 'absolute',
        top: 78,
        right: 14,
        width: 320,
        borderRadius: 18,
        padding: 18,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        borderColor: `${building.color || '#38bdf8'}66`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
        <div>
          <span
            className="font-mono"
            style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              color: building.glowColor || building.color,
              textTransform: 'uppercase',
            }}
          >
            {building.isLandmark
              ? `District Monument • Stage ${building.stage}`
              : building.isConstruction
                ? 'Construction Site (Attempted)'
                : `${building.districtName} • Tier ${building.archTier}`}
          </span>
          <h3 className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 3 }}>
            {building.contestId ? `${building.contestId}${building.index}: ` : ''}
            {building.name}
          </h3>
        </div>
        <button className="btn btn-ghost" style={{ padding: 6 }} onClick={onClose}>
          <X size={16} />
        </button>
      </div>

      {/* Formula & Architectural Metrics */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 8,
        }}
      >
        <div className="stat-pill" style={{ padding: '7px 10px' }}>
          <span className="label">Height</span>
          <span className="val font-mono" style={{ fontSize: '0.88rem', color: '#38bdf8' }}>
            {building.height.toFixed(1)}m
          </span>
        </div>
        <div className="stat-pill" style={{ padding: '7px 10px' }}>
          <span className="label">CF Rating</span>
          <span className="val font-mono" style={{ fontSize: '0.88rem', color: '#fbbf24' }}>
            {building.rating || '—'}
          </span>
        </div>
        <div className="stat-pill" style={{ padding: '7px 10px' }}>
          <span className="label">District P_j</span>
          <span className="val font-mono" style={{ fontSize: '0.88rem', color: '#34d399' }}>
            {stats?.points ?? 0}
          </span>
        </div>
      </div>

      {building.isLandmark && stats && (
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 11,
            background: 'rgba(6, 10, 22, 0.7)',
            border: '1px solid rgba(148,163,184,0.16)',
            fontSize: '0.79rem',
            color: '#cbd5e1',
            lineHeight: 1.5,
          }}
        >
          <div className="font-mono" style={{ color: '#7dd3fc' }}>
            H_j = min(6 + 3.7√{stats.points}, 80) = {stats.landmarkHeight.toFixed(1)}m
          </div>
          <div style={{ marginTop: 4, color: '#94a3b8' }}>
            Stage {stats.stage} ({stats.stageName}) · {stats.solvedCount} solved problems
          </div>
        </div>
      )}

      {solvedDate && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: '#94a3b8' }}>
          <Calendar size={14} />
          <span>{building.isConstruction ? 'Last attempted' : 'Solved'}: {solvedDate}</span>
        </div>
      )}

      {building.tags?.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {building.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono"
              style={{
                fontSize: '0.7rem',
                padding: '3px 8px',
                borderRadius: 999,
                background: 'rgba(30, 41, 59, 0.8)',
                border: '1px solid rgba(148,163,184,0.2)',
                color: '#cbd5e1',
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {building.url && (
        <a
          href={building.url}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary"
          style={{ textDecoration: 'none', fontSize: '0.84rem', padding: '9px 14px' }}
        >
          <ExternalLink size={15} />
          Open on Codeforces
        </a>
      )}
    </div>
  );
}
