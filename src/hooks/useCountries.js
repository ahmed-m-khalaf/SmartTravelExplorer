import { useState, useCallback, useRef } from 'react';
import { countriesApi } from '../api/countriesApi';

const cache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export function useCountries() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Track component unmount
  const isMounted = useRef(true);

  const fetchCountries = useCallback(async (searchTerm = '', region = '') => {
    const cacheKey = `${searchTerm}-${region}`;
    
    // Check cache first
    if (cache.has(cacheKey)) {
      const cached = cache.get(cacheKey);
      if (Date.now() - cached.timestamp < CACHE_TTL) {
        setData(cached.data);
        return;
      }
      cache.delete(cacheKey); // Cache expired
    }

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
      
      const sorted = result.sort((a, b) => 
        a.name.common.localeCompare(b.name.common)
      );
      
      // Save to cache
      cache.set(cacheKey, {
        timestamp: Date.now(),
        data: sorted
      });
      
      if (isMounted.current) setData(sorted);
    } catch (err) {
      console.error('Error fetching countries:', err);
      if (err.response?.status === 404) {
        if (isMounted.current) setData([]); 
      } else {
        if (isMounted.current) {
          setError(err.message || 'Failed to fetch countries');
          setData([]);
        }
      }
    } finally {
      if (isMounted.current) setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchCountries };
}
