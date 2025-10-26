// Type definitions for the stress management app

export interface Emotion {
  id: string;
  name: string;
  category: EmotionCategory;
  intensity: number; // 1-10
  timestamp: Date;
  bodilySensations: string[];
  thoughts: string[];
  triggers?: string;
}

export type EmotionCategory =
  | 'anxiety'
  | 'sadness'
  | 'anger'
  | 'fear'
  | 'joy'
  | 'overwhelm'
  | 'frustration'
  | 'loneliness'
  | 'stress';

export interface BodilySensation {
  area: string;
  sensation: string;
  intensity: number;
}

export interface JournalEntry {
  id: string;
  date: Date;
  emotions: Emotion[];
  notes: string;
  techniques_used: string[];
}

export interface BreathingExercise {
  name: string;
  description: string;
  steps: string[];
  duration: number;
  benefits: string[];
  neuroscienceBackground: string;
}
