import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

interface StatBoxProps {
  value: string | number;
  label: string;
  icon: React.ReactNode;
}

export function StatBox({ value, label, icon }: StatBoxProps) {
  return (
    <View style={styles.statBox}>
      <View style={styles.statIcon}>{icon}</View>
      <Text style={styles.statBoxNumber}>{value}</Text>
      <Text style={styles.statBoxLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  statBox: {
    flex: 1,
    backgroundColor: colors["ivory-surface"],
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.6)",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  statIcon: {
    marginBottom: 6,
  },
  statBoxNumber: {
    fontFamily: "Inter",
    fontSize: 18,
    letterSpacing: -0.5,
    color: colors["ink-primary"],
  },
  statBoxLabel: {
    fontFamily: "Inter",
    fontSize: 11,
    color: colors["on-surface-variant"],
    textTransform: "uppercase",
  },
});
