import { useState, useEffect, useMemo, useCallback } from 'react';
import { PageTransition } from '../components/layout/PageTransition';
import { CountryCard } from '../components/ui/CountryCard';
import { SkeletonCard } from '../components/ui/SkeletonCard';
import { SearchInput } from '../components/shared/SearchInput';
import { FilterDropdown } from '../components/shared/FilterDropdown';
import { Pagination } from '../components/shared/Pagination';
import { EmptyState } from '../components/shared/EmptyState';
import { ErrorState } from '../components/shared/ErrorState';
import { useCountries } from '../hooks/useCountries';
import { useDebounce } from '../hooks/useDebounce';
import { motion } from 'framer-motion';

export function ExplorePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [region, setRegion] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const { data: countries, loading, error, fetchCountries } = useCountries();

  // Fetch data when debounced search or region changes
  useEffect(() => {
    // Reset to page 1 on new search or filter
    setCurrentPage(1);
    
    // Only search by one criteria. REST Countries API prefers name search if both exist
    if (debouncedSearchTerm) {
      fetchCountries(debouncedSearchTerm, '');
      if (region) setRegion(''); // Clear region if user types a search
    } else if (region) {
      fetchCountries('', region);
    } else {
      fetchCountries();
    }
  }, [debouncedSearchTerm, region, fetchCountries]);

  // Handle Pagination logic
  const currentCountries = useMemo(() => {
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    return countries.slice(indexOfFirstItem, indexOfLastItem);
  }, [currentPage, countries]);

  const handleClearFilters = useCallback(() => {
    setSearchTerm('');
    setRegion('');
  }, []);

  const containerVariants = useMemo(() => ({
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  }), []);

  const itemVariants = useMemo(() => ({
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }), []);

  return (
    <PageTransition>
      <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-8">
            <h1 className="text-3xl font-bold font-heading mb-6 text-slate-900 dark:text-white">Explore Countries</h1>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
              <SearchInput 
                value={searchTerm} 
                onChange={setSearchTerm} 
              />
              <FilterDropdown 
                value={region} 
                onChange={setRegion} 
              />
            </div>
          </div>

          <div className="mb-6 flex justify-between items-center text-sm font-medium text-slate-500 dark:text-slate-400">
            <span>
              {loading ? 'Searching...' : `Found ${countries.length} countries`}
            </span>
          </div>

          {/* Conditional Rendering Content */}
          {error ? (
            <ErrorState message={error} onRetry={() => fetchCountries(searchTerm, region)} />
          ) : loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {[...Array(8)].map((_, i) => (
                <div key={i}><SkeletonCard /></div>
              ))}
            </div>
          ) : countries.length === 0 ? (
            <EmptyState onClear={handleClearFilters} />
          ) : (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {currentCountries.map((country) => (
                <motion.div key={country.cca3} variants={itemVariants} className="h-full">
                  <CountryCard country={country} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Pagination */}
          {!loading && !error && countries.length > 0 && (
            <Pagination 
              currentPage={currentPage}
              totalItems={countries.length}
              itemsPerPage={itemsPerPage}
              onPageChange={setCurrentPage}
            />
          )}

        </div>
      </div>
    </PageTransition>
  );
}
