import { useParams, Link } from 'react-router-dom'
import { agriData } from './AgriTab'
import AskAIContent from './AskAIContent'

export default function AgriDetail() {
  const { id } = useParams()
  const item = agriData.find((a) => a.id === Number(id))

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

  if (!item) {
    return (
      <div style={{ textAlign: 'left', maxWidth: 760, margin: '0 auto' }}>
        <p>Agribusiness type not found.</p>
        <Link to='/dashboard/agri' style={backButtonStyle}>Back to Agribusiness</Link>
      </div>
    )
  }

  return (
    <div style={{ textAlign: 'left', maxWidth: 760, margin: '0 auto' }}>
      <Link to='/dashboard/agri' style={backButtonStyle}>Back to Agribusiness</Link>
      <h1 style={{ marginTop: 0, color: '#1b5e3a' }}>{item.name}</h1>
      <p style={{ color: '#555', fontSize: 15 }}><strong>Investment:</strong> {item.investment}</p>
      <p style={{ color: '#555', fontSize: 15 }}><strong>Difficulty:</strong> {item.difficulty}</p>
      <div style={{ color: '#333', lineHeight: 1.8, fontSize: 16, whiteSpace: 'pre-line', marginTop: 24 }}>
        {item.content}
      </div>
      <AskAIContent topic={item.name} category="agri" />
    </div>
  )
}

