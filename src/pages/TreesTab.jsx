import { useState } from 'react'
import { Link } from 'react-router-dom'
import { callAI } from '../ai'

export const treeData = [
  { id: 1, name: 'Neem', uses: 'Shade, air purification, medicinal', region: 'Tropical & Subtropical', difficulty: 'Low', content: 'Neem (Azadirachta indica) is a hardy, fast-growing tree well suited to hot urban environments. It provides dense shade, tolerates poor soil and drought, and its leaves have natural pest-repelling properties.\n\nEnvironmental Benefits:\n1. Dense canopy provides cooling and shade.\n2. Tolerates heat, drought, and poor soils.\n3. Natural pest-repelling properties.\n4. Supports urban biodiversity and soil health.\n\nHealth Benefits:\nNeem leaves and bark have antibacterial, antifungal, and anti-inflammatory properties. Used in skin care, dental care, and natural insect repellents. Air-purifying qualities help reduce airborne pollutants.\n\nPlanting and Care:\nFull sun and well-drained soil. Minimal watering once established. Prune regularly.' },
  { id: 2, name: 'Moringa', uses: 'Nutrition, erosion control, shade', region: 'Tropical & Subtropical', difficulty: 'Low', content: 'Moringa (Moringa oleifera) grows rapidly and is highly nutritious. It is drought-resistant, improves soil, and provides light shade.\n\nEnvironmental Benefits:\n1. Fast growth provides quick shade.\n2. Leaves and pods are highly nutritious.\n3. Deep roots prevent soil erosion.\n4. Tolerates poor soils and drought.\n\nHealth Benefits:\nOften called the "miracle tree" — leaves and pods are packed with vitamins, minerals, and antioxidants. Supports immunity and combats malnutrition.\n\nPlanting and Care:\nFull sun and well-drained soil. Grown from seed or cuttings. Regular pruning encourages leaf production.' },
  { id: 3, name: 'Oak', uses: 'Shade, biodiversity, carbon storage', region: 'Temperate', difficulty: 'Medium', content: 'Oaks (Quercus species) are long-lived shade trees that support a wide range of wildlife.\n\nEnvironmental Benefits:\n1. Large canopy provides shade and cooling.\n2. Supports hundreds of insect and bird species.\n3. Long-lived trees store substantial carbon.\n4. Improves soil health and water infiltration.\n\nHealth Benefits:\nFilter pollutants and provide oxygen. Shade reduces heat stress. Spending time near oak trees reduces stress and improves mental well-being.\n\nPlanting and Care:\nSpace for wide canopy and deep roots. Well-drained soil and full sun.' },
  { id: 4, name: 'Maple', uses: 'Shade, ornamental, biodiversity', region: 'Temperate', difficulty: 'Medium', content: 'Maples (Acer species) provide beautiful autumn colour and good shade.\n\nEnvironmental Benefits:\n1. Attractive canopy provides shade and seasonal colour.\n2. Supports local wildlife and pollinators.\n3. Improves urban aesthetics.\n4. Helps moderate urban temperatures.\n\nHealth Benefits:\nMaple sap and syrup contain antioxidants and minerals. Trees improve air quality and provide calming green spaces.\n\nPlanting and Care:\nMoist, well-drained soil and partial to full sun. Prune in late winter or early spring.' },
  { id: 5, name: 'Baobab', uses: 'Shade, water storage, food', region: 'Arid & Semi-Arid', difficulty: 'Low', content: 'The baobab (Adansonia digitata) is extremely drought-tolerant and stores water in its trunk.\n\nEnvironmental Benefits:\n1. Stores water in trunk.\n2. Provides shade and edible fruit.\n3. Supports local wildlife and cultural heritage.\n4. Improves soil and water retention.\n\nHealth Benefits:\nBaobab fruit is rich in Vitamin C, calcium, and fiber. Used in traditional medicine and modern superfood products.\n\nPlanting and Care:\nFull sun and well-drained soil. Slow-growing but very long-lived. Requires almost no watering once established.' },
  { id: 6, name: 'Mango', uses: 'Fruit, shade, agroforestry', region: 'Tropical', difficulty: 'Medium', content: 'Mango trees (Mangifera indica) provide delicious fruit, dense shade, and are excellent for agroforestry.\n\nEnvironmental Benefits:\n1. Dense canopy provides shade and cooling.\n2. Produces nutritious fruit.\n3. Supports agroforestry and food security.\n4. Attracts pollinators and wildlife.\n\nHealth Benefits:\nMango fruit is rich in Vitamin C, Vitamin A, and antioxidants. Supports immune health, digestion, and skin health.\n\nPlanting and Care:\nFull sun, warmth, and well-drained soil. Water young trees regularly; mature trees are more drought-tolerant.' },
  { id: 7, name: 'Ebony', uses: 'Timber, shade, ornamental', region: 'Tropical', difficulty: 'High', content: 'Ebony (Diospyros species) is a slow-growing tropical tree prized for its dense, dark wood.\n\nEnvironmental Benefits:\n1. Dense canopy provides shade.\n2. High-value timber (sustainably managed).\n3. Supports local biodiversity.\n4. Ornamental and cultural value.\n\nHealth Benefits:\nTraditional medicinal uses. Presence in urban spaces provides aesthetic and psychological benefits.\n\nPlanting and Care:\nShade when young, well-drained soil. Slow-growing, needs protection from disturbance.' },
  { id: 8, name: 'Mahogany', uses: 'Timber, shade, biodiversity', region: 'Tropical', difficulty: 'Medium', content: 'Mahogany (Swietenia species) is a large tropical hardwood tree.\n\nEnvironmental Benefits:\n1. Large canopy provides excellent shade.\n2. Valuable timber.\n3. Supports wildlife and soil stability.\n4. Suitable for agroforestry and urban parks.\n\nHealth Benefits:\nShade and air-cooling effects reduce heat stress. Supports cleaner air and calming green spaces.\n\nPlanting and Care:\nFull sun and well-drained soil. Needs space for its large canopy.' },
  { id: 9, name: 'Acacia', uses: 'Shade, soil improvement, fodder', region: 'Arid & Semi-Arid', difficulty: 'Low', content: 'Acacia species are drought-tolerant trees that improve soil through nitrogen fixation.\n\nEnvironmental Benefits:\n1. Nitrogen-fixing improves soil fertility.\n2. Tolerates drought and poor soils.\n3. Provides shade and fodder.\n4. Supports dryland restoration.\n\nHealth Benefits:\nAcacia gum is used in food and medicine. Shade and soil benefits support community food security and health.\n\nPlanting and Care:\nFull sun and well-drained soil. Drought-tolerant once established.' },
  { id: 10, name: 'Pine', uses: 'Timber, windbreak, shade', region: 'Temperate & Boreal', difficulty: 'Low', content: 'Pines are evergreen conifers used for timber, windbreaks, and shade.\n\nEnvironmental Benefits:\n1. Evergreen year-round cover.\n2. Windbreak and erosion control.\n3. Timber and resin production.\n4. Habitat for wildlife.\n\nHealth Benefits:\nPine forests release phytoncides that boost immune function and reduce stress. Resin and essential oils are used in traditional medicine.\n\nPlanting and Care:\nFull sun and well-drained soil. Hardy and low-maintenance once established.' },
  { id: 11, name: 'Eucalyptus', uses: 'Timber, windbreak, essential oils', region: 'Temperate & Subtropical', difficulty: 'Low', content: 'Eucalyptus trees are fast-growing and used for timber, windbreaks, and essential oils.\n\nEnvironmental Benefits:\n1. Fast growth and timber.\n2. Windbreak and shade.\n3. Essential oils.\n4. Rapid carbon uptake during growth.\n\nHealth Benefits:\nEucalyptus oil is widely used for respiratory relief, muscle pain, and aromatherapy.\n\nPlanting and Care:\nFull sun and well-drained soil. Manage water use carefully in dry regions.' },
  { id: 12, name: 'Bamboo', uses: 'Erosion control, construction, carbon', region: 'Tropical & Subtropical', difficulty: 'Low', content: 'Bamboo is a fast-growing grass used for construction, erosion control, and carbon sequestration.\n\nEnvironmental Benefits:\n1. Very fast growth and carbon uptake.\n2. Erosion control.\n3. Sustainable construction material.\n4. Provides habitat.\n\nHealth Benefits:\nBamboo shoots are nutritious and rich in fiber. Supports mental well-being. Used in traditional medicine.\n\nPlanting and Care:\nFull sun to partial shade and moist, well-drained soil. Contain roots to prevent unwanted spread.' }
]

