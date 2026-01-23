
export enum ExperienceLevel {
  BEGINNER = 'principiante',
  INTERMEDIATE = 'intermedio',
  ADVANCED = 'avanzado'
}

export interface PilatesClass {
  id: string;
  title: string;
  duration: string;
  focus: string;
  thumbnail: string;
  videoUrl: string;
  level: ExperienceLevel;
  tips: TechnicalTip[];
}

export interface TechnicalTip {
  icon: string;
  title: string;
  description: string;
}

export interface UserState {
  name: string;
  level: ExperienceLevel;
  progress: number; // 0 to 7 days
  weeklyHistory: boolean[];
}
