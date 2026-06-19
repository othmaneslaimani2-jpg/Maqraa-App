import { useState } from 'react';
import { useBookStore } from '../store/useBookStore';
import { useReadingStore } from '../store/useReadingStore';
import * as ImagePicker from 'expo-image-picker';


export function useStatisticsLogic() {
  const [userName, setUserName] = useState("Ahmed");
  const [userAvatar, setUserAvatar] = useState("https://lh3.googleusercontent.com/aida-public/AB6AXuD8q8zSvzC23PTkLvF3y6fTmapZml9YLIy79ncCM68jcetR8QyaXtfyr55x_TVADKQHGIYKnJ2zCdDbuoTQgAeY159RuwmUs044pv0yZ7NAqYuYExMIkwJnlOb4VXrqwqrszG9F2sNzFUiRqv7TozvQHItfwaOzRHEaatJeCmUMdTsaFB_vUebTPx2sL9w8y9bLvWHOZ3DXZm_eGuxKlQImt6ffGM-KmyLUFeYdK210pgH8lEFzy4HfNF10HT8W_S6fuj8M3kIhx9iv");
  
  const books = useBookStore(state => state.books);
  const history = useReadingStore(state => state.history);

  const finishedBooks = books.filter(b => b.status === 'COMPLETED').length;
  const totalPages = books.reduce((acc, book) => acc + book.currentPage, 0);
  const readingSeconds = history.reduce((acc, session) => acc + session.duration, 0);
  const readingHours = Math.round(readingSeconds / 3600);
  const dayStreak = 12; // Static for now, user can update logic

  const deleteSession = useReadingStore(state => state.deleteSession);

  const handleDeleteSession = (id: string) => {
    // TODO: Write Zustand deletion trigger!
    // 1. Call deleteSession(id) to remove it from the store
    deleteSession(id);
  };

   const handleEditAvatar = async () => {
    // 1. Request camera permissions
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    
    if (status !== 'granted') {
      alert('Permission to access camera is required to take a profile picture.');
      return;
    }

    // 2. Launch the camera
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true, // Allow cropping
      aspect: [1, 1], // 1:1 aspect ratio makes it a perfect square for an avatar
      quality: 0.8, // Good balance of quality and file size
    });

    // 3. Set the new avatar URI to state if the user didn't cancel
    if (!result.canceled) {
      setUserAvatar(result.assets[0].uri);
    }
  };

   const getPastSixMonths = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth(); // 0-indexed
    
    const result = [];
    for (let i = 5; i >= 0; i--) {
      let index = currentMonth - i;
      if (index < 0) index += 12; // Wrap around for previous year months
      result.push({ name: months[index], monthIndex: index });
    }
    return result;
  };
  // 2. Calculate the count of completed books for each of the last 6 months
  const chartData = getPastSixMonths().map(monthInfo => {
    const count = books.filter(book => {
      // Must be marked as COMPLETED
      if (book.status !== 'COMPLETED') return false;
      
      // Must have been created or completed during this month
      const bookDate = new Date(book.createdAt);
      return bookDate.getMonth() === monthInfo.monthIndex;
    }).length;
    return {
      label: monthInfo.name,
      value: count
    };
  });

  return {
    userName,
    setUserName,
    userAvatar,
    setUserAvatar,
    history,
    finishedBooks,
    totalPages,
    readingHours,
    dayStreak,
    chartData,
    handleDeleteSession,
    handleEditAvatar
  };
}
