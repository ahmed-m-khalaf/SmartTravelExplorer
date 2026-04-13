import { useState, useEffect } from 'react';

export function useFavorites() {
  // Initialize state with data from localStorage if available
  const [favorites, setFavorites] = useState(() => {
    try {
      const item = window.localStorage.getItem('travel_favorites');
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.warn('Error reading localStorage', error);
      return [];
    }
  });

  // Update localStorage whenever favorites change
  useEffect(() => {
    try {
      window.localStorage.setItem('travel_favorites', JSON.stringify(favorites));
    } catch (error) {
      console.warn('Error setting localStorage', error);
    }
  }, [favorites]);

  const addFavorite = (country) => {
    setFavorites((prev) => {
      // Check if already exists
      if (prev.some((f) => f.cca3 === country.cca3)) return prev;
      return [...prev, country];
    });
  };

  const removeFavorite = (cca3) => {
    setFavorites((prev) => prev.filter((country) => country.cca3 !== cca3));
  };

  const toggleFavorite = (country) => {
    const isFav = isFavorite(country.cca3);
    if (isFav) {
      removeFavorite(country.cca3);
    } else {
      addFavorite(country);
    }
  };

  const isFavorite = (cca3) => {
    return favorites.some((country) => country.cca3 === cca3);
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    count: favorites.length,
  };
}
