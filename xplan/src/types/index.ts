export type BodyPart = 'chest' | 'back' | 'shoulder' | 'leg' | 'arm' | 'abs' | 'core';

export interface Exercise {
  name: string;
  description: string;
  difficulty: number; // 1-5, higher = harder
  recommend: boolean; // recommended for beginners
  instructions: string;
  precautions: string;
}

export type MyExercises = Record<BodyPart, string[]>;

export interface TrainingRecord {
  parts: BodyPart[];
  exercises: string[];
  cardio?: string;
  completed: boolean;
  timestamp: string; // ISO string
}

export type TrainingRecords = Record<string, TrainingRecord>; // keyed by "YYYY-MM-DD"

export interface PersonalRecords {
  benchPress: string;
  squat: string;
  deadlift: string;
}

export interface UserData {
  phone: string;
  password: string; // stored as-is for local-only use
}

export type ThemeColor = 'green' | 'orange' | 'pink';

export interface AppData {
  user: UserData | null;
  myExercises: MyExercises;
  trainingRecords: TrainingRecords;
  personalRecords: PersonalRecords;
  themeColor: ThemeColor;
}
