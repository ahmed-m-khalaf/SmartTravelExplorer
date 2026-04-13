import { ChevronDown } from 'lucide-react';

const regions = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

export function FilterDropdown({ value, onChange }) {
  return (
    <div className="relative w-full sm:w-56">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Filter by region"
        className="appearance-none block w-full pl-4 pr-10 py-3.5 bg-white dark:bg-slate-800 border-none rounded-xl shadow-md shadow-slate-200/50 dark:shadow-none text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all cursor-pointer"
      >
        <option value="">Filter by Region</option>
        {regions.map((region) => (
          <option key={region} value={region}>
            {region}
          </option>
        ))}
      </select>
      <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-500">
        <ChevronDown className="w-5 h-5" />
      </div>
    </div>
  );
}
