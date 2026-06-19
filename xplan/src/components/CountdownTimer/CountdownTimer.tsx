import { useState, useEffect, useRef, useCallback } from 'react';
import styles from './CountdownTimer.module.css';

interface CountdownTimerProps {
  onComplete?: () => void;
}

const PRESETS = [30, 60, 90, 120];

export default function CountdownTimer({ onComplete }: CountdownTimerProps) {
  const [seconds, setSeconds] = useState(60);
  const [remaining, setRemaining] = useState(60);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Main timer effect
  useEffect(() => {
    if (!running || remaining <= 0) {
      clearTimer();
      return;
    }

    intervalRef.current = setInterval(() => {
      setRemaining((prev) => prev - 1);
    }, 1000);

    return clearTimer;
  }, [running, remaining, clearTimer]);

  // Watch for completion (clean, outside any updater)
  useEffect(() => {
    if (running && remaining <= 0) {
      setRunning(false);
      setCompleted(true);
      onCompleteRef.current?.();
    }
  }, [remaining, running]);

  const start = () => {
    if (running) return; // guard double-start
    if (remaining <= 0) {
      setRemaining(seconds);
      setCompleted(false);
    }
    setRunning(true);
    setCompleted(false);
  };

  const stop = () => {
    setRunning(false);
    clearTimer();
  };

  const reset = () => {
    stop();
    setRemaining(seconds);
    setCompleted(false);
  };

  const pickPreset = (s: number) => {
    stop();
    setSeconds(s);
    setRemaining(s);
    setCompleted(false);
  };

  const fmt = (n: number) => {
    const m = Math.floor(n / 60);
    const sec = n % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  return (
    <div className={styles.timer}>
      <div className={styles.timerLabel}>REST TIMER</div>
      <div className={`${styles.timerValue} ${completed ? styles.timerCompleted : ''}`}>
        {fmt(Math.max(0, remaining))}
      </div>
      <div className={styles.timerControls}>
        {PRESETS.map((s) => (
          <button
            key={s}
            className={`${styles.timerBtn} ${seconds === s && !running ? styles.timerBtnActive : ''}`}
            onClick={() => pickPreset(s)}
          >
            {s}S
          </button>
        ))}
      </div>
      <div className={styles.startResetRow}>
        {running ? (
          <button className={`${styles.timerBtn} ${styles.timerBtnStop}`} onClick={stop}>STOP</button>
        ) : (
          <button className={`${styles.timerBtn} ${!running ? styles.timerBtnActive : ''}`} onClick={start}>START</button>
        )}
        <button className={`${styles.timerBtn} ${styles.timerBtnReset}`} onClick={reset}>RESET</button>
      </div>
    </div>
  );
}
