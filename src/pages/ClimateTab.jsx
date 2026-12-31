import { useState } from 'react'
import { Link } from 'react-router-dom'

export const climateModules = [
  {
    id: 1,
    title: 'Urban Heat Islands',
    description: 'Why cities get hotter than surrounding areas and how green infrastructure cools them.',
    duration: '10 min',
    content: `Urban Heat Islands (UHI) occur when cities replace natural land cover with dense concentrations of pavement, buildings, and other surfaces that absorb and retain heat. This effect increases energy costs (for air conditioning), air pollution levels, and heat-related illness and mortality.

Why cities get hotter:
Dark surfaces like asphalt and roofing absorb solar radiation during the day and slowly release it at night, keeping cities warmer than surrounding rural areas. Reduced vegetation means less evapotranspiration — the process by which plants release water vapor and cool the air. Vehicles, factories, and air conditioners also release waste heat directly into the urban environment.

The consequences:
Higher peak electricity demand, increased greenhouse gas emissions from power generation, degraded air quality due to ground-level ozone formation, and serious public health risks for vulnerable populations such as the elderly and outdoor workers.

Nature-centred solutions:
1. Expanding urban tree canopy — trees provide shade and evapotranspiration cooling, reducing surface temperatures by several degrees.
2. Green roofs and green walls — vegetation on building surfaces insulates structures and cools surrounding air.
3. Permeable pavements and reflective materials — high-albedo surfaces reflect more sunlight and allow water infiltration.
4. Urban ventilation corridors — designing street layouts to allow cool breezes to flow through the city.
5. Blue infrastructure — ponds, lakes, and fountains add evaporative cooling.

Measuring success:
Cities can monitor UHI using satellite thermal imagery, ground-based temperature sensors, and community science. Successful interventions show measurable drops in peak summer temperatures, reduced cooling energy demand, and improved outdoor comfort.`
  },
  {
    id: 2,
    title: 'Carbon Footprints in Cities',
    description: 'Understanding urban emissions and where they come from.',
    duration: '12 min',
    content: `Cities occupy about 2% of the world's land surface but account for over 70% of global CO2 emissions. Understanding where these emissions come from is the first step toward reducing them.

Major urban emission sources:
1. Buildings (heating, cooling, lighting) — typically 30–40% of urban emissions.
2. Transport (cars, trucks, public transit, aviation) — another 25–30%.
3. Industry and construction — materials like cement and steel are carbon-intensive.
4. Waste (landfills, wastewater treatment) — methane emissions.

Why it matters:
Every ton of CO2 avoided reduces future climate risks. Cities have unique leverage because they control building codes, transport planning, waste management, and energy procurement.

Nature-centred carbon strategies:
Urban forests and green spaces sequester carbon while providing co-benefits like shade and habitat. Protecting existing trees is often more effective than planting new ones because mature trees store much more carbon. Soil carbon can be enhanced through urban agriculture and composting.

Tools for reduction:
- Energy-efficient buildings and renewable energy procurement.
- Public and active transport (walking, cycling, buses).
- Circular economy for construction materials.
- Urban tree protection ordinances and green infrastructure.

What individuals and communities can do:
Track local emissions, advocate for green building standards, support tree protection, use public transport, and participate in community composting.`
  },
  {
    id: 3,
    title: 'Biodiversity in Urban Spaces',
    description: 'How native species support resilient city ecosystems.',
    duration: '15 min',
    content: `Urban biodiversity is not just about having some green. Native plants support local pollinators, birds, and soil organisms, which make cities more resilient to pests, disease, and climate stress.

Why biodiversity matters in cities:
Healthy ecosystems provide pollination, pest control, water filtration, and climate regulation. Biodiverse cities are more resilient to extreme weather and disease outbreaks. Contact with nature also improves mental health and community well-being.

The problem with ornamental landscaping:
Many cities plant exotic ornamental species that look attractive but provide little ecological value. They may require high water and chemical inputs and fail to support local wildlife.

Designing for biodiversity:
1. Plant native species that local insects and birds have evolved with.
2. Create connected green corridors — parks, street trees, and gardens linked together.
3. Provide diverse habitats: canopy trees, shrubs, groundcover, and deadwood.
4. Avoid excessive pesticides and herbicides.
5. Include water features and pollinator-friendly flowers.

Case examples:
Cities that have adopted biodiversity action plans — such as Singapore's biophilic design and London's wildlife corridors — show measurable increases in species richness and ecosystem services.

Community involvement:
Citizen science programs, community gardens, and school habitat projects build local stewardship and data.`
  },
  {
    id: 4,
    title: 'Water-Sensitive Cities',
    description: 'Managing stormwater, drought, and urban water cycles naturally.',
    duration: '11 min',
    content: `Traditional cities channel rainwater away quickly through pipes and concrete, causing flooding and wasting a valuable resource. Water-sensitive urban design treats water as a resource to be slowed, filtered, and stored.

The urban water cycle:
In natural landscapes, rain infiltrates soil, recharges groundwater, and supports vegetation. In cities, impervious surfaces prevent infiltration, leading to flash floods, polluted runoff, and depleted groundwater.

Nature-centred water solutions:
1. Rain gardens — shallow depressions planted with native species that capture and filter runoff.
2. Permeable pavements — allow water to infiltrate rather than run off.
3. Green roofs — capture rainfall, reduce runoff, and cool buildings.
4. Wetlands and retention ponds — store and treat stormwater while providing habitat.
5. Water harvesting — capturing rainwater for irrigation and non-potable uses.

Benefits:
Reduced flood risk, improved water quality, groundwater recharge, enhanced urban greenery during dry periods, and lower infrastructure costs compared to conventional drainage.

Planning considerations:
Integrate water-sensitive design into building codes, street design, and park planning. Maintain systems with community involvement and monitor performance over time.`
  },
  {
    id: 5,
    title: 'Air Quality and Trees',
    description: 'How urban trees filter pollutants and improve public health.',
    duration: '9 min',
    content: `Air pollution is a major urban health threat, causing respiratory and cardiovascular disease. Trees and vegetation play a measurable role in improving urban air quality.

How trees clean the air:
1. Interception — leaves capture particulate matter (PM2.5 and PM10) from the air.
2. Absorption — trees absorb gaseous pollutants like nitrogen dioxide and sulfur dioxide through their leaves.
3. Cooling — shade reduces ground-level ozone formation by lowering temperatures.
4. Wind reduction — vegetation can reduce dust resuspension.

Strategic planting:
Planting near roads, schools, and playgrounds maximizes health benefits. Evergreen species provide year-round filtration in many climates. Avoid planting species that emit high levels of volatile organic compounds (VOCs) in polluted areas.

Limitations:
Trees cannot solve air pollution alone. They are most effective alongside emission reductions from transport and industry.

Community action:
Protect mature trees, plant native species, advocate for green buffers near pollution sources, and monitor local air quality.`
  },
  {
    id: 6,
    title: 'Climate Resilience Planning',
    description: 'Designing cities that adapt to a changing climate.',
    duration: '14 min',
    content: `Climate resilience means preparing cities for heatwaves, floods, droughts, and changing disease patterns. Nature-centred solutions provide flexible, low-cost protection while delivering social and ecological benefits.

Key climate risks for cities:
- Heatwaves and urban heat islands.
- Flooding from extreme rainfall and sea-level rise.
- Water scarcity and drought.
- Vector-borne disease expansion.
- Infrastructure stress and supply chain disruption.

Nature-centred resilience strategies:
1. Urban forests and green corridors for cooling and stormwater management.
2. Restored wetlands and floodplains for flood protection.
3. Green roofs and walls for insulation and water retention.
4. Community gardens and urban agriculture for food resilience.
5. Biodiversity-friendly design for ecosystem health.

Planning principles:
Prioritize vulnerable communities, integrate nature-based solutions into infrastructure planning, and invest in monitoring and early warning systems. Resilience is not just about physical infrastructure — it is also about social cohesion, local knowledge, and adaptive governance.

Measuring resilience:
Track indicators such as canopy cover, flood damage costs, heat-related illness rates, and ecosystem health.`
  }
]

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

