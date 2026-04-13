import { createContext, useState, useEffect, useContext } from 'react';
import { useToast } from './ToastContext';

export const FavoritesContext = createContext(null);

export const FavoritesProvider = ({ children }) => {
  const { showToast } = useToast();

  const [favorites, setFavorites] = useState(() => {
    try {
      const item = window.localStorage.getItem('travel_favorites');
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.warn('Error reading localStorage', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('travel_favorites', JSON.stringify(favorites));
    } catch (error) {
      console.warn('Error setting localStorage', error);
    }
  }, [favorites]);

  const addFavorite = (country) => {
    setFavorites((prev) => {
      if (prev.some((f) => f.cca3 === country.cca3)) return prev;
      showToast(`${country.name?.common} added to favorites`, 'success');
      return [...prev, country];
    });
  };

  const removeFavorite = (cca3) => {
    setFavorites((prev) => {
      const country = prev.find(c => c.cca3 === cca3);
      if (country) {
        showToast(`${country.name?.common} removed from favorites`, 'info');
      }
      return prev.filter((c) => c.cca3 !== cca3);
    });
  };

  const toggleFavorite = (country) => {
    if (isFavorite(country.cca3)) {
      removeFavorite(country.cca3);
    } else {
      addFavorite(country);
    }
  };

  const isFavorite = (cca3) => {
    return favorites.some((country) => country.cca3 === cca3);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, toggleFavorite, isFavorite, count: favorites.length }}>
      {children}
    </FavoritesContext.Provider>
  );
};
