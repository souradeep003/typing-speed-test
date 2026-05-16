import React, { useState } from 'react';

const getRating = (wpm) => {
  if (wpm >= 100) return { label: 'Elite Typist',    emoji: '👑' };
  if (wpm >= 80)  return { label: 'Expert Typist',   emoji: '🔥' };
  if (wpm >= 60)  return { label: 'Advanced Typist', emoji: '⚡' };
  if (wpm >= 40)  return { label: 'Intermediate',    emoji: '🌟' };
  if (wpm >= 20)  return { label: 'Beginner',        emoji: '📖' };
  return                 { label: 'Keep Practicing', emoji: '🐣' };
};

const getStars = (accuracy) => {
  if (accuracy >= 97) return '★★★';
  if (accuracy >= 85) return '★★☆';
  return '★☆☆';
};

const ResultModal = ({
  wpm, accuracy, errors, time, difficulty,
  onRestart, onHome, onLeaderboard,
}) => {
  const [name, setName]   = useState('');
  const [saved, setSaved] = useState(false);

  const rating = getRating(wpm);
  const cpm    = Math.round(wpm * 5);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return m > 0 ? `${m}m ${sec}s` : `${s}s`;
  };

  const handleSave = () => {
    if (!name.trim()) return;
    const entry = {
      id:         Date.now(),
      name:       name.trim(),
      wpm,
      accuracy,
      errors,
      time,
      difficulty,
      date:       new Date().toLocaleDateString(),
    };
    const existing = JSON.parse(localStorage.getItem('typingLeaderboard') || '[]');
    existing.push(entry);
    existing.sort((a, b) => b.wpm - a.wpm);
    localStorage.setItem('typingLeaderboard', JSON.stringify(existing.slice(0, 20)));
    setSaved(true);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-title">
          {rating.emoji} Test <span>Complete</span>
        </div>

        <div className="modal-meta">
          <span className="rating-pill">{rating.label}</span>
          <span className={`test-difficulty-badge badge-${difficulty}`}>
            {difficulty.toUpperCase()}
          </span>
        </div>

        <div className="result-grid">
          <div className="result-item">
            <div className="result-value" style={{ color: 'var(--accent-green)' }}>
              {wpm}
            </div>
            <div className="result-label">WPM</div>
          </div>
          <div className="result-item">
            <div className="result-value" style={{ color: 'var(--accent-blue)' }}>
              {accuracy}%
            </div>
            <div className="result-label">Accuracy</div>
          </div>
          <div className="result-item">
            <div className="result-value" style={{ color: 'var(--accent-orange)' }}>
              {formatTime(time)}
            </div>
            <div className="result-label">Time</div>
          </div>
          <div className="result-item">
            <div className="result-value" style={{ color: 'var(--error-red)' }}>
              {errors}
            </div>
            <div className="result-label">Errors</div>
          </div>
          <div className="result-item">
            <div className="result-value" style={{ color: 'var(--text-primary)' }}>
              {cpm}
            </div>
            <div className="result-label">CPM</div>
          </div>
          <div className="result-item">
            <div className="result-value" style={{ color: '#ffd700', fontSize: '1.3rem' }}>
              {getStars(accuracy)}
            </div>
            <div className="result-label">Rating</div>
          </div>
        </div>

        {!saved ? (
          <div className="save-row">
            <label>Save to Leaderboard</label>
            <div className="save-input-group">
              <input
                type="text"
                className="text-input"
                placeholder="Enter your name…"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                maxLength={20}
                autoFocus
              />
              <button
                className="btn btn-primary"
                onClick={handleSave}
                disabled={!name.trim()}
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <div className="saved-banner">
            ✓ Score saved to leaderboard!
          </div>
        )}

        <div className="modal-actions">
          <button
            className="btn btn-primary btn-lg"
            onClick={onRestart}
            style={{ flex: 1 }}
          >
            ↺ Try Again
          </button>
          <button className="btn btn-secondary" onClick={onLeaderboard}>
            🏆 Board
          </button>
          <button className="btn btn-secondary" onClick={onHome}>
            Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultModal;