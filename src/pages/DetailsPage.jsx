import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Building2, Users, Globe2, Map, MapPin, MapPinned, Languages, Landmark } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { BackButton } from '../components/ui/BackButton';
import { Badge } from '../components/ui/Badge';
import { ErrorState } from '../components/shared/ErrorState';
import { countriesApi } from '../api/countriesApi';
import { formatPopulation, formatLanguages, formatCurrencies } from '../utils/helpers';
import { Link } from 'react-router-dom';
import { SkeletonCard } from '../components/ui/SkeletonCard';

export function DetailsPage() {
  const { code } = useParams();
  const [country, setCountry] = useState(null);
  const [borders, setBorders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError(null);
      setCountry(null);
      setBorders([]);
      
      try {
        // Fetch country details
        const data = await countriesApi.getByCode(code);
        if (!data) throw new Error('Country not found');
        
        const countryData = Array.isArray(data) ? data[0] : data;
        if (!countryData) throw new Error('Country not found');
        setCountry(countryData);
        
        // Fetch border countries names via their codes
        if (countryData.borders && countryData.borders.length > 0) {
          const borderData = await countriesApi.getBorderCountries(countryData.borders);
          setBorders(borderData);
        }
      } catch (err) {
        console.error('Details fetch error:', err);
        setError('Could not load country details.');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
    window.scrollTo(0, 0);
  }, [code]);

  if (loading) {
    return (
      <PageTransition>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
          <BackButton />
          <div className="grid md:grid-cols-2 gap-12 mt-8">
            <div className="aspect-[4/3] w-full max-w-xl bg-slate-200 dark:bg-slate-800 animate-pulse rounded-xl" />
            <div className="space-y-6 flex-1 w-full max-w-xl">
               <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-lg w-2/3 animate-pulse" />
               <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-lg w-1/3 animate-pulse" />
               <div className="space-y-4 mt-8">
                 {[1, 2, 3, 4, 5].map(i => <div key={i} className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full animate-pulse" />)}
               </div>
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (error || !country) {
    return (
      <PageTransition>
        <div className="max-w-7xl mx-auto px-4 py-12"><BackButton /><ErrorState message={error} /></div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BackButton />

          <div className="grid md:grid-cols-2 gap-12 items-start mt-4">
            
            {/* Visual Column */}
            <div className="space-y-8">
              <div className="rounded-2xl overflow-hidden glass-card p-4 mx-auto w-full">
                <img 
                  src={country.flags?.svg || country.flags?.png} 
                  alt={`Flag of ${country.name?.common}`}
                  className="w-full h-auto object-contain rounded-lg max-h-[400px]"
                />
              </div>
              
              {country.coatOfArms && Object.keys(country.coatOfArms).length > 0 && (
                <div className="flex flex-col items-center p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                  <h3 className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-widest">Coat of Arms</h3>
                  <img 
                    src={country.coatOfArms.svg || country.coatOfArms.png} 
                    alt="Coat of Arms" 
                    className="h-32 object-contain"
                  />
                </div>
              )}
            </div>

            {/* Info Column */}
            <div className="flex flex-col">
              <h1 className="text-4xl sm:text-5xl font-bold font-heading mb-2 text-slate-900 dark:text-white">
                {country.name?.common}
              </h1>
              <p className="text-xl text-slate-500 dark:text-slate-400 mb-8 font-medium">
                {country.name?.official}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                <InfoItem icon={<Users className="w-5 h-5"/>} label="Population" value={formatPopulation(country.population)} />
                <InfoItem icon={<Building2 className="w-5 h-5"/>} label="Capital" value={country.capital?.[0]} />
                <InfoItem icon={<Globe2 className="w-5 h-5"/>} label="Region" value={country.region} />
                <InfoItem icon={<MapPin className="w-5 h-5"/>} label="Sub Region" value={country.subregion} />
                <InfoItem icon={<Landmark className="w-5 h-5"/>} label="Currencies" value={formatCurrencies(country.currencies)} />
                <InfoItem icon={<Languages className="w-5 h-5"/>} label="Languages" value={formatLanguages(country.languages)} />
              </div>

              {/* Borders */}
              {borders.length > 0 && (
                <div className="mb-8 p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <h3 className="text-lg font-semibold font-heading mb-4 text-slate-800 dark:text-slate-200">Border Countries</h3>
                  <div className="flex flex-wrap gap-2">
                    {borders.map(border => (
                      <Link key={border.cca3} to={`/country/${border.cca3}`}>
                        <Badge variant="default" className="hover:bg-indigo-100 hover:text-indigo-800 cursor-pointer block p-2 px-3">
                          {border.name?.common}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Map Link */}
              {country.maps?.googleMaps && (
                <a 
                  href={country.maps.googleMaps} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center self-start gap-2 text-indigo-600 dark:text-indigo-400 hover:underline font-semibold"
                >
                  <MapPinned className="w-5 h-5" />
                  View on Google Maps
                </a>
              )}
            </div>

          </div>
        </div>
      </div>
    </PageTransition>
  );
}

// Helper component for details items
function InfoItem({ icon, label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3">
      <div className="mt-1 text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 p-2 rounded-lg">
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-0.5">{label}</p>
        <p className="font-medium text-slate-900 dark:text-slate-100">{value}</p>
      </div>
    </div>
  );
}
