import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';

function AppFallback() {
  return (
    <main className="runtime-fallback">
      <section>
        <p className="eyebrow">AI Consulting New Jersey</p>
        <h1>Turn AI Into Business Results</h1>
        <p>
          Aigenix Future helps businesses identify, build, and launch AI systems that
          automate work, improve customer experiences, and accelerate growth.
        </p>
        <a className="btn btn-primary" href="mailto:hello@aigenixfuture.com?subject=AI%20consultation">
          Book a Consultation
        </a>
      </section>
    </main>
  );
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <AppFallback />;
    }

    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
