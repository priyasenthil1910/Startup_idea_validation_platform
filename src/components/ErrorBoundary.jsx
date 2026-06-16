import React from 'react';
import { AlertOctagon, RotateCcw, Home } from 'lucide-react';
import GlassCard from './GlassCard';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[ErrorBoundary] Caught unexpected crash:', error, errorInfo);
  }

  handleReset = () => {
    // Clear draft states and reset
    localStorage.removeItem('launchpad_validation_draft');
    sessionStorage.clear();
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#030712] flex items-center justify-center px-4 sm:px-6 lg:px-8 text-gray-100">
          <div className="absolute inset-0 bg-gradient-to-b from-rose-500/5 to-transparent pointer-events-none" />
          
          <GlassCard className="max-w-md w-full p-8 text-center space-y-6 border border-rose-500/20 shadow-2xl shadow-rose-500/5" glow={true}>
            <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-center mx-auto text-rose-500 animate-pulse">
              <AlertOctagon className="w-8 h-8" />
            </div>

            <div className="space-y-2 text-center">
              <h2 className="text-xl font-bold font-outfit text-white">Something Went Wrong</h2>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                An unexpected component rendering error occurred. You can reload the workspace or execute state recovery to clear cached variables.
              </p>
            </div>

            {this.state.error && (
              <pre className="text-[10px] text-left p-3.5 bg-black/40 border border-white/5 rounded-xl text-rose-300 font-mono overflow-x-auto max-h-32 no-scrollbar leading-relaxed">
                {this.state.error.toString()}
              </pre>
            )}

            <div className="h-px bg-white/5" />

            <div className="flex flex-col sm:flex-row gap-3 items-center justify-center">
              <button
                onClick={() => window.location.reload()}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-lg transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reload Page
              </button>
              <button
                onClick={this.handleReset}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold text-gray-400 hover:text-white border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-xl transition-all cursor-pointer"
              >
                <Home className="w-3.5 h-3.5" />
                Reset & Home
              </button>
            </div>
          </GlassCard>
        </div>
      );
    }

    return this.props.children;
  }
}
