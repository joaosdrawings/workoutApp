import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { workoutPlans } from '../data/mockData';

const { width } = Dimensions.get('window');

interface HomeScreenProps {
  navigation: any;
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const quickStats = [
    { label: 'Workouts', value: '24', icon: 'barbell' as const, color: '#e74c3c' },
    { label: 'This Week', value: '4', icon: 'calendar' as const, color: '#3498db' },
    { label: 'Streak', value: '12', icon: 'flame' as const, color: '#f39c12' },
    { label: 'Total Time', value: '18h', icon: 'time' as const, color: '#9b59b6' },
  ];

  const recentWorkouts = [
    { name: 'Push Day', date: 'Today, 9:30 AM', duration: '55 min', exercises: 8 },
    { name: 'Leg Day', date: 'Yesterday', duration: '48 min', exercises: 6 },
    { name: 'Pull Day', date: '2 days ago', duration: '52 min', exercises: 7 },
  ];

  return (
    <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome Back!</Text>
            <Text style={styles.userName}>Ready to crush it?</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color="#fff" />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          {quickStats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <View style={[styles.statIconContainer, { backgroundColor: stat.color + '20' }]}>
                <Ionicons name={stat.icon} size={24} color={stat.color} />
              </View>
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
              style={styles.actionButton}
              onPress={() => navigation.navigate('ActiveWorkout')}
            >
              <LinearGradient
                colors={['#e74c3c', '#c0392b']}
                style={styles.actionButtonGradient}
              >
                <Ionicons name="play-circle" size={32} color="#fff" />
                <Text style={styles.actionButtonText}>Start Workout</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('WorkoutPlans')}
            >
              <LinearGradient
                colors={['#3498db', '#2980b9']}
                style={styles.actionButtonGradient}
              >
                <Ionicons name="calendar" size={32} color="#fff" />
                <Text style={styles.actionButtonText}>Browse Plans</Text>
              </LinearGradient>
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
                <LinearGradient
                  colors={['rgba(231, 76, 60, 0.8)', 'rgba(192, 57, 43, 0.8)']}
                  style={styles.planCardGradient}
                >
                  <View style={styles.planBadge}>
                    <Text style={styles.planBadgeText}>{plan.difficulty}</Text>
                  </View>
                  <Text style={styles.planName}>{plan.name}</Text>
                  <Text style={styles.planDescription} numberOfLines={2}>
                    {plan.description}
                  </Text>
                  <View style={styles.planMeta}>
                    <View style={styles.planMetaItem}>
                      <Ionicons name="time-outline" size={16} color="#fff" />
                      <Text style={styles.planMetaText}>{plan.duration}</Text>
                    </View>
                    <View style={styles.planMetaItem}>
                      <Ionicons name="fitness-outline" size={16} color="#fff" />
                      <Text style={styles.planMetaText}>{plan.exercises.length} exercises</Text>
                    </View>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Recent Workouts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Workouts</Text>
          {recentWorkouts.map((workout, index) => (
            <TouchableOpacity key={index} style={styles.recentCard}>
              <View style={styles.recentIconContainer}>
                <Ionicons name="barbell" size={24} color="#e74c3c" />
              </View>
              <View style={styles.recentContent}>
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

        {/* Motivation Quote */}
        <View style={styles.quoteContainer}>
          <Ionicons name="quote" size={24} color="#e74c3c" style={styles.quoteIcon} />
          <Text style={styles.quoteText}>
            "The only bad workout is the one that didn't happen."
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
  },
  greeting: {
    fontSize: 16,
    color: '#94a3b8',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 4,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#e74c3c',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    color: '#94a3b8',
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
    color: '#fff',
    marginBottom: 16,
  },
  seeAll: {
    fontSize: 14,
    color: '#e74c3c',
    fontWeight: '600',
  },
  actionContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  actionButtonGradient: {
    padding: 20,
    alignItems: 'center',
    gap: 8,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  planCard: {
    width: width * 0.7,
    marginRight: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  planCardGradient: {
    padding: 20,
    minHeight: 200,
  },
  planBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 12,
  },
  planBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  planName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  planDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 16,
    lineHeight: 20,
  },
  planMeta: {
    flexDirection: 'row',
    gap: 16,
  },
  planMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  planMetaText: {
    color: '#fff',
    fontSize: 13,
  },
  recentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  recentIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(231, 76, 60, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  recentContent: {
    flex: 1,
  },
  recentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  recentMeta: {
    fontSize: 13,
    color: '#94a3b8',
  },
  recentStats: {
    alignItems: 'flex-end',
  },
  recentDuration: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e74c3c',
    marginBottom: 2,
  },
  recentExercises: {
    fontSize: 12,
    color: '#94a3b8',
  },
  quoteContainer: {
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 20,
    backgroundColor: 'rgba(231, 76, 60, 0.1)',
    borderLeftWidth: 4,
    borderLeftColor: '#e74c3c',
    borderRadius: 12,
  },
  quoteIcon: {
    marginBottom: 8,
  },
  quoteText: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#fff',
    lineHeight: 24,
  },
});
