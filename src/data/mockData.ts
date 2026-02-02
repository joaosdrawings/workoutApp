import { Exercise, WorkoutPlan } from '../types';

export const exercises: Exercise[] = [
  {
    id: '1',
    name: 'Bench Press',
    category: 'Strength',
    muscleGroup: 'Chest',
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    instructions: [
      'Lie flat on bench with feet on floor',
      'Grip barbell slightly wider than shoulder width',
      'Lower bar to chest with control',
      'Press bar up until arms are extended'
    ]
  },
  {
    id: '2',
    name: 'Squats',
    category: 'Strength',
    muscleGroup: 'Legs',
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    instructions: [
      'Position barbell on upper back',
      'Stand with feet shoulder-width apart',
      'Lower body by bending knees and hips',
      'Return to starting position'
    ]
  },
  {
    id: '3',
    name: 'Deadlift',
    category: 'Strength',
    muscleGroup: 'Back',
    equipment: 'Barbell',
    difficulty: 'Advanced',
    instructions: [
      'Stand with feet hip-width apart',
      'Bend at hips and knees to grip bar',
      'Keep back straight and lift bar',
      'Lower bar with control'
    ]
  },
  {
    id: '4',
    name: 'Pull-ups',
    category: 'Strength',
    muscleGroup: 'Back',
    equipment: 'Pull-up Bar',
    difficulty: 'Intermediate',
    instructions: [
      'Hang from bar with overhand grip',
      'Pull body up until chin over bar',
      'Lower with control',
      'Repeat'
    ]
  },
  {
    id: '5',
    name: 'Shoulder Press',
    category: 'Strength',
    muscleGroup: 'Shoulders',
    equipment: 'Dumbbells',
    difficulty: 'Beginner',
    instructions: [
      'Sit or stand with dumbbells at shoulder height',
      'Press weights overhead',
      'Lower with control',
      'Repeat'
    ]
  },
  {
    id: '6',
    name: 'Bicep Curls',
    category: 'Strength',
    muscleGroup: 'Arms',
    equipment: 'Dumbbells',
    difficulty: 'Beginner',
    instructions: [
      'Stand with dumbbells at sides',
      'Curl weights up to shoulders',
      'Lower with control',
      'Keep elbows stationary'
    ]
  },
  {
    id: '7',
    name: 'Tricep Dips',
    category: 'Strength',
    muscleGroup: 'Arms',
    equipment: 'Dip Bar',
    difficulty: 'Intermediate',
    instructions: [
      'Support body on parallel bars',
      'Lower body by bending elbows',
      'Push back up to start',
      'Keep body upright'
    ]
  },
  {
    id: '8',
    name: 'Plank',
    category: 'Core',
    muscleGroup: 'Abs',
    equipment: 'Bodyweight',
    difficulty: 'Beginner',
    instructions: [
      'Position body in push-up position',
      'Rest on forearms and toes',
      'Keep body straight',
      'Hold position'
    ]
  },
  {
    id: '9',
    name: 'Lunges',
    category: 'Strength',
    muscleGroup: 'Legs',
    equipment: 'Dumbbells',
    difficulty: 'Beginner',
    instructions: [
      'Step forward with one leg',
      'Lower hips until both knees bent at 90°',
      'Push back to start',
      'Alternate legs'
    ]
  },
  {
    id: '10',
    name: 'Lat Pulldown',
    category: 'Strength',
    muscleGroup: 'Back',
    equipment: 'Cable Machine',
    difficulty: 'Beginner',
    instructions: [
      'Sit at lat pulldown machine',
      'Grip bar wider than shoulders',
      'Pull bar down to chest',
      'Return with control'
    ]
  }
];

export const workoutPlans: WorkoutPlan[] = [
  {
    id: '1',
    name: 'Beginner Full Body',
    description: 'Perfect for those starting their fitness journey. 3 days per week full body workout.',
    difficulty: 'Beginner',
    duration: '8 weeks',
    daysPerWeek: 3,
    exercises: [
      { exercise: exercises[1], sets: 3, reps: '8-12', rest: 90 },
      { exercise: exercises[0], sets: 3, reps: '8-12', rest: 90 },
      { exercise: exercises[9], sets: 3, reps: '10-12', rest: 60 },
      { exercise: exercises[4], sets: 3, reps: '10-12', rest: 60 },
      { exercise: exercises[5], sets: 3, reps: '10-15', rest: 60 },
      { exercise: exercises[7], sets: 3, reps: '30-60s', rest: 60 }
    ]
  },
  {
    id: '2',
    name: 'Push Pull Legs',
    description: 'Intermediate program focusing on push, pull, and leg movements. 6 days per week.',
    difficulty: 'Intermediate',
    duration: '12 weeks',
    daysPerWeek: 6,
    exercises: [
      { exercise: exercises[0], sets: 4, reps: '6-8', rest: 120 },
      { exercise: exercises[4], sets: 4, reps: '8-10', rest: 90 },
      { exercise: exercises[6], sets: 3, reps: '10-12', rest: 60 },
      { exercise: exercises[3], sets: 4, reps: '6-8', rest: 120 },
      { exercise: exercises[2], sets: 4, reps: '5-6', rest: 180 },
      { exercise: exercises[5], sets: 3, reps: '12-15', rest: 60 }
    ]
  },
  {
    id: '3',
    name: 'Upper Lower Split',
    description: 'Classic 4-day split alternating upper and lower body workouts.',
    difficulty: 'Intermediate',
    duration: '10 weeks',
    daysPerWeek: 4,
    exercises: [
      { exercise: exercises[0], sets: 4, reps: '6-8', rest: 120 },
      { exercise: exercises[3], sets: 4, reps: '6-8', rest: 120 },
      { exercise: exercises[4], sets: 3, reps: '8-10', rest: 90 },
      { exercise: exercises[1], sets: 4, reps: '6-8', rest: 120 },
      { exercise: exercises[2], sets: 3, reps: '5-6', rest: 180 },
      { exercise: exercises[8], sets: 3, reps: '12-15', rest: 60 }
    ]
  },
  {
    id: '4',
    name: 'Strength & Power',
    description: 'Advanced program for building maximum strength and power.',
    difficulty: 'Advanced',
    duration: '16 weeks',
    daysPerWeek: 5,
    exercises: [
      { exercise: exercises[2], sets: 5, reps: '3-5', rest: 240 },
      { exercise: exercises[1], sets: 5, reps: '3-5', rest: 240 },
      { exercise: exercises[0], sets: 5, reps: '3-5', rest: 180 },
      { exercise: exercises[3], sets: 4, reps: '5-6', rest: 120 },
      { exercise: exercises[4], sets: 4, reps: '6-8', rest: 90 }
    ]
  },
  {
    id: '5',
    name: 'Home Bodyweight',
    description: 'No equipment needed! Perfect for working out at home.',
    difficulty: 'Beginner',
    duration: '6 weeks',
    daysPerWeek: 4,
    exercises: [
      { exercise: exercises[3], sets: 3, reps: '8-12', rest: 90 },
      { exercise: exercises[7], sets: 3, reps: '45-60s', rest: 60 },
      { exercise: exercises[8], sets: 3, reps: '12-15', rest: 60 }
    ]
  }
];
