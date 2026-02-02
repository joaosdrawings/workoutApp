import React, { useState } from 'react';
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
import { WorkoutPlan } from '../types';

interface WorkoutPlansScreenProps {
  navigation: any;
}

export default function WorkoutPlansScreen({ navigation }: WorkoutPlansScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<WorkoutPlan | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const filters = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredPlans = workoutPlans.filter((plan) => {
    const matchesFilter = selectedFilter === 'All' || plan.difficulty === selectedFilter;
    const matchesSearch = plan.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         plan.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handlePlanPress = (plan: WorkoutPlan) => {
    setSelectedPlan(plan);
    setModalVisible(true);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return '#27ae60';
      case 'Intermediate':
        return '#f39c12';
      case 'Advanced':
        return '#e74c3c';
      default:
        return '#94a3b8';
    }
  };

  return (
    <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Workout Plans</Text>
        <Text style={styles.headerSubtitle}>Find your perfect routine</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#94a3b8" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search plans..."
          placeholderTextColor="#64748b"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Filter Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
      >
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterButton,
              selectedFilter === filter && styles.filterButtonActive,
            ]}
            onPress={() => setSelectedFilter(filter)}
          >
            <Text
              style={[
                styles.filterText,
                selectedFilter === filter && styles.filterTextActive,
              ]}
            >
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Plans List */}
      <ScrollView style={styles.plansList} showsVerticalScrollIndicator={false}>
        {filteredPlans.map((plan) => (
          <TouchableOpacity
            key={plan.id}
            style={styles.planCard}
            onPress={() => handlePlanPress(plan)}
          >
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.04)']}
              style={styles.planCardGradient}
            >
              <View style={styles.planCardHeader}>
                <View style={styles.planCardTitleContainer}>
                  <Text style={styles.planCardTitle}>{plan.name}</Text>
                  <View
                    style={[
                      styles.difficultyBadge,
                      { backgroundColor: getDifficultyColor(plan.difficulty) + '30' },
                    ]}
                  >
                    <Text
                      style={[
                        styles.difficultyText,
                        { color: getDifficultyColor(plan.difficulty) },
                      ]}
                    >
                      {plan.difficulty}
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={24} color="#94a3b8" />
              </View>

              <Text style={styles.planDescription} numberOfLines={2}>
                {plan.description}
              </Text>

              <View style={styles.planMetaContainer}>
                <View style={styles.metaItem}>
                  <Ionicons name="time-outline" size={18} color="#e74c3c" />
                  <Text style={styles.metaText}>{plan.duration}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="calendar-outline" size={18} color="#3498db" />
                  <Text style={styles.metaText}>{plan.daysPerWeek}x / week</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="fitness-outline" size={18} color="#f39c12" />
                  <Text style={styles.metaText}>{plan.exercises.length} exercises</Text>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Plan Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <LinearGradient
              colors={['#1a1a2e', '#16213e']}
              style={styles.modalGradient}
            >
              {/* Modal Header */}
              <View style={styles.modalHeader}>
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={styles.closeButton}
                >
                  <Ionicons name="close" size={28} color="#fff" />
                </TouchableOpacity>
              </View>

              {selectedPlan && (
                <ScrollView showsVerticalScrollIndicator={false}>
                  <View style={styles.modalBody}>
                    <Text style={styles.modalTitle}>{selectedPlan.name}</Text>
                    <View
                      style={[
                        styles.modalDifficultyBadge,
                        { backgroundColor: getDifficultyColor(selectedPlan.difficulty) + '30' },
                      ]}
                    >
                      <Text
                        style={[
                          styles.modalDifficultyText,
                          { color: getDifficultyColor(selectedPlan.difficulty) },
                        ]}
                      >
                        {selectedPlan.difficulty}
                      </Text>
                    </View>

                    <Text style={styles.modalDescription}>{selectedPlan.description}</Text>

                    <View style={styles.modalMetaContainer}>
                      <View style={styles.modalMetaItem}>
                        <Ionicons name="time-outline" size={24} color="#e74c3c" />
                        <Text style={styles.modalMetaLabel}>Duration</Text>
                        <Text style={styles.modalMetaValue}>{selectedPlan.duration}</Text>
                      </View>
                      <View style={styles.modalMetaItem}>
                        <Ionicons name="calendar-outline" size={24} color="#3498db" />
                        <Text style={styles.modalMetaLabel}>Frequency</Text>
                        <Text style={styles.modalMetaValue}>{selectedPlan.daysPerWeek}x / week</Text>
                      </View>
                      <View style={styles.modalMetaItem}>
                        <Ionicons name="fitness-outline" size={24} color="#f39c12" />
                        <Text style={styles.modalMetaLabel}>Exercises</Text>
                        <Text style={styles.modalMetaValue}>{selectedPlan.exercises.length}</Text>
                      </View>
                    </View>

                    <Text style={styles.exercisesTitle}>Exercises</Text>
                    {selectedPlan.exercises.map((workoutExercise, index) => (
                      <View key={index} style={styles.exerciseCard}>
                        <View style={styles.exerciseNumber}>
                          <Text style={styles.exerciseNumberText}>{index + 1}</Text>
                        </View>
                        <View style={styles.exerciseInfo}>
                          <Text style={styles.exerciseName}>{workoutExercise.exercise.name}</Text>
                          <Text style={styles.exerciseMeta}>
                            {workoutExercise.sets} sets × {workoutExercise.reps} reps
                          </Text>
                          <Text style={styles.exerciseRest}>
                            Rest: {workoutExercise.rest}s
                          </Text>
                        </View>
                        <View style={styles.exerciseMuscle}>
                          <Text style={styles.exerciseMuscleText}>
                            {workoutExercise.exercise.muscleGroup}
                          </Text>
                        </View>
                      </View>
                    ))}
                  </View>

                  <TouchableOpacity
                    style={styles.startButton}
                    onPress={() => {
                      setModalVisible(false);
                      navigation.navigate('ActiveWorkout');
                    }}
                  >
                    <LinearGradient
                      colors={['#e74c3c', '#c0392b']}
                      style={styles.startButtonGradient}
                    >
                      <Ionicons name="play-circle" size={24} color="#fff" />
                      <Text style={styles.startButtonText}>Start This Plan</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </ScrollView>
              )}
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
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#94a3b8',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    marginHorizontal: 20,
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#fff',
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginRight: 10,
  },
  filterButtonActive: {
    backgroundColor: '#e74c3c',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#94a3b8',
  },
  filterTextActive: {
    color: '#fff',
  },
  plansList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  planCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  planCardGradient: {
    padding: 20,
  },
  planCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  planCardTitleContainer: {
    flex: 1,
  },
  planCardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  difficultyBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '600',
  },
  planDescription: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 16,
    lineHeight: 20,
  },
  planMetaContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 13,
    color: '#fff',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    height: '90%',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: 'hidden',
  },
  modalGradient: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBody: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  modalDifficultyBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 16,
  },
  modalDifficultyText: {
    fontSize: 14,
    fontWeight: '600',
  },
  modalDescription: {
    fontSize: 16,
    color: '#94a3b8',
    lineHeight: 24,
    marginBottom: 24,
  },
  modalMetaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  modalMetaItem: {
    alignItems: 'center',
  },
  modalMetaLabel: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 8,
  },
  modalMetaValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 4,
  },
  exercisesTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  exerciseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  exerciseNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e74c3c',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  exerciseNumberText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  exerciseMeta: {
    fontSize: 13,
    color: '#94a3b8',
    marginBottom: 2,
  },
  exerciseRest: {
    fontSize: 12,
    color: '#64748b',
  },
  exerciseMuscle: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: 'rgba(52, 152, 219, 0.2)',
    borderRadius: 8,
  },
  exerciseMuscleText: {
    fontSize: 11,
    color: '#3498db',
    fontWeight: '600',
  },
  startButton: {
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  startButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 10,
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});
