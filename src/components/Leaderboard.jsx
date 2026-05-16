import React, { useState, useEffect } from 'react';

const RANK_STYLE = ['gold', 'silver', 'bronze'];
const RANK_SYMBOL = ['🥇', '🥈', '🥉'];

const Leaderboard = ({ onHome }) => {
  const [entries, setEntries] = useState([]);
  const [filter, setFilter]   = useState('all');

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('typingLeaderboard') || '[]');
    setEntries(data);
  }, []);

  const handleClear = () => {
    if (window.confirm('Clear the entire leaderboard? This cannot be undone.')) {
      localStorage.removeItem('typingLeaderboard');
      setEntries([]);
    }
  };

  const filtered = filter === 'all'
    ? entries
    : entries.filter((e) => e.difficulty === filter);

  return (
    <div className="leaderboard">
      {/* Header */}
      <div className="leaderboard-header">
        <div>
          <div className="leaderboard-title">🏆 Leader<span>board</span></div>
          <div className="lb-meta">
            {entries.length} {entries.length === 1 ? 'entry' : 'entries'} total
          </div>
        </div>
        <div className="lb-header-actions">
          {entries.length > 0 && (
            <button className="btn btn-danger" onClick={handleClear}>
              Clear All
            </button>
          )}
          <button className="btn btn-secondary" onClick={onHome}>
            ← Home
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="filter-tabs">
        {['all', 'easy', 'medium', 'hard'].map((f) => (
          <button
            key={f}
            className={`filter-tab ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'All Levels' : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="empty-board">
          <div className="empty-icon">⌨️</div>
          <p>
            No entries yet.
            <br />
            Complete a test and save your score to appear here!
          </p>
        </div>
      ) : (
        <div className="lb-table">
          {/* Header row */}
          <div className="lb-row lb-header">
            <div>Rank</div>
            <div>Name</div>
            <div>WPM</div>
            <div>Accuracy</div>
            <div>Level</div>
            <div>Date</div>
          </div>

          {/* Data rows */}
          {filtered.map((entry, i) => (
            <div key={entry.id} className="lb-row">
              <div className={`lb-rank ${RANK_STYLE[i] || ''}`}>
                {i < 3 ? RANK_SYMBOL[i] : `#${i + 1}`}
              </div>
              <div className="lb-name" title={entry.name}>
                {entry.name}
              </div>
              <div className="lb-wpm">{entry.wpm}</div>
              <div className="lb-acc">{entry.accuracy}%</div>
              <div className="lb-diff">
                <span
                  className={`test-difficulty-badge badge-${entry.difficulty}`}
                  style={{ fontSize: '0.63rem', padding: '3px 8px' }}
                >
                  {entry.difficulty}
                </span>
              </div>
              <div className="lb-date">{entry.date}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Leaderboard;