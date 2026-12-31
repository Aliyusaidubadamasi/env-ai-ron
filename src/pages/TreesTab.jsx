import { useState } from 'react'
import { Link } from 'react-router-dom'

export const treeData = [
  { id: 1, name: 'Neem', uses: 'Shade, air purification, medicinal', region: 'Tropical & Subtropical', difficulty: 'Low', content: `Neem (Azadirachta indica) is a hardy, fast-growing tree well suited to hot urban environments. It provides dense shade, tolerates poor soil and drought, and its leaves have natural pest-repelling properties. It is widely used in agroforestry and urban greening across tropical regions.

Environmental benefits:
1. Dense canopy provides significant cooling and shade.
2. Tolerates heat, drought, and poor urban soils.
3. Natural pest-repelling properties reduce pesticide need.
4. Supports urban biodiversity and soil health.

Planting and care:
Neem thrives in full sun and well-drained soil. It requires minimal watering once established. Prune regularly to shape the canopy and remove dead branches.` },
  { id: 2, name: 'Moringa', uses: 'Nutrition, erosion control, shade', region: 'Tropical & Subtropical', difficulty: 'Low', content: `Moringa (Moringa oleifera) grows rapidly and is highly nutritious. It is drought-resistant, improves soil, and provides light shade. Ideal for community food security projects and urban gardens.

Environmental benefits:
1. Fast growth provides quick shade and soil cover.
2. Leaves and pods are highly nutritious.
3. Deep roots help prevent soil erosion.
4. Tolerates poor soils and drought.

Planting and care:
Moringa prefers full sun and well-drained soil. It can be grown from seed or cuttings. Regular pruning encourages leaf production and keeps the tree manageable.` },
  { id: 3, name: 'Oak', uses: 'Shade, biodiversity, carbon storage', region: 'Temperate', difficulty: 'Medium', content: `Oaks (Quercus species) are long-lived shade trees that support a wide range of wildlife. They are excellent for urban parks and streets where space allows, and they store significant carbon over their lifetime.

Environmental benefits:
1. Large canopy provides excellent shade and cooling.
2. Supports hundreds of insect and bird species.
3. Long-lived trees store substantial carbon.
4. Improves soil health and water infiltration.

Planting and care:
Oaks need space for their wide canopy and deep roots. They prefer well-drained soil and full sun. Young trees need watering during dry periods; mature trees are more drought-tolerant.` },
  { id: 4, name: 'Maple', uses: 'Shade, ornamental, biodiversity', region: 'Temperate', difficulty: 'Medium', content: `Maples (Acer species) provide beautiful autumn colour and good shade. They prefer moist, well-drained soil and are suitable for parks and residential streets in temperate cities.

Environmental benefits:
1. Attractive canopy provides shade and seasonal colour.
2. Supports local wildlife and pollinators.
3. Improves urban aesthetics and property values.
4. Helps moderate urban temperatures.

Planting and care:
Maples prefer moist, well-drained soil and partial to full sun. Protect from intense heat and drought. Prune in late winter or early spring.` },
  { id: 5, name: 'Baobab', uses: 'Shade, water storage, food', region: 'Arid & Semi-Arid', difficulty: 'Low', content: `The baobab (Adansonia digitata) is extremely drought-tolerant and stores water in its trunk. It provides shade, edible fruit, and is culturally important in many African landscapes.

Environmental benefits:
1. Stores water in its trunk, surviving long droughts.
2. Provides shade and edible nutrient-rich fruit.
3. Supports local wildlife and cultural heritage.
4. Improves soil and water retention in dry landscapes.

Planting and care:
Baobabs need full sun and well-drained soil. They are slow-growing but very long-lived. Once established, they require almost no watering.` },
  { id: 6, name: 'Mango', uses: 'Fruit, shade, agroforestry', region: 'Tropical', difficulty: 'Medium', content: `Mango trees (Mangifera indica) provide delicious fruit, dense shade, and are excellent for agroforestry and urban food trees where space is available. They need warmth and good drainage.

Environmental benefits:
1. Dense canopy provides shade and cooling.
2. Produces nutritious fruit for communities.
3. Supports agroforestry and food security.
4. Attracts pollinators and wildlife.

Planting and care:
Mangoes need full sun, warmth, and well-drained soil. Water young trees regularly; mature trees are more drought-tolerant. Prune to maintain shape and fruit production.` },
  { id: 7, name: 'Ebony', uses: 'Timber, shade, ornamental', region: 'Tropical', difficulty: 'High', content: `Ebony (Diospyros species) is a slow-growing tropical tree prized for its dense, dark wood and attractive form. It provides shade and ornamental value but is slow to establish and sensitive to disturbance.

Environmental benefits:
1. Dense canopy provides shade.
2. High-value timber (sustainably managed).
3. Supports local biodiversity.
4. Ornamental and cultural value.` },
  { id: 8, name: 'Mahogany', uses: 'Timber, shade, biodiversity', region: 'Tropical', difficulty: 'Medium', content: `Mahogany (Swietenia species) is a large tropical hardwood tree that provides valuable timber and dense shade.

Environmental benefits:
1. Large canopy provides excellent shade.
2. Valuable timber.
3. Supports wildlife and soil stability.
4. Suitable for agroforestry and urban parks.` },
  { id: 9, name: 'Acacia', uses: 'Shade, soil improvement, fodder', region: 'Arid & Semi-Arid', difficulty: 'Low', content: `Acacia species are drought-tolerant trees that improve soil through nitrogen fixation and provide shade and fodder.

Environmental benefits:
1. Nitrogen-fixing improves soil fertility.
2. Tolerates drought and poor soils.
3. Provides shade and fodder.
4. Supports dryland restoration.` },
  { id: 10, name: 'Pine', uses: 'Timber, windbreak, shade', region: 'Temperate & Boreal', difficulty: 'Low', content: `Pines are evergreen conifers used for timber, windbreaks, and shade.

Environmental benefits:
1. Evergreen year-round cover.
2. Windbreak and erosion control.
3. Timber and resin production.
4. Habitat for wildlife.` },
  { id: 11, name: 'Eucalyptus', uses: 'Timber, windbreak, essential oils', region: 'Temperate & Subtropical', difficulty: 'Low', content: `Eucalyptus trees are fast-growing and used for timber, windbreaks, and essential oils. They require careful management due to water use.

Environmental benefits:
1. Fast growth and timber.
2. Windbreak and shade.
3. Essential oils.
4. Habitat for some wildlife.` },
  { id: 12, name: 'Bamboo', uses: 'Erosion control, construction, carbon', region: 'Tropical & Subtropical', difficulty: 'Low', content: `Bamboo is a fast-growing grass used for construction, erosion control, and carbon sequestration.

Environmental benefits:
1. Very fast growth and carbon uptake.
2. Erosion control.
3. Sustainable construction material.
4. Provides habitat.` }
]

