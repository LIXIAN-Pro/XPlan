import { useState } from 'react';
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
  const entries = Object.entries(records).filter(([, r]) => r.completed).sort((a, b) => b[0].localeCompare(a[0]));

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [modalDate, setModalDate] = useState<string | null>(null);

  const modalRecord = modalDate ? records[modalDate] : null;

  const handleDayClick = (dateStr: string) => {
    setSelectedDate(dateStr === selectedDate ? null : dateStr);
    setModalDate(dateStr);
  };

  const exportCSV = () => {
    const data = getAppData();
    const all = Object.entries(data.trainingRecords).sort((a, b) => b[0].localeCompare(a[0]));
    const rows = [['日期', '训练部位', '动作', '有氧', '状态']];
    all.forEach(([date, r]) => {
      rows.push([
        date,
        r.parts.join('/'),
        r.exercises.join('、'),
        r.cardio || '',
        r.completed ? '已完成' : '未完成',
      ]);
    });
    const csv = rows.map((row) => row.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'XPlan_训练记录.csv';
    a.click(); URL.revokeObjectURL(url);
  };

  return (
    <Layout onBack={() => navigate('/home')}>
      <Calendar
        records={Object.fromEntries(Object.entries(records).filter(([, r]) => r.completed))}
        onDayClick={handleDayClick}
        selectedDate={selectedDate}
      />

      {entries.length > 0 && (
        <>
          <div className={styles.headerRow}>
            <h2 className={styles.historyTitle}>训练历史</h2>
            <button className={styles.exportBtn} onClick={exportCSV}>导出CSV</button>
          </div>
          <div className={styles.historyList}>
            {entries.map(([date, record]) => (
              <div
                key={date}
                className={`${styles.historyItem} ${date === selectedDate ? styles.historyItemHighlight : ''} ${record.completed ? styles.historyCompleted : styles.historyPending}`}
                onClick={() => setSelectedDate(date === selectedDate ? null : date)}
              >
                <span className={styles.historyDate}>{date.slice(5)}</span>
                <div className={styles.historyParts}>
                  {record.parts.map((p) => (
                    <span key={p} className={styles.historyTag}>{PART_LABELS[p] || p}</span>
                  ))}
                  {record.cardio && <span className={styles.historyCardioTag}>{record.cardio}</span>}
                </div>
                <span className={styles.historyStatus}>{record.completed ? '已完成' : '未完成'}</span>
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

      {/* Day detail modal */}
      {modalDate && (
        <div className={styles.modalOverlay} onClick={() => setModalDate(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>{modalDate}</h3>
            {modalRecord ? (
              <>
                <div className={styles.modalTags}>
                  {modalRecord.parts.map((p) => (
                    <span key={p} className={styles.modalTag}>{PART_LABELS[p] || p}</span>
                  ))}
                  {modalRecord.cardio && (
                    <span className={styles.modalTag}>
                      {modalRecord.cardio}{modalRecord.cardioDuration ? ` ${Math.floor(modalRecord.cardioDuration / 60)}:${String(modalRecord.cardioDuration % 60).padStart(2, '0')}` : ''}
                    </span>
                  )}
                </div>
                {modalRecord.exercises.length > 0 && (
                  <div className={styles.modalExercises}>
                    <span className={styles.modalLabel}>打卡动作</span>
                    <div className={styles.modalExList}>
                      {modalRecord.exercises.map((ex) => (
                        <span key={ex} className={styles.modalEx}>{ex}</span>
                      ))}
                    </div>
                  </div>
                )}
                <div className={styles.modalStatus}>
                  {modalRecord.completed ? '已完成' : '未完成'}
                </div>
              </>
            ) : (
              <p className={styles.modalEmpty}>暂无训练数据</p>
            )}
            <button className={styles.modalClose} onClick={() => setModalDate(null)}>关闭</button>
          </div>
        </div>
      )}
    </Layout>
  );
}
