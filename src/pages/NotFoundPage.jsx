import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <PageTransition>
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center text-slate-900 dark:text-white">
        <h1 className="text-9xl font-black font-heading text-transparent bg-clip-text primary-gradient mb-6">
          404
        </h1>
        <h2 className="text-3xl font-bold mb-4">Page Not Found</h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-md mb-8">
          Sorry, the page you are looking for doesn't exist, has been removed, or is temporarily unavailable.
        </p>
        <Link to="/">
          <Button size="lg" className="gap-2">
            <Home className="w-5 h-5" />
            Back to Home
          </Button>
        </Link>
      </div>
    </PageTransition>
  );
}
