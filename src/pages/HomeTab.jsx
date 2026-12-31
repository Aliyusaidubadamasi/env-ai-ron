import { Link } from 'react-router-dom'

const cardStyle = {
  background: 'white',
  border: '1px solid #d6e6dc',
  borderRadius: 16,
  padding: 24,
  textDecoration: 'none',
  color: 'inherit',
  display: 'block',
  boxShadow: '0 4px 14px rgba(13, 59, 34, 0.05)',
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
    desc: 'Search trees suited to your region, learn their environmental and health benefits, and see care tips.'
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

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 640 }}>
          <div className="hero-badge">NATURE-CENTRED URBAN INTELLIGENCE</div>
          <h1 style={{ margin: 0, fontSize: 34, letterSpacing: 0.5, color: '#ffffff' }}>
            Welcome to ENV-AI-RON
          </h1>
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
            border: '1px solid #d6e6dc',
            borderRadius: 16,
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
        gap: 16,
        marginBottom: 48
      }}>
        {quickLinks.map((q) => (
          <Link key={q.to} to={q.to} className="home-card" style={cardStyle}>
            <h3 style={{ marginTop: 0, color: '#1b5e3a', fontSize: 18 }}>{q.title}</h3>
            <p style={{ color: '#555', marginBottom: 14, lineHeight: 1.5, fontSize: 14 }}>{q.desc}</p>
            <span style={{ color: '#1b5e3a', fontWeight: 700, fontSize: 14 }}>Open →</span>
          </Link>
        ))}
      </div>

      {/* About & Impact Section */}
      <div style={{
        background: 'white',
        border: '1px solid #d6e6dc',
        borderRadius: 20,
        padding: 36,
        boxShadow: '0 10px 30px rgba(13, 59, 34, 0.06)'
      }}>
        <div className="section-pill" style={{ marginBottom: 10 }}>ABOUT & IMPACT</div>
        <h2 style={{ marginTop: 0, color: '#1b5e3a', fontSize: 26 }}>Why ENV-AI-RON Matters</h2>

        <p style={{ color: '#333', lineHeight: 1.7, fontSize: 15 }}>
          Rapid urbanization across Africa and the world creates <strong>urban heat islands</strong>, fragmented habitats, and "green deserts" where ornamental landscaping replaces real ecological function. Many cities look green on the surface, but lack native biodiversity, pollinator corridors, and measurable cooling. At the same time, planners, students, and communities often lack accessible tools to design nature-positive urban spaces.
        </p>

        <p style={{ color: '#333', lineHeight: 1.7, fontSize: 15 }}>
          <strong>ENV-AI-RON</strong> answers this with Nature-Centred Artificial Intelligence: combining visual urban analysis, local tree intelligence, climate education, and sustainable agribusiness guidance into one accessible platform. Instead of prioritizing mere aesthetics, ENV-AI-RON recommends species and layouts that maximize ecological, social, and health outcomes.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
          marginTop: 28,
          marginBottom: 28
        }}>
          <div style={{ background: '#f4f8f5', borderRadius: 14, padding: 20, border: '1px solid #d6e6dc' }}>
            <h4 style={{ marginTop: 0, color: '#1b5e3a' }}>Partner Alignment</h4>
            <p style={{ margin: 0, fontSize: 14, color: '#4c5f55', lineHeight: 1.6 }}>
              Built through the <strong>Aspire Institute</strong> leadership program, guided by <strong>NatureCentered.AI</strong> principles (do no harm, be regenerative, be egalitarian), and grounded in ecological research from <strong>ATREE USA</strong>.
            </p>
          </div>

          <div style={{ background: '#f4f8f5', borderRadius: 14, padding: 20, border: '1px solid #d6e6dc' }}>
            <h4 style={{ marginTop: 0, color: '#1b5e3a' }}>UN Sustainable Development Goals</h4>
            <p style={{ margin: 0, fontSize: 14, color: '#4c5f55', lineHeight: 1.6 }}>
              Aligned with <strong>SDG 11</strong> (Sustainable Cities and Communities), <strong>SDG 13</strong> (Climate Action), and <strong>SDG 15</strong> (Life on Land).
            </p>
          </div>
        </div>

        {/* Case study */}
        <div style={{
          background: 'linear-gradient(135deg, #eef7f1 0%, #e1f0e6 100%)',
          borderRadius: 16,
          padding: 24,
          border: '1px solid #cbe0d2'
        }}>
          <h3 style={{ marginTop: 0, color: '#1b5e3a' }}>Sample Urban Case Study: Abuja, Nigeria</h3>
          <p style={{ color: '#333', lineHeight: 1.7, fontSize: 15, marginBottom: 12 }}>
            An urban neighborhood in Abuja with high heat exposure, sparse tree canopy, and poor stormwater drainage was analyzed using ENV-AI-RON. The platform recommended a mixed native planting layout — combining <strong>Neem</strong> and <strong>Moringa</strong> for shade and nutrition, <strong>Acacia</strong> for soil improvement, and rain gardens for water retention — alongside permeable walkways and pollinator corridors.
          </p>
          <p style={{ color: '#333', lineHeight: 1.7, fontSize: 15, marginBottom: 16 }}>
            Expected outcomes include lower peak surface temperatures, improved local air quality, reduced flood risk, and new community agroforestry opportunities.
          </p>
          <Link to="/dashboard/envairon" style={{
            display: 'inline-block',
            padding: '10px 18px',
            borderRadius: 10,
            background: '#1b5e3a',
            color: 'white',
            fontWeight: 700,
            fontSize: 14,
            textDecoration: 'none'
          }}>
            Try an Urban Analysis →
          </Link>
        </div>
      </div>
    </div>
  )
}
