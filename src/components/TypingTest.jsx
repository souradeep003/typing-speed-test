import React, { useState, useEffect, useRef } from 'react';
import { getRandomPassage } from '../data/passages';
import ResultModal from './ResultModal';

const TypingTest = ({ difficulty, onHome, onLeaderboard }) => {
  const [passage, setPassage]       = useState(() => getRandomPassage(difficulty));
  const [typed, setTyped]           = useState('');
  const [isStarted, setIsStarted]   = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [startTime, setStartTime]   = useState(null);
  const [endTime, setEndTime]       = useState(null);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [wpm, setWpm]               = useState(0);
  const [showResult, setShowResult] = useState(false);

  const inputRef  = useRef(null);
  const timerRef  = useRef(null);

  // Derived stats
  const correctChars = typed.split('').filter((c, i) => c === passage[i]).length;
  const accuracy     = typed.length === 0
    ? 100
    : Math.round((correctChars / typed.length) * 100);
  const errors   = typed.split('').filter((c, i) => c !== passage[i]).length;
  const progress = (typed.length / passage.length) * 100;

  // Auto-focus on mount
  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 100);
  }, []);

  // Live timer + WPM
  useEffect(() => {
    if (!isStarted || isFinished) return;

    timerRef.current = setInterval(() => {
      const elapsedSec = (Date.now() - startTime) / 1000;
      setTimeElapsed(Math.floor(elapsedSec));

      const elapsedMin = elapsedSec / 60;
      if (elapsedMin > 0) {
        const liveCorrect = typed.split('').filter((c, i) => c === passage[i]).length;
        setWpm(Math.round((liveCorrect / 5) / elapsedMin));
      }
    }, 250);

    return () => clearInterval(timerRef.current);
  }, [isStarted, isFinished, startTime, typed, passage]);

  const handleInput = (e) => {
    const value = e.target.value;
    if (value.length > passage.length) return;

    if (!isStarted && value.length > 0) {
      setIsStarted(true);
      setStartTime(Date.now());
    }

    setTyped(value);

    if (value === passage) {
      clearInterval(timerRef.current);
      const end = Date.now();
      setEndTime(end);
      setIsFinished(true);

      const elapsedMin = (end - startTime) / 1000 / 60;
      const finalCorrect = value.split('').filter((c, i) => c === passage[i]).length;
      setWpm(Math.round((finalCorrect / 5) / elapsedMin));

      setTimeout(() => setShowResult(true), 400);
    }
  };

  const handleKeyDown = (e) => {
    // Prevent Tab from losing focus
    if (e.key === 'Tab') e.preventDefault();
  };

  const handleRestart = () => {
    clearInterval(timerRef.current);
    setPassage(getRandomPassage(difficulty));
    setTyped('');
    setIsStarted(false);
    setIsFinished(false);
    setStartTime(null);
    setEndTime(null);
    setTimeElapsed(0);
    setWpm(0);
    setShowResult(false);
    setTimeout(() => inputRef.current?.focus(), 60);
  };

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return m > 0 ? `${m}:${sec.toString().padStart(2, '0')}` : `${s}s`;
  };

  const finalTime = isFinished && startTime && endTime
    ? Math.round((endTime - startTime) / 1000)
    : timeElapsed;

  return (
    <div className="typing-test">
      {/* Top bar */}
      <div className="test-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button className="btn btn-ghost" onClick={onHome} style={{ padding: '8px 10px' }}>
            ← Back
          </button>
          <span className={`test-difficulty-badge badge-${difficulty}`}>
            {difficulty.toUpperCase()}
          </span>
        </div>
        <div className="test-actions">
          <button className="btn btn-secondary" onClick={handleRestart}>
            ↺ New
          </button>
          <button className="btn btn-secondary" onClick={onLeaderboard}>
            🏆 Board
          </button>
        </div>
      </div>

      {/* Live stats */}
      <div className="stats-bar">
        <div className="stat-item">
          <div className="stat-value">{isStarted ? wpm : '—'}</div>
          <div className="stat-label">WPM</div>
        </div>
        <div className="stat-item">
          <div className="stat-value blue">
            {isStarted ? `${accuracy}%` : '—'}
          </div>
          <div className="stat-label">Accuracy</div>
        </div>
        <div className="stat-item">
          <div className="stat-value orange">{formatTime(timeElapsed)}</div>
          <div className="stat-label">Time</div>
        </div>
        <div className="stat-item">
          <div className="stat-value red">{errors}</div>
          <div className="stat-label">Errors</div>
        </div>
        <div className="stat-item">
          <div className="stat-value" style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            {typed.length}/{passage.length}
          </div>
          <div className="stat-label">Chars</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* Passage + invisible overlay input */}
      <div
        className={`passage-container ${isStarted && !isFinished ? 'active' : ''}`}
        onClick={() => inputRef.current?.focus()}
      >
        <div className="passage-text">
          {passage.split('').map((char, i) => {
            let cls = 'char pending';
            if (i < typed.length) {
              cls = typed[i] === char ? 'char correct' : 'char incorrect';
            } else if (i === typed.length) {
              cls = 'char cursor';
            }
            return (
              <span key={i} className={cls}>
                {char}
              </span>
            );
          })}
        </div>

        {/* Invisible textarea captures all input */}
        <textarea
          ref={inputRef}
          className="passage-overlay-input"
          value={typed}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          disabled={isFinished}
        />

        {/* Hint shown before typing starts */}
        {!isStarted && (
          <div className="passage-hint">
            Click here and start typing…
          </div>
        )}
      </div>

      {/* Result modal */}
      {showResult && (
        <ResultModal
          wpm={wpm}
          accuracy={accuracy}
          errors={errors}
          time={finalTime}
          difficulty={difficulty}
          onRestart={handleRestart}
          onHome={onHome}
          onLeaderboard={onLeaderboard}
        />
      )}
    </div>
  );
};

export default TypingTest;