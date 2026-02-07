import { Component, type ErrorInfo, type ReactNode } from 'react';
import LandingPage from './LandingPage';

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; error: Error | null }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', color: 'red', backgroundColor: '#black' }}>
          <h1>Bir hata oluştu.</h1>
          <pre>{this.state.error?.toString()}</pre>
          <p>Lütfen sayfayı yenileyin veya geliştirici konsolunu kontrol edin.</p>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  return (
    <ErrorBoundary>
      <LandingPage />
    </ErrorBoundary>
  )
}

export default App
