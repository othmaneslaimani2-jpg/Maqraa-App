import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface Book {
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

interface BookState {
  books: Book[];
  addBook: (book: Book) => void;
  updateProgress: (id: string, currentPage: number) => void;
  deleteBook: (id: string) => void;
  updateStatus: (id: string, status: Book['status']) => void;
}

export const useBookStore = create<BookState>()(
  persist(
    (set) => ({
      books: [
        {
          id: '1',
          title: 'The Alchemist',
          author: 'Paulo Coelho',
          language: 'FR',
          status: 'IN_PROGRESS',
          totalPages: 220,
          currentPage: 99,
          coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDh5ImOVfhEGtHxjVUzmmlYutS31azLocMfCYM9hXya9xA1WH9EbgMc9cFnOJqNjhnL2JFVY6d79P5t6ep0_ESMhpUBHro-ihadPpffgz6w7yYVI0WdmDUTPUi01QMZ3d-MsIZxSXimnAgBQkk2k8vHwv-dgD_N4Zz1jQzNV7n5vCljgkYaXfpARPGYaaJKkJHMXzmekQgZfY-eC0_imR_jCgZ4BRzPT1Olj1XUcGctWmxNWYRM-ZQWI4v6T3stNm5ujtRWF0JY53tV',
          rating: 0,
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          title: 'Dreams of Trespass',
          author: 'Fatima Mernissi',
          language: 'FR',
          status: 'TO_READ',
          totalPages: 340,
          currentPage: 0,
          coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCH29axpIq5OHOVKtSDjq0RC_YzN0QxjS3_Y2Lu_26MsevpcrcSpqe-QwvkumBdKxPgZhK15EDWcgu3moH4n14xi-uWdzkONR3FIRjjfN2AF2n6wg5gCHPaZQTq5SUrYRztezJ4yiHjlHW_ni2YrIMLUBbNxXzVQ1DmmRPplwcpe6nEbqb7FwzIIe1zR_sCjQFL92RpXFRV3rnQxNjHYFflp4F6LSTk1LxJ_SfcWflyPanYUVcAc10H5Sq738K8h04EKn99V6zDQk0a',
          rating: 0,
          createdAt: new Date().toISOString()
        },
        {
          id: '3',
          title: 'مقدمة ابن خلدون',
          author: 'ابن خلدون',
          language: 'AR',
          status: 'COMPLETED',
          totalPages: 450,
          currentPage: 450,
          coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDh5ImOVfhEGtHxjVUzmmlYutS31azLocMfCYM9hXya9xA1WH9EbgMc9cFnOJqNjhnL2JFVY6d79P5t6ep0_ESMhpUBHro-ihadPpffgz6w7yYVI0WdmDUTPUi01QMZ3d-MsIZxSXimnAgBQkk2k8vHwv-dgD_N4Zz1jQzNV7n5vCljgkYaXfpARPGYaaJKkJHMXzmekQgZfY-eC0_imR_jCgZ4BRzPT1Olj1XUcGctWmxNWYRM-ZQWI4v6T3stNm5ujtRWF0JY53tV',
          rating: 5,
          createdAt: new Date().toISOString()
        },
        {
          id: '4',
          title: 'ⴰⵡⴰⵍ ⵏ ⵜⵎⵓⵔⵜ (Awal n tmurt)',
          author: 'ⵎⵓⵍⵓⴷ ⵎⵄⵎⵔⵉ (Mouloud Mammeri)',
          language: 'AMAZIGH',
          status: 'TO_READ',
          totalPages: 180,
          currentPage: 0,
          coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCH29axpIq5OHOVKtSDjq0RC_YzN0QxjS3_Y2Lu_26MsevpcrcSpqe-QwvkumBdKxPgZhK15EDWcgu3moH4n14xi-uWdzkONR3FIRjjfN2AF2n6wg5gCHPaZQTq5SUrYRztezJ4yiHjlHW_ni2YrIMLUBbNxXzVQ1DmmRPplwcpe6nEbqb7FwzIIe1zR_sCjQFL92RpXFRV3rnQxNjHYFflp4F6LSTk1LxJ_SfcWflyPanYUVcAc10H5Sq738K8h04EKn99V6zDQk0a',
          rating: 0,
          createdAt: new Date().toISOString()
        }
      ],
      addBook: (book) => set((state) => ({ books: [...state.books, book] })),
      updateProgress: (id, currentPage) => set((state) => ({
        books: state.books.map(b => {
          if (b.id !== id) return b;
          const status = currentPage >= b.totalPages ? 'COMPLETED' : 'IN_PROGRESS';
          return { ...b, currentPage, status };
        })
      })),
      updateStatus: (id, status) => set((state) => ({
        books: state.books.map(b => b.id === id ? { ...b, status } : b)
      })),
      deleteBook: (id) => set((state) => ({
        books: state.books.filter(b => b.id !== id)
      })),
    }),
    {
      name: 'maqra-book-storage-v2',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
