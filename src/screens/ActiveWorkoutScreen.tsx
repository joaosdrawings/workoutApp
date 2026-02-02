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

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color="#000" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.planName}>{currentPlan.name}</Text>
          <Text style={styles.timer}>{formatTime(duration)}</Text>
        </View>
        <TouchableOpacity onPress={() => setIsActive(!isActive)}>
          <Ionicons name={isActive ? 'pause' : 'play'} size={24} color="#000" />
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
      </View>

      {/* Exercises List */}
      <ScrollView style={styles.exercisesList} showsVerticalScrollIndicator={false}>
        {exerciseLogs.map((log, exerciseIndex) => {
          const workoutExercise = currentPlan.exercises[exerciseIndex];
          const completedSets = log.sets.filter(s => s.completed).length;
          
          return (
            <View key={log.exerciseId} style={styles.exerciseCard}>
              <View style={styles.exerciseHeader}>
                <View>
                  <Text style={styles.exerciseName}>{log.exerciseName}</Text>
                  <Text style={styles.exerciseMeta}>
                    {workoutExercise.sets} sets × {workoutExercise.reps} reps
                  </Text>
                </View>
                <View style={styles.progressCircle}>
                  <Text style={styles.progressText}>{completedSets}/{log.sets.length}</Text>
                </View>
              </View>

              {/* Sets Table */}
              <View style={styles.setsTable}>
                <View style={styles.tableHeader}>
                  <Text style={[styles.tableHeaderText, { flex: 1 }]}>Set</Text>
                  <Text style={[styles.tableHeaderText, { flex: 2 }]}>Weight</Text>
                  <Text style={[styles.tableHeaderText, { flex: 2 }]}>Reps</Text>
                  <Text style={[styles.tableHeaderText, { flex: 1 }]}>✓</Text>
                </View>

                {log.sets.map((set, setIndex) => (
                  <View key={setIndex} style={styles.tableRow}>
                    <Text style={[styles.setNumber, { flex: 1 }]}>{setIndex + 1}</Text>
                    <TextInput
                      style={[styles.input, { flex: 2 }]}
                      keyboardType="numeric"
                      value={set.weight.toString() || ''}
                      onChangeText={(text) => updateSet(exerciseIndex, setIndex, 'weight', parseInt(text) || 0)}
                      placeholder="0"
                    />
                    <TextInput
                      style={[styles.input, { flex: 2 }]}
                      keyboardType="numeric"
                      value={set.reps.toString() || ''}
                      onChangeText={(text) => updateSet(exerciseIndex, setIndex, 'reps', parseInt(text) || 0)}
                      placeholder="0"
                    />
                    <TouchableOpacity
                      style={[styles.checkButton, { flex: 1 }]}
                      onPress={() => toggleSetComplete(exerciseIndex, setIndex)}
                    >
                      <Ionicons
                        name={set.completed ? 'checkmark-circle' : 'ellipse-outline'}
                        size={24}
                        color={set.completed ? '#000' : '#999'}
                      />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </View>
          );
        })}

        {/* Notes Section */}
        <View style={styles.notesSection}>
          <Text style={styles.notesTitle}>Workout Notes</Text>
          <TextInput
            style={styles.notesInput}
            placeholder="How did it feel?"
            placeholderTextColor="#999"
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
        <TouchableOpacity
          style={styles.finishButton}
          onPress={() => setShowFinishModal(true)}
        >
          <Ionicons name="checkmark-circle" size={24} color="#fff" />
          <Text style={styles.finishButtonText}>Finish Workout</Text>
        </TouchableOpacity>
      </View>

      {/* Finish Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showFinishModal}
        onRequestClose={() => setShowFinishModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.finishModalContent}>
            <Ionicons name="trophy" size={64} color="#000" />
            <Text style={styles.finishModalTitle}>Great Work!</Text>
            <Text style={styles.finishModalText}>
              You completed {getTotalSetsCompleted()} sets in {formatTime(duration)}
            </Text>
            <TouchableOpacity
              style={styles.confirmButton}
              onPress={() => {
                setShowFinishModal(false);
                navigation.goBack();
              }}
            >
              <Text style={styles.confirmButtonText}>Done</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setShowFinishModal(false)}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelButtonText}>Continue Workout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f0f0f0',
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
    color: '#000',
    marginBottom: 4,
  },
  timer: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  statsBanner: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginVertical: 20,
    borderWidth: 1,
    borderColor: '#eee',
    padding: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#eee',
  },
  exercisesList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  exerciseCard: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eee',
    padding: 16,
    marginBottom: 12,
  },
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  exerciseMeta: {
    fontSize: 14,
    color: '#999',
  },
  progressCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#999',
  },
  progressText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
  },
  setsTable: {
    marginBottom: 12,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 8,
  },
  tableHeaderText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    marginBottom: 4,
  },
  setNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#f9f9f9',
    paddingVertical: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#eee',
  },
  checkButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  notesSection: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eee',
    padding: 16,
    marginBottom: 20,
  },
  notesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 12,
  },
  notesInput: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    fontSize: 15,
    color: '#000',
    minHeight: 100,
    borderWidth: 1,
    borderColor: '#eee',
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    paddingTop: 10,
  },
  finishButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000',
    paddingVertical: 16,
    gap: 10,
  },
  finishButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  finishModalContent: {
    width: '85%',
    backgroundColor: '#fff',
    padding: 30,
    alignItems: 'center',
  },
  finishModalTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 20,
    marginBottom: 12,
  },
  finishModalText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  confirmButton: {
    width: '100%',
    backgroundColor: '#000',
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  cancelButton: {
    paddingVertical: 12,
  },
  cancelButtonText: {
    fontSize: 14,
    color: '#666',
  },
});
