import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import type { TrainingRecords } from '../../types';
import styles from './Calendar.module.css';

interface CalendarProps {
  records: TrainingRecords;
  onDayClick?: (dateStr: string) => void;
  selectedDate?: string | null;
}

const PART_SHORT: Record<string, string> = {
  chest: '胸', back: '背', shoulder: '肩', leg: '腿', arm: '手臂', abs: '腹', core: '核心',
};

export default function Calendar({ records, onDayClick, selectedDate }: CalendarProps) {
  const { ta } = useLanguage();
  const [viewDate, setViewDate] = useState(new Date());
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  const monthNames = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
  const monthLabel = `${year}年 ${monthNames[month]}`;

  const WEEKDAYS: string[] = ta('progress.weekdays');

  // Count training days this month
  let monthWorkouts = 0;
  for (let d = 1; d <= daysInMonth; d++) {
    const ds = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    if (records[ds]?.completed) monthWorkouts++;
  }

  const cells: React.ReactNode[] = [];
  for (let i = 0; i < firstDayOfWeek; i++) {
    cells.push(<div key={`empty-${i}`} className={styles.dayEmpty} />);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const record = records[dateStr];
    const isToday = dateStr === todayStr;
    const hasTraining = !!record;
    const isSelected = dateStr === selectedDate;

    const isCompleted = hasTraining && record.completed;
    cells.push(
      <div
        key={d}
        className={`${styles.day} ${hasTraining ? styles.dayActive : ''} ${isCompleted ? styles.dayCompleted : ''} ${isToday ? styles.dayToday : ''} ${isSelected ? styles.daySelected : ''} ${onDayClick ? styles.dayClickable : ''}`}
        onClick={onDayClick ? () => onDayClick(dateStr) : undefined}
      >
        {!isCompleted && <span className={styles.dayNumber}>{d}</span>}
        {hasTraining && record.parts.length > 0 && (
          <div className={styles.dayLabels}>
            {record.parts.slice(0, 2).map((p) => (
              <span key={p} className={styles.dayLabel}>{PART_SHORT[p] || p}</span>
            ))}
            {record.parts.length > 2 && <span className={styles.dayLabelMore}>+{record.parts.length - 2}</span>}
          </div>
        )}
        {hasTraining && record.cardio && (
          <span className={styles.dayCardio}>{record.cardio.slice(0, 2)}</span>
        )}
      </div>
    );
  }

  return (
    <div className={styles.calendar}>
      <div className={styles.header}>
        <button className={styles.navBtn} onClick={prevMonth}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <div className={styles.headerCenter}>
          <span className={styles.monthLabel}>{monthLabel}</span>
          <span className={styles.monthCount}>{monthWorkouts} 次训练</span>
        </div>
        <button className={styles.navBtn} onClick={nextMonth}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>
      <div className={styles.weekdays}>
        {WEEKDAYS.map((w) => (
          <div key={w} className={styles.weekday}>{w}</div>
        ))}
      </div>
      <div className={styles.grid}>{cells}</div>
    </div>
  );
}
