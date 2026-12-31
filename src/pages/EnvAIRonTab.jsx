import { useState } from 'react'
import { Link } from 'react-router-dom'
import { treeData } from './TreesTab'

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

export default function EnvAIRonTab() {
  const [imagePreview, setImagePreview] = useState('')
  const [imageBase64, setImageBase64] = useState('')
  const [imageMime, setImageMime] = useState('')
  const [location, setLocation] = useState('')
  const [context, setContext] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [dragActive, setDragActive] = useState(false)

  const [followQuestion, setFollowQuestion] = useState('')
  const [followAnswer, setFollowAnswer] = useState('')
  const [followLoading, setFollowLoading] = useState(false)
  const [followError, setFollowError] = useState('')

  function processFile(file) {
    if (!file) return
    setImageMime(file.type)
    const reader = new FileReader()
    reader.onloadend = () => {
      setImagePreview(reader.result)
      const base64 = String(reader.result).split(',')[1]
      setImageBase64(base64)
    }
    reader.readAsDataURL(file)
  }

  function handleImageChange(e) {
    processFile(e.target.files?.[0])
  }

  function handleDrop(e) {
    e.preventDefault()
    setDragActive(false)
    processFile(e.dataTransfer.files?.[0])
  }

  async function analyzeArea() {
    if (!imageBase64 && !location.trim() && !context.trim()) {
      setError('Please upload an urban image or enter a location/context first.')
      return
    }
    setLoading(true)
    setError('')
    setResult('')
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY
      const parts = []
      if (imageBase64) {
        parts.push({ inline_data: { mime_type: imageMime, data: imageBase64 } })
      }
      parts.push({
        text: 'You are the Nature-Centred AI engine of ENV-AI-RON. Analyze this urban landscape or region realistically based on the image, location, and context provided. Do not restrict yourself to a fixed list of trees. Recommend actual native or locally appropriate tree species, shrubs, green infrastructure, and urban design interventions that fit this exact climate, geography, and community. Structure your plain-text answer without asterisks or hash symbols into: 1. Ecological Diagnosis, 2. Recommended Green Layout and Infrastructure, 3. Realistic Local Tree and Plant Species (list 3 to 6 specific species suited to this exact place), 4. Expected Environmental, Social, and Health Benefits. Location: ' + (location || 'unspecified') + '. Extra context: ' + (context || 'none')
      })

      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({ contents: [{ parts }] })
      })
      const data = await res.json()
      if (!res.ok) {
        setError('API error: ' + (data.error?.message || res.statusText))
        setLoading(false)
        return
      }
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No analysis returned.'
      setResult(cleanMarkdown(text))
    } catch (err) {
      setError('Failed to analyze. Check your connection and API key.')
    }
    setLoading(false)
  }

  async function askFollowUp(customQuestion) {
    const q = (customQuestion ?? followQuestion).trim()
    if (!q) return
    setFollowLoading(true)
    setFollowError('')
    setFollowAnswer('')
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: 'You are a Nature-Centred AI advisor for ENV-AI-RON. The user just received this urban green analysis: ' + result + '. Answer their follow-up question in clear plain text without asterisks or hash symbols. Question: ' + q
            }]
          }]
        })
      })
      const data = await res.json()
      if (!res.ok) {
        setFollowError('API error: ' + (data.error?.message || res.statusText))
        setFollowLoading(false)
        return
      }
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No answer returned.'
      setFollowAnswer(cleanMarkdown(text))
    } catch (err) {
      setFollowError('Failed to get answer. Check your connection.')
    }
    setFollowLoading(false)
  }

  function resetAnalysis() {
    setResult('')
    setError('')
    setFollowAnswer('')
    setFollowQuestion('')
    setFollowError('')
  }

  const matchedTrees = result
    ? treeData.filter((t) => result.toLowerCase().includes(t.name.toLowerCase()))
    : []

  const followSuggestions = [
    'How do I plant and care for these suggested trees?',
    'Which of these trees gives the fastest cooling effect?',
    'How much water and maintenance will they need?'
  ]

  const spinnerStyle = {
    display: 'inline-block',
    width: 14,
    height: 14,
    border: '2px solid rgba(255,255,255,0.4)',
    borderTop: '2px solid #ffffff',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
    marginRight: 8,
    verticalAlign: 'middle'
  }

  return (
    <div style={{ textAlign: 'left', maxWidth: 860, margin: '0 auto' }}>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .dropzone:hover {
          border-color: #1b5e3a !important;
          background: #f0f7f4 !important;
        }
      `}</style>

      <h1 style={{ marginTop: 0, color: '#1b5e3a', textAlign: 'center' }}>ENV-AI-RON</h1>
      <p style={{ color: '#444', marginBottom: 24, textAlign: 'center' }}>
        Upload an urban landscape image and let Nature-Centred AI plan realistic green interventions for maximum ecological impact.
      </p>

      <div style={{ background: 'white', border: '1px solid #e0e7e3', borderRadius: 16, padding: 24, marginBottom: 24, boxShadow: '0 4px 14px rgba(0,0,0,0.04)' }}>
        <h3 style={{ marginTop: 0, color: '#1b5e3a' }}>1. Upload Urban Image</h3>
        <div
          className="dropzone"
          onDragOver={(e) => { e.preventDefault(); setDragActive(true) }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          style={{
            border: dragActive ? '2px dashed #1b5e3a' : '2px dashed #cbd8d0',
            background: dragActive ? '#e8f5ee' : '#f9fcfa',
            borderRadius: 12,
            padding: 28,
            textAlign: 'center',
            marginBottom: 16,
            transition: 'all 0.15s ease'
          }}
        >
          <p style={{ margin: '0 0 10px 0', color: '#444', fontSize: 15 }}>
            Drag and drop an image here, or click to select a file
          </p>
          <input type='file' accept='image/*' onChange={handleImageChange} style={{ fontSize: 14 }} />
        </div>

        {imagePreview && (
          <div style={{ marginBottom: 16 }}>
            <img src={imagePreview} alt='Urban preview' style={{ maxWidth: '100%', maxHeight: 320, borderRadius: 8, border: '1px solid #ccc' }} />
          </div>
        )}

        <h3 style={{ color: '#1b5e3a' }}>2. Location & Context (Optional)</h3>
        <input
          type='text'
          placeholder='City / neighborhood (e.g., Abuja, Lagos, Kano...)'
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #ccc', fontSize: 15, marginBottom: 12, boxSizing: 'border-box' }}
        />
        <input
          type='text'
          placeholder='Extra context (e.g., high heat, poor drainage, school nearby...)'
          value={context}
          onChange={(e) => setContext(e.target.value)}
          style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #ccc', fontSize: 15, marginBottom: 16, boxSizing: 'border-box' }}
        />

        <button
          onClick={analyzeArea}
          disabled={loading}
          style={{ padding: '12px 24px', borderRadius: 8, border: 'none', background: '#1b5e3a', color: 'white', fontWeight: 700, fontSize: 16, cursor: 'pointer' }}
        >
          {loading ? <><span style={spinnerStyle} />Analyzing...</> : 'Start Analysis'}
        </button>
      </div>

      {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: 16 }}>{error}</p>}

      {result && (
        <div style={{ background: 'white', border: '1px solid #e0e7e3', borderRadius: 16, padding: 24, marginBottom: 24, whiteSpace: 'pre-line', lineHeight: 1.8, textAlign: 'left', color: '#222', fontSize: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ margin: 0, color: '#1b5e3a' }}>Nature-Centred AI Analysis</h3>
            <button
              onClick={resetAnalysis}
              style={{ padding: '6px 12px', borderRadius: 6, border: '1px solid #1b5e3a', background: 'white', color: '#1b5e3a', fontWeight: 600, cursor: 'pointer', fontSize: 13 }}
            >
              Back / Clear
            </button>
          </div>
          <p style={{ margin: 0 }}>{result}</p>

          {matchedTrees.length > 0 && (
            <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid #e0e7e3' }}>
              <h4 style={{ marginTop: 0, color: '#1b5e3a' }}>Tree species from our library mentioned in this analysis</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
                {matchedTrees.map((t) => (
                  <Link
                    key={t.id}
                    to={'/dashboard/trees/' + t.id}
                    style={{ padding: '8px 14px', background: '#f0f7f4', border: '1px solid #1b5e3a', borderRadius: 999, color: '#1b5e3a', fontWeight: 600, textDecoration: 'none', fontSize: 14 }}
                  >
                    {t.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid #e0e7e3' }}>
            <Link to='/dashboard/trees' style={{ color: '#1b5e3a', fontWeight: 600, textDecoration: 'none' }}>
              Explore all tree species in the Trees tab
            </Link>
          </div>
        </div>
      )}

      {result && (
        <div style={{ background: 'white', border: '1px solid #e0e7e3', borderRadius: 16, padding: 24, textAlign: 'left' }}>
          <h3 style={{ marginTop: 0, color: '#1b5e3a' }}>Ask the AI about the suggested trees</h3>
          <p style={{ color: '#555', fontSize: 14, marginBottom: 16 }}>
            Curious about planting, maintenance, or benefits of the recommended species? Ask below.
          </p>

          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            <input
              type='text'
              placeholder='Ask about the suggested trees...'
              value={followQuestion}
              onChange={(e) => setFollowQuestion(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') askFollowUp() }}
              style={{ flex: 1, padding: '10px 12px', borderRadius: 8, border: '1px solid #ccc', fontSize: 15 }}
            />
            <button
              onClick={() => askFollowUp()}
              disabled={followLoading}
              style={{ padding: '10px 16px', borderRadius: 8, border: 'none', background: '#1b5e3a', color: 'white', fontWeight: 600, cursor: 'pointer' }}
            >
              {followLoading ? <><span style={spinnerStyle} />Thinking</> : 'Ask AI'}
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            {followSuggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => { setFollowQuestion(s); askFollowUp(s) }}
                disabled={followLoading}
                style={{ padding: '6px 12px', borderRadius: 999, border: '1px solid #1b5e3a', background: 'white', color: '#1b5e3a', fontSize: 13, cursor: 'pointer' }}
              >
                {s}
              </button>
            ))}
          </div>

          {followError && <p style={{ color: 'red' }}>{followError}</p>}

          {followAnswer && (
            <div style={{ background: '#f7faf8', border: '1px solid #e0e7e3', borderRadius: 12, padding: 24, whiteSpace: 'pre-line', lineHeight: 1.8, color: '#222', fontSize: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h4 style={{ margin: 0, color: '#1b5e3a' }}>AI Answer</h4>
                <button
                  onClick={() => { setFollowAnswer(''); setFollowQuestion('') }}
                  style={{ padding: '6px 12px', borderRadius: 6, border: '1px solid #1b5e3a', background: 'white', color: '#1b5e3a', fontWeight: 600, cursor: 'pointer', fontSize: 13 }}
                >
                  Back / Close
                </button>
              </div>
              <p style={{ margin: 0 }}>{followAnswer}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
