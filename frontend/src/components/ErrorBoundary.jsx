import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-ink px-6 text-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-volt">Corté la luz un segundo</p>
            <h1 className="mt-4 font-display text-3xl font-black uppercase text-t1">Algo falló, volvé a cargar</h1>
            <button
              data-testid="error-reload-button"
              onClick={() => window.location.reload()}
              className="mt-6 bg-volt px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-ink hover:bg-volth"
            >
              Recargar
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
