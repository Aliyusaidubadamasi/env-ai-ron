import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Something went wrong.' }
  }

  componentDidCatch(error) {
    console.error('App error:', error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 40, textAlign: 'center', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
          <h2 style={{ color: '#1b5e3a' }}>Something went wrong</h2>
          <p style={{ color: '#555' }}>{this.state.message}</p>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '10px 18px',
              borderRadius: 10,
              border: 'none',
              background: '#1b5e3a',
              color: 'white',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            Reload App
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
