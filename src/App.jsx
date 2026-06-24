import { useState } from 'react'

function App() {
  // useState hook to manage the counter value
  const [count, setCount] = useState(0)

  // Increment handler - increases count by 1
  const handleIncrement = () => {
    setCount(count + 1)
  }

  // Decrement handler - decreases count by 1, but not below 0
  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1)
    }
  }

  // Reset handler - sets count back to 0
  const handleReset = () => {
    setCount(0)
  }

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Counter App</h1>
        <p className="subtitle">Project 1 — useState Hook</p>

        {/* Counter display */}
        <div className="counter-display">
          <span className="counter-value">{count}</span>
        </div>

        {/* Conditional rendering: show message when count is 0 */}
        <div className="message-box">
          {count === 0 ? (
            <p className="min-message">⚠️ Minimum limit reached</p>
          ) : (
            <p className="ok-message">Counter is active</p>
          )}
        </div>

        {/* Buttons */}
        <div className="btn-row">
          <button
            className="btn btn-decrement"
            onClick={handleDecrement}
            disabled={count === 0}
          >
            − Decrement
          </button>

          <button className="btn btn-reset" onClick={handleReset}>
            ↺ Reset
          </button>

          <button className="btn btn-increment" onClick={handleIncrement}>
            + Increment
          </button>
        </div>

        {/* Info section */}
        <div className="info-box">
          <p className="info-text">
            Current count: <strong>{count}</strong>
          </p>
          <p className="info-text">
            Status:{' '}
            <strong>{count === 0 ? 'At minimum' : count >= 10 ? 'High count!' : 'Normal'}</strong>
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
