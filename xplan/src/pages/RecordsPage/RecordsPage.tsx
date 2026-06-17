import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import { getAppData, saveAppData } from '../../utils/storage';
import styles from './RecordsPage.module.css';

export default function RecordsPage() {
  const navigate = useNavigate();
  const data = getAppData();
  const [bench, setBench] = useState(data.personalRecords.benchPress);
  const [squat, setSquat] = useState(data.personalRecords.squat);
  const [deadlift, setDeadlift] = useState(data.personalRecords.deadlift);

  const handleSave = () => {
    const d = getAppData();
    d.personalRecords = { benchPress: bench, squat, deadlift };
    saveAppData(d);
    navigate('/me');
  };

  return (
    <Layout title="PERSONAL RECORDS">
      <div className={styles.form}>
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel}>BENCH PRESS</label>
          <input
            className={styles.input}
            value={bench}
            onChange={(e) => setBench(e.target.value)}
            placeholder="e.g. 100kg"
          />
        </div>
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel}>SQUAT</label>
          <input
            className={styles.input}
            value={squat}
            onChange={(e) => setSquat(e.target.value)}
            placeholder="e.g. 140kg"
          />
        </div>
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel}>DEADLIFT</label>
          <input
            className={styles.input}
            value={deadlift}
            onChange={(e) => setDeadlift(e.target.value)}
            placeholder="e.g. 180kg"
          />
        </div>
        <button className={styles.saveBtn} onClick={handleSave}>SAVE</button>
      </div>
    </Layout>
  );
}
