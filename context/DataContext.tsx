
import React, { createContext, useContext, ReactNode } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { StoredData } from '../types';

const initialData: StoredData = {
  profileImage: null,
  home: {
    introImage: null,
    description: '',
    quote: 'Dream big, sparkle more, shine bright.',
    youtubeUrl: '',
  },
  about: {
    image: null,
    details: {
      'First Nickname': '',
      'Playschool': '',
      'Current School': '',
      'Age': '',
      'Favorite Color': '',
      'Date of Birth': '',
      'Favorite Sports': '',
      'Favorite Food': '',
      'Favorite Movie/Song': '',
      'Wishlist': '',
      'Dream Place to Visit': '',
      'Dream Country': '',
    },
    familyTree: {
      grandmother1: { name: 'Grandmother', image: null },
      grandfather1: { name: 'Grandfather', image: null },
      father: { name: 'Father', image: null },
      mother: { name: 'Mother', image: null },
      aunt: { name: 'Aunt', image: null },
      uncle: { name: 'Uncle', image: null },
      brother1: { name: 'Brother', image: null },
      brother2: { name: 'Brother', image: null },
      me: { name: 'Me', image: null },
      sister1: { name: 'Sister', image: null },
      sister2: { name: 'Sister', image: null },
      sister3: { name: 'Sister', image: null },
    },
  },
  achievements: [],
  projects: [],
  gallery: {
    albums: [],
    individualImages: [],
    backgroundMusic: false,
  },
};

interface DataContextType {
  data: StoredData;
  setData: React.Dispatch<React.SetStateAction<StoredData>>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data, setData] = useLocalStorage<StoredData>('fionaVerseData', initialData);

  return (
    <DataContext.Provider value={{ data, setData }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