export default function ClimateTab() {
  const [search, setSearch] = useState('')
  const [question, setQuestion] = useState('')
  const suggestions = ['What is the difference between mitigation and adaptation?', 'How do cities measure their carbon footprint?', 'What are examples of nature-based solutions in cities?']
  const [aiAnswer, setAiAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const filtered = climateModules.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase()) ||
    m.description.toLowerCase().includes(search.toLowerCase())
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
              text: 'You are a climate education tutor for ENV-AI-RON. Answer in clear, plain text educational language with practical examples relevant to urban environments. Do not use markdown symbols like asterisks or hash signs. Question: ' + question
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
      setError('Failed to get answer. Check your API key and internet connection.')
    }
    setLoading(false)
  }

  return (
    <div style={{ textAlign: 'left' }}>
      <h1 className="page-title">Climate Education</h1>
      <p className="page-subtitle">Build your understanding of climate and urban ecology.</p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, maxWidth: 600, margin: '0 auto 16px auto' }}>
        <input
          type='text'
          placeholder='Filter modules by title or description...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Escape') setSearch('') }}
          style={{ flex: 1, padding: '10px 12px', borderRadius: 8, border: '1px solid #ccc', fontSize: 15 }}
        />
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24, maxWidth: 600, margin: '0 auto 24px auto' }}>
        <input
          type='text'
          placeholder='Ask any climate question to the AI tutor...'
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') askAI() }}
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
            <h3 style={{ margin: 0, color: '#1b5e3a' }}>AI Tutor Answer</h3>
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

      <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 16 }}>
        {filtered.map((m) => (
          <Link key={m.id} to={'/dashboard/climate/' + m.id} className="card-lift" style={cardStyle}>
            <h3 style={{ marginTop: 0, color: '#1b5e3a' }}>{m.title}</h3>
            <p style={{ color: '#555', lineHeight: 1.5 }}>{m.description}</p>
            <p style={{ color: '#888', fontSize: 13, marginBottom: 8 }}>{m.duration}</p>
            <span style={{ color: '#1b5e3a', fontWeight: 600 }}>Read lesson</span>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p style={{ color: '#888', textAlign: 'center' }}>No modules match your search. Try asking the AI tutor.</p>
      )}
    </div>
  )
}








