import { Component } from 'react';

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('ErrorBoundary поймал:', error.message);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          border: '3px solid red',
          padding: '20px',
          margin: '10px 0',
          backgroundColor: '#ffe6e6',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: 'red', marginTop: 0 }}>⚠️ Ошибка в компоненте!</h2>
          <p style={{ fontSize: '16px', marginBottom: '20px' }}>
            Один из компонентов сломался, но приложение продолжает работать.
          </p>
          <button
            onClick={() => this.setState({ hasError: false })}
            style={{
              padding: '10px 20px',
              backgroundColor: '#2196f3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold',
              transition: 'background-color 0.3s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#1976d2'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#2196f3'}
          >
            Попробовать снова
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;