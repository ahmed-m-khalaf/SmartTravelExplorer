import { Search } from 'lucide-react';

export function SearchInput({ value, onChange, placeholder = "Search for a country..." }) {
  return (
    <div className="relative w-full max-w-md" role="search">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-slate-400" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full pl-11 pr-4 py-3.5 bg-white dark:bg-slate-800 border-none rounded-xl shadow-md shadow-slate-200/50 dark:shadow-none text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 transition-all focus:outline-none"
        placeholder={placeholder}
        aria-label="Search countries"
      />
    </div>
  );
}
