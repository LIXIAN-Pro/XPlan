import { useState, type FormEvent } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import Layout from '../../components/Layout/Layout';
import { calculateDiet, type DietResult } from '../../utils/dietCalculator';
import styles from './DietPage.module.css';

type PlanType = 'muscle' | 'fatLoss' | 'weightLoss' | 'maintain';

export default function DietPage() {
  const { t } = useLanguage();
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState<DietResult | null>(null);
  const [activePlan, setActivePlan] = useState<PlanType>('muscle');

  const PLAN_TYPES: PlanType[] = ['muscle', 'fatLoss', 'weightLoss', 'maintain'];

  const handleCalc = (e: FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (!w || !h || w <= 0 || h <= 0) return;
    setResult(calculateDiet(w, h));
  };

  const plan = result?.plans[activePlan];

  const getBmiLabel = (label: string): string => {
    const keyMap: Record<string, string> = {
      '偏瘦': 'underweight', '正常': 'normal', '偏胖': 'overweight', '肥胖': 'obese',
      'Underweight': 'underweight', 'Normal': 'normal', 'Overweight': 'overweight', 'Obese': 'obese',
      痩せ気味: 'underweight', '標準': 'normal', '太り気味': 'overweight', '肥満': 'obese',
      저체중: 'underweight', 정상: 'normal', 과체중: 'overweight', 비만: 'obese',
    };
    return t(`diet.bmiLabels.${keyMap[label] || 'normal'}`);
  };

  return (
    <Layout title={t('diet.title')}>
      <form className={styles.form} onSubmit={handleCalc}>
        <div className={styles.formRow}>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>{t('diet.weight')}</label>
            <input
              className={styles.input}
              type="number"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="70"
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>{t('diet.height')}</label>
            <input
              className={styles.input}
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="175"
            />
          </div>
        </div>
        <button className={styles.calcBtn} type="submit">{t('diet.calc')}</button>
      </form>

      {result && (
        <>
          <div className={styles.resultCard}>
            <div className={styles.bmiRow}>
              <span className={styles.bmiLabel}>{t('diet.bmi')}</span>
              <span className={styles.bmiValue}>{result.bmi}</span>
            </div>
            <span className={styles.maintainCal}>
              {t('diet.status')}: {getBmiLabel(result.bmiLabel)} | {t('diet.maintain')}: {result.maintainCalories} {t('diet.unit')}
            </span>
          </div>

          <div className={styles.planTabs}>
            {PLAN_TYPES.map((key) => (
              <button
                key={key}
                className={`${styles.planTab} ${activePlan === key ? styles.planTabActive : ''}`}
                onClick={() => setActivePlan(key)}
              >
                {t(`diet.tabs.${key}`)}
              </button>
            ))}
          </div>

          {plan && (
            <div className={styles.planContent}>
              <div className={styles.macroRow}>
                <div className={styles.macroItem}>
                  <span className={styles.macroValue}>{plan.calories}</span>
                  <span className={styles.macroUnit}>KCAL</span>
                  <div className={styles.macroLabel}>{t('diet.calories')}</div>
                </div>
                <div className={styles.macroItem}>
                  <span className={styles.macroValue}>{plan.protein}</span>
                  <span className={styles.macroUnit}>g</span>
                  <div className={styles.macroLabel}>{t('diet.protein')}</div>
                </div>
                <div className={styles.macroItem}>
                  <span className={styles.macroValue}>{plan.carbs}</span>
                  <span className={styles.macroUnit}>g</span>
                  <div className={styles.macroLabel}>{t('diet.carbs')}</div>
                </div>
                <div className={styles.macroItem}>
                  <span className={styles.macroValue}>{plan.fat}</span>
                  <span className={styles.macroUnit}>g</span>
                  <div className={styles.macroLabel}>{t('diet.fat')}</div>
                </div>
              </div>
              <p className={styles.planDesc}>{t(`diet.descriptions.${activePlan}`)}</p>
            </div>
          )}
        </>
      )}
    </Layout>
  );
}
