import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF8F3] text-[#18202C] flex items-center justify-center p-6">
          <div className="max-w-lg w-full border border-[#DED7C8] bg-white p-8">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#9A3412]">
              Application Notice
            </div>
            <h1 className="mt-2 font-serif text-2xl font-semibold text-[#0E1726]">
              Unable to complete operation
            </h1>
            <p className="mt-3 text-sm text-[#4A5362] leading-relaxed break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 px-4 py-2 text-xs font-semibold bg-[#0E1726] text-white hover:bg-[#1B2A42] transition-colors"
            >
              Reload Catalogue
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
