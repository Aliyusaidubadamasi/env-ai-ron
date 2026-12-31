import { useState } from 'react'
import { Link } from 'react-router-dom'
import { callAI } from '../ai'

export const agriData = [
  {
    id: 1,
    name: 'Poultry Farming',
    intro: 'Raising chickens, turkeys, or ducks for meat and eggs.',
    investment: 'Low to Medium',
    difficulty: 'Medium',
    content: `Poultry farming is one of the most accessible agribusinesses for young entrepreneurs. It offers a relatively quick return on investment and can be started at small, medium, or commercial scale.

1. Housing and Equipment
A well-ventilated coop protects birds from predators, rain, and extreme heat. Deep litter systems work well in many climates, using wood shavings or rice husks that absorb moisture and later become compost.

2. Feed and Water
Feed is the largest ongoing cost, often 60 to 70 percent of total expenses. Chicks need starter feed, growers need grower feed, and layers need layer mash with higher calcium. Clean, fresh water must be available at all times.

3. Health and Biosecurity
Vaccinate against common diseases such as Newcastle disease and Gumboro. Keep visitors limited, disinfect boots and equipment, and isolate new birds for two weeks before mixing them with the flock.

4. Markets and Income Streams
Income comes from eggs, meat, day-old chicks, and manure. Local markets, restaurants, hotels, and direct-to-consumer sales are common channels.

5. Environmental Connection
Poultry manure is rich in nitrogen and can be composted and used to enrich urban gardens, fruit trees, and agroforestry plots.`
  },
  {
    id: 2,
    name: 'Fishery / Aquaculture',
    intro: 'Raising fish in ponds, tanks, or cages for food and income.',
    investment: 'Medium to High',
    difficulty: 'Medium',
    content: `Fish farming provides protein and income, especially where land is limited. It can be integrated with urban water systems and community food projects.

1. System Types
Choose between earthen ponds, concrete tanks, plastic-lined ponds, or cage systems. Earthen ponds are common and lower cost but require suitable soil and water supply.

2. Water Quality
Monitor dissolved oxygen, pH, temperature, and ammonia levels regularly. Poor water quality causes stress, disease, and death.

3. Stocking and Feed
Select species suited to local climate and market demand, such as tilapia, catfish, or carp. Stock at recommended densities to avoid overcrowding.

4. Health and Disease Control
Inspect fish daily for abnormal behaviour, lesions, or gasping at the surface. Clean nets and equipment, avoid overfeeding, and quarantine new stock.

5. Environmental Connection
Aquaponics, which combines fish farming with plant growing, uses fish waste as nutrients for plants while plants filter the water.`
  },
  {
    id: 3,
    name: 'Agroforestry',
    intro: 'Integrating trees with crops and/or livestock on the same land.',
    investment: 'Low to Medium',
    difficulty: 'Medium',
    content: `Agroforestry combines trees with crops or livestock to improve soil, shade, biodiversity, and income diversification.

1. System Types
Common systems include alley cropping, silvopasture, forest farming, and riparian buffers. Choose based on land size, climate, and market goals.

2. Species Selection
Select trees that complement crops or livestock. Nitrogen-fixing species improve soil fertility. Fruit trees provide food and income.

3. Spacing and Management
Plan spacing so crops receive enough light while trees have room to grow. Regular pruning reduces competition and provides fodder or mulch.

4. Income and Markets
Agroforestry diversifies income through timber, fruit, fodder, honey, and carbon credits.

5. Environmental Connection
Agroforestry sequesters carbon, improves soil health, reduces erosion, and supports biodiversity.`
  },
  {
    id: 4,
    name: 'Beekeeping (Apiculture)',
    intro: 'Keeping bees for honey, wax, pollination, and ecosystem services.',
    investment: 'Low',
    difficulty: 'Low to Medium',
    content: `Beekeeping is a low-capital agribusiness with strong ecological benefits. Bees pollinate crops and wild plants, supporting food security and biodiversity.

1. Hives and Equipment
Modern Langstroth hives are easy to manage and harvest. You also need a bee suit, smoker, hive tool, and extractor for honey harvesting.

2. Location and Forage
Place hives near flowering plants and clean water, away from heavy traffic and public walkways.

3. Colony Management
Inspect hives regularly for queen presence, brood health, and pests. Control varroa mites using integrated methods.

4. Markets and Products
Income comes from honey, beeswax, propolis, and pollination services.

5. Environmental Connection
Beekeeping directly supports urban and rural biodiversity. Bees are essential pollinators.`
  },
  {
    id: 5,
    name: 'Fruit Tree Farming',
    intro: 'Growing fruit trees for food, shade, and income.',
    investment: 'Medium',
    difficulty: 'Medium',
    content: `Fruit tree farming provides long-term income, shade, and nutritious food. It combines agriculture with urban greening.

1. Species Selection
Choose fruit trees suited to local climate and soil, such as mango, citrus, avocado, guava, or pawpaw.

2. Nursery and Planting
Healthy seedlings are critical for success. Prepare planting holes with compost and mulch.

3. Pruning and Pest Control
Regular pruning improves yield and tree health. Monitor for pests and use integrated pest management.

4. Markets and Value Addition
Income comes from fresh fruit, juice, dried fruit, seedlings, and agro-tourism.

5. Environmental Connection
Fruit trees provide shade, cool urban areas, sequester carbon, and support pollinators.`
  },
  {
    id: 6,
    name: 'Snail Farming (Heliciculture)',
    intro: 'Raising edible snails for protein and high-value markets.',
    investment: 'Low',
    difficulty: 'Low',
    content: `Snail farming is a low-cost, low-space agribusiness with growing demand in many regions.

1. Housing and Environment
Snails need moist, shaded pens with suitable soil and plants. Use wire mesh to keep out predators.

2. Feed and Nutrition
Snails eat leaves, fruits, and vegetables. Avoid toxic plants and provide calcium-rich materials.

3. Climate and Growth
Snails need moderate temperatures and humidity. With good management, they reach market size in several months.

4. Markets and Products
Income comes from fresh snails, snail meat, and breeding stock.

5. Environmental Connection
Snail farming can use organic waste as feed and requires minimal land.`
  },
  {
    id: 7,
    name: 'Mushroom Farming',
    intro: 'Cultivating edible mushrooms using agricultural waste.',
    investment: 'Low to Medium',
    difficulty: 'Medium',
    content: `Mushroom farming converts agricultural waste such as straw, sawdust, and coffee husks into nutritious food.

1. Substrate Preparation
Clean, pasteurized substrate is essential to prevent contamination. Common substrates include wheat straw, rice straw, sawdust, and cotton waste.

2. Growing Environment
Mushrooms need controlled humidity, temperature, and ventilation. A simple dark room, shed, or greenhouse can work.

3. Spawn and Harvesting
Quality spawn determines yield. Harvest mushrooms when caps are fully formed but before spores drop.

4. Markets and Products
Income comes from fresh mushrooms, dried mushrooms, and processed products.

5. Environmental Connection
Mushroom farming is a circular economy model. It turns waste into food.`
  },
  {
    id: 8,
    name: 'Livestock (Goats & Sheep)',
    intro: 'Raising small ruminants for meat, milk, and manure.',
    investment: 'Medium',
    difficulty: 'Medium',
    content: `Goat and sheep farming provides meat, milk, and manure, and can be integrated with agroforestry and silvopasture systems.

1. Housing and Fencing
Provide secure pens with good ventilation and dry flooring. Raised slatted floors can improve hygiene.

2. Feed and Grazing
Goats and sheep browse on shrubs, grasses, and tree leaves. Provide clean water and mineral licks.

3. Health and Breeding
Vaccinate against common diseases and control parasites. Select healthy breeding stock.

4. Markets and Products
Income comes from meat, milk, skins, and breeding stock.

5. Environmental Connection
Silvopasture combines trees with livestock to improve soil, provide shade, and diversify income.`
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

export default function AgriTab() {
  const [search, setSearch] = useState('')
  const [question, setQuestion] = useState('')
  const [aiAnswer, setAiAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const filtered = agriData.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.intro.toLowerCase().includes(search.toLowerCase())
  )

  async function askAI() {
    if (!question.trim()) return
    setLoading(true)
    setError('')
    setAiAnswer('')
    try {
      const text = await callAI({
        prompt: 'You are an agribusiness advisor for ENV-AI-RON, focused on nature-centred and sustainable farming. Give practical, plain-text advice without markdown symbols like asterisks or hash signs. Question: ' + question
      })
      setAiAnswer(cleanMarkdown(text))
    } catch (err) {
      setError(err.message || 'Failed to get answer. Check your connection.')
    }
    setLoading(false)
  }

  return (
    <div style={{ textAlign: 'left' }}>
      <h1 className="page-title">Agribusiness</h1>
      <p className="page-subtitle">Explore sustainable agricultural businesses that support nature and livelihoods.</p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, maxWidth: 600, margin: '0 auto 16px auto' }}>
        <input
          type='text'
          placeholder='Search agribusiness types...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Escape') setSearch('') }}
          style={{ flex: 1, padding: '11px 14px', borderRadius: 10, border: '1px solid #cbd8d0', fontSize: 15 }}
        />
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24, maxWidth: 600, margin: '0 auto 24px auto' }}>
        <input
          type='text'
          placeholder='Ask the AI agribusiness advisor any question...'
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') askAI() }}
          style={{ flex: 1, padding: '11px 14px', borderRadius: 10, border: '1px solid #cbd8d0', fontSize: 15 }}
        />
        <button
          onClick={askAI}
          disabled={loading}
          style={{ padding: '10px 16px', borderRadius: 10, border: 'none', background: '#1b5e3a', color: 'white', fontWeight: 600, cursor: 'pointer' }}
        >
          {loading ? <><span className='spinner' />Thinking...</> : 'Ask AI'}
        </button>
      </div>

      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      {aiAnswer && (
        <div className="ai-box" style={{ background: 'white', border: '1px solid #d6e6dc', borderRadius: 14, padding: 24, marginBottom: 24, whiteSpace: 'pre-line', lineHeight: 1.8, textAlign: 'left', color: '#222', fontSize: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ margin: 0, color: '#1b5e3a' }}>AI Agribusiness Answer</h3>
            <button
              onClick={() => { setAiAnswer(''); setQuestion('') }}
              style={{ padding: '6px 12px', borderRadius: 6, border: '1px solid #1b5e3a', background: 'white', color: '#1b5e3a', fontWeight: 600, cursor: 'pointer', fontSize: 13 }}
            >
              Back / Close
            </button>
          </div>
          <p style={{ margin: 0 }}>{aiAnswer}</p>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18 }}>
        {filtered.map((a) => (
          <Link key={a.id} to={'/dashboard/agri/' + a.id} className="card-lift" style={cardStyle}>
            <h3 style={{ marginTop: 0, color: '#1b5e3a', fontSize: 20 }}>{a.name}</h3>
            <p style={{ color: '#4c5f55', lineHeight: 1.5 }}>{a.intro}</p>
            <p style={{ color: '#6a7d73', fontSize: 13 }}><strong>Investment:</strong> {a.investment} • <strong>Difficulty:</strong> {a.difficulty}</p>
            <span style={{ color: '#1b5e3a', fontWeight: 600 }}>View details →</span>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p style={{ color: '#888', textAlign: 'center' }}>No agribusiness types match your search.</p>
      )}
    </div>
  )
}

