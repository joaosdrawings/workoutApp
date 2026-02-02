export interface Exercise {
  id: string;
  name: string;
  category: string;
  muscleGroup: string;
  equipment: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  instructions: string[];
}

export interface WorkoutExercise {
  exercise: Exercise;
  sets: number;
  reps: string;
  rest: number; // in seconds
  notes?: string;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  daysPerWeek: number;
  exercises: WorkoutExercise[];
  imageUrl?: string;
}

export interface WorkoutSession {
  id: string;
  planId: string;
  date: Date;
  exercises: {
    exerciseId: string;
    sets: {
      reps: number;
      weight: number;
      completed: boolean;
    }[];
  }[];
  duration: number; // in minutes
  notes?: string;
}
