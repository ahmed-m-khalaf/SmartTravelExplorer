import React from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';
import { Button } from '../ui/Button';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // You can also log the error to an error reporting service here
    console.error("Uncaught error:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] p-8 text-center bg-slate-50 dark:bg-slate-900">
          <div className="bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400 p-6 rounded-full mb-6">
            <AlertTriangle className="w-12 h-12" />
          </div>
          <h1 className="text-3xl font-bold font-heading text-slate-900 dark:text-white mb-4">
            Oops, something went wrong!
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-8">
            An unexpected error occurred. This has been logged. Please try refreshing the page.
          </p>
          <Button onClick={this.handleReset} size="lg" className="gap-2">
            <RefreshCcw className="w-5 h-5" />
            Reload Page
          </Button>
          
          {process.env.NODE_ENV === 'development' && this.state.error && (
            <div className="mt-12 text-left max-w-3xl w-full">
              <p className="text-sm font-semibold text-rose-500 mb-2">Error Details (dev only):</p>
              <pre className="bg-slate-800 text-slate-300 p-4 rounded-xl text-xs overflow-x-auto w-full">
                {this.state.error.toString()}
              </pre>
            </div>
          )}
        </div>
      );
    }

    return this.props.children; 
  }
}
