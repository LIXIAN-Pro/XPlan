import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import { getAppData, saveAppData } from '../../utils/storage';
import type { RecordHistoryItem } from '../../types';
import styles from './RecordsPage.module.css';

type BuiltInRecordKey = 'benchPress' | 'squat' | 'deadlift' | 'pullUps';

interface RecordDef {
  key: string;
  label: string;
  unit: string;
  isWeight: boolean;
}

const BUILT_IN: (RecordDef & { key: BuiltInRecordKey })[] = [
  { key: 'benchPress', label: '卧推', unit: 'KG', isWeight: true },
  { key: 'squat', label: '深蹲', unit: 'KG', isWeight: true },
  { key: 'deadlift', label: '硬拉', unit: 'KG', isWeight: true },
  { key: 'pullUps', label: '引体向上', unit: '个', isWeight: false },
];

function isBuiltInKey(key: string): key is BuiltInRecordKey {
  return BUILT_IN.some((b) => b.key === key);
}

export default function RecordsPage() {
  const navigate = useNavigate();
  const data = getAppData();
  const [records, setRecords] = useState(data.personalRecords);
  const [editing, setEditing] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [bodyWeight, setBodyWeight] = useState(records.bodyWeight || '');
  const [bodyWeightDraft, setBodyWeightDraft] = useState(records.bodyWeight || '');
  const [editingBodyWeight, setEditingBodyWeight] = useState(false);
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
    if (isBuiltInKey(def.key)) {
      return records[def.key] || [];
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

    if (isBuiltInKey(def.key)) {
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

  const saveBodyWeight = (newWeight?: string) => {
    const w = newWeight ?? bodyWeight;
    setRecords((prev) => {
      const updated = { ...prev, bodyWeight: w };
      const d = getAppData();
      d.personalRecords = updated;
      saveAppData(d);
      return updated;
    });
    setBodyWeight(w);
    setBodyWeightDraft(w);
    setEditingBodyWeight(false);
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

  const deleteHistoryItem = (def: RecordDef, reversedIndex: number, historyLength: number) => {
    const originalIndex = historyLength - 1 - reversedIndex;
    const d = getAppData();
    if (isBuiltInKey(def.key)) {
      d.personalRecords[def.key] = d.personalRecords[def.key].filter((_, idx) => idx !== originalIndex);
    } else {
      d.personalRecords.customRecords = d.personalRecords.customRecords.map((record) =>
        record.name === def.key
          ? { ...record, history: record.history.filter((_, idx) => idx !== originalIndex) }
          : record
      );
    }
    saveAppData(d);
    setRecords(d.personalRecords);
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
        {editingBodyWeight ? (
          <div className={styles.bwEditRow}>
            <input
              className={styles.bwInput}
              type="text"
              inputMode="decimal"
              value={bodyWeightDraft}
              onChange={(e) => setBodyWeightDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') saveBodyWeight(bodyWeightDraft);
                if (e.key === 'Escape') {
                  setBodyWeightDraft(bodyWeight);
                  setEditingBodyWeight(false);
                }
              }}
              autoFocus
            />
            <button className={styles.editSave} onClick={() => saveBodyWeight(bodyWeightDraft)}>保存</button>
            <button className={styles.editCancel} onClick={() => {
              setBodyWeightDraft(bodyWeight);
              setEditingBodyWeight(false);
            }}>取消</button>
          </div>
        ) : (
          <>
            <span className={styles.bwValue}>{bodyWeight || '--'} KG</span>
            <button className={styles.bwEdit} onClick={() => {
              setBodyWeightDraft(bodyWeight);
              setEditingBodyWeight(true);
            }}>录入体重</button>
          </>
        )}
      </div>


      {allDefs.map((def) => {
        const cur = current(def);
        const history = getHistory(def);
        const historyOpen = showHistory.has(def.key);

        return (
          <div key={def.key} className={styles.card}>
            {(() => { const c = current(def); const r = c && def.isWeight ? ratioText(c.value) : ''; return (
            <div className={styles.cardHeader}>
              <div className={styles.cardTopRow}>
                <span className={styles.cardLabel}>{def.label}</span>
                <span className={styles.cardMid}>{r || ''}</span>
                <span className={styles.recordLabel}>
                  最高纪录
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--accent)" stroke="none" style={{marginLeft:4,verticalAlign:'middle'}}><path d="M5 16l2-6 3 4 4-8 3 8 2-4 3 2v5a1 1 0 01-1 1H6a1 1 0 01-1-1v-2z"/></svg>
                </span>
              </div>
            </div>
            ); })()}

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
                        <span className={styles.historyVal}>{h.value} {def.unit}</span>
                        <span className={styles.historyDate}>{h.date}</span>
                        <button className={styles.historyDel} onClick={(e) => {
                          e.stopPropagation();
                          deleteHistoryItem(def, i, history.length);
                        }}>&times;</button>
                      </div>
                    ))}
                  </div>
                )}
              </>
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
            <option value="kg">KG</option>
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
