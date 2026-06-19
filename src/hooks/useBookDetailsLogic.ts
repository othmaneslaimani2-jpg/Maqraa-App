import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useBookStore } from '../store/useBookStore';
import { useReadingStore } from '../store/useReadingStore';

export function useBookDetailsLogic(bookId: string) {
  const books = useBookStore(state => state.books);
  const updateProgress = useBookStore(state => state.updateProgress);
  const updateStatus = useBookStore(state => state.updateStatus);
  const book = books.find(b => b.id === bookId) || books[0];

  const { startSession, stopSession, activeSession } = useReadingStore();
  
  const [timer, setTimer] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [pageInput, setPageInput] = useState("");

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        setTimer(timer => timer + 1);
      }, 1000);
    } else if (!isActive && timer !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, timer]);

const toggleTimer = async () => {
    // 1. Optional Haptics: Trigger light vibration on button press
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (e) {
      // Haptics might fail on emulator/web, fail silently
    }
    // 2. Start the session in the reading store if we are starting from 0
    if (!isActive && timer === 0) {
      startSession(book.id);
    }
    
    // 3. Toggle active state to start/pause the interval timer
    setIsActive(!isActive);
  };
  const endSession = async () => {
    // 1. Optional Haptics: Trigger medium vibration when stopping
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (e) {}
    // 2. Pause the interval timer
    setIsActive(false);
    // 3. Prompt user for pages read (Cross-platform Alert)
    Alert.alert(
      "End Session",
      "Have you read any pages during this session?",
      [
        {
          text: "No pages",
          onPress: () => {
            stopSession(0); // Save session with 0 pages read
            setTimer(0);
          }
        },
        {
          text: "Update progress instead",
          onPress: () => {
            // Let the user update progress manually via the input field on screen
            stopSession(0);
            setTimer(0);
          }
        }
      ]
    );
  };

    const handleUpdateProgress = () => {
    // 1. Convert text input to an integer
    const page = parseInt(pageInput, 10);

    // 2. Validate: Must be a valid number, non-negative, and not exceed book total pages
    if (isNaN(page) || page < 0 || page > book.totalPages) {
      Alert.alert("Invalid Progress", `Please enter a page number between 0 and ${book.totalPages}.`);
      return;
    }

    // 3. Call updateProgress from the book store
    // This updates the currentPage, and sets status to COMPLETED if page === totalPages
    updateProgress(book.id, page);

    // 4. Reset the input field
    setPageInput("");
  };


  const handleMarkInProgress = () => {
    updateStatus(book.id, 'IN_PROGRESS');
  };

  const handleMarkCompleted = () => {
    // Marking it completed should also fast-forward current page to totalPages
    updateStatus(book.id, 'COMPLETED');
    updateProgress(book.id, book.totalPages);
  };


  return {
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
  };
}
