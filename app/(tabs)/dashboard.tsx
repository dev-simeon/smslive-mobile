import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../../lib/AuthContext';
import { Colors } from '../../src/constants/Colors';
import { Sizes } from '../../src/constants/Sizes';

export default function DashboardScreen() {
  const { user } = useAuth();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.nameText}>{user?.firstName || 'SMSLive247 User'}! 👋</Text>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{user?.balance || 0}</Text>
            <Text style={styles.statLabel}>SMS Credits</Text>
          </View>
          
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>5,847</Text>
            <Text style={styles.statLabel}>Sent This Month</Text>
          </View>
        </View>

        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <View style={styles.actionCard}>
            <Text style={styles.actionTitle}>📱 Send SMS</Text>
            <Text style={styles.actionDescription}>Send SMS messages to your contacts</Text>
          </View>
          
          <View style={styles.actionCard}>
            <Text style={styles.actionTitle}>📊 View Messages</Text>
            <Text style={styles.actionDescription}>Check your message history and delivery status</Text>
          </View>
          
          <View style={styles.actionCard}>
            <Text style={styles.actionTitle}>👤 Manage Profile</Text>
            <Text style={styles.actionDescription}>Update your account settings and preferences</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    padding: Sizes.xl,
  },
  welcomeSection: {
    marginBottom: Sizes.xxl,
  },
  welcomeText: {
    fontSize: Sizes.fontSize.xl,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  nameText: {
    fontSize: Sizes.fontSize.xxxl,
    color: Colors.text,
    fontWeight: '800',
    marginTop: Sizes.xs,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: Sizes.md,
    marginBottom: Sizes.xxxl,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.xl,
    alignItems: 'center',
    elevation: 2,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.textLight,
    marginBottom: Sizes.xs,
  },
  statLabel: {
    fontSize: Sizes.fontSize.md,
    color: Colors.textLight,
    fontWeight: '500',
    opacity: 0.9,
  },
  quickActionsContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: Sizes.fontSize.xl,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Sizes.lg,
  },
  actionCard: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.xl,
    marginBottom: Sizes.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  actionTitle: {
    fontSize: Sizes.fontSize.lg,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Sizes.sm,
  },
  actionDescription: {
    fontSize: Sizes.fontSize.md,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});