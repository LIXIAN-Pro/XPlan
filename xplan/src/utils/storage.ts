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
  bodyWeight: '',
};

export function getAppData(): AppData {
  const stored = getStorageItem<AppData>(STORAGE_KEY);
  if (stored) return stored;
  return {
    user: null,
    myExercises: defaultMyExercises,
    trainingRecords: defaultTrainingRecords,
    personalRecords: defaultPersonalRecords,
    themeColor: 'green',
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
