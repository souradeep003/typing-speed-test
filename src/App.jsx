import React, { useState } from 'react';
import TypingTest from './components/TypingTest';
import Leaderboard from './components/Leaderboard';

const DIFFICULTIES = [
  { id: 'easy',   name: 'Easy',   icon: '🌱', desc: 'Short, simple sentences' },
  { id: 'medium', name: 'Medium', icon: '⚡', desc: 'Moderate vocabulary' },
  { id: 'hard',   name: 'Hard',   icon: '🔥', desc: 'Complex, technical text' },
];

const HomeScreen = ({ difficulty, setDifficulty, onStart, onLeaderboard }) => (
  <div className="home">
    <div className="home-hero">
      <h1 className="home-title">
        Type<span className="highlight">Forge</span>
      </h1>
      <p className="home-subtitle">
        Test your speed · Track your accuracy · Dominate the leaderboard
      </p>
    </div>

    <div className="difficulty-section">
      <p className="difficulty-label">Select Difficulty</p>
      <div className="difficulty-grid">
        {DIFFICULTIES.map((d) => (
          <div
            key={d.id}
            className={`difficulty-card ${difficulty === d.id ? `active ${d.id}` : ''}`}
            onClick={() => setDifficulty(d.id)}
          >
            <div className="difficulty-icon">{d.icon}</div>
            <div className="difficulty-name">{d.name}</div>
            <div className="difficulty-desc">{d.desc}</div>
          </div>
        ))}
      </div>
    </div>

    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
      <button className="btn btn-primary btn-lg" onClick={onStart}>
        Start Test →
      </button>
      <button className="btn btn-secondary btn-lg" onClick={onLeaderboard}>
        🏆 Leaderboard
      </button>
    </div>
  </div>
);

const App = () => {
  const [view, setView] = useState('home');
  const [difficulty, setDifficulty] = useState('medium');

  return (
    <div className="app">
      <header className="header">
        <div
          className="header-logo"
          onClick={() => setView('home')}
          title="Go Home"
        >
          Type<span>Forge</span>
        </div>
        <nav className="header-nav">
          <button
            className="btn btn-ghost"
            onClick={() => setView('home')}
            style={view === 'home' ? { color: 'var(--accent-green)' } : {}}
          >
            Home
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => setView('leaderboard')}
            style={view === 'leaderboard' ? { color: 'var(--accent-green)' } : {}}
          >
            Leaderboard
          </button>
        </nav>
      </header>

      {view === 'home' && (
        <HomeScreen
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          onStart={() => setView('test')}
          onLeaderboard={() => setView('leaderboard')}
        />
      )}
      {view === 'test' && (
        <TypingTest
          difficulty={difficulty}
          onHome={() => setView('home')}
          onLeaderboard={() => setView('leaderboard')}
        />
      )}
      {view === 'leaderboard' && (
        <Leaderboard onHome={() => setView('home')} />
      )}
    </div>
  );
};

export default App;