const cardStyle = {
  background: 'white',
  border: '1px solid #e0e7e3',
  borderRadius: 12,
  padding: 20,
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  textDecoration: 'none',
  color: 'inherit',
  display: 'block'
}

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

export default function TreesTab() {
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')
  const [aiRec, setAiRec] = useState('')
  const [aiTreeInfo, setAiTreeInfo] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const filtered = treeData.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.uses.toLowerCase().includes(search.toLowerCase()) ||
    t.region.toLowerCase().includes(search.toLowerCase())
  )

  async function recommendTrees() {
    if (!location.trim()) return
    setLoading(true)
    setError('')
    setAiRec('')
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: 'You are an urban forestry advisor for ENV-AI-RON. Recommend 3 to 5 tree species suitable for urban planting in ' + location + '. Explain why each suits the local climate and environment. Answer in plain text without markdown symbols like asterisks or hash signs.'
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
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No recommendation returned.'
      setAiRec(cleanMarkdown(text))
    } catch (err) {
      setError('Failed to get recommendation. Check your connection.')
    }
    setLoading(false)
  }

  async function askAboutTree() {
    if (!search.trim()) return
    setLoading(true)
    setError('')
    setAiTreeInfo('')
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: 'You are an urban forestry tutor for ENV-AI-RON. Give detailed information about the tree named: ' + search + '. Include its uses, suitable region, environmental benefits, and maintenance. Answer in plain text without markdown symbols like asterisks or hash signs.'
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
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No information returned.'
      setAiTreeInfo(cleanMarkdown(text))
    } catch (err) {
      setError('Failed to get tree info. Check your connection.')
    }
    setLoading(false)
  }

  return (
    <div style={{ textAlign: 'left' }}>
      <h1 style={{ marginTop: 0, color: '#1b5e3a', textAlign: 'center' }}>Trees</h1>
      <p style={{ color: '#444', marginBottom: 24, textAlign: 'center' }}>Search tree species and see what suits your area.</p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, maxWidth: 600, margin: '0 auto 16px auto' }}>
        <input
          type='text'
          placeholder='Search trees or ask AI about any tree...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, padding: '10px 12px', borderRadius: 8, border: '1px solid #ccc', fontSize: 15 }}
        />
        <button
          onClick={askAboutTree}
          disabled={loading}
          style={{ padding: '10px 16px', borderRadius: 8, border: 'none', background: '#1b5e3a', color: 'white', fontWeight: 600, cursor: 'pointer' }}
        >
          {loading ? 'Thinking...' : 'Ask AI'}
        </button>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24, maxWidth: 600, margin: '0 auto 24px auto' }}>
        <input
          type='text'
          placeholder='Enter your city or region for AI tree recommendations...'
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{ flex: 1, padding: '10px 12px', borderRadius: 8, border: '1px solid #ccc', fontSize: 15 }}
        />
        <button
          onClick={recommendTrees}
          disabled={loading}
          style={{ padding: '10px 16px', borderRadius: 8, border: 'none', background: '#1b5e3a', color: 'white', fontWeight: 600, cursor: 'pointer' }}
        >
          {loading ? 'Thinking...' : 'Recommend'}
        </button>
      </div>

      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      {aiTreeInfo && (
        <div style={{ background: 'white', border: '1px solid #e0e7e3', borderRadius: 12, padding: 24, marginBottom: 24, whiteSpace: 'pre-line', lineHeight: 1.8, textAlign: 'left', color: '#222', fontSize: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ margin: 0, color: '#1b5e3a' }}>AI Info: {search}</h3>
            <button
              onClick={() => { setAiTreeInfo(''); setSearch('') }}
              style={{ padding: '6px 12px', borderRadius: 6, border: '1px solid #1b5e3a', background: 'white', color: '#1b5e3a', fontWeight: 600, cursor: 'pointer', fontSize: 13 }}
            >
              Back / Close
            </button>
          </div>
          <p style={{ margin: 0 }}>{aiTreeInfo}</p>
        </div>
      )}

      {aiRec && (
        <div style={{ background: 'white', border: '1px solid #e0e7e3', borderRadius: 12, padding: 24, marginBottom: 24, whiteSpace: 'pre-line', lineHeight: 1.8, textAlign: 'left', color: '#222', fontSize: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ margin: 0, color: '#1b5e3a' }}>AI Tree Recommendation for {location}</h3>
            <button
              onClick={() => { setAiRec(''); setLocation('') }}
              style={{ padding: '6px 12px', borderRadius: 6, border: '1px solid #1b5e3a', background: 'white', color: '#1b5e3a', fontWeight: 600, cursor: 'pointer', fontSize: 13 }}
            >
              Back / Close
            </button>
          </div>
          <p style={{ margin: 0 }}>{aiRec}</p>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
        {filtered.map((t) => (
          <Link key={t.id} to={'/dashboard/trees/' + t.id} style={cardStyle}>
            <h3 style={{ marginTop: 0, color: '#1b5e3a' }}>{t.name}</h3>
            <p style={{ color: '#555', lineHeight: 1.5 }}><strong>Uses:</strong> {t.uses}</p>
            <p style={{ color: '#777', fontSize: 13 }}><strong>Region:</strong> {t.region} • <strong>Care:</strong> {t.difficulty}</p>
            <span style={{ color: '#1b5e3a', fontWeight: 600 }}>View details</span>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p style={{ color: '#888', textAlign: 'center' }}>No static trees match your search. Try clicking Ask AI above.</p>
      )}
    </div>
  )
}
