import { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import Layout from '../../components/Layout/Layout';
import exercisesData from '../../data/exercises.json';
import { getAppData, saveAppData } from '../../utils/storage';
import type { BodyPart, Exercise, MyExercises } from '../../types';
import styles from './ExercisesPage.module.css';

const PART_ORDER: BodyPart[] = ['chest', 'back', 'shoulder', 'leg', 'arm', 'abs', 'core'];

export default function ExercisesPage() {
  const { t } = useLanguage();
  const [activePart, setActivePart] = useState<BodyPart>('chest');
  const [myExercises, setMyExercises] = useState<MyExercises>(getAppData().myExercises);

  useEffect(() => {
    const data = getAppData();
    data.myExercises = myExercises;
    saveAppData(data);
  }, [myExercises]);

  const exercises: Exercise[] = (exercisesData as Record<BodyPart, Exercise[]>)[activePart] || [];

  const toggleExercise = (name: string) => {
    setMyExercises((prev) => {
      const current = prev[activePart];
      if (current.includes(name)) return { ...prev, [activePart]: current.filter((n) => n !== name) };
      return { ...prev, [activePart]: [...current, name] };
    });
  };

  const getPartLabel = (part: BodyPart): string => {
    return t(`exercises.parts.${part}`);
  };

  return (
    <Layout title={t('exercises.title')}>
      <div className={styles.guideBanner}>
        <p className={styles.guideText}>{t('exercises.guide')}</p>
      </div>
      <div className={styles.partTabs}>
        {PART_ORDER.map((part) => {
          const count = myExercises[part].length;
          return (
            <button key={part} className={`${styles.partTab} ${activePart === part ? styles.partTabActive : ''}`} onClick={() => setActivePart(part)}>
              {getPartLabel(part)}{count > 0 && <span className={styles.badge}>{count}</span>}
            </button>
          );
        })}
      </div>
      <div className={styles.exerciseList}>
        {exercises.map((ex) => {
          const isSelected = myExercises[activePart].includes(ex.name);
          return (
            <div key={ex.name} className={`${styles.exerciseCard} ${isSelected ? styles.exerciseCardSelected : ''}`}>
              <div className={styles.exerciseInfo}>
                <div className={styles.exerciseName}>{ex.name}</div>
                <div className={styles.exerciseDesc}>{ex.description}</div>
                <div className={styles.exerciseMeta}>
                  <span className={styles.tag}>{t('exercises.difficulty')} {'*'.repeat(ex.difficulty)}</span>
                  {ex.recommend && <span className={`${styles.tag} ${styles.tagRecommend}`}>{t('exercises.recommended')}</span>}
                </div>
              </div>
              <button className={`${styles.checkBtn} ${isSelected ? styles.checkBtnSelected : ''}`} onClick={() => toggleExercise(ex.name)}>
                <span className={isSelected ? styles.checkIconSelected : styles.checkIcon}>{isSelected ? 'X' : '+'}</span>
              </button>
            </div>
          );
        })}
      </div>
    </Layout>
  );
}
