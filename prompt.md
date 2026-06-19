# Antigravity IDE Implementation Prompt: Maqra (Personal Library App)

## 🎯 Project Overview
**Maqra (مقرا)** is a modern Moroccan personal library application designed for cataloging books, tracking reading progress, and monitoring statistics. It is an offline-first mobile app built with React Native (Expo).

## 🎨 Design System: Modern Riad
- **Primary Color**: Majorelle Blue (#1C5D99)
- **Secondary Color**: Terracotta (#C96A3D)
- **Accent Color**: Mint Green (#7BC8A4)
- **Background**: Sand (#F8F3EC)
- **Cards**: Ivory (#FFFFFF)
- **Typography**: 
  - Arabic: Noto Sans Arabic (RTL support required)
  - French: Inter (LTR)
  - Amazigh: Noto Sans Tifinagh (LTR)
- **Radius**: Cards (20px), Buttons (16px), Inputs (14px).

## 🏗️ Technical Stack
- **Framework**: React Native (Expo)
- **Styling**: Tailwind CSS (NativeWind)
- **State Management**: Zustand
- **Persistence**: AsyncStorage
- **Animations**: React Native Reanimated (Progress rings, counters)
- **Icons**: Lucide React Native / Material Community Icons

## 📱 Screen Specifications

### 1. Library Dashboard (SCREEN_6)
- **Header**: Zellige pattern background, user greeting, and Annual Goal Card.
- **Goal Card**: Circular progress ring showing "X of 30 Books" (60% journey completed).
- **KPI Row**: Total Books (124), Total Pages (3.2k), Finished (4).
- **Search & Filters**: Rounded search bar with filter button. Chips for "All", "To Read", "Reading", "Finished" and Language filters (Arabic, French, Amazigh).
- **Book List**: Cards with cover on left, Title/Author/Progress bar on right. Status badges (In Progress, To Read, Completed).
- **FAB**: Floating action button in Majorelle Blue (+) to add books.

### 2. Book Details & Reading Session (SCREEN_4)
- **Hero**: Large book cover, title, author, and language badge (Arabic/French/Amazigh).
- **Progress Card**: 55% Overall progress, "120 / 220 pages", "12 pages since yesterday".
- **Session Controls**: Large timer (00:42:18) with Stop, Play/Pause, and Bookmark buttons.
- **Session Goal**: Progress bar for "18 / 30 mins".
- **Session Insights**: A quote card at the bottom.

### 3. Statistics & Profile (SCREEN_7)
- **Profile Card**: User photo, name, rank (#12), points (2,840), and yearly goal progress.
- **Lifetime Impact**: 2x2 grid of cards: Books Read, Total Pages, Reading Hours, Day Streak.
- **Monthly Pace**: Vertical bar chart showing books completed per month (Jan-Dec).
- **Reading History**: List of recent sessions with duration, pages read, and date.

## 💾 Logic & State Management (Zustand)

### BookStore
- `books`: Array of Book objects.
- `addBook(book)`: Add new book with local image URI.
- `updateProgress(bookId, currentPage)`: Update page count and status.
- `deleteBook(id)`: Remove book.

### ReadingStore
- `activeSession`: { startTime, duration, bookId, pagesRead }.
- `history`: Array of completed sessions.
- `startSession(bookId)`, `pauseSession()`, `stopSession()`.

### Data Models (TypeScript)
```typescript
interface Book {
  id: string;
  title: string;
  author: string;
  language: 'AR' | 'FR' | 'AMAZIGH';
  status: 'TO_READ' | 'IN_PROGRESS' | 'COMPLETED';
  totalPages: number;
  currentPage: number;
  coverImage: string;
  rating: number;
  createdAt: string;
}

interface ReadingSession {
  id: string;
  bookId: string;
  startTime: string;
  endTime: string;
  duration: number;
  pagesRead: number;
}
```

## 🚀 Implementation Instructions
1. **Setup**: Initialize Expo with NativeWind and folder structure (`src/components`, `src/store`, etc.).
2. **Theme**: Configure `tailwind.config.js` with the Modern Riad color palette.
3. **Components**: Build reusable `BookCard`, `ProgressRing`, and `StatCard` components.
4. **Navigation**: Implement Bottom Tab Navigator (Library, Reading, Statistics).
5. **Logic**: Build the Zustand stores and integrate AsyncStorage for persistence.
6. **Camera**: Implement `expo-camera` flow for capturing book covers.
7. **RTL**: Ensure the layout flips correctly when the book language is Arabic.

---
*Prompt generated for Maqra Project using Modern Riad Design System.*
