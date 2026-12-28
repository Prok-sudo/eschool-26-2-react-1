import { useState, useEffect } from 'react';
import TimerDisplay from './TimerDisplay';
import TimerControls from './TimerControls';

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const intervalId = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [isRunning]);

  function toggleTimer() {
    setIsRunning(previous => !previous);
  }

  function moveForward() {
    setSeconds(s => s + 5);
  }

  function moveBackward() {
    setSeconds(s => Math.max(0, s - 5));
  }

  function resetTimer() {
    setSeconds(0);
    setIsRunning(false);
  }

  return (
    <section>
      <h2>Секундомер</h2>

      <TimerDisplay seconds={seconds} />

      <TimerControls
        isRunning={isRunning}
        onToggle={toggleTimer}
        onForward={moveForward}
        onBackward={moveBackward}
        onReset={resetTimer}
      />
    </section>
  );
}

export default Timer;