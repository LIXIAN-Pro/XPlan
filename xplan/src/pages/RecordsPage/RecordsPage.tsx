import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import { getAppData, saveAppData } from '../../utils/storage';
import type { RecordHistoryItem } from '../../types';
import styles from './RecordsPage.module.css';

const DEFAULTS = [
  { key: 'benchPress' as const, label: '卧推', icon: 'bench' },
  { key: 'squat' as const, label: '深蹲', icon: 'squat' },
  { key: 'deadlift' as const, label: '硬拉', icon: 'deadlift' },
];

export default function RecordsPage() {
  const navigate = useNavigate();
  const data = getAppData();
  const [records, setRecords] = useState(data.personalRecords);
  const [editing, setEditing] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [bodyWeight, setBodyWeight] = useState(records.bodyWeight || '');
  const [saved, setSaved] = useState(false);

  const current = (key: 'benchPress' | 'squat' | 'deadlift'): RecordHistoryItem | null => {
    const arr = records[key];
    return arr.length > 0 ? arr[arr.length - 1] : null;
  };

  const bw = parseFloat(bodyWeight);
  const ratio = (val: string): string => {
    if (!bw || bw <= 0) return '';
    const v = parseFloat(val);
    if (isNaN(v)) return '';
    return (v / bw).toFixed(1) + 'x';
  };

  const startEdit = (key: string) => {
    const cur = records[key as keyof typeof records] as RecordHistoryItem[];
    setEditValue(cur.length > 0 ? cur[cur.length - 1].value : '');
    setEditing(key);
  };

  const saveEdit = (key: 'benchPress' | 'squat' | 'deadlift') => {
    if (!editValue.trim()) return;
    const date = new Date().toISOString().slice(0, 10);
    const newHistory = [...records[key], { value: editValue, date }];
    const updated = { ...records, [key]: newHistory };
    setRecords(updated);
    const d = getAppData();
    d.personalRecords = updated;
    saveAppData(d);
    setEditing(null);
  };

  const handleBodyWeight = () => {
    const d = getAppData();
    const updated = { ...records, bodyWeight };
    d.personalRecords = updated;
    setRecords(updated);
    saveAppData(d);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <Layout onBack={() => navigate('/me')}>
      <div className={styles.bwRow}>
        <input
          className={styles.bwInput}
          type="text"
          inputMode="decimal"
          placeholder="体重 KG"
          value={bodyWeight}
          onChange={(e) => setBodyWeight(e.target.value)}
          onBlur={handleBodyWeight}
        />
        {saved && <span className={styles.savedMsg}>已保存</span>}
      </div>

      {DEFAULTS.map(({ key, label }) => {
        const cur = current(key);
        const r = ratio(cur?.value || '');
        const history = records[key];

        return (
          <div key={key} className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardLabel}>{label}</span>
              {cur && r && <span className={styles.cardRatio}>{r} 体重</span>}
            </div>

            {editing === key ? (
              <div className={styles.editRow}>
                <input
                  className={styles.editInput}
                  type="text"
                  inputMode="decimal"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  placeholder="e.g. 100kg"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && saveEdit(key)}
                />
                <button className={styles.editSave} onClick={() => saveEdit(key)}>确认</button>
                <button className={styles.editCancel} onClick={() => setEditing(null)}>取消</button>
              </div>
            ) : (
              <div className={styles.cardValue} onClick={() => startEdit(key)}>
                {cur ? cur.value : '点击记录'}
              </div>
            )}

            {history.length > 0 && (
              <div className={styles.historyList}>
                {[...history].reverse().map((h, i) => (
                  <div key={i} className={styles.historyItem}>
                    <span className={styles.historyVal}>{h.value}</span>
                    <span className={styles.historyDate}>{h.date}</span>
                  </div>
                ))}
              </div>
            )}

            {history.length > 0 && (
              <div className={styles.recordMeta}>
                共 {history.length} 次记录
                {history.length >= 2 && (() => {
                  const latest = parseFloat(history[history.length - 1].value);
                  const first = parseFloat(history[0].value);
                  if (latest > first) {
                    return <span className={styles.progressUp}>+{(latest - first).toFixed(0)}kg</span>;
                  }
                  return null;
                })()}
              </div>
            )}
          </div>
        );
      })}
    </Layout>
  );
}
