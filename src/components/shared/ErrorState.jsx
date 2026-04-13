import { AlertCircle } from 'lucide-react';
import { Button } from '../ui/Button';

export function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center min-h-[400px]">
      <div className="bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400 p-4 rounded-full mb-4">
        <AlertCircle className="w-10 h-10" />
      </div>
      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">Something went wrong</h3>
      <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md">
        {message || "We couldn't load the countries data. Please check your connection and try again."}
      </p>
      {onRetry && (
        <Button onClick={onRetry}>Try Again</Button>
      )}
    </div>
  );
}
