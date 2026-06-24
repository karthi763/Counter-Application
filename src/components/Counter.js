import React, { useState } from 'react';
import './Counter.css';

function Counter() {
  const [count, setCount] = useState(0);
  const [totalIncrements, setTotalIncrements] = useState(0);
  const [totalDecrements, setTotalDecrements] = useState(0);

  const handleIncrement = () => {
    setCount(prev => prev + 1);
    setTotalIncrements(prev => prev + 1);
  };

  const handleDecrement = () => {
    if (count === 0) return;
    setCount(prev => prev - 1);
    setTotalDecrements(prev => prev + 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  const isAtMin = count === 0;

  return (
    <div className="counter-wrapper">
      <div className="counter-card">

        {/* Header */}
        <div className="counter-header">
          <h1 className="counter-title">Counter App</h1>
          <p className="counter-subtitle">Project 1 — useState Hook</p>
        </div>

        {/* Count Display */}
        <div className={`counter-display ${isAtMin ? 'counter-display--zero' : ''}`}>
          {count}
        </div>

        {/* Conditional Message */}
        <div className="counter-message">
          {isAtMin ? (
            <span className="counter-message--warn">⚠ Minimum limit reached</span>
          ) : (
            <span className="counter-message--empty"></span>
          )}
        </div>

        {/* Buttons */}
        <div className="counter-buttons">
          <button
            className="btn btn-decrement"
            onClick={handleDecrement}
            disabled={isAtMin}
          >
            − Decrement
          </button>

          <button
            className="btn btn-increment"
            onClick={handleIncrement}
          >
            + Increment
          </button>

          <button
            className="btn btn-reset"
            onClick={handleReset}
          >
            ↺ Reset
          </button>
        </div>

        {/* Divider */}
        <hr className="counter-divider" />

        {/* Stats */}
        <div className="counter-stats">
          <div className="stat">
            <span className="stat-label">Total Increments</span>
            <span className="stat-value stat-value--inc">{totalIncrements}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Total Decrements</span>
            <span className="stat-value stat-value--dec">{totalDecrements}</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Counter;
