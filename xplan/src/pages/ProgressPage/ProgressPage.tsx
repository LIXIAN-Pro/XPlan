import Layout from '../../components/Layout/Layout';
import Calendar from '../../components/Calendar/Calendar';
import { getAppData } from '../../utils/storage';
import styles from './ProgressPage.module.css';

const PART_LABELS: Record<string, string> = {
  chest: 'CHEST',
  back: 'BACK',
  shoulder: 'SHOULDER',
  leg: 'LEG',
  arm: 'ARM',
  abs: 'ABS',
  core: 'CORE',
};

export default function ProgressPage() {
  const data = getAppData();
  const records = data.trainingRecords;
  const entries = Object.entries(records).sort((a, b) => b[0].localeCompare(a[0]));

  return (
    <Layout title="PROGRESS">
      <Calendar records={records} />

      {entries.length > 0 && (
        <>
          <h2 className={styles.historyTitle}>TRAINING HISTORY</h2>
          <div className={styles.historyList}>
            {entries.map(([date, record]) => (
              <div
                key={date}
                className={`${styles.historyItem} ${record.completed ? '' : styles.historyDone}`}
              >
                <div className={styles.historyDate}>
                  {date} {record.completed ? '[DONE]' : '[NOT DONE]'}
                </div>
                <div className={styles.historyParts}>
                  {record.parts.map((part) => (
                    <span key={part} className={styles.historyTag}>
                      {PART_LABELS[part] || part}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {entries.length === 0 && (
        <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '40px 0', letterSpacing: '1px', fontSize: '13px' }}>
          No training records yet. Start your first training session.
        </p>
      )}
    </Layout>
  );
}
