import { useState } from "react";
import { useBookStore } from "../store/useBookStore";
import * as ImagePicker from 'expo-image-picker';


export function useLibraryLogic() {
  const books = useBookStore((state) => state.books);
  
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);

  // Form State (UI placeholders for user)
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newPages, setNewPages] = useState("");
  const [coverImage, setCoverImage] = useState<string | null>(null);

  const addBook = useBookStore((state) => state.addBook);

const handleAddBook = () => {
  // 1. Validate that the fields are not empty or just whitespace
  if (!newTitle.trim() || !newAuthor.trim() || !newPages.trim()) {
    alert("Please fill in all fields.");
    return;
  }

  // 2. Parse total pages to a number
  const totalPagesCount = parseInt(newPages, 10);
  if (isNaN(totalPagesCount) || totalPagesCount <= 0) {
    alert("Please enter a valid page number.");
    return;
  }

  // 3. Construct the new book object
  const newBook = {
    id: Date.now().toString(), // Generates a unique ID based on timestamp
    title: newTitle,
    author: newAuthor,
    language: 'FR' as const, // Cast to match our Book language type
    status: 'TO_READ' as const, // Starts as To Read
    totalPages: totalPagesCount,
    currentPage: 0, // Fresh books start on page 0
    coverImage: coverImage || 'https://via.placeholder.com/150', // Fallback placeholder
    rating: 0,
    createdAt: new Date().toISOString()
  };

  // 4. Save the book to Zustand (which persists it to AsyncStorage automatically)
  addBook(newBook);

  // 5. Reset all form inputs so they are empty the next time the modal opens
  setNewTitle("");
  setNewAuthor("");
  setNewPages("");
  setCoverImage(null);

  // 6. Close the modal
  setIsAddModalVisible(false);
};


 const handlePickCoverImage = async () => {
  // 1. Request permission to access the media library
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  
  if (status !== 'granted') {
    alert('Permission to access photos is required to add a cover photo.');
    return;
  }

  // 2. Launch the image library
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images, // Only allow images
    allowsEditing: true, // Allow cropping
    aspect: [2, 3], // Crop ratio matching a standard book cover layout
    quality: 0.8, // Compression quality (0-1)
  });

  // 3. Set the image state to the selected URI if the user didn't cancel
  if (!result.canceled) {
    setCoverImage(result.assets[0].uri);
  }
};


  const totalBooks = books.length;
  const totalPages = books.reduce((acc, book) => acc + book.currentPage, 0);
  const finishedThisMonth = books.filter((b) => b.status === "COMPLETED").length;
  const goal = 30;
  const progressPercent = Math.round((finishedThisMonth / goal) * 100) || 0;

  const filteredBooks = books.filter(book => {
    let matchesFilter = true;
    if (activeFilter === 'To Read') matchesFilter = book.status === 'TO_READ';
    if (activeFilter === 'Reading') matchesFilter = book.status === 'IN_PROGRESS';
    if (activeFilter === 'Finished') matchesFilter = book.status === 'COMPLETED';
    if (activeFilter === 'AR') matchesFilter = book.language === 'AR';
    if (activeFilter === 'FR') matchesFilter = book.language === 'FR';
    if (activeFilter === 'AMZ') matchesFilter = book.language === 'AMAZIGH';

    const matchesSearch = 
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      book.author.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return {
    books,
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
    setCoverImage,
    handleAddBook,
    handlePickCoverImage,
    totalBooks,
    totalPages,
    finishedThisMonth,
    goal,
    progressPercent
  };
}
