import { useState } from 'react'
import { Link } from 'react-router-dom'

export const treeData = [
  {
    id: 1,
    name: 'Neem',
    uses: 'Shade, air purification, medicinal',
    region: 'Tropical & Subtropical',
    difficulty: 'Low',
    content: `Neem (Azadirachta indica) is a hardy, fast-growing tree well suited to hot urban environments. It provides dense shade, tolerates poor soil and drought, and its leaves have natural pest-repelling properties. It is widely used in agroforestry and urban greening across tropical regions.

Environmental Benefits:
1. Dense canopy provides significant cooling and shade.
2. Tolerates heat, drought, and poor urban soils.
3. Natural pest-repelling properties reduce pesticide need.
4. Supports urban biodiversity and soil health.
5. Helps reduce urban heat island effects.

Health Benefits:
Neem leaves and bark have been used in traditional medicine for centuries. Neem is known for antibacterial, antifungal, and anti-inflammatory properties. It is used in skin care products, dental care, and natural insect repellents. In urban environments, Neem's air-purifying qualities help reduce airborne pollutants, contributing to healthier respiratory conditions for residents.

Planting and Care:
Neem thrives in full sun and well-drained soil. It requires minimal watering once established. Prune regularly to shape the canopy and remove dead branches.`
  },
  {
    id: 2,
    name: 'Moringa',
    uses: 'Nutrition, erosion control, shade',
    region: 'Tropical & Subtropical',
    difficulty: 'Low',
    content: `Moringa (Moringa oleifera) grows rapidly and is highly nutritious. It is drought-resistant, improves soil, and provides light shade. Ideal for community food security projects and urban gardens.

Environmental Benefits:
1. Fast growth provides quick shade and soil cover.
2. Leaves and pods are highly nutritious.
3. Deep roots help prevent soil erosion.
4. Tolerates poor soils and drought.
5. Improves soil fertility through nutrient cycling.

Health Benefits:
Moringa is often called the "miracle tree" because its leaves, pods, and seeds are packed with vitamins, minerals, and antioxidants. It supports immunity, reduces inflammation, and helps combat malnutrition in communities. Moringa leaves are rich in Vitamin A, C, calcium, and iron, making it a valuable food source for urban gardens and community health programs.

Planting and Care:
Moringa prefers full sun and well-drained soil. It can be grown from seed or cuttings. Regular pruning encourages leaf production and keeps the tree manageable.`
  },
  {
    id: 3,
    name: 'Oak',
    uses: 'Shade, biodiversity, carbon storage',
    region: 'Temperate',
    difficulty: 'Medium',
    content: `Oaks (Quercus species) are long-lived shade trees that support a wide range of wildlife. They are excellent for urban parks and streets where space allows, and they store significant carbon over their lifetime.

Environmental Benefits:
1. Large canopy provides excellent shade and cooling.
2. Supports hundreds of insect and bird species.
3. Long-lived trees store substantial carbon.
4. Improves soil health and water infiltration.
5. Reduces stormwater runoff.

Health Benefits:
Oak trees contribute to cleaner air by filtering pollutants and providing oxygen. Their shade reduces heat stress in urban areas, which lowers the risk of heat-related illnesses. Spending time near oak trees has been linked to reduced stress and improved mental well-being.

Planting and Care:
Oaks need space for their wide canopy and deep roots. They prefer well-drained soil and full sun. Young trees need watering during dry periods; mature trees are more drought-tolerant.`
  },
  {
    id: 4,
    name: 'Maple',
    uses: 'Shade, ornamental, biodiversity',
    region: 'Temperate',
    difficulty: 'Medium',
    content: `Maples (Acer species) provide beautiful autumn colour and good shade. They prefer moist, well-drained soil and are suitable for parks and residential streets in temperate cities.

Environmental Benefits:
1. Attractive canopy provides shade and seasonal colour.
2. Supports local wildlife and pollinators.
3. Improves urban aesthetics and property values.
4. Helps moderate urban temperatures.
5. Supports soil health with leaf litter.

Health Benefits:
Maple sap and syrup contain antioxidants and minerals. The trees improve air quality and provide calming green spaces that support mental health and community well-being.

Planting and Care:
Maples prefer moist, well-drained soil and partial to full sun. Protect from intense heat and drought. Prune in late winter or early spring.`
  },
  {
    id: 5,
    name: 'Baobab',
    uses: 'Shade, water storage, food',
    region: 'Arid & Semi-Arid',
    difficulty: 'Low',
    content: `The baobab (Adansonia digitata) is extremely drought-tolerant and stores water in its trunk. It provides shade, edible fruit, and is culturally important in many African landscapes.

Environmental Benefits:
1. Stores water in its trunk, surviving long droughts.
2. Provides shade and edible nutrient-rich fruit.
3. Supports local wildlife and cultural heritage.
4. Improves soil and water retention in dry landscapes.
5. Acts as a keystone species in dryland ecosystems.

Health Benefits:
Baobab fruit is extremely rich in Vitamin C, calcium, and fiber. It is used in traditional medicine and modern superfood products. The leaves and seeds also provide nutritional and medicinal benefits, supporting community health in arid regions.

Planting and Care:
Baobabs need full sun and well-drained soil. They are slow-growing but very long-lived. Once established, they require almost no watering.`
  },
  {
    id: 6,
    name: 'Mango',
    uses: 'Fruit, shade, agroforestry',
    region: 'Tropical',
    difficulty: 'Medium',
    content: `Mango trees (Mangifera indica) provide delicious fruit, dense shade, and are excellent for agroforestry and urban food trees where space is available. They need warmth and good drainage.

Environmental Benefits:
1. Dense canopy provides shade and cooling.
2. Produces nutritious fruit for communities.
3. Supports agroforestry and food security.
4. Attracts pollinators and wildlife.
5. Reduces urban heat and improves soil.

Health Benefits:
Mango fruit is rich in Vitamin C, Vitamin A, and antioxidants. It supports immune health, digestion, and skin health. The tree's shade and fruit contribute to community nutrition and well-being.

Planting and Care:
Mangoes need full sun, warmth, and well-drained soil. Water young trees regularly; mature trees are more drought-tolerant. Prune to maintain shape and fruit production.`
  },
  {
    id: 7,
    name: 'Ebony',
    uses: 'Timber, shade, ornamental',
    region: 'Tropical',
    difficulty: 'High',
    content: `Ebony (Diospyros species) is a slow-growing tropical tree prized for its dense, dark wood and attractive form. It provides shade and ornamental value but is slow to establish and sensitive to disturbance.

Environmental Benefits:
1. Dense canopy provides shade.
2. High-value timber (sustainably managed).
3. Supports local biodiversity.
4. Ornamental and cultural value.
5. Contributes to forest ecosystem stability.

Health Benefits:
Ebony wood and bark have traditional medicinal uses. The tree's presence in urban spaces provides aesthetic and psychological benefits, contributing to community pride and well-being.

Planting and Care:
Ebony requires shade when young and well-drained soil. It is slow-growing and needs protection from disturbance. Sustainable management is essential.`
  },
  {
    id: 8,
    name: 'Mahogany',
    uses: 'Timber, shade, biodiversity',
    region: 'Tropical',
    difficulty: 'Medium',
    content: `Mahogany (Swietenia species) is a large tropical hardwood tree that provides valuable timber and dense shade.

Environmental Benefits:
1. Large canopy provides excellent shade.
2. Valuable timber (sustainably managed).
3. Supports wildlife and soil stability.
4. Suitable for agroforestry and urban parks.
5. Helps regulate local microclimates.

Health Benefits:
Mahogany's shade and air-cooling effects reduce heat stress in urban areas. The tree supports cleaner air and provides calming green spaces for communities.

Planting and Care:
Mahogany needs full sun and well-drained soil. It grows best in tropical climates and requires space for its large canopy.`
  },
  {
    id: 9,
    name: 'Acacia',
    uses: 'Shade, soil improvement, fodder',
    region: 'Arid & Semi-Arid',
    difficulty: 'Low',
    content: `Acacia species are drought-tolerant trees that improve soil through nitrogen fixation and provide shade and fodder.

Environmental Benefits:
1. Nitrogen-fixing improves soil fertility.
2. Tolerates drought and poor soils.
3. Provides shade and fodder.
4. Supports dryland restoration.
5. Stabilizes soil and reduces erosion.

Health Benefits:
Acacia gum (gum arabic) is used in food and medicine. The tree's shade and soil benefits support community food security and health in dry regions.

Planting and Care:
Acacias need full sun and well-drained soil. They are drought-tolerant once established and require minimal care.`
  },
  {
    id: 10,
    name: 'Pine',
    uses: 'Timber, windbreak, shade',
    region: 'Temperate & Boreal',
    difficulty: 'Low',
    content: `Pines are evergreen conifers used for timber, windbreaks, and shade.

Environmental Benefits:
1. Evergreen year-round cover.
2. Windbreak and erosion control.
3. Timber and resin production.
4. Habitat for wildlife.
5. Carbon sequestration.

Health Benefits:
Pine forests release phytoncides, compounds that have been shown to boost immune function and reduce stress. Pine resin and essential oils are used in traditional medicine and aromatherapy.

Planting and Care:
Pines prefer full sun and well-drained soil. They are hardy and require minimal maintenance once established.`
  },
  {
    id: 11,
    name: 'Eucalyptus',
    uses: 'Timber, windbreak, essential oils',
    region: 'Temperate & Subtropical',
    difficulty: 'Low',
    content: `Eucalyptus trees are fast-growing and used for timber, windbreaks, and essential oils. They require careful management due to water use.

Environmental Benefits:
1. Fast growth and timber.
2. Windbreak and shade.
3. Essential oils.
4. Habitat for some wildlife.
5. Rapid carbon uptake during growth.

Health Benefits:
Eucalyptus oil is widely used for respiratory relief, muscle pain, and aromatherapy. The trees' scent and shade contribute to calming urban environments.

Planting and Care:
Eucalyptus needs full sun and well-drained soil. Manage water use carefully, especially in dry regions.`
  },
  {
    id: 12,
    name: 'Bamboo',
    uses: 'Erosion control, construction, carbon',
    region: 'Tropical & Subtropical',
    difficulty: 'Low',
    content: `Bamboo is a fast-growing grass used for construction, erosion control, and carbon sequestration.

Environmental Benefits:
1. Very fast growth and carbon uptake.
2. Erosion control.
3. Sustainable construction material.
4. Provides habitat.
5. Renewable resource with multiple uses.

Health Benefits:
Bamboo shoots are nutritious and rich in fiber. Bamboo forests provide calming green spaces and support mental well-being. Bamboo is also used in traditional medicine.

Planting and Care:
Bamboo needs full sun to partial shade and moist, well-drained soil. Contain roots to prevent unwanted spread in urban settings.`
  }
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
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: 'You are an urban forestry advisor for ENV-AI-RON. Recommend 3 to 5 tree species suitable for urban planting in ' + location + '. Explain why each suits the local climate, environment, and health benefits. Answer in plain text without markdown symbols like asterisks or hash signs.'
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
              text: 'You are an urban forestry tutor for ENV-AI-RON. Give detailed information about the tree named: ' + search + '. Include its uses, suitable region, environmental benefits, health benefits, and maintenance. Answer in plain text without markdown symbols like asterisks or hash signs.'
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
      <h1 className="page-title">Trees</h1>
      <p className="page-subtitle">Search tree species and see what suits your area.</p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, maxWidth: 620, margin: '0 auto 16px auto' }}>
        <input
          type='text'
          placeholder='Search trees or ask AI about any tree...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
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
