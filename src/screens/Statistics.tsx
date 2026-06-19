import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme';
import { useStatisticsLogic } from '../hooks/useStatisticsLogic';
import { ProfileCard } from '../components/ProfileCard';
import { ImpactGrid } from '../components/ImpactGrid';
import { MonthlyChart } from '../components/MonthlyChart';
import { HistoryItem } from '../components/HistoryItem';

export function Statistics() {
  const insets = useSafeAreaInsets();
  const {
    userName,
    setUserName,
    userAvatar,
    history,
    finishedBooks,
    totalPages,
    readingHours,
    dayStreak,
    chartData,
    handleDeleteSession,
    handleEditAvatar
  } = useStatisticsLogic();

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.pageTitle}>Profile & Statistics</Text>

      {/* Profile Card */}
      <ProfileCard 
        userName={userName} 
        setUserName={setUserName} 
        userAvatar={userAvatar} 
        onEditAvatar={handleEditAvatar} 
      />

      {/* Lifetime Impact 2x2 */}
      <Text style={styles.sectionTitle}>Lifetime Impact</Text>
      <ImpactGrid 
        finishedBooks={finishedBooks} 
        totalPages={totalPages} 
        readingHours={readingHours} 
        dayStreak={dayStreak} 
      />

      {/* Monthly Pace Chart (Animated) */}
      <MonthlyChart data={chartData} />

      {/* Reading History Header */}
      <View style={styles.historyHeader}>
        <Text style={styles.historyTitle}>Reading History</Text>
        <Text style={styles.seeAllText}>See All</Text>
      </View>
    </View>
  );

  const renderEmptyHistory = () => (
    <View style={styles.emptyStateContainer}>
      <Text style={styles.emptyStateText}>No reading sessions yet. Start reading to see your history here!</Text>
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmptyHistory}
        renderItem={({ item, index }) => (
          <HistoryItem 
            session={item} 
            index={index} 
            onDelete={() => handleDeleteSession(item.id)} 
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  headerContainer: {
    paddingBottom: 8,
  },
  pageTitle: {
    fontFamily: 'Inter',
    fontSize: 20,
    color: colors["ink-primary"],
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: 'Inter',
    fontSize: 18,
    color: colors["ink-primary"],
    marginBottom: 16,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  historyTitle: {
    fontFamily: 'Inter',
    fontSize: 18,
    color: colors["ink-primary"],
  },
  seeAllText: {
    fontSize: 12,
    color: colors["majorelle-blue"],
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  emptyStateContainer: {
    backgroundColor: colors["surface-container-low"],
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors["surface-container-highest"],
  },
  emptyStateText: {
    color: colors["on-surface-variant"],
    fontFamily: 'Inter',
    textAlign: 'center',
  },
});
