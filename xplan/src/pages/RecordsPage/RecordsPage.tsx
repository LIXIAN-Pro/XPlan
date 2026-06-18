import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import { getAppData, saveAppData } from '../../utils/storage';
import type { RecordHistoryItem } from '../../types';
import styles from './RecordsPage.module.css';

type LiftKey = 'benchPress' | 'squat' | 'deadlift';

const LIFTS: { key: LiftKey; label: string }[] = [
  { key: 'benchPress', label: '卧推' },
  { key: 'squat', label: '深蹲' },
  { key: 'deadlift', label: '硬拉' },
];

export default function RecordsPage() {
  const navigate = useNavigate();
  const data = getAppData();
  const [records, setRecords] = useState(data.personalRecords);
  const [editing, setEditing] = useState<LiftKey | null>(null);
  const [editValue, setEditValue] = useState('');
  const [bodyWeight, setBodyWeight] = useState(records.bodyWeight || '');
  const [showHistory, setShowHistory] = useState<Set<string>>(new Set());

  const parseNum = (val: string): number => {
    const cleaned = val.replace(/[^0-9.]/g, '');
    return parseFloat(cleaned) || 0;
  };

  const bw = parseNum(bodyWeight);
  const ratio = (val: string): string => {
    if (!bw || bw <= 0) return '';
    const n = parseNum(val);
    if (!n) return '';
    return (n / bw).toFixed(1) + 'x';
  };

  const current = (key: LiftKey): RecordHistoryItem | null => {
    const arr = records[key];
    return arr.length > 0 ? arr[arr.length - 1] : null;
  };

  const startEdit = (key: LiftKey) => {
    const cur = current(key);
    setEditValue(cur?.value || '');
    setEditing(key);
  };

  const saveEdit = (key: LiftKey) => {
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

  const saveBodyWeight = () => {
    setRecords((prev) => {
      const updated = { ...prev, bodyWeight };
      const d = getAppData();
      d.personalRecords = updated;
      saveAppData(d);
      return updated;
    });
  };

  const toggleHistory = (key: string) => {
    setShowHistory((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const progress = (key: LiftKey): number | null => {
    const arr = records[key];
    if (arr.length < 2) return null;
    const first = parseNum(arr[0].value);
    const last = parseNum(arr[arr.length - 1].value);
    if (last > first) return last - first;
    return null;
  };

  return (
    <Layout onBack={() => { if (window.history.length > 1) navigate(-1); else navigate('/home'); }}>
      <div className={styles.bwRow}>
        <span className={styles.bwLabel}>体重</span>
        <input
          className={styles.bwInput}
          type="text"
          inputMode="decimal"
          placeholder="输入体重计算倍率"
          value={bodyWeight}
          onChange={(e) => setBodyWeight(e.target.value)}
          onBlur={saveBodyWeight}
        />
        <span className={styles.bwUnit}>KG</span>
      </div>

      {LIFTS.map(({ key, label }) => {
        const cur = current(key);
        const r = cur ? ratio(cur.value) : '';
        const history = records[key];
        const prog = progress(key);
        const historyOpen = showHistory.has(key);

        return (
          <div key={key} className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardLabel}>{label}</span>
              {r && <span className={styles.cardRatio}>{r}x</span>}
            </div>

            {editing === key ? (
              <div className={styles.editRow}>
                <input
                  className={styles.editInput}
                  type="text"
                  inputMode="decimal"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  placeholder="如 100kg"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') saveEdit(key);
                    if (e.key === 'Escape') setEditing(null);
                  }}
                />
                <button className={styles.editSave} onClick={() => saveEdit(key)}>保存</button>
                <button className={styles.editCancel} onClick={() => setEditing(null)}>取消</button>
              </div>
            ) : (
              <div className={styles.cardValue} onClick={() => startEdit(key)}>
                {cur ? cur.value : <span className={styles.cardPlaceholder}>点击录入</span>}
              </div>
            )}

            {history.length > 1 && (
              <>
                <button
                  className={styles.historyToggle}
                  onClick={() => toggleHistory(key)}
                >
                  历史记录 ({history.length}) {historyOpen ? '收起' : '展开'}
                </button>
                {historyOpen && (
                  <div className={styles.historyList}>
                    {[...history].reverse().map((h, i) => (
                      <div key={i} className={`${styles.historyItem} ${i === 0 ? styles.historyItemLatest : ''}`}>
                        <span className={styles.historyVal}>{h.value}</span>
                        <span className={styles.historyDate}>{h.date}</span>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {history.length > 1 && (
              <div className={styles.recordMeta}>
                {prog !== null && (
                  <span className={styles.progressUp}>进步 +{prog}kg</span>
                )}
                <span>共 {history.length} 次</span>
              </div>
            )}
          </div>
        );
      })}
    </Layout>
  );
}
