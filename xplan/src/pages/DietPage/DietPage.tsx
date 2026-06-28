import { useState, useEffect, type FormEvent } from 'react';
import { useLanguage } from '../../context/useLanguage';
import Layout from '../../components/Layout/Layout';
import { calculateDiet, type DietResult } from '../../utils/dietCalculator';
import styles from './DietPage.module.css';

type PlanType = 'muscle' | 'fatLoss' | 'weightLoss' | 'maintain';

const CACHE_KEY = 'xplan_diet_form';

function loadCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    return {};
  }
  return {};
}

export default function DietPage() {
  const { t } = useLanguage();
  const cache = loadCache();
  const [weight, setWeight] = useState(cache.weight || '');
  const [height, setHeight] = useState(cache.height || '');
  const [age, setAge] = useState(cache.age || '25');
  const [gender, setGender] = useState<'male' | 'female'>(cache.gender || 'male');
  const [activity, setActivity] = useState<'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'>(cache.activity || 'moderate');
  const [result, setResult] = useState<DietResult | null>(null);
  const [activePlan, setActivePlan] = useState<PlanType>(cache.activePlan || 'muscle');
  const [error, setError] = useState('');

  useEffect(() => {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ weight, height, age, gender, activity, activePlan }));
  }, [weight, height, age, gender, activity, activePlan]);

  // Auto-calculate on mount if weight and height are cached
  useEffect(() => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (w > 0 && h > 0) {
      setResult(calculateDiet(w, h, parseInt(age) || 25, gender, activity));
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const PLAN_TYPES: PlanType[] = ['muscle', 'fatLoss', 'weightLoss', 'maintain'];

  const handleCalc = (e: FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (!w || !h || w <= 0 || h <= 0) {
      setError('请输入有效的身高和体重');
      return;
    }
    setError('');
    setResult(calculateDiet(w, h, parseInt(age) || 25, gender, activity));
  };

  const plan = result?.plans[activePlan];
  const bmiKey = result?.bmiKey;
  const bmiLabel = bmiKey ? t(`diet.bmiLabels.${bmiKey}`) : '';

  return (
    <Layout>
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

        <div className={styles.formRow}>
          <div className={styles.inputGroup} style={{ flex: 0.4 }}>
            <label className={styles.inputLabel}>年龄</label>
            <input
              className={styles.input}
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="25"
            />
          </div>
          <div className={styles.inputGroup} style={{ flex: 0.6 }}>
            <label className={styles.inputLabel}>性别</label>
            <div className={styles.genderRow}>
              <button
                type="button"
                className={`${styles.genderBtn} ${gender === 'male' ? styles.genderBtnActive : ''}`}
                onClick={() => setGender('male')}
              >
                男
              </button>
              <button
                type="button"
                className={`${styles.genderBtn} ${gender === 'female' ? styles.genderBtnActive : ''}`}
                onClick={() => setGender('female')}
              >
                女
              </button>
            </div>
          </div>
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.inputLabel}>活动量</label>
          <div className={styles.activityRow}>
            {[
              { key: 'sedentary', label: '久坐' },
              { key: 'light', label: '轻度' },
              { key: 'moderate', label: '中等' },
              { key: 'active', label: '活跃' },
              { key: 'very_active', label: '高强度' },
            ].map(({ key, label }) => (
              <button
                key={key}
                type="button"
                className={`${styles.chip} ${activity === key ? styles.chipActive : ''}`}
                onClick={() => setActivity(key as typeof activity)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <button className={styles.calcBtn} type="submit">{t('diet.calc')}</button>
        {error && <p className={styles.errorMsg}>{error}</p>}
      </form>

      <div className={styles.resultCard}>
        <div className={styles.bmiRow}>
          <span className={styles.bmiLabel}>{t('diet.bmi')}</span>
          <span className={styles.bmiValue}>{result ? result.bmi : '--'}</span>
        </div>
        <span className={styles.maintainCal}>
          {t('diet.status')}: {result ? bmiLabel : '--'} | {t('diet.maintain')}: {result ? result.maintainCalories : '--'} {t('diet.unit')}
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

      <div className={styles.planContent} key={activePlan}>
        <div className={styles.macroRow}>
          <div className={styles.macroItem}>
            <span className={styles.macroValue}>{plan ? plan.calories : '--'}</span>
            <span className={styles.macroUnit}>千卡</span>
            <div className={styles.macroLabel}>{t('diet.calories')}</div>
          </div>
          <div className={styles.macroItem}>
            <span className={styles.macroValue}>{plan ? plan.protein : '--'}</span>
            <span className={styles.macroUnit}>g</span>
            <div className={styles.macroLabel}>{t('diet.protein')}</div>
          </div>
          <div className={styles.macroItem}>
            <span className={styles.macroValue}>{plan ? plan.carbs : '--'}</span>
            <span className={styles.macroUnit}>g</span>
            <div className={styles.macroLabel}>{t('diet.carbs')}</div>
          </div>
          <div className={styles.macroItem}>
            <span className={styles.macroValue}>{plan ? plan.fat : '--'}</span>
            <span className={styles.macroUnit}>g</span>
            <div className={styles.macroLabel}>{t('diet.fat')}</div>
          </div>
        </div>
        {plan && <p className={styles.planDesc}>{t(`diet.descriptions.${activePlan}`)}</p>}
      </div>
    </Layout>
  );
}
