import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import Layout from '../../components/Layout/Layout';
import { getAppData, saveAppData } from '../../utils/storage';
import styles from './RecordsPage.module.css';

export default function RecordsPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const data = getAppData();
  const [bench, setBench] = useState(data.personalRecords.benchPress);
  const [squat, setSquat] = useState(data.personalRecords.squat);
  const [deadlift, setDeadlift] = useState(data.personalRecords.deadlift);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    const d = getAppData();
    d.personalRecords = { benchPress: bench, squat, deadlift };
    saveAppData(d);
    setSaved(true);
    setTimeout(() => navigate('/me'), 800);
  };

  return (
    <Layout title={t('records.title')} onBack={() => navigate('/me')}>
      <div className={styles.form}>
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel}>{t('records.bench')}</label>
          <input
            className={styles.input}
            type="text"
            inputMode="decimal"
            value={bench}
            onChange={(e) => setBench(e.target.value)}
            placeholder={t('records.placeholder')}
          />
        </div>
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel}>{t('records.squat')}</label>
          <input
            className={styles.input}
            type="text"
            inputMode="decimal"
            value={squat}
            onChange={(e) => setSquat(e.target.value)}
            placeholder={t('records.placeholder')}
          />
        </div>
        <div className={styles.inputGroup}>
          <label className={styles.inputLabel}>{t('records.deadlift')}</label>
          <input
            className={styles.input}
            type="text"
            inputMode="decimal"
            value={deadlift}
            onChange={(e) => setDeadlift(e.target.value)}
            placeholder={t('records.placeholder')}
          />
        </div>
        <button className={styles.saveBtn} onClick={handleSave}>{t('records.save')}</button>
        {saved && <p className={styles.savedMsg}>SAVED</p>}
      </div>
    </Layout>
  );
}
