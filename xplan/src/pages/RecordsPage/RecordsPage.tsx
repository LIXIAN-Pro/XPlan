import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import { getAppData, saveAppData } from '../../utils/storage';
import type { RecordHistoryItem } from '../../types';
import styles from './RecordsPage.module.css';

interface RecordDef {
  key: string;
  label: string;
  unit: string;
  isWeight: boolean;
}

const BUILT_IN: RecordDef[] = [
  { key: 'benchPress', label: '卧推', unit: 'kg', isWeight: true },
  { key: 'squat', label: '深蹲', unit: 'kg', isWeight: true },
  { key: 'deadlift', label: '硬拉', unit: 'kg', isWeight: true },
  { key: 'pullUps', label: '引体向上', unit: '个', isWeight: false },
];

export default function RecordsPage() {
  const navigate = useNavigate();
  const data = getAppData();
  const [records, setRecords] = useState(data.personalRecords);
  const [editing, setEditing] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [bodyWeight, setBodyWeight] = useState(records.bodyWeight || '');
  const [showHistory, setShowHistory] = useState<Set<string>>(new Set());
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newUnit, setNewUnit] = useState('kg');

  const parseNum = (val: string): number => {
    const cleaned = val.replace(/[^0-9.]/g, '');
    return parseFloat(cleaned) || 0;
  };

  const bw = parseNum(bodyWeight);
  const ratioText = (val: string): string => {
    if (!bw || bw <= 0) return '';
    const n = parseNum(val);
    if (!n) return '';
    return (n / bw).toFixed(1) + '倍';
  };

  const getHistory = (def: RecordDef): RecordHistoryItem[] => {
    if (BUILT_IN.some((b) => b.key === def.key)) {
      return (records as unknown as Record<string, RecordHistoryItem[]>)[def.key] || [];
    }
    const custom = records.customRecords.find((c) => c.name === def.key);
    return custom?.history || [];
  };

  const current = (def: RecordDef): RecordHistoryItem | null => {
    const arr = getHistory(def);
    if (arr.length === 0) return null;
    return arr.reduce((max, item) => parseNum(item.value) > parseNum(max.value) ? item : max, arr[0]);
  };

  const startEdit = (def: RecordDef) => {
    const cur = current(def);
    setEditValue(cur?.value || '');
    setEditing(def.key);
  };

  const saveEdit = (def: RecordDef) => {
    if (!editValue.trim()) return;
    const date = new Date().toISOString().slice(0, 10);
    const entry = { value: editValue, date };
    const updated = { ...records };

    if (BUILT_IN.some((b) => b.key === def.key)) {
      const arr = getHistory(def);
      (updated as Record<string, unknown>)[def.key] = [...arr, entry];
    } else {
      const idx = updated.customRecords.findIndex((c) => c.name === def.key);
      if (idx >= 0) {
        const newCustom = [...updated.customRecords];
        newCustom[idx] = { ...newCustom[idx], history: [...newCustom[idx].history, entry] };
        updated.customRecords = newCustom;
      }
    }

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

  const addCustomRecord = () => {
    if (!newName.trim()) return;
    const updated = { ...records };
    updated.customRecords = [...updated.customRecords, { name: newName, unit: newUnit, history: [] }];
    setRecords(updated);
    const d = getAppData();
    d.personalRecords = updated;
    saveAppData(d);
    setNewName('');
    setShowAddForm(false);
  };

  const toggleHistory = (key: string) => {
    setShowHistory((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const progress = (def: RecordDef): number | null => {
    const arr = getHistory(def);
    if (arr.length < 2) return null;
    const first = parseNum(arr[0].value);
    const last = parseNum(arr[arr.length - 1].value);
    if (last > first) return last - first;
    return null;
  };

  const allDefs: RecordDef[] = [
    ...BUILT_IN,
    ...records.customRecords.map((c) => ({
      key: c.name,
      label: c.name,
      unit: c.unit,
      isWeight: false,
    })),
  ];

  return (
    <Layout onBack={() => { if (window.history.length > 1) navigate(-1); else navigate('/home'); }}>
      <div className={styles.bwRow}>
        <span className={styles.bwLabel}>自身体重</span>
        <span className={styles.bwValue}>{bodyWeight || '--'} KG</span>
        <button className={styles.bwEdit} onClick={() => {
          const v = prompt('输入体重 KG', bodyWeight);
          if (v !== null) { setBodyWeight(v); saveBodyWeight(); }
        }}>修改</button>
      </div>

      {bw > 0 && (
        <div className={styles.ratioBanner}>
          体重倍数参考：卧推 {(() => { const c = current(BUILT_IN[0]); return c ? ratioText(c.value) : '--'; })()} / 深蹲 {(() => { const c = current(BUILT_IN[1]); return c ? ratioText(c.value) : '--'; })()} / 硬拉 {(() => { const c = current(BUILT_IN[2]); return c ? ratioText(c.value) : '--'; })()}
        </div>
      )}

      {allDefs.map((def) => {
        const cur = current(def);
        const history = getHistory(def);
        const prog = progress(def);
        const historyOpen = showHistory.has(def.key);

        return (
          <div key={def.key} className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTopRow}>
                <span className={styles.cardLabel}>{def.label}</span>
                <span className={styles.recordLabel}>最高纪录</span>
              </div>
            </div>

            {editing === def.key ? (
              <div className={styles.editRow}>
                <input
                  className={styles.editInput}
                  type="text"
                  inputMode="decimal"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  placeholder={`如 100${def.unit}`}
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') saveEdit(def);
                    if (e.key === 'Escape') setEditing(null);
                  }}
                />
                <button className={styles.editSave} onClick={() => saveEdit(def)}>保存</button>
                <button className={styles.editCancel} onClick={() => setEditing(null)}>取消</button>
              </div>
            ) : (
              <div className={styles.cardValue} onClick={() => startEdit(def)}>
                {cur ? <>{cur.value}<span className={styles.cardValueUnit}>{def.unit}</span></> : <span className={styles.cardPlaceholder}>点击录入</span>}
              </div>
            )}

            {history.length > 1 && (
              <>
                <button className={styles.historyToggle} onClick={() => toggleHistory(def.key)}>
                  历史 ({history.length}) {historyOpen ? '收起' : '展开'}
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

            {prog !== null && (
              <div className={styles.recordMeta}>
                <span className={styles.progressUp}>+{prog}{def.unit}</span>
                <span>{history.length} 次</span>
              </div>
            )}
          </div>
        );
      })}

      {showAddForm ? (
        <div className={styles.addForm}>
          <input
            className={styles.addInput}
            placeholder="项目名称"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addCustomRecord()}
          />
          <select className={styles.addSelect} value={newUnit} onChange={(e) => setNewUnit(e.target.value)}>
            <option value="kg">kg</option>
            <option value="个">个</option>
            <option value="次">次</option>
            <option value="分钟">分钟</option>
          </select>
          <button className={styles.editSave} onClick={addCustomRecord}>添加</button>
          <button className={styles.editCancel} onClick={() => setShowAddForm(false)}>取消</button>
        </div>
      ) : (
        <button className={styles.addBtn} onClick={() => setShowAddForm(true)}>
          + 自定义项目
        </button>
      )}
    </Layout>
  );
}
