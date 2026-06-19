import React from 'react';
import { View, Text, TextInput, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Camera, Trophy, Flame } from 'lucide-react-native';
import { colors } from '../theme';

interface ProfileCardProps {
  userName: string;
  setUserName: (name: string) => void;
  userAvatar: string;
  onEditAvatar: () => void;
}

export function ProfileCard({ userName, setUserName, userAvatar, onEditAvatar }: ProfileCardProps) {
  return (
    <View style={styles.profileCard}>
      <TouchableOpacity 
        style={styles.avatarContainer}
        onPress={onEditAvatar}
      >
        <Image 
          source={{ uri: userAvatar }}
          style={styles.avatar}
        />
        <View style={styles.avatarEditBadge}>
          <Camera size={12} color="white" />
        </View>
      </TouchableOpacity>
      <View style={styles.profileInfo}>
        <TextInput 
          style={styles.profileNameInput}
          value={userName}
          onChangeText={setUserName}
          placeholder="Enter your name"
          placeholderTextColor={colors["on-surface-variant"]}
        />
        <View style={styles.badgesContainer}>
          <View style={styles.badge}>
            <Trophy size={12} color={colors.terracotta} />
            <Text style={styles.badgeText}>Rank #12</Text>
          </View>
          <View style={styles.badge}>
            <Flame size={12} color={colors["majorelle-blue"]} />
            <Text style={styles.badgeText}>2,840 pts</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    backgroundColor: colors["ivory-surface"],
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(236,231,225,0.6)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 32,
  },
  avatarContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors["majorelle-blue"],
    position: 'relative',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarEditBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: colors["majorelle-blue"],
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.surface,
  },
  profileInfo: {
    flex: 1,
  },
  profileNameInput: {
    fontFamily: 'Noto Sans Arabic',
    fontSize: 20,
    color: colors["ink-primary"],
    padding: 0,
    margin: 0,
  },
  badgesContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors["surface-container-highest"],
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    fontFamily: 'Inter',
    color: colors["ink-primary"],
    fontSize: 10,
  },
});
