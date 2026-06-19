import { useState, useEffect } from 'react';
import Layout from '../../components/Layout/Layout';
import exercisesData from '../../data/exercises.json';
import { getAppData, saveAppData } from '../../utils/storage';
import { useLanguage } from '../../context/LanguageContext';
import type { BodyPart, Exercise, MyExercises } from '../../types';
import styles from './ExercisesPage.module.css';

const PART_LABELS: Record<BodyPart, string> = {
  chest: '胸部', back: '背部', shoulder: '肩部', leg: '腿部', arm: '手臂', abs: '腹部', core: '核心',
};
const PART_ORDER: BodyPart[] = ['chest', 'back', 'shoulder', 'leg', 'arm', 'abs', 'core'];

export default function ExercisesPage() {
  const { t } = useLanguage();
  const [myExercises, setMyExercises] = useState<MyExercises>(getAppData().myExercises);
  const [detailEx, setDetailEx] = useState<Exercise | null>(null);
  const [showSelectedOnly, setShowSelectedOnly] = useState(true);
  const [openParts, setOpenParts] = useState<Set<BodyPart>>(new Set());
  const [exitingIds, setExitingIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const data = getAppData();
    data.myExercises = myExercises;
    saveAppData(data);
  }, [myExercises]);

  const togglePart = (part: BodyPart) => {
    setOpenParts((prev) => {
      const next = new Set(prev);
      if (next.has(part)) next.delete(part);
      else next.add(part);
      return next;
    });
  };

  const addExercise = (part: BodyPart, name: string) => {
    setExitingIds((prev) => new Set(prev).add(name));
    setTimeout(() => {
      setMyExercises((prev) => {
        const current = [...prev[part]];
        if (!current.includes(name)) current.push(name);
        return { ...prev, [part]: current };
      });
      setExitingIds((prev) => {
        const next = new Set(prev);
        next.delete(name);
        return next;
      });
    }, 250);
  };

  const removeExercise = (part: BodyPart, name: string) => {
    setExitingIds((prev) => new Set(prev).add(name));
    setTimeout(() => {
      setMyExercises((prev) => {
        const current = prev[part].filter((n) => n !== name);
        return { ...prev, [part]: current };
      });
      setExitingIds((prev) => {
        const next = new Set(prev);
        next.delete(name);
        return next;
      });
    }, 250);
  };

  const getExercisesForPart = (part: BodyPart): Exercise[] => {
    const all: Exercise[] = (exercisesData as Record<BodyPart, Exercise[]>)[part] || [];
    return [...all].sort((a, b) => {
      if (a.recommend && !b.recommend) return -1;
      if (!a.recommend && b.recommend) return 1;
      return b.difficulty - a.difficulty;
    });
  };

  const getDisplayExercises = (part: BodyPart): Exercise[] => {
    const exercises = getExercisesForPart(part);
    const selected = myExercises[part];
    if (showSelectedOnly) {
      return exercises.filter((ex) => selected.includes(ex.name));
    }
    return exercises.filter((ex) => !selected.includes(ex.name));
  };

  const totalParts = PART_ORDER.filter((p) => {
    const exs = getDisplayExercises(p);
    return exs.length > 0;
  });
  return (
    <Layout>
      <div className={styles.guideBanner}>
        <p className={styles.guideText}>{t('exercises.guide')}</p>
      </div>

      <div className={styles.toolbar}>
        <button
          className={`${styles.toolBtn} ${showSelectedOnly ? styles.toolBtnActive : ''}`}
          onClick={() => setShowSelectedOnly(true)}
        >
          MY EXERCISES
        </button>
        <button
          className={`${styles.toolBtn} ${!showSelectedOnly ? styles.toolBtnActive : ''}`}
          onClick={() => setShowSelectedOnly(false)}
        >
          ALL
        </button>
      </div>

      {totalParts.length === 0 ? (
        <p className={styles.emptyState}>
          {showSelectedOnly
            ? 'No exercises selected yet. Switch to ALL view to add exercises.'
            : 'No exercises found.'}
        </p>
      ) : (
        <div className={styles.partList}>
          {PART_ORDER.map((part) => {
            const exercises = getDisplayExercises(part);
            if (exercises.length === 0) return null;
            const isOpen = openParts.has(part);
            const count = myExercises[part].length;

            return (
              <div key={part} className={styles.partSection}>
                <button
                  className={styles.partHeader}
                  onClick={() => togglePart(part)}
                >
                  <span className={styles.partName}>
                    {PART_LABELS[part]}
                    {showSelectedOnly && count > 0 && <span className={styles.badge}>{count}</span>}
                  </span>
                  <span className={`${styles.partArrow} ${isOpen ? styles.partArrowOpen : ''}`}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="6 9 12 15 18 9"/></svg>
                  </span>
                </button>
                <div className={`${styles.partExercises} ${isOpen ? styles.partExercisesOpen : ''}`}>
                    {exercises.map((ex) => (
                      <div key={ex.name} className={`${styles.exerciseCard} ${exitingIds.has(ex.name) ? styles.exerciseCardExit : ''}`}>
                        <div style={{ flex: 1, minWidth: 0 }} onClick={() => setDetailEx(ex)}>
                          <div className={styles.exerciseName}>{ex.name}</div>
                          <div className={styles.exerciseDesc}>{ex.description}</div>
                          <div className={styles.exerciseMeta}>
                            <span className={styles.difficultyBars}>
                              {[1, 2, 3, 4, 5].map((lvl) => (
                                <span key={lvl} className={`${styles.bar} ${lvl <= ex.difficulty ? styles.barFilled : ''}`} />
                              ))}
                            </span>
                            {ex.recommend && <span className={`${styles.tag} ${styles.tagRecommend}`}>REC</span>}
                          </div>
                        </div>
                        {showSelectedOnly ? (
                          <button className={styles.deleteBtn} onClick={() => removeExercise(part, ex.name)}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                          </button>
                        ) : (
                          <button className={styles.checkBtn} onClick={() => addExercise(part, ex.name)}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <line x1="12" y1="5" x2="12" y2="19" />
                              <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
              </div>
            );
          })}
        </div>
      )}

      {showSelectedOnly && (
        <button className={styles.fabAdd} onClick={() => setShowSelectedOnly(false)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      )}

      {detailEx && (
        <div className={styles.modalOverlay} onClick={() => setDetailEx(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalName}>{detailEx.name}</div>
            <div className={styles.modalEngName}>{detailEx.englishName}</div>
            <div className={styles.modalMeta}>
              <span className={styles.modalMetaItem}>{detailEx.primaryTarget}</span>
              <span className={styles.modalMetaItem}>难度 {'★'.repeat(detailEx.difficulty)}</span>
            </div>
            <div className={styles.modalSets}>{detailEx.suggestedSets}</div>
            <div className={styles.modalSection}>
              <div className={styles.modalSectionTitle}>动作要领</div>
              <div className={styles.modalText}>{detailEx.instructions}</div>
            </div>
            <div className={styles.modalSection}>
              <div className={styles.modalSectionTitle}>注意事项</div>
              <div className={styles.modalText}>{detailEx.precautions}</div>
            </div>
            <button className={styles.modalCloseBtn} onClick={() => setDetailEx(null)}>关闭</button>
          </div>
        </div>
      )}
    </Layout>
  );
}
