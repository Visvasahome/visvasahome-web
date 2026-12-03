import { StrictMode, Component } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import {
  forceCacheBustedReload,
  isChunkLoadError,
  reloadOncePerBuild,
  stripCacheBustParam,
} from './utils/chunkRecovery.js';

if (typeof window !== 'undefined') {
  stripCacheBustParam();
  window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault();
    reloadOncePerBuild(String(event?.payload?.message || 'vite-preload'));
  });
}

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error) {
    if (isChunkLoadError(error)) {
      reloadOncePerBuild(String(error?.message || 'chunk-error'));
    }
  }

  render() {
    if (this.state.hasError) {
      const chunkErr = isChunkLoadError(this.state.error);
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
          background: '#F7F7F8',
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          color: '#111827',
        }}>
          <div style={{
            maxWidth: 420,
            width: '100%',
            background: '#FFFFFF',
            borderRadius: 18,
            border: '1px solid #E2E8F0',
            padding: '28px 24px',
            textAlign: 'center',
            boxShadow: '0 14px 32px rgba(15, 23, 42, 0.08)',
          }}>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: 10 }}>
              {chunkErr ? 'New version available' : 'Something went wrong'}
            </h1>
            <p style={{ fontSize: '0.9rem', color: '#4B5563', lineHeight: 1.55, marginBottom: 20 }}>
              {chunkErr
                ? 'A newer version of VisvasaHome was published. Reload to fetch the latest page.'
                : 'An unexpected error interrupted loading this page.'}
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={forceCacheBustedReload}
                style={{
                  padding: '10px 20px',
                  borderRadius: 9999,
                  background: '#0E1DC7',
                  color: '#FFFFFF',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Reload Page
              </button>
              <a
                href="/"
                style={{
                  padding: '10px 20px',
                  borderRadius: 9999,
                  background: '#F1F5F9',
                  color: '#1E293B',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                Go Home
              </a>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
