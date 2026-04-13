import { Globe, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          
          <div className="flex flex-col items-center md:items-start">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-indigo-600 p-1 rounded-md text-white">
                <Globe className="w-5 h-5" />
              </div>
              <span className="font-heading font-bold text-lg text-slate-900 dark:text-white">
                Smart Travel
              </span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 text-sm text-center md:text-left max-w-xs">
              Explore the world's countries, learn about their cultures, and plan your next adventure.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
              Quick Links
            </span>
            <div className="flex space-x-6">
              <Link to="/explore" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Explore</Link>
              <Link to="/about" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About</Link>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end">
             <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mt-4 md:mt-0">
               Built with <Heart className="w-4 h-4 mx-1 text-rose-500 fill-rose-500" /> by You
             </div>
             <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
               Data provided by REST Countries API
             </p>
          </div>
          
        </div>
      </div>
    </footer>
  );
}
