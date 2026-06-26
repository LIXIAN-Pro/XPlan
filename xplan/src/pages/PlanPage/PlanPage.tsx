import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/useLanguage';
import Layout from '../../components/Layout/Layout';
import CountdownTimer from '../../components/CountdownTimer/CountdownTimer';
import { getAppData, saveAppData } from '../../utils/storage';
import styles from './PlanPage.module.css';

export default function PlanPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const today = new Date();
  const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const data = getAppData();
  const record = data.trainingRecords[dateStr];

  const [checkedExercises, setCheckedExercises] = useState<Set<string>>(() => {
    try { const c = JSON.parse(localStorage.getItem('xplan_check_cache') || '{}'); if (c.date === dateStr) return new Set(c.checked || []); } catch {}
    return new Set();
  });
  const [exerciseSets, setExerciseSets] = useState<Record<string, number>>(() => {
    try { const c = JSON.parse(localStorage.getItem('xplan_check_cache') || '{}'); if (c.date === dateStr) return c.sets || {}; } catch {}
    return {};
  });
  const [timerDone, setTimerDone] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    localStorage.setItem('xplan_check_cache', JSON.stringify({
      date: dateStr, checked: [...checkedExercises], sets: exerciseSets
    }));
  }, [checkedExercises, exerciseSets, dateStr]);

  // Cardio count-up timer
  const [cardioElapsed, setCardioElapsed] = useState(0);
  const [cardioRunning, setCardioRunning] = useState(false);
  const [cardioLaps, setCardioLaps] = useState<{ id: number; duration: number; time: string }[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearCardioTimer = useCallback(() => {
    if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
  }, []);

  useEffect(() => {
    if (cardioRunning) {
      intervalRef.current = setInterval(() => setCardioElapsed((p) => p + 1), 1000);
    } else { clearCardioTimer(); }
    return clearCardioTimer;
  }, [cardioRunning, clearCardioTimer]);

  const exercises = useMemo(() => {
    if (!record) return [];
    return record.exercises || [];
  }, [record]);

  const hasStrength = exercises.length > 0;
  const hasCardio = !!record?.cardio;

  const exerciseGroups = useMemo(() => {
    if (!record) return [];
    const myExs = data.myExercises;
    const groups: { part: string; exercises: string[] }[] = [];
    const partLabels: Record<string, string> = { chest: '胸部', back: '背部', shoulder: '肩部', leg: '腿部', arm: '手臂', abs: '腹部', core: '核心' };
    record.parts.forEach((part) => {
      const exs = record.exercises.filter((ex) => myExs[part]?.includes(ex));
      if (exs.length > 0) {
        groups.push({ part: partLabels[part] || part, exercises: exs });
      }
    });
    return groups;
  }, [record, data.myExercises]);

  if (!record || (!hasStrength && !hasCardio)) {
    return (
      <Layout onBack={() => navigate('/today')}>
        <div className={styles.emptyState}>
          <p className={styles.emptyText}>
            {t('plan.empty')}<br />
            <small style={{ color: 'var(--text-tertiary)' }}>{t('plan.emptyHint')}</small>
          </p>
          <button className={styles.emptyLink} onClick={() => navigate('/exercises')}>{t('plan.emptyBtn')}</button>
        </div>
      </Layout>
    );
  }

  const toggleCheck = (name: string) => {
    setCheckedExercises((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };


  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const cardioStart = () => { if (!cardioRunning) setCardioRunning(true); };
  const cardioStop = () => {
    if (cardioRunning && cardioElapsed > 0) {
      setCardioLaps((prev) => [...prev, {
        id: prev.length + 1,
        duration: cardioElapsed,
        time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      }]);
      setCardioElapsed(0);
    }
    setCardioRunning(false);
  };

  const handleSubmit = () => {
    const d = getAppData();
    if (d.trainingRecords[dateStr]) {
      d.trainingRecords[dateStr].completed = true;
      d.trainingRecords[dateStr].cardioDuration = cardioTotal;
    }
    saveAppData(d);
    setSubmitted(true);
  };

  const cardioTotal = cardioLaps.reduce((a, b) => a + b.duration, 0) + (cardioRunning ? cardioElapsed : 0);
  const canSubmit = (!hasStrength || checkedExercises.size > 0) && (!hasCardio || cardioLaps.length > 0 || cardioElapsed > 0);

  return (
    <Layout onBack={() => navigate('/today')}>
      {submitted ? (
        <div className={styles.summary}>
          <div className={styles.summaryIcon}>&#10003;</div>
          <h2 className={styles.summaryTitle}>训练完成</h2>
          <div className={styles.summaryStats}>
            <div className={styles.summaryStat}>
              <span className={styles.summaryValue}>{exercises.length}</span>
              <span className={styles.summaryLabel}>完成动作</span>
            </div>
            {hasCardio && (
              <div className={styles.summaryStat}>
                <span className={styles.summaryValue}>{fmt(cardioTotal)}</span>
                <span className={styles.summaryLabel}>有氧时长</span>
              </div>
            )}
          </div>
          <button className={styles.summaryShare} onClick={() => {
            const text = `XPlan 训练完成！\n今日完成 ${exercises.length} 个动作${hasCardio ? `，有氧 ${fmt(cardioTotal)}` : ''}\n${dateStr}`;
            if (navigator.share) { navigator.share({ title: 'XPlan 训练记录', text }); }
            else { navigator.clipboard.writeText(text).then(() => alert('已复制到剪贴板')); }
          }}>分享</button>
          <button className={styles.summaryBtn} onClick={() => navigate('/progress')}>查看记录</button>
          <button className={styles.summaryBack} onClick={() => navigate('/today')}>返回首页</button>
        </div>
      ) : (
        <>

      {/* Strength section */}
      {hasStrength && (
        <>
          <CountdownTimer onComplete={() => setTimerDone(true)} />
          {timerDone && <div className={styles.timerDoneNote}>REST COMPLETE</div>}

          <div className={styles.checklist}>
            {exerciseGroups.map((group) => (
              <div key={group.part}>
                {exerciseGroups.length > 1 && <div className={styles.sectionDivider}>{group.part}训练动作</div>}
                {group.exercises.map((ex) => {
                  const done = checkedExercises.has(ex);
                  const sets = exerciseSets[ex] || 4;
                  return (
                    <div key={ex} className={`${styles.checkItem} ${done ? styles.checkItemDone : ''}`}>
                      <button
                        className={`${styles.checkBox} ${done ? styles.checkBoxDone : ''}`}
                        onClick={() => toggleCheck(ex)}
                      >
                        {done ? 'X' : ''}
                      </button>
                      <span className={`${styles.checkName} ${done ? styles.checkNameDone : ''}`}>{ex}</span>
                      <div className={styles.setsControl}>
                        <button className={styles.setsBtn} onClick={(e) => { e.stopPropagation(); setExerciseSets(prev => ({ ...prev, [ex]: Math.max(1, (prev[ex] || 4) - 1) })); }}>-</button>
                        <span className={styles.setsValue}>{sets}组</span>
                        <button className={styles.setsBtn} onClick={(e) => { e.stopPropagation(); setExerciseSets(prev => ({ ...prev, [ex]: (prev[ex] || 4) + 1 })); }}>+</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </>
      )}

      {/* Cardio timer section */}
      {hasCardio && (
        <>
          {hasStrength && <div className={styles.sectionDivider}>有氧运动</div>}
          <div className={styles.cardioSection}>
            <div className={styles.cardioHeader}>
              <span className={styles.cardioTitle}>{record.cardio}</span>
              <span className={styles.cardioTotalTime}>{fmt(cardioTotal)}</span>
            </div>
            <div className={styles.cardioTimerValue}>{fmt(cardioElapsed)}</div>
            <div className={styles.cardioControls}>
              {cardioRunning ? (
                <button className={styles.cardioStopBtn} onClick={cardioStop}>暂停</button>
              ) : (
                <button className={styles.cardioStartBtn} onClick={cardioStart}>
                  {cardioElapsed > 0 ? '继续' : '开始有氧'}
                </button>
              )}
            </div>
            {cardioLaps.length > 0 && (
              <div className={styles.cardioLaps}>
                {cardioLaps.map((lap) => (
                  <div key={lap.id} className={styles.cardioLapItem}>
                    <span>组{lap.id}</span>
                    <span>{fmt(lap.duration)}</span>
                    <span className={styles.cardioLapTime}>{lap.time}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      <button className={styles.submitBtn} onClick={handleSubmit} disabled={!canSubmit}>
        {t('plan.submit')}
      </button>
        </>
      )}
    </Layout>
  );
}
