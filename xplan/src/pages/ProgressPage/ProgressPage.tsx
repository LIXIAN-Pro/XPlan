import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import Layout from '../../components/Layout/Layout';
import Calendar from '../../components/Calendar/Calendar';
import { getAppData } from '../../utils/storage';
import styles from './ProgressPage.module.css';

export default function ProgressPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const data = getAppData();
  const records = data.trainingRecords;
  const entries = Object.entries(records).sort((a, b) => b[0].localeCompare(a[0]));

  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const getPartLabel = (part: string): string => {
    return t(`exercises.parts.${part}`);
  };

  return (
    <Layout title={t('progress.title')} onBack={() => navigate('/me')}>
      <Calendar records={records} onDayClick={(dateStr) => setSelectedDate(dateStr)} />

      {entries.length > 0 && (
        <>
          <h2 className={styles.historyTitle}>{t('progress.history')}</h2>
          <div className={styles.historyList}>
            {entries.map(([date, record]) => (
              <div
                key={date}
                className={`${styles.historyItem} ${record.completed ? styles.historyCompleted : styles.historyPending} ${date === selectedDate ? styles.historyItemHighlight : ''}`}
                ref={date === selectedDate ? (el) => el?.scrollIntoView({ behavior: 'smooth', block: 'center' }) : undefined}
              >
                <div className={styles.historyDate}>
                  {date} {record.completed ? `[${t('progress.done')}]` : `[${t('progress.notDone')}]`}
                </div>
                <div className={styles.historyParts}>
                  {record.parts.map((part) => (
                    <span key={part} className={styles.historyTag}>
                      {getPartLabel(part) || part}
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
          {t('progress.empty')}
        </p>
      )}
    </Layout>
  );
}
