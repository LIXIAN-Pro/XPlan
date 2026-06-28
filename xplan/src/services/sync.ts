import { apiRequest } from './api';
import type { MyExercises, PersonalRecords, TrainingRecords, ThemeColor } from '../types';

interface SyncData {
  phone: string;
  myExercises: MyExercises;
  personalRecords: PersonalRecords;
  trainingRecords: TrainingRecords;
  themeColor: ThemeColor;
  language: string;
}

// Pull all user data from backend
export async function pullData(): Promise<SyncData> {
  return apiRequest<SyncData>('/data/sync');
}

// Push all user data to backend (full replace)
export async function pushData(data: {
  myExercises?: MyExercises;
  personalRecords?: PersonalRecords;
  trainingRecords?: TrainingRecords;
  themeColor?: ThemeColor;
  language?: string;
}): Promise<void> {
  await apiRequest('/data/sync', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
