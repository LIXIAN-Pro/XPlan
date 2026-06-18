import { useState } from 'react';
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
  const dayIdx = today.getDay();
  const dayName = dayNames[dayIdx] || '';
  const dateDisplay = `${y}年${m}月${d}日 周${dayName}`;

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
          <span className={styles.dateDisplay}>{dateDisplay}</span>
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
                  {PART_LABELS[part]}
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
                  {c}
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
