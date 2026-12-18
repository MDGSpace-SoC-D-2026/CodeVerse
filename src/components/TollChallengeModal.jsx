import React, { useState } from 'react';
import { CheckCircle2, Code2, Flag, LockOpen, ShieldAlert, X, XCircle } from 'lucide-react';

export default function TollChallengeModal({
  task,
  districtName,
  districtColor = '#38bdf8',
  contextTitle,
  progressLabel,
  onSolved,
  onClose,
}) {
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'correct' | 'wrong'

  if (!task) return null;

  function handleChoose(idx) {
    if (status === 'correct') return;
    setSelected(idx);
    if (idx === task.answerIndex) {
      setStatus('correct');
    } else {
      setStatus('wrong');
    }
  }

  return (
    <div className="modal-overlay">
      <div
        className="glass-panel modal-card"
        style={{ borderColor: `${districtColor}66`, boxShadow: `0 24px 60px rgba(0,0,0,0.7)` }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span
                className="font-mono"
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  padding: '3px 9px',
                  borderRadius: 999,
                  background: `${districtColor}22`,
                  color: districtColor,
                  border: `1px solid ${districtColor}55`,
                }}
              >
                {districtName}
              </span>
              <span
                className="font-mono"
                style={{
                  fontSize: '0.72rem',
                  padding: '3px 9px',
                  borderRadius: 999,
                  background: 'rgba(148,163,184,0.14)',
                  color: '#cbd5e1',
                }}
              >
                {task.format} • {task.difficulty}
              </span>
              {progressLabel && (
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.72rem',
                    padding: '3px 9px',
                    borderRadius: 999,
                    background: 'rgba(245,158,11,0.18)',
                    color: '#fcd34d',
                  }}
                >
                  {progressLabel}
                </span>
              )}
            </div>
            <h3 className="font-display" style={{ fontSize: '1.3rem', fontWeight: 700 }}>
              {contextTitle || task.title}
            </h3>
          </div>

          <button className="btn btn-ghost" style={{ padding: 7 }} onClick={onClose} title="Close">
            <X size={18} />
          </button>
        </div>

        {/* Prompt */}
        <p style={{ color: '#cbd5e1', fontSize: '0.92rem', lineHeight: 1.5 }}>{task.prompt}</p>

        {/* Code snippet */}
        <pre className="code-block">{task.code}</pre>

        {/* Options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {task.options.map((opt, idx) => {
            const isSelected = selected === idx;
            let extraClass = '';
            if (isSelected && status === 'correct') extraClass = 'correct';
            else if (isSelected && status === 'wrong') extraClass = 'wrong';
            return (
              <button
                key={idx}
                type="button"
                className={`option-btn font-mono ${extraClass}`}
                onClick={() => handleChoose(idx)}
                disabled={status === 'correct'}
              >
                <span style={{ color: '#64748b', marginRight: 10 }}>{String.fromCharCode(65 + idx)}.</span>
                {opt}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {status === 'wrong' && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 14px',
              borderRadius: 12,
              background: 'rgba(244,63,94,0.14)',
              border: '1px solid rgba(244,63,94,0.4)',
              color: '#fda4af',
              fontSize: '0.85rem',
            }}
          >
            <XCircle size={18} style={{ flexShrink: 0 }} />
            <span>Not quite! Re-check the loop bounds or logic and try another option.</span>
          </div>
        )}

        {status === 'correct' && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              padding: '12px 14px',
              borderRadius: 12,
              background: 'rgba(16,185,129,0.14)',
              border: '1px solid rgba(16,185,129,0.45)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, color: '#34d399', fontWeight: 700 }}>
              <CheckCircle2 size={19} />
              <span>Accepted! Toll Cleared.</span>
            </div>
            <p style={{ color: '#d1fae5', fontSize: '0.85rem', lineHeight: 1.5 }}>{task.explanation}</p>
            <button
              type="button"
              className="btn btn-emerald"
              style={{ alignSelf: 'flex-end' }}
              onClick={() => onSolved(task)}
            >
              <LockOpen size={16} />
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
