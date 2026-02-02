import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ navigation }: any) {
  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          // Clear auth state - this would be handled by App.tsx
          navigation.getParent()?.getParent()?.setOptions({
            userProfile: null,
          });
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* User Info Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person-circle" size={80} color="#999" />
          </View>
          <Text style={styles.userName}>John Doe</Text>
          <Text style={styles.userStats}>Level 5 • Member since 2024</Text>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>156</Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>1,240</Text>
            <Text style={styles.statLabel}>Total Sets</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>89</Text>
            <Text style={styles.statLabel}>Days Streak</Text>
          </View>
        </View>

        {/* Personal Records */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="trophy" size={20} color="#000" />
            <Text style={styles.sectionTitle}>Personal Records</Text>
          </View>
          <View style={styles.recordCard}>
            <View>
              <Text style={styles.recordExercise}>Bench Press</Text>
              <Text style={styles.recordValue}>315 lbs</Text>
            </View>
            <Text style={styles.recordDate}>2 weeks ago</Text>
          </View>
          <View style={styles.recordCard}>
            <View>
              <Text style={styles.recordExercise}>Deadlift</Text>
              <Text style={styles.recordValue}>495 lbs</Text>
            </View>
            <Text style={styles.recordDate}>3 weeks ago</Text>
          </View>
          <View style={styles.recordCard}>
            <View>
              <Text style={styles.recordExercise}>Squat</Text>
              <Text style={styles.recordValue}>405 lbs</Text>
            </View>
            <Text style={styles.recordDate}>1 week ago</Text>
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="star" size={20} color="#000" />
            <Text style={styles.sectionTitle}>Achievements</Text>
          </View>
          <View style={styles.achievementsGrid}>
            <View style={styles.achievementBadge}>
              <Text style={styles.badgeIcon}>🔥</Text>
              <Text style={styles.badgeLabel}>7 Day Streak</Text>
            </View>
            <View style={styles.achievementBadge}>
              <Text style={styles.badgeIcon}>💪</Text>
              <Text style={styles.badgeLabel}>100 Workouts</Text>
            </View>
            <View style={styles.achievementBadge}>
              <Text style={styles.badgeIcon}>⭐</Text>
              <Text style={styles.badgeLabel}>PR Master</Text>
            </View>
            <View style={styles.achievementBadge}>
              <Text style={styles.badgeIcon}>🎯</Text>
              <Text style={styles.badgeLabel}>Goal Crusher</Text>
            </View>
          </View>
        </View>

        {/* Weekly Progress */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="bar-chart" size={20} color="#000" />
            <Text style={styles.sectionTitle}>Weekly Progress</Text>
          </View>
          <View style={styles.weekChart}>
            <View style={styles.dayChart}>
              <Text style={styles.dayLabel}>Mon</Text>
              <View style={[styles.bar, { height: 60 }]} />
            </View>
            <View style={styles.dayChart}>
              <Text style={styles.dayLabel}>Tue</Text>
              <View style={[styles.bar, { height: 80 }]} />
            </View>
            <View style={styles.dayChart}>
              <Text style={styles.dayLabel}>Wed</Text>
              <View style={[styles.bar, { height: 40 }]} />
            </View>
            <View style={styles.dayChart}>
              <Text style={styles.dayLabel}>Thu</Text>
              <View style={[styles.bar, { height: 90 }]} />
            </View>
            <View style={styles.dayChart}>
              <Text style={styles.dayLabel}>Fri</Text>
              <View style={[styles.bar, { height: 70 }]} />
            </View>
            <View style={styles.dayChart}>
              <Text style={styles.dayLabel}>Sat</Text>
              <View style={[styles.bar, { height: 85 }]} />
            </View>
            <View style={styles.dayChart}>
              <Text style={styles.dayLabel}>Sun</Text>
              <View style={[styles.bar, { height: 55 }]} />
            </View>
          </View>
        </View>

        {/* Menu */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Ionicons name="settings" size={20} color="#000" />
              <Text style={styles.menuText}>Settings</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Ionicons name="help-circle" size={20} color="#000" />
              <Text style={styles.menuText}>Help & Support</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Ionicons name="document-text" size={20} color="#000" />
              <Text style={styles.menuText}>Privacy Policy</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <View style={styles.logoutSection}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out" size={20} color="#f00" />
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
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
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
  },
  userCard: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
  },
  avatarContainer: {
    marginBottom: 16,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  userStats: {
    fontSize: 14,
    color: '#999',
  },
  statsGrid: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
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
  section: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  recordCard: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
  },
  recordExercise: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  recordValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  recordDate: {
    fontSize: 12,
    color: '#999',
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  achievementBadge: {
    width: '48%',
    backgroundColor: '#fff',
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
  },
  badgeIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  badgeLabel: {
    fontSize: 12,
    textAlign: 'center',
    color: '#000',
    fontWeight: '600',
  },
  weekChart: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 20,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 180,
    borderWidth: 1,
    borderColor: '#eee',
    gap: 4,
  },
  dayChart: {
    flex: 1,
    alignItems: 'center',
  },
  bar: {
    width: '100%',
    backgroundColor: '#000',
    marginBottom: 8,
  },
  dayLabel: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuText: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
  logoutSection: {
    marginHorizontal: 20,
    marginVertical: 30,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingVertical: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: '#f00',
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#f00',
  },
});
