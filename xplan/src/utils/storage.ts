import type { AppData, MyExercises, PersonalRecords, TrainingRecords, UserData } from '../types';

const STORAGE_KEY = 'xplan_data';

export function getStorageItem<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function setStorageItem<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

const defaultMyExercises: MyExercises = {
  chest: [],
  back: [],
  shoulder: [],
  leg: [],
  arm: [],
  abs: [],
  core: [],
};

const defaultTrainingRecords: TrainingRecords = {};

const defaultPersonalRecords: PersonalRecords = {
  benchPress: [],
  squat: [],
  deadlift: [],
  pullUps: [],
  bodyWeight: '',
  customRecords: [],
};

function migrateRecords(data: AppData): AppData {
  const pr = data.personalRecords as unknown;
  if (!pr || typeof pr !== 'object') return data;
  const fixed = { ...data.personalRecords };
  let changed = false;
  for (const key of ['benchPress', 'squat', 'deadlift', 'pullUps'] as const) {
    const val = (fixed as Record<string, unknown>)[key];
    if (typeof val === 'string') {
      changed = true;
      if (val.trim()) {
        (fixed as Record<string, unknown>)[key] = [{ value: val, date: '' }];
      } else {
        (fixed as Record<string, unknown>)[key] = [];
      }
    }
    if (!Array.isArray(val)) {
      changed = true;
      (fixed as Record<string, unknown>)[key] = [];
    }
  }
  if (typeof fixed.bodyWeight !== 'string') {
    (fixed as Record<string, unknown>).bodyWeight = '';
    changed = true;
  }
  if (!Array.isArray((fixed as Record<string, unknown>).customRecords)) {
    (fixed as Record<string, unknown>).customRecords = [];
    changed = true;
  }
  return changed ? { ...data, personalRecords: fixed as AppData['personalRecords'] } : data;
}

export function getAppData(): AppData {
  const stored = getStorageItem<AppData>(STORAGE_KEY);
  if (stored) return migrateRecords(stored);
  return {
    user: null,
    myExercises: defaultMyExercises,
    trainingRecords: defaultTrainingRecords,
    personalRecords: defaultPersonalRecords,
    themeColor: 'hermes',
  };
}

export function saveAppData(data: AppData): void {
  setStorageItem(STORAGE_KEY, data);
}

export function saveUser(user: UserData): void {
  const data = getAppData();
  data.user = user;
  saveAppData(data);
}

export function clearUser(): void {
  const data = getAppData();
  data.user = null;
  saveAppData(data);
}

export function isLoggedIn(): boolean {
  const data = getAppData();
  return data.user !== null;
}
