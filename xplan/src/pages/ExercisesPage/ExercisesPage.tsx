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
  const [activePart, setActivePart] = useState<BodyPart>('chest');
  const [myExercises, setMyExercises] = useState<MyExercises>(getAppData().myExercises);
  const [detailEx, setDetailEx] = useState<Exercise | null>(null);
  const [showSelectedOnly, setShowSelectedOnly] = useState(false);
  const [partOpen, setPartOpen] = useState(false);

  useEffect(() => {
    const data = getAppData();
    data.myExercises = myExercises;
    saveAppData(data);
  }, [myExercises]);

  const allExercises: Exercise[] = (exercisesData as Record<BodyPart, Exercise[]>)[activePart] || [];
  const selectedNames = myExercises[activePart];

  const sortedExercises: Exercise[] = [...allExercises].sort((a, b) => {
    // Recommended first
    if (a.recommend && !b.recommend) return -1;
    if (!a.recommend && b.recommend) return 1;
    // Then by difficulty (higher first)
    return b.difficulty - a.difficulty;
  });

  const displayedExercises = showSelectedOnly
    ? sortedExercises.filter((ex) => selectedNames.includes(ex.name))
    : sortedExercises.filter((ex) => !selectedNames.includes(ex.name));

  const addExercise = (name: string) => {
    setMyExercises((prev) => {
      const current = [...prev[activePart]];
      if (!current.includes(name)) {
        current.push(name);
      }
      return { ...prev, [activePart]: current };
    });
  };

  const removeExercise = (name: string) => {
    setMyExercises((prev) => {
      const current = prev[activePart].filter((n) => n !== name);
      return { ...prev, [activePart]: current };
    });
  };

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
          MY EXERCISES ({selectedNames.length})
        </button>
        <button
          className={`${styles.toolBtn} ${!showSelectedOnly ? styles.toolBtnActive : ''}`}
          onClick={() => setShowSelectedOnly(false)}
        >
          ALL
        </button>
      </div>

      <div className={styles.partDropdown}>
        <button className={styles.partDropdownBtn} onClick={() => setPartOpen(!partOpen)}>
          <span>{PART_LABELS[activePart]}</span>
          <span className={styles.partDropdownArrow}>{partOpen ? '^' : 'v'}</span>
        </button>
        {partOpen && (
          <div className={styles.partDropdownMenu}>
            {PART_ORDER.map((part) => {
              const count = myExercises[part].length;
              return (
                <button
                  key={part}
                  className={`${styles.partDropdownItem} ${activePart === part ? styles.partDropdownItemActive : ''}`}
                  onClick={() => { setActivePart(part); setPartOpen(false); }}
                >
                  <span>{PART_LABELS[part]}</span>
                  {count > 0 && <span className={styles.badge}>{count}</span>}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {displayedExercises.length === 0 ? (
        <p className={styles.emptyState}>
          {showSelectedOnly
            ? 'No exercises selected yet. Switch to ALL view to add exercises.'
            : 'No exercises found.'}
        </p>
      ) : (
        <>
          <div className={styles.exerciseList}>
          {displayedExercises.map((ex) => {
            const isSelected = selectedNames.includes(ex.name);
            return (
              <div
                key={ex.name}
                className={`${styles.exerciseCard} ${isSelected ? styles.exerciseCardSelected : ''}`}
              >
                <div style={{ flex: 1, minWidth: 0 }} onClick={() => setDetailEx(ex)}>
                  <div className={styles.exerciseName}>{ex.name}</div>
                  <div className={styles.exerciseDesc}>{ex.description}</div>
                  <div className={styles.exerciseMeta}>
                    <span className={styles.difficultyBars}>
                      {[1,2,3,4,5].map((lvl) => (
                        <span key={lvl} className={`${styles.bar} ${lvl <= ex.difficulty ? styles.barFilled : ''}`} />
                      ))}
                    </span>
                    {ex.recommend && <span className={`${styles.tag} ${styles.tagRecommend}`}>REC</span>}
                  </div>
                </div>
                {showSelectedOnly ? (
                  <button className={styles.deleteBtn} onClick={() => removeExercise(ex.name)}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                ) : (
                  <button className={styles.checkBtn} onClick={() => addExercise(ex.name)}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {showSelectedOnly && displayedExercises.length > 0 && (
          <button className={styles.fabAdd} onClick={() => setShowSelectedOnly(false)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        )}
        </>
      )}

      {detailEx && (
        <div className={styles.modalOverlay} onClick={() => setDetailEx(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalName}>{detailEx.name}</div>
            <div className={styles.modalDesc}>{detailEx.description}</div>

            <div className={styles.modalSection}>
              <div className={styles.modalSectionTitle}>INSTRUCTIONS</div>
              <div className={styles.modalText}>{detailEx.instructions}</div>
            </div>

            <div className={styles.modalSection}>
              <div className={styles.modalSectionTitle}>PRECAUTIONS</div>
              <div className={styles.modalText}>{detailEx.precautions}</div>
            </div>

            <div className={styles.modalSection}>
              <div className={styles.modalSectionTitle}>DETAILS</div>
              <div className={styles.modalText}>
                Difficulty: {'*'.repeat(detailEx.difficulty)} ({detailEx.difficulty}/5){'\n'}
                Recommended: {detailEx.recommend ? 'Yes' : 'No'}
              </div>
            </div>

            <button className={styles.modalCloseBtn} onClick={() => setDetailEx(null)}>
              CLOSE
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}
