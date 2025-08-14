import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../../lib/AuthContext';
import { Colors } from '../../src/constants/Colors';
import { Sizes } from '../../src/constants/Sizes';
import Button from '../components/Button';

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: logout,
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Feather name="user" size={48} color={Colors.primary} />
          </View>
          <Text style={styles.name}>{user?.firstName} {user?.lastName}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          {user?.verified && (
            <View style={styles.verifiedBadge}>
              <Feather name="check-circle" size={16} color={Colors.success} />
              <Text style={styles.verifiedText}>Verified Account</Text>
            </View>
          )}
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Phone Number</Text>
            <Text style={styles.infoValue}>{user?.phone || 'Not provided'}</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>SMS Credits Balance</Text>
            <Text style={styles.infoValue}>{user?.balance || 0}</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Account Status</Text>
            <Text style={styles.infoValue}>{user?.status || 'Unknown'}</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Member Since</Text>
            <Text style={styles.infoValue}>
              {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
            </Text>
          </View>
        </View>

        <Button
          title="Sign Out"
          onPress={handleLogout}
          variant="outline"
          size="large"
          style={styles.logoutButton}
        />
      </View>
    </View>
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
  profileHeader: {
    alignItems: 'center',
    marginBottom: Sizes.xxxl,
    paddingVertical: Sizes.xl,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: `${Colors.primary}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Sizes.lg,
    borderWidth: 3,
    borderColor: Colors.primary,
  },
  name: {
    fontSize: Sizes.fontSize.xxxl,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: Sizes.xs,
  },
  email: {
    fontSize: Sizes.fontSize.lg,
    color: Colors.textSecondary,
    marginBottom: Sizes.md,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${Colors.success}15`,
    paddingHorizontal: Sizes.md,
    paddingVertical: Sizes.xs,
    borderRadius: Sizes.borderRadius.round,
    borderWidth: 1,
    borderColor: `${Colors.success}30`,
  },
  verifiedText: {
    color: Colors.success,
    fontSize: Sizes.fontSize.sm,
    fontWeight: '600',
    marginLeft: Sizes.xs,
  },
  infoSection: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.xl,
    marginBottom: Sizes.xxxl,
  },
  infoItem: {
    marginBottom: Sizes.lg,
  },
  infoLabel: {
    fontSize: Sizes.fontSize.sm,
    color: Colors.textSecondary,
    fontWeight: '600',
    marginBottom: Sizes.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    fontSize: Sizes.fontSize.lg,
    color: Colors.text,
    fontWeight: '500',
  },
  logoutButton: {
    marginTop: 'auto',
  },
});