import { Link } from 'react-router-dom'

const cardStyle = {
  background: 'white',
  border: '1px solid #e0e7e3',
  borderRadius: 14,
  padding: 22,
  textDecoration: 'none',
  color: 'inherit',
  display: 'block',
  boxShadow: '0 4px 14px rgba(0,0,0,0.04)',
  transition: 'transform 0.15s ease, box-shadow 0.15s ease'
}

const steps = [
  {
    num: '1',
    title: 'Analyze Urban Landscapes',
    desc: 'Use the ENV-AI-RON tab to upload an urban image and get AI-driven green layout recommendations.'
  },
  {
    num: '2',
    title: 'Explore Tree Species',
    desc: 'Search trees suited to your region, learn their environmental benefits, and see care tips.'
  },
  {
    num: '3',
    title: 'Learn Climate Fundamentals',
    desc: 'Read structured lessons on urban heat, carbon, biodiversity, water, and climate resilience.'
  },
  {
    num: '4',
    title: 'Discover Agribusiness',
    desc: 'Explore sustainable farming businesses like poultry, fishery, agroforestry, beekeeping, and more.'
  }
]

const quickLinks = [
  { to: '/dashboard/envairon', title: 'ENV-AI-RON', desc: 'Analyze urban landscapes and plan green interventions.' },
  { to: '/dashboard/trees', title: 'Trees', desc: 'Search tree species and see what suits your area.' },
  { to: '/dashboard/climate', title: 'Climate Education', desc: 'Build your understanding of climate and urban ecology.' },
  { to: '/dashboard/agri', title: 'Agribusiness', desc: 'Explore poultry, fishery, agroforestry, beekeeping, and more.' }
]

export default function HomeTab() {
  return (
    <div>
      <style>{`
        .home-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 24px rgba(27, 94, 58, 0.12) !important;
        }
        .hero-bubble {
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.10);
          animation: float 7s ease-in-out infinite;
        }
        .hero-bubble-1 { width: 150px; height: 150px; top: -30px; right: 8%; }
        .hero-bubble-2 { width: 80px; height: 80px; bottom: -20px; left: 12%; animation-delay: 2s; }
        .hero-badge {
          display: inline-block;
          padding: 6px 16px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.28);
          font-size: 13px;
          letter-spacing: 0.8px;
          margin-bottom: 14px;
          backdrop-filter: blur(6px);
          color: #ffffff;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
      `}</style>

      {/* Hero banner */}
      <div style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #1b5e3a 0%, #0d3b22 100%)',
        color: '#ffffff',
        borderRadius: 20,
        padding: '44px 40px',
        marginBottom: 32,
        boxShadow: '0 10px 30px rgba(13, 59, 34, 0.25)'
      }}>
        <div className="hero-bubble hero-bubble-1" />
        <div className="hero-bubble hero-bubble-2" />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 620 }}>
          <div className="hero-badge">NATURE-CENTRED URBAN INTELLIGENCE</div>
          <h1 style={{ margin: 0, fontSize: 34, letterSpacing: 0.5, color: '#ffffff' }}>Welcome to ENV-AI-RON</h1>
          <p style={{ marginTop: 14, fontSize: 16, lineHeight: 1.6, color: '#e3f2e9' }}>
            ENV-AI-RON helps planners, communities, and learners align green landscapes in cities so they support real ecological function, not just aesthetics.
          </p>
        </div>
      </div>

      {/* How to use it */}
      <h2 style={{ color: '#1b5e3a', marginTop: 0 }}>How to use ENV-AI-RON</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
        gap: 16,
        marginBottom: 36
      }}>
        {steps.map((s) => (
          <div key={s.num} style={{
            background: 'white',
            border: '1px solid #e0e7e3',
            borderRadius: 14,
            padding: 20,
            boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
          }}>
            <div style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: '#e8f5ee',
              color: '#1b5e3a',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 12
            }}>
              {s.num}
            </div>
            <h3 style={{ margin: '0 0 8px 0', color: '#1b5e3a', fontSize: 17 }}>{s.title}</h3>
            <p style={{ margin: 0, color: '#555', fontSize: 14, lineHeight: 1.55 }}>{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Quick access */}
      <h2 style={{ color: '#1b5e3a' }}>Quick Access</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
        gap: 16
      }}>
        {quickLinks.map((q) => (
          <Link key={q.to} to={q.to} className="home-card" style={cardStyle}>
            <h3 style={{ marginTop: 0, color: '#1b5e3a', fontSize: 18 }}>{q.title}</h3>
            <p style={{ color: '#555', marginBottom: 14, lineHeight: 1.5, fontSize: 14 }}>{q.desc}</p>
            <span style={{ color: '#1b5e3a', fontWeight: 700, fontSize: 14 }}>Open →</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
