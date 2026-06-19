import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Clock, Trash2 } from 'lucide-react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { colors } from '../theme';

interface HistoryItemProps {
  session: {
    id: string;
    duration: number;
    startTime: string;
    pagesRead: number;
  };
  index: number;
  onDelete: () => void;
}

export function HistoryItem({ session, index, onDelete }: HistoryItemProps) {
  return (
    <Animated.View 
      entering={FadeInUp.delay(index * 100).springify()}
      style={styles.historyItem}
    >
      <View style={styles.historyItemLeft}>
        <View style={styles.historyIconContainer}>
          <Clock size={18} color={colors["majorelle-blue"]} />
        </View>
        <View>
          <Text style={styles.historyDuration}>{Math.ceil(session.duration / 60)} minutes</Text>
          <Text style={styles.historyDate}>{new Date(session.startTime).toLocaleDateString()}</Text>
        </View>
      </View>
      <View style={styles.historyItemRight}>
        <Text style={styles.historyPages}>+{session.pagesRead} pgs</Text>
        <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
          <Trash2 size={18} color={colors.terracotta} />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  historyItem: {
    backgroundColor: colors["ivory-surface"],
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors["surface-container-highest"],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  historyItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  historyIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(28, 93, 153, 0.1)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyDuration: {
    fontFamily: 'Inter',
    color: colors["ink-primary"],
    fontWeight: 'bold',
  },
  historyDate: {
    fontSize: 11,
    color: colors["on-surface-variant"],
  },
  historyItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  historyPages: {
    fontFamily: 'Inter',
    color: colors["mint-green"],
    fontWeight: 'bold',
  },
  deleteButton: {
    padding: 6,
    backgroundColor: 'rgba(201, 106, 61, 0.1)',
    borderRadius: 8,
  }
});
