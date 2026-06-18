import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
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

  const [checkedExercises, setCheckedExercises] = useState<Set<string>>(new Set());
  const [timerDone, setTimerDone] = useState(false);

  const exercises = useMemo(() => {
    if (!record) return [];
    return record.exercises || [];
  }, [record]);

  if (!record || exercises.length === 0) {
    return (
      <Layout title={t('plan.title')} onBack={() => navigate('/today')}>
        <div className={styles.emptyState}>
          <p className={styles.emptyText}>
            {t('plan.empty')}<br />
            <small style={{ color: 'var(--text-tertiary)' }}>
              {t('plan.emptyHint')}
            </small>
          </p>
          <button className={styles.emptyLink} onClick={() => navigate('/exercises')}>
            {t('plan.emptyBtn')}
          </button>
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

  const allChecked = exercises.every((ex) => checkedExercises.has(ex));

  const handleSubmit = () => {
    const data = getAppData();
    if (data.trainingRecords[dateStr]) {
      data.trainingRecords[dateStr].completed = true;
    }
    saveAppData(data);
    navigate('/progress');
  };

  const completedText = t('plan.completed')
    .replace('{done}', String(checkedExercises.size))
    .replace('{total}', String(exercises.length));

  return (
    <Layout title={t('plan.title')} onBack={() => navigate('/today')}>

      <CountdownTimer onComplete={() => setTimerDone(true)} />
      {timerDone && <div className={styles.timerDoneNote}>REST COMPLETE</div>}

      {record.cardio && (
        <div className={styles.cardioTag}>
          <div className={styles.cardioLabel}>{t('plan.cardio')}</div>
          <div className={styles.cardioValue}>{record.cardio}</div>
        </div>
      )}

      <div className={styles.checklist}>
        {exercises.map((ex) => {
          const done = checkedExercises.has(ex);
          return (
            <div key={ex} className={`${styles.checkItem} ${done ? styles.checkItemDone : ''}`}>
              <button
                className={`${styles.checkBox} ${done ? styles.checkBoxDone : ''}`}
                onClick={() => toggleCheck(ex)}
              >
                {done ? 'X' : ''}
              </button>
              <span className={`${styles.checkName} ${done ? styles.checkNameDone : ''}`}>
                {ex}
              </span>
            </div>
          );
        })}
      </div>

      <button className={styles.submitBtn} onClick={handleSubmit} disabled={checkedExercises.size === 0}>
        {allChecked ? t('plan.submit') : completedText}
      </button>
    </Layout>
  );
}
