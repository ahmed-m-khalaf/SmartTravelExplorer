import { useState, useCallback } from 'react';
import { countriesApi } from '../api/countriesApi';

export function useCountries() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCountries = useCallback(async (searchTerm = '', region = '') => {
    setLoading(true);
    setError(null);
    try {
      let result;
      if (searchTerm) {
        result = await countriesApi.searchByName(searchTerm);
      } else if (region) {
        result = await countriesApi.filterByRegion(region);
      } else {
        result = await countriesApi.getAll();
      }
      
      // Sort alphabetically
      const sorted = result.sort((a, b) => 
        a.name.common.localeCompare(b.name.common)
      );
      setData(sorted);
    } catch (err) {
      console.error('Error fetching countries:', err);
      // Determine error type based on status. REST Countries returns 404 for no results.
      if (err.response && err.response.status === 404) {
        setData([]); // Not an error, just no results
      } else {
        setError(err.message || 'Failed to fetch countries');
        setData([]);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchCountries };
}
