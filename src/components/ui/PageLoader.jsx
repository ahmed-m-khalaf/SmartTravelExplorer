import { Loader2 } from 'lucide-react';

export function PageLoader() {
  return (
    <div className="flex-grow flex flex-col items-center justify-center min-h-[50vh]">
      <Loader2 className="w-10 h-10 text-indigo-600 dark:text-indigo-400 animate-spin mb-4" />
      <p className="text-slate-500 dark:text-slate-400 font-medium animate-pulse">
        Loading content...
      </p>
    </div>
  );
}
