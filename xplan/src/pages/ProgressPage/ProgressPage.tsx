import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import Calendar from '../../components/Calendar/Calendar';
import { getAppData } from '../../utils/storage';
import type { BodyPart } from '../../types';
import styles from './ProgressPage.module.css';

const PART_LABELS: Record<string, string> = {
  chest: '胸部', back: '背部', shoulder: '肩部', leg: '腿部', arm: '手臂', abs: '腹部', core: '核心',
};

export default function ProgressPage() {
  const navigate = useNavigate();
  const data = getAppData();
  const records = data.trainingRecords;
  const entries = Object.entries(records).sort((a, b) => b[0].localeCompare(a[0]));

  const ALL_PARTS: BodyPart[] = ['chest', 'back', 'shoulder', 'leg', 'arm', 'abs', 'core'];
  const [filterPart, setFilterPart] = useState<BodyPart | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const filteredEntries = filterPart
    ? entries.filter(([, r]) => r.parts.includes(filterPart))
    : entries;

  const selectedRecord = selectedDate ? records[selectedDate] : null;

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
        records={records}
        onDayClick={(dateStr) => setSelectedDate(dateStr === selectedDate ? null : dateStr)}
        selectedDate={selectedDate}
      />

      {selectedDate && (
        <div className={styles.dayDetail}>
          <div className={styles.detailDate}>{selectedDate.slice(5)}</div>
          {selectedRecord ? (
            <>
              <div className={styles.detailTags}>
                {selectedRecord.parts.map((p) => (
                  <span key={p} className={styles.detailTag}>{PART_LABELS[p] || p}</span>
                ))}
                {selectedRecord.cardio && (
                  <span className={styles.detailCardioTag}>{selectedRecord.cardio}</span>
                )}
              </div>
              <div className={styles.detailStatus}>
                {selectedRecord.completed ? '已完成' : '未完成'}
              </div>
            </>
          ) : (
            <div className={styles.detailEmpty}>暂无训练数据</div>
          )}
        </div>
      )}

      <div className={styles.filterRow}>
        <button
          className={`${styles.filterChip} ${!filterPart ? styles.filterChipActive : ''}`}
          onClick={() => setFilterPart(null)}
        >全部</button>
        {ALL_PARTS.map((p) => (
          <button
            key={p}
            className={`${styles.filterChip} ${filterPart === p ? styles.filterChipActive : ''}`}
            onClick={() => setFilterPart(filterPart === p ? null : p)}
          >{PART_LABELS[p]}</button>
        ))}
      </div>

      {filteredEntries.length > 0 && (
        <>
          <div className={styles.headerRow}>
            <h2 className={styles.historyTitle}>训练历史</h2>
            <button className={styles.exportBtn} onClick={exportCSV}>导出CSV</button>
          </div>
          <div className={styles.historyList}>
            {filteredEntries.map(([date, record]) => (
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

      {filteredEntries.length === 0 && (
        <div className={styles.emptyState}>
          <p className={styles.emptyText}>还没有训练记录</p>
          <p className={styles.emptySub}>开始你的第一次训练吧</p>
        </div>
      )}
    </Layout>
  );
}
