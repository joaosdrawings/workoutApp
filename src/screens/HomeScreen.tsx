import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { workoutPlans } from '../data/mockData';

const { width } = Dimensions.get('window');

interface HomeScreenProps {
  navigation: any;
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const quickStats = [
    { label: 'Workouts', value: '24', icon: 'barbell' as const },
    { label: 'This Week', value: '4', icon: 'calendar' as const },
    { label: 'Streak', value: '12', icon: 'flame' as const },
    { label: 'Total Time', value: '18h', icon: 'time' as const },
  ];

  const recentWorkouts = [
    { name: 'Push Day', date: 'Today, 9:30 AM', duration: '55 min', exercises: 8 },
    { name: 'Leg Day', date: 'Yesterday', duration: '48 min', exercises: 6 },
    { name: 'Pull Day', date: '2 days ago', duration: '52 min', exercises: 7 },
  ];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome Back!</Text>
            <Text style={styles.userName}>Ready to crush it?</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          {quickStats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Ionicons name={stat.icon} size={24} color="#000" />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionContainer}>
            <TouchableOpacity
              style={[styles.actionButton, styles.actionButtonPrimary]}
              onPress={() => navigation.navigate('ActiveWorkout')}
            >
              <Ionicons name="play-circle" size={32} color="#fff" />
              <Text style={styles.actionButtonText}>Start Workout</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, styles.actionButtonSecondary]}
              onPress={() => navigation.navigate('WorkoutPlans')}
            >
              <Ionicons name="calendar" size={32} color="#000" />
              <Text style={styles.actionButtonText}>Browse Plans</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Featured Plans */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Plans</Text>
            <TouchableOpacity onPress={() => navigation.navigate('WorkoutPlans')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {workoutPlans.slice(0, 3).map((plan) => (
              <TouchableOpacity
                key={plan.id}
                style={styles.planCard}
                onPress={() => navigation.navigate('WorkoutPlans')}
              >
                <Text style={styles.planName}>{plan.name}</Text>
                <Text style={styles.planDescription} numberOfLines={2}>
                  {plan.description}
                </Text>
                <View style={styles.planMeta}>
                  <Text style={styles.planMetaText}>{plan.duration}</Text>
                  <Text style={styles.planMetaText}>{plan.exercises.length} exercises</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Recent Workouts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Workouts</Text>
          {recentWorkouts.map((workout, index) => (
            <TouchableOpacity key={index} style={styles.recentCard}>
              <View>
                <Text style={styles.recentName}>{workout.name}</Text>
                <Text style={styles.recentMeta}>{workout.date}</Text>
              </View>
              <View style={styles.recentStats}>
                <Text style={styles.recentDuration}>{workout.duration}</Text>
                <Text style={styles.recentExercises}>{workout.exercises} exercises</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  greeting: {
    fontSize: 16,
    color: '#999',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 4,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginVertical: 8,
  },
  statLabel: {
    fontSize: 11,
    color: '#999',
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
  },
  seeAll: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  actionContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  actionButtonPrimary: {
    backgroundColor: '#000',
  },
  actionButtonSecondary: {
    backgroundColor: '#fff',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  planCard: {
    width: width * 0.7,
    marginRight: 16,
    padding: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  planName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  planDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    lineHeight: 20,
  },
  planMeta: {
    flexDirection: 'row',
    gap: 12,
  },
  planMetaText: {
    color: '#999',
    fontSize: 13,
  },
  recentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eee',
    padding: 16,
    marginBottom: 12,
  },
  recentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  recentMeta: {
    fontSize: 13,
    color: '#999',
  },
  recentStats: {
    alignItems: 'flex-end',
  },
  recentDuration: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 2,
  },
  recentExercises: {
    fontSize: 12,
    color: '#999',
  },
});
