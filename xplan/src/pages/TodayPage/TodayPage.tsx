import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import Layout from '../../components/Layout/Layout';
import cardioOptions from '../../data/cardio.json';
import { getAppData, saveAppData } from '../../utils/storage';
import type { BodyPart } from '../../types';
import styles from './TodayPage.module.css';

export default function TodayPage() {
  const { t, ta } = useLanguage();
  const [selectedParts, setSelectedParts] = useState<BodyPart[]>([]);
  const [selectedCardio, setSelectedCardio] = useState<string>('');
  const navigate = useNavigate();

  const STRENGTH_PARTS: { key: BodyPart; label: string }[] = [
    { key: 'chest', label: t('exercises.parts.chest') }, { key: 'back', label: t('exercises.parts.back') }, { key: 'shoulder', label: t('exercises.parts.shoulder') },
    { key: 'leg', label: t('exercises.parts.leg') }, { key: 'abs', label: t('exercises.parts.abs') }, { key: 'arm', label: t('exercises.parts.arm') }, { key: 'core', label: t('exercises.parts.core') },
  ];

  const togglePart = (part: BodyPart) => {
    setSelectedParts((prev) => prev.includes(part) ? prev.filter((p) => p !== part) : [...prev, part]);
  };

  const today = new Date();
  const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const dayNames = ta('today.days');
  const dayName = dayNames[today.getDay()] || '';

  const data = getAppData();
  const myExs = useMemo(
    () => selectedParts.flatMap((part) => data.myExercises[part] || []),
    [selectedParts, data.myExercises]
  );

  const canStart = selectedParts.length > 0 || selectedCardio !== '';

  const handleApply = () => {
    if (!canStart) return;
    const d = getAppData();
    const exs = selectedParts.flatMap((part) => d.myExercises[part] || []);
    const record = { parts: selectedParts, exercises: exs, cardio: selectedCardio || undefined, completed: false, timestamp: new Date().toISOString() };
    d.trainingRecords[dateStr] = record;
    saveAppData(d);
    navigate('/plan');
  };

  return (
    <Layout title={t('today.title')}>
      <div className={styles.dateDisplay}><div className={styles.dateLabel}>{dayName}</div><div className={styles.dateValue}>{dateStr}</div></div>
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('today.strength')}</h2>
        <div className={styles.chipGrid}>
          {STRENGTH_PARTS.map(({ key, label }) => (
            <button key={key} className={`${styles.chip} ${selectedParts.includes(key) ? styles.chipSelected : ''}`} onClick={() => togglePart(key)}>{label}</button>
          ))}
        </div>
      </div>
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('today.cardio')}</h2>
        <div className={styles.chipGrid}>
          {cardioOptions.map((c) => (
            <button key={c} className={`${styles.chip} ${selectedCardio === c ? styles.chipSelected : ''}`} onClick={() => setSelectedCardio(selectedCardio === c ? '' : c)}>{c}</button>
          ))}
        </div>
      </div>
      {myExs.length === 0 && selectedParts.length > 0 && (
        <p className={styles.emptyWarning}>{t('today.emptyWarning')}</p>
      )}
      <button
        className={`${styles.applyBtn} ${!canStart ? styles.applyBtnDisabled : ''}`}
        onClick={canStart ? handleApply : undefined}
      >
        {t('today.start')}
      </button>
    </Layout>
  );
}
