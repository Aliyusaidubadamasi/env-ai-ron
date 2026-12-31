import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser, registerUser } from '../auth'

export default function LoginPage() {
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (mode === 'register') {
      if (!name.trim()) {
        setError('Please enter your name.')
        return
      }
      const res = registerUser({ name, email, password })
      if (!res.ok) {
        setError(res.error)
        return
      }
      navigate('/dashboard')
    } else {
      const res = loginUser({ email, password })
      if (!res.ok) {
        setError(res.error)
        return
      }
      navigate('/dashboard')
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
      background: '#f4f8f5',
      overflow: 'hidden'
    }}>
      <style>{`
        @media (max-width: 768px) {
          .login-left { display: none !important; }
          .login-right { width: 100% !important; padding: 24px !important; }
        }
        .login-btn {
          transition: all 0.2s ease;
        }
        .login-btn:hover {
          background: #164a2e !important;
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(27, 94, 58, 0.25);
        }
        .login-input:focus {
          border-color: #1b5e3a !important;
          box-shadow: 0 0 0 3px rgba(27, 94, 58, 0.12) !important;
        }
        .bubble {
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.10);
          backdrop-filter: blur(2px);
          animation: float 6s ease-in-out infinite;
        }
        .bubble-1 { width: 170px; height: 170px; top: 8%; left: 6%; }
        .bubble-2 { width: 95px; height: 95px; bottom: 16%; right: 9%; animation-delay: 1.5s; }
        .bubble-3 { width: 65px; height: 65px; top: 52%; left: 52%; animation-delay: 3s; }
        .bubble-4 { width: 42px; height: 42px; top: 22%; right: 16%; animation-delay: 2.2s; }
        .brand-badge {
          display: inline-block;
          padding: 16px 30px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.13);
          border: 1px solid rgba(255, 255, 255, 0.28);
          box-shadow: 0 10px 34px rgba(0, 0, 0, 0.18), inset 0 1px 0 rgba(255,255,255,0.22);
          backdrop-filter: blur(6px);
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-16px); }
        }
      `}</style>

      <div className="login-left" style={{
        flex: 1,
        position: 'relative',
        background: 'linear-gradient(135deg, #1b5e3a 0%, #0d3b22 100%)',
        color: 'white',
        padding: 60,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        overflow: 'hidden'
      }}>
        <div className="bubble bubble-1" />
        <div className="bubble bubble-2" />
        <div className="bubble bubble-3" />
        <div className="bubble bubble-4" />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 480 }}>
          <div className="brand-badge">
            <h1 style={{
              fontSize: 40,
              margin: 0,
              letterSpacing: 2.5,
              color: '#ffffff',
              fontWeight: 800
            }}>
              ENV-AI-RON
            </h1>
          </div>

          <p style={{
            fontSize: 18,
            lineHeight: 1.6,
            marginTop: 28,
            marginBottom: 0,
            color: '#e8f5ee'
          }}>
            Nature-Centred Artificial Intelligence for greener, healthier, and more resilient cities.
          </p>

          <div style={{
            marginTop: 36,
            fontSize: 13,
            letterSpacing: 0.6,
            color: '#b9dfc9'
          }}>
            Aspire Institute • NatureCentered.AI • ATREE USA
          </div>
        </div>
      </div>

      <div className="login-right" style={{
        width: '45%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
        background: 'linear-gradient(180deg, #f4f8f5 0%, #eaf3ee 100%)'
      }}>
        <form onSubmit={handleSubmit} style={{
          background: 'white',
          padding: 40,
          borderRadius: 20,
          boxShadow: '0 12px 40px rgba(0,0,0,0.08)',
          width: '100%',
          maxWidth: 420
        }}>
          <h2 style={{ margin: 0, color: '#1b5e3a', fontSize: 26 }}>
            {mode === 'login' ? 'Welcome Back' : 'Create Your Account'}
          </h2>
          <p style={{ color: '#555', marginTop: 8, marginBottom: 24, fontSize: 15 }}>
            {mode === 'login'
              ? 'Sign in to explore nature-centred urban intelligence'
              : 'Register to start using ENV-AI-RON'}
          </p>

          {mode === 'register' && (
            <>
              <label style={{ display: 'block', fontSize: 14, color: '#333', marginBottom: 6 }}>Full Name</label>
              <input
                className="login-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Your full name"
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  borderRadius: 10,
                  border: '1px solid #cbd8d0',
                  marginBottom: 16,
                  fontSize: 15,
                  boxSizing: 'border-box',
                  outline: 'none'
                }}
              />
            </>
          )}

          <label style={{ display: 'block', fontSize: 14, color: '#333', marginBottom: 6 }}>Email</label>
          <input
            className="login-input"
            type="email"
            autoComplete="username"
            spellCheck="false"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
            style={{
              width: '100%',
              padding: '11px 14px',
              borderRadius: 10,
              border: '1px solid #cbd8d0',
              marginBottom: 16,
              fontSize: 15,
              boxSizing: 'border-box',
              outline: 'none'
            }}
          />

          <label style={{ display: 'block', fontSize: 14, color: '#333', marginBottom: 6 }}>Password</label>
          <input
            className="login-input"
            type="password"
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Enter password"
            style={{
              width: '100%',
              padding: '11px 14px',
              borderRadius: 10,
              border: '1px solid #cbd8d0',
              marginBottom: 20,
              fontSize: 15,
              boxSizing: 'border-box',
              outline: 'none'
            }}
          />

          {error && (
            <p style={{ color: '#b00020', fontSize: 14, marginTop: 0, marginBottom: 16 }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            className="login-btn"
            style={{
              width: '100%',
              padding: '13px',
              borderRadius: 10,
              border: 'none',
              background: '#1b5e3a',
              color: 'white',
              fontSize: 16,
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>

          <div style={{ marginTop: 20, textAlign: 'center', fontSize: 14, color: '#555' }}>
            {mode === 'login' ? (
              <>
                New to ENV-AI-RON?{' '}
                <button
                  type="button"
                  onClick={() => { setMode('register'); setError('') }}
                  style={{ background: 'none', border: 'none', color: '#1b5e3a', fontWeight: 700, cursor: 'pointer', padding: 0 }}
                >
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => { setMode('login'); setError('') }}
                  style={{ background: 'none', border: 'none', color: '#1b5e3a', fontWeight: 700, cursor: 'pointer', padding: 0 }}
                >
                  Sign In
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
