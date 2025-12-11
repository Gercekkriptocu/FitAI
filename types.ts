export enum Gender {
  Male = 'male',
  Female = 'female',
}

export enum Goal {
  FatLoss = 'fat_loss',
  MuscleGain = 'muscle_gain',
  Strength = 'strength',
  Endurance = 'endurance',
}

export enum Frequency {
  ThreeDays = 3,
  FourDays = 4,
  FiveDays = 5,
  SixDays = 6,
}

export interface UserProfile {
  age: number | '';
  gender: Gender;
  weight: number | '';
  height: number | '';
  goal: Goal;
  frequency: Frequency;
}

export interface Exercise {
  name: string;
  sets: string;
  reps: string;
  notes?: string;
  variations?: string[];
  targetMuscle?: string; // New field for image mapping
}

export interface WorkoutDay {
  dayName: string;
  focusArea: string;
  exercises: Exercise[];
}

export interface AIPlanResponse {
  workoutRoutine: WorkoutDay[];
  nutritionTips: string[];
  motivationQuote: string;
}

export interface CalculatedStats {
  calories: number;
  protein: number;
  splitName: string;
  bmi: string;
  bmiCategory: string;
  idealWeight: string;
  maxHeartRate: number;
}

export interface FullPlan extends AIPlanResponse, CalculatedStats {}

export interface ExerciseLog {
  date: string;
  weight: number;
  reps: number;
}

export type ProgressHistory = Record<string, ExerciseLog[]>; // Key is exercise name