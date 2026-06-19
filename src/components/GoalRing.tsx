import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors } from '../theme';

interface GoalRingProps {
  progressPercent: number;
}

export function GoalRing({ progressPercent }: GoalRingProps) {
  const radius = 28;
  const strokeWidth = 6;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <View style={styles.progressRingContainer}>
      <Svg width={64} height={64} viewBox="0 0 64 64">
        <Circle
          cx="32"
          cy="32"
          r={radius}
          stroke={colors["surface-container-high"]}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx="32"
          cy="32"
          r={radius}
          stroke={colors["majorelle-blue"]}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          rotation="-90"
          origin="32, 32"
        />
      </Svg>
      <View style={styles.progressRingTextContainer}>
        <Text style={styles.progressRingText}>{progressPercent}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  progressRingContainer: {
    position: "relative",
    width: 64,
    height: 64,
    alignItems: "center",
    justifyContent: "center",
  },
  progressRingTextContainer: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  progressRingText: {
    fontWeight: "bold",
    fontSize: 12,
    color: colors["majorelle-blue"],
  },
});
