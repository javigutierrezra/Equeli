import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  private handleResetAndReload = () => {
    try {
      localStorage.clear();
    } catch (e) {}
    window.location.reload();
  };

  private handleGoHome = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.href = '/';
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[400px] flex items-center justify-center p-6 bg-[#faf8f5] text-[#2c1a0e] rounded-3xl border border-[#ebdccb] my-6">
          <div className="max-w-md w-full bg-white p-6 sm:p-8 rounded-3xl border border-[#e8ded3] shadow-lg text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto border border-amber-200">
              <AlertTriangle className="w-7 h-7" />
            </div>

            <div>
              <h3 className="text-lg font-black text-[#2c1a0e]">
                {this.props.fallbackTitle || 'Hubo un detalle al cargar esta sección'}
              </h3>
              <p className="text-xs text-[#7a5c43] mt-1.5 leading-relaxed">
                Es posible que existan datos antiguos o en caché en tu navegador. Puedes restaurar los datos iniciales de la demo con un clic para continuar explorando sin problemas.
              </p>
            </div>

            {this.state.error && (
              <div className="p-3 bg-red-50 rounded-xl border border-red-200 text-left">
                <span className="text-[10px] font-bold text-red-900 block uppercase">Detalle técnico:</span>
                <p className="text-xs font-mono text-red-700 truncate mt-0.5">
                  {this.state.error.message || String(this.state.error)}
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <button
                type="button"
                onClick={this.handleResetAndReload}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#1e5631] hover:bg-[#164324] text-white font-black text-xs transition flex items-center justify-center space-x-1.5 shadow-xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restablecer Datos Demo</span>
              </button>

              <button
                type="button"
                onClick={this.handleGoHome}
                className="py-2.5 px-4 rounded-xl bg-[#faf7f2] hover:bg-[#ede5d8] text-[#54331c] border border-[#e8ded3] font-bold text-xs transition flex items-center justify-center space-x-1.5"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Inicio</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
