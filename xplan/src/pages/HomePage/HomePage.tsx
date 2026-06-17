import { useState } from 'react';
import Layout from '../../components/Layout/Layout';
import styles from './HomePage.module.css';

interface PlanInfo {
  title: string;
  subtitle: string;
  desc: string;
  tips: string[];
  frequency: string;
}

const plans: Record<string, PlanInfo> = {
  muscle: {
    title: 'MUSCLE GAIN',
    subtitle: '增肌计划',
    desc: '以力量训练为核心，通过渐进超负荷刺激肌肉生长。适合希望增加肌肉量和力量的训练者。',
    frequency: '每周训练 4-6 天，每个部位每周训练 1-2 次',
    tips: [
      '每个动作 3-5 组，每组 6-12 次',
      '组间休息 60-90 秒',
      '保持热量盈余，每日多摄入 300-500 大卡',
      '蛋白质摄入至少每公斤体重 1.6-2.0 克',
      '复合动作优先（卧推、深蹲、硬拉、推举）',
      '确保充足睡眠，肌肉在休息时生长',
    ],
  },
  fatLoss: {
    title: 'FAT LOSS',
    subtitle: '减脂计划',
    desc: '力量训练配合有氧运动，在保持肌肉的同时减少体脂。适合希望降低体脂率、展现肌肉线条的训练者。',
    frequency: '每周训练 5-6 天，力量 3-4 次 + 有氧 2-3 次',
    tips: [
      '力量训练保持中等重量，组数适当增加',
      '有氧运动每次 30-45 分钟',
      '保持 300-500 大卡热量缺口',
      '高蛋白饮食防止肌肉流失',
      '碳水集中在训练前后',
      '每周测量体脂率追踪进度',
    ],
  },
  weightLoss: {
    title: 'WEIGHT LOSS',
    subtitle: '减肥计划',
    desc: '以有氧运动为主，配合基础力量训练。适合体重基数较大、希望快速降低体重的训练者。',
    frequency: '每周训练 5-6 天，力量 2-3 次 + 有氧 4-5 次',
    tips: [
      '有氧运动为主要消耗手段，每次 40-60 分钟',
      '力量训练以低重量高次数为主',
      '保持 500-700 大卡热量缺口',
      '严控油脂和精制碳水摄入',
      '每天饮水量不低于 2 升',
      '循序渐进，避免运动损伤',
    ],
  },
};

export default function HomePage() {
  const [activePlan, setActivePlan] = useState<string | null>(null);

  return (
    <Layout title="XPLAN">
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
              <h3 className={styles.modalSectionTitle}>TRAINING FREQUENCY</h3>
              <p className={styles.modalText}>{plans[activePlan].frequency}</p>
            </div>

            <div className={styles.modalSection}>
              <h3 className={styles.modalSectionTitle}>TRAINING TIPS</h3>
              <ul className={styles.modalList}>
                {plans[activePlan].tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>

            <button className={styles.closeBtn} onClick={() => setActivePlan(null)}>
              CLOSE
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}
