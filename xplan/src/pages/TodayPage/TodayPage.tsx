import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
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

const cardioIcons: Record<string, React.ReactNode> = {
  '跑步机爬坡': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 20l8-14 3 4 5-8"/><circle cx="12" cy="6" r="2"/></svg>,
  '划船机': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 8h16"/><path d="M4 16h16"/><path d="M8 8v8"/><path d="M16 8v8"/><line x1="12" y1="6" x2="12" y2="18"/></svg>,
  '动感单车': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="3"/><path d="M9 11v8"/><path d="M15 11v8"/><line x1="7" y1="20" x2="17" y2="20"/></svg>,
  '椭圆机': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><ellipse cx="12" cy="12" rx="8" ry="6"/><line x1="4" y1="12" x2="6" y2="8"/><line x1="20" y1="12" x2="18" y2="8"/></svg>,
  '游泳': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 12c2-2 6-2 8 0s6 2 8 0"/><path d="M5 16c2-2 6-2 8 0s6 2 8 0"/><path d="M5 8c2-2 6-2 8 0s6 2 8 0"/></svg>,
  '快走': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="5" r="2"/><path d="M10 12l-2-2-3 3"/><path d="M14 10l2-4 4 2"/></svg>,
  '空气自行车': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="7" cy="17" r="3"/><circle cx="17" cy="17" r="3"/><path d="M12 7v5"/></svg>,
  '爬楼机': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 20h16"/><path d="M6 20V14h3v-4h3V4h3"/></svg>,
  '战绳': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 4c0 0 6 2 6 8s6 8 6 8"/><path d="M18 4c0 0-6 2-6 8s-6 8-6 8"/></svg>,
  '登山跑': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="20" r="2"/><line x1="8" y1="14" x2="12" y2="20"/><line x1="16" y1="14" x2="12" y2="20"/><path d="M8 8l2-2 4 2 2-4"/></svg>,
  '健身操': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16"/><path d="M4 10h16"/><path d="M4 16h16"/><line x1="8" y1="10" x2="8" y2="16"/><line x1="16" y1="10" x2="16" y2="16"/></svg>,
  '跑步机跑步': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="5" r="2"/><path d="M10 12l-2-2-3 3"/><path d="M14 10l2-4 4 2"/><path d="M12 14l-1 4"/></svg>,
  '跳绳': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="4" r="2"/><path d="M12 6v14"/><path d="M5 10c0 0 3-2 7 0s7 0 7 0"/><path d="M5 16c0 0 3-2 7 0s7 0 7 0"/></svg>,
  'HIIT冲刺跑': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="3 18 7 10 10 16 14 6 17 12 21 8"/></svg>,
  '波比跳': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="6" r="2"/><path d="M12 8v4"/><path d="M8 20l4-8 4 8"/><line x1="12" y1="16" x2="12" y2="20"/></svg>,
};

export default function TodayPage() {
  const { t } = useLanguage();
  const today = new Date();
  const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    try {
      const cached = JSON.parse(localStorage.getItem('xplan_today_cache') || '{}');
      if (cached.date === dateStr) return cached.ids || [];
    } catch { }
    return [];
  });
  const [selectedCardio, setSelectedCardio] = useState<string>(() => {
    try {
      const cached = JSON.parse(localStorage.getItem('xplan_today_cache') || '{}');
      if (cached.date === dateStr) return cached.cardio || '';
    } catch { }
    return '';
  });
  const [showPartModal, setShowPartModal] = useState(false);
  const [showCardioModal, setShowCardioModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const cache = { ids: selectedIds, cardio: selectedCardio, date: dateStr };
    localStorage.setItem('xplan_today_cache', JSON.stringify(cache));
  }, [selectedIds, selectedCardio, dateStr]);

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

  const getTips = (): string[] => {
    const tips: string[] = [];
    const partSet = new Set(selectedIds.map((id) => PART_OPTIONS.find((p) => p.id === id)?.part).filter(Boolean) as BodyPart[]);
    const partCount = partSet.size;

    if (partCount === 0 && selectedCardio) {
      tips.push('今天是纯有氧日，保持心率在最大心率的60-80%，燃脂效果最佳');
      return tips;
    }

    if (partSet.has('chest') && partSet.has('shoulder')) {
      tips.push('胸+肩组合属于经典三分化推日，建议先练胸再练肩');
    }
    if (partSet.has('back') && partSet.has('arm')) {
      tips.push('背+手臂属于三分化拉日，注意引体向上和划船的次序');
    }
    if (partSet.has('chest') && partSet.has('arm')) {
      tips.push('胸+手臂组合，建议先做大重量卧推，手臂训练放后面');
    }
    if (partSet.has('leg') && partSet.has('abs')) {
      tips.push('腿+腹组合，深蹲等复合动作已经充分刺激核心');
    }

    if (selectedCardio && partCount > 0) {
      tips.push('建议先做力量训练再做有氧，力量训练时糖原充足力量更好');
    }

    if (partCount >= 4) {
      tips.push('今天训练部位较多，注意控制总时长在90分钟以内，避免过度训练');
    }
    if (partCount >= 3 && selectedCardio) {
      tips.push('力量+有氧的训练量较大，训练后及时补充蛋白质和碳水');
    }
    if (!selectedCardio && partCount >= 3) {
      tips.push('可以考虑每周加入1-2次有氧训练，有助于心肺功能和恢复');
    }

    if (partCount === 1 && partSet.has('leg')) {
      tips.push('练腿日是最辛苦的一天，充分热身，组间休息可延长至2-3分钟');
    }
    if (partCount === 1 && partSet.has('core')) {
      tips.push('核心训练建议放在训练末尾，保持每组动作质量优先');
    }

    if (selectedCardio && !partCount) {
      const tier = (cardioOptions as Record<string, string[]>).S?.includes(selectedCardio) ? 'S' : '';
      if (tier === 'S') tips.push(`${selectedCardio} 是 S 级有氧运动，燃脂效率最高`);
    }

    return tips;
  };

  const tips = getTips();

  const handleApply = () => {
    if (!canStart) return;
    const d = getAppData();
    const parts = allPartsHaveExercises
      ? [...new Set(selectedIds.map((id) => PART_OPTIONS.find((p) => p.id === id)?.part).filter(Boolean) as BodyPart[])]
      : [];
    const exs = parts.flatMap((part) => d.myExercises[part] || []);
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

        {tips.length > 0 && (
          <div className={styles.tipBox}>
            {tips.map((tip, i) => (
              <div key={i} className={styles.tipItem}>{tip}</div>
            ))}
          </div>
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
                <div key={tier}>
                  <div className={styles.cardioTier}>{tier} 级</div>
                  {items.map((c) => {
                    const checked = selectedCardio === c;
                    return (
                      <button
                        key={c}
                        className={`${styles.cardioItem} ${checked ? styles.cardioItemActive : ''}`}
                        onClick={() => setSelectedCardio(checked ? '' : c)}
                      >
                        <span className={styles.cardioIcon}>{cardioIcons[c] || null}</span>
                        <span className={styles.cardioLabel}>{c}</span>
                        {checked && <span style={{ fontSize: '14px', marginLeft: 'auto' }}>&#10003;</span>}
                      </button>
                    );
                  })}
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
