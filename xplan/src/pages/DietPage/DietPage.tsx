import { useState, type FormEvent } from 'react';
import Layout from '../../components/Layout/Layout';
import { calculateDiet, type DietResult } from '../../utils/dietCalculator';
import styles from './DietPage.module.css';

type PlanType = 'muscle' | 'fatLoss' | 'weightLoss' | 'maintain';

const PLAN_LABELS: Record<PlanType, string> = {
  muscle: 'MUSCLE GAIN',
  fatLoss: 'FAT LOSS',
  weightLoss: 'WEIGHT LOSS',
  maintain: 'MAINTAIN',
};

export default function DietPage() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState<DietResult | null>(null);
  const [activePlan, setActivePlan] = useState<PlanType>('muscle');

  const handleCalc = (e: FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (!w || !h || w <= 0 || h <= 0) return;
    setResult(calculateDiet(w, h));
  };

  const plan = result?.plans[activePlan];

  return (
    <Layout title="DIET">
      <form className={styles.form} onSubmit={handleCalc}>
        <div className={styles.formRow}>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>WEIGHT (KG)</label>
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
            <label className={styles.inputLabel}>HEIGHT (CM)</label>
            <input
              className={styles.input}
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="175"
            />
          </div>
        </div>
        <button className={styles.calcBtn} type="submit">CALCULATE</button>
      </form>

      {result && (
        <>
          <div className={styles.resultCard}>
            <div className={styles.bmiRow}>
              <span className={styles.bmiLabel}>BMI</span>
              <span className={styles.bmiValue}>{result.bmi}</span>
            </div>
            <span className={styles.maintainCal}>
              STATUS: {result.bmiLabel} | MAINTAIN: {result.maintainCalories} KCAL/DAY
            </span>
          </div>

          <div className={styles.planTabs}>
            {(Object.keys(PLAN_LABELS) as PlanType[]).map((key) => (
              <button
                key={key}
                className={`${styles.planTab} ${activePlan === key ? styles.planTabActive : ''}`}
                onClick={() => setActivePlan(key)}
              >
                {PLAN_LABELS[key]}
              </button>
            ))}
          </div>

          {plan && (
            <div className={styles.planContent}>
              <div className={styles.macroRow}>
                <div className={styles.macroItem}>
                  <span className={styles.macroValue}>{plan.calories}</span>
                  <span className={styles.macroUnit}>KCAL</span>
                  <div className={styles.macroLabel}>CALORIES</div>
                </div>
                <div className={styles.macroItem}>
                  <span className={styles.macroValue}>{plan.protein}</span>
                  <span className={styles.macroUnit}>g</span>
                  <div className={styles.macroLabel}>PROTEIN</div>
                </div>
                <div className={styles.macroItem}>
                  <span className={styles.macroValue}>{plan.carbs}</span>
                  <span className={styles.macroUnit}>g</span>
                  <div className={styles.macroLabel}>CARBS</div>
                </div>
                <div className={styles.macroItem}>
                  <span className={styles.macroValue}>{plan.fat}</span>
                  <span className={styles.macroUnit}>g</span>
                  <div className={styles.macroLabel}>FAT</div>
                </div>
              </div>
              <p className={styles.planDesc}>{plan.description}</p>
            </div>
          )}
        </>
      )}
    </Layout>
  );
}
