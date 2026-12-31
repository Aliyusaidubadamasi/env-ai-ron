import { useState } from 'react'

function cleanMarkdown(text) {
  if (!text) return ''
  return text
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/^\s*[\*\-]\s+/gm, '• ')
    .replace(/`/g, '')
    .trim()
}

const suggestionMap = {
  climate: [
    'How does this affect vulnerable communities?',
    'What policies support this in cities?',
    'How can I measure the impact of this?'
  ],
  tree: [
    'How fast does this tree grow?',
    'What soil and water conditions does it need?',
    'What pests or diseases should I watch for?'
  ],
  agri: [
    'What is the startup cost and break-even time?',
    'What are the biggest risks and how to reduce them?',
    'How can I find reliable buyers for this product?'
  ]
}

export default function AskAIContent({ topic, category }) {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const suggestions = suggestionMap[category] || suggestionMap.climate

  async function ask(customQuestion) {
    const q = (customQuestion ?? question).trim()
    if (!q) return
    setLoading(true)
    setError('')
    setAnswer('')
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: 'You are a nature-centred tutor for ENV-AI-RON. The user just read content about "' + topic + '". Answer their follow-up question clearly in plain text without markdown symbols like asterisks or hash signs. Keep it educational and practical. Question: ' + q
            }]
          }]
        })
      })
      const data = await res.json()
      if (!res.ok) {
        setError('API error: ' + (data.error?.message || res.statusText))
        setLoading(false)
        return
      }
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No answer returned.'
      setAnswer(cleanMarkdown(text))
    } catch (err) {
      setError('Failed to get answer. Check your connection.')
    }
    setLoading(false)
  }

  return (
    <div style={{ marginTop: 40, paddingTop: 24, borderTop: '1px solid #e0e7e3' }}>
      <h3 style={{ marginTop: 0, color: '#1b5e3a' }}>Still curious? Ask the AI Tutor about {topic}</h3>
      <p style={{ color: '#555', fontSize: 14, marginBottom: 16 }}>
        Ask a follow-up question about this topic and get a detailed answer instantly.
      </p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          type='text'
          placeholder={'Ask a follow-up question about ' + topic + '...'}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') ask() }}
          style={{ flex: 1, padding: '10px 12px', borderRadius: 8, border: '1px solid #ccc', fontSize: 15 }}
        />
        <button
          onClick={() => ask()}
          disabled={loading}
          style={{ padding: '10px 16px', borderRadius: 8, border: 'none', background: '#1b5e3a', color: 'white', fontWeight: 600, cursor: 'pointer' }}
        >
          {loading ? <><span className='spinner' />Thinking...</> : 'Ask AI'}
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
        {suggestions.map((s, i) => (
          <button
            key={i}
            onClick={() => { setQuestion(s); ask(s) }}
            disabled={loading}
            style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid #1b5e3a', background: 'white', color: '#1b5e3a', fontSize: 13, cursor: 'pointer' }}
          >
            {s}
          </button>
        ))}
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {answer && (
        <div style={{ background: 'white', border: '1px solid #e0e7e3', borderRadius: 12, padding: 24, whiteSpace: 'pre-line', borderLeft: '4px solid #1b5e3a', lineHeight: 1.8, textAlign: 'left', color: '#222', fontSize: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h4 style={{ margin: 0, color: '#1b5e3a' }}>AI Answer</h4>
            <button
              onClick={() => { setAnswer(''); setQuestion('') }}
              style={{ padding: '6px 12px', borderRadius: 6, border: '1px solid #1b5e3a', background: 'white', color: '#1b5e3a', fontWeight: 600, cursor: 'pointer', fontSize: 13 }}
            >
              Back / Close
            </button>
          </div>
          <p style={{ margin: 0 }}>{answer}</p>

          <div style={{ marginTop: 16, paddingTop: 12, borderTop: '1px solid #e0e7e3' }}>
            <p style={{ fontSize: 13, color: '#666', marginBottom: 8 }}>Suggested next questions:</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => { setQuestion(s); ask(s) }}
                  disabled={loading}
                  style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid #1b5e3a', background: '#f0f7f4', color: '#1b5e3a', fontSize: 13, cursor: 'pointer' }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}


