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

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Workout Plans</Text>
        <Text style={styles.headerSubtitle}>Find your perfect routine</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search plans..."
          placeholderTextColor="#999"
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
            <View style={styles.planCardHeader}>
              <View style={styles.planCardTitleContainer}>
                <Text style={styles.planCardTitle}>{plan.name}</Text>
                <View style={styles.difficultyBadge}>
                  <Text style={styles.difficultyText}>{plan.difficulty}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#666" />
            </View>

            <Text style={styles.planDescription} numberOfLines={2}>
              {plan.description}
            </Text>

            <View style={styles.planMetaContainer}>
              <Text style={styles.metaText}>{plan.duration}</Text>
              <Text style={styles.metaText}>{plan.daysPerWeek}x / week</Text>
              <Text style={styles.metaText}>{plan.exercises.length} exercises</Text>
            </View>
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
            <View style={styles.modalHeader}>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={28} color="#000" />
              </TouchableOpacity>
            </View>

            {selectedPlan && (
              <ScrollView showsVerticalScrollIndicator={false} style={styles.modalBody}>
                <Text style={styles.modalTitle}>{selectedPlan.name}</Text>
                <View style={styles.modalDifficultyBadge}>
                  <Text style={styles.modalDifficultyText}>{selectedPlan.difficulty}</Text>
                </View>

                <Text style={styles.modalDescription}>{selectedPlan.description}</Text>

                <View style={styles.modalMetaContainer}>
                  <View style={styles.modalMetaItem}>
                    <Text style={styles.modalMetaLabel}>Duration</Text>
                    <Text style={styles.modalMetaValue}>{selectedPlan.duration}</Text>
                  </View>
                  <View style={styles.modalMetaItem}>
                    <Text style={styles.modalMetaLabel}>Frequency</Text>
                    <Text style={styles.modalMetaValue}>{selectedPlan.daysPerWeek}x / week</Text>
                  </View>
                  <View style={styles.modalMetaItem}>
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
                      <Text style={styles.exerciseRest}>Rest: {workoutExercise.rest}s</Text>
                    </View>
                  </View>
                ))}

                <TouchableOpacity
                  style={styles.startButton}
                  onPress={() => {
                    setModalVisible(false);
                    navigation.navigate('ActiveWorkout');
                  }}
                >
                  <Ionicons name="play-circle" size={24} color="#fff" />
                  <Text style={styles.startButtonText}>Start This Plan</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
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
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#999',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginVertical: 15,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#000',
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eee',
    marginRight: 10,
  },
  filterButtonActive: {
    backgroundColor: '#000',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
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
    padding: 16,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eee',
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
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  difficultyBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: '#f0f0f0',
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  planDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    lineHeight: 20,
  },
  planMetaContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  metaText: {
    fontSize: 13,
    color: '#999',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    height: '90%',
    backgroundColor: '#fff',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBody: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 12,
  },
  modalDifficultyBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#f0f0f0',
    marginBottom: 16,
  },
  modalDifficultyText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  modalDescription: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 24,
  },
  modalMetaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#eee',
    padding: 20,
    marginBottom: 24,
  },
  modalMetaItem: {
    alignItems: 'center',
  },
  modalMetaLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  modalMetaValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  exercisesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 12,
  },
  exerciseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#eee',
    padding: 12,
    marginBottom: 10,
  },
  exerciseNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#000',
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
    color: '#000',
    marginBottom: 4,
  },
  exerciseMeta: {
    fontSize: 13,
    color: '#999',
    marginBottom: 2,
  },
  exerciseRest: {
    fontSize: 12,
    color: '#999',
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000',
    paddingVertical: 16,
    marginTop: 20,
    marginBottom: 40,
    gap: 10,
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});
