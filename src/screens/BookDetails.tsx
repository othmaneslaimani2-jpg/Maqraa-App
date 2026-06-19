import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Play, Square, Pause, Bookmark, Quote, ChevronLeft, Star, CheckCircle } from 'lucide-react-native';
import { useBookDetailsLogic } from '../hooks/useBookDetailsLogic';
import { colors } from '../theme';

export function BookDetails({ route, navigation }: any) {
  const insets = useSafeAreaInsets();
  
  const {
    book,
    timer,
    isActive,
    pageInput,
    setPageInput,
    toggleTimer,
    endSession,
    handleUpdateProgress,
    handleMarkInProgress,
    handleMarkCompleted
  } = useBookDetailsLogic(route?.params?.bookId);
  
  const sessionGoal = 30 * 60; // 30 minutes in seconds
  
  const formatTime = (seconds: number) => {
    const getSeconds = `0${(seconds % 60)}`.slice(-2);
    const minutes = Math.floor(seconds / 60);
    const getMinutes = `0${minutes % 60}`.slice(-2);
    const getHours = `0${Math.floor(seconds / 3600)}`.slice(-2);
    return `${getHours}:${getMinutes}:${getSeconds}`;
  };

  if (!book) return null;

  const progressPercent = Math.round((book.currentPage / book.totalPages) * 100);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <ChevronLeft color={colors["ink-primary"]} size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Reading Session</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Hero */}
        <View style={styles.heroSection}>
          <View style={styles.bookCoverContainer}>
            <Image source={{ uri: book.coverImage }} style={styles.bookCover} />
          </View>
          <Text style={styles.bookTitle}>{book.title}</Text>
          <Text style={styles.bookAuthor}>{book.author}</Text>
          
          {/* Star Rating (UI Only) */}
          <View style={styles.starsContainer}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={16} color={star <= 4 ? "#F59E0B" : colors.outline} fill={star <= 4 ? "#F59E0B" : "transparent"} />
            ))}
          </View>

          {/* Book Metadata Badges */}
          <View style={styles.badgesRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{book.language === 'AR' ? 'العربية' : book.language}</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{book.totalPages} Pages</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: colors["majorelle-blue"] }]}>
              <Text style={[styles.badgeText, { color: 'white' }]}>{book.status}</Text>
            </View>
          </View>
        </View>

        {/* Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Overall Progress</Text>
            <Text style={styles.progressPercent}>{progressPercent}%</Text>
          </View>
          <View style={styles.progressBarContainer}>
            <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
          </View>
          <View style={styles.progressFooter}>
            <Text style={styles.progressText}>{book.currentPage} / {book.totalPages} pages</Text>
            {/* Dummy Animated Counter for pages read smoothly */}
            <Text style={styles.progressHighlight}>+0 pages today</Text>
          </View>
          
          {/* Update Progress UI */}
          <View style={styles.updateProgressContainer}>
            <TextInput 
              style={styles.pageInput}
              placeholder="Enter page reached..."
              placeholderTextColor={colors.outline}
              keyboardType="number-pad"
              value={pageInput}
              onChangeText={setPageInput}
            />
            <TouchableOpacity style={styles.updateButton} onPress={handleUpdateProgress}>
              <Text style={styles.updateButtonText}>Update</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Status Actions UI */}
        <View style={styles.statusActionsContainer}>
          <TouchableOpacity style={styles.statusButton} onPress={handleMarkInProgress}>
            <Bookmark size={18} color={colors["majorelle-blue"]} />
            <Text style={styles.statusButtonText}>Mark In Progress</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.statusButton, { borderColor: colors["mint-green"] }]} onPress={handleMarkCompleted}>
            <CheckCircle size={18} color={colors["mint-green"]} />
            <Text style={[styles.statusButtonText, { color: colors["mint-green"] }]}>Mark Completed</Text>
          </TouchableOpacity>
        </View>

        {/* Session Timer */}
        <View style={styles.timerSection}>
          <Text style={styles.timerText}>
            {formatTime(timer)}
          </Text>
          <Text style={styles.timerLabel}>Active Session</Text>

          <View style={styles.timerControls}>
            <TouchableOpacity 
              onPress={endSession}
              style={styles.stopButton}
            >
              <Square fill={colors.terracotta} color={colors.terracotta} size={20} />
            </TouchableOpacity>
            
            <TouchableOpacity 
              onPress={toggleTimer}
              style={styles.playPauseButton}
            >
              {isActive ? (
                <Pause fill="white" color="white" size={32} />
              ) : (
                <Play fill="white" color="white" size={32} style={{ marginLeft: 4 }} />
              )}
            </TouchableOpacity>

            <TouchableOpacity style={styles.bookmarkButton}>
              <Bookmark color={colors["mint-green"]} size={24} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Session Goal */}
        <View style={styles.goalSection}>
          <View style={styles.goalHeader}>
            <Text style={styles.goalLabel}>Session Goal</Text>
            <Text style={styles.goalText}>{Math.floor(timer / 60)} / 30 mins</Text>
          </View>
          <View style={styles.goalBarContainer}>
            <View 
              style={[styles.goalBarFill, { width: `${Math.min((timer / sessionGoal) * 100, 100)}%` }]} 
            />
          </View>
        </View>

        {/* Insights */}
        <View style={styles.insightsCard}>
          <Quote color={colors.terracotta} size={24} style={styles.quoteIcon} />
          <Text style={styles.quoteText}>
            "Reading is a conversation. All books talk. But a good book listens as well."
          </Text>
          <Text style={styles.quoteAuthor}>— Reading Insights</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: colors["ivory-surface"],
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors["surface-container-high"],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  headerTitle: {
    fontFamily: 'Inter',
    fontSize: 18,
    color: colors["ink-primary"],
  },
  heroSection: {
    alignItems: 'center',
    marginTop: 8,
    paddingHorizontal: 20,
  },
  bookCoverContainer: {
    width: 160,
    height: 240,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: colors["surface-container-high"],
    marginBottom: 24,
  },
  bookCover: {
    width: '100%',
    height: '100%',
  },
  bookTitle: {
    fontFamily: 'Noto Sans Arabic',
    fontSize: 24,
    color: colors["ink-primary"],
    textAlign: 'center',
    marginBottom: 4,
  },
  bookAuthor: {
    color: colors["on-surface-variant"],
    fontFamily: 'Inter',
    fontSize: 16,
    marginBottom: 8,
  },
  starsContainer: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 16,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  badge: {
    backgroundColor: colors["surface-container-high"],
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  badgeText: {
    fontFamily: 'Inter',
    color: colors["ink-primary"],
    fontSize: 11,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  progressCard: {
    marginHorizontal: 20,
    marginTop: 32,
    backgroundColor: colors["ivory-surface"],
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    fontFamily: 'Inter',
    color: colors.outline,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontSize: 11,
  },
  progressPercent: {
    fontFamily: 'Inter',
    color: colors["majorelle-blue"],
    fontSize: 16,
    fontWeight: 'bold',
  },
  progressBarContainer: {
    width: '100%',
    backgroundColor: colors["surface-container-highest"],
    height: 8,
    borderRadius: 4,
    marginBottom: 12,
  },
  progressBarFill: {
    backgroundColor: colors["majorelle-blue"],
    height: '100%',
    borderRadius: 4,
  },
  progressFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressText: {
    fontFamily: 'Inter',
    color: colors["ink-primary"],
  },
  progressHighlight: {
    fontFamily: 'Inter',
    color: colors["mint-green"],
    fontSize: 12,
    fontWeight: 'bold',
  },
  updateProgressContainer: {
    flexDirection: 'row',
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors["surface-container-highest"],
    gap: 12,
  },
  pageInput: {
    flex: 1,
    backgroundColor: colors["surface-container-low"],
    borderWidth: 1,
    borderColor: colors["surface-container-high"],
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    fontFamily: 'Inter',
    color: colors["ink-primary"],
  },
  updateButton: {
    backgroundColor: colors["majorelle-blue"],
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderRadius: 8,
  },
  updateButtonText: {
    color: 'white',
    fontFamily: 'Inter',
    fontWeight: '600',
    fontSize: 14,
  },
  statusActionsContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 16,
    gap: 12,
  },
  statusButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors["ivory-surface"],
    borderWidth: 1,
    borderColor: colors["majorelle-blue"],
    paddingVertical: 12,
    borderRadius: 12,
  },
  statusButtonText: {
    fontFamily: 'Inter',
    fontSize: 13,
    fontWeight: '600',
    color: colors["majorelle-blue"],
  },
  timerSection: {
    alignItems: 'center',
    marginTop: 40,
  },
  timerText: {
    fontFamily: 'Inter',
    fontSize: 48,
    color: colors["ink-primary"],
    letterSpacing: -1,
    fontWeight: '300',
    fontVariant: ['tabular-nums'],
  },
  timerLabel: {
    color: colors["on-surface-variant"],
    fontFamily: 'Inter',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 4,
    marginBottom: 32,
    fontSize: 12,
  },
  timerControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  stopButton: {
    width: 56,
    height: 56,
    backgroundColor: colors["ivory-surface"],
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(193,199,209,0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  playPauseButton: {
    width: 80,
    height: 80,
    backgroundColor: colors["majorelle-blue"],
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors["majorelle-blue"],
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 8,
  },
  bookmarkButton: {
    width: 56,
    height: 56,
    backgroundColor: colors["ivory-surface"],
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(193,199,209,0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  goalSection: {
    marginHorizontal: 20,
    marginTop: 40,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  goalLabel: {
    fontFamily: 'Inter',
    color: colors.outline,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontSize: 11,
  },
  goalText: {
    fontFamily: 'Inter',
    color: colors["ink-primary"],
  },
  goalBarContainer: {
    width: '100%',
    backgroundColor: colors["surface-container-highest"],
    height: 6,
    borderRadius: 3,
  },
  goalBarFill: {
    backgroundColor: colors.terracotta,
    height: '100%',
    borderRadius: 3,
  },
  insightsCard: {
    marginHorizontal: 20,
    marginTop: 40,
    marginBottom: 32,
    backgroundColor: colors["surface-container-low"],
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(236,231,225,0.5)',
  },
  quoteIcon: {
    marginBottom: 8,
    opacity: 0.5,
  },
  quoteText: {
    fontFamily: 'Inter',
    fontSize: 16,
    color: colors["ink-primary"],
    fontStyle: 'italic',
    lineHeight: 24,
  },
  quoteAuthor: {
    fontFamily: 'Inter',
    color: colors.outline,
    marginTop: 12,
    fontSize: 12,
  }
});
