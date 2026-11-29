import React from 'react';

// Catches any render error and SHOWS it on screen instead of a black screen.
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('[AETHER] render crash:', error, info?.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{ minHeight: '100vh', background: '#050505', color: '#FAFAFA', padding: 32, fontFamily: 'monospace' }}>
          <h2 style={{ color: '#22D3EE', marginBottom: 12 }}>AETHER OS // RUNTIME FAULT CAUGHT</h2>
          <pre style={{ whiteSpace: 'pre-wrap', background: '#09090B', border: '1px solid #27272A', padding: 16, borderRadius: 8, fontSize: 13, color: '#FCA5A5' }}>
            {String(this.state.error && (this.state.error.stack || this.state.error.message || this.state.error))}
          </pre>
          <button
            onClick={() => { this.setState({ error: null }); window.location.reload(); }}
            style={{ marginTop: 16, padding: '10px 20px', background: '#22D3EE', color: '#050505', border: 'none', borderRadius: 6, fontWeight: 700, cursor: 'pointer' }}
          >
            RELOAD SYSTEM
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Reports promise rejections / async errors on screen too (auto-dismissing).
export function installGlobalErrorOverlay() {
  const show = (msg) => {
    try {
      let el = document.getElementById('aether-error-overlay');
      if (!el) {
        el = document.createElement('div');
        el.id = 'aether-error-overlay';
        el.style.cssText = 'position:fixed;bottom:12px;left:12px;right:12px;z-index:99999;background:#1C0A0A;color:#FCA5A5;border:1px solid #7F1D1D;border-radius:8px;padding:12px 14px;font:12px/1.5 monospace;white-space:pre-wrap;max-height:40vh;overflow:auto';
        document.body.appendChild(el);
      }
      el.textContent = String(msg).slice(0, 2000);
      clearTimeout(el._t);
      el._t = setTimeout(() => el.remove(), 12000);
    } catch { /* ignore */ }
  };
  window.addEventListener('unhandledrejection', (e) => {
    show('ASYNC ERROR: ' + ((e.reason && (e.reason.stack || e.reason.message)) || e.reason));
  });
  window.addEventListener('error', (e) => {
    show('ERROR: ' + ((e.error && (e.error.stack || e.error.message)) || e.message));
  });
}
