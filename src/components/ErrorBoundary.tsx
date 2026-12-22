import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred while displaying this view.',
    };
  }

  componentDidCatch(error: Error): void {
    console.error('UI Boundary caught error:', error);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF9F6] text-[#141311] flex items-center justify-center p-6">
          <div className="max-w-lg w-full border border-[#141311]/15 bg-white p-8">
            <p className="text-xs tracking-widest uppercase text-[#A6813B] mb-2">MUKIX_ART Studio</p>
            <h1 className="font-serif text-3xl mb-3">Something interrupted the display.</h1>
            <p className="text-sm text-[#5E564C] leading-relaxed mb-6">
              Please refresh the page or return to the gallery home. If this involves a saved record,
              your data remains protected.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-[#141311] text-[#FAF9F6] text-xs font-medium tracking-wider uppercase hover:bg-[#24211D] transition-colors cursor-pointer"
            >
              Reload Studio
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
