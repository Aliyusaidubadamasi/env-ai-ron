import { useParams, Link } from 'react-router-dom'
import { climateModules } from './ClimateTab'
import AskAIContent from './AskAIContent'

export default function ClimateDetail() {
  const { id } = useParams()
  const module = climateModules.find((m) => m.id === Number(id))

  const backButtonStyle = {
    display: 'inline-block',
    padding: '8px 16px',
    background: 'white',
    border: '1px solid #1b5e3a',
    borderRadius: 8,
    color: '#1b5e3a',
    fontWeight: 600,
    textDecoration: 'none',
    marginBottom: 20,
    fontSize: 14
  }

  if (!module) {
    return (
      <div style={{ textAlign: 'left', maxWidth: 760, margin: '0 auto' }}>
        <p>Module not found.</p>
        <Link to='/dashboard/climate' style={backButtonStyle}>Back to Climate Education</Link>
      </div>
    )
  }

  return (
    <div style={{ textAlign: 'left', maxWidth: 760, margin: '0 auto' }}>
      <Link to='/dashboard/climate' style={backButtonStyle}>Back to Climate Education</Link>
      <h1 style={{ marginTop: 0, color: '#1b5e3a' }}>{module.title}</h1>
      <p style={{ color: '#888', fontSize: 14 }}>{module.duration} read</p>
      <div style={{ color: '#333', lineHeight: 1.8, fontSize: 16, whiteSpace: 'pre-line' }}>
        {module.content}
      </div>
      <AskAIContent topic={module.title} category="climate" />
    </div>
  )
}

