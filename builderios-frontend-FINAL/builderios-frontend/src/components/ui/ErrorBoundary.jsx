import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // Log to error tracking service (Sentry etc.) here
    console.error('[BuilderOS Error]', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="min-h-screen bg-[#05050b] flex items-center justify-center p-6">
        <div className="max-w-sm w-full text-center">
          <div className="text-5xl mb-4" style={{ color: '#252540' }}>⚠</div>
          <h2 className="text-base font-bold text-slate-100 mb-2">Something went wrong</h2>
          <p className="text-xs text-slate-500 mb-6 leading-relaxed">
            BuilderOS hit an unexpected error. Your data is safe.
          </p>
          {this.props.showDetail && this.state.error && (
            <pre className="text-left text-[10px] text-slate-600 bg-[#0a0a12] p-3 rounded-lg mb-5 overflow-auto max-h-32">
              {this.state.error.message}
            </pre>
          )}
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="px-4 py-2 rounded text-sm text-slate-300 border border-[#252540] hover:border-[#3a3a5c] transition-colors">
              Try again
            </button>
            <button
              onClick={() => window.location.href = '/dashboard'}
              className="px-4 py-2 rounded text-sm font-semibold text-black"
              style={{ background: '#00cfff' }}>
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
