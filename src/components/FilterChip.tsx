import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

interface FilterChipProps {
  label: string;
  isActive: boolean;
  onPress: () => void;
}

export function FilterChip({ label, isActive, onPress }: FilterChipProps) {
  return (
    <TouchableOpacity 
      style={isActive ? styles.filterChipActive : styles.filterChip} 
      onPress={onPress}
    >
      <Text style={isActive ? styles.filterChipTextActive : styles.filterChipText}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  filterChipActive: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    backgroundColor: colors["majorelle-blue"],
    borderRadius: 16,
    marginRight: 8,
  },
  filterChipTextActive: {
    color: "white",
    fontFamily: "Inter",
    fontSize: 12,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    backgroundColor: colors["ivory-surface"],
    borderWidth: 1,
    borderColor: "rgba(193, 199, 209, 0.6)",
    borderRadius: 16,
    marginRight: 8,
  },
  filterChipText: {
    color: colors["on-surface-variant"],
    fontFamily: "Inter",
    fontSize: 12,
  },
});
