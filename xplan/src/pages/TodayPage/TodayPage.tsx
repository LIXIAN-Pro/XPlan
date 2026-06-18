import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import Layout from '../../components/Layout/Layout';
import cardioOptions from '../../data/cardio.json';
import { getAppData, saveAppData } from '../../utils/storage';
import type { BodyPart } from '../../types';
import styles from './TodayPage.module.css';

const PART_LABELS: Record<BodyPart, string> = {
  chest: '胸部', back: '背部', shoulder: '肩部', leg: '腿部', arm: '手臂', abs: '腹部', core: '核心',
};
const PART_ORDER: BodyPart[] = ['chest', 'back', 'shoulder', 'leg', 'arm', 'abs', 'core'];

export default function TodayPage() {
  const { t, ta } = useLanguage();
  const [selectedParts, setSelectedParts] = useState<BodyPart[]>([]);
  const [selectedCardio, setSelectedCardio] = useState<string>('');
  const navigate = useNavigate();

  const togglePart = (part: BodyPart) => {
    setSelectedParts((prev) => prev.includes(part) ? prev.filter((p) => p !== part) : [...prev, part]);
  };

  const today = new Date();
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, '0');
  const d = String(today.getDate()).padStart(2, '0');
  const dateStr = `${y}-${m}-${d}`;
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
    <Layout>
      <div className={styles.scrollArea}>
        <div className={styles.dateRow}>
          <span className={styles.weekday}>{dayName}</span>
          <span className={styles.dateFull}>{y} / {m} / {d}</span>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('today.strength')}</h2>
          <div className={styles.selectList}>
            {PART_ORDER.map((part) => {
              const checked = selectedParts.includes(part);
              return (
                <button
                  key={part}
                  className={`${styles.selectItem} ${checked ? styles.selectItemActive : ''}`}
                  onClick={() => togglePart(part)}
                >
                  <span className={styles.selectCheck}>
                    {checked ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/></svg>
                    )}
                  </span>
                  <span className={styles.selectLabel}>{PART_LABELS[part]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('today.cardio')}</h2>
          <div className={styles.selectList}>
            {cardioOptions.map((c) => {
              const checked = selectedCardio === c;
              return (
                <button
                  key={c}
                  className={`${styles.selectItem} ${checked ? styles.selectItemActive : ''}`}
                  onClick={() => setSelectedCardio(checked ? '' : c)}
                >
                  <span className={styles.selectCheck}>
                    {checked ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/></svg>
                    )}
                  </span>
                  <span className={styles.selectLabel}>{c}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className={styles.btnBar}>
        <button
          className={`${styles.applyBtn} ${!canStart ? styles.applyBtnDisabled : ''}`}
          onClick={canStart ? handleApply : undefined}
        >
          {canStart ? t('today.start') : 'SELECT EXERCISE'}
        </button>
      </div>
    </Layout>
  );
}
