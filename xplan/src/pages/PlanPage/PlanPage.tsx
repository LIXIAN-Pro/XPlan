import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import CountdownTimer from '../../components/CountdownTimer/CountdownTimer';
import { getAppData, saveAppData } from '../../utils/storage';
import styles from './PlanPage.module.css';

export default function PlanPage() {
  const navigate = useNavigate();
  const today = new Date();
  const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const data = getAppData();
  const record = data.trainingRecords[dateStr];

  const [checkedExercises, setCheckedExercises] = useState<Set<string>>(new Set());

  const exercises = useMemo(() => {
    if (!record) return [];
    return record.exercises || [];
  }, [record]);

  if (!record || exercises.length === 0) {
    return (
      <Layout title="TRAINING PLAN">
        <div className={styles.emptyState}>
          <p className={styles.emptyText}>
            No exercises selected for today.<br />
            Please go to the Exercises page to select your training exercises first.
          </p>
          <button className={styles.emptyLink} onClick={() => navigate('/exercises')}>
            SELECT EXERCISES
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

  return (
    <Layout title="TRAINING PLAN">
      <CountdownTimer />

      {record.cardio && (
        <div className={styles.cardioTag}>
          <div className={styles.cardioLabel}>CARDIO</div>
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

      <button className={styles.submitBtn} onClick={handleSubmit}>
        {allChecked ? 'SUBMIT' : `${checkedExercises.size}/${exercises.length} COMPLETED`}
      </button>
    </Layout>
  );
}
