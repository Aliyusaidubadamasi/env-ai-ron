import { useParams, Link } from 'react-router-dom'
import { treeData } from './TreesTab'
import AskAIContent from './AskAIContent'

export default function TreeDetail() {
  const { id } = useParams()
  const tree = treeData.find((t) => t.id === Number(id))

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

  if (!tree) {
    return (
      <div style={{ textAlign: 'left', maxWidth: 760, margin: '0 auto' }}>
        <p>Tree not found.</p>
        <Link to='/dashboard/trees' style={backButtonStyle}>Back to Trees</Link>
      </div>
    )
  }

  return (
    <div style={{ textAlign: 'left', maxWidth: 760, margin: '0 auto' }}>
      <Link to='/dashboard/trees' style={backButtonStyle}>Back to Trees</Link>
      <h1 style={{ marginTop: 0, color: '#1b5e3a' }}>{tree.name}</h1>
      <p style={{ color: '#555', fontSize: 15 }}><strong>Uses:</strong> {tree.uses}</p>
      <p style={{ color: '#555', fontSize: 15 }}><strong>Region:</strong> {tree.region}</p>
      <p style={{ color: '#555', fontSize: 15 }}><strong>Maintenance:</strong> {tree.difficulty}</p>
      <div style={{ color: '#333', lineHeight: 1.8, fontSize: 16, whiteSpace: 'pre-line', marginTop: 24 }}>
        {tree.content}
      </div>
      <AskAIContent topic={tree.name} category="tree" />
    </div>
  )
}

