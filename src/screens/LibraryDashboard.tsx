import React from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  FlatList,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Settings,
  TrendingUp,
  Calendar,
  Library,
  BookOpen,
  CheckCircle2,
  Search,
  Filter,
  Plus,
  X,
  Camera,
} from "lucide-react-native";
import { colors } from "../theme";
import { useLibraryLogic } from "../hooks/useLibraryLogic";
import { BookCard } from "../components/BookCard";
import { GoalRing } from "../components/GoalRing";
import { FilterChip } from "../components/FilterChip";
import { StatBox } from "../components/StatBox";

export function LibraryDashboard() {
  const insets = useSafeAreaInsets();
  const {
    filteredBooks,
    activeFilter,
    setActiveFilter,
    searchQuery,
    setSearchQuery,
    isAddModalVisible,
    setIsAddModalVisible,
    newTitle,
    setNewTitle,
    newAuthor,
    setNewAuthor,
    newPages,
    setNewPages,
    coverImage,
    handleAddBook,
    handlePickCoverImage,
    totalBooks,
    totalPages,
    finishedThisMonth,
    goal,
    progressPercent
  } = useLibraryLogic();

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      {/* Greeting & Goal Card */}
      <View style={styles.goalCard}>
        <View style={styles.goalCardHeader}>
          <View style={styles.goalTextContent}>
            <Text style={styles.goalSubtitle}>Annual Goal Overview</Text>
            <Text style={styles.goalTitle}>
              {finishedThisMonth}{" "}
              <Text style={styles.goalTitleLight}>/ {goal} Books</Text>
            </Text>
            <Text style={styles.goalDescription}>
              {progressPercent}% of your 2024 journey completed.
            </Text>
          </View>
          <GoalRing progressPercent={progressPercent} />
        </View>

        <View style={styles.goalCardFooter}>
          <View style={styles.flex1}>
            <Text style={styles.statLabel}>Current Pace</Text>
            <View style={styles.statValueContainer}>
              <TrendingUp size={14} color={colors["mint-green"]} />
              <Text style={styles.statValue}>+2.4 books / mo</Text>
            </View>
          </View>
          <View style={styles.flex1}>
            <Text style={styles.statLabel}>Predicted</Text>
            <View style={styles.statValueContainer}>
              <Calendar size={14} color={colors["majorelle-blue"]} />
              <Text style={styles.statValue}>Nov 14, 2024</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <StatBox value={totalBooks} label="Total" icon={<Library size={20} color={colors["majorelle-blue"]} />} />
        <StatBox value={totalPages} label="Pages" icon={<BookOpen size={20} color={colors.terracotta} />} />
        <StatBox value={finishedThisMonth} label="This Month" icon={<CheckCircle2 size={20} color={colors["mint-green"]} />} />
      </View>

      {/* Search & Filters */}
      <View style={styles.searchSection}>
        <View style={styles.searchRow}>
          <View style={styles.searchInputContainer}>
            <Search size={20} color={colors.outline} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search by title or author..."
              placeholderTextColor={colors.outline}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity style={styles.filterBtn}>
            <Filter size={20} color="white" />
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersScroll}>
          {['All', 'To Read', 'Reading', 'Finished', 'AR', 'FR', 'AMZ'].map(filter => (
            <FilterChip 
              key={filter} 
              label={filter} 
              isActive={activeFilter === filter} 
              onPress={() => setActiveFilter(filter)} 
            />
          ))}
        </ScrollView>
      </View>

      {/* Active Library Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Active Library</Text>
        <Text style={styles.viewAllText}>View All</Text>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Top App Bar */}
      <View style={styles.topBar}>
        <View style={styles.userInfoContainer}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8q8zSvzC23PTkLvF3y6fTmapZml9YLIy79ncCM68jcetR8QyaXtfyr55x_TVADKQHGIYKnJ2zCdDbuoTQgAeY159RuwmUs044pv0yZ7NAqYuYExMIkwJnlOb4VXrqwqrszG9F2sNzFUiRqv7TozvQHItfwaOzRHEaatJeCmUMdTsaFB_vUebTPx2sL9w8y9bLvWHOZ3DXZm_eGuxKlQImt6ffGM-KmyLUFeYdK210pgH8lEFzy4HfNF10HT8W_S6fuj8M3kIhx9iv" }}
              style={styles.avatar}
            />
          </View>
          <View>
            <Text style={styles.appName}>Maqra Pro</Text>
            <Text style={styles.userLevel}>Ahmed • Level 12</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.settingsBtn}>
          <Settings size={20} color={colors["on-surface-variant"]} />
        </TouchableOpacity>
      </View>

      {/* Main FlatList */}
      <FlatList
        data={filteredBooks}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.rowGrid}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => <BookCard book={item} />}
      />

      {/* FAB */}
      <TouchableOpacity style={styles.fab} onPress={() => setIsAddModalVisible(true)}>
        <Plus size={24} color="white" />
      </TouchableOpacity>

      {/* Add Book Modal */}
      <Modal
        visible={isAddModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsAddModalVisible(false)}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add a New Book</Text>
              <TouchableOpacity onPress={() => setIsAddModalVisible(false)}>
                <X size={24} color={colors["on-surface-variant"]} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalScroll}>
              <TouchableOpacity 
                style={styles.cameraButton}
                onPress={handlePickCoverImage}
              >
                {coverImage ? (
                  <Image source={{ uri: coverImage }} style={{ width: '100%', height: '100%', borderRadius: 16 }} />
                ) : (
                  <>
                    <Camera size={32} color={colors.outline} />
                    <Text style={styles.cameraButtonText}>Take Cover Photo</Text>
                  </>
                )}
              </TouchableOpacity>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Title</Text>
                <TextInput 
                  style={styles.modalInput}
                  placeholder="The Alchemist"
                  placeholderTextColor={colors.outline}
                  value={newTitle}
                  onChangeText={setNewTitle}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Author</Text>
                <TextInput 
                  style={styles.modalInput}
                  placeholder="Paulo Coelho"
                  placeholderTextColor={colors.outline}
                  value={newAuthor}
                  onChangeText={setNewAuthor}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Total Pages</Text>
                <TextInput 
                  style={styles.modalInput}
                  placeholder="e.g. 250"
                  keyboardType="numeric"
                  placeholderTextColor={colors.outline}
                  value={newPages}
                  onChangeText={setNewPages}
                />
              </View>
              
              <TouchableOpacity 
                style={styles.saveBookButton}
                onPress={handleAddBook}
              >
                <Text style={styles.saveBookButtonText}>Save Book</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: "rgba(254, 249, 242, 0.9)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(236, 231, 225, 0.5)",
    zIndex: 40,
  },
  userInfoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors["majorelle-blue"],
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  appName: {
    fontFamily: "Inter",
    fontSize: 18,
    color: colors["ink-primary"],
    letterSpacing: -0.5,
  },
  userLevel: {
    fontSize: 10,
    color: colors.terracotta,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    fontWeight: "bold",
  },
  settingsBtn: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
  },
  listContent: {
    padding: 20,
    paddingBottom: 100,
  },
  headerContainer: {
    paddingBottom: 16,
  },
  goalCard: {
    backgroundColor: colors["ivory-surface"],
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.6)",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  goalCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  goalTextContent: {
    flex: 1,
    paddingRight: 16,
  },
  goalSubtitle: {
    fontFamily: "Inter",
    fontSize: 11,
    color: colors.terracotta,
    textTransform: "uppercase",
    letterSpacing: 1,
    fontWeight: "bold",
    marginBottom: 4,
  },
  goalTitle: {
    fontFamily: "Noto Sans Arabic",
    fontSize: 26,
    letterSpacing: -0.5,
    color: colors["ink-primary"],
  },
  goalTitleLight: {
    color: colors["on-surface-variant"],
    fontSize: 18,
  },
  goalDescription: {
    color: colors["on-surface-variant"],
    fontSize: 12,
    fontWeight: "500",
  },
  goalCardFooter: {
    flexDirection: "row",
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "rgba(236, 231, 225, 0.6)",
    gap: 16,
  },
  flex1: {
    flex: 1,
  },
  statLabel: {
    fontSize: 10,
    color: colors.outline,
    textTransform: "uppercase",
    letterSpacing: 1,
    fontWeight: "600",
    marginBottom: 4,
  },
  statValueContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statValue: {
    fontFamily: "Inter",
    fontSize: 13,
    color: colors["ink-primary"],
    fontWeight: "bold",
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },
  searchSection: {
    marginBottom: 24,
  },
  searchRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  searchInputContainer: {
    flex: 1,
    justifyContent: "center",
    position: "relative",
  },
  searchIcon: {
    position: "absolute",
    left: 12,
    zIndex: 10,
  },
  searchInput: {
    width: "100%",
    backgroundColor: colors["ivory-surface"],
    borderWidth: 1,
    borderColor: colors["surface-container-high"],
    borderRadius: 24,
    paddingVertical: 10,
    paddingLeft: 44,
    paddingRight: 16,
    fontSize: 14,
  },
  filterBtn: {
    backgroundColor: colors["majorelle-blue"],
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  filtersScroll: {
    flexDirection: "row",
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 8,
  },
  sectionTitle: {
    fontFamily: "Inter",
    fontSize: 18,
    color: colors["ink-primary"],
  },
  viewAllText: {
    fontSize: 12,
    color: colors["majorelle-blue"],
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  rowGrid: {
    justifyContent: "space-between",
    marginBottom: 16,
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 96,
    backgroundColor: colors["majorelle-blue"],
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '80%',
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontFamily: 'Noto Sans Arabic',
    fontSize: 22,
    color: colors["ink-primary"],
    fontWeight: 'bold',
  },
  modalScroll: {
    paddingBottom: 40,
  },
  cameraButton: {
    width: '100%',
    height: 140,
    backgroundColor: colors["surface-container-high"],
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.outline,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  cameraButtonText: {
    marginTop: 8,
    fontFamily: 'Inter',
    color: colors["on-surface-variant"],
    fontWeight: '500',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: colors["on-surface-variant"],
    textTransform: 'uppercase',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  modalInput: {
    backgroundColor: colors["ivory-surface"],
    borderWidth: 1,
    borderColor: colors["surface-container-high"],
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: colors["ink-primary"],
  },
  saveBookButton: {
    backgroundColor: colors["majorelle-blue"],
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  saveBookButtonText: {
    color: 'white',
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: 'bold',
  }
});
