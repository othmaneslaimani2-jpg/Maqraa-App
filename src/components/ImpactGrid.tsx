import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BookOpen, Clock, Flame } from 'lucide-react-native';
import { colors } from '../theme';

interface ImpactGridProps {
  finishedBooks: number;
  totalPages: number;
  readingHours: number;
  dayStreak: number;
}

export function ImpactGrid({ finishedBooks, totalPages, readingHours, dayStreak }: ImpactGridProps) {
  return (
    <View style={styles.impactGrid}>
      <View style={[styles.impactBox, styles.impactBoxBlue]}>
        <BookOpen size={20} color={colors["majorelle-blue"]} style={styles.impactIcon} />
        <Text style={styles.impactNumber}>{finishedBooks}</Text>
        <Text style={styles.impactLabel}>Books Read</Text>
      </View>
      <View style={[styles.impactBox, styles.impactBoxOrange]}>
        <Text style={styles.impactIconText}>Pg</Text>
        <Text style={styles.impactNumber}>{totalPages}</Text>
        <Text style={styles.impactLabel}>Total Pages</Text>
      </View>
      <View style={[styles.impactBox, styles.impactBoxGreen]}>
        <Clock size={20} color="#004d35" style={styles.impactIcon} />
        <Text style={styles.impactNumber}>{readingHours}h</Text>
        <Text style={styles.impactLabel}>Reading Time</Text>
      </View>
      <View style={[styles.impactBox, styles.impactBoxGray]}>
        <Flame size={20} color={colors.terracotta} style={styles.impactIcon} />
        <Text style={styles.impactNumber}>{dayStreak}</Text>
        <Text style={styles.impactLabel}>Day Streak</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  impactGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  impactBox: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  impactBoxBlue: {
    backgroundColor: 'rgba(28, 93, 153, 0.1)',
    borderColor: 'rgba(28, 93, 153, 0.2)',
  },
  impactBoxOrange: {
    backgroundColor: 'rgba(201, 106, 61, 0.1)',
    borderColor: 'rgba(201, 106, 61, 0.2)',
  },
  impactBoxGreen: {
    backgroundColor: 'rgba(123, 200, 164, 0.1)',
    borderColor: 'rgba(123, 200, 164, 0.2)',
  },
  impactBoxGray: {
    backgroundColor: colors["surface-container-high"],
    borderColor: colors["surface-container-highest"],
  },
  impactIcon: {
    marginBottom: 8,
  },
  impactIconText: {
    fontFamily: 'Noto Sans Arabic',
    fontSize: 20,
    color: colors.terracotta,
    marginBottom: 8,
  },
  impactNumber: {
    fontFamily: 'Noto Sans Arabic',
    fontSize: 24,
    color: colors["ink-primary"],
  },
  impactLabel: {
    fontFamily: 'Inter',
    fontSize: 11,
    color: colors["on-surface-variant"],
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