const cardStyle = {
  background: 'white',
  border: '1px solid #d6e6dc',
  borderRadius: 16,
  padding: 24,
  boxShadow: '0 4px 14px rgba(13, 59, 34, 0.05)',
  textDecoration: 'none',
  color: 'inherit',
  display: 'block',
  minHeight: 190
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
      const text = await callAI({
        prompt: 'You are an urban forestry advisor for ENV-AI-RON. Recommend 3 to 5 tree species suitable for urban planting in ' + location + '. Explain why each suits the local climate, environment, and health benefits. Answer in plain text without markdown symbols like asterisks or hash signs.'
      })
      setAiRec(cleanMarkdown(text))
    } catch (err) {
      setError(err.message || 'Failed to get recommendation. Check your connection.')
    }
    setLoading(false)
  }

  async function askAboutTree() {
    if (!search.trim()) return
    setLoading(true)
    setError('')
    setAiTreeInfo('')
    try {
      const text = await callAI({
        prompt: 'You are an urban forestry tutor for ENV-AI-RON. Give detailed information about the tree named: ' + search + '. Include its uses, suitable region, environmental benefits, health benefits, and maintenance. Answer in plain text without markdown symbols like asterisks or hash signs.'
      })
      setAiTreeInfo(cleanMarkdown(text))
    } catch (err) {
      setError(err.message || 'Failed to get tree info. Check your connection.')
    }
    setLoading(false)
  }

  return (
    <div style={{ textAlign: 'left' }}>
      <h1 className="page-title">Trees</h1>
      <p className="page-subtitle">Search tree species and see what suits your area.</p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, maxWidth: 620, margin: '0 auto 16px auto' }}>
        <input
          type='text'
          placeholder='Search trees or ask AI about any tree...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Escape') setSearch('') }}
          style={{ flex: 1, padding: '11px 14px', borderRadius: 10, border: '1px solid #cbd8d0', fontSize: 15 }}
        />
        <button
          onClick={askAboutTree}
          disabled={loading}
          style={{ padding: '10px 16px', borderRadius: 10, border: 'none', background: '#1b5e3a', color: 'white', fontWeight: 600, cursor: 'pointer' }}
        >
          {loading ? <><span className='spinner' />Thinking...</> : 'Ask AI'}
        </button>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24, maxWidth: 620, margin: '0 auto 24px auto' }}>
        <input
          type='text'
          placeholder='Enter your city or region for AI tree recommendations...'
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{ flex: 1, padding: '11px 14px', borderRadius: 10, border: '1px solid #cbd8d0', fontSize: 15 }}
        />
        <button
          onClick={recommendTrees}
          disabled={loading}
          style={{ padding: '10px 16px', borderRadius: 10, border: 'none', background: '#1b5e3a', color: 'white', fontWeight: 600, cursor: 'pointer' }}
        >
          {loading ? <><span className='spinner' />Thinking...</> : 'Recommend'}
        </button>
      </div>

      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      {aiTreeInfo && (
        <div className="ai-box" style={{ background: 'white', border: '1px solid #d6e6dc', borderRadius: 14, padding: 24, marginBottom: 24, whiteSpace: 'pre-line', lineHeight: 1.8, textAlign: 'left', color: '#222', fontSize: 16 }}>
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
        <div className="ai-box" style={{ background: 'white', border: '1px solid #d6e6dc', borderRadius: 14, padding: 24, marginBottom: 24, whiteSpace: 'pre-line', lineHeight: 1.8, textAlign: 'left', color: '#222', fontSize: 16 }}>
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

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18 }}>
        {filtered.map((t) => (
          <Link key={t.id} to={'/dashboard/trees/' + t.id} className="card-lift" style={cardStyle}>
            <h3 style={{ marginTop: 0, color: '#1b5e3a', fontSize: 20 }}>{t.name}</h3>
            <p style={{ color: '#4c5f55', lineHeight: 1.6, fontSize: 14 }}><strong>Uses:</strong> {t.uses}</p>
            <p style={{ color: '#6a7d73', fontSize: 13 }}><strong>Region:</strong> {t.region} • <strong>Care:</strong> {t.difficulty}</p>
            <span style={{ color: '#1b5e3a', fontWeight: 700, fontSize: 14 }}>View details →</span>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p style={{ color: '#777', textAlign: 'center' }}>No static trees match your search. Try clicking Ask AI above.</p>
      )}
    </div>
  )
}

