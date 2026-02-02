import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { workoutPlans } from '../data/mockData';

interface SetLog {
  reps: number;
  weight: number;
  completed: boolean;
}

interface ExerciseLog {
  exerciseId: string;
  exerciseName: string;
  sets: SetLog[];
  currentSet: number;
}

export default function ActiveWorkoutScreen({ navigation }: any) {
  const [duration, setDuration] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [currentPlan] = useState(workoutPlans[0]);
  const [exerciseLogs, setExerciseLogs] = useState<ExerciseLog[]>([]);
  const [showFinishModal, setShowFinishModal] = useState(false);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    // Initialize exercise logs
    const initialLogs: ExerciseLog[] = currentPlan.exercises.map((we) => ({
      exerciseId: we.exercise.id,
      exerciseName: we.exercise.name,
      sets: Array(we.sets).fill(null).map(() => ({
        reps: 0,
        weight: 0,
        completed: false,
      })),
      currentSet: 0,
    }));
    setExerciseLogs(initialLogs);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      interval = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const updateSet = (exerciseIndex: number, setIndex: number, field: 'reps' | 'weight', value: number) => {
    const newLogs = [...exerciseLogs];
    newLogs[exerciseIndex].sets[setIndex][field] = value;
    setExerciseLogs(newLogs);
  };

  const toggleSetComplete = (exerciseIndex: number, setIndex: number) => {
    const newLogs = [...exerciseLogs];
    const set = newLogs[exerciseIndex].sets[setIndex];
    set.completed = !set.completed;
    
    if (set.completed && setIndex === newLogs[exerciseIndex].currentSet) {
      newLogs[exerciseIndex].currentSet = Math.min(setIndex + 1, newLogs[exerciseIndex].sets.length - 1);
    }
    
    setExerciseLogs(newLogs);
  };

  const getTotalSetsCompleted = () => {
    return exerciseLogs.reduce((total, log) => {
      return total + log.sets.filter(s => s.completed).length;
    }, 0);
  };

  const getTotalSets = () => {
    return exerciseLogs.reduce((total, log) => total + log.sets.length, 0);
  };

  const handleFinishWorkout = () => {
    setShowFinishModal(true);
  };

  const confirmFinish = () => {
    setShowFinishModal(false);
    navigation.goBack();
  };

  return (
    <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.planName}>{currentPlan.name}</Text>
          <Text style={styles.timer}>{formatTime(duration)}</Text>
        </View>
        <TouchableOpacity onPress={() => setIsActive(!isActive)} style={styles.pauseButton}>
          <Ionicons name={isActive ? 'pause' : 'play'} size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Stats Banner */}
      <View style={styles.statsBanner}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{getTotalSetsCompleted()}/{getTotalSets()}</Text>
          <Text style={styles.statLabel}>Sets</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{exerciseLogs.length}</Text>
          <Text style={styles.statLabel}>Exercises</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{formatTime(duration)}</Text>
          <Text style={styles.statLabel}>Duration</Text>
        </View>
      </View>

      {/* Exercises List */}
      <ScrollView style={styles.exercisesList} showsVerticalScrollIndicator={false}>
        {exerciseLogs.map((log, exerciseIndex) => {
          const workoutExercise = currentPlan.exercises[exerciseIndex];
          const completedSets = log.sets.filter(s => s.completed).length;
          
          return (
            <View key={log.exerciseId} style={styles.exerciseCard}>
              <View style={styles.exerciseHeader}>
                <View style={styles.exerciseHeaderLeft}>
                  <Text style={styles.exerciseName}>{log.exerciseName}</Text>
                  <Text style={styles.exerciseMeta}>
                    {workoutExercise.sets} sets × {workoutExercise.reps} reps
                  </Text>
                </View>
                <View style={styles.progressCircle}>
                  <Text style={styles.progressText}>
                    {completedSets}/{log.sets.length}
                  </Text>
                </View>
              </View>

              {/* Sets Table */}
              <View style={styles.setsTable}>
                <View style={styles.tableHeader}>
                  <Text style={[styles.tableHeaderText, { flex: 1 }]}>Set</Text>
                  <Text style={[styles.tableHeaderText, { flex: 2 }]}>Weight (lbs)</Text>
                  <Text style={[styles.tableHeaderText, { flex: 2 }]}>Reps</Text>
                  <Text style={[styles.tableHeaderText, { flex: 1 }]}>✓</Text>
                </View>

                {log.sets.map((set, setIndex) => (
                  <View
                    key={setIndex}
                    style={[
                      styles.tableRow,
                      set.completed && styles.tableRowCompleted,
                      log.currentSet === setIndex && !set.completed && styles.tableRowActive,
                    ]}
                  >
                    <Text style={[styles.setNumber, { flex: 1 }]}>{setIndex + 1}</Text>
                    <TextInput
                      style={[styles.input, { flex: 2 }]}
                      keyboardType="numeric"
                      value={set.weight.toString() || ''}
                      onChangeText={(text) => updateSet(exerciseIndex, setIndex, 'weight', parseInt(text) || 0)}
                      placeholderTextColor="#64748b"
                      placeholder="0"
                    />
                    <TextInput
                      style={[styles.input, { flex: 2 }]}
                      keyboardType="numeric"
                      value={set.reps.toString() || ''}
                      onChangeText={(text) => updateSet(exerciseIndex, setIndex, 'reps', parseInt(text) || 0)}
                      placeholderTextColor="#64748b"
                      placeholder="0"
                    />
                    <TouchableOpacity
                      style={[styles.checkButton, { flex: 1 }]}
                      onPress={() => toggleSetComplete(exerciseIndex, setIndex)}
                    >
                      <Ionicons
                        name={set.completed ? 'checkmark-circle' : 'ellipse-outline'}
                        size={28}
                        color={set.completed ? '#27ae60' : '#64748b'}
                      />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>

              {/* Rest Timer Info */}
              <View style={styles.restInfo}>
                <Ionicons name="timer-outline" size={16} color="#94a3b8" />
                <Text style={styles.restText}>Rest: {workoutExercise.rest}s between sets</Text>
              </View>
            </View>
          );
        })}

        {/* Notes Section */}
        <View style={styles.notesSection}>
          <Text style={styles.notesTitle}>Workout Notes</Text>
          <TextInput
            style={styles.notesInput}
            placeholder="How did it feel? Any PRs?"
            placeholderTextColor="#64748b"
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>
      </ScrollView>

      {/* Finish Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.finishButton} onPress={handleFinishWorkout}>
          <LinearGradient
            colors={['#27ae60', '#229954']}
            style={styles.finishButtonGradient}
          >
            <Ionicons name="checkmark-circle" size={28} color="#fff" />
            <Text style={styles.finishButtonText}>Finish Workout</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Finish Confirmation Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showFinishModal}
        onRequestClose={() => setShowFinishModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.finishModalContent}>
            <LinearGradient
              colors={['#1a1a2e', '#16213e']}
              style={styles.finishModalGradient}
            >
              <Ionicons name="trophy" size={64} color="#f39c12" />
              <Text style={styles.finishModalTitle}>Great Work!</Text>
              <Text style={styles.finishModalText}>
                You completed {getTotalSetsCompleted()} sets in {formatTime(duration)}
              </Text>
              <TouchableOpacity
                style={styles.confirmButton}
                onPress={confirmFinish}
              >
                <LinearGradient
                  colors={['#27ae60', '#229954']}
                  style={styles.confirmButtonGradient}
                >
                  <Text style={styles.confirmButtonText}>Done</Text>
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setShowFinishModal(false)}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelButtonText}>Continue Workout</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  planName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  timer: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  pauseButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(231, 76, 60, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsBanner: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#94a3b8',
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  exercisesList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  exerciseCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  exerciseHeaderLeft: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  exerciseMeta: {
    fontSize: 14,
    color: '#94a3b8',
  },
  progressCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(231, 76, 60, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e74c3c',
  },
  progressText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  setsTable: {
    marginBottom: 12,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 8,
  },
  tableHeaderText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#94a3b8',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 4,
  },
  tableRowActive: {
    backgroundColor: 'rgba(231, 76, 60, 0.1)',
  },
  tableRowCompleted: {
    backgroundColor: 'rgba(39, 174, 96, 0.1)',
  },
  setNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginHorizontal: 4,
  },
  checkButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  restInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  restText: {
    fontSize: 13,
    color: '#94a3b8',
  },
  notesSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  notesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  notesInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
    color: '#fff',
    minHeight: 100,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    paddingTop: 10,
  },
  finishButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  finishButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 10,
  },
  finishButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  finishModalContent: {
    width: '85%',
    borderRadius: 24,
    overflow: 'hidden',
  },
  finishModalGradient: {
    padding: 30,
    alignItems: 'center',
  },
  finishModalTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 20,
    marginBottom: 12,
  },
  finishModalText: {
    fontSize: 16,
    color: '#94a3b8',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  confirmButton: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
  },
  confirmButtonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  cancelButton: {
    paddingVertical: 12,
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#94a3b8',
  },
});
