import { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, HeartOff } from 'lucide-react';
import { Badge } from './Badge';
import { formatPopulation } from '../../utils/helpers';
import { useFavorites } from '../../hooks/useFavorites';

export const CountryCard = memo(function CountryCard({ country }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const isFav = isFavorite(country.cca3);

  const handleFavoriteClick = (e) => {
    e.preventDefault(); // Prevent navigating to details page
    toggleFavorite(country);
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="glass-card flex flex-col group overflow-hidden rounded-2xl h-full block"
      role="article"
      aria-label={`Country details for ${country.name?.common}`}
    >
      <Link to={`/country/${country.cca3}`} className="flex flex-col h-full outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img 
            src={country.flags?.svg || country.flags?.png} 
            alt={`Flag of ${country.name?.common}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <button 
            onClick={handleFavoriteClick}
            aria-label={isFav ? `Remove ${country.name?.common} from favorites` : `Add ${country.name?.common} to favorites`}
            aria-pressed={isFav}
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all duration-300 
              ${isFav 
                ? 'bg-rose-500/20 text-rose-500 border border-rose-500/50 hover:bg-rose-500/30' 
                : 'bg-white/20 text-white border border-white/50 hover:bg-white/40'}`}
          >
            {isFav ? <Heart className="w-5 h-5 fill-current" aria-hidden="true" /> : <Heart className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
        
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="text-xl font-bold mb-3 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {country.name?.common}
          </h3>
          
          <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400 mb-4 flex-grow">
            <p className="flex justify-between">
              <span className="font-semibold text-slate-800 dark:text-slate-200">Population:</span>
              <span>{formatPopulation(country.population)}</span>
            </p>
            <p className="flex justify-between">
              <span className="font-semibold text-slate-800 dark:text-slate-200">Region:</span>
              <span>{country.region}</span>
            </p>
            <p className="flex justify-between">
              <span className="font-semibold text-slate-800 dark:text-slate-200">Capital:</span>
              <span className="truncate ml-2">{country.capital?.[0] || 'N/A'}</span>
            </p>
          </div>
          
          <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2 w-full max-w-full overflow-hidden">
             {country.subregion && (
               <Badge variant="default" className="truncate flex-1 text-center">
                 {country.subregion}
               </Badge>
             )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
});
