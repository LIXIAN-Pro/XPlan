import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import Layout from '../../components/Layout/Layout';
import styles from './HomePage.module.css';

export default function HomePage() {
  const { t, ta } = useLanguage();
  const [activePlan, setActivePlan] = useState<string | null>(null);

  const plans: Record<string, { title: string; desc: string; frequency: string; tips: string[] }> = {
    muscle: {
      title: t('home.muscle.title'),
      desc: t('home.muscle.desc'),
      frequency: t('home.muscle.frequency'),
      tips: ta('home.muscle.tips'),
    },
    fatLoss: {
      title: t('home.fatLoss.title'),
      desc: t('home.fatLoss.desc'),
      frequency: t('home.fatLoss.frequency'),
      tips: ta('home.fatLoss.tips'),
    },
    weightLoss: {
      title: t('home.weightLoss.title'),
      desc: t('home.weightLoss.desc'),
      frequency: t('home.weightLoss.frequency'),
      tips: ta('home.weightLoss.tips'),
    },
  };

  return (
    <Layout title={t('home.title')}>
      <div className={styles.cards}>
        {Object.entries(plans).map(([key, plan]) => (
          <div key={key} className={styles.card} onClick={() => setActivePlan(key)}>
            <h2 className={styles.cardTitle}>{plan.title}</h2>
            <p className={styles.cardDesc}>{plan.desc}</p>
          </div>
        ))}
      </div>

      {activePlan && (
        <div className={styles.modalOverlay} onClick={() => setActivePlan(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h2 className={styles.modalTitle}>{plans[activePlan].title}</h2>
            <p className={styles.modalText}>{plans[activePlan].desc}</p>

            <div className={styles.modalSection}>
              <h3 className={styles.modalSectionTitle}>{t('home.modalTrainingFreq')}</h3>
              <p className={styles.modalText}>{plans[activePlan].frequency}</p>
            </div>

            <div className={styles.modalSection}>
              <h3 className={styles.modalSectionTitle}>{t('home.modalTrainingTips')}</h3>
              <ul className={styles.modalList}>
                {plans[activePlan].tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>

            <button className={styles.closeBtn} onClick={() => setActivePlan(null)}>
              {t('home.modalClose')}
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}
