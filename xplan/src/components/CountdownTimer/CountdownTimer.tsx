import { useEffect, useRef, useCallback, useReducer } from 'react';
import styles from './CountdownTimer.module.css';

interface CountdownTimerProps {
  onComplete?: () => void;
}

const PRESETS = [30, 60, 90, 120];

interface TimerState {
  seconds: number;
  remaining: number;
  running: boolean;
  completed: boolean;
}

type TimerAction =
  | { type: 'start' }
  | { type: 'stop' }
  | { type: 'reset' }
  | { type: 'preset'; seconds: number }
  | { type: 'tick' };

function timerReducer(state: TimerState, action: TimerAction): TimerState {
  switch (action.type) {
    case 'start':
      if (state.running) return state;
      return {
        ...state,
        remaining: state.remaining <= 0 ? state.seconds : state.remaining,
        running: true,
        completed: false,
      };
    case 'stop':
      return { ...state, running: false };
    case 'reset':
      return { ...state, remaining: state.seconds, running: false, completed: false };
    case 'preset':
      return { seconds: action.seconds, remaining: action.seconds, running: false, completed: false };
    case 'tick':
      if (!state.running) return state;
      if (state.remaining <= 1) {
        return { ...state, remaining: 0, running: false, completed: true };
      }
      return { ...state, remaining: state.remaining - 1 };
  }
}

export default function CountdownTimer({ onComplete }: CountdownTimerProps) {
  const [state, dispatch] = useReducer(timerReducer, {
    seconds: 60,
    remaining: 60,
    running: false,
    completed: false,
  });
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onCompleteRef = useRef(onComplete);
  const completionNotifiedRef = useRef(false);
  const { seconds, remaining, running, completed } = state;

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!running) {
      clearTimer();
      return;
    }

    clearTimer();
    intervalRef.current = setInterval(() => {
      dispatch({ type: 'tick' });
    }, 1000);

    return clearTimer;
  }, [running, clearTimer]);

  useEffect(() => {
    if (!completed) {
      completionNotifiedRef.current = false;
      return;
    }
    if (!completionNotifiedRef.current) {
      completionNotifiedRef.current = true;
      onCompleteRef.current?.();
    }
  }, [completed]);

  const stop = () => {
    dispatch({ type: 'stop' });
    clearTimer();
  };

  const pickPreset = (s: number) => {
    clearTimer();
    dispatch({ type: 'preset', seconds: s });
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
          <button className={`${styles.timerBtn} ${!running ? styles.timerBtnActive : ''}`} onClick={() => dispatch({ type: 'start' })}>START</button>
        )}
        <button className={`${styles.timerBtn} ${styles.timerBtnReset}`} onClick={() => dispatch({ type: 'reset' })}>RESET</button>
      </div>
    </div>
  );
}
