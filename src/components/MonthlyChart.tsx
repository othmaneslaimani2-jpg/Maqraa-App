import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BarChart } from 'lucide-react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { colors } from '../theme';

function AnimatedChartBar({ value, label, delay }: { value: number, label: string, delay: number }) {
  const height = useSharedValue(0);

  useEffect(() => {
    setTimeout(() => {
      height.value = withSpring(value * 20, { damping: 12 });
    }, delay);
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return { height: height.value };
  });

  return (
    <View style={styles.chartBarContainer}>
      <Animated.View style={[styles.chartBar, animatedStyle]} />
      <Text style={styles.chartLabel}>{label}</Text>
    </View>
  );
}

interface MonthlyChartProps {
  data: Array<{ label: string; value: number }>;
}

export function MonthlyChart({ data }: MonthlyChartProps) {
  return (
    <View style={styles.chartCard}>
      <View style={styles.chartHeader}>
        <Text style={styles.chartTitle}>Monthly Pace</Text>
        <BarChart size={20} color={colors["on-surface-variant"]} />
      </View>
      <View style={styles.chartArea}>
        {data.map((item, index) => (
          <AnimatedChartBar 
            key={index} 
            value={item.value} 
            label={item.label} 
            delay={index * 100} 
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  chartCard: {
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
    marginBottom: 32,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  chartTitle: {
    fontFamily: 'Inter',
    fontSize: 16,
    color: colors["ink-primary"],
  },
  chartArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 128,
    paddingHorizontal: 8,
  },
  chartBarContainer: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: '100%',
  },
  chartBar: {
    width: 32,
    backgroundColor: colors["majorelle-blue"],
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  chartLabel: {
    fontFamily: 'Inter',
    fontSize: 10,
    color: colors.outline,
    marginTop: 8,
  },
});
