// Mirrors the frontend types from xplan/src/types/index.ts

export type BodyPart = 'chest' | 'back' | 'shoulder' | 'leg' | 'arm' | 'abs' | 'core';

export type MyExercises = Record<BodyPart, string[]>;

export interface TrainingRecord {
  parts: BodyPart[];
  exercises: string[];
  cardio?: string;
  cardioDuration?: number;
  completed: boolean;
  timestamp: string;
}

export type TrainingRecords = Record<string, TrainingRecord>;

export interface RecordHistoryItem {
  value: string;
  date: string;
}

export interface CustomRecord {
  name: string;
  unit: string;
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

export type ThemeColor = 'hermes' | 'charcoal' | 'bottega' | 'cartier' | 'tiffany' | 'lv';

export interface AppData {
  user: { phone: string; password: string } | null;
  myExercises: MyExercises;
  trainingRecords: TrainingRecords;
  personalRecords: PersonalRecords;
  themeColor: ThemeColor;
}

// JWT payload
export interface JwtPayload {
  userId: number;
  phone: string;
}
