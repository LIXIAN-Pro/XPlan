import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import Layout from '../../components/Layout/Layout';
import cardioOptions from '../../data/cardio.json';
import { getAppData, saveAppData } from '../../utils/storage';
import type { BodyPart } from '../../types';
import styles from './TodayPage.module.css';

const PART_ITEMS: { part: BodyPart; label: string }[] = [
  { part: 'chest', label: '胸部' },
  { part: 'back', label: '背部' },
  { part: 'shoulder', label: '肩部' },
  { part: 'arm', label: '肱二头' },
  { part: 'arm', label: '肱三头' },
  { part: 'abs', label: '腹部' },
  { part: 'core', label: '核心' },
  { part: 'leg', label: '腿部' },
];

const cardioIcons: Record<string, React.ReactNode> = {
  '慢跑': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="5" r="2"/><path d="M10 12l-2-2-3 3"/><path d="M14 10l2-4 4 2"/><path d="M12 14l-1 4"/><path d="M12 14l3-1 1 3"/></svg>,
  '跳绳': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="4" r="2"/><path d="M12 6v14"/><path d="M5 10c0 0 3-2 7 0s7 0 7 0"/><path d="M5 16c0 0 3-2 7 0s7 0 7 0"/></svg>,
  '骑行': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="7" cy="17" r="3"/><circle cx="17" cy="17" r="3"/><path d="M12 7v5"/><path d="M7 17l3-5 3 2 3-4"/></svg>,
  '动感单车': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="3"/><path d="M9 11v8"/><path d="M15 11v8"/><line x1="7" y1="20" x2="17" y2="20"/></svg>,
  '游泳': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 12c2-2 6-2 8 0s6 2 8 0"/><path d="M5 16c2-2 6-2 8 0s6 2 8 0"/><path d="M5 8c2-2 6-2 8 0s6 2 8 0"/></svg>,
  '划船机': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 8h16"/><path d="M4 16h16"/><path d="M8 8v8"/><path d="M16 8v8"/><line x1="12" y1="6" x2="12" y2="18"/></svg>,
  '椭圆机': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><ellipse cx="12" cy="12" rx="8" ry="6"/><line x1="4" y1="12" x2="6" y2="8"/><line x1="20" y1="12" x2="18" y2="8"/></svg>,
  '羽毛球': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="6" r="1.5"/><path d="M12 7.5V18"/><path d="M8 14l4 4 4-4"/></svg>,
  '篮球': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="8"/><path d="M4 12h16"/><path d="M12 4v16"/><path d="M6 6l12 12"/><path d="M18 6L6 18"/></svg>,
  '足球': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M3 12h18"/></svg>,
  '网球': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="16" r="2"/><path d="M12 14V8"/><circle cx="12" cy="5" r="1" fill="currentColor"/><path d="M16 8l-8 8"/></svg>,
  'HIIT': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="3 18 7 10 10 16 14 6 17 12 21 8"/></svg>,
  '楼梯机': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 20h16"/><path d="M6 20V14h3v-4h3V4h3"/></svg>,
  '爬坡': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 20l8-14 3 4 5-8"/><circle cx="12" cy="6" r="2"/></svg>,
};

export default function TodayPage() {
  const { t, ta } = useLanguage();
  const [selectedParts, setSelectedParts] = useState<BodyPart[]>([]);
  const [selectedCardio, setSelectedCardio] = useState<string>('');
  const [showPartModal, setShowPartModal] = useState(false);
  const [showCardioModal, setShowCardioModal] = useState(false);
  const navigate = useNavigate();

  const togglePart = (part: BodyPart) => {
    setSelectedParts((prev) =>
      prev.includes(part) ? prev.filter((p) => p !== part) : [...prev, part]
    );
  };

  const today = new Date();
  const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const dayNames = ta('today.days');
  const dayName = dayNames[today.getDay()] || '';
  const dateDisplay = `${today.getFullYear()}年${String(today.getMonth() + 1).padStart(2, '0')}月${String(today.getDate()).padStart(2, '0')}日 周${dayName}`;

  const canStart = selectedParts.length > 0 || selectedCardio !== '';

  const handleApply = () => {
    if (!canStart) return;
    const appData = getAppData();
    const uniqueParts = [...new Set(selectedParts)];
    const exs = uniqueParts.flatMap((part) => appData.myExercises[part] || []);
    appData.trainingRecords[dateStr] = {
      parts: uniqueParts,
      exercises: exs,
      cardio: selectedCardio || undefined,
      completed: false,
      timestamp: new Date().toISOString(),
    };
    saveAppData(appData);
    navigate('/plan');
  };

  const partLabel = (p: BodyPart) => PART_ITEMS.find((i) => i.part === p)?.label || p;

  return (
    <Layout>
      <div className={styles.scrollArea}>
        <div className={styles.dateRow}>
          <span className={styles.dateDisplay}>{dateDisplay}</span>
        </div>

        {/* Strength section */}
        <div className={styles.sectionBox}>
          <h2 className={styles.sectionTitle}>选择你今天的训练部位</h2>
          {selectedParts.length > 0 && (
            <div className={styles.chipRow}>
              {[...new Set(selectedParts.map((p) => p))].map((part) => (
                <button key={part} className={styles.chip} onClick={() => togglePart(part)}>
                  {partLabel(part)} &times;
                </button>
              ))}
            </div>
          )}
          <button className={styles.addBtn} onClick={() => setShowPartModal(true)}>
            + 添加训练部位
          </button>
        </div>

        {/* Cardio section */}
        <div className={styles.sectionBox}>
          <h2 className={styles.sectionTitle}>选择你今天的有氧运动</h2>
          {selectedCardio && (
            <div className={styles.chipRow}>
              <button className={styles.chip} onClick={() => setSelectedCardio('')}>
                {selectedCardio} &times;
              </button>
            </div>
          )}
          <button className={styles.addBtn} onClick={() => setShowCardioModal(true)}>
            + 添加有氧运动
          </button>
        </div>
      </div>

      {/* Part modal */}
      {showPartModal && (
        <div className={styles.modalOverlay} onClick={() => setShowPartModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>选择训练部位</h3>
            <div className={styles.partGrid}>
              {PART_ITEMS.map(({ part, label }) => {
                const checked = selectedParts.includes(part);
                return (
                  <button
                    key={label}
                    className={`${styles.partItem} ${checked ? styles.partItemActive : ''}`}
                    onClick={() => togglePart(part)}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
            <button className={styles.modalDone} onClick={() => setShowPartModal(false)}>完成</button>
          </div>
        </div>
      )}

      {/* Cardio modal */}
      {showCardioModal && (
        <div className={styles.modalOverlay} onClick={() => setShowCardioModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>选择有氧运动</h3>
            <div className={styles.cardioGrid}>
              {cardioOptions.map((c) => {
                const checked = selectedCardio === c;
                return (
                  <button
                    key={c}
                    className={`${styles.cardioItem} ${checked ? styles.cardioItemActive : ''}`}
                    onClick={() => setSelectedCardio(checked ? '' : c)}
                  >
                    <span className={styles.cardioIcon}>{cardioIcons[c] || null}</span>
                    <span className={styles.cardioLabel}>{c}</span>
                  </button>
                );
              })}
            </div>
            <button className={styles.modalDone} onClick={() => setShowCardioModal(false)}>完成</button>
          </div>
        </div>
      )}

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
