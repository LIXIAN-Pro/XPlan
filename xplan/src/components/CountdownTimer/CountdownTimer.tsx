import { useState, useEffect, useRef, useCallback } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import styles from './CountdownTimer.module.css';

interface CountdownTimerProps {
  onComplete?: () => void;
}

const PRESETS = [30, 60, 90, 120];

export default function CountdownTimer({ onComplete }: CountdownTimerProps) {
  const { t } = useLanguage();
  const [seconds, setSeconds] = useState(60);
  const [remaining, setRemaining] = useState(60);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setRunning(false);
  }, []);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setRemaining((prev) => {
          if (prev <= 1) {
            stop();
            onComplete?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return stop;
  }, [running, stop, onComplete]);

  const start = () => {
    if (remaining <= 0) setRemaining(seconds);
    setRunning(true);
  };

  const reset = () => {
    stop();
    setRemaining(seconds);
  };

  const pickPreset = (s: number) => {
    stop();
    setSeconds(s);
    setRemaining(s);
  };

  const fmt = (n: number) => {
    const m = Math.floor(n / 60);
    const s = n % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className={styles.timer}>
      <div className={styles.timerLabel}>{t('plan.timer')}</div>
      <div className={`${styles.timerValue} ${running ? styles.timerValueRunning : ''}`}>
        {fmt(remaining)}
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
      <div className={styles.timerControls} style={{ marginTop: 8 }}>
        {running ? (
          <button className={styles.timerBtn} onClick={stop}>{t('plan.stop')}</button>
        ) : (
          <button className={`${styles.timerBtn} ${styles.timerBtnActive}`} onClick={start}>{t('plan.start')}</button>
        )}
        <button className={styles.timerBtn} onClick={reset}>{t('plan.reset')}</button>
      </div>
    </div>
  );
}
