import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme';

interface BookCardProps {
  book: {
    id: string;
    title: string;
    author: string;
    coverImage: string;
    status: string;
    language: string;
    currentPage: number;
    totalPages: number;
  };
  onPress?: () => void;
}

export function BookCard({ book, onPress }: BookCardProps) {
  return (
    <TouchableOpacity style={styles.bookCard} onPress={onPress}>
      <View style={styles.bookCoverContainer}>
        <Image source={{ uri: book.coverImage }} style={styles.bookCover} />
        <View style={styles.statusBadge}>
          <Text style={styles.statusBadgeText}>{book.status}</Text>
        </View>
        <View style={styles.languageBadge}>
          <Text style={styles.languageBadgeText}>{book.language}</Text>
        </View>
      </View>
      <View style={styles.bookInfo}>
        <View>
          <Text style={styles.bookTitle} numberOfLines={1}>{book.title}</Text>
          <Text style={styles.bookAuthor} numberOfLines={1}>{book.author}</Text>
        </View>
        <View style={styles.progressBarContainer}>
          <View
            style={[
              styles.progressBarFill,
              { width: `${(book.currentPage / book.totalPages) * 100}%` },
            ]}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bookCard: {
    width: "48%",
    backgroundColor: colors["ivory-surface"],
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(231, 226, 219, 0.5)",
    height: 220,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  bookCoverContainer: {
    height: 140,
    width: "100%",
    position: "relative",
  },
  bookCover: {
    width: "100%",
    height: "100%",
  },
  statusBadge: {
    position: "absolute",
    bottom: 8,
    left: 8,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusBadgeText: {
    fontSize: 9,
    color: "white",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  languageBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: colors["majorelle-blue"],
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  languageBadgeText: {
    fontSize: 9,
    color: "white",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  bookInfo: {
    padding: 10,
    flex: 1,
    justifyContent: "space-between",
  },
  bookTitle: {
    fontFamily: "Inter",
    fontSize: 13,
    fontWeight: "bold",
    color: colors["ink-primary"],
  },
  bookAuthor: {
    color: colors["on-surface-variant"],
    fontSize: 11,
  },
  progressBarContainer: {
    width: "100%",
    backgroundColor: colors["surface-container-high"],
    height: 6,
    borderRadius: 3,
    marginTop: 8,
  },
  progressBarFill: {
    backgroundColor: colors["majorelle-blue"],
    height: "100%",
    borderRadius: 3,
  },
});
