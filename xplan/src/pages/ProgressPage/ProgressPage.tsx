import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import Calendar from '../../components/Calendar/Calendar';
import { getAppData } from '../../utils/storage';
import styles from './ProgressPage.module.css';

const PART_LABELS: Record<string, string> = {
  chest: '胸部', back: '背部', shoulder: '肩部', leg: '腿部', arm: '手臂', abs: '腹部', core: '核心',
};

export default function ProgressPage() {
  const navigate = useNavigate();
  const data = getAppData();
  const records = data.trainingRecords;
  const entries = Object.entries(records).sort((a, b) => b[0].localeCompare(a[0]));

  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const stats = useMemo(() => {
    const total = entries.length;
    const completed = entries.filter(([, r]) => r.completed).length;
    const allParts = new Set<string>();
    entries.forEach(([, r]) => r.parts.forEach((p) => allParts.add(p)));
    return { total, completed, partCount: allParts.size };
  }, [entries]);

  const selectedRecord = selectedDate ? records[selectedDate] : null;

  return (
    <Layout onBack={() => navigate('/home')}>
      <Calendar
        records={records}
        onDayClick={(dateStr) => setSelectedDate(dateStr === selectedDate ? null : dateStr)}
        selectedDate={selectedDate}
      />

      <div className={styles.statsRow}>
        <div className={styles.stat}>
          <span className={styles.statValue}>{stats.total}</span>
          <span className={styles.statLabel}>总训练</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{stats.completed}</span>
          <span className={styles.statLabel}>已完成</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{stats.partCount}</span>
          <span className={styles.statLabel}>训练部位</span>
        </div>
      </div>

      {selectedRecord && selectedDate && (
        <div className={styles.dayDetail}>
          <div className={styles.detailDate}>{selectedDate}</div>
          <div className={styles.detailTags}>
            {selectedRecord.parts.map((p) => (
              <span key={p} className={styles.detailTag}>{PART_LABELS[p] || p}</span>
            ))}
          </div>
          {selectedRecord.cardio && (
            <div className={styles.detailCardio}>有氧：{selectedRecord.cardio}</div>
          )}
          <div className={styles.detailStatus}>
            {selectedRecord.completed ? '已完成' : '未完成'}
          </div>
        </div>
      )}

      {entries.length > 0 && (
        <>
          <h2 className={styles.historyTitle}>训练历史</h2>
          <div className={styles.historyList}>
            {entries.map(([date, record]) => (
              <div
                key={date}
                className={`${styles.historyItem} ${date === selectedDate ? styles.historyItemHighlight : ''} ${record.completed ? styles.historyCompleted : styles.historyPending}`}
                onClick={() => setSelectedDate(date === selectedDate ? null : date)}
              >
                <div className={styles.historyLeft}>
                  <span className={styles.historyDate}>{date.slice(5)}</span>
                  <span className={styles.historyStatus}>
                    {record.completed ? '已完成' : '未完成'}
                  </span>
                </div>
                <div className={styles.historyParts}>
                  {record.parts.map((p) => (
                    <span key={p} className={styles.historyTag}>{PART_LABELS[p] || p}</span>
                  ))}
                  {record.cardio && <span className={styles.historyCardioTag}>{record.cardio}</span>}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {entries.length === 0 && (
        <div className={styles.emptyState}>
          <p className={styles.emptyText}>还没有训练记录</p>
          <p className={styles.emptySub}>开始你的第一次训练吧</p>
        </div>
      )}
    </Layout>
  );
}
