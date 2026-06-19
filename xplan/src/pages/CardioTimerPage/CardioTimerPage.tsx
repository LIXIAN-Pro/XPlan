import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import { getAppData, saveAppData } from '../../utils/storage';
import styles from './CardioTimerPage.module.css';

interface LapEntry {
  id: number;
  duration: number; // seconds
  timestamp: string;
}

export default function CardioTimerPage() {
  const navigate = useNavigate();
  const today = new Date();
  const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const data = getAppData();
  const record = data.trainingRecords[dateStr];
  const cardioName = record?.cardio || '有氧运动';

  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<LapEntry[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => setElapsed((p) => p + 1), 1000);
    } else {
      clearTimer();
    }
    return clearTimer;
  }, [running, clearTimer]);

  const start = () => {
    if (!running) setRunning(true);
  };

  const stop = () => {
    if (running) {
      setRunning(false);
      if (elapsed > 0) {
        setLaps((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            duration: elapsed,
            timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        setElapsed(0);
      }
    }
  };

  const reset = () => {
    setRunning(false);
    setElapsed(0);
    setLaps([]);
  };

  const handleSubmit = () => {
    if (laps.length === 0) return;
    const d = getAppData();
    const totalDuration = laps.reduce((a, b) => a + b.duration, 0);
    if (d.trainingRecords[dateStr]) {
      d.trainingRecords[dateStr].completed = true;
      d.trainingRecords[dateStr].cardioDuration = totalDuration;
      d.trainingRecords[dateStr].timestamp = new Date().toISOString();
    }
    saveAppData(d);
    setSubmitted(true);
  };

  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  if (submitted) {
    const totalDuration = laps.reduce((a, b) => a + b.duration, 0);
    return (
      <Layout onBack={() => navigate('/today')}>
        <div className={styles.summary}>
          <div className={styles.summaryIcon}>&#10003;</div>
          <h2 className={styles.summaryTitle}>训练完成</h2>
          <div className={styles.summaryStats}>
            <div className={styles.summaryStat}>
              <span className={styles.summaryValue}>{laps.length}</span>
              <span className={styles.summaryLabel}>完成组数</span>
            </div>
            <div className={styles.summaryStat}>
              <span className={styles.summaryValue}>{fmt(totalDuration)}</span>
              <span className={styles.summaryLabel}>有氧时长</span>
            </div>
          </div>
          <button className={styles.summaryBtn} onClick={() => navigate('/progress')}>查看记录</button>
          <button className={styles.summaryBack} onClick={() => navigate('/today')}>返回首页</button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout onBack={() => navigate('/today')}>
      <div className={styles.header}>
        <span className={styles.cardioLabel}>{cardioName}</span>
      </div>

      <div className={styles.timerDisplay}>
        <div className={styles.timerValue}>{fmt(elapsed)}</div>
        <div className={styles.timerState}>{running ? '计时中...' : '就绪'}</div>
      </div>

      <div className={styles.controls}>
        {running ? (
          <button className={styles.stopBtn} onClick={stop}>暂 停</button>
        ) : (
          <button className={styles.startBtn} onClick={start}>
            {elapsed > 0 ? '继 续' : '开 始'}
          </button>
        )}
        {!running && elapsed === 0 && laps.length > 0 && (
          <button className={styles.resetBtn} onClick={reset}>重置</button>
        )}
      </div>

      {laps.length > 0 && (
        <>
          <div className={styles.lapHeader}>
            <span>计时记录</span>
            <span className={styles.lapTotal}>{fmt(laps.reduce((a, b) => a + b.duration, 0))}</span>
          </div>
          <div className={styles.lapList}>
            {laps.map((lap) => (
              <div key={lap.id} className={styles.lapItem}>
                <span className={styles.lapNum}>第 {lap.id} 组</span>
                <span className={styles.lapTime}>{fmt(lap.duration)}</span>
                <span className={styles.lapClock}>{lap.timestamp}</span>
              </div>
            ))}
          </div>
          <button className={styles.submitBtn} onClick={handleSubmit}>完成训练</button>
        </>
      )}
    </Layout>
  );
}
