import { useState } from 'react'
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom'
import { getSession, logoutUser } from '../auth'

export default function DashboardLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const session = getSession()

  function handleLogout() {
    logoutUser()
    navigate('/login')
  }

  const tabStyle = ({ isActive }) => ({
    padding: '8px 14px',
    borderRadius: 999,
    textDecoration: 'none',
    background: isActive ? '#1b5e3a' : 'transparent',
    fontWeight: isActive ? 700 : 500,
    fontSize: 14,
    transition: 'all 0.15s ease',
    whiteSpace: 'nowrap',
    display: 'inline-block'
  })

  const mobileTabStyle = ({ isActive }) => ({
    display: 'block',
    padding: '12px 18px',
    textDecoration: 'none',
    color: isActive ? '#1b5e3a' : '#333',
    fontWeight: isActive ? 700 : 500,
    background: isActive ? '#f0f7f4' : 'transparent',
    fontSize: 15,
    borderBottom: '1px solid #eef3ef'
  })

  const tabs = [
    { to: '/dashboard/home', label: 'Home' },
    { to: '/dashboard/climate', label: 'Climate Education' },
    { to: '/dashboard/trees', label: 'Trees' },
    { to: '/dashboard/agri', label: 'Agribusiness' },
    { to: '/dashboard/envairon', label: 'ENV-AI-RON' }
  ]

  return (
    <div style={{ minHeight: '100vh' }}>
      <style>{`
        @media (max-width: 860px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        .mobile-menu-btn { display: none; }
        .nav-pill:hover { background: #edf6f1 !important; }
        .nav-pill:hover span { color: #1b5e3a !important; }
      `}</style>

      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 30,
        background: 'rgba(255,255,255,0.88)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(220,231,224,0.9)'
      }}>
        <div style={{
          maxWidth: 1180,
          margin: '0 auto',
          padding: '12px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #1b5e3a, #24784b)',
              color: 'white',
              fontWeight: 800,
              fontSize: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(27,94,58,0.25)'
            }}>
              E
            </div>
            <span style={{
              fontWeight: 800,
              color: '#1b5e3a',
              fontSize: 18,
              letterSpacing: 0.6
            }}>
              ENV-AI-RON
            </span>
          </div>

          <nav className="desktop-nav" style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            {tabs.map((t) => (
              <NavLink key={t.to} to={t.to} className="nav-pill" style={tabStyle}>
                {({ isActive }) => (
                  <span style={{ color: isActive ? '#ffffff' : '#405348', fontWeight: isActive ? 700 : 500, fontSize: 14 }}>
                    {t.label}
                  </span>
                )}
              </NavLink>
            ))}

            <div style={{ width: 1, height: 22, background: '#dce7e0', margin: '0 8px' }} />

            {session && (
              <Link
                to="/dashboard/profile"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  textDecoration: 'none',
                  color: '#1b5e3a',
                  fontWeight: 600,
                  fontSize: 13,
                  padding: '4px 8px',
                  borderRadius: 999,
                  transition: 'background 0.15s ease'
                }}
                title="Open Profile"
              >
                <span style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: '#1b5e3a',
                  color: 'white',
                  fontSize: 12,
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden'
                }}>
                  {session.avatar ? (
                    <img src={session.avatar} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    (session.name || 'U').charAt(0).toUpperCase()
                  )}
                </span>
                <span style={{ maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {session.name || session.email}
                </span>
              </Link>
            )}

            <button
              onClick={handleLogout}
              style={{
                padding: '7px 12px',
                borderRadius: 999,
                border: '1px solid #cddcd4',
                background: 'white',
                color: '#1b5e3a',
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer'
              }}
            >
              Logout
            </button>
          </nav>

          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              background: '#f0f7f4',
              border: '1px solid #cddcd4',
              borderRadius: 10,
              color: '#1b5e3a',
              fontSize: 18,
              width: 40,
              height: 40,
              cursor: 'pointer'
            }}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>

        {menuOpen && (
          <div style={{
            background: 'white',
            borderBottom: '1px solid #dce7e0',
            boxShadow: '0 10px 24px rgba(0,0,0,0.08)'
          }}>
            {tabs.map((t) => (
              <NavLink
                key={t.to}
                to={t.to}
                onClick={() => setMenuOpen(false)}
                style={mobileTabStyle}
              >
                {t.label}
              </NavLink>
            ))}
            <NavLink
              to="/dashboard/profile"
              onClick={() => setMenuOpen(false)}
              style={mobileTabStyle}
            >
              Profile
            </NavLink>
            {session && (
              <div style={{ padding: '12px 18px', fontSize: 13, color: '#55665d' }}>
                Signed in as {session.name || session.email}
              </div>
            )}
            <button
              onClick={() => { setMenuOpen(false); handleLogout() }}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '12px 18px',
                background: 'none',
                border: 'none',
                color: '#1b5e3a',
                fontWeight: 700,
                fontSize: 15,
                cursor: 'pointer'
              }}
            >
              Logout
            </button>
          </div>
        )}
      </header>

      <main style={{
        maxWidth: 1180,
        margin: '0 auto',
        padding: '32px 24px 64px',
        textAlign: 'left'
      }}>
        <Outlet />
      </main>
    </div>
  )
}
