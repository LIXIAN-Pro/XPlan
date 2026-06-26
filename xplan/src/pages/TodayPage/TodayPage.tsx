import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/useLanguage';
import Layout from '../../components/Layout/Layout';
import cardioOptions from '../../data/cardio.json';
import { getAppData, saveAppData } from '../../utils/storage';
import type { BodyPart } from '../../types';
import styles from './TodayPage.module.css';

interface PartOption {
  id: string;
  part: BodyPart;
  label: string;
}

const PART_OPTIONS: PartOption[] = [
  { id: 'chest', part: 'chest', label: '胸部' },
  { id: 'back', part: 'back', label: '背部' },
  { id: 'shoulder', part: 'shoulder', label: '肩部' },
  { id: 'arm', part: 'arm', label: '手臂' },
  { id: 'abs', part: 'abs', label: '腹部' },
  { id: 'core', part: 'core', label: '核心' },
  { id: 'leg', part: 'leg', label: '腿部' },
];

function getSplitLabel(ids: string[]): string {
  const parts = ids.map((id) => PART_OPTIONS.find((p) => p.id === id)?.part).filter(Boolean) as string[];
  const unique = [...new Set(parts)];
  const s = new Set(unique);

  if (unique.length === 1) {
    const m = unique[0];
    if (m === 'chest') return '五分化训练';
    if (m === 'back') return '五分化训练';
    if (m === 'shoulder') return '五分化训练';
    if (m === 'leg') return '五分化训练';
    if (m === 'arm') return '五分化训练';
    if (m === 'core') return '核心专项训练';
  }

  if (s.size === 2) {
    if (s.has('chest') && s.has('shoulder')) return '三分化训练';
    if (s.has('back') && s.has('arm')) return '三分化训练';
    if (s.has('leg') && s.has('abs')) return '三分化训练';
    if (s.has('chest') && s.has('arm')) return '三分化训练';
  }

  return '';
}


export default function TodayPage() {
  const { t } = useLanguage();
  const today = new Date();
  const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    try {
      const cached = JSON.parse(localStorage.getItem('xplan_today_cache') || '{}');
      if (cached.date === dateStr) return cached.ids || [];
    } catch {
      return [];
    }
    return [];
  });
  const [selectedCardio, setSelectedCardio] = useState<string>(() => {
    try {
      const cached = JSON.parse(localStorage.getItem('xplan_today_cache') || '{}');
      if (cached.date === dateStr) return cached.cardio || '';
    } catch {
      return '';
    }
    return '';
  });
  const [showPartModal, setShowPartModal] = useState(false);
  const [showCardioModal, setShowCardioModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const cache = { ids: selectedIds, cardio: selectedCardio, date: dateStr };
    localStorage.setItem('xplan_today_cache', JSON.stringify(cache));
  }, [selectedIds, selectedCardio, dateStr]);

  // Check if today has active training
  const d = getAppData();
  const activeRecord = d.trainingRecords[dateStr];
  const hasActiveTraining = activeRecord && !activeRecord.completed;

  const togglePart = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  const dateDisplay = `${dateStr} 周${weekDays[today.getDay()]}`;

  const splitLabel = getSplitLabel(selectedIds);

  const appData = getAppData();
  const allPartsHaveExercises = useMemo(() => {
    if (selectedIds.length === 0) return false;
    return selectedIds.every((id) => {
      const opt = PART_OPTIONS.find((p) => p.id === id);
      if (!opt) return false;
      const exs = appData.myExercises[opt.part] || [];
      return exs.length > 0;
    });
  }, [selectedIds, appData.myExercises]);

  // Can start: strength requires all parts have exercises; cardio-only allowed
  const hasStrength = selectedIds.length > 0;
  const canStart = hasStrength ? allPartsHaveExercises : selectedCardio !== '';

  const handleApply = () => {
    if (!canStart) return;
    const d = getAppData();
    const parts = allPartsHaveExercises
      ? [...new Set(selectedIds.map((id) => PART_OPTIONS.find((p) => p.id === id)?.part).filter(Boolean) as BodyPart[])]
      : [];
    const exs = parts.flatMap((part) => d.myExercises[part] || []);
    // Clear plan cache when restarting
    localStorage.removeItem('xplan_check_cache');
    d.trainingRecords[dateStr] = {
      parts,
      exercises: exs,
      cardio: selectedCardio || undefined,
      completed: false,
      timestamp: new Date().toISOString(),
    };
    saveAppData(d);
    if (hasStrength && allPartsHaveExercises) {
      navigate('/plan');
    } else {
      navigate('/cardio-timer');
    }
  };

  const selectedLabels = selectedIds.map((id) => PART_OPTIONS.find((p) => p.id === id)?.label || id);

  return (
    <Layout>
      <div className={styles.scrollArea}>
        <div className={styles.dateRow}>
          <span className={styles.dateDisplay}>{dateDisplay}</span>
          {splitLabel && <span className={styles.splitTag}>{splitLabel}</span>}
        </div>

        {hasActiveTraining && (
          <button className={styles.resumeBtn} onClick={() => {
            if (activeRecord.exercises.length > 0) navigate('/plan');
            else navigate('/cardio-timer');
          }}>
            继续今天的训练 &rarr;
          </button>
        )}

        {/* Strength section */}
        <div className={styles.sectionBox}>
          <h2 className={styles.sectionTitle}>选择你今天的训练部位</h2>
          {selectedLabels.length > 0 && (
            <div className={styles.chipRow}>
              {selectedLabels.map((label) => (
                <button
                  key={label}
                  className={styles.chip}
                  onClick={() => {
                    const opt = PART_OPTIONS.find((p) => p.label === label);
                    if (opt) togglePart(opt.id);
                  }}
                >
                  <span>{label}</span>
                  <span>&times;</span>
                </button>
              ))}
            </div>
          )}
          {selectedIds.length > 0 && !allPartsHaveExercises && (
            <p className={styles.warningMsg}>部分训练部位尚未选择动作，请前往训练动作页面添加</p>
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
                <span>{selectedCardio}</span>
                <span>&times;</span>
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
              {PART_OPTIONS.map(({ id, label }) => {
                const checked = selectedIds.includes(id);
                return (
                  <button
                    key={id}
                    className={`${styles.partItem} ${checked ? styles.partItemActive : ''}`}
                    onClick={() => togglePart(id)}
                  >
                    <span>{label}</span>
                    {checked && <span style={{ fontSize: '14px' }}>&#10003;</span>}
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
              {(Object.entries(cardioOptions) as [string, string[]][]).map(([tier, items]) => (
                <div key={tier} className={styles.cardioTierGroup}>
                  <div className={styles.cardioTier}>{tier} 级</div>
                  <div className={styles.cardioTierItems}>
                    {items.map((c) => {
                      const checked = selectedCardio === c;
                      return (
                        <button
                          key={c}
                          className={`${styles.cardioChip} ${checked ? styles.cardioChipActive : ''}`}
                          onClick={() => setSelectedCardio(checked ? '' : c)}
                        >
                          {c}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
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
          {canStart ? t('today.start') : '今日计划'}
        </button>
      </div>
    </Layout>
  );
}
