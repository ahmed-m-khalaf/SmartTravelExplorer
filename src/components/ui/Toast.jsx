import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Info, XCircle, X } from 'lucide-react';

export function Toast({ toast, onRemove }) {
  const { message, type } = toast;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
    error: <XCircle className="w-5 h-5 text-rose-500" />,
    info: <Info className="w-5 h-5 text-indigo-500" />
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
        className="pointer-events-auto flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl shadow-slate-200/50 dark:shadow-none rounded-xl min-w-[300px] max-w-md"
        role="alert"
        aria-live="assertive"
      >
        <div className="flex-shrink-0">
          {icons[type]}
        </div>
        <p className="flex-grow text-sm font-medium text-slate-800 dark:text-slate-200">
          {message}
        </p>
        <button 
          onClick={onRemove}
          className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1 flex-shrink-0"
          aria-label="Close notification"
        >
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
