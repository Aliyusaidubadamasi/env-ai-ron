import { useState } from 'react'
import { Link } from 'react-router-dom'

export const agriData = [
  {
    id: 1,
    name: 'Poultry Farming',
    intro: 'Raising chickens, turkeys, or ducks for meat and eggs.',
    investment: 'Low to Medium',
    difficulty: 'Medium',
    content: `Poultry farming is one of the most accessible agribusinesses for young entrepreneurs. It offers a relatively quick return on investment and can be started at small, medium, or commercial scale depending on space and capital.

1. Housing and Equipment
A well-ventilated coop protects birds from predators, rain, and extreme heat. Deep litter systems work well in many climates, using wood shavings or rice husks that absorb moisture and later become compost. Ensure adequate perch space, nesting boxes for layers, and easy access to clean feeders and drinkers.

2. Feed and Water
Feed is the largest ongoing cost, often 60 to 70 percent of total expenses. Chicks need starter feed, growers need grower feed, and layers need layer mash with higher calcium. Clean, fresh water must be available at all times; dirty water causes disease and reduced egg production. Locally sourced alternatives such as cassava, maize, and protein supplements can reduce costs when balanced properly.

3. Health and Biosecurity
Vaccinate against common diseases such as Newcastle disease and Gumboro. Keep visitors limited, disinfect boots and equipment, and isolate new birds for two weeks before mixing them with the flock. Watch for signs of illness: drooping wings, ruffled feathers, reduced feeding, or abnormal droppings.

4. Markets and Income Streams
Income comes from eggs, meat, day-old chicks, and manure. Local markets, restaurants, hotels, and direct-to-consumer sales are common channels. Value addition such as packaging eggs or smoked chicken can increase margins.

5. Environmental Connection
Poultry manure is rich in nitrogen and can be composted and used to enrich urban gardens, fruit trees, and agroforestry plots. Integrating poultry with tree planting creates nutrient cycles and reduces waste. Free-range or semi-intensive systems also support pest control and soil health.`
  },
  {
    id: 2,
    name: 'Fishery / Aquaculture',
    intro: 'Raising fish in ponds, tanks, or cages for food and income.',
    investment: 'Medium to High',
    difficulty: 'Medium',
    content: `Fish farming (aquaculture) provides protein and income, especially where land is limited. It can be integrated with urban water systems and community food projects, and demand for fish continues to grow across many regions.

1. System Types
Choose between earthen ponds, concrete tanks, plastic-lined ponds, or cage systems. Earthen ponds are common and lower cost but require suitable soil and water supply. Tanks and recirculating systems use less land and water but need more investment and management.

2. Water Quality
Water quality is the most critical factor. Monitor dissolved oxygen, pH, temperature, and ammonia levels regularly. Poor water quality causes stress, disease, and death. Ensure a reliable water source and avoid runoff contaminated with pesticides or industrial waste.

3. Stocking and Feed
Select species suited to local climate and market demand, such as tilapia, catfish, or carp. Stock at recommended densities to avoid overcrowding. Feed quality affects growth and cost; commercial feed is convenient, while locally produced feed can reduce costs if nutritionally balanced.

4. Health and Disease Control
Inspect fish daily for abnormal behaviour, lesions, or gasping at the surface. Clean nets and equipment, avoid overfeeding, and quarantine new stock. Healthy water and good nutrition prevent most disease outbreaks.

5. Environmental Connection
Aquaponics, which combines fish farming with plant growing, uses fish waste as nutrients for plants while plants filter the water. This circular design saves water, produces food, and demonstrates nature-centred systems thinking.`
  },
  {
    id: 3,
    name: 'Agroforestry',
    intro: 'Integrating trees with crops and/or livestock on the same land.',
    investment: 'Low to Medium',
    difficulty: 'Medium',
    content: `Agroforestry combines trees with crops or livestock to improve soil, shade, biodiversity, and income diversification. It is central to nature-centred land management and can be applied in rural and peri-urban landscapes.

1. System Types
Common agroforestry systems include alley cropping (crops between rows of trees), silvopasture (trees with livestock), forest farming (shade-tolerant crops under trees), and riparian buffers (trees along waterways). Choose based on land size, climate, and market goals.

2. Species Selection
Select trees that complement crops or livestock. Nitrogen-fixing species such as acacia or gliricidia improve soil fertility. Fruit trees provide food and income. Fast-growing species provide fuelwood and shade. Avoid species that compete too heavily for water or nutrients.

3. Spacing and Management
Plan spacing so crops receive enough light while trees have room to grow. Regular pruning reduces competition and provides fodder or mulch. Thinning and harvesting schedules should be planned from the start.

4. Income and Markets
Agroforestry diversifies income through timber, fruit, fodder, honey, and carbon credits. It reduces risk because if one product fails, others may still succeed.

5. Environmental Connection
Agroforestry sequesters carbon, improves soil health, reduces erosion, and supports biodiversity. It aligns directly with ENV-AI-RON's goal of aligning green landscapes for maximum ecological benefit.`
  },
  {
    id: 4,
    name: 'Beekeeping (Apiculture)',
    intro: 'Keeping bees for honey, wax, pollination, and ecosystem services.',
    investment: 'Low',
    difficulty: 'Low to Medium',
    content: `Beekeeping is a low-capital agribusiness with strong ecological benefits. Bees pollinate crops and wild plants, supporting food security and biodiversity, while honey and wax provide steady income.

1. Hives and Equipment
Modern Langstroth hives are easy to manage and harvest. You also need a bee suit, smoker, hive tool, and extractor for honey harvesting. Start with one or two hives and expand as you gain experience.

2. Location and Forage
Place hives near flowering plants and clean water, away from heavy traffic and public walkways. Bees need diverse forage throughout the year, so planting flowering trees and shrubs improves honey production and colony health.

3. Colony Management
Inspect hives regularly for queen presence, brood health, and pests. Control varroa mites and other pests using integrated methods. Harvest honey only when surplus is available, leaving enough for the colony.

4. Markets and Products
Income comes from honey, beeswax, propolis, and pollination services. Local markets, health food stores, and direct sales are common channels. Value-added products such as packaged honey and candles increase margins.

5. Environmental Connection
Beekeeping directly supports urban and rural biodiversity. Bees are essential pollinators, and urban beekeeping can thrive on rooftop gardens, parks, and agroforestry plots.`
  },
  {
    id: 5,
    name: 'Fruit Tree Farming',
    intro: 'Growing fruit trees for food, shade, and income.',
    investment: 'Medium',
    difficulty: 'Medium',
    content: `Fruit tree farming provides long-term income, shade, and nutritious food. It combines agriculture with urban greening and can be integrated into agroforestry systems.

1. Species Selection
Choose fruit trees suited to local climate and soil, such as mango, citrus, avocado, guava, or pawpaw. Consider market demand and harvest timing. Grafted seedlings produce fruit faster and more reliably than seed-grown trees.

2. Nursery and Planting
Healthy seedlings are critical for success. Prepare planting holes with compost and mulch. Space trees according to mature canopy size so they receive enough light and airflow.

3. Pruning and Pest Control
Regular pruning improves yield and tree health by removing dead or crossing branches. Monitor for pests and diseases and use integrated pest management, including natural predators and neem-based sprays where appropriate.

4. Markets and Value Addition
Income comes from fresh fruit, juice, dried fruit, seedlings, and agro-tourism. Value addition such as drying or juicing can reduce waste and increase profits.

5. Environmental Connection
Fruit trees provide shade, cool urban areas, sequester carbon, and support pollinators. They are a strong nature-centred choice for both rural and urban landscapes.`
  },
  {
    id: 6,
    name: 'Snail Farming (Heliciculture)',
    intro: 'Raising edible snails for protein and high-value markets.',
    investment: 'Low',
    difficulty: 'Low',
    content: `Snail farming is a low-cost, low-space agribusiness with growing demand in many regions. It is suitable for small-scale and urban farming and requires minimal capital to start.

1. Housing and Environment
Snails need moist, shaded pens with suitable soil and plants. Use wire mesh to keep out predators and prevent snails from escaping. Keep humidity high by watering the pen regularly and providing leafy cover.

2. Feed and Nutrition
Snails eat leaves, fruits, and vegetables. Avoid toxic plants and provide a mix of calcium-rich materials such as crushed eggshells or limestone to support shell growth. Clean feed and water daily to prevent disease.

3. Climate and Growth
Snails need moderate temperatures and humidity. Growth is slower in cold or dry conditions. With good management, snails reach market size in several months.

4. Markets and Products
Income comes from fresh snails, snail meat, and breeding stock. Restaurants, local markets, and export opportunities exist in many regions.

5. Environmental Connection
Snail farming can use organic waste as feed and requires minimal land. It integrates well with agroforestry and urban garden systems, turning waste into protein.`
  },
  {
    id: 7,
    name: 'Mushroom Farming',
    intro: 'Cultivating edible mushrooms using agricultural waste.',
    investment: 'Low to Medium',
    difficulty: 'Medium',
    content: `Mushroom farming converts agricultural waste such as straw, sawdust, and coffee husks into nutritious food. It requires little land and can be done indoors, making it suitable for urban and peri-urban entrepreneurs.

1. Substrate Preparation
Clean, pasteurized substrate is essential to prevent contamination. Common substrates include wheat straw, rice straw, sawdust, and cotton waste. Pasteurization can be done with hot water or steam.

2. Growing Environment
Mushrooms need controlled humidity, temperature, and ventilation. A simple dark room, shed, or greenhouse can work. Keep the environment clean and monitor for contamination regularly.

3. Spawn and Harvesting
Quality spawn determines yield. Inoculate substrate under clean conditions and maintain humidity during colonization. Harvest mushrooms when caps are fully formed but before spores drop.

4. Markets and Products
Income comes from fresh mushrooms, dried mushrooms, and processed products such as mushroom powder or pickles. Restaurants, supermarkets, and direct sales are common channels.

5. Environmental Connection
Mushroom farming is a circular economy model. It turns waste into food and produces spent substrate that can be composted for urban gardens and agroforestry.`
  },
  {
    id: 8,
    name: 'Livestock (Goats & Sheep)',
    intro: 'Raising small ruminants for meat, milk, and manure.',
    investment: 'Medium',
    difficulty: 'Medium',
    content: `Goat and sheep farming provides meat, milk, and manure, and can be integrated with agroforestry and silvopasture systems. Small ruminants are hardy and well suited to many climates.

1. Housing and Fencing
Provide secure pens with good ventilation and dry flooring. Fencing prevents loss to predators and keeps animals out of crop areas. Raised slatted floors can improve hygiene.

2. Feed and Grazing
Goats and sheep browse on shrubs, grasses, and tree leaves. Agroforestry fodder trees such as leucaena or moringa can supplement feed. Provide clean water and mineral licks.

3. Health and Breeding
Vaccinate against common diseases and control internal and external parasites. Regular deworming and hoof trimming are important. Select healthy breeding stock and plan mating to match market demand.

4. Markets and Products
Income comes from meat, milk, skins, and breeding stock. Local markets, festivals, and restaurants are common channels. Value-added products such as cheese or yoghurt can increase returns where processing is available.

5. Environmental Connection
Silvopasture, which combines trees with livestock, improves soil, provides shade, and diversifies income. Manure enriches soil and supports tree growth, creating a circular nutrient system.`
  }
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
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: 'You are an agribusiness advisor for ENV-AI-RON, focused on nature-centred and sustainable farming. Give practical, plain-text advice without markdown symbols like asterisks or hash signs. Question: ' + question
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
      setAiAnswer(cleanMarkdown(text))
    } catch (err) {
      setError('Failed to get answer. Check your connection.')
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
          style={{ flex: 1, padding: '10px 12px', borderRadius: 8, border: '1px solid #ccc', fontSize: 15 }}
        />
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24, maxWidth: 600, margin: '0 auto 24px auto' }}>
        <input
          type='text'
          placeholder='Ask the AI agribusiness advisor any question...'
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          style={{ flex: 1, padding: '10px 12px', borderRadius: 8, border: '1px solid #ccc', fontSize: 15 }}
        />
        <button
          onClick={askAI}
          disabled={loading}
          style={{ padding: '10px 16px', borderRadius: 8, border: 'none', background: '#1b5e3a', color: 'white', fontWeight: 600, cursor: 'pointer' }}
        >
          {loading ? <><span className='spinner' />Thinking...</> : 'Ask AI'}
        </button>
      </div>

      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      {aiAnswer && (
        <div style={{ background: 'white', border: '1px solid #e0e7e3', borderRadius: 12, padding: 24, marginBottom: 24, whiteSpace: 'pre-line', borderLeft: '4px solid #1b5e3a', lineHeight: 1.8, textAlign: 'left', color: '#222', fontSize: 16 }}>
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

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
        {filtered.map((a) => (
          <Link key={a.id} to={'/dashboard/agri/' + a.id} className="card-lift" style={cardStyle}>
            <h3 style={{ marginTop: 0, color: '#1b5e3a' }}>{a.name}</h3>
            <p style={{ color: '#555', lineHeight: 1.5 }}>{a.intro}</p>
            <p style={{ color: '#777', fontSize: 13 }}><strong>Investment:</strong> {a.investment} • <strong>Difficulty:</strong> {a.difficulty}</p>
            <span style={{ color: '#1b5e3a', fontWeight: 600 }}>View details</span>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p style={{ color: '#888', textAlign: 'center' }}>No agribusiness types match your search.</p>
      )}
    </div>
  )
}




