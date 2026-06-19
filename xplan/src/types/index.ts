export type BodyPart = 'chest' | 'back' | 'shoulder' | 'leg' | 'arm' | 'abs' | 'core';

export interface Exercise {
  name: string;
  englishName: string;
  description: string;
  primaryTarget: string;
  difficulty: number;
  recommend: boolean;
  instructions: string;
  precautions: string;
  suggestedSets: string;
}

export type MyExercises = Record<BodyPart, string[]>;

export interface TrainingRecord {
  parts: BodyPart[];
  exercises: string[];
  cardio?: string;
  cardioDuration?: number; // seconds
  completed: boolean;
  timestamp: string; // ISO string
}

export type TrainingRecords = Record<string, TrainingRecord>; // keyed by "YYYY-MM-DD"

export interface RecordHistoryItem {
  value: string;
  date: string; // YYYY-MM-DD
}

export interface CustomRecord {
  name: string;
  unit: string; // 'kg' | '个' | '次' | '分钟' etc.
  history: RecordHistoryItem[];
}

export interface PersonalRecords {
  benchPress: RecordHistoryItem[];
  squat: RecordHistoryItem[];
  deadlift: RecordHistoryItem[];
  pullUps: RecordHistoryItem[];
  bodyWeight: string;
  customRecords: CustomRecord[];
}

export interface UserData {
  phone: string;
  password: string; // stored as-is for local-only use
}

export type ThemeColor = 'hermes' | 'charcoal' | 'bottega' | 'cartier' | 'tiffany' | 'lv';

export interface AppData {
  user: UserData | null;
  myExercises: MyExercises;
  trainingRecords: TrainingRecords;
  personalRecords: PersonalRecords;
  themeColor: ThemeColor;
}
