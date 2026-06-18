import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import Layout from '../../components/Layout/Layout';
import { getAppData } from '../../utils/storage';
import styles from './HomePage.module.css';

const TRAINING_GUIDE = {
  title: '训练计划',
  desc: '新手健身指南：三分化与五分化训练详解',
  sections: [
    {
      title: '三分化训练',
      content: '将全身分为三个部位，每次训练一个部位，每周循环两次。适合新手和初中级训练者，频率高、进步快。',
      schedule: '推日（胸+肩+三头）→ 拉日（背+二头）→ 腿日（腿+腹）→ 休息 → 重复',
      sets: '每个动作3-4组，每组8-12次，大重量复合动作可做5组',
    },
    {
      title: '五分化训练',
      content: '将全身分为五个部位，每天专注一个部位，每周循环一次。适合中高级训练者，单次训练量大、刺激深。',
      schedule: '胸 → 背 → 肩 → 手臂 → 腿 → 休息 → 休息',
      sets: '每个动作4-5组，每组6-12次，大肌群可安排5-6个动作',
    },
  ],
  warmup: [
    '训练前进行5-10分钟有氧热身（慢跑、跳绳、动感单车）',
    '每个部位第一个动作做2-3组轻重量热身组，逐渐加重',
    '动态拉伸目标肌群：手臂绕环、腿部摆动、躯干扭转',
    '训练后进行5-10分钟静态拉伸，每个动作保持15-30秒',
  ],
  tips: [
    '新手建议从三分化开始，每周训练3-4天，逐步适应',
    '保证动作质量优先于重量，错误的动作比轻重量更危险',
    '每次训练记录重量和次数，持续渐进超负荷',
    '每天饮水量不低于2升，训练日可适当增加',
    '确保每晚7-8小时睡眠，肌肉在休息时生长',
    '大重量训练（深蹲、硬拉、卧推）建议有人保护或使用保护架',
  ],
};

export default function HomePage() {
  const { t, ta } = useLanguage();
  const data = getAppData();
  const records = data.trainingRecords;
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay());
  let weekCount = 0;
  let lastDate = '';
  for (let i = 0; i < 7; i++) {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    const ds = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    if (records[ds]?.completed) weekCount++;
  }
  const entries = Object.entries(records).sort((a,b) => b[0].localeCompare(a[0]));
  if (entries.length > 0) lastDate = entries[0][0];
  const [activePlan, setActivePlan] = useState<string | null>(null);
  const [showGuide, setShowGuide] = useState(false);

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
    <Layout>
      <div className={styles.snapshot}>
          <div className={styles.snapItem}>
            <span className={styles.snapValue}>{weekCount}<span className={styles.snapUnit}>/7</span></span>
            <span className={styles.snapLabel}>本周训练</span>
          </div>
          {lastDate && (
            <div className={styles.snapItem}>
              <span className={styles.snapValue}>{lastDate.slice(5)}</span>
              <span className={styles.snapLabel}>最近训练</span>
            </div>
          )}
        </div>
        <div className={styles.cards}>
        <div className={`${styles.card} ${styles.guideCard}`} onClick={() => setShowGuide(true)}>
          <h2 className={styles.cardTitle}>{TRAINING_GUIDE.title}</h2>
          <p className={styles.cardDesc}>{TRAINING_GUIDE.desc}</p>
        </div>

        {Object.entries(plans).map(([key, plan]) => (
          <div key={key} className={styles.card} onClick={() => setActivePlan(key)}>
            <h2 className={styles.cardTitle}>{plan.title}</h2>
            <p className={styles.cardDesc}>{plan.desc}</p>
          </div>
        ))}
      </div>

      {/* Plan modal — centered */}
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

      {/* Training guide modal */}
      {showGuide && (
        <div className={styles.modalOverlay} onClick={() => setShowGuide(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h2 className={styles.modalTitle}>{TRAINING_GUIDE.title}</h2>
            <p className={styles.modalText}>{TRAINING_GUIDE.desc}</p>

            {TRAINING_GUIDE.sections.map((s, i) => (
              <div key={i} className={styles.modalSection}>
                <h3 className={styles.modalSectionTitle}>{s.title}</h3>
                <p className={styles.modalText}>{s.content}</p>
                <p className={styles.modalText} style={{ marginTop: 6 }}>
                  训练安排：{s.schedule}
                </p>
                <p className={styles.modalText} style={{ marginTop: 4 }}>
                  组次建议：{s.sets}
                </p>
              </div>
            ))}

            <div className={styles.modalSection}>
              <h3 className={styles.modalSectionTitle}>热身与拉伸</h3>
              <ul className={styles.modalList}>
                {TRAINING_GUIDE.warmup.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>

            <div className={styles.modalSection}>
              <h3 className={styles.modalSectionTitle}>训练注意事项</h3>
              <ul className={styles.modalList}>
                {TRAINING_GUIDE.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>

            <button className={styles.closeBtn} onClick={() => setShowGuide(false)}>关闭</button>
          </div>
        </div>
      )}
    </Layout>
  );
}
