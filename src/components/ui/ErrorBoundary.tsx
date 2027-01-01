import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Đã xảy ra lỗi không xác định khi hiển thị trang.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[MT POD KOREA Runtime Error]', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            backgroundColor: '#000000',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            fontFamily: 'Manrope, Inter, system-ui, sans-serif',
          }}
        >
          <div
            style={{
              maxWidth: '520px',
              width: '100%',
              border: '1px solid #222222',
              backgroundColor: '#111111',
              padding: '32px',
              borderRadius: '4px',
            }}
          >
            <p
              style={{
                fontSize: '11px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#BDBDBD',
                margin: 0,
              }}
            >
              MT POD KOREA · Runtime Fallback
            </p>
            <h1 style={{ fontSize: '24px', fontWeight: 300, marginTop: '12px', marginBottom: '12px' }}>
              Không thể hiển thị nội dung
            </h1>
            <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#BDBDBD', marginBottom: '20px' }}>
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                backgroundColor: '#FFFFFF',
                color: '#000000',
                border: 'none',
                padding: '10px 20px',
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                borderRadius: '2px',
              }}
            >
              Tải lại trang
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
