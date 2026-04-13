import { SearchX } from 'lucide-react';
import { Button } from '../ui/Button';

export function EmptyState({ message, onClear }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center min-h-[400px]">
      <div className="bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 p-4 rounded-full mb-4">
        <SearchX className="w-10 h-10" />
      </div>
      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">No results found</h3>
      <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md">
        {message || "We couldn't find what you're looking for. Try a different search term or filter."}
      </p>
      {onClear && (
        <Button variant="secondary" onClick={onClear}>Clear Filters</Button>
      )}
    </div>
  );
}
