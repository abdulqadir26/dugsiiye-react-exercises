import { useEffect, useState } from "react";

const App = () => {
  const [time, setTime] = useState(30);
  const [duration, setDuration] = useState("30");
  const [isRunning, setIsRunning] = useState(false);

  // Countdown Timer
  useEffect(() => {
    if (!isRunning) return;

    if (time <= 0) {
      setIsRunning(false);
      return;
    }

    const timerID = setTimeout(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timerID);

  }, [isRunning, time]);

  // Start Timer
  const handleStart = () => {
    if (time > 0) {
      setIsRunning(true);
    }
  };

  // Stop Timer
  const handleStop = () => {
    setIsRunning(false);
  };

  // Reset Timer
  const handleReset = () => {
    setIsRunning(false);
    setTime(Number(duration));
  };

  // Change Timer Duration
  const handleTimeChange = (e) => {
    const value = e.target.value;

    setDuration(value);

    if (!isRunning) {
      setTime(Number(value) || 0);
    }
  };

  return (
    <div>
      <h1>Countdown Timer</h1>

      <label>Set Time (seconds): </label>

      <input
        type="number"
        min="1"
        value={duration}
        onChange={handleTimeChange}
      />

      <h2>Time Left: {time} seconds</h2>

      <button onClick={handleStart} disabled={isRunning || time <= 0}>
        Start
      </button>

      <button onClick={handleStop} disabled={!isRunning}>
        Stop
      </button>

      <button onClick={handleReset}>
        Reset
      </button>
    </div>
  );
};

export default App;