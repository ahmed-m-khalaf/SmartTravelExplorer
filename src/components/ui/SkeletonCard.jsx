export function SkeletonCard() {
  return (
    <div className="glass-card rounded-2xl h-full flex flex-col overflow-hidden animate-pulse">
      {/* Image placeholder */}
      <div className="aspect-[4/3] bg-slate-200 dark:bg-slate-700 w-full" />
      
      {/* Content placeholder */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Title */}
        <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded-lg w-3/4 mb-4" />
        
        {/* Details */}
        <div className="space-y-3 mb-6">
          <div className="flex justify-between">
            <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
            <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
          </div>
          <div className="flex justify-between">
            <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
            <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-1/4" />
          </div>
          <div className="flex justify-between">
            <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
            <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-2/5" />
          </div>
        </div>
        
        {/* Footer */}
        <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
           <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-1/2" />
        </div>
      </div>
    </div>
  );
}
